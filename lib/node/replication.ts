/**
 * Côté VPS : synchronisation continue avec les nœuds locaux.
 *
 * - applyPush : applique les changements d'un nœud (créations, modifications,
 *   suppressions), ligne par ligne, avec contrôle du périmètre de
 *   l'organisation et « la modification la plus récente l'emporte ».
 * - readChanges : changements du VPS (et des autres nœuds de l'organisation)
 *   à envoyer au nœud, filtrés par organisation, sans renvoyer au nœud ses
 *   propres changements.
 *
 * Fonctions pures sur une connexion `Query` (transaction côté route).
 */
import { SHARED_TABLES, type Catalog, type Query } from "@/lib/node/catalog";
import {
  addToScope,
  belongsToOrg,
  collapse,
  cursorAfter,
  deleteRow,
  formatCursor,
  inScope,
  isSyncedTable,
  loadRow,
  orgScopeId,
  parseCursor,
  readJournal,
  referencedRows,
  removeFromScope,
  upsertRow,
  userOwnedRows,
  type Row,
} from "@/lib/node/rows";

export const CLOCK_SKEW_TOLERANCE_MS = 5_000;
export const PUSH_MAX_CHANGES = 500;
export const PULL_MAX_CHANGES = 500;

export type PushChange = {
  tbl: string;
  key: string;
  op: "U" | "D";
  /** Ligne complète (row_to_json) pour U ; null pour D. */
  row: string | null;
  /** Heure du changement sur le nœud (ISO). */
  at: string;
};

export type PushBatch = {
  /** Curseur du journal du nœud jusqu'où ce lot va (idempotence). */
  upTo: string;
  clientNow: string;
  changes: PushChange[];
};

export type PushResult = {
  tbl: string;
  key: string;
  status: "applied" | "stale" | "rejected";
  reason?: string;
  /** Version du VPS quand elle l'emporte (null = ligne absente du VPS). */
  current?: string | null;
};

export type NodeRef = { nodeId: string; organizationId: string };

function rowKeyOf(cat: Catalog, tbl: string, row: Row) {
  const t = cat.tables.get(tbl)!;
  return t.pk.map((c) => (row[c] == null ? "" : String(row[c]))).join("|");
}

/**
 * Le VPS a-t-il une version de la ligne plus récente que `at` (hors changements
 * venus de ce nœud) ? Comparaison faite par Postgres : aucune conversion de
 * fuseau horaire côté application.
 */
async function serverIsNewer(q: Query, tbl: string, key: string, nodeId: string, at: Date) {
  const rows = await q<{ newer: boolean }>(
    `select exists(
       select 1 from "NodeChange"
        where tbl = $1 and "rowKey" = $2 and origin is distinct from $3
          and at > to_timestamp($4::double precision / 1000)
     ) as newer`,
    [tbl, key, nodeId, at.getTime()],
  );
  return Boolean(rows[0]?.newer);
}

async function logConflict(
  q: Query,
  c: { source: string; tbl: string; key: string; op: string; reason: string; detail?: string; incoming?: string | null; current?: string | null },
) {
  await q(
    `insert into "NodeConflict" (source, tbl, "rowKey", op, reason, detail, incoming, current)
     values ($1, $2, $3, $4, $5, $6, $7::jsonb, $8::jsonb)`,
    [c.source, c.tbl, c.key, c.op, c.reason, c.detail ?? null, c.incoming ?? null, c.current ?? null],
  );
}

/**
 * Applique un lot de changements d'un nœud. À appeler dans UNE transaction :
 * le curseur du nœud avance avec les changements (exactement une fois).
 */
export async function applyPush(
  q: Query,
  cat: Catalog,
  node: NodeRef,
  batch: PushBatch,
  now = new Date(),
): Promise<{ duplicate: boolean; results: PushResult[] }> {
  const upTo = parseCursor(batch.upTo);
  if (!upTo) throw new Error("Curseur de lot invalide.");
  const [state] = await q<{ pushedCursor: string | null }>(
    `select "pushedCursor" from "SyncNode" where id = $1 for update`,
    [node.nodeId],
  );
  const pushed = parseCursor(state?.pushedCursor);
  if (pushed && !cursorAfter(upTo, pushed)) return { duplicate: true, results: [] };

  // Horloge du nœud : écart corrigé au-delà de la tolérance (latence réseau en deçà).
  const skew = now.getTime() - new Date(batch.clientNow).getTime();
  const correction = Number.isFinite(skew) && Math.abs(skew) > CLOCK_SKEW_TOLERANCE_MS ? skew : 0;

  await q(`select set_config('eteyelo.sync_origin', $1, true)`, [node.nodeId]);
  await q(`set local session_replication_role = replica`);

  const scope = orgScopeId(node.organizationId);
  const results: PushResult[] = [];
  for (const [i, change] of batch.changes.entries()) {
    const sp = `sp_${i}`;
    await q(`savepoint ${sp}`);
    try {
      const result = await applyOne(q, cat, node, scope, change, correction);
      results.push(result);
      await q(`release savepoint ${sp}`);
      if (result.status !== "applied") {
        await logConflict(q, {
          source: node.nodeId,
          tbl: change.tbl,
          key: change.key,
          op: change.op,
          reason: result.reason ?? result.status,
          incoming: change.row,
          current: result.current ?? null,
        });
      }
    } catch (error) {
      await q(`rollback to savepoint ${sp}`);
      const detail = error instanceof Error ? error.message.slice(0, 500) : "Erreur";
      const reason = /unique|duplicate|violates/i.test(detail) ? "constraint" : "error";
      results.push({ tbl: change.tbl, key: change.key, status: "rejected", reason });
      await logConflict(q, {
        source: node.nodeId,
        tbl: change.tbl,
        key: change.key,
        op: change.op,
        reason,
        detail,
        incoming: change.row,
      });
    }
  }

  await q(`update "SyncNode" set "pushedCursor" = $2, "lastPushAt" = now() where id = $1`, [
    node.nodeId,
    formatCursor(upTo),
  ]);
  return { duplicate: false, results };
}

async function applyOne(
  q: Query,
  cat: Catalog,
  node: NodeRef,
  scope: string,
  change: PushChange,
  correction: number,
): Promise<PushResult> {
  const base = { tbl: change.tbl, key: change.key };
  if (!isSyncedTable(cat, change.tbl)) return { ...base, status: "rejected", reason: "out_of_scope" };

  const current = await loadRow(q, cat, change.tbl, change.key);
  const known = current ? await inScope(q, scope, change.tbl, change.key) : false;
  if (current && !known) return { ...base, status: "rejected", reason: "out_of_scope" };

  // La modification la plus récente l'emporte.
  const at = new Date(new Date(change.at).getTime() + correction);
  if (await serverIsNewer(q, change.tbl, change.key, node.nodeId, at)) {
    return { ...base, status: "stale", reason: "stale", current };
  }

  if (change.op === "D") {
    if (current) {
      await deleteRow(q, cat, change.tbl, change.key);
      await removeFromScope(q, scope, change.tbl, change.key);
    }
    return { ...base, status: "applied" };
  }

  if (!change.row) return { ...base, status: "rejected", reason: "error" };
  const row = JSON.parse(change.row) as Row;
  if (rowKeyOf(cat, change.tbl, row) !== change.key) return { ...base, status: "rejected", reason: "error" };

  // Nouvelle ligne (ou ligne modifiée) : elle doit rester dans l'organisation.
  // Un nouvel utilisateur est accepté : il n'a de sens qu'avec une adhésion (member) qui, elle, est contrôlée.
  const isNewUser = !current && SHARED_TABLES.has(change.tbl);
  if (!isNewUser && !(await belongsToOrg(q, cat, scope, node.organizationId, change.tbl, row))) {
    if (!(known && SHARED_TABLES.has(change.tbl))) {
      return { ...base, status: "rejected", reason: "out_of_scope" };
    }
  }

  await upsertRow(q, cat, change.tbl, change.row);
  await addToScope(q, scope, change.tbl, change.key);
  return { ...base, status: "applied" };
}

export type PulledChange = {
  tbl: string;
  key: string;
  op: "U" | "D";
  row: string | null;
  at: string;
};

/**
 * Changements à envoyer au nœud depuis `cursor`. Les lignes devenues
 * nécessaires (référencées par une ligne envoyée) partent avec, pour que le
 * nœud n'ait jamais de clé étrangère orpheline.
 */
export async function readChanges(
  q: Query,
  cat: Catalog,
  node: NodeRef,
  cursorRaw: string,
  limit = PULL_MAX_CHANGES,
): Promise<{ changes: PulledChange[]; next: string; more: boolean }> {
  const cursor = parseCursor(cursorRaw);
  if (!cursor) throw new Error("Curseur invalide.");
  const scope = orgScopeId(node.organizationId);
  const page = await readJournal(q, cursor, Math.min(limit, PULL_MAX_CHANGES), {
    sql: "origin is distinct from $1",
    params: [node.nodeId],
  });

  const out: PulledChange[] = [];
  const sent = new Set<string>();

  const send = async (tbl: string, key: string, json: string, at: Date, depth = 0): Promise<void> => {
    const id = `${tbl}\u0000${key}`;
    if (sent.has(id)) return;
    sent.add(id);
    await addToScope(q, scope, tbl, key);
    out.push({ tbl, key, op: "U", row: json, at: at.toISOString() });
    if (depth > 20) return;
    const row = JSON.parse(json) as Row;
    const deps = await referencedRows(q, cat, tbl, row);
    if (SHARED_TABLES.has(tbl)) deps.push(...(await userOwnedRows(q, cat, key)));
    for (const d of deps) {
      if (await inScope(q, scope, d.tbl, d.key)) continue;
      const parent = await loadRow(q, cat, d.tbl, d.key);
      if (parent) await send(d.tbl, d.key, parent, at, depth + 1);
    }
  };

  for (const e of collapse(page.entries)) {
    if (!isSyncedTable(cat, e.tbl)) continue;
    const json = e.op === "U" ? await loadRow(q, cat, e.tbl, e.rowKey) : null;
    if (!json) {
      if (await inScope(q, scope, e.tbl, e.rowKey)) {
        await removeFromScope(q, scope, e.tbl, e.rowKey);
        out.push({ tbl: e.tbl, key: e.rowKey, op: "D", row: null, at: e.at.toISOString() });
      }
      continue;
    }
    const row = JSON.parse(json) as Row;
    if (
      (await inScope(q, scope, e.tbl, e.rowKey)) ||
      (await belongsToOrg(q, cat, scope, node.organizationId, e.tbl, row))
    ) {
      await send(e.tbl, e.rowKey, json, e.at);
    }
  }

  await q(`update "SyncNode" set "pullCursor" = $2, "lastPullAt" = now() where id = $1`, [
    node.nodeId,
    formatCursor(cursor),
  ]);
  return { changes: out, next: formatCursor(page.next), more: page.full };
}

/** Recopie dans le périmètre persistant de l'organisation celui d'une copie initiale. */
export async function mergeSnapshotScope(q: Query, snapshotId: string, organizationId: string) {
  await q(
    `insert into "SyncNodeScope" ("snapshotId", tbl, "rowKey")
     select $2, tbl, "rowKey" from "SyncNodeScope" where "snapshotId" = $1
     on conflict do nothing`,
    [snapshotId, orgScopeId(organizationId)],
  );
}
