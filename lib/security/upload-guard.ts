import { auth } from "@/lib/auth";
import { clientIp } from "@/lib/security/client-ip";
import {
  enforceIpRateLimit,
  enforceRateLimit,
  RATE_LIMITS,
  RateLimitError,
  rateLimitResponse,
} from "@/lib/security/rate-limit";

/**
 * Garde commune des routes d'upload.
 *
 * - Utilisateur connecté : quota par compte.
 * - Anonyme : autorisé seulement si `allowAnonymous` (formulaires publics
 *   d'inscription et de candidature), avec un quota strict par IP.
 *
 * Renvoie `null` si la requête peut continuer, sinon la réponse d'erreur.
 */
export async function guardUpload(
  request: Request,
  options: { allowAnonymous: boolean },
): Promise<Response | null> {
  try {
    const session = await auth.api
      .getSession({ headers: request.headers })
      .catch(() => null);
    const userId = session?.user?.id;
    if (userId) {
      if ((session.user as { banned?: boolean | null }).banned) {
        return Response.json({ ok: false, message: "Compte suspendu." }, { status: 403 });
      }
      await enforceRateLimit(RATE_LIMITS.userUpload, userId);
      return null;
    }
    if (!options.allowAnonymous) {
      return Response.json({ ok: false, message: "Authentification requise." }, { status: 401 });
    }
    await enforceIpRateLimit(RATE_LIMITS.anonymousUploadIp, clientIp(request));
    return null;
  } catch (error) {
    if (error instanceof RateLimitError) return rateLimitResponse(error);
    throw error;
  }
}

/** Message d'erreur montrable : uniquement les refus de validation connus. */
export function publicUploadError(error: unknown, fallback: string) {
  const message = error instanceof Error ? error.message : "";
  // Les erreurs de validation de saveUploaded* sont en français et sans détail
  // interne ; tout le reste (disque, chemin…) reste dans les logs serveur.
  const safe = /^(Le |La |L'|L’|Format|Fichier|Aucun|Type|Taille|Extension)/i.test(message);
  return safe ? message : fallback;
}
