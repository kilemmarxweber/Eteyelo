import { SYNC_API_VERSION, syncClientHints, syncConfig } from "@/lib/sync/config";
import { syncJson } from "@/lib/sync/http";
import { listSyncHandlerTypes } from "@/lib/sync/handlers";

export const dynamic = "force-dynamic";

/**
 * Test de connectivité (sans authentification).
 * Le client mesure l'aller-retour et lit l'heure serveur pour son décalage.
 */
export async function GET() {
  return syncJson({
    ok: true,
    apiVersion: SYNC_API_VERSION,
    serverTime: new Date().toISOString(),
    minClientSchema: syncConfig.minClientSchema,
    limits: {
      pullPageSize: syncConfig.pullPageSize,
      bootstrapPageSize: syncConfig.bootstrapPageSize,
      pushMaxBatch: syncConfig.pushMaxBatch,
      pushMaxBytes: syncConfig.pushMaxBytes,
      maxOfflineAgeHours: syncConfig.maxOfflineAgeHours,
    },
    hints: syncClientHints,
    /** Adresse publique du serveur WebSocket (sync.poke), null = pull périodique seul. */
    wsUrl: process.env.SYNC_PUBLIC_WS_URL || null,
    mutationTypes: listSyncHandlerTypes(),
  });
}

export async function HEAD() {
  return new Response(null, {
    status: 204,
    headers: { "Cache-Control": "no-store", "X-Server-Time": new Date().toISOString() },
  });
}
