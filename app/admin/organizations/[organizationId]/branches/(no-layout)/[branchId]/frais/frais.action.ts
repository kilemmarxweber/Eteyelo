"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import {
  requireBranchAreaActionContext,
  requireFinanceBranchContext,
  requireFinanceOversightBranchContext,
} from "@/lib/auth/require-branch-context";
import type { Prisma } from "@/prisma/generated/prisma/client";
import { action } from "@/lib/zsa";
import {
  fraisSchema,
  IFrais,
  typeFraisSchema,
  ITypeFrais,
  deleteFraisSchema,
  replicateFraisSchema,
  deleteFraisAcrossClassesSchema,
} from "@/src/interfaces/Frais";
import { z } from "zod";
import {
  ensureUniqueIdentifier,
  generateCode,
} from "@/lib/generated-identifiers";
import {
  getSchoolYearForBranch,
  requireCurrentSchoolYear,
} from "@/lib/school-year";
import { resolveCycle } from "@/lib/cycle";
import { compareClassesByLevel } from "@/lib/class-structure";
import { isAtelierBranch } from "@/lib/branch-capabilities";
import { ensureWorkshopAcademicStructure } from "@/lib/workshop-academic-structure";
import { randomUUID } from "crypto";
import { resolveFraisPriority } from "@/lib/optional-frais";

type FraisWithRelations = Prisma.FraisGetPayload<{
  include: {
    classe: true;
    typeFrais: true;
    schoolYear: true;
  };
}>;


async function getCurrentBranchSchoolYear(branchId: string) {
  return requireCurrentSchoolYear(branchId);
}

async function requireClasseInBranch(classeId: string, branchId: string) {
  const classe = await prisma.classe.findFirst({
    where: {
      id: classeId,
      branchId,
    },
  });

  if (!classe) {
    throw new Error("Classe introuvable dans cette branche");
  }

  return classe;
}

async function requireTypeFraisInBranch(
  typeFraisId: string | undefined,
  branchId: string,
) {
  if (!typeFraisId || typeFraisId === "none") {
    throw new Error("Type de frais requis");
  }

  const typeFrais = await prisma.typeFrais.findFirst({
    where: {
      id: typeFraisId,
      branchId,
      statusType: true,
    },
  });

  if (!typeFrais) {
    throw new Error("Type de frais introuvable dans cette branche");
  }

  return typeFrais;
}

function mapFrais(frais: FraisWithRelations): IFrais {
  return {
    id: frais.id,
    nameFrais: frais.nameFrais,
    montantFrais: Number(frais.montantFrais),
    classeId: frais.classeId,
    typeFraisId: frais.typeFraisId,
    echeance: frais.echeance || undefined,
    statusFrais: frais.statusFrais,
    createdAt: frais.createdAt,
    updatedAt: frais.updatedAt,
    priority: frais.priority,
    isOptional: frais.isOptional,
    schoolYearId: frais.schoolYearId ?? "",
    schoolYear: frais.schoolYear
      ? {
          id: frais.schoolYear.id,
          nameSchoolYear: frais.schoolYear.nameYear,
        }
      : undefined,
    Classe: frais.classe
      ? {
          id: frais.classe.id,
          codeClasse: frais.classe.codeClasse,
          nameClasse: frais.classe.nameClasse,
          statusClasse: frais.classe.statusClasse ?? true,
          createdAt: frais.classe.createdAt,
          updatedAt: frais.classe.updatedAt,
        }
      : undefined,
    typeFrais: frais.typeFrais
      ? {
          id: frais.typeFrais.id,
          codeType: frais.typeFrais.codeType,
          nameType: frais.typeFrais.nameType,
          description: frais.typeFrais.description || undefined,
          statusType: frais.typeFrais.statusType,
          createdAt: frais.typeFrais.createdAt,
          updatedAt: frais.typeFrais.updatedAt,
        }
      : undefined,
  };
}

function revalidateFraisPages(organizationId: string, branchId: string) {
  revalidatePath(`/admin/organizations/${organizationId}/branches/${branchId}/frais`);
}

export const createTypeFraisAction = action
  .input(typeFraisSchema)
  .handler(async ({ input }) => {
    const { branchId, organizationId } = await requireFinanceOversightBranchContext();
    const { nameType, description, statusType } = input;
    const codeType = await ensureUniqueIdentifier({
      base: generateCode(nameType, "TYPE", 16),
      separator: "",
      exists: async (value) =>
        Boolean(
          await prisma.typeFrais.findUnique({
            where: { codeType: value },
            select: { id: true },
          }),
        ),
    });

    const existingType = await prisma.typeFrais.findFirst({
      where: { nameType, branchId },
    });

    if (existingType) {
      throw new Error("Ce type de frais existe deja");
    }

    const typeFrais = await prisma.typeFrais.create({
      data: {
        codeType,
        nameType,
        description,
        statusType: statusType ?? true,
        cycle: input.cycle ?? null,
        branch: {
          connect: { id: branchId },
        },
      },
    });
    revalidateFraisPages(organizationId, branchId);
    return typeFrais;
  });

export const updateTypeFraisAction = action
  .input(typeFraisSchema)
  .handler(async ({ input }) => {
    const { branchId, organizationId } = await requireFinanceOversightBranchContext();
    const { id, nameType, description, statusType } = input;

    if (!id) {
      throw new Error("ID requis pour la mise a jour");
    }

    const existingType = await prisma.typeFrais.findFirst({
      where: { id, branchId },
      select: { id: true },
    });

    if (!existingType) {
      throw new Error("Type de frais introuvable dans cette branche");
    }

    const codeType = await ensureUniqueIdentifier({
      base: generateCode(nameType, "TYPE", 16),
      separator: "",
      exists: async (value) =>
        Boolean(
          await prisma.typeFrais.findFirst({
            where: { codeType: value, id: { not: id } },
            select: { id: true },
          }),
        ),
    });

    const typeFrais = await prisma.typeFrais.update({
      where: { id },
      data: {
        codeType,
        nameType,
        description,
        statusType: statusType ?? true,
        cycle: input.cycle ?? null,
      },
    });
    revalidateFraisPages(organizationId, branchId);
    return typeFrais;
  });

export const getTypeFraisAction = action.handler(
  async (): Promise<ITypeFrais[]> => {
    const { branchId, typebranch } = await requireFinanceBranchContext();
    if (isAtelierBranch(typebranch)) {
      await ensureWorkshopAcademicStructure(prisma, branchId);
    }
    const typeFrais = await prisma.typeFrais.findMany({
      where: {
        statusType: true,
        branchId,
      },
      orderBy: { nameType: "asc" },
    });

    return typeFrais.map((type) => ({
      id: type.id,
      codeType: type.codeType,
      nameType: type.nameType,
      description: type.description || undefined,
      cycle: type.cycle ?? null,
      statusType: type.statusType,
      createdAt: type.createdAt,
      updatedAt: type.updatedAt,
    }));
  },
);

export const getTypeFraisSettingsAction = action.handler(
  async (): Promise<ITypeFrais[]> => {
    const { branchId, typebranch } = await requireFinanceOversightBranchContext();
    if (isAtelierBranch(typebranch)) {
      await ensureWorkshopAcademicStructure(prisma, branchId);
    }
    const typeFrais = await prisma.typeFrais.findMany({
      where: {
        branchId,
      },
      orderBy: { nameType: "asc" },
      include: {
        _count: { select: { frais: true } },
      },
    });

    return typeFrais.map((type) => ({
      id: type.id,
      codeType: type.codeType,
      nameType: type.nameType,
      description: type.description || undefined,
      cycle: type.cycle ?? null,
      statusType: type.statusType,
      createdAt: type.createdAt,
      updatedAt: type.updatedAt,
      // Suppression possible s'il n'y a aucun frais lié (propriétaire + gestionnaire).
      canDelete: type._count.frais === 0,
    }));
  },
);

export const deleteTypeFraisAction = action
  .input(z.object({ id: z.string().min(1) }))
  .handler(async ({ input }) => {
    // Accès déjà limité à propriétaire / gestionnaire (finance oversight).
    const { branchId, organizationId } =
      await requireFinanceOversightBranchContext();

    const existing = await prisma.typeFrais.findFirst({
      where: { id: input.id, branchId },
      select: {
        id: true,
        _count: { select: { frais: true } },
      },
    });
    if (!existing) {
      throw new Error("Type de frais introuvable dans cette branche.");
    }
    if (existing._count.frais > 0) {
      throw new Error(
        "Impossible de supprimer : des frais sont liés à ce type.",
      );
    }

    await prisma.typeFrais.delete({ where: { id: existing.id } });
    revalidateFraisPages(organizationId, branchId);
    revalidatePath(
      `/admin/organizations/${organizationId}/branches/${branchId}/settings/typeFrais`,
    );
    return { ok: true as const };
  });

export const createFraisAction = action
  .input(fraisSchema)
  .handler(async ({ input }) => {
    const { branchId, organizationId, typebranch } =
      await requireFinanceOversightBranchContext();
    const {
      nameFrais,
      montantFrais,
      statusFrais,
      classeId,
      typeFraisId,
      echeance,
      priority,
      isOptional,
      semesterId,
      applyToCycle,
      applyToLevel,
    } = input;

    const [currentYear, classe, typeFrais] = await Promise.all([
      getCurrentBranchSchoolYear(branchId),
      requireClasseInBranch(classeId, branchId),
      requireTypeFraisInBranch(typeFraisId, branchId),
    ]);

    const sourceCycle = resolveCycle(classe, { typebranch });
    let targets = [classe];
    if (applyToCycle || applyToLevel) {
      const allClasses = await prisma.classe.findMany({
        where: { branchId },
        select: { id: true, cycle: true, level: true },
      });
      targets = allClasses.filter((item) => {
        if (
          applyToCycle &&
          resolveCycle(item, { typebranch }) !== sourceCycle
        ) {
          return false;
        }
        if (applyToLevel && (item.level ?? "") !== (classe.level ?? "")) {
          return false;
        }
        return true;
      }) as typeof targets;
    }

    const groupKey = targets.length > 1 ? randomUUID() : null;
    let created = null;

    // Classes ayant déjà ce frais : une requête au lieu d'une par classe.
    const existingFraisClasseIds = new Set(
      (
        await prisma.frais.findMany({
          where: {
            branchId,
            nameFrais,
            classeId: { in: targets.map((target) => target.id) },
            schoolYearId: currentYear.id,
          },
          select: { classeId: true },
        })
      ).map((row) => row.classeId),
    );

    for (const target of targets) {
      if (existingFraisClasseIds.has(target.id)) continue;

      created = await prisma.frais.create({
        data: {
          nameFrais,
          montantFrais,
          statusFrais: statusFrais ?? true,
          echeance: echeance ?? null,
          isOptional: Boolean(isOptional),
          priority: resolveFraisPriority(Boolean(isOptional), priority),
          ...(semesterId != null ? { semesterId } : {}),
          fraisGroupKey: groupKey,
          classeId: target.id,
          typeFraisId: typeFrais.id,
          schoolYearId: currentYear.id,
          branchId,
        },
        include: {
          classe: true,
          typeFrais: true,
          schoolYear: true,
        },
      });
    }

    if (!created) {
      throw new Error("Ce frais existe deja pour cette classe");
    }

    revalidateFraisPages(organizationId, branchId);
    return mapFrais(created);
  });

export const archiveFrais = action
  .input(deleteFraisSchema)
  .handler(async ({ input }) => {
    const { branchId, organizationId } = await requireFinanceOversightBranchContext();

    const frais = await prisma.frais.findFirst({
      where: {
        id: input.id,
        branchId,
      },
    });

    if (!frais) {
      throw new Error("Frais introuvable dans cette branche");
    }

    const archivedFrais = await prisma.frais.update({
      where: { id: frais.id },
      data: { statusFrais: false },
    });

    revalidateFraisPages(organizationId, branchId);
    return {
      ...archivedFrais,
      montantFrais: Number(archivedFrais.montantFrais),
    };
  });

/** Suppression définitive — propriétaire / DAC delete / octroi temporaire fees:delete. */
export const deleteFraisPermanentlyAction = action
  .input(deleteFraisSchema)
  .handler(async ({ input }) => {
    const { branchId, organizationId } =
      await requireBranchAreaActionContext("fee_catalog", "delete");

    const frais = await prisma.frais.findFirst({
      where: { id: input.id, branchId },
      select: {
        id: true,
        _count: { select: { paiement: true } },
      },
    });

    if (!frais) {
      throw new Error("Frais introuvable dans cette branche");
    }
    if (frais._count.paiement > 0) {
      throw new Error(
        "Impossible de supprimer : des paiements sont liés à ce frais. Désactivez-le à la place.",
      );
    }

    await prisma.frais.delete({ where: { id: frais.id } });
    revalidateFraisPages(organizationId, branchId);
    return { ok: true as const };
  });

/** @deprecated Utiliser archiveFrais */
export const deleteFrais = archiveFrais;

export const updateFraisAction = action
  .input(fraisSchema)
  .handler(async ({ input }) => {
    const { branchId, organizationId } = await requireFinanceOversightBranchContext();
    const {
      id,
      nameFrais,
      montantFrais,
      statusFrais,
      classeId,
      typeFraisId,
      echeance,
      priority,
      isOptional,
    } = input;

    if (!id) {
      throw new Error("ID requis pour la mise a jour");
    }

    const existingFrais = await prisma.frais.findFirst({
      where: {
        id,
        branchId,
      },
    });

    if (!existingFrais) {
      throw new Error("Frais introuvable dans cette branche");
    }

    const targetClasseId = classeId || existingFrais.classeId;
    const targetTypeFraisId = typeFraisId || existingFrais.typeFraisId;
    const [currentYear, classe, typeFrais] = await Promise.all([
      getCurrentBranchSchoolYear(branchId),
      requireClasseInBranch(targetClasseId, branchId),
      requireTypeFraisInBranch(targetTypeFraisId, branchId),
    ]);

    const frais = await prisma.frais.update({
      where: { id },
      data: {
        nameFrais,
        montantFrais,
        statusFrais: statusFrais ?? existingFrais.statusFrais,
        echeance,
        isOptional:
          isOptional ?? existingFrais.isOptional,
        priority: resolveFraisPriority(
          isOptional ?? existingFrais.isOptional,
          priority ?? existingFrais.priority,
        ),
        classe: {
          connect: { id: classe.id },
        },
        typeFrais: {
          connect: { id: typeFrais.id },
        },
        schoolYear: {
          connect: { id: currentYear.id },
        },
      },
      include: {
        classe: true,
        typeFrais: true,
        schoolYear: true,
      },
    });

    revalidateFraisPages(organizationId, branchId);
    return mapFrais(frais);
  });

export const getFraisAction = action
  .input(
    z
      .object({
        schoolYearId: z.string().optional(),
      })
      .optional(),
  )
  .handler(async ({ input }): Promise<IFrais[]> => {
    const { branchId } = await requireFinanceBranchContext();
    const schoolYear = input?.schoolYearId
      ? await prisma.schoolYear.findFirst({
          where: {
            id: input.schoolYearId,
            branchId,
            isArchived: false,
          },
        })
      : await getCurrentBranchSchoolYear(branchId);

    if (!schoolYear) {
      throw new Error("Annee scolaire introuvable pour cette branche");
    }

    const frais = await prisma.frais.findMany({
      where: {
        branchId,
        schoolYearId: schoolYear.id,
      },
      include: {
        classe: true,
        typeFrais: true,
        schoolYear: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return frais.map(mapFrais);
  });

export const getFraisByClassAction = action
  .input(z.object({ classeId: z.string() }))
  .handler(async ({ input }): Promise<IFrais[]> => {
    const { branchId } = await requireFinanceBranchContext();
    const currentYear = await getCurrentBranchSchoolYear(branchId);
    const classe = await requireClasseInBranch(input.classeId, branchId);

    const frais = await prisma.frais.findMany({
      where: {
        branchId,
        classeId: classe.id,
        schoolYearId: currentYear.id,
      },
      include: {
        classe: true,
        typeFrais: true,
        schoolYear: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return frais.map(mapFrais);
  });

export const statusFraisAction = action
  .input(fraisSchema)
  .handler(async ({ input }) => {
    const { branchId, organizationId } = await requireFinanceOversightBranchContext();
    const { id, statusFrais } = input;

    if (!id) {
      throw new Error("ID requis");
    }

    const frais = await prisma.frais.findFirst({
      where: {
        id,
        branchId,
      },
    });

    if (!frais) {
      throw new Error("Frais introuvable dans cette branche");
    }

    const updatedFrais = await prisma.frais.update({
      where: { id },
      data: { statusFrais },
    });
    revalidateFraisPages(organizationId, branchId);
    return updatedFrais;
  });

export const getFraisByStudent = action
  .input(z.object({ studentId: z.string() }))
  .handler(async ({ input }): Promise<IFrais[]> => {
    const { branchId } = await requireFinanceBranchContext();
    const currentYear = await getCurrentBranchSchoolYear(branchId);

    const classEnrollments = await prisma.classEnrollment.findMany({
      where: {
        studentId: input.studentId,
        branchId,
        schoolYearId: currentYear.id,
      },
      include: {
        schoolYear: true,
        classe: {
          include: {
            Frais: {
              where: {
                branchId,
                schoolYearId: currentYear.id,
              },
              include: {
                classe: true,
                typeFrais: true,
                schoolYear: true,
              },
            },
          },
        },
      },
    });

    return classEnrollments.flatMap((enrollment) =>
      (enrollment.classe?.Frais ?? []).map(mapFrais),
    );
  });

export const calculateFraisBalanceAction = action
  .input(z.object({ fraisId: z.string(), studentId: z.string() }))
  .handler(async ({ input }) => {
    const { branchId } = await requireFinanceBranchContext();
    const { fraisId, studentId } = input;

    const frais = await prisma.frais.findFirst({
      where: {
        id: fraisId,
        branchId,
      },
    });

    if (!frais) {
      throw new Error("Frais non trouve");
    }

    const classEnrollment = await prisma.classEnrollment.findFirst({
      where: {
        studentId,
        classeId: frais.classeId,
        branchId,
      },
    });

    if (!classEnrollment) {
      throw new Error("Inscription non trouvee");
    }

    const paidAggregate = await prisma.familyPayment.aggregate({
      where: {
        fraisId,
        classEnrollmentId: classEnrollment.id,
        status: "VALIDE",
        branchId,
      },
      _sum: { amount: true },
    });

    const totalPaye = Number(paidAggregate._sum.amount ?? 0);
    const montantDu = Number(frais.montantFrais);
    const solde = montantDu - totalPaye;

    return {
      fraisId,
      montantDu,
      totalPaye,
      solde,
      estSolde: solde <= 0,
    };
  });

export const getFraisClassSidebarAction = action.handler(async () => {
  const { branchId, organizationId } = await requireFinanceOversightBranchContext();
  const currentYear = await getSchoolYearForBranch(branchId);

  const [classes, counts] = await Promise.all([
    prisma.classe.findMany({
      where: {
        branchId,
        branch: { organizationId },
      },
      include: {
        option: {
          include: {
            section: true,
          },
        },
      },
      orderBy: { nameClasse: "asc" },
    }),
    prisma.frais.groupBy({
      by: ["classeId"],
      where: {
        branchId,
        statusFrais: true,
        ...(currentYear ? { schoolYearId: currentYear.id } : {}),
      },
      _count: { _all: true },
    }),
  ]);

  const countMap = new Map(
    counts.map((item) => [item.classeId, item._count._all]),
  );

  const sorted = [...classes].sort((a, b) =>
    compareClassesByLevel(
      {
        level: a.level,
        nameClasse: a.nameClasse,
        codeClasse: a.codeClasse,
        cycle: a.cycle,
      },
      {
        level: b.level,
        nameClasse: b.nameClasse,
        codeClasse: b.codeClasse,
        cycle: b.cycle,
      },
    ),
  );

  return {
    schoolYearName: currentYear?.nameYear ?? null,
    classes: sorted.map((classe) => ({
      id: classe.id,
      nameClasse: classe.nameClasse,
      codeClasse: classe.codeClasse,
      cycle: classe.cycle,
      level: classe.level,
      optionName: classe.option?.nameOption ?? "",
      sectionName: classe.option?.section?.nameSection ?? "",
      activeFraisCount: countMap.get(classe.id) ?? 0,
    })),
  };
});

export const replicateFraisAction = action
  .input(replicateFraisSchema)
  .handler(async ({ input }) => {
    const { branchId, organizationId } = await requireFinanceOversightBranchContext();
    const { sourceClasseId, fraisIds, targetClasseIds, allOtherClasses } =
      input;

    const currentYear = await getCurrentBranchSchoolYear(branchId);
    const sourceClasse = await requireClasseInBranch(sourceClasseId, branchId);

    const sourceFrais = await prisma.frais.findMany({
      where: {
        branchId,
        classeId: sourceClasse.id,
        schoolYearId: currentYear.id,
        ...(fraisIds?.length ? { id: { in: fraisIds } } : {}),
      },
    });

    if (sourceFrais.length === 0) {
      throw new Error("Aucun frais à reconduire pour cette classe");
    }

    const requestedTargetIds = allOtherClasses
      ? undefined
      : Array.from(
          new Set(
            (targetClasseIds ?? []).filter((id) => id !== sourceClasse.id),
          ),
        );

    if (!allOtherClasses && (!requestedTargetIds || requestedTargetIds.length === 0)) {
      throw new Error("Aucune autre classe sélectionnée");
    }

    const otherClasses = await prisma.classe.findMany({
      where: {
        branchId,
        id: allOtherClasses
          ? { not: sourceClasse.id }
          : { in: requestedTargetIds ?? [] },
      },
      select: { id: true },
    });

    const validTargetIds = otherClasses.map((classe) => classe.id);

    if (validTargetIds.length === 0) {
      throw new Error("Aucune autre classe sélectionnée");
    }

    const existing = await prisma.frais.findMany({
      where: {
        branchId,
        schoolYearId: currentYear.id,
        classeId: { in: validTargetIds },
        nameFrais: { in: sourceFrais.map((frais) => frais.nameFrais) },
      },
      select: { classeId: true, nameFrais: true },
    });

    const existingKeys = new Set(
      existing.map((row) => `${row.classeId}::${row.nameFrais}`),
    );

    const toCreate = validTargetIds.flatMap((classeId) =>
      sourceFrais
        .filter((frais) => !existingKeys.has(`${classeId}::${frais.nameFrais}`))
        .map((frais) => ({
          nameFrais: frais.nameFrais,
          montantFrais: frais.montantFrais,
          statusFrais: frais.statusFrais,
          classeId,
          typeFraisId: frais.typeFraisId,
          echeance: frais.echeance,
          schoolYearId: currentYear.id,
          priority: frais.priority,
          isOptional: frais.isOptional,
          branchId,
        })),
    );

    if (toCreate.length > 0) {
      await prisma.frais.createMany({ data: toCreate });
    }

    const skipped =
      validTargetIds.length * sourceFrais.length - toCreate.length;

    revalidateFraisPages(organizationId, branchId);

    return {
      created: toCreate.length,
      skipped,
      classCount: validTargetIds.length,
      feeCount: sourceFrais.length,
    };
  });

export const deleteFraisAcrossClassesAction = action
  .input(deleteFraisAcrossClassesSchema)
  .handler(async ({ input }) => {
    const {
      sourceClasseId,
      fraisIds,
      targetClasseIds,
      allOtherClasses,
      permanent = false,
    } = input;

    const { branchId, organizationId } = permanent
      ? await requireBranchAreaActionContext("fee_catalog", "delete")
      : await requireFinanceOversightBranchContext();

    const currentYear = await getCurrentBranchSchoolYear(branchId);
    const sourceClasse = await requireClasseInBranch(sourceClasseId, branchId);

    const sourceFrais = await prisma.frais.findMany({
      where: {
        branchId,
        classeId: sourceClasse.id,
        schoolYearId: currentYear.id,
        ...(fraisIds?.length ? { id: { in: fraisIds } } : {}),
      },
      select: { nameFrais: true },
    });

    if (sourceFrais.length === 0) {
      throw new Error("Aucun frais à supprimer pour cette classe");
    }

    const names = Array.from(new Set(sourceFrais.map((frais) => frais.nameFrais)));

    const requestedTargetIds = allOtherClasses
      ? undefined
      : Array.from(new Set(targetClasseIds ?? []));

    if (!allOtherClasses && (!requestedTargetIds || requestedTargetIds.length === 0)) {
      throw new Error("Aucune classe sélectionnée");
    }

    const targetClasses = await prisma.classe.findMany({
      where: {
        branchId,
        ...(allOtherClasses ? {} : { id: { in: requestedTargetIds ?? [] } }),
      },
      select: { id: true },
    });

    const validTargetIds = targetClasses.map((classe) => classe.id);

    if (validTargetIds.length === 0) {
      throw new Error("Aucune classe sélectionnée");
    }

    const matching = await prisma.frais.findMany({
      where: {
        branchId,
        schoolYearId: currentYear.id,
        classeId: { in: validTargetIds },
        nameFrais: { in: names },
      },
      select: {
        id: true,
        _count: { select: { paiement: true } },
      },
    });

    if (matching.length === 0) {
      return {
        processed: 0,
        skipped: 0,
        classCount: validTargetIds.length,
        feeCount: names.length,
      };
    }

    if (permanent) {
      const deletableIds = matching
        .filter((frais) => frais._count.paiement === 0)
        .map((frais) => frais.id);
      const skipped = matching.length - deletableIds.length;

      if (deletableIds.length > 0) {
        await prisma.frais.deleteMany({
          where: { id: { in: deletableIds }, branchId },
        });
      }

      revalidateFraisPages(organizationId, branchId);
      return {
        processed: deletableIds.length,
        skipped,
        classCount: validTargetIds.length,
        feeCount: names.length,
      };
    }

    await prisma.frais.updateMany({
      where: { id: { in: matching.map((frais) => frais.id) }, branchId },
      data: { statusFrais: false },
    });

    revalidateFraisPages(organizationId, branchId);
    return {
      processed: matching.length,
      skipped: 0,
      classCount: validTargetIds.length,
      feeCount: names.length,
    };
  });
