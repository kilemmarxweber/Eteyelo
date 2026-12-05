/**
 * Périmètre d'une organisation : quelles lignes de quelles tables copier vers
 * un nœud local. Calculé une fois par copie, dans "SyncNodeScope".
 *
 * 1. Rattachement : une ligne appartient à l'organisation si son parent lui
 *    appartient, de proche en proche depuis "organization". Garde-fou : si la
 *    table a une colonne organizationId / branchId renseignée, seule cette
 *    colonne décide (une ligne d'une autre organisation qui pointe vers une
 *    donnée de celle-ci n'est jamais copiée). Les utilisateurs, partagés entre
 *    organisations, ne propagent jamais le rattachement.
 * 2. Fermeture : toute ligne référencée par une ligne copiée est copiée aussi
 *    (utilisateurs, parents sans compte…), pour que les clés étrangères
 *    restent valides sur le nœud.
 * 3. Comptes (mots de passe chiffrés) des utilisateurs copiés : connexion
 *    possible hors ligne.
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
} from "@/lib/node/catalog";

export type Exec = (sql: string, params?: unknown[]) => Promise<number>;

const SCOPE = `"SyncNodeScope"`;
const MAX_PASSES = 30;

/**
 * Clés étrangères + liens « d'ancrage » implicites : une colonne
 * organizationId / branchId sans contrainte compte comme un lien.
 */
export function scopeLinks(catalog: Catalog): ForeignKey[] {
  const links = [...catalog.fks];
  for (const t of catalog.tables.values()) {
    for (const [column, parent] of [
      ["organizationId", ORGANIZATION_TABLE],
      ["branchId", "Branch"],
    ] as const) {
      if (!t.columns.includes(column) || !catalog.tables.has(parent)) continue;
      if (links.some((f) => f.child === t.name && f.column === column)) continue;
      links.push({ child: t.name, column, parent, parentColumn: "id" });
    }
  }
  return links;
}

/** Colonne d'ancrage : organizationId → organization, sinon branchId → Branch. */
function anchorOf(links: ForeignKey[], table: string): ForeignKey | null {
  const fks = links.filter((f) => f.child === table);
  return (
    fks.find((f) => f.column === "organizationId" && f.parent === ORGANIZATION_TABLE) ??
    fks.find((f) => f.column === "branchId" && f.parent === "Branch") ??
    null
  );
}

function included(table: string) {
  return !EXCLUDED_TABLES.has(table);
}

function insertVia(catalog: Catalog, fk: ForeignKey, guard: string | null) {
  const child = catalog.tables.get(fk.child)!;
  const parent = catalog.tables.get(fk.parent)!;
  return `insert into ${SCOPE} ("snapshotId", tbl, "rowKey")
          select $1, '${fk.child}', ${rowKeyExpr(child, "c")}
            from ${SCOPE} s
            join ${quoteIdent(fk.parent)} p on ${rowKeyMatch(parent, "p", `s."rowKey"`)}
            join ${quoteIdent(fk.child)} c on c.${quoteIdent(fk.column)} = p.${quoteIdent(fk.parentColumn)}
           where s."snapshotId" = $1 and s.tbl = '${fk.parent}'${guard ? ` and ${guard}` : ""}
          on conflict do nothing`;
}

function insertReferenced(catalog: Catalog, fk: ForeignKey) {
  const child = catalog.tables.get(fk.child)!;
  const parent = catalog.tables.get(fk.parent)!;
  return `insert into ${SCOPE} ("snapshotId", tbl, "rowKey")
          select distinct $1, '${fk.parent}', ${rowKeyExpr(parent, "p")}
            from ${SCOPE} s
            join ${quoteIdent(fk.child)} c on ${rowKeyMatch(child, "c", `s."rowKey"`)}
            join ${quoteIdent(fk.parent)} p on p.${quoteIdent(fk.parentColumn)} = c.${quoteIdent(fk.column)}
           where s."snapshotId" = $1 and s.tbl = '${fk.child}'
          on conflict do nothing`;
}

export async function computeScope(
  exec: Exec,
  catalog: Catalog,
  snapshotId: string,
  organizationId: string,
) {
  const org = catalog.tables.get(ORGANIZATION_TABLE);
  if (!org) throw new Error("Table organization introuvable.");

  await exec(`delete from ${SCOPE} where "snapshotId" = $1`, [snapshotId]);
  await exec(
    `insert into ${SCOPE} ("snapshotId", tbl, "rowKey")
     select $1, '${ORGANIZATION_TABLE}', ${rowKeyExpr(org, "o")}
       from ${quoteIdent(ORGANIZATION_TABLE)} o where o."id" = $2`,
    [snapshotId, organizationId],
  );

  const links = scopeLinks(catalog);

  // 1. Rattachement (point fixe).
  const ownership: Array<{ fk: ForeignKey; guard: string | null }> = [];
  for (const fk of links) {
    if (!included(fk.child) || !included(fk.parent)) continue;
    if (SHARED_TABLES.has(fk.parent) || SHARED_TABLES.has(fk.child)) continue;
    if (USER_OWNED_TABLES.has(fk.child)) continue;
    const anchor = anchorOf(links, fk.child);
    let guard: string | null = null;
    if (anchor && anchor.column !== fk.column) {
      // La colonne d'ancrage décide quand elle est renseignée.
      guard = `c.${quoteIdent(anchor.column)} is null`;
    }
    ownership.push({ fk, guard });
  }
  for (let pass = 0; pass < MAX_PASSES; pass += 1) {
    let added = 0;
    for (const { fk, guard } of ownership) added += await exec(insertVia(catalog, fk, guard), [snapshotId]);
    if (added === 0) break;
  }

  // 2. Fermeture des références (point fixe).
  const references = catalog.fks.filter(
    (fk) => included(fk.child) && included(fk.parent) && fk.child !== fk.parent,
  );
  const selfRefs = catalog.fks.filter((fk) => included(fk.child) && fk.child === fk.parent);
  for (let pass = 0; pass < MAX_PASSES; pass += 1) {
    let added = 0;
    for (const fk of [...references, ...selfRefs]) added += await exec(insertReferenced(catalog, fk), [snapshotId]);
    if (added === 0) break;
  }

  // 3. Comptes des utilisateurs copiés.
  for (const fk of catalog.fks) {
    if (USER_OWNED_TABLES.has(fk.child) && SHARED_TABLES.has(fk.parent)) {
      await exec(insertVia(catalog, fk, null), [snapshotId]);
    }
  }
}

export type ScopeCount = { table: string; count: number };

export async function scopeCounts(
  query: <T>(sql: string, params?: unknown[]) => Promise<T[]>,
  snapshotId: string,
): Promise<Map<string, number>> {
  const rows = await query<{ tbl: string; n: number }>(
    `select tbl, count(*)::int as n from ${SCOPE} where "snapshotId" = $1 group by tbl`,
    [snapshotId],
  );
  return new Map(rows.map((r) => [r.tbl, Number(r.n)]));
}

/** Une page de lignes du périmètre, en JSON (row_to_json), triée par clé. */
export function rowsPageSql(catalog: Catalog, table: string) {
  const t = catalog.tables.get(table);
  if (!t || EXCLUDED_TABLES.has(table)) throw new Error(`Table non copiable : ${table}`);
  return `select s."rowKey" as k, row_to_json(c)::text as j
            from ${SCOPE} s
            join ${quoteIdent(table)} c on ${rowKeyMatch(t, "c", `s."rowKey"`)}
           where s."snapshotId" = $1 and s.tbl = '${table}' and s."rowKey" > $2
           order by s."rowKey"
           limit $3`;
}
