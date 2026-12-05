import { normalizePhoneE164 } from "@/lib/mobile/phone";
import { verifyMobileOtp } from "@/lib/mobile/otp";
import {
  createMobileSession,
  ensureUserForPhone,
  isProfileComplete,
} from "@/lib/mobile/session";
import { buildMePayload, jsonError, jsonOk } from "@/lib/mobile/http";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { clientIp } from "@/lib/security/client-ip";
import {
  enforceIpRateLimit,
  RATE_LIMITS,
  RateLimitError,
  rateLimitResponse,
} from "@/lib/security/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { phone?: string; code?: string };
    const phone = normalizePhoneE164(body.phone ?? "");
    const code = (body.code ?? "").trim();

    if (!phone) {
      return jsonError("Numéro de téléphone invalide.", 400);
    }
    if (!/^\d{6}$/.test(code)) {
      return jsonError("Code OTP invalide.", 400);
    }

    await enforceIpRateLimit(RATE_LIMITS.otpVerifyIp, clientIp(request));

    await verifyMobileOtp(phone, code);
    const user = await ensureUserForPhone(phone);

    if (user.banned) {
      return jsonError("Compte suspendu.", 403);
    }

    const ip = clientIp(request);
    const userAgent = request.headers.get("user-agent");

    const session = await createMobileSession({
      userId: user.id,
      ipAddress: ip,
      userAgent,
    });

    // Session Better Auth via Bearer pour les appels suivants
    const h = new Headers(await headers());
    h.set("authorization", `Bearer ${session.token}`);

    const authSession = await auth.api.getSession({ headers: h });
    const me = authSession
      ? await buildMePayload(authSession)
      : {
          user: {
            id: user.id,
            name: user.name,
            prenom: user.prenom,
            postnom: user.postnom,
            image: user.image,
            telephone: user.telephone ?? phone,
            email: user.email,
            role: user.role,
          },
          profileComplete: isProfileComplete(user),
          needsOnboarding: !isProfileComplete(user),
          activeOrganizationId: session.activeOrganizationId,
          organizations: [],
          messagingEnabledForActiveOrg: false,
        };

    return jsonOk(
      {
        token: session.token,
        expiresAt: session.expiresAt.toISOString(),
        ...me,
      },
      {
        headers: {
          "set-auth-token": session.token,
          "Access-Control-Expose-Headers": "set-auth-token",
        },
      },
    );
  } catch (error) {
    if (error instanceof RateLimitError) return rateLimitResponse(error);
    const message =
      error instanceof Error ? error.message : "Vérification échouée.";
    if (message.includes("incorrect")) return jsonError(message, 401);
    console.error("[mobile-otp-verify]", error);
    return jsonError("Vérification échouée.", 500);
  }
}
