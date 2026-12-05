import { prisma } from "@/lib/prisma";
import { syncConfig } from "@/lib/sync/config";
import { authenticateSyncRequest } from "@/lib/sync/device-auth";
import { checkPushRateLimit, processPush, pushBodySchema } from "@/lib/sync/handlers";
import { SyncHttpError, syncJson, withSyncErrors } from "@/lib/sync/http";

export const dynamic = "force-dynamic";

/**
 * POST /api/sync/v1/push
 * Body : { clientSentAt, mutations: [{ mutationId, type, payload, occurredAt, baseVersion? }] }
 * Réponse : un résultat par commande, dans l'ordre. Rejouer un lot est sans effet
 * (idempotence par mutationId).
 */
export async function POST(request: Request) {
  return withSyncErrors(async () => {
    const declared = Number.parseInt(request.headers.get("content-length") ?? "", 10);
    if (Number.isFinite(declared) && declared > syncConfig.pushMaxBytes) {
      throw new SyncHttpError(413, "payload_too_large", "Lot trop volumineux.");
    }

    const device = await authenticateSyncRequest(request);
    if (!checkPushRateLimit(device.deviceId)) {
      throw new SyncHttpError(429, "rate_limited", "Trop d'envois, réessayez dans une minute.");
    }

    const raw = await request.text();
    if (Buffer.byteLength(raw, "utf8") > syncConfig.pushMaxBytes) {
      throw new SyncHttpError(413, "payload_too_large", "Lot trop volumineux.");
    }

    let json: unknown;
    try {
      json = JSON.parse(raw);
    } catch {
      throw new SyncHttpError(400, "bad_request", "JSON invalide.");
    }
    const parsed = pushBodySchema.safeParse(json);
    if (!parsed.success) {
      throw new SyncHttpError(400, "bad_request", parsed.error.issues[0]?.message ?? "Lot invalide.");
    }
    if (parsed.data.mutations.length > syncConfig.pushMaxBatch) {
      throw new SyncHttpError(
        413,
        "payload_too_large",
        `Au plus ${syncConfig.pushMaxBatch} commandes par lot.`,
      );
    }

    const results = await processPush(device, parsed.data);
    await prisma.syncDevice.update({
      where: { id: device.deviceId },
      data: { lastSeenAt: new Date() },
    });

    return syncJson({ ok: true, results });
  });
}
