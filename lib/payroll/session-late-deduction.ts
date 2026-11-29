import { CurrencyCode } from "@/prisma/generated/prisma/enums";
import { roundCurrency } from "@/lib/exchange-rate";
import {
  billableLateMinutes,
  rawLateMinutes,
} from "@/lib/payroll/primary-volume";
import { sessionLossAmount } from "@/lib/payroll/session-rate";

/** Franchise de retard par défaut (minutes autorisées, sans retenue). */
export const DEFAULT_SESSION_LATE_GRACE_MINUTES = 5;

export type SessionLateDeductionInput = {
  /** Montant initial de la séance (ou équivalent horaire déjà converti). */
  grossAmount: number;
  /** Durée prévue de la séance en minutes. */
  durationMinutes: number;
  currency: CurrencyCode;
  /** Franchise ; défaut 5 minutes. */
  graceMinutes?: number;
  /** Début prévu (pour calculer le retard depuis l’arrivée). */
  scheduledStart?: Date | string | null;
  /** Heure réelle d’arrivée. */
  actualArrival?: Date | string | null;
  /**
   * Retard constaté en minutes (prioritaire sur les horloges si fourni).
   * Utile pour les tests et les saisies explicites.
   */
  lateMinutes?: number;
};

export type SessionLateDeductionResult = {
  initialAmount: number;
  durationMinutes: number;
  rawLateMinutes: number;
  graceMinutes: number;
  deductibleMinutes: number;
  /** Tarif minute exact (montant / durée), avant arrondi monétaire. */
  ratePerMinute: number;
  deduction: number;
  netPayable: number;
};

function toDate(value: Date | string | null | undefined): Date | null {
  if (value == null) return null;
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value;
  }
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

/**
 * Retenue proportionnelle pour un paiement séance / horaire.
 * Ne retire jamais plus que le montant initial ; net ≥ 0.
 * Franchise : seules les minutes au-delà de `graceMinutes` sont déduites.
 */
export function calculateSessionLateDeduction(
  input: SessionLateDeductionInput,
): SessionLateDeductionResult {
  const currency = input.currency;
  const graceMinutes = Math.max(
    0,
    input.graceMinutes ?? DEFAULT_SESSION_LATE_GRACE_MINUTES,
  );
  const durationMinutes = Math.max(0, Number(input.durationMinutes) || 0);
  const initialAmount = roundCurrency(Math.max(0, Number(input.grossAmount) || 0), currency);

  let rawLate = 0;
  if (input.lateMinutes != null && Number.isFinite(input.lateMinutes)) {
    rawLate = Math.max(0, Number(input.lateMinutes));
  } else {
    const start = toDate(input.scheduledStart);
    const arrival = toDate(input.actualArrival);
    if (start && arrival) {
      rawLate = rawLateMinutes(arrival, start);
    }
  }

  const deductibleMinutes = billableLateMinutes(rawLate, graceMinutes);
  const ratePerMinute =
    durationMinutes > 0 && initialAmount > 0
      ? initialAmount / durationMinutes
      : 0;

  const deduction = sessionLossAmount(
    initialAmount,
    deductibleMinutes,
    durationMinutes,
    currency,
  );
  const netPayable = roundCurrency(
    Math.max(0, initialAmount - deduction),
    currency,
  );

  return {
    initialAmount,
    durationMinutes,
    rawLateMinutes: Math.round(rawLate * 1000) / 1000,
    graceMinutes,
    deductibleMinutes: Math.round(deductibleMinutes * 1000) / 1000,
    ratePerMinute,
    deduction,
    netPayable,
  };
}

/**
 * Pour rémunération horaire : convertit un tarif horaire + durée en montant séance.
 */
export function sessionAmountFromHourlyRate(
  hourlyRate: number,
  durationMinutes: number,
  currency: CurrencyCode,
): number {
  const minutes = Math.max(0, durationMinutes);
  const rate = Math.max(0, hourlyRate);
  return roundCurrency((rate * minutes) / 60, currency);
}
