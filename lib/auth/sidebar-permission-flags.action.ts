"use server";

import { getCachedSession } from "@/lib/auth/get-session-cached";
import { loadOrganizationRoleStatements } from "@/lib/auth/org-role-permissions";
import { canAccessBranchAreaFromPermissions } from "@/lib/auth/resolve-branch-area-permission";
import {
  isPermissionsFromDacEnabled,
  OWNER_GATED_SIDEBAR_HREFS,
  SETTINGS_HREF_BRANCH_AREA,
  SIDEBAR_HREF_BRANCH_AREA,
  type BranchArea,
} from "@/lib/auth/branch-area-permissions";
import {
  canAccessBranchOrgSettings,
  canAccessRegistrationArea,
  canAccessSchoolOpsSettings,
  canAccessSchoolStructureSettings,
  canAccessSupportSettings,
  canAccessTitulaireFichesArea,
  canManageOrganization,
  hasSessionRole,
  isCanonicalOrganizationOwnerSession,
  isOrganizationOwnerSession,
} from "@/lib/auth/session-roles";
import { hasOnlineLiveInvitation } from "@/lib/online-live/guests";
import { ORG_ROLE } from "@/lib/permissions";
import { areaRequiresClassTitulaire } from "@/lib/auth/titulaire-teaching";
import {
  grantsCoverBranchArea,
  loadActiveTemporaryGrants,
  expireOutdatedGrants,
} from "@/lib/auth/temporary-privilege";
import { prisma } from "@/lib/prisma";

export type SidebarPermissionFlagsInput = {
  organizationId?: string | null;
  branchId?: string | null;
};

export type SidebarPermissionFlags = {
  /** Hrefs logiques `/admin/...` à masquer (sans `resource:read`). */
  hideHrefs: string[];
  /** Segments settings (`typeFrais`, `roles`, …) autorisés via Voir. */
  settingsReads: Record<string, boolean>;
  inscriptionRead: boolean;
  /** true = ne pas utiliser les rôles statiques legacy pour filtrer le menu branche. */
  dacStrictMenu: boolean;
};

function defaultSettingsReads(allAllowed: boolean): Record<string, boolean> {
  const out: Record<string, boolean> = {};
  for (const key of Object.keys(SETTINGS_HREF_BRANCH_AREA)) {
    out[key] = allAllowed;
  }
  return out;
}

async function ownerGatedHideHrefs(
  session: unknown,
  organizationId: string,
  branchId: string | null,
): Promise<string[]> {
  if (isCanonicalOrganizationOwnerSession(session)) return [];

  const hide = [...OWNER_GATED_SIDEBAR_HREFS];
  const roleStatements = isPermissionsFromDacEnabled()
    ? await loadOrganizationRoleStatements(organizationId)
    : null;
  const temporaryGrants = await loadActiveTemporaryGrants(
    (session as { user?: { id?: string } }).user?.id ?? "",
    organizationId,
    branchId,
  );

  return hide.filter((href) => {
    const area = SIDEBAR_HREF_BRANCH_AREA[href];
    if (!area) return true;
    const allowedByRole = canAccessBranchAreaFromPermissions(
      area,
      session,
      roleStatements,
    );
    const allowedByGrant = grantsCoverBranchArea(temporaryGrants, area);
    return !allowedByRole && !allowedByGrant;
  });
}

/**
 * Flags menu sidebar / settings pilotés par OrganizationRole (Voir = entrée)
 * + octrois temporaires actifs uniquement.
 */
export async function getSidebarPermissionFlagsAction(
  input?: SidebarPermissionFlagsInput,
): Promise<SidebarPermissionFlags> {
  const empty: SidebarPermissionFlags = {
    hideHrefs: Object.keys(SIDEBAR_HREF_BRANCH_AREA),
    settingsReads: defaultSettingsReads(false),
    inscriptionRead: false,
    dacStrictMenu: isPermissionsFromDacEnabled(),
  };

  const session = await getCachedSession();
  if (!session?.user?.id) {
    return empty;
  }

  const organizationId =
    input?.organizationId ??
    session.organization?.id ??
    session.session?.activeOrganizationId ??
    null;

  if (!organizationId) {
    return empty;
  }

  const branchId =
    input?.branchId ??
    session.branch?.id ??
    session.session?.activeBranchId ??
    null;

  await expireOutdatedGrants();

  // Propriétaire org / plateforme : tous les menus.
  // Admin de branche : tous les menus sauf paie / transactions (sauf DAC ou octroi).
  if (isOrganizationOwnerSession(session)) {
    const gatedHide = await ownerGatedHideHrefs(
      session,
      organizationId,
      branchId,
    );
    return {
      hideHrefs: await hideMessagingIfDisabled(organizationId, gatedHide),
      settingsReads: defaultSettingsReads(true),
      inscriptionRead: true,
      dacStrictMenu: false,
    };
  }

  if (isPermissionsFromDacEnabled()) {
    const roleStatements = await loadOrganizationRoleStatements(organizationId);
    const temporaryGrants = await loadActiveTemporaryGrants(
      session.user.id,
      organizationId,
      branchId,
    );

    const hideHrefs: string[] = [];
    for (const [href, area] of Object.entries(SIDEBAR_HREF_BRANCH_AREA) as Array<
      [string, BranchArea]
    >) {
      const allowedByRole = canAccessBranchAreaFromPermissions(
        area,
        session,
        roleStatements,
      );
      const allowedByGrant = grantsCoverBranchArea(temporaryGrants, area);
      const allowedByTitulaire =
        areaRequiresClassTitulaire(area) &&
        canAccessTitulaireFichesArea(session);
      if (!allowedByRole && !allowedByGrant && !allowedByTitulaire) {
        hideHrefs.push(href);
      }
    }

    const settingsReads: Record<string, boolean> = {};
    for (const [segment, area] of Object.entries(SETTINGS_HREF_BRANCH_AREA) as Array<
      [string, BranchArea]
    >) {
      const allowedByRole = canAccessBranchAreaFromPermissions(
        area,
        session,
        roleStatements,
      );
      settingsReads[segment] =
        allowedByRole || grantsCoverBranchArea(temporaryGrants, area);
    }

    return {
      hideHrefs: await hideMessagingIfDisabled(
        organizationId,
        hideFamilySelfScopedHrefs(
          session,
          await showOnlineLiveIfInvited(session.user.id, branchId, hideHrefs),
        ),
      ),
      settingsReads,
      inscriptionRead: !hideHrefs.includes("/admin/registration"),
      dacStrictMenu: true,
    };
  }

  const settingsReads = defaultSettingsReads(false);
  settingsReads.roles = isOrganizationOwnerSession(session);
  settingsReads.typeFrais = canAccessBranchOrgSettings(session);
  settingsReads["exchange-rates"] = canAccessBranchOrgSettings(session);
  settingsReads.whatsapp = canAccessBranchOrgSettings(session);
  settingsReads.notifications = canAccessBranchOrgSettings(session);
  settingsReads.messagerie = canAccessBranchOrgSettings(session);
  settingsReads.attendance = canAccessBranchOrgSettings(session);
  settingsReads["inscription-publique"] = canAccessSchoolOpsSettings(session);
  settingsReads.calendar = canAccessSchoolOpsSettings(session);
  settingsReads.periodes = canAccessSchoolOpsSettings(session);
  settingsReads["annee-scolaire"] = canAccessSchoolStructureSettings(session);
  settingsReads["structure-merge"] = canAccessSchoolStructureSettings(session);
  settingsReads["primary-domains"] = canAccessSchoolStructureSettings(session);
  settingsReads["practical-domains"] = canAccessSchoolStructureSettings(session);
  settingsReads.support = canAccessSupportSettings(session);

  return {
    hideHrefs: await hideMessagingIfDisabled(
      organizationId,
      hideFamilySelfScopedHrefs(
        session,
        canAccessRegistrationArea(session) ? [] : ["/admin/registration"],
      ),
    ),
    settingsReads,
    inscriptionRead: canAccessRegistrationArea(session),
    dacStrictMenu: false,
  };
}

const FAMILY_SELF_SCOPED_HIDDEN_HREFS = [
  "/admin/student",
  "/admin/personnel",
  "/admin/teacher",
  "/admin/parent",
  "/admin/cours",
  "/admin/coursPonderationOption",
  "/admin/teaching",
  "/admin/creneau",
  "/admin/schedule",
  "/admin/teacher/horaire-global",
] as const;

function hideFamilySelfScopedHrefs(session: unknown, hideHrefs: string[]) {
  if (canManageOrganization(session)) return hideHrefs;
  if (
    !hasSessionRole(session, [
      ORG_ROLE.PARENT,
      ORG_ROLE.STUDENT,
      "PARENT",
      "STUDENT",
      "parent",
      "student",
    ])
  ) {
    return hideHrefs;
  }
  const next = new Set(hideHrefs);
  for (const href of FAMILY_SELF_SCOPED_HIDDEN_HREFS) next.add(href);
  return [...next];
}

const ONLINE_LIVE_HREF = "/admin/cours-en-ligne";

/** Personnel invité à un live à venir ou en cours : l'entrée de menu apparaît. */
async function showOnlineLiveIfInvited(
  userId: string,
  branchId: string | null,
  hideHrefs: string[],
) {
  if (!branchId || !hideHrefs.includes(ONLINE_LIVE_HREF)) return hideHrefs;
  const invited = await hasOnlineLiveInvitation({
    userId,
    branchId,
    upcomingOnly: true,
  });
  return invited
    ? hideHrefs.filter((href) => href !== ONLINE_LIVE_HREF)
    : hideHrefs;
}

async function hideMessagingIfDisabled(
  organizationId: string,
  hideHrefs: string[],
) {
  const org = await prisma.organization.findUnique({
    where: { id: organizationId },
    select: { messagingEnabled: true },
  });
  if (org && !org.messagingEnabled && !hideHrefs.includes("/admin/messagerie")) {
    return [...hideHrefs, "/admin/messagerie"];
  }
  return hideHrefs;
}
