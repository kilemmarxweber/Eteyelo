import { NextResponse } from "next/server";
import { MessagingApiError } from "@/lib/messaging-client";
import { normalizePhoneE164 } from "@/lib/mobile/phone";
import { requestMobileOtp } from "@/lib/mobile/otp";
import { jsonError, jsonOk } from "@/lib/mobile/http";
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
    await enforceIpRateLimit(RATE_LIMITS.otpRequestIp, clientIp(request));
    const body = (await request.json()) as { phone?: string };
    const phone = normalizePhoneE164(body.phone ?? "");
    if (!phone) {
      return jsonError("Numéro de téléphone invalide.", 400);
    }

    const result = await requestMobileOtp(phone);
    // Toujours 200 pour ne pas fuiter l'existence du compte
    return jsonOk(result);
  } catch (error) {
    if (error instanceof RateLimitError) return rateLimitResponse(error);
    if (error instanceof MessagingApiError) {
      return NextResponse.json(
        {
          ok: false,
          success: false,
          code: error.code,
          message: error.message,
          error: error.message,
        },
        {
          status:
            error.status >= 400 && error.status < 600 ? error.status : 422,
        },
      );
    }
    const message =
      error instanceof Error ? error.message : "Impossible d'envoyer le code.";
    const status = message.includes("Trop de demandes") ? 429 : 500;
    return jsonError(message, status);
  }
}
