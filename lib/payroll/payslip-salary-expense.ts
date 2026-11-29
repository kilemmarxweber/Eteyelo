import "server-only";

import { Prisma } from "@/prisma/generated/prisma/client";

export const PAYROLL_SALARY_CATEGORY = "Paiement salaire";
export const PAYROLL_ADVANCE_CATEGORY = "Avance sur salaire";
export const PAYROLL_SESSION_CATEGORY = "Paiement séance";

const MONTHS_FR = [
  "janvier",
  "février",
  "mars",
  "avril",
  "mai",
  "juin",
  "juillet",
  "août",
  "septembre",
  "octobre",
  "novembre",
  "décembre",
] as const;

type ExpenseDb = {
  transaction: {
    create: (args: {
      data: { reference: string; branchId: string };
    }) => Promise<unknown>;
  };
  cashierExpense: {
    findUnique: (args: {
      where: {
        branchId_transactionRef: { branchId: string; transactionRef: string };
      };
      select?: { id: true };
    }) => Promise<{ id: string } | null>;
    create: (args: {
      data: {
        amount: number;
        transactionRef: string;
        description: string;
        category: string;
        branchId: string;
        createdByUserId: string;
      };
      select?: { id: true };
    }) => Promise<{ id: string }>;
  };
};

export function payrollSalaryTransactionRef(payslipId: string) {
  return `SAL-${payslipId}`;
}

export function payrollSalaryExpenseDescription(params: {
  teacherName: string;
  month: number;
  year: number;
}) {
  const monthLabel = MONTHS_FR[params.month - 1] ?? String(params.month);
  const name = params.teacherName.trim() || "agent";
  return `Paiement salaire · ${name} · ${monthLabel} ${params.year}`;
}

function isUniqueConflict(error: unknown) {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002"
  );
}

/** Crée la dépense caisse du bulletin, ou la réutilise si elle existe déjà. */
export async function recordPayslipSalaryExpense(
  db: ExpenseDb,
  params: {
    branchId: string;
    userId: string;
    payslipId: string;
    amount: number;
    teacherName: string;
    year: number;
    month: number;
  },
): Promise<{ created: boolean; skipped: boolean; expenseId?: string }> {
  if (params.amount <= 0) {
    return { created: false, skipped: true };
  }

  const transactionRef = payrollSalaryTransactionRef(params.payslipId);
  const existing = await db.cashierExpense.findUnique({
    where: {
      branchId_transactionRef: {
        branchId: params.branchId,
        transactionRef,
      },
    },
    select: { id: true },
  });
  if (existing) {
    return { created: false, skipped: false, expenseId: existing.id };
  }

  try {
    await db.transaction.create({
      data: { reference: transactionRef, branchId: params.branchId },
    });
    const expense = await db.cashierExpense.create({
      data: {
        amount: params.amount,
        transactionRef,
        description: payrollSalaryExpenseDescription(params),
        category: PAYROLL_SALARY_CATEGORY,
        branchId: params.branchId,
        createdByUserId: params.userId,
      },
      select: { id: true },
    });
    return { created: true, skipped: false, expenseId: expense.id };
  } catch (error) {
    if (!isUniqueConflict(error)) throw error;
    const conflict = await db.cashierExpense.findUnique({
      where: {
        branchId_transactionRef: {
          branchId: params.branchId,
          transactionRef,
        },
      },
      select: { id: true },
    });
    if (conflict) {
      return { created: false, skipped: false, expenseId: conflict.id };
    }
    throw error;
  }
}

export function salaryAdvanceTransactionRef(advanceId: string) {
  return `ADV-${advanceId}`;
}

export function payrollSessionPaymentTransactionRef(paymentId: string) {
  return `SES-${paymentId}`;
}

export function payrollSessionPaymentVoidTransactionRef(paymentId: string) {
  return `SES-VOID-${paymentId}`;
}

export function payrollSessionExpenseDescription(params: {
  teacherName: string;
  sessionDate: Date;
}) {
  const name = params.teacherName.trim() || "agent";
  const dateLabel = params.sessionDate.toISOString().slice(0, 10);
  return `Paiement séance · ${name} · ${dateLabel}`;
}

export function payrollSessionVoidExpenseDescription(params: {
  teacherName: string;
  sessionDate: Date;
}) {
  const name = params.teacherName.trim() || "agent";
  const dateLabel = params.sessionDate.toISOString().slice(0, 10);
  return `Annulation paiement séance · ${name} · ${dateLabel}`;
}

/** Crée la dépense caisse du paiement séance, ou la réutilise si elle existe déjà. */
export async function recordSessionPaymentExpense(
  db: ExpenseDb,
  params: {
    branchId: string;
    userId: string;
    paymentId: string;
    amount: number;
    teacherName: string;
    sessionDate: Date;
  },
): Promise<{ transactionRef: string; expenseId: string; created: boolean }> {
  const transactionRef = payrollSessionPaymentTransactionRef(params.paymentId);
  const existing = await db.cashierExpense.findUnique({
    where: {
      branchId_transactionRef: {
        branchId: params.branchId,
        transactionRef,
      },
    },
    select: { id: true },
  });
  if (existing) {
    return { transactionRef, expenseId: existing.id, created: false };
  }

  if (params.amount <= 0) {
    return { transactionRef, expenseId: "", created: false };
  }

  try {
    await db.transaction.create({
      data: { reference: transactionRef, branchId: params.branchId },
    });
    const expense = await db.cashierExpense.create({
      data: {
        amount: params.amount,
        transactionRef,
        description: payrollSessionExpenseDescription(params),
        category: PAYROLL_SESSION_CATEGORY,
        branchId: params.branchId,
        createdByUserId: params.userId,
      },
      select: { id: true },
    });
    return { transactionRef, expenseId: expense.id, created: true };
  } catch (error) {
    if (!isUniqueConflict(error)) throw error;
    const conflict = await db.cashierExpense.findUnique({
      where: {
        branchId_transactionRef: {
          branchId: params.branchId,
          transactionRef,
        },
      },
      select: { id: true },
    });
    if (conflict) {
      return { transactionRef, expenseId: conflict.id, created: false };
    }
    throw error;
  }
}

/**
 * Contrepassation caisse : dépense négative (ou 0) pour annuler un paiement séance.
 * Montant stocké positif avec description d’annulation — on enregistre un montant
 * négatif pour rétablir le solde.
 */
export async function recordSessionPaymentVoidExpense(
  db: ExpenseDb,
  params: {
    branchId: string;
    userId: string;
    paymentId: string;
    amount: number;
    teacherName: string;
    sessionDate: Date;
  },
): Promise<{ transactionRef: string; expenseId?: string }> {
  const transactionRef = payrollSessionPaymentVoidTransactionRef(params.paymentId);
  const existing = await db.cashierExpense.findUnique({
    where: {
      branchId_transactionRef: {
        branchId: params.branchId,
        transactionRef,
      },
    },
    select: { id: true },
  });
  if (existing) {
    return { transactionRef, expenseId: existing.id };
  }

  if (params.amount <= 0) {
    return { transactionRef };
  }

  try {
    await db.transaction.create({
      data: { reference: transactionRef, branchId: params.branchId },
    });
    const expense = await db.cashierExpense.create({
      data: {
        amount: -Math.abs(params.amount),
        transactionRef,
        description: payrollSessionVoidExpenseDescription(params),
        category: PAYROLL_SESSION_CATEGORY,
        branchId: params.branchId,
        createdByUserId: params.userId,
      },
      select: { id: true },
    });
    return { transactionRef, expenseId: expense.id };
  } catch (error) {
    if (!isUniqueConflict(error)) throw error;
    const conflict = await db.cashierExpense.findUnique({
      where: {
        branchId_transactionRef: {
          branchId: params.branchId,
          transactionRef,
        },
      },
      select: { id: true },
    });
    if (conflict) {
      return { transactionRef, expenseId: conflict.id };
    }
    throw error;
  }
}

export function salaryAdvanceExpenseDescription(params: {
  teacherName: string;
  installmentCount: number;
}) {
  const name = params.teacherName.trim() || "agent";
  const sessions =
    params.installmentCount > 1
      ? `${params.installmentCount} séances`
      : "1 séance";
  return `Avance sur salaire · ${name} · ${sessions}`;
}

/** Crée la dépense caisse de l’avance, ou la réutilise si elle existe déjà. */
export async function recordSalaryAdvanceExpense(
  db: ExpenseDb,
  params: {
    branchId: string;
    userId: string;
    advanceId: string;
    amount: number;
    teacherName: string;
    installmentCount: number;
  },
): Promise<{ transactionRef: string; expenseId: string }> {
  const transactionRef = salaryAdvanceTransactionRef(params.advanceId);
  const existing = await db.cashierExpense.findUnique({
    where: {
      branchId_transactionRef: {
        branchId: params.branchId,
        transactionRef,
      },
    },
    select: { id: true },
  });
  if (existing) {
    return { transactionRef, expenseId: existing.id };
  }

  try {
    await db.transaction.create({
      data: { reference: transactionRef, branchId: params.branchId },
    });
    const expense = await db.cashierExpense.create({
      data: {
        amount: params.amount,
        transactionRef,
        description: salaryAdvanceExpenseDescription(params),
        category: PAYROLL_ADVANCE_CATEGORY,
        branchId: params.branchId,
        createdByUserId: params.userId,
      },
      select: { id: true },
    });
    return { transactionRef, expenseId: expense.id };
  } catch (error) {
    if (!isUniqueConflict(error)) throw error;
    const conflict = await db.cashierExpense.findUnique({
      where: {
        branchId_transactionRef: {
          branchId: params.branchId,
          transactionRef,
        },
      },
      select: { id: true },
    });
    if (conflict) {
      return { transactionRef, expenseId: conflict.id };
    }
    throw error;
  }
}
