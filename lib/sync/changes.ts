import "server-only";

import { prisma } from "@/lib/prisma";
import { syncConfig } from "@/lib/sync/config";
import {
  isSyncEntity,
  SYNC_BOOTSTRAP_ORDER,
  SYNC_ENTITIES,
  type SyncEntityName,
  type SyncRow,
} from "@/lib/sync/entities";
import {
  MAX_BIGINT,
  SyncHttpError,
  type SyncCursor,
} from "@/lib/sync/http";

export type SyncChangeOut =
  | { entity: SyncEntityName; op: "upsert"; id: string; data: SyncRow }
  | { entity: SyncEntityName; op: "delete"; id: string };

type ChangeRow = {
  id: bigint;
  txid: bigint;
  branchId: string | null;
  entity: string;
  entityId: string;
  op: "UPSERT" | "DELETE";
};

/**
 * Plus petit txid encore en cours dans la base. Toute ligne de SyncChange
 * avec txid < xmin est définitivement validée ; toute ligne future aura
 * txid >= xmin. C'est ce qui rend le curseur (txid, id) sans trou.
 */
async function currentXmin(): Promise<bigint> {
  const rows = await prisma.$queryRaw<Array<{ xmin: bigint }>>`
    SELECT pg_snapshot_xmin(pg_current_snapshot())::text::bigint AS xmin
  `;
  return rows[0].xmin;
}

/** Curseur « tête » : tout ce qui est validé avant maintenant est derrière. */
export async function headCursor(): Promise<SyncCursor> {
  const xmin = await currentXmin();
  return { txid: xmin - BigInt(1), id: MAX_BIGINT };
}

async function purgedUpTo(): Promise<bigint> {
  const meta = await prisma.syncMeta.findUnique({
    where: { key: "purgedUpTo" },
    select: { value: true },
  });
  return meta ? BigInt(meta.value) : BigInt(0);
}

function maxCursor(a: SyncCursor, b: SyncCursor): SyncCursor {
  if (a.txid !== b.txid) return a.txid > b.txid ? a : b;
  return a.id >= b.id ? a : b;
}

/**
 * Pull incrémental pour une branche.
 * Les changements sont dédupliqués (dernier état par entité) puis les lignes
 * courantes sont relues via les projections : le client reçoit l'état actuel,
 * jamais une ligne intermédiaire.
 */
export async function pullChanges(params: {
  branchId: string;
  cursor: SyncCursor;
  limit?: number;
}) {
  const limit = Math.min(params.limit ?? syncConfig.pullPageSize, syncConfig.pullPageSize);

  if (params.cursor.txid < (await purgedUpTo())) {
    throw new SyncHttpError(
      410,
      "cursor_expired",
      "Journal purgé depuis la dernière synchro : relancez un bootstrap.",
    );
  }

  const xmin = await currentXmin();
  const rows = await prisma.$queryRaw<ChangeRow[]>`
    SELECT "id", "txid", "branchId", "entity", "entityId", "op"::text AS "op"
    FROM "SyncChange"
    WHERE ("txid", "id") > (${params.cursor.txid}::bigint, ${params.cursor.id}::bigint)
      AND "txid" < ${xmin}::bigint
      AND ("branchId" = ${params.branchId} OR ("branchId" IS NULL AND "op" = 'DELETE'))
    ORDER BY "txid", "id"
    LIMIT ${limit}
  `;

  const hasMore = rows.length === limit;
  const last = rows.at(-1);
  // Page incomplète : tout ce qui précède xmin a été lu, on avance jusque-là
  // (évite de rescanner les changements des autres branches).
  const nextCursor = hasMore
    ? { txid: last!.txid, id: last!.id }
    : maxCursor(params.cursor, { txid: xmin - BigInt(1), id: MAX_BIGINT });

  // Dernier op par (entité, id).
  const latest = new Map<string, ChangeRow>();
  for (const row of rows) {
    if (!isSyncEntity(row.entity)) continue;
    latest.set(`${row.entity}:${row.entityId}`, row);
  }

  const upsertIds = new Map<SyncEntityName, string[]>();
  const changes: SyncChangeOut[] = [];
  for (const row of latest.values()) {
    const entity = row.entity as SyncEntityName;
    if (row.op === "DELETE") {
      changes.push({ entity, op: "delete", id: row.entityId });
    } else {
      const list = upsertIds.get(entity) ?? [];
      list.push(row.entityId);
      upsertIds.set(entity, list);
    }
  }

  for (const [entity, ids] of upsertIds) {
    const loaded = await SYNC_ENTITIES[entity].load(params.branchId, ids);
    const found = new Map(loaded.map((r) => [r.id, r]));
    for (const id of ids) {
      const data = found.get(id);
      // Ligne supprimée ou sortie de la branche depuis : suppression côté client.
      changes.push(
        data ? { entity, op: "upsert", id, data } : { entity, op: "delete", id },
      );
    }
  }

  return { changes, nextCursor, hasMore };
}

/**
 * Bootstrap paginé. Le client :
 * 1. appelle sans `entity` → reçoit `cursor` (tête du journal) et la liste
 *    ordonnée des entités ;
 * 2. pour chaque entité, pagine avec `after` jusqu'à `nextAfter = null` ;
 * 3. puis fait des pulls depuis `cursor` (les modifications faites pendant
 *    le bootstrap y figurent : les upserts sont idempotents).
 */
export async function bootstrapStart() {
  return { cursor: await headCursor(), entities: SYNC_BOOTSTRAP_ORDER };
}

export async function bootstrapPage(params: {
  branchId: string;
  entity: string;
  after: string | null;
  limit?: number;
}) {
  if (!isSyncEntity(params.entity)) {
    throw new SyncHttpError(400, "bad_request", "Entité inconnue.");
  }
  const limit = Math.min(
    params.limit ?? syncConfig.bootstrapPageSize,
    syncConfig.bootstrapPageSize,
  );
  const rows = await SYNC_ENTITIES[params.entity].page(
    params.branchId,
    params.after,
    limit,
  );
  return {
    entity: params.entity,
    rows,
    nextAfter: rows.length === limit ? rows[rows.length - 1].id : null,
  };
}
