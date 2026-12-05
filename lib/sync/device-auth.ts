import "server-only";

import { auth } from "@/lib/auth";
import { ORG_ROLE } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";
import { syncConfig } from "@/lib/sync/config";
import { deviceKeyMatches } from "@/lib/sync/device-key";
import { SyncHttpError } from "@/lib/sync/http";

export const SYNC_DEVICE_ID_HEADER = "x-sync-device-id";
export const SYNC_DEVICE_KEY_HEADER = "x-sync-device-key";
export const SYNC_CLIENT_SCHEMA_HEADER = "x-sync-schema";

export type SyncDeviceContext = {
  deviceId: string;
  kind: "USER" | "KIOSK";
  branchId: string;
  organizationId: string;
  /** Utilisateur de la session (USER) ; null pour un kiosque. */
  userId: string | null;
};

export { generateDeviceKey, hashDeviceKey } from "@/lib/sync/device-key";

function splitRoles(value: string | null | undefined) {
  return (value ?? "")
    .split(",")
    .map((r) => r.trim().toLowerCase())
    .filter(Boolean);
}

/**
 * L'utilisateur a-t-il encore accès à la branche ?
 * BranchMember actif dans la branche, ou propriétaire de l'organisation.
 */
export async function userCanAccessBranch(userId: string, branchId: string) {
  const branch = await prisma.branch.findFirst({
    where: { id: branchId, isActive: true, organization: { isArchived: false } },
    select: { organizationId: true },
  });
  if (!branch) return false;

  const member = await prisma.member.findFirst({
    where: { userId, organizationId: branch.organizationId, isArchived: false },
    select: {
      role: true,
      branchMember: {
        where: { branchId, isActive: true },
        select: { id: true },
        take: 1,
      },
    },
  });
  if (!member) return false;
  if (member.branchMember.length > 0) return true;
  return splitRoles(member.role).includes(ORG_ROLE.OWNER);
}

/**
 * Authentifie un appel de synchro.
 * - Toujours : en-têtes `x-sync-device-id` + `x-sync-device-key`.
 * - Appareil USER : session better-auth valide (cookie ou bearer) du même
 *   utilisateur, qui a toujours accès à la branche.
 * - Appareil KIOSK : la clé suffit (révocable par un administrateur).
 */
export async function authenticateSyncRequest(
  request: Request,
): Promise<SyncDeviceContext> {
  const deviceId = request.headers.get(SYNC_DEVICE_ID_HEADER)?.trim();
  const deviceKey = request.headers.get(SYNC_DEVICE_KEY_HEADER)?.trim();
  if (!deviceId || !deviceKey) {
    throw new SyncHttpError(401, "unauthorized", "Appareil non identifié.");
  }

  const schemaHeader = request.headers.get(SYNC_CLIENT_SCHEMA_HEADER);
  if (schemaHeader != null) {
    const schema = Number.parseInt(schemaHeader, 10);
    if (!Number.isFinite(schema) || schema < syncConfig.minClientSchema) {
      throw new SyncHttpError(
        426,
        "client_outdated",
        "Mettez l'application à jour pour synchroniser.",
      );
    }
  }

  const device = await prisma.syncDevice.findUnique({
    where: { id: deviceId },
    select: {
      id: true,
      kind: true,
      keyHash: true,
      branchId: true,
      organizationId: true,
      userId: true,
      revokedAt: true,
      branch: { select: { isActive: true } },
    },
  });
  if (!device || !deviceKeyMatches(device.keyHash, deviceKey)) {
    throw new SyncHttpError(401, "device_unknown", "Appareil inconnu.");
  }
  if (device.revokedAt) {
    throw new SyncHttpError(403, "device_revoked", "Appareil révoqué.");
  }
  if (!device.branch.isActive) {
    throw new SyncHttpError(403, "forbidden", "Établissement inactif.");
  }

  if (device.kind === "USER") {
    const session = await auth.api.getSession({ headers: request.headers });
    const userId = session?.user?.id;
    if (!userId) {
      throw new SyncHttpError(401, "unauthorized", "Session expirée.");
    }
    if (userId !== device.userId) {
      throw new SyncHttpError(403, "forbidden", "Appareil d'un autre utilisateur.");
    }
    if (!(await userCanAccessBranch(userId, device.branchId))) {
      throw new SyncHttpError(403, "forbidden", "Accès à l'établissement retiré.");
    }
  }

  return {
    deviceId: device.id,
    kind: device.kind,
    branchId: device.branchId,
    organizationId: device.organizationId,
    userId: device.kind === "USER" ? device.userId : null,
  };
}
