import { createHash } from "node:crypto";

import { Prisma } from "@/prisma/generated/prisma/client";
import { prisma } from "@/lib/prisma";

/**
 * Idempotence des opérations sensibles.
 *
 * Principe : le client génère UNE clé par intention (ex. un paiement) et la
 * renvoie à l'identique à chaque réessai. Le serveur enregistre la clé dans la
 * MÊME transaction SQL que l'opération :
 *  - transaction validée  → la clé existe, un réessai renvoie le résultat initial ;
 *  - transaction annulée  → la clé n'existe pas, le réessai exécute l'opération ;
 *  - deux envois simultanés → l'index unique bloque le second jusqu'à la fin du
 *    premier, puis le second devient un réessai.
 * Aucun état « en cours » ne peut donc rester bloqué après une coupure.
 */

export type IdempotencyClaim = {
  key: string;
  branchId: string;
  actorId: string;
  operationType: string;
  requestHash: string;
};

export class IdempotencyConflictError extends Error {
  constructor() {
    super(
      "Cette opération a déjà été enregistrée avec un contenu différent. Actualisez la page avant de recommencer.",
    );
    this.name = "IdempotencyConflictError";
  }
}

const KEY_PATTERN = /^[A-Za-z0-9_-]{16,128}$/;

export function isValidIdempotencyKey(key: unknown): key is string {
  return typeof key === "string" && KEY_PATTERN.test(key);
}

function stable(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(stable);
  if (value instanceof Date) return value.toISOString();
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .filter(([, v]) => v !== undefined)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => [k, stable(v)]),
    );
  }
  return value;
}

/** Empreinte du contenu normalisé (ordre des clés indifférent). */
export function hashRequest(payload: unknown): string {
  return createHash("sha256").update(JSON.stringify(stable(payload))).digest("hex");
}

type Tx = Prisma.TransactionClient;

function toJson(value: unknown): Prisma.InputJsonValue {
  return JSON.parse(
    JSON.stringify(value, (_k, v) => (typeof v === "bigint" ? v.toString() : v)),
  ) as Prisma.InputJsonValue;
}

/**
 * Exécute `body` dans la transaction `tx` en y inscrivant la clé.
 * Sans clé (anciens clients), `body` s'exécute normalement.
 */
export async function withIdempotencyInTx<T>(
  tx: Tx,
  claim: IdempotencyClaim | null,
  body: () => Promise<T>,
): Promise<T> {
  if (!claim) return body();
  const record = await tx.idempotencyRecord.create({
    data: { ...claim },
    select: { id: true },
  });
  const out = await body();
  await tx.idempotencyRecord.update({
    where: { id: record.id },
    data: { response: toJson(out), processedAt: new Date() },
  });
  return out;
}

/**
 * Après un échec de transaction : si la clé existe (opération déjà validée par
 * un envoi précédent ou simultané), renvoie le résultat initial. Sinon `null`.
 */
export async function findIdempotentReplay<T>(
  claim: IdempotencyClaim | null,
): Promise<{ response: T | null } | null> {
  if (!claim) return null;
  const existing = await prisma.idempotencyRecord.findUnique({
    where: {
      branchId_operationType_key: {
        branchId: claim.branchId,
        operationType: claim.operationType,
        key: claim.key,
      },
    },
    select: { requestHash: true, response: true },
  });
  if (!existing) return null;
  if (existing.requestHash !== claim.requestHash) throw new IdempotencyConflictError();
  return { response: (existing.response as T | null) ?? null };
}

/**
 * Verrou transactionnel PostgreSQL (libéré au COMMIT/ROLLBACK) : sérialise les
 * opérations concurrentes sur une même ressource (ex. les paiements d'un parent),
 * pour que deux caisses ne lisent pas le même solde restant en même temps.
 */
export async function lockResource(tx: Tx, resource: string) {
  await tx.$queryRaw`select pg_advisory_xact_lock(hashtextextended(${resource}, 0))::text as locked`;
}

/** Purge des clés anciennes (le paiement, lui, garde sa référence permanente). */
export async function purgeIdempotencyRecords(olderThanDays = 30) {
  const before = new Date(Date.now() - olderThanDays * 86_400_000);
  return prisma.idempotencyRecord.deleteMany({ where: { createdAt: { lt: before } } });
}
