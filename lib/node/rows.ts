/**
 * Primitives de réplication partagées par le VPS et le nœud local :
 * lecture / écriture / suppression d'une ligne par sa clé, journal
 * NodeChange (curseur sans trou), périmètre de l'organisation.
 * Sans `server-only` : utilisé par l'agent du nœud et par les tests.
 */
import {
  EXCLUDED_TABLES,
  ORGANIZATION_TABLE,
  SHARED_TABLES,
  USER_OWNED_TABLES,
  quoteIdent,
  rowKeyExpr,
  rowKeyMatch,
  type Catalog,
  type ForeignKey,
  type Query,
} from "@/lib/node/catalog";
import { scopeLinks } from "@/lib/node/scope";

export type Row = Record<string, unknown>;

// ─── Curseur du journal ─────────────────────────────────────────────────────

export type JournalCursor = { txid: bigint; id: bigint };

export const CURSOR_START: JournalCursor = { txid: BigInt(0), id: BigInt(0) };

export function formatCursor(c: JournalCursor) {
  return `${c.txid}.${c.id}`;
}

export function parseCursor(raw: string | null | undefined): JournalCursor | null {
  const m = raw?.match(/^(\d{1,19})\.(\d{1,19})$/);
  return m ? { txid: BigInt(m[1]), id: BigInt(m[2]) } : null;
}

export function cursorAfter(a: JournalCursor, b: JournalCursor) {
  return a.txid > b.txid || (a.txid === b.txid && a.id > b.id);
}

export type JournalEntry = {
  id: bigint;
  txid: bigint;
  tbl: string;
  rowKey: string;
  op: "U" | "D";
  origin: string | null;
  at: Date;
};

/**
 * Entrées du journal après `after`, seulement celles des transactions déjà
 * validées (txid < xmin) : aucune entrée ne peut apparaître plus tard derrière
 * le curseur.
 */
export async function readJournal(
  q: Query,
  after: JournalCursor,
  limit: number,
  originFilter: { sql: string; params: unknown[] },
) {
  const [{ xmin }] = await q<{ xmin: string }>(
    `select pg_snapshot_xmin(pg_current_snapshot())::text as xmin`,
  );
  const params = [after.txid.toString(), after.id.toString(), xmin, limit, ...originFilter.params];
  // Heure en millisecondes epoch : indépendante du fuseau et du pilote (pg / Prisma).
  const rows = await q<{ id: string; txid: string; tbl: string; rowKey: string; op: string; origin: string | null; at_ms: string }>(
    `select id::text, txid::text, tbl, "rowKey", op, origin, (extract(epoch from at) * 1000)::bigint::text as at_ms
       from "NodeChange"
      where (txid, id) > ($1::bigint, $2::bigint)
        and txid < $3::bigint
        and ${originFilter.sql.replace(/\$(\d+)/g, (_, n) => `$${Number(n) + 4}`)}
      order by txid, id
      limit $4`,
    params,
  );
  const entries: JournalEntry[] = rows.map((r) => ({
    id: BigInt(r.id),
    txid: BigInt(r.txid),
    tbl: r.tbl,
    rowKey: r.rowKey,
    op: r.op === "D" ? "D" : "U",
    origin: r.origin,
    at: new Date(Number(r.at_ms)),
  }));
  // Page incomplète : tout ce qui est validé avant xmin a été vu (y compris les
  // entrées filtrées) → le curseur suivant saute directement à xmin.
  const last = entries[entries.length - 1];
  const horizon: JournalCursor = { txid: BigInt(xmin) - BigInt(1), id: MAX_ID };
  let next: JournalCursor =
    entries.length === limit && last ? { txid: last.txid, id: last.id } : horizon;
  if (!cursorAfter(next, after)) next = after;
  return { entries, next, full: entries.length === limit };
}

const MAX_ID = BigInt("9223372036854775807");

/** Dernier état par ligne (plusieurs changements de la même ligne → le dernier). */
export function collapse(entries: JournalEntry[]) {
  const last = new Map<string, JournalEntry>();
  for (const e of entries) last.set(`${e.tbl}\u0000${e.rowKey}`, e);
  return [...last.values()].sort((a, b) => (a.txid === b.txid ? Number(a.id - b.id) : a.txid < b.txid ? -1 : 1));
}

// ─── Lignes ─────────────────────────────────────────────────────────────────

function table(cat: Catalog, name: string) {
  const t = cat.tables.get(name);
  if (!t || EXCLUDED_TABLES.has(name)) throw new Error(`Table non synchronisée : ${name}`);
  return t;
}

export function isSyncedTable(cat: Catalog, name: string) {
  return cat.tables.has(name) && !EXCLUDED_TABLES.has(name);
}

/** Ligne courante en JSON (row_to_json), ou null si elle n'existe pas. */
export async function loadRow(q: Query, cat: Catalog, tbl: string, key: string): Promise<string | null> {
  const t = table(cat, tbl);
  const rows = await q<{ j: string }>(
    `select row_to_json(c)::text as j from ${quoteIdent(tbl)} c where ${rowKeyMatch(t, "c", "$1")}`,
    [key],
  );
  return rows[0]?.j ?? null;
}

export async function upsertRow(q: Query, cat: Catalog, tbl: string, json: string) {
  const t = table(cat, tbl);
  const others = t.columns.filter((c) => !t.pk.includes(c));
  const conflict = t.pk.map(quoteIdent).join(", ");
  const action =
    others.length === 0
      ? "do nothing"
      : `do update set ${others.map((c) => `${quoteIdent(c)} = excluded.${quoteIdent(c)}`).join(", ")}`;
  await q(
    `insert into ${quoteIdent(tbl)}
     select * from json_populate_record(null::${quoteIdent(tbl)}, $1::json)
     on conflict (${conflict}) ${action}`,
    [json],
  );
}

export async function deleteRow(q: Query, cat: Catalog, tbl: string, key: string) {
  const t = table(cat, tbl);
  await q(`delete from ${quoteIdent(tbl)} c where ${rowKeyMatch(t, "c", "$1")}`, [key]);
}

/** Clé de la ligne `parent` dont la colonne `column` vaut `value`. */
async function parentKey(q: Query, cat: Catalog, fk: ForeignKey, value: unknown): Promise<string | null> {
  const parent = cat.tables.get(fk.parent);
  if (!parent || value == null) return null;
  if (parent.pk.length === 1 && parent.pk[0] === fk.parentColumn) return String(value);
  const rows = await q<{ k: string }>(
    `select ${rowKeyExpr(parent, "p")} as k from ${quoteIdent(fk.parent)} p where p.${quoteIdent(fk.parentColumn)}::text = $1 limit 1`,
    [String(value)],
  );
  return rows[0]?.k ?? null;
}

// ─── Périmètre persistant de l'organisation (VPS) ───────────────────────────

const SCOPE = `"SyncNodeScope"`;

export function orgScopeId(organizationId: string) {
  return `org:${organizationId}`;
}

export async function inScope(q: Query, scopeId: string, tbl: string, key: string) {
  const rows = await q<{ x: number }>(
    `select 1 as x from ${SCOPE} where "snapshotId" = $1 and tbl = $2 and "rowKey" = $3`,
    [scopeId, tbl, key],
  );
  return rows.length > 0;
}

export async function addToScope(q: Query, scopeId: string, tbl: string, key: string) {
  await q(
    `insert into ${SCOPE} ("snapshotId", tbl, "rowKey") values ($1, $2, $3) on conflict do nothing`,
    [scopeId, tbl, key],
  );
}

export async function removeFromScope(q: Query, scopeId: string, tbl: string, key: string) {
  await q(`delete from ${SCOPE} where "snapshotId" = $1 and tbl = $2 and "rowKey" = $3`, [scopeId, tbl, key]);
}

/**
 * La ligne (nouvelle ou modifiée) appartient-elle à l'organisation ?
 * Mêmes règles que la copie initiale :
 *  - colonne organizationId / branchId renseignée → elle seule décide ;
 *  - comptes → leur utilisateur doit être dans le périmètre ;
 *  - sinon un parent « propriétaire » dans le périmètre.
 * Les utilisateurs (partagés) n'appartiennent à aucune organisation : ils
 * entrent dans le périmètre parce qu'une ligne de l'organisation les référence.
 */
export async function belongsToOrg(
  q: Query,
  cat: Catalog,
  scopeId: string,
  organizationId: string,
  tbl: string,
  row: Row,
): Promise<boolean> {
  if (!isSyncedTable(cat, tbl)) return false;
  if (tbl === ORGANIZATION_TABLE) return row.id === organizationId;
  if (SHARED_TABLES.has(tbl)) return false;

  const links = scopeLinks(cat).filter((l) => l.child === tbl);
  if (USER_OWNED_TABLES.has(tbl)) {
    for (const l of links.filter((x) => SHARED_TABLES.has(x.parent))) {
      const k = await parentKey(q, cat, l, row[l.column]);
      if (k && (await inScope(q, scopeId, l.parent, k))) return true;
    }
    return false;
  }

  const orgLink = links.find((l) => l.column === "organizationId" && l.parent === ORGANIZATION_TABLE);
  if (orgLink && row.organizationId != null) return row.organizationId === organizationId;
  const branchLink = links.find((l) => l.column === "branchId" && l.parent === "Branch");
  if (branchLink && row.branchId != null) return inScope(q, scopeId, "Branch", String(row.branchId));

  for (const l of links) {
    if (SHARED_TABLES.has(l.parent) || EXCLUDED_TABLES.has(l.parent) || l.parent === tbl) continue;
    const k = await parentKey(q, cat, l, row[l.column]);
    if (k && (await inScope(q, scopeId, l.parent, k))) return true;
  }
  return false;
}

/** Parents référencés par la ligne (clés étrangères réelles) : [table, clé]. */
export async function referencedRows(q: Query, cat: Catalog, tbl: string, row: Row) {
  const out: Array<{ tbl: string; key: string }> = [];
  for (const fk of cat.fks) {
    if (fk.child !== tbl || EXCLUDED_TABLES.has(fk.parent)) continue;
    const k = await parentKey(q, cat, fk, row[fk.column]);
    if (k) out.push({ tbl: fk.parent, key: k });
  }
  return out;
}

/** Comptes (mots de passe) d'un utilisateur : suivent l'utilisateur. */
export async function userOwnedRows(q: Query, cat: Catalog, userKey: string) {
  const out: Array<{ tbl: string; key: string }> = [];
  for (const fk of cat.fks) {
    if (!USER_OWNED_TABLES.has(fk.child) || !SHARED_TABLES.has(fk.parent)) continue;
    const t = cat.tables.get(fk.child)!;
    const rows = await q<{ k: string }>(
      `select ${rowKeyExpr(t, "c")} as k from ${quoteIdent(fk.child)} c where c.${quoteIdent(fk.column)}::text = $1`,
      [userKey],
    );
    out.push(...rows.map((r) => ({ tbl: fk.child, key: r.k })));
  }
  return out;
}
