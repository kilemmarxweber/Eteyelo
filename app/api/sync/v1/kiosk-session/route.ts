import { authenticateSyncRequest } from "@/lib/sync/device-auth";
import { SyncHttpError, syncJson, withSyncErrors } from "@/lib/sync/http";
import {
  KIOSK_COOKIE,
  KIOSK_COOKIE_MAX_AGE,
  kioskCookiePath,
  kioskCookieValue,
} from "@/lib/auth/kiosk-access";

export const dynamic = "force-dynamic";

/**
 * Ouvre (ou renouvelle) la session en ligne d'un kiosque : à partir des
 * en-têtes d'appareil, pose un cookie httpOnly limité aux pages du kiosque.
 * Les server actions du kiosque n'acceptent que ce cookie (ou un responsable
 * connecté). Le cookie lui-même n'est pas lisible par le JavaScript.
 */
export async function POST(request: Request) {
  return withSyncErrors(async () => {
    const device = await authenticateSyncRequest(request);
    if (device.kind !== "KIOSK") {
      throw new SyncHttpError(403, "forbidden", "Réservé aux kiosques.");
    }
    const key = request.headers.get("x-sync-device-key")!.trim();

    const response = syncJson({ ok: true, branchId: device.branchId });
    response.cookies.set(KIOSK_COOKIE, kioskCookieValue(device.deviceId, key), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: kioskCookiePath(device.branchId),
      maxAge: KIOSK_COOKIE_MAX_AGE,
    });
    return response;
  });
}

/** Ferme la session en ligne du kiosque (désactivation sur ce poste). */
export async function DELETE(request: Request) {
  return withSyncErrors(async () => {
    const branchId = new URL(request.url).searchParams.get("branchId");
    if (!branchId) throw new SyncHttpError(400, "bad_request", "branchId requis.");
    const response = syncJson({ ok: true });
    response.cookies.set(KIOSK_COOKIE, "", { path: kioskCookiePath(branchId), maxAge: 0 });
    return response;
  });
}
