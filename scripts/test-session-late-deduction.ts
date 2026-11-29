import assert from "node:assert/strict";
import test from "node:test";

import { CurrencyCode } from "../prisma/generated/prisma/enums";
import {
  calculateSessionLateDeduction,
  DEFAULT_SESSION_LATE_GRACE_MINUTES,
  sessionAmountFromHourlyRate,
} from "../lib/payroll/session-late-deduction";

const CDF = CurrencyCode.CDF;
const USD = CurrencyCode.USD;

test("franchise par défaut = 5 minutes", () => {
  assert.equal(DEFAULT_SESSION_LATE_GRACE_MINUTES, 5);
});

test("tableau de référence CDF : retenues proportionnelles", () => {
  const cases: Array<{
    late: number;
    duration: number;
    amount: number;
    deduction: number;
  }> = [
    { late: 0, duration: 30, amount: 1500, deduction: 0 },
    { late: 5, duration: 30, amount: 1500, deduction: 0 },
    { late: 6, duration: 30, amount: 1500, deduction: 50 },
    { late: 10, duration: 30, amount: 1500, deduction: 250 },
    { late: 15, duration: 45, amount: 1500, deduction: 333 },
    { late: 20, duration: 30, amount: 1500, deduction: 750 },
    { late: 60, duration: 30, amount: 1500, deduction: 1500 },
  ];

  for (const row of cases) {
    const result = calculateSessionLateDeduction({
      grossAmount: row.amount,
      durationMinutes: row.duration,
      lateMinutes: row.late,
      currency: CDF,
    });
    assert.equal(
      result.deduction,
      row.deduction,
      `retard ${row.late} min / ${row.duration} → attendu ${row.deduction}, obtenu ${result.deduction}`,
    );
    assert.equal(result.netPayable, row.amount - row.deduction);
    assert.ok(result.netPayable >= 0);
    assert.ok(result.deduction <= result.initialAmount);
  }
});

test("cas B USD : 15 min retard / 45 min → retenue 333.33", () => {
  const result = calculateSessionLateDeduction({
    grossAmount: 1500,
    durationMinutes: 45,
    lateMinutes: 15,
    currency: USD,
  });
  assert.equal(result.deductibleMinutes, 10);
  assert.equal(result.deduction, 333.33);
  assert.equal(result.netPayable, 1166.67);
});

test("cas C : retard sous la tolérance → retenue 0", () => {
  const result = calculateSessionLateDeduction({
    grossAmount: 1500,
    durationMinutes: 30,
    lateMinutes: 4,
    currency: CDF,
  });
  assert.equal(result.rawLateMinutes, 4);
  assert.equal(result.deductibleMinutes, 0);
  assert.equal(result.deduction, 0);
  assert.equal(result.netPayable, 1500);
});

test("calcul depuis horloges prévues / arrivée", () => {
  const scheduledStart = new Date("2026-11-29T08:00:00.000Z");
  const arrival = new Date("2026-11-29T08:10:00.000Z");
  const result = calculateSessionLateDeduction({
    grossAmount: 1500,
    durationMinutes: 30,
    scheduledStart,
    actualArrival: arrival,
    currency: CDF,
  });
  assert.equal(result.rawLateMinutes, 10);
  assert.equal(result.deductibleMinutes, 5);
  assert.equal(result.deduction, 250);
  assert.equal(result.netPayable, 1250);
});

test("tarif minute exact pour affichage (1500 / 30 = 50)", () => {
  const result = calculateSessionLateDeduction({
    grossAmount: 1500,
    durationMinutes: 30,
    lateMinutes: 10,
    currency: CDF,
  });
  assert.equal(result.ratePerMinute, 50);
});

test("horaire : conversion tarif × durée", () => {
  assert.equal(sessionAmountFromHourlyRate(3000, 30, CDF), 1500);
  assert.equal(sessionAmountFromHourlyRate(3000, 45, USD), 2250);
});

test("net jamais négatif même si retard extrême", () => {
  const result = calculateSessionLateDeduction({
    grossAmount: 1500,
    durationMinutes: 30,
    lateMinutes: 500,
    currency: CDF,
  });
  assert.equal(result.deduction, 1500);
  assert.equal(result.netPayable, 0);
});
