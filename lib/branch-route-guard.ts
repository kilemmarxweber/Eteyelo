import {
  getBranchCapabilities,
  hidesParentManagement,
  isAtelierBranch,
  isPrimaryBranch,
  isSchoolBranch,
  requiresStudentImport,
  usesAttestationForBranch,
  usesBrevetForBranch,
  usesBulletinForBranch,
  usesFinanceForBranch,
  usesPonderationForBranch,
  usesReleveForBranch,
  usesSectionOptionForBranch,
} from "@/lib/branch-capabilities";
import { anyCycle, everyCycle } from "@/lib/cycle";
import { usesTrainingLabels } from "@/lib/training-labels";

export type BranchRouteRule = {
  /** Suffixe de route sous `/admin/.../branches/[branchId]`. */
  suffix: string;
  isAllowed: (typebranch: unknown) => boolean;
  /** Route de repli relative a la branche (ex. `/classe`). */
  redirectTo: string;
};

function usesFinalistesForBranch(typebranch: unknown): boolean {
  return typebranch === "PRIMAIRE" || typebranch === "SECONDAIRE";
}

export const BRANCH_ROUTE_RULES: BranchRouteRule[] = [
  {
    suffix: "/paie-enseignants",
    isAllowed: isSchoolBranch,
    redirectTo: "/attendance",
  },
  {
    suffix: "/section",
    isAllowed: usesSectionOptionForBranch,
    redirectTo: "/classe",
  },
  {
    suffix: "/option",
    isAllowed: usesSectionOptionForBranch,
    redirectTo: "/classe",
  },
  {
    suffix: "/fiches",
    isAllowed: usesBulletinForBranch,
    redirectTo: "/results",
  },
  {
    suffix: "/coursPonderationOption",
    isAllowed: usesPonderationForBranch,
    redirectTo: "/cours",
  },
  {
    suffix: "/registration",
    isAllowed: (typebranch) => !requiresStudentImport(typebranch),
    redirectTo: "/student",
  },
  {
    suffix: "/parent",
    isAllowed: (typebranch) => !hidesParentManagement(typebranch),
    redirectTo: "/student",
  },
  {
    suffix: "/attestations",
    isAllowed: usesAttestationForBranch,
    redirectTo: "/results",
  },
  {
    suffix: "/brevets",
    isAllowed: usesBrevetForBranch,
    redirectTo: "/results",
  },
  {
    suffix: "/programmes",
    isAllowed: usesSectionOptionForBranch,
    redirectTo: "/classe",
  },
  {
    suffix: "/modules",
    isAllowed: usesSectionOptionForBranch,
    redirectTo: "/classe",
  },
  {
    suffix: "/releves",
    isAllowed: usesReleveForBranch,
    redirectTo: "/results",
  },
  {
    suffix: "/finalistes",
    isAllowed: usesFinalistesForBranch,
    redirectTo: "/results",
  },
  {
    suffix: "/devoirs",
    isAllowed: isSchoolBranch,
    redirectTo: "/results",
  },
  {
    suffix: "/cours-en-ligne",
    isAllowed: isSchoolBranch,
    redirectTo: "/results",
  },
];

const FINANCE_ROUTE_SUFFIXES = ["/frais", "/paiement", "/transactions"];

export function normalizeBranchRouteSuffix(pathname: string): string | null {
  const match = pathname.match(
    /\/admin\/organizations\/[^/]+\/branches\/[^/]+(\/[^?#]*)/,
  );
  return match?.[1] ?? null;
}

export function findBranchRouteRule(
  pathnameOrSuffix: string,
): BranchRouteRule | null {
  const suffix = pathnameOrSuffix.startsWith("/")
    ? normalizeBranchRouteSuffix(pathnameOrSuffix) ?? pathnameOrSuffix
    : pathnameOrSuffix;

  if (!suffix) return null;

  return (
    BRANCH_ROUTE_RULES.find(
      (rule) => suffix === rule.suffix || suffix.startsWith(`${rule.suffix}/`),
    ) ?? null
  );
}

export function isBranchRouteAllowed(
  pathnameOrSuffix: string,
  typebranchOrCycles: unknown,
): boolean {
  const rule = findBranchRouteRule(pathnameOrSuffix);
  if (!rule) return true;
  return anyCycle(typebranchOrCycles, (cycle) => rule.isAllowed(cycle));
}

export function getBranchRouteRedirect(
  pathnameOrSuffix: string,
  typebranchOrCycles: unknown,
  organizationId: string,
  branchId: string,
): string | null {
  const rule = findBranchRouteRule(pathnameOrSuffix);
  if (!rule || isBranchRouteAllowed(pathnameOrSuffix, typebranchOrCycles)) {
    return null;
  }

  return `/admin/organizations/${organizationId}/branches/${branchId}${rule.redirectTo}`;
}

export function isFinanceRouteAllowed(typebranchOrCycles: unknown): boolean {
  return anyCycle(typebranchOrCycles, (cycle) => usesFinanceForBranch(cycle));
}

function shouldHideSidebarHrefForCycle(
  href: string,
  typebranch: unknown,
): boolean {
  const normalizedHref = href.replace(/^\/admin/, "");

  if (
    (normalizedHref === "/section" || normalizedHref === "/option") &&
    !usesSectionOptionForBranch(typebranch)
  ) {
    return true;
  }

  if (normalizedHref === "/fiches" && !usesBulletinForBranch(typebranch)) {
    return true;
  }

  if (
    normalizedHref === "/coursPonderationOption" &&
    !usesPonderationForBranch(typebranch)
  ) {
    return true;
  }

  if (
    FINANCE_ROUTE_SUFFIXES.includes(normalizedHref) &&
    !usesFinanceForBranch(typebranch)
  ) {
    return true;
  }

  if (
    normalizedHref === "/settings/primary-domains" &&
    !isPrimaryBranch(typebranch)
  ) {
    return true;
  }

  if (normalizedHref === "/registration" && requiresStudentImport(typebranch)) {
    return true;
  }

  if (normalizedHref === "/parent" && hidesParentManagement(typebranch)) {
    return true;
  }

  if (normalizedHref === "/attestations" && !usesAttestationForBranch(typebranch)) {
    return true;
  }

  if (normalizedHref === "/brevets" && !usesBrevetForBranch(typebranch)) {
    return true;
  }

  if (normalizedHref === "/releves" && !usesReleveForBranch(typebranch)) {
    return true;
  }

  if (normalizedHref === "/finalistes" && !usesFinalistesForBranch(typebranch)) {
    return true;
  }

  if (
    (normalizedHref === "/devoirs" || normalizedHref === "/cours-en-ligne") &&
    !isSchoolBranch(typebranch)
  ) {
    return true;
  }

  if (
    (normalizedHref === "/programmes" || normalizedHref === "/modules") &&
    !usesTrainingLabels(typebranch)
  ) {
    return true;
  }

  if (
    (normalizedHref === "/section" || normalizedHref === "/option") &&
    usesTrainingLabels(typebranch)
  ) {
    return true;
  }

  return false;
}

export function shouldHideSidebarHref(
  href: string,
  typebranchOrCycles: unknown,
): boolean {
  return everyCycle(typebranchOrCycles, (cycle) =>
    shouldHideSidebarHrefForCycle(href, cycle),
  );
}

export function getBranchTypeDescription(typebranch: unknown): string {
  const caps = getBranchCapabilities(typebranch);

  switch (caps.typebranch) {
    case "PRIMAIRE":
      return "Ecole primaire avec bulletins trimestriels, domaines RDC et ponderations des cours.";
    case "SECONDAIRE":
      return "Ecole secondaire avec sections, options, classes et bulletins semestriels.";
    case "ATELIER":
      return "Formation pratique : importez eleves, enseignants et personnels depuis les autres branches. Les eleves paient les frais d'atelier. Affectez les enseignants aux groupes via les ponderations.";
    case "CENTRE_FORMATION":
      return "Formation certifiante avec programmes, sessions et emission de brevet. Les apprenants sont rattaches automatiquement a un parent systeme.";
    case "UNIVERSITE":
      return "Enseignement superieur : importez apprenants, cours, enseignants et personnels. Les parents sont renseignes uniquement a l'inscription.";
    default:
      return caps.label;
  }
}
