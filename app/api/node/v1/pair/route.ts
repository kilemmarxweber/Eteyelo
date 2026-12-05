import { z } from "zod";

import { pairNode, serverSchema } from "@/lib/node/server";
import { SyncHttpError, syncJson, withSyncErrors } from "@/lib/sync/http";

export const dynamic = "force-dynamic";

const pairSchema = z.object({
  email: z.string().trim().min(3).max(200),
  password: z.string().min(1).max(500),
  organizationId: z.string().min(1).max(64).optional(),
  label: z.string().trim().max(100).optional(),
  schemaHash: z.string().regex(/^[0-9a-f]{64}$/),
  appVersion: z.string().trim().max(50).optional(),
});

/** Version du schéma du VPS : le serveur local vérifie qu'il est à jour avant d'appairer. */
export async function GET() {
  return withSyncErrors(async () => {
    const { migrations, hash } = await serverSchema();
    return syncJson({ ok: true, schemaHash: hash, migrations });
  });
}

/**
 * Appaire un serveur local (nœud) à une organisation.
 * Le propriétaire de l'organisation s'identifie (email + mot de passe) ;
 * la clé du nœud n'est renvoyée qu'une fois.
 */
export async function POST(request: Request) {
  return withSyncErrors(async () => {
    const parsed = pairSchema.safeParse(await request.json().catch(() => ({})));
    if (!parsed.success) throw new SyncHttpError(400, "bad_request", "Paramètres d'appairage invalides.");
    const result = await pairNode(parsed.data);
    return syncJson({ ok: true, ...result }, { status: result.kind === "paired" ? 201 : 200 });
  });
}
