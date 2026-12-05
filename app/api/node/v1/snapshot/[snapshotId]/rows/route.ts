import { authenticateNode, readSnapshotRows } from "@/lib/node/server";
import { SyncHttpError, syncJson, withSyncErrors } from "@/lib/sync/http";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ snapshotId: string }> };

/** Une page de lignes d'une table : ?table=…&after=<clé>&limit=… (lignes en JSON brut). */
export async function GET(request: Request, { params }: Params) {
  return withSyncErrors(async () => {
    const node = await authenticateNode(request);
    const { snapshotId } = await params;
    const url = new URL(request.url);
    const table = url.searchParams.get("table");
    if (!table) throw new SyncHttpError(400, "bad_request", "table requise.");
    const page = await readSnapshotRows(
      node,
      snapshotId,
      table,
      url.searchParams.get("after") ?? "",
      Number(url.searchParams.get("limit") ?? 500),
    );
    return syncJson({ ok: true, ...page });
  });
}
