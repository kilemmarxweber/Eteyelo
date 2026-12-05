import { prisma } from "@/lib/prisma";
import { syncConfig } from "@/lib/sync/config";

/**
 * Purge des journaux de synchro.
 * - SyncChange plus ancien que la rétention : supprimé ; `purgedUpTo` reçoit
 *   le plus grand txid supprimé. Un client dont le curseur est derrière
 *   reçoit 410 et refait un bootstrap.
 * - SyncMutation plus ancien que sa rétention : supprimé (hors PROCESSING).
 */
export async function purgeSyncJournals(now = new Date()) {
  const changeCutoff = new Date(
    now.getTime() - syncConfig.changelogRetentionDays * 86_400_000,
  );
  const mutationCutoff = new Date(
    now.getTime() - syncConfig.mutationRetentionDays * 86_400_000,
  );

  const purged = await prisma.$transaction(async (tx) => {
    const rows = await tx.$queryRaw<Array<{ maxTxid: bigint | null }>>`
      WITH deleted AS (
        DELETE FROM "SyncChange" WHERE "changedAt" < ${changeCutoff}
        RETURNING "txid"
      )
      SELECT MAX("txid") AS "maxTxid" FROM deleted
    `;
    const maxTxid = rows[0]?.maxTxid ?? null;
    if (maxTxid != null) {
      // Le point de purge ne recule jamais.
      await tx.$executeRaw`
        INSERT INTO "SyncMeta" ("key", "value", "updatedAt")
        VALUES ('purgedUpTo', ${maxTxid.toString()}, NOW())
        ON CONFLICT ("key") DO UPDATE
        SET "value" = GREATEST("SyncMeta"."value"::bigint, EXCLUDED."value"::bigint)::text,
            "updatedAt" = NOW()
      `;
    }
    return maxTxid;
  });

  const mutations = await prisma.syncMutation.deleteMany({
    where: { receivedAt: { lt: mutationCutoff }, status: { not: "PROCESSING" } },
  });

  return { purgedUpTo: purged?.toString() ?? null, mutationsDeleted: mutations.count };
}
