import { bootstrapPage, bootstrapStart } from "@/lib/sync/changes";
import { authenticateSyncRequest } from "@/lib/sync/device-auth";
import { cursorToString, syncJson, withSyncErrors } from "@/lib/sync/http";

export const dynamic = "force-dynamic";

/**
 * GET /api/sync/v1/bootstrap                       → { cursor, entities }
 * GET /api/sync/v1/bootstrap?entity=x&after=<id>   → { rows, nextAfter }
 *
 * Ordre côté client : start → pages de chaque entité → pull depuis `cursor`.
 */
export async function GET(request: Request) {
  return withSyncErrors(async () => {
    const device = await authenticateSyncRequest(request);
    const url = new URL(request.url);
    const entity = url.searchParams.get("entity");

    if (!entity) {
      const start = await bootstrapStart();
      return syncJson({
        ok: true,
        cursor: cursorToString(start.cursor),
        entities: start.entities,
      });
    }

    const limitRaw = Number.parseInt(url.searchParams.get("limit") ?? "", 10);
    const page = await bootstrapPage({
      branchId: device.branchId,
      entity,
      after: url.searchParams.get("after") || null,
      limit: Number.isFinite(limitRaw) && limitRaw > 0 ? limitRaw : undefined,
    });
    return syncJson({ ok: true, ...page });
  });
}
