import { authenticateNode, deleteSnapshot, getSnapshot } from "@/lib/node/server";
import { syncJson, withSyncErrors } from "@/lib/sync/http";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ snapshotId: string }> };

/** État de la copie : computing → ready (liste des tables et nombre de lignes) ou failed. */
export async function GET(request: Request, { params }: Params) {
  return withSyncErrors(async () => {
    const node = await authenticateNode(request);
    const { snapshotId } = await params;
    const snap = await getSnapshot(node, snapshotId);
    return syncJson({
      ok: true,
      state: snap.state,
      error: snap.error,
      headCursor: snap.headCursor,
      tables: snap.tables,
    });
  });
}

/** Fin d'import : le VPS libère le périmètre. */
export async function DELETE(request: Request, { params }: Params) {
  return withSyncErrors(async () => {
    const node = await authenticateNode(request);
    const { snapshotId } = await params;
    await deleteSnapshot(node, snapshotId);
    return syncJson({ ok: true });
  });
}
