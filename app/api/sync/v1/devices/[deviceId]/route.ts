import { canWriteBranchAreaAsync } from "@/lib/auth/assert-branch-area-access";
import { getCachedSession } from "@/lib/auth/get-session-cached";
import { prisma } from "@/lib/prisma";
import { SyncHttpError, syncJson, withSyncErrors } from "@/lib/sync/http";

export const dynamic = "force-dynamic";

/**
 * Révoque un appareil. Autorisé pour son propriétaire (USER) ou pour un
 * utilisateur ayant l'écriture sur les présences de la branche ACTIVE de
 * l'appareil (KIOSK et appareils des autres).
 */
export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ deviceId: string }> },
) {
  return withSyncErrors(async () => {
    const { deviceId } = await params;
    const session = await getCachedSession();
    const userId = session?.user?.id;
    if (!session || !userId) {
      throw new SyncHttpError(401, "unauthorized", "Connexion requise.");
    }

    const device = await prisma.syncDevice.findUnique({
      where: { id: deviceId },
      select: { id: true, userId: true, branchId: true, organizationId: true, revokedAt: true },
    });
    if (!device) {
      throw new SyncHttpError(404, "device_unknown", "Appareil introuvable.");
    }

    const activeBranchId =
      session.branch?.id ??
      (session.session as { activeBranchId?: string | null } | undefined)?.activeBranchId ??
      null;
    const isOwner = device.userId === userId;
    const isBranchAdmin =
      activeBranchId === device.branchId &&
      (await canWriteBranchAreaAsync(
        "attendance",
        session,
        device.organizationId,
        device.branchId,
      ));
    if (!isOwner && !isBranchAdmin) {
      throw new SyncHttpError(403, "forbidden", "Révocation non autorisée.");
    }

    if (!device.revokedAt) {
      await prisma.syncDevice.update({
        where: { id: device.id },
        data: { revokedAt: new Date(), revokedById: userId },
      });
    }
    return syncJson({ ok: true, deviceId: device.id, revoked: true });
  });
}
