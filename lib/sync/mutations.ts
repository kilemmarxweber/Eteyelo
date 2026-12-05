import "server-only";

import { z, type ZodType } from "zod";

import { Prisma } from "@/prisma/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { syncConfig } from "@/lib/sync/config";
import type { SyncDeviceContext } from "@/lib/sync/device-auth";

/**
 * Push = lot ordonné de **commandes métier** (pas de lignes SQL).
 * Chaque type de commande est déclaré par `registerSyncHandler` avec :
 * - un schéma zod du payload,
 * - les types d'appareils autorisés,
 * - un handler qui revérifie les droits et applique la règle de conflit.
 *
 * Les handlers DOIVENT être idempotents sur une clé naturelle (ex. pointage
 * unique par personne/séance) : en cas de crash entre l'application et
 * l'enregistrement du résultat, la commande est rejouée.
 *
 * Attention : les helpers d'accès existants (requireBranchContext…) lisent la
 * branche ACTIVE de la session, qui peut différer de `ctx.branchId`. Un
 * handler doit toujours travailler sur `ctx.branchId`.
 */

export type SyncHandlerContext = SyncDeviceContext & {
  mutationId: string;
  /** Heure de l'action, corrigée du décalage d'horloge de l'appareil. */
  occurredAt: Date;
  receivedAt: Date;
  clockSkewMs: number;
  /** `updatedAt` de la ligne vue par le client au moment de l'action. */
  baseVersion: string | null;
};

export type SyncHandlerOutcome =
  | { status: "applied"; result?: unknown; flagged?: boolean }
  | { status: "rejected"; code: string; reason: string }
  | { status: "conflict"; code: string; reason: string; server?: unknown };

export type SyncHandler<P> = {
  schema: ZodType<P>;
  deviceKinds: ReadonlyArray<SyncDeviceContext["kind"]>;
  handle(ctx: SyncHandlerContext, payload: P): Promise<SyncHandlerOutcome>;
};

const handlers = new Map<string, SyncHandler<unknown>>();

export function registerSyncHandler<P>(type: string, handler: SyncHandler<P>) {
  if (handlers.has(type)) {
    throw new Error(`Handler de synchro déjà déclaré : ${type}`);
  }
  handlers.set(type, handler as SyncHandler<unknown>);
}

export function listSyncHandlerTypes() {
  return [...handlers.keys()];
}

/** Réservé aux tests. */
export function unregisterSyncHandler(type: string) {
  handlers.delete(type);
}

export const pushBodySchema = z.object({
  /** Horloge de l'appareil au moment de l'envoi (sert à mesurer le décalage). */
  clientSentAt: z.string().datetime({ offset: true }),
  mutations: z
    .array(
      z.object({
        mutationId: z.string().uuid(),
        type: z.string().min(1).max(100),
        payload: z.unknown(),
        occurredAt: z.string().datetime({ offset: true }),
        baseVersion: z.string().datetime({ offset: true }).nullish(),
      }),
    )
    .min(1),
});

export type PushBody = z.infer<typeof pushBodySchema>;

export type PushResult = {
  mutationId: string;
  status:
    | "applied"
    | "rejected"
    | "conflict"
    /** Une autre requête traite déjà cette commande : réessayer plus tard. */
    | "processing"
    /** Erreur serveur inattendue : réessayer (le lot s'arrête là). */
    | "retry"
    /** Non traitée car une commande précédente du lot doit être réessayée. */
    | "skipped";
  duplicate?: boolean;
  flagged?: boolean;
  code?: string;
  reason?: string;
  result?: unknown;
};

function isUniqueViolation(error: unknown) {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002"
  );
}

function storedToResult(row: {
  mutationId: string;
  status: string;
  flagged: boolean;
  result: Prisma.JsonValue;
  error: string | null;
}): PushResult {
  const stored = (row.result ?? {}) as { code?: string; reason?: string; result?: unknown };
  return {
    mutationId: row.mutationId,
    status: row.status.toLowerCase() as PushResult["status"],
    duplicate: true,
    flagged: row.flagged || undefined,
    code: stored.code,
    reason: stored.reason ?? row.error ?? undefined,
    result: stored.result,
  };
}

/** Réserve la commande (idempotence). Retourne un résultat si déjà connue. */
async function claimMutation(
  device: SyncDeviceContext,
  m: PushBody["mutations"][number],
  meta: { occurredAt: Date; clockSkewMs: number; flagged: boolean },
): Promise<PushResult | null> {
  try {
    await prisma.syncMutation.create({
      data: {
        mutationId: m.mutationId,
        deviceId: device.deviceId,
        userId: device.userId,
        branchId: device.branchId,
        type: m.type,
        occurredAt: meta.occurredAt,
        clockSkewMs: meta.clockSkewMs,
        flagged: meta.flagged,
      },
    });
    return null;
  } catch (error) {
    if (!isUniqueViolation(error)) throw error;
  }

  const existing = await prisma.syncMutation.findUnique({
    where: { mutationId: m.mutationId },
    select: {
      mutationId: true,
      deviceId: true,
      status: true,
      flagged: true,
      result: true,
      error: true,
    },
  });
  if (!existing) {
    // Purgée entre-temps : très improbable, on laisse le client réessayer.
    return { mutationId: m.mutationId, status: "retry" };
  }
  if (existing.deviceId !== device.deviceId) {
    return {
      mutationId: m.mutationId,
      status: "rejected",
      code: "mutation_id_conflict",
      reason: "Identifiant de commande déjà utilisé par un autre appareil.",
    };
  }
  if (existing.status !== "PROCESSING") {
    return storedToResult(existing);
  }

  // Bloquée en PROCESSING (crash ?) : reprise si assez ancienne.
  const staleBefore = new Date(Date.now() - syncConfig.processingStaleMs);
  const reclaimed = await prisma.syncMutation.updateMany({
    where: {
      mutationId: m.mutationId,
      status: "PROCESSING",
      receivedAt: { lt: staleBefore },
    },
    data: { receivedAt: new Date(), attempts: { increment: 1 } },
  });
  return reclaimed.count === 1
    ? null
    : { mutationId: m.mutationId, status: "processing" };
}

async function finishMutation(mutationId: string, outcome: SyncHandlerOutcome, flagged: boolean) {
  const status =
    outcome.status === "applied"
      ? "APPLIED"
      : outcome.status === "conflict"
        ? "CONFLICT"
        : "REJECTED";
  const result =
    outcome.status === "applied"
      ? { result: outcome.result ?? null }
      : { code: outcome.code, reason: outcome.reason, ...(outcome.status === "conflict" ? { result: outcome.server ?? null } : {}) };
  await prisma.syncMutation.update({
    where: { mutationId },
    data: {
      status,
      flagged,
      result: result as Prisma.InputJsonValue,
      error: outcome.status === "applied" ? null : outcome.reason,
      processedAt: new Date(),
    },
  });
}

/**
 * Corrige l'heure de l'action avec le décalage mesuré sur ce lot :
 * skew = horloge serveur − horloge appareil (au moment de l'envoi).
 * Un écart sous `clockSkewToleranceMs` n'est pas corrigé (latence réseau).
 */
export function correctOccurredAt(params: {
  occurredAt: Date;
  clientSentAt: Date;
  receivedAt: Date;
}) {
  const skew = params.receivedAt.getTime() - params.clientSentAt.getTime();
  const applied = Math.abs(skew) <= syncConfig.clockSkewToleranceMs ? 0 : skew;
  let corrected = new Date(params.occurredAt.getTime() + applied);
  let flagged = Math.abs(skew) > syncConfig.maxClockSkewMs;
  // Une action ne peut pas être dans le futur.
  if (corrected.getTime() > params.receivedAt.getTime() + 60_000) {
    corrected = params.receivedAt;
    flagged = true;
  }
  return { occurredAt: corrected, clockSkewMs: skew, flagged };
}

export async function processPush(
  device: SyncDeviceContext,
  body: PushBody,
): Promise<PushResult[]> {
  const receivedAt = new Date();
  const clientSentAt = new Date(body.clientSentAt);
  const results: PushResult[] = [];
  let halted = false;

  for (const m of body.mutations) {
    if (halted) {
      results.push({ mutationId: m.mutationId, status: "skipped" });
      continue;
    }

    const handler = handlers.get(m.type);
    if (!handler) {
      results.push({
        mutationId: m.mutationId,
        status: "rejected",
        code: "unknown_type",
        reason: `Type de commande inconnu : ${m.type}`,
      });
      continue;
    }

    const time = correctOccurredAt({
      occurredAt: new Date(m.occurredAt),
      clientSentAt,
      receivedAt,
    });

    const known = await claimMutation(device, m, time);
    if (known) {
      results.push(known);
      if (known.status === "retry" || known.status === "processing") halted = true;
      continue;
    }

    let outcome: SyncHandlerOutcome;
    if (!handler.deviceKinds.includes(device.kind)) {
      outcome = {
        status: "rejected",
        code: "device_kind_forbidden",
        reason: "Commande non autorisée pour ce type d'appareil.",
      };
    } else if (
      receivedAt.getTime() - time.occurredAt.getTime() >
      syncConfig.maxOfflineAgeHours * 3_600_000
    ) {
      outcome = {
        status: "rejected",
        code: "too_old",
        reason: `Action hors ligne trop ancienne (> ${syncConfig.maxOfflineAgeHours} h).`,
      };
    } else {
      const parsed = handler.schema.safeParse(m.payload);
      if (!parsed.success) {
        outcome = {
          status: "rejected",
          code: "invalid_payload",
          reason: parsed.error.issues.map((i) => i.message).join("; "),
        };
      } else {
        try {
          outcome = await handler.handle(
            {
              ...device,
              mutationId: m.mutationId,
              occurredAt: time.occurredAt,
              receivedAt,
              clockSkewMs: time.clockSkewMs,
              baseVersion: m.baseVersion ?? null,
            },
            parsed.data,
          );
        } catch (error) {
          console.error(`[sync] handler ${m.type} a échoué`, error);
          // Libère la réservation pour permettre une reprise propre.
          await prisma.syncMutation
            .delete({ where: { mutationId: m.mutationId } })
            .catch(() => undefined);
          results.push({ mutationId: m.mutationId, status: "retry" });
          halted = true;
          continue;
        }
      }
    }

    const flagged = time.flagged || (outcome.status === "applied" && !!outcome.flagged);
    await finishMutation(m.mutationId, outcome, flagged);
    results.push({
      mutationId: m.mutationId,
      status: outcome.status,
      flagged: flagged || undefined,
      ...(outcome.status === "applied"
        ? { result: outcome.result }
        : {
            code: outcome.code,
            reason: outcome.reason,
            ...(outcome.status === "conflict" ? { result: outcome.server } : {}),
          }),
    });
  }

  return results;
}

// ─── Limite de débit (mémoire du processus ; suffisant pour une instance PM2) ─

const pushWindows = new Map<string, { start: number; count: number }>();

export function checkPushRateLimit(deviceId: string) {
  const now = Date.now();
  const win = pushWindows.get(deviceId);
  if (!win || now - win.start >= 60_000) {
    pushWindows.set(deviceId, { start: now, count: 1 });
    if (pushWindows.size > 10_000) {
      for (const [key, value] of pushWindows) {
        if (now - value.start >= 60_000) pushWindows.delete(key);
      }
    }
    return true;
  }
  win.count += 1;
  return win.count <= syncConfig.pushRateLimitPerMinute;
}
