/**
 * Côté nœud local : import de la copie initiale d'une organisation.
 *
 * - Les lignes arrivent en JSON brut (row_to_json côté VPS) et sont insérées
 *   telles quelles avec json_populate_recordset : tous les types Postgres
 *   (dates, enums, tableaux, JSON, bytea) passent sans conversion.
 * - session_replication_role = replica : pas de contrôle de clés étrangères ni
 *   de triggers pendant l'import (ordre des tables et cycles sans importance,
 *   et la copie n'est pas renvoyée au VPS par les triggers de synchro).
 * - Reprise : `on conflict do nothing` + avancement par table → relancer
 *   l'import après une coupure ne crée pas de doublon.
 * Sans `server-only` : utilisé aussi par les tests.
 */
import { quoteIdent, readCatalog, type Query } from "@/lib/node/catalog";
import { idBlockRange } from "@/lib/node/id-blocks";

export type SnapshotTable = { table: string; count: number };

export type SnapshotState = {
  state: "computing" | "ready" | "failed";
  error?: string | null;
  headCursor?: string | null;
  tables?: SnapshotTable[] | null;
};

/** Accès au VPS (HTTP en production, appels directs dans les tests). */
export type Upstream = {
  createSnapshot(): Promise<string>;
  snapshot(id: string): Promise<SnapshotState>;
  rows(id: string, table: string, after: string, limit: number): Promise<{ rows: string[]; next: string | null }>;
  finish(id: string): Promise<void>;
};

export type ImportProgress = {
  phase: "computing" | "copying" | "finishing";
  snapshotId?: string;
  table?: string;
  doneTables: number;
  totalTables: number;
  rows: number;
  totalRows: number;
  /** Tables déjà terminées (reprise). */
  completed: string[];
};

export type ImportResult = {
  snapshotId: string;
  headCursor: string | null;
  tables: number;
  rows: number;
  /** Tables dont le nombre de lignes locales ne correspond pas au VPS (doit être vide). */
  mismatches: Array<{ table: string; expected: number; actual: number }>;
};

/** Connexion dédiée à l'import (le réglage de session doit rester sur la même connexion). */
export type ImportConnection = { query: Query };

const PAGE = 500;
const POLL_MS = 1000;
const COMPUTE_TIMEOUT_MS = 30 * 60_000;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** La base locale est-elle vide (aucune organisation ni utilisateur) ? */
export async function localDatabaseIsEmpty(query: Query) {
  const rows = await query<{ used: boolean }>(
    `select exists(select 1 from "organization") or exists(select 1 from "user") as used`,
  );
  return !rows[0]?.used;
}

export async function importOrganization(
  db: ImportConnection,
  upstream: Upstream,
  options: {
    onProgress?: (p: ImportProgress) => void | Promise<void>;
    /** Reprise : copie déjà commencée et tables déjà terminées. */
    resume?: { snapshotId: string; completed: string[] };
    /** Plage d'identifiants auto-incrémentés du nœud (voir id-blocks.ts). */
    idBlock?: number;
  } = {},
): Promise<ImportResult> {
  const progress: ImportProgress = {
    phase: "computing",
    doneTables: 0,
    totalTables: 0,
    rows: 0,
    totalRows: 0,
    completed: [...(options.resume?.completed ?? [])],
  };
  const report = async () => options.onProgress?.({ ...progress, completed: [...progress.completed] });

  // 1. Copie côté VPS (reprise si encore valide).
  let snapshotId = options.resume?.snapshotId ?? null;
  let snap: SnapshotState | null = null;
  if (snapshotId) {
    snap = await upstream.snapshot(snapshotId).catch(() => null);
    if (!snap || snap.state === "failed") {
      snapshotId = null;
      progress.completed = [];
    }
  }
  if (!snapshotId) snapshotId = await upstream.createSnapshot();
  progress.snapshotId = snapshotId;
  await report();

  const started = Date.now();
  for (;;) {
    snap = await upstream.snapshot(snapshotId);
    if (snap.state === "ready") break;
    if (snap.state === "failed") throw new Error(`Copie refusée par le serveur : ${snap.error ?? "erreur"}`);
    if (Date.now() - started > COMPUTE_TIMEOUT_MS) throw new Error("Préparation de la copie trop longue.");
    await sleep(POLL_MS);
  }
  const tables = (snap.tables ?? []).filter((t) => t.count > 0);

  // 2. Les tables annoncées doivent exister localement (même schéma).
  const local = await readCatalog(db.query);
  const missing = tables.filter((t) => !local.tables.has(t.table)).map((t) => t.table);
  if (missing.length > 0) {
    throw new Error(`Schéma local incomplet (tables absentes : ${missing.join(", ")}). Mettez le serveur local à jour.`);
  }

  progress.phase = "copying";
  progress.totalTables = tables.length;
  progress.totalRows = tables.reduce((n, t) => n + t.count, 0);
  const done = new Set(progress.completed);
  progress.doneTables = tables.filter((t) => done.has(t.table)).length;
  progress.rows = tables.filter((t) => done.has(t.table)).reduce((n, t) => n + t.count, 0);
  await report();

  // 3. Copie table par table. La copie ne doit pas repartir vers le VPS :
  // capture des changements coupée pour cette connexion.
  await db.query(`set session_replication_role = replica`);
  await db.query(`select set_config('eteyelo.node_capture', 'off', false)`);
  try {
    for (const { table, count } of tables) {
      if (done.has(table)) continue;
      progress.table = table;
      let after = "";
      let copied = 0;
      for (;;) {
        const page = await upstream.rows(snapshotId, table, after, PAGE);
        if (page.rows.length > 0) {
          await db.query(
            `insert into ${quoteIdent(table)}
             select * from json_populate_recordset(null::${quoteIdent(table)}, $1::json)
             on conflict do nothing`,
            [`[${page.rows.join(",")}]`],
          );
          copied += page.rows.length;
          progress.rows += page.rows.length;
          await report();
        }
        if (!page.next) break;
        after = page.next;
      }
      if (copied !== count) {
        // Lignes supprimées sur le VPS pendant la copie : la synchro continue rattrapera.
        progress.rows += count - copied;
      }
      done.add(table);
      progress.completed.push(table);
      progress.doneTables += 1;
      await report();
    }
  } finally {
    await db.query(`set session_replication_role = origin`);
    await db.query(`select set_config('eteyelo.node_capture', '', false)`);
  }

  // 4. Compteurs auto-incrémentés : dans la plage du nœud (jamais celle du VPS
  // ni d'un autre nœud), après la plus grande valeur déjà présente dans la plage.
  progress.phase = "finishing";
  progress.table = undefined;
  await report();
  const serials = await db.query<{ tbl: string; col: string; seq: string }>(
    `select c.relname as tbl, a.attname as col,
            pg_get_serial_sequence(format('%I', c.relname), a.attname) as seq
       from pg_attribute a
       join pg_class c on c.oid = a.attrelid
       join pg_attrdef d on d.adrelid = a.attrelid and d.adnum = a.attnum
      where c.relnamespace = 'public'::regnamespace and c.relkind = 'r'
        and pg_get_expr(d.adbin, d.adrelid) like 'nextval(%'`,
  );
  for (const s of serials) {
    if (!s.seq) continue;
    if (options.idBlock) {
      const { start, end } = idBlockRange(options.idBlock);
      await db.query(
        `select setval($1::regclass,
                greatest($2::bigint, coalesce((select max(${quoteIdent(s.col)}) from ${quoteIdent(s.tbl)}
                                               where ${quoteIdent(s.col)} >= $2 and ${quoteIdent(s.col)} < $3), 0) + 1),
                false)`,
        [s.seq, start, end],
      );
    } else {
      await db.query(
        `select setval($1::regclass, coalesce((select max(${quoteIdent(s.col)}) from ${quoteIdent(s.tbl)}), 0) + 1, false)`,
        [s.seq],
      );
    }
  }

  // 5. Vérification : autant de lignes locales que de lignes annoncées.
  const mismatches: ImportResult["mismatches"] = [];
  for (const { table, count } of tables) {
    const [row] = await db.query<{ n: number }>(`select count(*)::int as n from ${quoteIdent(table)}`);
    const actual = Number(row?.n ?? 0);
    if (actual < count) mismatches.push({ table, expected: count, actual });
  }

  await upstream.finish(snapshotId).catch(() => {});
  return {
    snapshotId,
    headCursor: snap.headCursor ?? null,
    tables: tables.length,
    rows: progress.rows,
    mismatches,
  };
}
