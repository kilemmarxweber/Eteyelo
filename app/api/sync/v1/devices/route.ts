import { z } from "zod";

import { canWriteBranchAreaAsync } from "@/lib/auth/assert-branch-area-access";
import { getCachedSession } from "@/lib/auth/get-session-cached";
import { prisma } from "@/lib/prisma";
import { generateDeviceKey, hashDeviceKey, userCanAccessBranch } from "@/lib/sync/device-auth";
import { headCursor } from "@/lib/sync/changes";
import { cursorToString, SyncHttpError, syncJson, withSyncErrors } from "@/lib/sync/http";

export const dynamic = "force-dynamic";

const registerSchema = z.object({
  kind: z.enum(["USER", "KIOSK"]).default("USER"),
  label: z.string().trim().max(100).optional(),
  platform: z.string().trim().max(100).optional(),
  appVersion: z.string().trim().max(50).optional(),
  schemaVersion: z.number().int().min(1).max(10_000).optional(),
  /** Branche attendue par le client (kiosque) : doit être la branche active. */
  branchId: z.string().min(1).max(64).optional(),
});

/** Contexte : utilisateur connecté + branche ACTIVE de sa session. */
async function requireActiveBranch() {
  const session = await getCachedSession();
  const userId = session?.user?.id;
  const organizationId =
    session?.organization?.id ?? session?.session?.activeOrganizationId ?? null;
  const branchId =
    session?.branch?.id ??
    (session?.session as { activeBranchId?: string | null } | undefined)?.activeBranchId ??
    null;
  if (!session || !userId) {
    throw new SyncHttpError(401, "unauthorized", "Connexion requise.");
  }
  if (!organizationId || !branchId) {
    throw new SyncHttpError(400, "bad_request", "Aucun établissement actif.");
  }
  return { session, userId, organizationId, branchId };
}

async function canManageKiosks(ctx: Awaited<ReturnType<typeof requireActiveBranch>>) {
  return canWriteBranchAreaAsync("attendance", ctx.session, ctx.organizationId, ctx.branchId);
}

/**
 * Enregistre un appareil pour la branche active.
 * La clé n'est renvoyée qu'une seule fois : le client la garde en local.
 */
export async function POST(request: Request) {
  return withSyncErrors(async () => {
    const ctx = await requireActiveBranch();
    const parsed = registerSchema.safeParse(await request.json().catch(() => ({})));
    if (!parsed.success) {
      throw new SyncHttpError(400, "bad_request", "Paramètres d'appareil invalides.");
    }
    const input = parsed.data;

    if (input.branchId && input.branchId !== ctx.branchId) {
      throw new SyncHttpError(
        409,
        "branch_mismatch",
        "Basculez d'abord sur l'établissement de ce kiosque, puis réessayez.",
      );
    }

    if (!(await userCanAccessBranch(ctx.userId, ctx.branchId))) {
      throw new SyncHttpError(403, "forbidden", "Accès à l'établissement refusé.");
    }
    if (input.kind === "KIOSK" && !(await canManageKiosks(ctx))) {
      throw new SyncHttpError(403, "forbidden", "Droit d'écriture sur les présences requis.");
    }

    const key = generateDeviceKey();
    const device = await prisma.syncDevice.create({
      data: {
        kind: input.kind,
        label: input.label,
        platform: input.platform,
        appVersion: input.appVersion,
        schemaVersion: input.schemaVersion ?? 1,
        keyHash: hashDeviceKey(key),
        branchId: ctx.branchId,
        organizationId: ctx.organizationId,
        userId: input.kind === "USER" ? ctx.userId : null,
        createdById: ctx.userId,
      },
      select: { id: true, kind: true, branchId: true, organizationId: true, createdAt: true },
    });

    return syncJson(
      {
        ok: true,
        device: { ...device, key },
        // Le client doit faire un bootstrap avant de tirer depuis ce curseur.
        headCursor: cursorToString(await headCursor()),
      },
      { status: 201 },
    );
  });
}

/** Liste les appareils de la branche active (tous si gestion des kiosques, sinon les siens). */
export async function GET() {
  return withSyncErrors(async () => {
    const ctx = await requireActiveBranch();
    const all = await canManageKiosks(ctx);
    const devices = await prisma.syncDevice.findMany({
      where: {
        branchId: ctx.branchId,
        ...(all ? {} : { userId: ctx.userId }),
      },
      select: {
        id: true,
        kind: true,
        label: true,
        platform: true,
        appVersion: true,
        userId: true,
        createdById: true,
        lastSeenAt: true,
        revokedAt: true,
        createdAt: true,
        lastPullAt: true,
      },
      orderBy: { createdAt: "desc" },
    });
    return syncJson({ ok: true, devices });
  });
}
