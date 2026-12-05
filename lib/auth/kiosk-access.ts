import "server-only";

import { cookies } from "next/headers";

import { canWriteBranchAreaAsync } from "@/lib/auth/assert-branch-area-access";
import { runAttendanceKiosk } from "@/lib/auth/attendance-kiosk-context";
import { getCachedSession } from "@/lib/auth/get-session-cached";
import { prisma } from "@/lib/prisma";
import { userCanAccessBranch } from "@/lib/sync/device-auth";
import { deviceKeyMatches } from "@/lib/sync/device-key";

/**
 * Accès aux actions en ligne du kiosque de pointage (/attendance/[branchId]).
 *
 * Le kiosque tourne avec des droits élargis sur la branche : il ne doit donc
 * répondre qu'à
 *  - un appareil KIOSK activé pour CETTE branche et non révoqué (cookie
 *    httpOnly posé par /api/sync/v1/kiosk-session), ou
 *  - un utilisateur connecté dont la branche active est celle du kiosque et
 *    qui a le droit d'écrire les présences.
 * Connaître le branchId ne suffit plus.
 */

export const KIOSK_COOKIE = "eteyelo_kiosk";

/** Le cookie n'est envoyé qu'aux pages (et server actions) de ce kiosque. */
export function kioskCookiePath(branchId: string) {
  return `/attendance/${branchId}`;
}

/** Durée maximale acceptée par les navigateurs (400 jours), renouvelée à chaque ouverture. */
export const KIOSK_COOKIE_MAX_AGE = 400 * 24 * 3600;

export function kioskCookieValue(deviceId: string, deviceKey: string) {
  return `${deviceId}.${deviceKey}`;
}

export type KioskAccess = "device" | "session" | null;

export class KioskAccessError extends Error {
  constructor() {
    super(
      "Kiosque non activé. Un responsable des présences doit l'activer sur ce poste.",
    );
    this.name = "KioskAccessError";
  }
}

/** Le cookie `raw` désigne-t-il un kiosque actif de cette branche ? (testable hors Next) */
export async function verifyKioskCookie(branchId: string, raw: string | undefined | null) {
  if (!raw || !branchId) return false;
  const dot = raw.indexOf(".");
  if (dot <= 0) return false;
  const deviceId = raw.slice(0, dot);
  const deviceKey = raw.slice(dot + 1);
  if (!deviceKey) return false;

  const device = await prisma.syncDevice.findUnique({
    where: { id: deviceId },
    select: {
      kind: true,
      keyHash: true,
      branchId: true,
      revokedAt: true,
      branch: { select: { isActive: true, organization: { select: { isArchived: true } } } },
    },
  });
  return Boolean(
    device &&
      device.kind === "KIOSK" &&
      device.branchId === branchId &&
      !device.revokedAt &&
      device.branch.isActive &&
      !device.branch.organization.isArchived &&
      deviceKeyMatches(device.keyHash, deviceKey),
  );
}

async function sessionAccess(branchId: string): Promise<boolean> {
  const session = await getCachedSession();
  const userId = session?.user?.id;
  if (!session || !userId) return false;
  const activeBranchId =
    session.branch?.id ??
    (session.session as { activeBranchId?: string | null } | undefined)?.activeBranchId ??
    null;
  const organizationId =
    session.organization?.id ?? session.session?.activeOrganizationId ?? null;
  // Les rôles de la session valent pour la branche active : on n'accepte que celle-ci.
  if (activeBranchId !== branchId || !organizationId) return false;
  if (!(await userCanAccessBranch(userId, branchId))) return false;
  return canWriteBranchAreaAsync("attendance", session, organizationId, branchId);
}

export async function resolveKioskAccess(branchId: string): Promise<KioskAccess> {
  if (typeof branchId !== "string" || !branchId) return null;
  if (await verifyKioskCookie(branchId, (await cookies()).get(KIOSK_COOKIE)?.value)) {
    return "device";
  }
  if (await sessionAccess(branchId)) return "session";
  return null;
}

/** Exécute `fn` dans le contexte kiosque, après contrôle d'accès. */
export async function runAuthorizedKiosk<T>(
  branchId: string,
  fn: () => Promise<T>,
): Promise<T> {
  if (!(await resolveKioskAccess(branchId))) throw new KioskAccessError();
  return runAttendanceKiosk(branchId, fn);
}
