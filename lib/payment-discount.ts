import {
  isAtelierBranch,
  usesPaymentDiscountsForBranch,
} from "@/lib/branch-capabilities";

export type DiscountInfo = {
  percentage: number;
  typeFraisId: string | null;
  typeFraisName: string | null;
};

export const EMPTY_DISCOUNT: DiscountInfo = {
  percentage: 0,
  typeFraisId: null,
  typeFraisName: null,
};

/** Élèves natifs, importés (lien) ou inscrits dans la branche (ex. atelier). */
export function studentAccessibleInBranchWhere(branchId: string) {
  return {
    OR: [
      { branchMember: { branchId } },
      {
        branchLinks: {
          some: { targetBranchId: branchId, isActive: true },
        },
      },
      {
        classEnrollment: {
          some: { branchId, statusEnrollment: true },
        },
      },
    ],
  };
}

/** Parent membre de la branche, ou parent d'un élève accessible dans la branche. */
export function parentAccessibleInBranchWhere(
  parentId: string,
  branchId: string,
) {
  return {
    id: parentId,
    OR: [
      { branchMember: { branchId } },
      {
        students: {
          some: studentAccessibleInBranchWhere(branchId),
        },
      },
    ],
  };
}

/**
 * Remise % sur le montant brut des frais éligibles (pas sur le reste à payer).
 * Sinon, après un paiement partiel, 10 % de 50 000 devient 500 au lieu de 5 000.
 *
 * Safe côté client (pas d'import Prisma / Node).
 */
export function computeScopedDiscountAmount(
  items: Array<{ base: number; typeFraisId?: string | null }>,
  discount: DiscountInfo,
) {
  const percentage = Math.max(0, Number(discount.percentage) || 0);
  if (percentage <= 0) return 0;

  const eligibleBase = items.reduce((sum, item) => {
    const base = Math.max(Number(item.base) || 0, 0);
    if (!base) return sum;
    if (discount.typeFraisId) {
      return item.typeFraisId === discount.typeFraisId ? sum + base : sum;
    }
    return sum + base;
  }, 0);

  return (eligibleBase * percentage) / 100;
}

type DiscountRuleRow = {
  id: number;
  scope: string;
  parentId: string | null;
  minChildren: number | null;
  percentage: number;
  typeFraisId: string | null;
  typeFrais: { id: string; nameType: string } | null;
};

/** Client Prisma ou transaction (pas d'import Prisma ici — bundle client safe). */
type DiscountDbClient = {
  parent: { findMany: (args?: any) => Promise<any[]> };
  discountRule: { findMany: (args?: any) => Promise<any[]> };
  branch: { findFirst: (args?: any) => Promise<any> };
};

/** Taille max d'une liste `IN (...)` envoyée à Postgres en une requête. */
const PARENT_ID_CHUNK = 1000;

function pickBestRule(
  parentId: string,
  studentCount: number,
  hasOrphan: boolean,
  rules: DiscountRuleRow[],
): DiscountInfo {
  const parentRule =
    rules.find((rule) => rule.scope === "PARENT" && rule.parentId === parentId) ??
    null;
  // Équivalent de `minChildren <= studentCount ORDER BY minChildren DESC`.
  const groupRule =
    rules
      .filter(
        (rule) =>
          rule.scope === "GROUP" &&
          rule.minChildren != null &&
          rule.minChildren <= studentCount,
      )
      .sort((a, b) => (b.minChildren ?? 0) - (a.minChildren ?? 0))[0] ?? null;
  const categoryRule = hasOrphan
    ? (rules.find((rule) => rule.scope === "ORPHAN") ?? null)
    : null;

  const candidates = [parentRule, groupRule, categoryRule].filter(
    (rule): rule is DiscountRuleRow =>
      Boolean(rule && (rule.percentage ?? 0) > 0),
  );

  if (candidates.length === 0) return EMPTY_DISCOUNT;

  const best = candidates.reduce((current, rule) =>
    rule.percentage > current.percentage ? rule : current,
  );

  return {
    percentage: best.percentage,
    typeFraisId: best.typeFraisId ?? null,
    typeFraisName: best.typeFrais?.nameType ?? null,
  };
}

/**
 * Remises de plusieurs parents d'une même branche en 3 requêtes au total
 * (au lieu de ~5 requêtes × parent). À utiliser pour les listes / rapports.
 * Chaque parent demandé est présent dans la Map (EMPTY_DISCOUNT par défaut).
 */
export async function getBestDiscountInfoByParentIds(
  tx: DiscountDbClient,
  parentIds: Iterable<string>,
  branchId: string,
): Promise<Map<string, DiscountInfo>> {
  const ids = Array.from(new Set(parentIds)).filter(Boolean);
  const result = new Map<string, DiscountInfo>();
  for (const id of ids) result.set(id, EMPTY_DISCOUNT);
  if (ids.length === 0) return result;

  const branch = await tx.branch.findFirst({
    where: { id: branchId },
    select: { typebranch: true },
  });

  // Atelier : aucun mélange avec les remises scolaires ; frais isolés, 0 remise.
  if (
    !branch ||
    isAtelierBranch(branch.typebranch) ||
    !usesPaymentDiscountsForBranch(branch.typebranch)
  ) {
    return result;
  }

  const rules = (await tx.discountRule.findMany({
    where: { branchId, scope: { in: ["PARENT", "GROUP", "ORPHAN"] } },
    select: {
      id: true,
      scope: true,
      parentId: true,
      minChildren: true,
      percentage: true,
      typeFraisId: true,
      typeFrais: { select: { id: true, nameType: true } },
    },
    orderBy: { id: "asc" },
  })) as DiscountRuleRow[];

  // Aucune règle positive : inutile de charger les parents.
  if (!rules.some((rule) => (rule.percentage ?? 0) > 0)) return result;

  for (let start = 0; start < ids.length; start += PARENT_ID_CHUNK) {
    const chunk = ids.slice(start, start + PARENT_ID_CHUNK);
    const parents = (await tx.parent.findMany({
      where: {
        id: { in: chunk },
        OR: [
          { branchMember: { branchId } },
          { students: { some: studentAccessibleInBranchWhere(branchId) } },
        ],
      },
      select: {
        id: true,
        students: {
          where: studentAccessibleInBranchWhere(branchId),
          select: { category: true },
        },
      },
    })) as Array<{ id: string; students: Array<{ category: string | null }> }>;

    for (const parent of parents) {
      result.set(
        parent.id,
        pickBestRule(
          parent.id,
          parent.students.length,
          parent.students.some((student) => student.category === "ORPHAN"),
          rules,
        ),
      );
    }
  }

  return result;
}

/**
 * Résolution serveur des remises pour un parent. Passer `prisma` ou un client
 * de transaction. Pour plusieurs parents, utiliser `getBestDiscountInfoByParentIds`.
 */
export async function getBestDiscountInfo(
  tx: DiscountDbClient,
  parentId: string,
  branchId: string,
): Promise<DiscountInfo> {
  const map = await getBestDiscountInfoByParentIds(tx, [parentId], branchId);
  return map.get(parentId) ?? EMPTY_DISCOUNT;
}
