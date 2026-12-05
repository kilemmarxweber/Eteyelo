import { prisma } from "@/lib/prisma";
import { pullChanges } from "@/lib/sync/changes";
import { authenticateSyncRequest } from "@/lib/sync/device-auth";
import { cursorToString, parseCursor, syncJson, withSyncErrors } from "@/lib/sync/http";

export const dynamic = "force-dynamic";

/**
 * GET /api/sync/v1/pull?cursor=<txid.id>&limit=<n>
 * Renvoie les changements de la branche de l'appareil depuis le curseur.
 * Le client réapplique tant que `hasMore` est vrai.
 */
export async function GET(request: Request) {
  return withSyncErrors(async () => {
    const device = await authenticateSyncRequest(request);
    const url = new URL(request.url);
    const cursor = parseCursor(url.searchParams.get("cursor"));
    const limitRaw = Number.parseInt(url.searchParams.get("limit") ?? "", 10);

    const { changes, nextCursor, hasMore } = await pullChanges({
      branchId: device.branchId,
      cursor,
      limit: Number.isFinite(limitRaw) && limitRaw > 0 ? limitRaw : undefined,
    });

    const next = cursorToString(nextCursor);
    await prisma.syncDevice.update({
      where: { id: device.deviceId },
      data: { lastPullCursor: next, lastPullAt: new Date(), lastSeenAt: new Date() },
    });

    return syncJson({ ok: true, changes, cursor: next, hasMore });
  });
}
