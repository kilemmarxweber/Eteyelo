/**
 * Catalogue Postgres utilisé par la copie d'organisation (VPS → nœud local).
 *
 * Lu directement dans pg_catalog : aucune liste de tables à maintenir à la
 * main, une nouvelle table ou clé étrangère est prise en compte d'office.
 * Sans `server-only` : utilisé aussi par l'import côté nœud et par les tests.
 */

export type Query = <T = Record<string, unknown>>(sql: string, params?: unknown[]) => Promise<T[]>;

export type TableInfo = {
  name: string;
  /** Colonnes de la clé primaire (ou toutes les colonnes à défaut). */
  pk: string[];
  /** Type SQL de la clé quand elle est sur une seule colonne (ex. text, integer). */
  pkType: string | null;
  columns: string[];
};

export type ForeignKey = {
  child: string;
  column: string;
  parent: string;
  parentColumn: string;
};

export type Catalog = {
  tables: Map<string, TableInfo>;
  fks: ForeignKey[];
};

/**
 * Jamais copiées vers un nœud :
 * - sessions et jetons de vérification (propres à chaque serveur) ;
 * - tables internes de la synchro ;
 * - agents du support plateforme (hors organisation).
 */
export const EXCLUDED_TABLES = new Set([
  "_prisma_migrations",
  "session",
  "verification",
  "platformSupportAgent",
  "SyncChange",
  "SyncMeta",
  "SyncMutation",
  "SyncDevice",
  "SyncNode",
  "SyncNodeSnapshot",
  "SyncNodeScope",
  "NodeChange",
  "NodeConflict",
]);

/** Tables partagées entre organisations : jamais « propriétaires » d'une ligne. */
export const SHARED_TABLES = new Set(["user"]);

/** Tables rattachées à un utilisateur copié (comptes = mots de passe chiffrés). */
export const USER_OWNED_TABLES = new Set(["account"]);

export const ORGANIZATION_TABLE = "organization";

export function quoteIdent(name: string) {
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) {
    throw new Error(`Identifiant SQL inattendu : ${name}`);
  }
  return `"${name}"`;
}

export async function readCatalog(query: Query): Promise<Catalog> {
  const tableRows = await query<{ name: string; pk: string[] | null; pk_type: string | null; columns: string[] }>(
    `select c.relname as name,
            (select array_agg(a.attname::text order by array_position(i.indkey::int2[], a.attnum))
               from pg_index i
               join pg_attribute a on a.attrelid = i.indrelid and a.attnum = any(i.indkey)
              where i.indrelid = c.oid and i.indisprimary) as pk,
            (select format_type(a.atttypid, a.atttypmod)
               from pg_index i
               join pg_attribute a on a.attrelid = i.indrelid and a.attnum = any(i.indkey)
              where i.indrelid = c.oid and i.indisprimary and array_length(i.indkey::int2[], 1) = 1) as pk_type,
            (select array_agg(a.attname::text order by a.attnum)
               from pg_attribute a
              where a.attrelid = c.oid and a.attnum > 0 and not a.attisdropped) as columns
       from pg_class c
      where c.relnamespace = 'public'::regnamespace and c.relkind = 'r'`,
  );
  const fkRows = await query<{ child: string; column: string; parent: string; parent_column: string }>(
    `select cl.relname as child, a.attname as column, pr.relname as parent, pa.attname as parent_column
       from pg_constraint k
       join pg_class cl on cl.oid = k.conrelid
       join pg_class pr on pr.oid = k.confrelid
       join pg_attribute a on a.attrelid = k.conrelid and a.attnum = k.conkey[1]
       join pg_attribute pa on pa.attrelid = k.confrelid and pa.attnum = k.confkey[1]
      where k.contype = 'f'
        and k.connamespace = 'public'::regnamespace
        and array_length(k.conkey, 1) = 1`,
  );

  const tables = new Map<string, TableInfo>();
  for (const r of tableRows) {
    const pk = r.pk && r.pk.length > 0 ? r.pk : r.columns;
    tables.set(r.name, {
      name: r.name,
      pk,
      pkType: pk.length === 1 ? (r.pk_type ?? null) : null,
      columns: r.columns,
    });
  }
  const fks = fkRows.map((r) => ({
    child: r.child,
    column: r.column,
    parent: r.parent,
    parentColumn: r.parent_column,
  }));
  return { tables, fks };
}

/** Clé de ligne (texte) d'une table, pour l'alias SQL donné. */
export function rowKeyExpr(table: TableInfo, alias: string) {
  if (table.pk.length === 1) return `${alias}.${quoteIdent(table.pk[0])}::text`;
  return `concat_ws('|', ${table.pk.map((c) => `${alias}.${quoteIdent(c)}::text`).join(", ")})`;
}

/** Condition « la ligne `alias` a la clé `keyExpr` », en profitant de l'index de la clé primaire. */
export function rowKeyMatch(table: TableInfo, alias: string, keyExpr: string) {
  if (table.pk.length === 1 && table.pkType) {
    return `${alias}.${quoteIdent(table.pk[0])} = (${keyExpr})::${table.pkType}`;
  }
  return `${rowKeyExpr(table, alias)} = ${keyExpr}`;
}

/** Tables copiées (catalogue moins les exclusions), triées parents d'abord quand c'est possible. */
export function copyOrder(catalog: Catalog): string[] {
  const names = [...catalog.tables.keys()].filter((n) => !EXCLUDED_TABLES.has(n)).sort();
  const deps = new Map<string, Set<string>>(names.map((n) => [n, new Set<string>()]));
  for (const fk of catalog.fks) {
    if (fk.child !== fk.parent && deps.has(fk.child) && deps.has(fk.parent)) {
      deps.get(fk.child)!.add(fk.parent);
    }
  }
  const order: string[] = [];
  const state = new Map<string, number>();
  const visit = (n: string) => {
    if (state.get(n) === 2) return;
    if (state.get(n) === 1) return; // cycle : l'import désactive les contrôles de clés étrangères
    state.set(n, 1);
    for (const d of deps.get(n) ?? []) visit(d);
    state.set(n, 2);
    order.push(n);
  };
  names.forEach(visit);
  return order;
}

/** Empreinte de la liste des migrations appliquées : les deux bases doivent avoir le même schéma. */
export async function readMigrations(query: Query) {
  const rows = await query<{ migration_name: string }>(
    `select migration_name from "_prisma_migrations"
      where finished_at is not null and rolled_back_at is null
      order by migration_name`,
  );
  return rows.map((r) => r.migration_name);
}
