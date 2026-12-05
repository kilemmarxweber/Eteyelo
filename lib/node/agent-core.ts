/**
 * Côté nœud local : un cycle de synchronisation avec le VPS.
 *
 * 1. push : envoie les changements faits sur ce serveur (journal, origin = null).
 *    Quand la version du VPS l'emporte, elle est réappliquée ici.
 * 2. pull : applique les changements du VPS (et des autres serveurs locaux de
 *    l'organisation). Une ligne modifiée ici et pas encore envoyée n'est pas
 *    écrasée : le VPS tranchera au prochain envoi.
 *
 * Les changements appliqués ici portent origin = "upstream" dans le journal :
 * ils ne sont jamais renvoyés (pas de boucle).
 * Sans `server-only` : utilisé par l'agent (processus séparé) et par les tests.
 */
import { readCatalog, type Catalog, type Query } from "@/lib/node/catalog";
import type { PulledChange, PushBatch, PushResult } from "@/lib/node/replication";
import {
  CURSOR_START,
  collapse,
  deleteRow,
  formatCursor,
  isSyncedTable,
  loadRow,
  parseCursor,
  readJournal,
  upsertRow,
} from "@/lib/node/rows";

export const UPSTREAM_ORIGIN = "upstream";
export const PUSH_CURSOR_KEY = "node.pushCursor";
export const PULL_CURSOR_KEY = "node.pullCursor";
export const PUSH_BATCH = 200;
export const PULL_BATCH = 500;

/** Accès au VPS pour la synchro continue (HTTP en production, direct dans les tests). */
export type ReplicationUpstream = {
  push(batch: PushBatch): Promise<{ duplicate: boolean; results: PushResult[] }>;
  changes(cursor: string, limit: number): Promise<{ changes: PulledChange[]; next: string; more: boolean }>;
};

/** Connexion dédiée (les réglages de transaction restent sur elle). */
export type LocalDb = { query: Query };

async function getMeta(db: LocalDb, key: string) {
  const rows = await db.query<{ value: string }>(`select value from "SyncMeta" where key = $1`, [key]);
  return rows[0]?.value ?? null;
}

export async function setMeta(db: LocalDb, key: string, value: string) {
  await db.query(
    `insert into "SyncMeta" (key, value, "updatedAt") values ($1, $2, now())
     on conflict (key) do update set value = excluded.value, "updatedAt" = now()`,
    [key, value],
  );
}

let catalogCache: Catalog | null = null;
async function catalog(db: LocalDb) {
  catalogCache ??= await readCatalog(db.query);
  return catalogCache;
}

/** Applique des lignes du VPS ici (origin = upstream, sans contrôle d'ordre des clés). */
async function applyFromUpstream(
  db: LocalDb,
  cat: Catalog,
  items: Array<{ tbl: string; key: string; row: string | null; skip?: boolean }>,
  extra?: () => Promise<void>,
) {
  await db.query("begin");
  try {
    await db.query(`select set_config('eteyelo.sync_origin', $1, true)`, [UPSTREAM_ORIGIN]);
    await db.query(`set local session_replication_role = replica`);
    let applied = 0;
    for (const [i, item] of items.entries()) {
      if (item.skip || !isSyncedTable(cat, item.tbl)) continue;
      await db.query(`savepoint s${i}`);
      try {
        if (item.row) await upsertRow(db.query, cat, item.tbl, item.row);
        else await deleteRow(db.query, cat, item.tbl, item.key);
        await db.query(`release savepoint s${i}`);
        applied += 1;
      } catch (error) {
        await db.query(`rollback to savepoint s${i}`);
        await db.query(
          `insert into "NodeConflict" (source, tbl, "rowKey", op, reason, detail, incoming)
           values ($1, $2, $3, $4, 'constraint', $5, $6::jsonb)`,
          [
            UPSTREAM_ORIGIN,
            item.tbl,
            item.key,
            item.row ? "U" : "D",
            error instanceof Error ? error.message.slice(0, 500) : "Erreur",
            item.row,
          ],
        );
      }
    }
    await extra?.();
    await db.query("commit");
    return applied;
  } catch (error) {
    await db.query("rollback");
    throw error;
  }
}

/** Envoie un lot de changements locaux. Renvoie le nombre de lignes envoyées (0 = rien à faire). */
export async function pushOnce(db: LocalDb, upstream: ReplicationUpstream) {
  const cat = await catalog(db);
  const cursor = parseCursor(await getMeta(db, PUSH_CURSOR_KEY)) ?? CURSOR_START;
  const page = await readJournal(db.query, cursor, PUSH_BATCH, { sql: "origin is null", params: [] });
  if (page.entries.length === 0) {
    if (formatCursor(page.next) !== formatCursor(cursor)) await setMeta(db, PUSH_CURSOR_KEY, formatCursor(page.next));
    return { sent: 0, more: false, conflicts: 0 };
  }

  const changes = [];
  for (const e of collapse(page.entries)) {
    if (!isSyncedTable(cat, e.tbl)) continue;
    const row = e.op === "U" ? await loadRow(db.query, cat, e.tbl, e.rowKey) : null;
    changes.push({
      tbl: e.tbl,
      key: e.rowKey,
      op: row ? ("U" as const) : ("D" as const),
      row,
      at: e.at.toISOString(),
    });
  }

  const res = await upstream.push({
    upTo: formatCursor(page.next),
    clientNow: new Date().toISOString(),
    changes,
  });

  // Version du VPS plus récente : on la reprend ici.
  const stale = res.results.filter((r) => r.status === "stale");
  if (stale.length > 0) {
    await applyFromUpstream(
      db,
      cat,
      stale.map((r) => ({ tbl: r.tbl, key: r.key, row: r.current ?? null })),
    );
  }
  const rejected = res.results.filter((r) => r.status === "rejected");
  for (const r of rejected) {
    await db.query(
      `insert into "NodeConflict" (source, tbl, "rowKey", op, reason) values ($1, $2, $3, 'U', $4)`,
      [UPSTREAM_ORIGIN, r.tbl, r.key, `refusé par le serveur central : ${r.reason ?? "?"}`],
    );
  }
  await setMeta(db, PUSH_CURSOR_KEY, formatCursor(page.next));
  return { sent: changes.length, more: page.full, conflicts: stale.length + rejected.length };
}

/** Applique un lot de changements du VPS. */
export async function pullOnce(db: LocalDb, upstream: ReplicationUpstream) {
  const cat = await catalog(db);
  const cursor = (await getMeta(db, PULL_CURSOR_KEY)) ?? formatCursor(CURSOR_START);
  const res = await upstream.changes(cursor, PULL_BATCH);

  // Lignes modifiées ici et pas encore envoyées : le VPS tranchera au prochain envoi.
  const pushCursor = parseCursor(await getMeta(db, PUSH_CURSOR_KEY)) ?? CURSOR_START;
  const pending = new Set<string>();
  if (res.changes.length > 0) {
    const rows = await db.query<{ tbl: string; rowKey: string }>(
      `select distinct tbl, "rowKey" from "NodeChange"
        where origin is null and (txid, id) > ($1::bigint, $2::bigint)`,
      [pushCursor.txid.toString(), pushCursor.id.toString()],
    );
    for (const r of rows) pending.add(`${r.tbl}\u0000${r.rowKey}`);
  }

  const applied = await applyFromUpstream(
    db,
    cat,
    res.changes.map((c) => ({
      tbl: c.tbl,
      key: c.key,
      row: c.op === "U" ? c.row : null,
      skip: pending.has(`${c.tbl}\u0000${c.key}`),
    })),
    () => setMeta(db, PULL_CURSOR_KEY, res.next),
  );
  return { received: res.changes.length, applied, more: res.more };
}

/** Envoie tout, puis reçoit tout. */
export async function syncOnce(db: LocalDb, upstream: ReplicationUpstream, maxRounds = 50) {
  let sent = 0;
  let received = 0;
  let conflicts = 0;
  for (let i = 0; i < maxRounds; i += 1) {
    const p = await pushOnce(db, upstream);
    sent += p.sent;
    conflicts += p.conflicts;
    if (!p.more) break;
  }
  for (let i = 0; i < maxRounds; i += 1) {
    const p = await pullOnce(db, upstream);
    received += p.received;
    if (!p.more) break;
  }
  return { sent, received, conflicts };
}

/** Nombre de changements locaux pas encore envoyés. */
export async function pendingCount(db: LocalDb) {
  const cursor = parseCursor(await getMeta(db, PUSH_CURSOR_KEY)) ?? CURSOR_START;
  const [row] = await db.query<{ n: number }>(
    `select count(distinct (tbl, "rowKey"))::int as n from "NodeChange"
      where origin is null and (txid, id) > ($1::bigint, $2::bigint)`,
    [cursor.txid.toString(), cursor.id.toString()],
  );
  return Number(row?.n ?? 0);
}

/** Pour les tests : oublie le catalogue en cache (base recréée). */
export function resetAgentCatalog() {
  catalogCache = null;
}
