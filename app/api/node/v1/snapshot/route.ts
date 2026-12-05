import { assertSameSchema, authenticateNode, createSnapshot, NODE_SCHEMA_HEADER } from "@/lib/node/server";
import { syncJson, withSyncErrors } from "@/lib/sync/http";

export const dynamic = "force-dynamic";

/** Démarre une copie initiale de l'organisation du nœud. Suivre l'état sur /snapshot/<id>. */
export async function POST(request: Request) {
  return withSyncErrors(async () => {
    const node = await authenticateNode(request);
    await assertSameSchema(request.headers.get(NODE_SCHEMA_HEADER));
    const snapshotId = await createSnapshot(node);
    return syncJson({ ok: true, snapshotId }, { status: 202 });
  });
}
