"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import {
  assertBranchAreaAccess,
  sessionAllowsPayrollAction,
} from "@/lib/auth/assert-branch-area-access";
import { requireBranchContext } from "@/lib/auth/require-branch-context";
import { getBaseCurrency } from "@/lib/exchange-rate";
import {
  recordSessionPaymentExpense,
  recordSessionPaymentVoidExpense,
} from "@/lib/payroll/payslip-salary-expense";
import {
  calculateSessionLateDeduction,
  DEFAULT_SESSION_LATE_GRACE_MINUTES,
  sessionAmountFromHourlyRate,
} from "@/lib/payroll/session-late-deduction";
import { listPayrollAgents } from "@/lib/payroll/staff-payroll";
import { prisma } from "@/lib/prisma";
import { action } from "@/lib/zsa";
import { CurrencyCode } from "@/prisma/generated/prisma/enums";

async function getContext() {
  const context = await requireBranchContext();
  await assertBranchAreaAccess("payroll", context.session, {
    organizationId: context.organizationId,
    branchId: context.branchId,
  });
  return context;
}

async function requirePayAccess(
  context: Awaited<ReturnType<typeof getContext>>,
) {
  const allowed = await sessionAllowsPayrollAction(
    context.session,
    "pay",
    context.organizationId,
    context.branchId,
  );
  if (!allowed) {
    throw new Error("Vous n'avez pas le droit d'enregistrer un paiement séance");
  }
}

function revalidateSessionPayPages(organizationId: string, branchId: string) {
  revalidatePath(
    `/admin/organizations/${organizationId}/branches/${branchId}/paie-enseignants`,
  );
  revalidatePath(
    `/admin/organizations/${organizationId}/branches/${branchId}/paiement`,
  );
  revalidatePath(
    `/admin/organizations/${organizationId}/branches/${branchId}/transactions`,
  );
}

async function resolveBranchCurrency(organizationId: string): Promise<CurrencyCode> {
  const rates = await prisma.exchangeRate.findMany({
    where: { organizationId, isActive: true },
    select: {
      fromCurrency: true,
      toCurrency: true,
      rate: true,
      isActive: true,
      isSelected: true,
    },
  });
  return getBaseCurrency(rates);
}

async function resolveGraceMinutes(branchId: string): Promise<number> {
  const policy = await prisma.branchPayrollPolicy.findUnique({
    where: { branchId },
    select: { lateGraceMinutes: true },
  });
  return policy?.lateGraceMinutes ?? DEFAULT_SESSION_LATE_GRACE_MINUTES;
}

function amountsMatch(
  left: number,
  right: number,
  currency: CurrencyCode,
): boolean {
  const unit = currency === CurrencyCode.USD ? 0.01 : 1;
  return Math.abs(left - right) < unit / 2 + 1e-9;
}

const createSchema = z.object({
  branchMemberId: z.string().min(1),
  payType: z.enum(["SESSION", "HOURLY"]),
  /** Montant séance (SESSION) ou tarif horaire (HOURLY). */
  amount: z.coerce.number().positive(),
  durationMinutes: z.coerce.number().int().min(1).max(24 * 60),
  sessionDate: z.string().min(1),
  scheduledStart: z.string().min(1),
  actualArrival: z.string().min(1),
  /** Client preview — validé côté serveur. */
  expectedNet: z.coerce.number().min(0).optional(),
  expectedDeduction: z.coerce.number().min(0).optional(),
  replacesId: z.string().min(1).optional(),
});

const voidSchema = z.object({
  paymentId: z.string().min(1),
  voidReason: z.string().trim().min(1).max(500),
});

const listSchema = z.object({
  includeVoided: z.boolean().optional().default(false),
  limit: z.coerce.number().int().min(1).max(200).optional().default(50),
});

export const listPayrollAgentsForSessionPayAction = action.handler(async () => {
  const context = await getContext();
  const [agents, currency, graceMinutes] = await Promise.all([
    listPayrollAgents(context.branchId),
    resolveBranchCurrency(context.organizationId),
    resolveGraceMinutes(context.branchId),
  ]);
  return {
    currency,
    graceMinutes,
    agents: agents.map((agent) => ({
      branchMemberId: agent.branchMemberId,
      teacherId: agent.teacherId,
      personnelId: agent.personnelId,
      name: agent.name,
      orgRole: agent.orgRole,
    })),
  };
});

export const listSessionPaymentsAction = action
  .input(listSchema)
  .handler(async ({ input }) => {
    const context = await getContext();
    const rows = await prisma.payrollSessionPayment.findMany({
      where: {
        branchId: context.branchId,
        ...(input.includeVoided ? {} : { status: "CONFIRMED" }),
      },
      orderBy: [{ sessionDate: "desc" }, { validatedAt: "desc" }],
      take: input.limit,
      select: {
        id: true,
        branchMemberId: true,
        teacherId: true,
        personnelId: true,
        payType: true,
        sessionDate: true,
        scheduledStart: true,
        actualArrival: true,
        durationMinutes: true,
        graceMinutes: true,
        initialAmount: true,
        rawLateMinutes: true,
        deductibleMinutes: true,
        ratePerMinute: true,
        deductionAmount: true,
        netAmount: true,
        currency: true,
        status: true,
        expenseRef: true,
        validatedAt: true,
        validatedById: true,
        voidedAt: true,
        voidReason: true,
        replacesId: true,
        branchMember: {
          select: {
            member: {
              select: {
                user: {
                  select: { name: true, postnom: true, prenom: true },
                },
              },
            },
          },
        },
        validatedBy: {
          select: { name: true, postnom: true, prenom: true },
        },
      },
    });

    return rows.map((row) => {
      const agentUser = row.branchMember.member.user;
      const agentName =
        [agentUser?.name, agentUser?.postnom, agentUser?.prenom]
          .filter(Boolean)
          .join(" ") || "Agent";
      const validator = row.validatedBy;
      const validatedByName =
        [validator?.name, validator?.postnom, validator?.prenom]
          .filter(Boolean)
          .join(" ") || "—";
      return {
        id: row.id,
        branchMemberId: row.branchMemberId,
        teacherId: row.teacherId,
        personnelId: row.personnelId,
        agentName,
        payType: row.payType,
        sessionDate: row.sessionDate.toISOString(),
        scheduledStart: row.scheduledStart.toISOString(),
        actualArrival: row.actualArrival.toISOString(),
        durationMinutes: row.durationMinutes,
        graceMinutes: row.graceMinutes,
        initialAmount: row.initialAmount,
        rawLateMinutes: row.rawLateMinutes,
        deductibleMinutes: row.deductibleMinutes,
        ratePerMinute: row.ratePerMinute,
        deductionAmount: row.deductionAmount,
        netAmount: row.netAmount,
        currency: row.currency,
        status: row.status,
        expenseRef: row.expenseRef,
        validatedAt: row.validatedAt.toISOString(),
        validatedByName,
        voidedAt: row.voidedAt?.toISOString() ?? null,
        voidReason: row.voidReason,
        replacesId: row.replacesId,
      };
    });
  });

export const createSessionPaymentAction = action
  .input(createSchema)
  .handler(async ({ input }) => {
    const context = await getContext();
    await requirePayAccess(context);

    const agents = await listPayrollAgents(context.branchId, {
      branchMemberIds: [input.branchMemberId],
    });
    const agent = agents[0];
    if (!agent) throw new Error("Employé introuvable dans cette branche");

    const scheduledStart = new Date(input.scheduledStart);
    const actualArrival = new Date(input.actualArrival);
    if (Number.isNaN(scheduledStart.getTime())) {
      throw new Error("Heure prévue invalide");
    }
    if (Number.isNaN(actualArrival.getTime())) {
      throw new Error("Heure d'arrivée invalide");
    }

    const sessionDate = new Date(`${input.sessionDate}T00:00:00.000Z`);
    if (Number.isNaN(sessionDate.getTime())) {
      throw new Error("Date de séance invalide");
    }

    const currency = await resolveBranchCurrency(context.organizationId);
    const graceMinutes = await resolveGraceMinutes(context.branchId);

    const initialAmount =
      input.payType === "HOURLY"
        ? sessionAmountFromHourlyRate(
            input.amount,
            input.durationMinutes,
            currency,
          )
        : input.amount;

    if (initialAmount <= 0) {
      throw new Error("Le montant initial doit être positif");
    }

    const computed = calculateSessionLateDeduction({
      grossAmount: initialAmount,
      durationMinutes: input.durationMinutes,
      scheduledStart,
      actualArrival,
      graceMinutes,
      currency,
    });

    if (
      input.expectedDeduction != null &&
      !amountsMatch(input.expectedDeduction, computed.deduction, currency)
    ) {
      throw new Error(
        "La retenue calculée a changé. Vérifiez le formulaire avant de confirmer.",
      );
    }
    if (
      input.expectedNet != null &&
      !amountsMatch(input.expectedNet, computed.netPayable, currency)
    ) {
      throw new Error(
        "Le montant net calculé a changé. Vérifiez le formulaire avant de confirmer.",
      );
    }

    if (input.replacesId) {
      const previous = await prisma.payrollSessionPayment.findFirst({
        where: {
          id: input.replacesId,
          branchId: context.branchId,
        },
        select: { id: true, status: true },
      });
      if (!previous) throw new Error("Paiement à corriger introuvable");
      if (previous.status !== "VOIDED") {
        throw new Error(
          "Annulez d'abord l'ancien paiement avant d'enregistrer la correction",
        );
      }
    }

    const payment = await prisma.$transaction(async (tx) => {
      const created = await tx.payrollSessionPayment.create({
        data: {
          branchId: context.branchId,
          branchMemberId: agent.branchMemberId,
          teacherId: agent.teacherId,
          personnelId: agent.personnelId,
          payType: input.payType,
          sessionDate,
          scheduledStart,
          actualArrival,
          durationMinutes: computed.durationMinutes,
          graceMinutes: computed.graceMinutes,
          initialAmount: computed.initialAmount,
          rawLateMinutes: computed.rawLateMinutes,
          deductibleMinutes: computed.deductibleMinutes,
          ratePerMinute: computed.ratePerMinute,
          deductionAmount: computed.deduction,
          netAmount: computed.netPayable,
          currency,
          status: "CONFIRMED",
          validatedById: context.userId,
          replacesId: input.replacesId ?? null,
        },
      });

      const expense = await recordSessionPaymentExpense(tx, {
        branchId: context.branchId,
        userId: context.userId,
        paymentId: created.id,
        amount: computed.netPayable,
        teacherName: agent.name,
        sessionDate,
      });

      if (expense.transactionRef) {
        await tx.payrollSessionPayment.update({
          where: { id: created.id },
          data: { expenseRef: expense.transactionRef },
        });
      }

      return { ...created, expenseRef: expense.transactionRef };
    });

    revalidateSessionPayPages(context.organizationId, context.branchId);
    return {
      id: payment.id,
      netAmount: computed.netPayable,
      deductionAmount: computed.deduction,
      expenseRef: payment.expenseRef,
    };
  });

export const voidSessionPaymentAction = action
  .input(voidSchema)
  .handler(async ({ input }) => {
    const context = await getContext();
    await requirePayAccess(context);

    const payment = await prisma.payrollSessionPayment.findFirst({
      where: { id: input.paymentId, branchId: context.branchId },
      include: {
        branchMember: {
          select: {
            member: {
              select: {
                user: {
                  select: { name: true, postnom: true, prenom: true },
                },
              },
            },
          },
        },
      },
    });
    if (!payment) throw new Error("Paiement séance introuvable");
    if (payment.status === "VOIDED") {
      throw new Error("Ce paiement est déjà annulé");
    }

    const agentUser = payment.branchMember.member.user;
    const teacherName =
      [agentUser?.name, agentUser?.postnom, agentUser?.prenom]
        .filter(Boolean)
        .join(" ") || "Agent";

    await prisma.$transaction(async (tx) => {
      await tx.payrollSessionPayment.update({
        where: { id: payment.id },
        data: {
          status: "VOIDED",
          voidedAt: new Date(),
          voidedById: context.userId,
          voidReason: input.voidReason,
        },
      });

      if (payment.netAmount > 0) {
        await recordSessionPaymentVoidExpense(tx, {
          branchId: context.branchId,
          userId: context.userId,
          paymentId: payment.id,
          amount: payment.netAmount,
          teacherName,
          sessionDate: payment.sessionDate,
        });
      }
    });

    revalidateSessionPayPages(context.organizationId, context.branchId);
    return { ok: true };
  });
