import { PULL_MAX_CHANGES, readChanges } from "@/lib/node/replication";
import { parseCursor } from "@/lib/node/rows";
import { assertSameSchema, authenticateNode, NODE_SCHEMA_HEADER, syncCatalog, txQuery } from "@/lib/node/server";
import { prisma } from "@/lib/prisma";
import { SyncHttpError, syncJson, withSyncErrors } from "@/lib/sync/http";

export const dynamic = "force-dynamic";

/** Changements du VPS (et des autres serveurs locaux de l'organisation) depuis ?cursor=. */
export async function GET(request: Request) {
  return withSyncErrors(async () => {
    const node = await authenticateNode(request);
    await assertSameSchema(request.headers.get(NODE_SCHEMA_HEADER));
    const url = new URL(request.url);
    const cursor = url.searchParams.get("cursor") ?? "";
    if (!parseCursor(cursor)) throw new SyncHttpError(400, "bad_request", "Curseur invalide.");
    const limit = Math.min(Number(url.searchParams.get("limit")) || PULL_MAX_CHANGES, PULL_MAX_CHANGES);
    const cat = await syncCatalog();
    const page = await prisma.$transaction((tx) => readChanges(txQuery(tx), cat, node, cursor, limit), {
      timeout: 120_000,
      maxWait: 15_000,
    });
    return syncJson({ ok: true, ...page });
  });
}
