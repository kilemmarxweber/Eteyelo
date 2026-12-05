import cron from "node-cron";
import { purgeNodeJournal, purgeOldSnapshots } from "@/lib/node/maintenance";
import { purgeSyncJournals } from "@/lib/sync/maintenance";

let started = false;

/** Purge quotidienne des journaux de synchro hors ligne (03:30). */
export function startSyncMaintenanceCron() {
  if (started) return;
  started = true;

  cron.schedule("30 3 * * *", async () => {
    try {
      const result = await purgeSyncJournals();
      console.log(
        `[sync-maintenance] purgedUpTo=${result.purgedUpTo ?? "-"} mutationsDeleted=${result.mutationsDeleted}`,
      );
      const snapshots = await purgeOldSnapshots();
      if (snapshots > 0) console.log(`[sync-maintenance] copies de nœud expirées supprimées : ${snapshots}`);
      const journal = await purgeNodeJournal();
      console.log(`[sync-maintenance] journal des nœuds : ${journal} entrées supprimées`);
    } catch (error) {
      console.error("[sync-maintenance] cron failed", error);
    }
  });

  console.log("⏰ Sync maintenance cron started (daily 03:30)");
}
