/**
 * Limiteur de débit à fenêtre fixe.
 *
 * Redis (partagé entre le serveur Next, les workers et plusieurs instances)
 * quand il est joignable ; sinon compteur en mémoire du processus, pour que la
 * protection ne disparaisse pas quand Redis est arrêté.
 *
 * Clés : `rl:<bucket>:<identifiant>`. L'identifiant est choisi par l'appelant
 * (utilisateur, téléphone, IP…) : ne pas limiter un établissement entier
 * sur une seule IP quand un identifiant plus fin existe.
 */

export type RateLimitRule = {
  /** Nom stable du compteur, ex. "otp-verify-phone". */
  bucket: string;
  /** Nombre de requêtes autorisées dans la fenêtre. */
  limit: number;
  /** Durée de la fenêtre en millisecondes. */
  windowMs: number;
};

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  /** Millisecondes avant la réouverture de la fenêtre. */
  retryAfterMs: number;
};

type MemoryEntry = { count: number; resetAt: number };
const memory = new Map<string, MemoryEntry>();
const MEMORY_MAX_KEYS = 50_000;

function memoryHit(key: string, windowMs: number): { count: number; ttlMs: number } {
  const now = Date.now();
  let entry = memory.get(key);
  if (!entry || entry.resetAt <= now) {
    if (memory.size >= MEMORY_MAX_KEYS) {
      for (const [k, v] of memory) {
        if (v.resetAt <= now) memory.delete(k);
      }
      // Toujours plein : on retire les plus anciennes (ordre d'insertion).
      if (memory.size >= MEMORY_MAX_KEYS) {
        const drop = memory.size - MEMORY_MAX_KEYS + 1;
        let i = 0;
        for (const k of memory.keys()) {
          if (i++ >= drop) break;
          memory.delete(k);
        }
      }
    }
    entry = { count: 0, resetAt: now + windowMs };
    memory.set(key, entry);
  }
  entry.count += 1;
  return { count: entry.count, ttlMs: entry.resetAt - now };
}

async function redisHit(
  key: string,
  windowMs: number,
): Promise<{ count: number; ttlMs: number } | null> {
  if (process.env.RATE_LIMIT_DRIVER === "memory") return null;
  try {
    const { ensureRedisReady } = await import("@/src/redis/redis");
    const redis = await ensureRedisReady(300);
    const results = await redis
      .multi()
      .incr(key)
      .pexpire(key, windowMs, "NX")
      .pttl(key)
      .exec();
    if (!results) return null;
    const count = Number(results[0]?.[1] ?? 0);
    let ttlMs = Number(results[2]?.[1] ?? windowMs);
    if (ttlMs < 0) {
      // Redis < 7 (pas de NX sur PEXPIRE) : poser l'expiration une fois.
      await redis.pexpire(key, windowMs);
      ttlMs = windowMs;
    }
    return { count, ttlMs };
  } catch {
    return null;
  }
}

export async function hitRateLimit(
  rule: RateLimitRule,
  identifier: string,
): Promise<RateLimitResult> {
  const key = `rl:${rule.bucket}:${identifier}`;
  const hit = (await redisHit(key, rule.windowMs)) ?? memoryHit(key, rule.windowMs);
  return {
    allowed: hit.count <= rule.limit,
    remaining: Math.max(rule.limit - hit.count, 0),
    retryAfterMs: Math.max(hit.ttlMs, 0),
  };
}

/** Remet un compteur à zéro (ex. après un succès de connexion). */
export async function resetRateLimit(rule: RateLimitRule, identifier: string) {
  const key = `rl:${rule.bucket}:${identifier}`;
  memory.delete(key);
  if (process.env.RATE_LIMIT_DRIVER === "memory") return;
  try {
    const { ensureRedisReady } = await import("@/src/redis/redis");
    const redis = await ensureRedisReady(300);
    await redis.del(key);
  } catch {
    // Redis absent : seul le compteur mémoire existait.
  }
}

export class RateLimitError extends Error {
  readonly retryAfterSec: number;
  constructor(retryAfterMs: number, message = "Trop de tentatives. Réessayez plus tard.") {
    super(message);
    this.name = "RateLimitError";
    this.retryAfterSec = Math.max(Math.ceil(retryAfterMs / 1000), 1);
  }
}

let warnedUnknownIp = false;

/**
 * Limite par adresse IP. Si l'IP est inconnue (nginx ne transmet ni X-Real-IP
 * ni X-Forwarded-For), la limite est ignorée plutôt que d'enfermer tous les
 * utilisateurs dans un même compteur ; un avertissement est journalisé.
 */
export async function enforceIpRateLimit(rule: RateLimitRule, ip: string) {
  if (!ip || ip === "unknown") {
    if (!warnedUnknownIp) {
      warnedUnknownIp = true;
      console.warn(
        "[rate-limit] IP client inconnue : configurez nginx (proxy_set_header X-Real-IP $remote_addr). Limites par IP désactivées.",
      );
    }
    return null;
  }
  return enforceRateLimit(rule, ip);
}

/** Lève RateLimitError si la limite est dépassée. */
export async function enforceRateLimit(rule: RateLimitRule, identifier: string) {
  const result = await hitRateLimit(rule, identifier);
  if (!result.allowed) throw new RateLimitError(result.retryAfterMs);
  return result;
}

export function rateLimitResponse(error: RateLimitError) {
  return Response.json(
    { ok: false, error: error.message, code: "RATE_LIMITED" },
    { status: 429, headers: { "Retry-After": String(error.retryAfterSec) } },
  );
}

/** Règles partagées : un seul endroit pour les ajuster. */
export const RATE_LIMITS = {
  otpRequestIp: { bucket: "otp-request-ip", limit: 20, windowMs: 60 * 60_000 },
  otpVerifyPhone: { bucket: "otp-verify-phone", limit: 5, windowMs: 15 * 60_000 },
  otpVerifyIp: { bucket: "otp-verify-ip", limit: 30, windowMs: 15 * 60_000 },
  anonymousUploadIp: { bucket: "upload-anon-ip", limit: 15, windowMs: 60 * 60_000 },
  userUpload: { bucket: "upload-user", limit: 120, windowMs: 10 * 60_000 },
  smsInboundIp: { bucket: "sms-inbound-ip", limit: 120, windowMs: 60_000 },
} satisfies Record<string, RateLimitRule>;
