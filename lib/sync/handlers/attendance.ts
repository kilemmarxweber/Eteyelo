import "server-only";

import { z } from "zod";

import {
  checkInByScanAction,
  checkInPersonByIdAction,
  findOpenCheckoutForPersonAction,
} from "@/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/attendance/attendance-scan.action";
import {
  recordNormalCheckoutAction,
  recordPersonnelEarlyExitAction,
  recordStudentEarlyExitAction,
  recordTeacherEarlyExitAction,
} from "@/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/attendance/attendance-exit.action";
import type { AttendanceCheckInResult } from "@/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/attendance/attendance-scan-types";
import { runAttendanceKiosk } from "@/lib/auth/attendance-kiosk-context";
import { attendanceGeoCoordsSchema } from "@/lib/attendance-geo-schema";
import { runAtTime } from "@/lib/sync/clock";
import {
  registerSyncHandler,
  type SyncHandlerContext,
  type SyncHandlerOutcome,
} from "@/lib/sync/mutations";
import { AttendanceExitReason } from "@/prisma/generated/prisma/client";

/**
 * Pointage hors ligne (kiosque).
 *
 * Les commandes visent une PERSONNE, jamais un id de présence : hors ligne,
 * l'arrivée peut être elle-même encore en file d'attente. Le serveur rejoue la
 * logique métier existante (séance du jour, retard, fenêtre de sortie, rayon
 * GPS) dans le contexte du kiosque et à l'heure de l'action (`occurredAt`).
 *
 * Idempotence : une arrivée rejouée trouve l'arrivée déjà ouverte (pas de
 * double pointage) ; une sortie rejouée trouve « sortie déjà enregistrée ».
 */

const personTypeSchema = z.enum(["student", "teacher", "personnel"]);

const checkInSchema = z.union([
  z.object({
    via: z.literal("scan"),
    code: z.string().trim().min(1).max(2000),
    coords: attendanceGeoCoordsSchema,
  }),
  z.object({
    via: z.literal("person"),
    personType: personTypeSchema,
    personId: z.string().min(1).max(64),
    coords: attendanceGeoCoordsSchema,
  }),
]);

const checkOutSchema = z
  .object({
    personType: personTypeSchema,
    personId: z.string().min(1).max(64),
    mode: z.enum(["normal", "early"]),
    reasonCode: z.nativeEnum(AttendanceExitReason).optional(),
    reasonNote: z.string().trim().max(500).optional(),
  })
  .refine((v) => v.mode === "normal" || v.reasonCode, {
    message: "Motif requis pour une sortie anticipée.",
    path: ["reasonCode"],
  });

type CheckInPayload = z.infer<typeof checkInSchema>;
type CheckOutPayload = z.infer<typeof checkOutSchema>;

/** Contexte kiosque de la branche de l'appareil + heure de l'action. */
function asKioskAt<T>(ctx: SyncHandlerContext, fn: () => Promise<T>) {
  return runAttendanceKiosk(ctx.branchId, () => runAtTime(ctx.occurredAt, fn));
}

function summarize(result: AttendanceCheckInResult) {
  return {
    ok: result.ok,
    message: result.message,
    personType: result.personType ?? null,
    personId: result.person?.id ?? null,
    personName: result.person?.name ?? null,
    status: result.status ?? null,
    statusLabel: result.statusLabel ?? null,
    sessionLabel: result.sessionLabel ?? null,
    checkedAt: result.checkedAt ?? null,
    attendanceId: result.attendanceId ?? null,
  };
}

export function checkInOutcome(
  result: AttendanceCheckInResult | null,
): SyncHandlerOutcome {
  if (!result) {
    return {
      status: "rejected",
      code: "person_not_found",
      reason: "Code inconnu dans cet établissement.",
    };
  }
  if (result.ok) {
    return { status: "applied", result: summarize(result) };
  }
  // Arrivée déjà ouverte (pointée ailleurs ou commande rejouée) : l'état
  // voulu est atteint, rien à corriger.
  if (result.needsCheckout) {
    return {
      status: "applied",
      result: { ...summarize(result), alreadyCheckedIn: true },
    };
  }
  return {
    status: "rejected",
    code: /d[ée]j[àa] point/i.test(result.message)
      ? "already_closed"
      : "checkin_refused",
    reason: result.message,
  };
}

registerSyncHandler<CheckInPayload>("attendance.checkIn", {
  schema: checkInSchema,
  deviceKinds: ["KIOSK"],
  async handle(ctx, payload) {
    const result = await asKioskAt(ctx, () =>
      payload.via === "scan"
        ? checkInByScanAction(payload.code, payload.coords)
        : checkInPersonByIdAction(
            payload.personType,
            payload.personId,
            payload.coords,
          ),
    );
    return checkInOutcome(result);
  },
});

type ZsaTuple = [unknown, { message?: string; name?: string } | null];

/** zsa capture toutes les erreurs : on ne refuse que les erreurs métier. */
function isTechnicalError(error: { message?: string; name?: string }) {
  return (
    /prisma/i.test(error.name ?? "") ||
    /can't reach database|connection|timed? ?out|ECONN/i.test(error.message ?? "")
  );
}

registerSyncHandler<CheckOutPayload>("attendance.checkOut", {
  schema: checkOutSchema,
  deviceKinds: ["KIOSK"],
  async handle(ctx, payload) {
    return asKioskAt(ctx, async (): Promise<SyncHandlerOutcome> => {
      const open = await findOpenCheckoutForPersonAction(
        payload.personType,
        payload.personId,
      );
      if (!open) {
        return {
          status: "rejected",
          code: "person_not_found",
          reason: "Personne introuvable dans cet établissement.",
        };
      }
      if (!open.needsCheckout || !open.attendanceId) {
        return {
          status: "rejected",
          code: "no_open_arrival",
          reason: open.message,
        };
      }

      // Profil double (enseignant + personnel) : le serveur a pu rerouter.
      const personType = open.personType ?? payload.personType;
      const attendanceId = open.attendanceId;

      let tuple: ZsaTuple;
      if (payload.mode === "normal") {
        tuple = (await recordNormalCheckoutAction({
          personType,
          attendanceId,
        })) as ZsaTuple;
      } else {
        const input = {
          attendanceId,
          reasonCode: payload.reasonCode!,
          reasonNote: payload.reasonNote,
        };
        tuple = (await (personType === "student"
          ? recordStudentEarlyExitAction(input)
          : personType === "teacher"
            ? recordTeacherEarlyExitAction(input)
            : recordPersonnelEarlyExitAction(input))) as ZsaTuple;
      }

      const [, error] = tuple;
      if (error && isTechnicalError(error)) {
        // Lève : processPush répond « retry » et le kiosque réessaiera.
        throw new Error(error.message || "Erreur technique.");
      }
      if (error) {
        const message = error.message || "Sortie refusée.";
        return {
          status: "rejected",
          code: /d[ée]j[àa] enregistr/i.test(message)
            ? "already_closed"
            : "checkout_refused",
          reason: message,
        };
      }
      return {
        status: "applied",
        result: {
          ok: true,
          personType,
          personId: open.person?.id ?? payload.personId,
          personName: open.person?.name ?? null,
          attendanceId,
          mode: payload.mode,
        },
      };
    });
  },
});
