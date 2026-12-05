import { z } from "zod";

import { applyPush, PUSH_MAX_CHANGES } from "@/lib/node/replication";
import { assertSameSchema, authenticateNode, NODE_SCHEMA_HEADER, syncCatalog, txQuery } from "@/lib/node/server";
import { prisma } from "@/lib/prisma";
import { SyncHttpError, syncJson, withSyncErrors } from "@/lib/sync/http";

export const dynamic = "force-dynamic";

const batchSchema = z.object({
  upTo: z.string().regex(/^\d{1,19}\.\d{1,19}$/),
  clientNow: z.string().datetime(),
  changes: z
    .array(
      z.object({
        tbl: z.string().min(1).max(100),
        key: z.string().min(1).max(500),
        op: z.enum(["U", "D"]),
        row: z.string().max(5_000_000).nullable(),
        at: z.string().datetime(),
      }),
    )
    .max(PUSH_MAX_CHANGES),
});

/**
 * Changements faits sur un serveur local (créations, modifications,
 * suppressions). Appliqués dans une transaction avec le curseur du nœud :
 * un lot renvoyé après une coupure n'est jamais appliqué deux fois.
 */
export async function POST(request: Request) {
  return withSyncErrors(async () => {
    const node = await authenticateNode(request);
    await assertSameSchema(request.headers.get(NODE_SCHEMA_HEADER));
    const parsed = batchSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) throw new SyncHttpError(400, "bad_request", "Lot de changements invalide.");
    const cat = await syncCatalog();
    const result = await prisma.$transaction(
      (tx) => applyPush(txQuery(tx), cat, node, parsed.data),
      { timeout: 120_000, maxWait: 15_000 },
    );
    return syncJson({ ok: true, ...result });
  });
}
