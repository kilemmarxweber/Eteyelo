import { authenticateNode, serverSchema } from "@/lib/node/server";
import { syncJson, withSyncErrors } from "@/lib/sync/http";

export const dynamic = "force-dynamic";

/** Présence du VPS pour un serveur local : heure, WebSocket temps réel, version du schéma. */
export async function GET(request: Request) {
  return withSyncErrors(async () => {
    await authenticateNode(request);
    const { hash } = await serverSchema();
    return syncJson({
      ok: true,
      serverTime: new Date().toISOString(),
      wsUrl: process.env.SYNC_PUBLIC_WS_URL || null,
      schemaHash: hash,
    });
  });
}
