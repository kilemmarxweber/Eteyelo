module.exports = [
"[project]/lib/auth/session-roles.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PERMANENT_DELETE_DENIED_MESSAGE",
    ()=>PERMANENT_DELETE_DENIED_MESSAGE,
    "canAccessBranchOrgSettings",
    ()=>canAccessBranchOrgSettings,
    "canAccessCandidaturesArea",
    ()=>canAccessCandidaturesArea,
    "canAccessDevoirsArea",
    ()=>canAccessDevoirsArea,
    "canAccessFinanceArea",
    ()=>canAccessFinanceArea,
    "canAccessFinanceOversight",
    ()=>canAccessFinanceOversight,
    "canAccessLibraryArea",
    ()=>canAccessLibraryArea,
    "canAccessNotesReadArea",
    ()=>canAccessNotesReadArea,
    "canAccessPayrollArea",
    ()=>canAccessPayrollArea,
    "canAccessPedagogyAdminArea",
    ()=>canAccessPedagogyAdminArea,
    "canAccessPedagogyArea",
    ()=>canAccessPedagogyArea,
    "canAccessRegistrationArea",
    ()=>canAccessRegistrationArea,
    "canAccessResultsArea",
    ()=>canAccessResultsArea,
    "canAccessScheduleReadArea",
    ()=>canAccessScheduleReadArea,
    "canAccessSchoolOpsSettings",
    ()=>canAccessSchoolOpsSettings,
    "canAccessSchoolStructureSettings",
    ()=>canAccessSchoolStructureSettings,
    "canAccessStudentDirectory",
    ()=>canAccessStudentDirectory,
    "canAccessSupportSettings",
    ()=>canAccessSupportSettings,
    "canAccessTeachingArea",
    ()=>canAccessTeachingArea,
    "canAccessTitulaireFichesArea",
    ()=>canAccessTitulaireFichesArea,
    "canAccessTransactionsArea",
    ()=>canAccessTransactionsArea,
    "canComputePayroll",
    ()=>canComputePayroll,
    "canDeleteOrganizationResource",
    ()=>canDeleteOrganizationResource,
    "canManageHrDirectory",
    ()=>canManageHrDirectory,
    "canManageOrganization",
    ()=>canManageOrganization,
    "canManageParentRecords",
    ()=>canManageParentRecords,
    "canManagePersonnelRecords",
    ()=>canManagePersonnelRecords,
    "canManageTeachers",
    ()=>canManageTeachers,
    "canOpenAttendanceKiosk",
    ()=>canOpenAttendanceKiosk,
    "canPayPayroll",
    ()=>canPayPayroll,
    "canPermanentlyDeleteInformation",
    ()=>canPermanentlyDeleteInformation,
    "canReadScheduleArea",
    ()=>canReadScheduleArea,
    "canReviewAbsenceJustifications",
    ()=>canReviewAbsenceJustifications,
    "canSeeBranchNotifications",
    ()=>canSeeBranchNotifications,
    "canSeeCandidatureNotifications",
    ()=>canSeeCandidatureNotifications,
    "canSeeInscriptionNotifications",
    ()=>canSeeInscriptionNotifications,
    "canSeePayrollImpactNotifications",
    ()=>canSeePayrollImpactNotifications,
    "canValidatePayroll",
    ()=>canValidatePayroll,
    "canViewAttendanceSchoolReports",
    ()=>canViewAttendanceSchoolReports,
    "getSessionRoles",
    ()=>getSessionRoles,
    "hasSessionRole",
    ()=>hasSessionRole,
    "isCanonicalOrganizationOwnerSession",
    ()=>isCanonicalOrganizationOwnerSession,
    "isDirecteurEtudesRole",
    ()=>isDirecteurEtudesRole,
    "isOrganizationOwnerSession",
    ()=>isOrganizationOwnerSession,
    "isOrganizationSupportRole",
    ()=>isOrganizationSupportRole,
    "isPlatformOwnerSession",
    ()=>isPlatformOwnerSession,
    "isSchoolLeadershipRole",
    ()=>isSchoolLeadershipRole,
    "resolveCashierSelfScope",
    ()=>resolveCashierSelfScope,
    "splitSessionRoles",
    ()=>splitSessionRoles
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/branch-role-access.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/org-role-permission-shared.ts [app-rsc] (ecmascript)");
;
;
;
function splitSessionRoles(value) {
    if (Array.isArray(value)) {
        return value.flatMap(splitSessionRoles);
    }
    if (typeof value !== "string") return [];
    return value.split(",").map((role)=>role.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()).filter(Boolean);
}
function getSessionRoles(session, ...extraRoles) {
    const roles = new Set([
        ...splitSessionRoles(session?.user?.role),
        ...splitSessionRoles(session?.organization?.role),
        ...splitSessionRoles(session?.member?.role),
        ...splitSessionRoles(session?.activeMember?.role),
        ...extraRoles.flatMap(splitSessionRoles)
    ]);
    for (const role of session?.user?.roles ?? []){
        if (typeof role === "string") {
            for (const value of splitSessionRoles(role)){
                roles.add(value);
            }
            continue;
        }
        for (const value of [
            role?.role,
            role?.codeRole,
            role?.name,
            role?.nameRole
        ]){
            for (const normalizedRole of splitSessionRoles(value)){
                roles.add(normalizedRole);
            }
        }
    }
    // Alias FR / legacy → slugs canoniques
    if (roles.has("proprietaire")) roles.add(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER);
    if (roles.has("gestionnaire") && !roles.has(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE)) {
        roles.add(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE);
    }
    return roles;
}
function hasSessionRole(session, expectedRoles, ...extraRoles) {
    const roles = getSessionRoles(session, ...extraRoles);
    return expectedRoles.some((role)=>splitSessionRoles(role).some((normalizedRole)=>roles.has(normalizedRole)));
}
const APP_MANAGER_ROLES = [
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN
];
/** Rôles managers org/école — sans caissier (unit-00 §4 / unit-01). */ const ORG_MANAGER_ROLES = [
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR
];
function canManageOrganization(session, ...extraRoles) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles)) return true;
    return hasSessionRole(session, [
        ...APP_MANAGER_ROLES,
        ...ORG_MANAGER_ROLES
    ], ...extraRoles);
}
function canViewAttendanceSchoolReports(session, ...extraRoles) {
    if (canManageOrganization(session, ...extraRoles) || isOrganizationOwnerSession(session, ...extraRoles)) {
        return true;
    }
    const map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["statementsMapFromSession"])(session);
    for (const slug of getSessionRoles(session, ...extraRoles)){
        const statements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getStatementsForRole"])(slug, map);
        const have = new Set((statements?.attendance ?? []).map(String));
        if (have.has("reports")) return true;
    }
    return false;
}
function canOpenAttendanceKiosk(session, ...extraRoles) {
    if (isOrganizationOwnerSession(session, ...extraRoles)) {
        return true;
    }
    if (hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN
    ], ...extraRoles)) {
        return true;
    }
    const map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["statementsMapFromSession"])(session);
    for (const slug of getSessionRoles(session, ...extraRoles)){
        const statements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getStatementsForRole"])(slug, map);
        const have = new Set((statements?.attendance ?? []).map(String));
        if (have.has("kiosk")) return true;
    }
    return false;
}
function isSchoolLeadershipRole(session, ...extraRoles) {
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR
    ], ...extraRoles);
}
function isDirecteurEtudesRole(session, ...extraRoles) {
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES
    ], ...extraRoles);
}
function canManageTeachers(session, ...extraRoles) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles)) return true;
    if (isDirecteurEtudesRole(session, ...extraRoles)) return false;
    return canManageOrganization(session, ...extraRoles);
}
function canSeePayrollImpactNotifications(session, ...extraRoles) {
    const roles = getSessionRoles(session, ...extraRoles);
    if (roles.has(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER) || roles.has(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER) || roles.has("proprietaire") || roles.has(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN)) {
        return true;
    }
    const isSchoolLead = roles.has(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET) || roles.has(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR) || roles.has(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES);
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles) && !isSchoolLead) {
        return true;
    }
    return false;
}
function canAccessFinanceArea(session, ...extraRoles) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles)) return true;
    return hasSessionRole(session, [
        ...APP_MANAGER_ROLES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER
    ], ...extraRoles);
}
function canAccessFinanceOversight(session, ...extraRoles) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles)) return true;
    return hasSessionRole(session, [
        ...APP_MANAGER_ROLES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE
    ], ...extraRoles);
}
function isCanonicalOrganizationOwnerSession(session, ...extraRoles) {
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        "proprietaire"
    ], ...extraRoles);
}
function sessionAllowsResourceAction(session, resource, action, extraRoles) {
    const roles = getSessionRoles(session, ...extraRoles);
    const map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["statementsMapFromSession"])(session);
    for (const slug of roles){
        const statements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getStatementsForRole"])(slug, map);
        if ((statements?.[resource] ?? []).map(String).includes(action)) {
            return true;
        }
    }
    return false;
}
function canAccessPayrollArea(session, ...extraRoles) {
    return isCanonicalOrganizationOwnerSession(session, ...extraRoles) || sessionAllowsResourceAction(session, "payroll", "read", extraRoles);
}
function canAccessTransactionsArea(session, ...extraRoles) {
    return isCanonicalOrganizationOwnerSession(session, ...extraRoles) || sessionAllowsResourceAction(session, "transactions", "read", extraRoles);
}
function canComputePayroll(session, ...extraRoles) {
    return isCanonicalOrganizationOwnerSession(session, ...extraRoles) || sessionAllowsResourceAction(session, "payroll", "compute", extraRoles);
}
function canValidatePayroll(session, ...extraRoles) {
    return isCanonicalOrganizationOwnerSession(session, ...extraRoles) || sessionAllowsResourceAction(session, "payroll", "validate", extraRoles);
}
function canPayPayroll(session, ...extraRoles) {
    return isCanonicalOrganizationOwnerSession(session, ...extraRoles) || sessionAllowsResourceAction(session, "payroll", "pay", extraRoles);
}
function resolveCashierSelfScope(session, userId) {
    if (hasSessionRole(session, [
        ...APP_MANAGER_ROLES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE
    ])) {
        return null;
    }
    return userId;
}
function canAccessPedagogyArea(session, ...extraRoles) {
    return hasSessionRole(session, [
        ...APP_MANAGER_ROLES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR
    ], ...extraRoles);
}
function canAccessRegistrationArea(session, ...extraRoles) {
    if (isOrganizationOwnerSession(session, ...extraRoles)) return true;
    return hasSessionRole(session, [
        ...APP_MANAGER_ROLES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER,
        "CAISSIER",
        "ACCOUNTANT",
        "accountant"
    ], ...extraRoles);
}
function canAccessCandidaturesArea(session, ...extraRoles) {
    if (isOrganizationOwnerSession(session, ...extraRoles)) return true;
    return hasSessionRole(session, [
        ...APP_MANAGER_ROLES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR
    ], ...extraRoles);
}
const canAccessPedagogyAdminArea = canAccessPedagogyArea;
function canAccessStudentDirectory(session, ...extraRoles) {
    return canAccessPedagogyArea(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER,
        "CAISSIER",
        "ACCOUNTANT",
        "accountant"
    ], ...extraRoles);
}
function canManageHrDirectory(session, ...extraRoles) {
    return hasSessionRole(session, [
        ...APP_MANAGER_ROLES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR
    ], ...extraRoles);
}
const canManagePersonnelRecords = canManageHrDirectory;
const canManageParentRecords = canManageHrDirectory;
function canDeleteOrganizationResource(session, ...extraRoles) {
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER
    ], ...extraRoles);
}
function isOrganizationOwnerSession(session, ...extraRoles) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles)) return true;
    return isCanonicalOrganizationOwnerSession(session, ...extraRoles);
}
const PERMANENT_DELETE_DENIED_MESSAGE = "Le gestionnaire ne peut pas supprimer une information. Archivez-la ou modifiez-la.";
function canPermanentlyDeleteInformation(session, ...extraRoles) {
    if (isOrganizationOwnerSession(session, ...extraRoles)) {
        return true;
    }
    if (hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN
    ], ...extraRoles)) {
        return false;
    }
    return canManageOrganization(session, ...extraRoles);
}
function canAccessBranchOrgSettings(session, ...extraRoles) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles)) return true;
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        "proprietaire"
    ], ...extraRoles);
}
function canAccessSchoolOpsSettings(session, ...extraRoles) {
    return canAccessBranchOrgSettings(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        "proprietaire",
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES,
        "DIRECTOR",
        "director"
    ], ...extraRoles);
}
function canAccessSchoolStructureSettings(session, ...extraRoles) {
    return canAccessBranchOrgSettings(session, ...extraRoles);
}
function canAccessSupportSettings(session, ...extraRoles) {
    return canAccessBranchOrgSettings(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER,
        "CAISSIER",
        "ACCOUNTANT",
        "accountant",
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        "TEACHER",
        "teacher",
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPPORT,
        "support"
    ], ...extraRoles);
}
function canSeeCandidatureNotifications(session, ...extraRoles) {
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE
    ], ...extraRoles);
}
function canSeeInscriptionNotifications(session, ...extraRoles) {
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER
    ], ...extraRoles);
}
function canSeeBranchNotifications(session, ...extraRoles) {
    return canSeeCandidatureNotifications(session, ...extraRoles) || canSeeInscriptionNotifications(session, ...extraRoles) || canReviewAbsenceJustifications(session, ...extraRoles);
}
function canReviewAbsenceJustifications(session, ...extraRoles) {
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES
    ], ...extraRoles);
}
function isPlatformOwnerSession(session, ...extraRoles) {
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER
    ], ...extraRoles);
}
function isOrganizationSupportRole(session, ...extraRoles) {
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPPORT,
        "support"
    ], ...extraRoles);
}
function canAccessTeachingArea(session, ...extraRoles) {
    return canManageOrganization(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        "TEACHER"
    ], ...extraRoles);
}
function canAccessTitulaireFichesArea(session, ...extraRoles) {
    if (canManageOrganization(session, ...extraRoles)) return true;
    return Boolean(session?.teacherContext?.isTitulaire);
}
function canReadScheduleArea(session, ...extraRoles) {
    return canManageOrganization(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        "TEACHER"
    ], ...extraRoles);
}
const canAccessScheduleReadArea = canReadScheduleArea;
function canAccessNotesReadArea(session, ...extraRoles) {
    if (hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
        "agent_bureau",
        "membre_bureau"
    ], ...extraRoles)) {
        return false;
    }
    return canManageOrganization(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        "TEACHER"
    ], ...extraRoles);
}
function canAccessResultsArea(session, ...extraRoles) {
    return canManageOrganization(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].PARENT,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT,
        "TEACHER",
        "PARENT",
        "STUDENT"
    ], ...extraRoles);
}
function canAccessDevoirsArea(session, ...extraRoles) {
    return canManageOrganization(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT,
        "TEACHER",
        "STUDENT",
        "teacher",
        "student"
    ], ...extraRoles);
}
function canAccessLibraryArea(session, ...extraRoles) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles)) return true;
    return isPlatformOwnerSession(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT,
        "ADMIN",
        "DIRECTOR",
        "TEACHER",
        "STUDENT",
        "teacher",
        "student"
    ], ...extraRoles);
}
}),
"[project]/lib/auth/branch-area-permissions.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Correspondance BranchArea → permission DAC (P6).
 * Enforcement progressif : `canAccessBranchArea` peut consulter ce map
 * quand `PERMISSIONS_FROM_DAC=true` (sinon helpers session-roles).
 */ __turbopack_context__.s([
    "BRANCH_AREA_PERMISSION",
    ()=>BRANCH_AREA_PERMISSION,
    "GRANT_BRANCH_AREA_PERMISSION",
    ()=>GRANT_BRANCH_AREA_PERMISSION,
    "OWNER_GATED_BRANCH_AREAS",
    ()=>OWNER_GATED_BRANCH_AREAS,
    "OWNER_GATED_SIDEBAR_HREFS",
    ()=>OWNER_GATED_SIDEBAR_HREFS,
    "SETTINGS_HREF_BRANCH_AREA",
    ()=>SETTINGS_HREF_BRANCH_AREA,
    "SIDEBAR_HREF_BRANCH_AREA",
    ()=>SIDEBAR_HREF_BRANCH_AREA,
    "grantResourceForArea",
    ()=>grantResourceForArea,
    "isOwnerGatedBranchArea",
    ()=>isOwnerGatedBranchArea,
    "isOwnerGatedSidebarHref",
    ()=>isOwnerGatedSidebarHref,
    "isPermissionsFromDacEnabled",
    ()=>isPermissionsFromDacEnabled
]);
const BRANCH_AREA_PERMISSION = {
    finance: {
        finance: [
            "read",
            "encaisser"
        ]
    },
    payroll: {
        payroll: [
            "read"
        ]
    },
    /** Catalogue frais (ex-oversight) : `fees:read`. */ fee_catalog: {
        fees: [
            "read"
        ]
    },
    notes: {
        notes: [
            "read"
        ]
    },
    schedule: {
        schedule: [
            "read"
        ]
    },
    teaching: {
        teaching: [
            "read"
        ]
    },
    pedagogy: {
        student: [
            "read"
        ]
    },
    results: {
        results: [
            "read"
        ]
    },
    devoirs: {
        devoirs: [
            "read"
        ]
    },
    library: {
        library: [
            "read"
        ]
    },
    school_admin: {
        student: [
            "read"
        ]
    },
    registration: {
        inscription: [
            "read"
        ]
    },
    students: {
        student: [
            "read"
        ]
    },
    hr_directory: {
        personnel: [
            "read"
        ]
    },
    hr_write: {
        personnel: [
            "update"
        ]
    },
    branch_org_settings: {
        settings: [
            "read"
        ]
    },
    school_ops_settings: {
        settings: [
            "read"
        ]
    },
    support_settings: {
        organizationSupport: [
            "read"
        ]
    },
    fiches: {
        fiches: [
            "read"
        ]
    },
    fiche_centrale: {
        ficheCentrale: [
            "read"
        ]
    },
    /** Type de fiche « Fiche » (cotation) dans Notes. */ fiche_cote: {
        ficheCote: [
            "read"
        ]
    },
    finalistes: {
        finalistes: [
            "read"
        ]
    },
    courses: {
        courses: [
            "read"
        ]
    },
    ponderations: {
        ponderations: [
            "read"
        ]
    },
    vacation: {
        vacation: [
            "read"
        ]
    },
    sections: {
        sections: [
            "read"
        ]
    },
    options: {
        options: [
            "read"
        ]
    },
    classe: {
        classe: [
            "read"
        ]
    },
    attendance: {
        attendance: [
            "read"
        ]
    },
    fee_types: {
        feeTypes: [
            "read"
        ]
    },
    exchange_rates: {
        exchangeRates: [
            "read"
        ]
    },
    public_communication: {
        publicCommunication: [
            "read"
        ]
    },
    school_calendar: {
        schoolCalendar: [
            "read"
        ]
    },
    school_year: {
        schoolYear: [
            "read"
        ]
    },
    periods: {
        periods: [
            "read"
        ]
    },
    structure_copy: {
        structureCopy: [
            "read"
        ]
    },
    roles_privileges: {
        ac: [
            "read"
        ]
    },
    candidatures: {
        candidatures: [
            "read"
        ]
    },
    /** Paie et transactions sont indépendants (matrice + octrois). */ transactions: {
        transactions: [
            "read"
        ]
    },
    /** DAC : même privilège RH. Octroi temporaire : ressource `parent`. */ parents: {
        personnel: [
            "read"
        ]
    },
    documents: {
        documents: [
            "read"
        ]
    }
};
const GRANT_BRANCH_AREA_PERMISSION = {
    ...BRANCH_AREA_PERMISSION,
    pedagogy: {
        teacher: [
            "read"
        ]
    },
    students: {
        student: [
            "read"
        ]
    },
    hr_directory: {
        personnel: [
            "read"
        ]
    },
    parents: {
        parent: [
            "read"
        ]
    },
    payroll: {
        payroll: [
            "read"
        ]
    },
    transactions: {
        transactions: [
            "read"
        ]
    },
    documents: {
        documents: [
            "read"
        ]
    }
};
function grantResourceForArea(area) {
    const required = GRANT_BRANCH_AREA_PERMISSION[area];
    return Object.keys(required)[0] ?? area;
}
const OWNER_GATED_BRANCH_AREAS = [
    "payroll",
    "transactions"
];
function isOwnerGatedBranchArea(area) {
    return OWNER_GATED_BRANCH_AREAS.includes(area);
}
const OWNER_GATED_SIDEBAR_HREFS = [
    "/admin/paie-enseignants",
    "/admin/paie-enseignants/credits",
    "/admin/transactions"
];
function isOwnerGatedSidebarHref(href) {
    return OWNER_GATED_SIDEBAR_HREFS.includes(href);
}
const SIDEBAR_HREF_BRANCH_AREA = {
    "/admin/registration": "registration",
    "/admin/candidatures": "candidatures",
    "/admin/attendance": "attendance",
    "/admin/cours": "courses",
    "/admin/coursPonderationOption": "ponderations",
    "/admin/teaching": "teaching",
    "/admin/creneau": "vacation",
    "/admin/schedule": "schedule",
    "/admin/section": "sections",
    "/admin/option": "options",
    "/admin/classe": "classe",
    "/admin/frais": "fee_catalog",
    "/admin/paiement": "finance",
    "/admin/paie-enseignants": "payroll",
    "/admin/paie-enseignants/credits": "payroll",
    "/admin/transactions": "transactions",
    "/admin/results": "results",
    "/admin/devoirs": "devoirs",
    "/admin/cours-en-ligne": "devoirs",
    "/admin/bibliotheque": "library",
    "/admin/notes": "notes",
    "/admin/ficheCentrales": "fiche_centrale",
    "/admin/fiches": "fiches",
    "/admin/finalistes": "finalistes",
    "/admin/student": "students",
    "/admin/personnel": "hr_directory",
    "/admin/teacher": "pedagogy",
    "/admin/teacher/horaire-global": "schedule",
    "/admin/parent": "parents",
    "/admin/attestations": "documents",
    "/admin/brevets": "documents",
    "/admin/releves": "documents"
};
const SETTINGS_HREF_BRANCH_AREA = {
    roles: "roles_privileges",
    typeFrais: "fee_types",
    "exchange-rates": "exchange_rates",
    whatsapp: "branch_org_settings",
    notifications: "branch_org_settings",
    messagerie: "branch_org_settings",
    bibliotheque: "branch_org_settings",
    "inscription-publique": "public_communication",
    calendar: "school_calendar",
    "annee-scolaire": "school_year",
    periodes: "periods",
    attendance: "branch_org_settings",
    "structure-merge": "structure_copy",
    "primary-domains": "school_year",
    "practical-domains": "school_year",
    support: "support_settings"
};
function isPermissionsFromDacEnabled() {
    const raw = process.env.PERMISSIONS_FROM_DAC?.trim().toLowerCase();
    // Désactiver explicitement : false / 0. Sinon activé pour que la matrice
    // Rôles & privilèges (OrganizationRole) pilote les accès zone.
    if (raw === "false" || raw === "0" || raw === "off" || raw === "no") {
        return false;
    }
    return true;
}
}),
"[project]/lib/auth/resolve-branch-area-permission.ts [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

/**
 * Résolution permission depuis OrganizationRole (DB) + repli seed code.
 * Utilisé quand `PERMISSIONS_FROM_DAC` n’est pas désactivé.
 */ __turbopack_context__.s([
    "canAccessBranchAreaFromPermissions",
    ()=>canAccessBranchAreaFromPermissions,
    "roleAllowsAll",
    ()=>roleAllowsAll,
    "roleAllowsAny",
    ()=>roleAllowsAny,
    "roleAllowsAreaAction",
    ()=>roleAllowsAreaAction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/branch-area-permissions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/org-role-permission-shared.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-rsc] (ecmascript)");
;
;
;
;
function roleAllowsAny(statements, resource, actions) {
    if (!statements) return false;
    const have = new Set((statements[resource] ?? []).map(String));
    return actions.some((a)=>have.has(a));
}
function roleAllowsAll(statements, resource, actions) {
    if (!statements) return false;
    const have = new Set((statements[resource] ?? []).map(String));
    return actions.every((a)=>have.has(a));
}
function roleAllowsAreaAction(area, action, session, roleStatements) {
    const dacRequired = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRANCH_AREA_PERMISSION"][area];
    const grantRequired = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["GRANT_BRANCH_AREA_PERMISSION"][area];
    if (!dacRequired && !grantRequired) return false;
    const roles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSessionRoles"])(session);
    const map = roleStatements ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["statementsMapFromSession"])(session);
    const covers = (required)=>{
        if (!required) return ()=>false;
        return (statements)=>Object.keys(required).every((resource)=>roleAllowsAll(statements, resource, [
                    action
                ]));
    };
    const dacCovers = covers(dacRequired);
    const grantCovers = covers(grantRequired);
    for (const slug of roles){
        const statements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getStatementsForRole"])(slug, map);
        if (!statements) continue;
        if (dacCovers(statements) || grantCovers(statements)) return true;
    }
    return false;
}
function canAccessBranchAreaFromPermissions(area, session, roleStatements) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isOwnerGatedBranchArea"])(area)) {
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isCanonicalOrganizationOwnerSession"])(session)) return true;
    } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isOrganizationOwnerSession"])(session)) {
        return true;
    }
    const roles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSessionRoles"])(session);
    const appRole = [
        ...roles
    ].find((r)=>[
            "owner",
            "admin",
            "platform_support",
            "user"
        ].includes(r));
    if (appRole && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasPlatformSupportPrivileges"])(appRole)) {
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isOwnerGatedBranchArea"])(area)) return true;
    }
    const required = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRANCH_AREA_PERMISSION"][area];
    if (!required) return false;
    const map = roleStatements ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["statementsMapFromSession"])(session);
    for (const slug of roles){
        const statements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getStatementsForRole"])(slug, map);
        if (!statements) continue;
        let ok = true;
        for (const [resource, actions] of Object.entries(required)){
            // Zones finance : read OU encaisser suffit pour entrer.
            if (resource === "finance" && area === "finance") {
                if (!roleAllowsAny(statements, resource, actions)) {
                    ok = false;
                    break;
                }
                continue;
            }
            if (!roleAllowsAll(statements, resource, actions)) {
                ok = false;
                break;
            }
        }
        if (ok) return true;
    }
    return false;
}
;
}),
"[project]/lib/auth/branch-area-access.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "canAccessBranchArea",
    ()=>canAccessBranchArea
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/resolve-branch-area-permission.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/branch-area-permissions.ts [app-rsc] (ecmascript)");
;
;
;
function canAccessBranchArea(area, session) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isOwnerGatedBranchArea"])(area)) {
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isCanonicalOrganizationOwnerSession"])(session)) return true;
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPermissionsFromDacEnabled"])()) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaFromPermissions"])(area, session);
        }
        return area === "transactions" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessTransactionsArea"])(session) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessPayrollArea"])(session);
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isOrganizationOwnerSession"])(session)) return true;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPermissionsFromDacEnabled"])()) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaFromPermissions"])(area, session);
    }
    switch(area){
        case "finance":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessFinanceArea"])(session);
        case "fee_catalog":
        case "fee_types":
        case "exchange_rates":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessFinanceOversight"])(session);
        case "notes":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessNotesReadArea"])(session);
        case "schedule":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessScheduleReadArea"])(session);
        case "teaching":
        case "courses":
        case "ponderations":
        case "vacation":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessTeachingArea"])(session);
        case "pedagogy":
        case "school_admin":
        case "sections":
        case "options":
        case "classe":
        case "finalistes":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessPedagogyArea"])(session);
        case "attendance":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessTeachingArea"])(session) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessPedagogyArea"])(session);
        case "registration":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessRegistrationArea"])(session);
        case "candidatures":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessCandidaturesArea"])(session);
        case "students":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessStudentDirectory"])(session);
        case "results":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessResultsArea"])(session);
        case "devoirs":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessDevoirsArea"])(session);
        case "library":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessLibraryArea"])(session);
        case "hr_directory":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessPedagogyArea"])(session);
        case "hr_write":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canManageHrDirectory"])(session);
        case "branch_org_settings":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessBranchOrgSettings"])(session);
        case "school_ops_settings":
        case "public_communication":
        case "school_calendar":
        case "periods":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessSchoolOpsSettings"])(session);
        case "school_year":
        case "structure_copy":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessSchoolStructureSettings"])(session);
        case "support_settings":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessSupportSettings"])(session);
        case "fiches":
        case "fiche_centrale":
        case "fiche_cote":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessTitulaireFichesArea"])(session);
        case "roles_privileges":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessBranchOrgSettings"])(session);
        case "parents":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessPedagogyArea"])(session);
        case "documents":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessResultsArea"])(session) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessPedagogyArea"])(session);
        default:
            {
                const _exhaustive = area;
                return _exhaustive;
            }
    }
}
}),
"[project]/lib/auth/org-role-permissions.ts [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "loadOrganizationRoleStatements",
    ()=>loadOrganizationRoleStatements
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2d$load$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/org-role-permissions-load.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/org-role-permission-shared.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2d$load$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2d$load$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
const loadOrganizationRoleStatements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2d$load$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fetchOrganizationRoleStatements"]);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/auth/temporary-grant-actions.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WRITE_ACTIONS_THAT_INCLUDE_READ",
    ()=>WRITE_ACTIONS_THAT_INCLUDE_READ,
    "expandTemporaryGrantActions",
    ()=>expandTemporaryGrantActions,
    "formatGrantPair",
    ()=>formatGrantPair,
    "grantActionIncludesRead",
    ()=>grantActionIncludesRead,
    "grantBranchScopesOverlap",
    ()=>grantBranchScopesOverlap,
    "grantMatchesPermission",
    ()=>grantMatchesPermission,
    "grantsAllowWrite",
    ()=>grantsAllowWrite,
    "grantsCoverBranchArea",
    ()=>grantsCoverBranchArea,
    "isSameGrantPair",
    ()=>isSameGrantPair,
    "normalizeSelectedGrantActions",
    ()=>normalizeSelectedGrantActions,
    "splitGrantPairsByActiveDuplicates",
    ()=>splitGrantPairsByActiveDuplicates,
    "writeActionIncludesRead",
    ()=>writeActionIncludesRead
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/branch-area-permissions.ts [app-rsc] (ecmascript)");
;
const WRITE_ACTIONS_THAT_INCLUDE_READ = [
    "create",
    "update",
    "delete"
];
function writeActionIncludesRead(action) {
    return WRITE_ACTIONS_THAT_INCLUDE_READ.includes(action.toLowerCase());
}
const PAYROLL_ACTIONS_THAT_INCLUDE_READ = [
    "compute",
    "validate",
    "pay"
];
function grantActionIncludesRead(action) {
    const normalized = action.toLowerCase();
    return writeActionIncludesRead(normalized) || PAYROLL_ACTIONS_THAT_INCLUDE_READ.includes(normalized);
}
function expandTemporaryGrantActions(action) {
    const normalized = action.trim().toLowerCase() || "read";
    if (grantActionIncludesRead(normalized) && normalized !== "read") {
        return [
            normalized,
            "read"
        ];
    }
    return [
        normalized
    ];
}
function normalizeSelectedGrantActions(actions) {
    const unique = [
        ...new Set(actions.map((action)=>action.trim().toLowerCase()).filter(Boolean))
    ];
    if (unique.some((action)=>action === "*")) return [];
    const hasImpliedRead = unique.some((action)=>action !== "read" && grantActionIncludesRead(action));
    const next = hasImpliedRead ? unique.filter((action)=>action !== "read") : unique;
    return next.length ? next : [
        "read"
    ];
}
function grantMatchesPermission(grant, resource, action) {
    const matchResource = grant.resource === "*" || grant.resource.toLowerCase() === resource.toLowerCase();
    if (!matchResource) return false;
    if (grant.action === "*") return true;
    const grantAction = grant.action.toLowerCase();
    const requestedAction = action.toLowerCase();
    if (grantAction === requestedAction) return true;
    if (requestedAction === "read" && grantActionIncludesRead(grantAction)) {
        return true;
    }
    // Paiement / caisse : create / update / delete autorisent l'encaissement.
    if (requestedAction === "encaisser" && writeActionIncludesRead(grantAction) && (grant.resource === "*" || grant.resource.toLowerCase() === "finance")) {
        return true;
    }
    // Paie : un octroi d'écriture couvre calcul, validation et paiement.
    return (requestedAction === "compute" || requestedAction === "validate" || requestedAction === "pay") && writeActionIncludesRead(grantAction) && (grant.resource === "*" || grant.resource.toLowerCase() === "payroll");
}
function grantsAllowWrite(grants, resource) {
    return WRITE_ACTIONS_THAT_INCLUDE_READ.some((action)=>grants.some((grant)=>grantMatchesPermission(grant, resource, action)));
}
function grantsCoverBranchArea(grants, area) {
    const required = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["GRANT_BRANCH_AREA_PERMISSION"][area];
    if (!required) return false;
    for (const [resource, actions] of Object.entries(required)){
        if (resource === "finance" && area === "finance") {
            const ok = actions.some((action)=>grants.some((grant)=>grantMatchesPermission(grant, resource, action)));
            if (!ok) return false;
            continue;
        }
        const ok = actions.every((action)=>grants.some((grant)=>grantMatchesPermission(grant, resource, action)));
        if (!ok) return false;
    }
    return true;
}
function formatGrantPair(pair) {
    return `${pair.resource.trim().toLowerCase()}:${pair.action.trim().toLowerCase()}`;
}
function isSameGrantPair(left, right) {
    return formatGrantPair(left) === formatGrantPair(right);
}
function grantBranchScopesOverlap(leftBranchId, rightBranchId) {
    const left = leftBranchId ?? null;
    const right = rightBranchId ?? null;
    if (left === right) return true;
    return left == null || right == null;
}
function splitGrantPairsByActiveDuplicates(requested, active, branchId) {
    const next = [];
    const duplicates = [];
    const seenRequested = new Set();
    for (const pair of requested){
        const key = formatGrantPair(pair);
        if (seenRequested.has(key)) {
            duplicates.push(pair);
            continue;
        }
        seenRequested.add(key);
        const alreadyActive = active.some((grant)=>isSameGrantPair(grant, pair) && grantBranchScopesOverlap(grant.branchId, branchId));
        if (alreadyActive) {
            duplicates.push(pair);
        } else {
            next.push(pair);
        }
    }
    return {
        next,
        duplicates
    };
}
}),
"[project]/lib/auth/temporary-privilege.ts [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "DuplicateActiveTemporaryGrantError",
    ()=>DuplicateActiveTemporaryGrantError,
    "canAccessBranchAreaViaTemporaryGrants",
    ()=>canAccessBranchAreaViaTemporaryGrants,
    "checkTemporaryGrantPermission",
    ()=>checkTemporaryGrantPermission,
    "expireOutdatedGrants",
    ()=>expireOutdatedGrants,
    "findActiveGrantPairs",
    ()=>findActiveGrantPairs,
    "getUserActiveTemporaryGrants",
    ()=>getUserActiveTemporaryGrants,
    "grantTemporaryPrivilege",
    ()=>grantTemporaryPrivilege,
    "grantsCoverPermissions",
    ()=>grantsCoverPermissions,
    "loadActiveTemporaryGrants",
    ()=>loadActiveTemporaryGrants,
    "revokeTemporaryPrivilege",
    ()=>revokeTemporaryPrivilege
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$grant$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/temporary-grant-actions.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
const ACTIVE_GRANT_WHERE = (now)=>({
        status: "ACTIVE",
        startsAt: {
            lte: now
        },
        expiresAt: {
            gt: now
        }
    });
function branchScopeFilter(branchId) {
    if (branchId) {
        return {
            OR: [
                {
                    branchId: null
                },
                {
                    branchId
                }
            ]
        };
    }
    return {
        branchId: null
    };
}
async function loadActiveTemporaryGrants(userId, organizationId, branchId) {
    const now = new Date();
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].temporaryGrant.findMany({
        where: {
            userId,
            organizationId,
            ...ACTIVE_GRANT_WHERE(now),
            ...branchScopeFilter(branchId)
        },
        orderBy: {
            expiresAt: "asc"
        }
    });
}
function grantsCoverPermissions(grants, permissions) {
    for (const [resource, actions] of Object.entries(permissions)){
        for (const action of actions){
            const covered = grants.some((grant)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$grant$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["grantMatchesPermission"])(grant, resource, action));
            if (!covered) return false;
        }
    }
    return true;
}
async function checkTemporaryGrantPermission(userId, organizationId, resource, action, branchId) {
    if (!organizationId) {
        return {
            ok: false
        };
    }
    const grants = await loadActiveTemporaryGrants(userId, organizationId, branchId);
    const matchedGrant = grants.find((grant)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$grant$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["grantMatchesPermission"])(grant, resource, action));
    if (matchedGrant) {
        return {
            ok: true,
            grant: matchedGrant
        };
    }
    return {
        ok: false
    };
}
async function canAccessBranchAreaViaTemporaryGrants(userId, organizationId, area, branchId) {
    const grants = await loadActiveTemporaryGrants(userId, organizationId, branchId);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$grant$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["grantsCoverBranchArea"])(grants, area);
}
async function getUserActiveTemporaryGrants(userId, organizationId, branchId) {
    if (!organizationId) {
        return [];
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].temporaryGrant.findMany({
        where: {
            userId,
            organizationId,
            ...ACTIVE_GRANT_WHERE(new Date()),
            ...branchScopeFilter(branchId)
        },
        include: {
            grantedBy: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            },
            organization: {
                select: {
                    id: true,
                    name: true
                }
            }
        },
        orderBy: {
            expiresAt: "asc"
        }
    });
}
class DuplicateActiveTemporaryGrantError extends Error {
    resource;
    action;
    constructor(resource, action){
        super(`DUPLICATE_ACTIVE_GRANT:${resource}:${action}`);
        this.name = "DuplicateActiveTemporaryGrantError";
        this.resource = resource;
        this.action = action;
    }
}
async function findActiveGrantPairs(params) {
    const now = new Date();
    const grants = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].temporaryGrant.findMany({
        where: {
            userId: params.userId,
            organizationId: params.organizationId,
            ...ACTIVE_GRANT_WHERE(now)
        },
        select: {
            resource: true,
            action: true,
            branchId: true
        }
    });
    return grants.map((grant)=>({
            resource: grant.resource,
            action: grant.action,
            branchId: grant.branchId ?? null
        }));
}
async function grantTemporaryPrivilege(input) {
    const now = new Date();
    const expiresAt = new Date(now.getTime() + input.durationMinutes * 60 * 1000);
    const resource = input.resource.trim().toLowerCase();
    const action = input.action.trim().toLowerCase() || "read";
    if (input.organizationId) {
        await expireOutdatedGrants();
        const active = await findActiveGrantPairs({
            userId: input.userId,
            organizationId: input.organizationId
        });
        const alreadyActive = active.some((grant)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$grant$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatGrantPair"])(grant) === (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$grant$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatGrantPair"])({
                resource,
                action
            }) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$grant$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["grantBranchScopesOverlap"])(grant.branchId, input.branchId));
        if (alreadyActive) {
            throw new DuplicateActiveTemporaryGrantError(resource, action);
        }
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].temporaryGrant.create({
        data: {
            userId: input.userId,
            organizationId: input.organizationId ?? null,
            branchId: input.branchId ?? null,
            resource,
            action,
            temporaryRole: input.temporaryRole ?? null,
            reason: input.reason,
            grantedById: input.grantedById,
            startsAt: now,
            expiresAt,
            status: "ACTIVE"
        }
    });
}
async function revokeTemporaryPrivilege(grantId, revokedById, organizationId, reason) {
    const result = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].temporaryGrant.updateMany({
        where: {
            id: grantId,
            organizationId,
            status: "ACTIVE"
        },
        data: {
            status: "REVOKED",
            revokedAt: new Date(),
            revokedById,
            revocationReason: reason ?? "Révocation manuelle par l'administrateur"
        }
    });
    if (result.count !== 1) {
        throw new Error("Temporary grant not found or already inactive.");
    }
}
async function expireOutdatedGrants() {
    const now = new Date();
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].temporaryGrant.updateMany({
        where: {
            status: "ACTIVE",
            expiresAt: {
                lte: now
            }
        },
        data: {
            status: "EXPIRED"
        }
    });
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/auth/assert-branch-area-access.ts [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "assertBranchAreaAccess",
    ()=>assertBranchAreaAccess,
    "canAccessBranchAreaAsync",
    ()=>canAccessBranchAreaAsync,
    "canMutateBranchAreaAsync",
    ()=>canMutateBranchAreaAsync,
    "canWriteBranchAreaAsync",
    ()=>canWriteBranchAreaAsync,
    "getBranchAreaMutationFlags",
    ()=>getBranchAreaMutationFlags,
    "sessionAllowsPayrollAction",
    ()=>sessionAllowsPayrollAction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/branch-area-access.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/branch-area-permissions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/get-session-cached.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/org-role-permissions.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/resolve-branch-area-permission.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$titulaire$2d$teaching$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/titulaire-teaching.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/temporary-privilege.ts [app-rsc] (ecmascript) <locals>");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
;
;
;
;
function resolveBranchHome(session, organizationId, branchId) {
    const orgId = organizationId ?? session?.organization?.id ?? session?.session?.activeOrganizationId;
    const brId = branchId ?? session?.branch?.id ?? session?.session?.activeBranchId;
    if (!orgId || !brId) return null;
    return `/admin/organizations/${orgId}/branches/${brId}`;
}
function resolveOrganizationId(session, organizationId) {
    return organizationId ?? session?.organization?.id ?? session?.session?.activeOrganizationId ?? null;
}
async function assertBranchAreaAccess(area, session, options) {
    const resolved = session === undefined || session === null ? await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCachedSession"])() : session;
    if (!resolved || !resolved.user?.id) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])("/auth/sign-in");
    }
    const orgId = resolveOrganizationId(resolved, options?.organizationId);
    const userId = resolved.user?.id;
    const branchId = options?.branchId ?? resolved.branch?.id ?? resolved.session?.activeBranchId ?? null;
    let allowed = false;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPermissionsFromDacEnabled"])() && orgId) {
        const roleStatements = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["loadOrganizationRoleStatements"])(orgId);
        allowed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaFromPermissions"])(area, resolved, roleStatements);
    } else {
        allowed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessBranchArea"])(area, resolved);
    }
    if (!allowed && orgId && userId) {
        allowed = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaViaTemporaryGrants"])(userId, orgId, area, branchId);
    }
    if (!allowed && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$titulaire$2d$teaching$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["areaRequiresClassTitulaire"])(area) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessTitulaireFichesArea"])(resolved)) {
        allowed = true;
    }
    if (allowed) {
        return resolved;
    }
    const onDeny = options?.onDeny ?? (resolveBranchHome(resolved, options?.organizationId, options?.branchId) ? "redirect" : "notFound");
    if (onDeny === "redirect") {
        const home = resolveBranchHome(resolved, options?.organizationId, options?.branchId);
        if (home) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])(home);
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
}
async function canAccessBranchAreaAsync(area, session, organizationId, branchId) {
    const orgId = resolveOrganizationId(session, organizationId);
    const userId = session?.user?.id;
    const resolvedBranchId = branchId ?? session?.branch?.id ?? session?.session?.activeBranchId ?? null;
    let allowed = false;
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPermissionsFromDacEnabled"])()) {
        allowed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessBranchArea"])(area, session);
    } else if (!orgId) {
        allowed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaFromPermissions"])(area, session);
    } else {
        const roleStatements = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["loadOrganizationRoleStatements"])(orgId);
        allowed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaFromPermissions"])(area, session, roleStatements);
    }
    if (!allowed && orgId && userId) {
        allowed = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaViaTemporaryGrants"])(userId, orgId, area, resolvedBranchId);
    }
    if (!allowed && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$titulaire$2d$teaching$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["areaRequiresClassTitulaire"])(area) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessTitulaireFichesArea"])(session)) {
        allowed = true;
    }
    return allowed;
}
function resolveBranchId(session, branchId) {
    return branchId ?? session?.branch?.id ?? session?.session?.activeBranchId ?? null;
}
async function getBranchAreaMutationFlags(area, session, organizationId, branchId, extraRoles = []) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isOrganizationOwnerSession"])(session, ...extraRoles)) {
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isOwnerGatedBranchArea"])(area) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isCanonicalOrganizationOwnerSession"])(session, ...extraRoles)) {
            return {
                canCreate: true,
                canUpdate: true,
                canDelete: true,
                canWrite: true
            };
        }
    }
    const orgId = resolveOrganizationId(session, organizationId);
    const userId = session?.user?.id;
    const resolvedBranchId = resolveBranchId(session, branchId);
    const ownerGated = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isOwnerGatedBranchArea"])(area);
    const roleCanWrite = !ownerGated && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canManageOrganization"])(session, ...extraRoles);
    const roleCanDelete = !ownerGated && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canPermanentlyDeleteInformation"])(session, ...extraRoles);
    let grantCreate = false;
    let grantUpdate = false;
    let grantDelete = false;
    if (orgId && userId) {
        const grants = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["loadActiveTemporaryGrants"])(userId, orgId, resolvedBranchId);
        const resource = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["grantResourceForArea"])(area);
        grantCreate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["grantsCoverPermissions"])(grants, {
            [resource]: [
                "create"
            ]
        });
        grantUpdate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["grantsCoverPermissions"])(grants, {
            [resource]: [
                "update"
            ]
        });
        grantDelete = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["grantsCoverPermissions"])(grants, {
            [resource]: [
                "delete"
            ]
        });
    }
    let dacCreate = false;
    let dacUpdate = false;
    let dacDelete = false;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPermissionsFromDacEnabled"])() && orgId) {
        const roleStatements = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["loadOrganizationRoleStatements"])(orgId);
        dacCreate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["roleAllowsAreaAction"])(area, "create", session, roleStatements);
        dacUpdate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["roleAllowsAreaAction"])(area, "update", session, roleStatements);
        dacDelete = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["roleAllowsAreaAction"])(area, "delete", session, roleStatements);
    }
    const canCreate = roleCanWrite || grantCreate || dacCreate;
    const canUpdate = roleCanWrite || grantUpdate || dacUpdate;
    const canDelete = roleCanDelete || grantDelete || dacDelete;
    return {
        canCreate,
        canUpdate,
        canDelete,
        canWrite: canCreate || canUpdate || canDelete
    };
}
async function canMutateBranchAreaAsync(area, action, session, organizationId, branchId) {
    const flags = await getBranchAreaMutationFlags(area, session, organizationId, branchId);
    if (action === "create") return flags.canCreate;
    if (action === "update") return flags.canUpdate;
    return flags.canDelete;
}
async function canWriteBranchAreaAsync(area, session, organizationId, branchId) {
    const flags = await getBranchAreaMutationFlags(area, session, organizationId, branchId);
    return flags.canWrite;
}
async function sessionAllowsPayrollAction(session, action, organizationId, branchId) {
    if (action === "compute" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canComputePayroll"])(session)) return true;
    if (action === "validate" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canValidatePayroll"])(session)) return true;
    if (action === "pay" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canPayPayroll"])(session)) return true;
    const orgId = resolveOrganizationId(session, organizationId);
    const userId = session?.user?.id;
    if (!orgId || !userId) return false;
    const grants = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["loadActiveTemporaryGrants"])(userId, orgId, resolveBranchId(session, branchId));
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["grantsCoverPermissions"])(grants, {
        payroll: [
            action
        ]
    });
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/auth/has-organization-permission.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "checkOrganizationPermission",
    ()=>checkOrganizationPermission,
    "guardOrganizationMemberPermission",
    ()=>guardOrganizationMemberPermission
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/require-organization-permission.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/temporary-privilege.ts [app-rsc] (ecmascript) <locals>");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
async function checkTemporaryGrantsForPermissions(userId, organizationId, permissions, branchId) {
    const grants = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["loadActiveTemporaryGrants"])(userId, organizationId, branchId);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["grantsCoverPermissions"])(grants, permissions);
}
async function checkOrganizationPermission(organizationId, permissions, options) {
    const context = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getOrganizationAuthContext"])();
    if (!context) {
        return {
            ok: false,
            message: "Session introuvable."
        };
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(context.appRole)) {
        return {
            ok: true,
            bypassed: true
        };
    }
    try {
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["auth"].api.hasPermission({
            headers: await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["headers"])(),
            body: {
                organizationId,
                permissions
            }
        });
        if (result && "success" in result && result.success) {
            return {
                ok: true,
                bypassed: false
            };
        }
        const covered = await checkTemporaryGrantsForPermissions(context.userId, organizationId, permissions, options?.branchId);
        if (covered) {
            return {
                ok: true,
                bypassed: false
            };
        }
        return {
            ok: false,
            message: "Permission refusee pour cette action."
        };
    } catch  {
        const covered = await checkTemporaryGrantsForPermissions(context.userId, organizationId, permissions, options?.branchId);
        if (covered) {
            return {
                ok: true,
                bypassed: false
            };
        }
        return {
            ok: false,
            message: "Permission refusee pour cette action."
        };
    }
}
async function guardOrganizationMemberPermission(organizationId, permissions, options) {
    const access = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["guardOrganizationAccess"])(organizationId);
    if (!access.ok) {
        return access;
    }
    const permission = await checkOrganizationPermission(organizationId, permissions, options);
    if (!permission.ok) {
        return {
            ok: false,
            message: permission.message
        };
    }
    return {
        ok: true,
        context: access.context,
        bypassed: permission.bypassed
    };
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/cycle.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CYCLES",
    ()=>CYCLES,
    "CYCLE_SORT_ORDER",
    ()=>CYCLE_SORT_ORDER,
    "SCHOOL_CYCLES",
    ()=>SCHOOL_CYCLES,
    "anyCycle",
    ()=>anyCycle,
    "asCycleList",
    ()=>asCycleList,
    "buildDashboardCycleStats",
    ()=>buildDashboardCycleStats,
    "cycleCompactLabel",
    ()=>cycleCompactLabel,
    "cycleLabel",
    ()=>cycleLabel,
    "cycleSectionLabel",
    ()=>cycleSectionLabel,
    "cycleToManagedType",
    ()=>cycleToManagedType,
    "everyCycle",
    ()=>everyCycle,
    "filterSchoolCyclesForEducationSystem",
    ()=>filterSchoolCyclesForEducationSystem,
    "formatBranchCyclesLabel",
    ()=>formatBranchCyclesLabel,
    "getBranchCycles",
    ()=>getBranchCycles,
    "getCycleCapabilities",
    ()=>getCycleCapabilities,
    "isCycle",
    ()=>isCycle,
    "isMaternelleCycle",
    ()=>isMaternelleCycle,
    "isMultiCycleBranch",
    ()=>isMultiCycleBranch,
    "isPrimaryLikeCycle",
    ()=>isPrimaryLikeCycle,
    "isSchoolCycle",
    ()=>isSchoolCycle,
    "normalizeCycle",
    ()=>normalizeCycle,
    "principalTypebranchFromSchoolCycles",
    ()=>principalTypebranchFromSchoolCycles,
    "resolveActivatedCycles",
    ()=>resolveActivatedCycles,
    "resolveCycle",
    ()=>resolveCycle,
    "resolveRequestedCycle",
    ()=>resolveRequestedCycle,
    "sameCycleSet",
    ()=>sameCycleSet,
    "schoolCyclesForBranchForm",
    ()=>schoolCyclesForBranchForm,
    "sortSchoolCycles",
    ()=>sortSchoolCycles
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-capabilities.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/academic-structure.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/education-system.ts [app-rsc] (ecmascript)");
;
;
;
const CYCLES = [
    "MATERNELLE",
    "PRIMAIRE",
    "SECONDAIRE",
    "ATELIER",
    "CENTRE_FORMATION",
    "UNIVERSITE"
];
const SCHOOL_CYCLES = [
    "MATERNELLE",
    "PRIMAIRE",
    "SECONDAIRE"
];
const CYCLE_SORT_ORDER = {
    MATERNELLE: 0,
    PRIMAIRE: 1,
    SECONDAIRE: 2,
    ATELIER: 3,
    CENTRE_FORMATION: 4,
    UNIVERSITE: 5
};
const MATERNELLE_CAPABILITY = {
    typebranch: "PRIMAIRE",
    label: "Maternelle",
    shortLabel: "Maternelle",
    studentPolicy: "CREATE_OR_LINK",
    usesSectionOption: false,
    classLabel: "Classe",
    classLabelPlural: "Classes",
    usesBulletin: true,
    usesReleve: false,
    usesBrevet: false,
    usesAttestation: false,
    usesPonderation: true,
    usesFinance: true,
    usesPaymentDiscounts: true,
    academicStructureKey: "primary",
    isSchoolBranch: true
};
function isCycle(value) {
    return typeof value === "string" && CYCLES.includes(value);
}
function isSchoolCycle(value) {
    return typeof value === "string" && SCHOOL_CYCLES.includes(value);
}
function filterSchoolCyclesForEducationSystem(cycles, _educationSystem) {
    return [
        ...cycles
    ];
}
function normalizeCycle(value) {
    if (isCycle(value)) return value;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeBranchType"])(value);
}
function cycleToManagedType(cycle) {
    const normalized = normalizeCycle(cycle);
    if (normalized === "MATERNELLE") return "PRIMAIRE";
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeBranchType"])(normalized);
}
function buildDashboardCycleStats(input) {
    const cycles = [
        ...input.cycles
    ];
    if (cycles.length < 2) return [];
    const allowed = new Set(cycles);
    const students = new Map();
    const teachers = new Map();
    const classCounts = new Map();
    const revenue = new Map();
    for (const cycle of cycles){
        students.set(cycle, new Set());
        teachers.set(cycle, new Set());
        classCounts.set(cycle, 0);
        revenue.set(cycle, 0);
    }
    const bucket = (cycleValue)=>{
        const cycle = resolveCycle({
            cycle: cycleValue
        }, {
            typebranch: input.typebranch
        });
        return allowed.has(cycle) ? cycle : null;
    };
    for (const row of input.classes){
        const cycle = bucket(row.cycle);
        if (!cycle) continue;
        classCounts.set(cycle, (classCounts.get(cycle) ?? 0) + 1);
    }
    for (const row of input.enrollments){
        const cycle = bucket(row.classe?.cycle);
        if (!cycle) continue;
        students.get(cycle)?.add(row.studentId);
    }
    for (const row of input.teachings){
        const cycle = bucket(row.classe?.cycle);
        if (!cycle) continue;
        teachers.get(cycle)?.add(row.teacherId);
    }
    for (const row of input.payments ?? []){
        const cycle = bucket(row.cycle);
        if (!cycle) continue;
        const amount = Number(row.amount);
        if (!Number.isFinite(amount)) continue;
        revenue.set(cycle, (revenue.get(cycle) ?? 0) + amount);
    }
    return cycles.map((cycle)=>({
            cycle,
            students: students.get(cycle)?.size ?? 0,
            teachers: teachers.get(cycle)?.size ?? 0,
            classes: classCounts.get(cycle) ?? 0,
            revenue: revenue.get(cycle) ?? 0
        }));
}
function resolveCycle(classe, branch) {
    if (classe?.cycle != null && classe.cycle !== "") {
        return normalizeCycle(classe.cycle);
    }
    return normalizeCycle(branch?.typebranch);
}
function coerceBranchCycleRecord(item) {
    if (typeof item === "string") {
        return {
            cycle: item,
            isActive: true
        };
    }
    return item;
}
function getBranchCycles(branch) {
    const rows = (branch.cycles ?? []).map(coerceBranchCycleRecord).filter((row)=>branch.includeInactive || row.isActive !== false);
    if (rows.length > 0) {
        return [
            ...rows
        ].sort((a, b)=>(a.sortOrder ?? CYCLE_SORT_ORDER[normalizeCycle(a.cycle)]) - (b.sortOrder ?? CYCLE_SORT_ORDER[normalizeCycle(b.cycle)])).map((row)=>normalizeCycle(row.cycle));
    }
    return [
        normalizeCycle(branch.typebranch)
    ];
}
function sameCycleSet(left, right) {
    if (left.length !== right.length) return false;
    const set = new Set(left);
    return right.every((cycle)=>set.has(cycle));
}
function schoolCyclesForBranchForm(input) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isExtendedBranch"])(input.typebranch)) return [];
    const fromBranch = getBranchCycles({
        typebranch: input.typebranch,
        cycles: input.branchCycles,
        includeInactive: true
    }).filter(isSchoolCycle);
    const fromClasses = [
        ...input.classCycles ?? []
    ].filter(isSchoolCycle);
    const merged = sortSchoolCycles([
        ...fromBranch,
        ...fromClasses
    ]);
    if (merged.length > 0) return merged;
    return isSchoolCycle(input.typebranch) ? [
        input.typebranch
    ] : [];
}
function isMultiCycleBranch(branch) {
    return getBranchCycles(branch).length > 1;
}
function getCycleCapabilities(cycle) {
    if (normalizeCycle(cycle) === "MATERNELLE") {
        return MATERNELLE_CAPABILITY;
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBranchCapabilities"])(cycle);
}
function cycleLabel(cycle) {
    return getCycleCapabilities(cycle).label;
}
function cycleCompactLabel(cycle) {
    switch(normalizeCycle(cycle)){
        case "MATERNELLE":
            return "Mat";
        case "PRIMAIRE":
            return "Prim";
        case "SECONDAIRE":
            return "Sec&Hum";
        default:
            return getCycleCapabilities(cycle).shortLabel;
    }
}
function formatBranchCyclesLabel(cycles, options) {
    const resolved = getBranchCycles({
        typebranch: options?.typebranch,
        cycles: (cycles ?? []).map((item)=>typeof item === "string" || typeof item === "number" ? {
                cycle: item,
                isActive: true
            } : item)
    });
    const labels = resolved.map((cycle)=>cycleCompactLabel(cycle));
    if (labels.length === 0) return "";
    const joined = new Intl.ListFormat(options?.locale ?? "fr", {
        style: "short",
        type: "conjunction"
    }).format(labels);
    return options?.prefix === false ? joined : `Cycle ${joined}`;
}
function cycleSectionLabel(cycle) {
    switch(normalizeCycle(cycle)){
        case "MATERNELLE":
            return "Section maternelle";
        case "PRIMAIRE":
            return "Section primaire";
        case "SECONDAIRE":
            return "Section secondaire";
        default:
            return cycleLabel(cycle);
    }
}
function isMaternelleCycle(value) {
    return value === "MATERNELLE";
}
function resolveRequestedCycle(input) {
    const branchCycles = input.branchCycles && input.branchCycles.length > 0 ? input.branchCycles : [
        normalizeCycle(input.typebranch)
    ];
    if (input.cycle != null && input.cycle !== "") {
        const cycle = normalizeCycle(input.cycle);
        if (!branchCycles.includes(cycle)) {
            throw new Error("Ce type de branche n'est pas activé sur cet établissement.");
        }
        return cycle;
    }
    if (branchCycles.length === 1) return branchCycles[0];
    throw new Error("Choisissez d'abord le type de branche (maternelle, primaire ou secondaire).");
}
function isPrimaryLikeCycle(value) {
    const cycle = normalizeCycle(value);
    return cycle === "PRIMAIRE" || cycle === "MATERNELLE";
}
function asCycleList(typebranchOrCycles) {
    if (Array.isArray(typebranchOrCycles)) {
        const list = typebranchOrCycles.map(normalizeCycle);
        return list.length ? list : [
            normalizeCycle(undefined)
        ];
    }
    return [
        normalizeCycle(typebranchOrCycles)
    ];
}
function anyCycle(typebranchOrCycles, predicate) {
    return asCycleList(typebranchOrCycles).some(predicate);
}
function everyCycle(typebranchOrCycles, predicate) {
    return asCycleList(typebranchOrCycles).every(predicate);
}
function sortSchoolCycles(cycles) {
    return [
        ...new Set(cycles)
    ].sort((a, b)=>CYCLE_SORT_ORDER[a] - CYCLE_SORT_ORDER[b]);
}
function principalTypebranchFromSchoolCycles(cycles) {
    if (cycles.includes("SECONDAIRE")) return "SECONDAIRE";
    return "PRIMAIRE";
}
function resolveActivatedCycles(input) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isExtendedBranch"])(input.typebranch)) {
        return [
            normalizeCycle(input.typebranch)
        ];
    }
    const school = sortSchoolCycles([
        ...input.schoolCycles ?? [],
        ...input.extraCycles ?? []
    ].filter(isSchoolCycle));
    const extra = [
        ...new Set([
            ...input.extraCycles ?? []
        ].map(normalizeCycle).filter((cycle)=>!isSchoolCycle(cycle)))
    ].sort((a, b)=>CYCLE_SORT_ORDER[a] - CYCLE_SORT_ORDER[b]);
    if (school.length > 0) return [
        ...school,
        ...extra
    ];
    if (input.typebranch === "MATERNELLE") return [
        "MATERNELLE",
        ...extra
    ];
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isSchoolBranchType"])(input.typebranch)) {
        return [
            normalizeCycle(input.typebranch),
            ...extra
        ];
    }
    return [
        normalizeCycle(input.typebranch),
        ...extra
    ];
}
}),
"[project]/lib/auth/require-branch-context.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "requireBranchAreaActionContext",
    ()=>requireBranchAreaActionContext,
    "requireBranchAreaContext",
    ()=>requireBranchAreaContext,
    "requireBranchAreaWriteContext",
    ()=>requireBranchAreaWriteContext,
    "requireBranchContext",
    ()=>requireBranchContext,
    "requireFinanceBranchContext",
    ()=>requireFinanceBranchContext,
    "requireFinanceCollectBranchContext",
    ()=>requireFinanceCollectBranchContext,
    "requireFinanceOversightBranchContext",
    ()=>requireFinanceOversightBranchContext,
    "requireFinanceReadBranchContext",
    ()=>requireFinanceReadBranchContext,
    "requireHrWriteBranchContext",
    ()=>requireHrWriteBranchContext
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/assert-branch-area-access.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/get-session-cached.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$has$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/has-organization-permission.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cycle.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$has$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$has$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
async function requireBranchContext(options) {
    const onMissing = options?.onMissing ?? "throw";
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCachedSession"])();
    const userId = session?.user?.id;
    const organizationId = session?.organization?.id ?? session?.session?.activeOrganizationId;
    const branchId = session?.branch?.id ?? session?.session?.activeBranchId;
    if (!userId) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])("/auth/sign-in");
    }
    if (!organizationId || !branchId) {
        if (onMissing === "redirect") (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])("/admin/organizations");
        throw new Error("Aucune branche active");
    }
    // Si customSession a déjà chargé la branche courante, éviter un findFirst.
    const sessionEducationSystem = session.branch?.educationSystem;
    const sessionLocale = session.branch?.locale;
    const sessionCycles = session.branch?.cycles;
    const loadCycles = async (branchId, typebranch)=>{
        if (sessionCycles && session.branch?.id === branchId) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBranchCycles"])({
                typebranch,
                cycles: sessionCycles
            });
        }
        const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchCycle.findMany({
            where: {
                branchId,
                isActive: true
            },
            orderBy: {
                sortOrder: "asc"
            }
        });
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBranchCycles"])({
            typebranch,
            cycles: rows
        });
    };
    if (session.branch?.id === branchId && session.branch.typebranch != null && sessionEducationSystem) {
        const cycles = await loadCycles(branchId, session.branch.typebranch);
        return {
            userId,
            organizationId,
            branchId,
            typebranch: session.branch.typebranch,
            educationSystem: sessionEducationSystem,
            locale: sessionLocale ?? null,
            cycles,
            session
        };
    }
    const branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findFirst({
        where: {
            id: branchId,
            organizationId
        },
        select: {
            id: true,
            typebranch: true,
            educationSystem: true,
            locale: true,
            cycles: {
                where: {
                    isActive: true
                },
                orderBy: {
                    sortOrder: "asc"
                }
            }
        }
    });
    if (!branch) {
        if (onMissing === "redirect") (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])("/admin/organizations");
        throw new Error("Branche introuvable dans cette organisation");
    }
    return {
        userId,
        organizationId,
        branchId,
        typebranch: branch.typebranch,
        educationSystem: branch.educationSystem,
        locale: branch.locale ?? null,
        cycles: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBranchCycles"])(branch),
        session
    };
}
async function assertBranchAreaOrThrow(area, ctx) {
    const allowed = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaAsync"])(area, ctx.session, ctx.organizationId, ctx.branchId);
    if (!allowed) {
        throw new Error("Action non autorisée");
    }
}
async function requireBranchAreaContext(area) {
    const ctx = await requireBranchContext();
    await assertBranchAreaOrThrow(area, ctx);
    return ctx;
}
async function requireBranchAreaWriteContext(area) {
    const ctx = await requireBranchContext();
    const allowed = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canWriteBranchAreaAsync"])(area, ctx.session, ctx.organizationId, ctx.branchId);
    if (!allowed) {
        throw new Error("Action non autorisée");
    }
    return ctx;
}
async function requireBranchAreaActionContext(area, action) {
    const ctx = await requireBranchContext();
    const allowed = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canMutateBranchAreaAsync"])(area, action, ctx.session, ctx.organizationId, ctx.branchId);
    if (!allowed) {
        throw new Error("Action non autorisée");
    }
    return ctx;
}
async function hasFinanceAction(ctx, action) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessFinanceArea"])(ctx.session)) return true;
    const permission = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$has$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["checkOrganizationPermission"])(ctx.organizationId, {
        finance: [
            action
        ]
    }, {
        branchId: ctx.branchId
    });
    return permission.ok;
}
async function requireFinanceBranchContext() {
    return requireBranchAreaContext("finance");
}
async function requireFinanceCollectBranchContext() {
    const ctx = await requireFinanceBranchContext();
    if (await hasFinanceAction(ctx, "encaisser")) {
        return ctx;
    }
    throw new Error("Action non autorisée");
}
async function requireFinanceReadBranchContext() {
    const ctx = await requireFinanceBranchContext();
    if (await hasFinanceAction(ctx, "read")) {
        return ctx;
    }
    throw new Error("Action non autorisée");
}
async function requireFinanceOversightBranchContext() {
    return requireBranchAreaContext("fee_catalog");
}
async function requireHrWriteBranchContext() {
    return requireBranchAreaContext("hr_write");
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/notify/notify-message-card.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Carte notification messagerie (inbox Klambo) — même hiérarchie que l’email :
 * en-tête, intro, lignes d’infos, secret (mot de passe) / highlight (montant), note, CTA.
 * Stockée en `__NOTIFY__:{json}` dans le body (rendu web).
 * Mobile / WhatsApp : formatNotifyCardPlainText.
 */ __turbopack_context__.s([
    "NOTIFY_MESSAGE_PREFIX",
    ()=>NOTIFY_MESSAGE_PREFIX,
    "buildNotifyCard",
    ()=>buildNotifyCard,
    "formatNotifyCardPlainText",
    ()=>formatNotifyCardPlainText,
    "formatNotifyCardPreview",
    ()=>formatNotifyCardPreview,
    "isNotifyMessageBody",
    ()=>isNotifyMessageBody,
    "notifyCardToWhatsAppParts",
    ()=>notifyCardToWhatsAppParts,
    "parseNotifyCard",
    ()=>parseNotifyCard,
    "prepareNotifyDelivery",
    ()=>prepareNotifyDelivery,
    "serializeNotifyCard",
    ()=>serializeNotifyCard,
    "toPlainClientMessageBody",
    ()=>toPlainClientMessageBody
]);
const NOTIFY_MESSAGE_PREFIX = "__NOTIFY__:";
function isNotifyMessageBody(body) {
    return body.trimStart().startsWith(NOTIFY_MESSAGE_PREFIX);
}
function normalizeKind(kind) {
    if (kind === "secret" || kind === "highlight" || kind === "link" || kind === "email" || kind === "phone") {
        return kind;
    }
    return undefined;
}
function buildNotifyCard(input) {
    const brand = input.brand?.trim() || undefined;
    const brandNorm = brand?.toLowerCase();
    const rows = (input.rows ?? []).filter((r)=>Boolean(r?.label?.trim() && r?.value?.trim())).filter((r)=>{
        if (!input.omitBrandRow || !brandNorm) return true;
        return r.value.trim().toLowerCase() !== brandNorm;
    }).slice(0, 12).map((r)=>({
            label: r.label.trim().slice(0, 80),
            value: r.value.trim().slice(0, 400),
            ...r.kind && r.kind !== "text" ? {
                kind: r.kind
            } : {}
        }));
    return {
        v: 1,
        tone: input.tone ?? "navy",
        title: input.title.trim().slice(0, 120),
        ...input.intro?.trim() ? {
            intro: input.intro.trim().slice(0, 500)
        } : {},
        ...rows.length ? {
            rows
        } : {},
        ...input.note?.trim() ? {
            note: input.note.trim().slice(0, 400)
        } : {},
        ...input.cta?.href?.trim() && input.cta.label?.trim() ? {
            cta: {
                label: input.cta.label.trim().slice(0, 80),
                href: input.cta.href.trim().slice(0, 500)
            }
        } : {},
        ...brand ? {
            brand: brand.slice(0, 80)
        } : {}
    };
}
function serializeNotifyCard(card) {
    return `${NOTIFY_MESSAGE_PREFIX}${JSON.stringify(buildNotifyCard(card))}`;
}
function parseNotifyCard(body) {
    const raw = body.trimStart();
    if (!raw.startsWith(NOTIFY_MESSAGE_PREFIX)) return null;
    try {
        const data = JSON.parse(raw.slice(NOTIFY_MESSAGE_PREFIX.length));
        if (!data || typeof data !== "object" || !data.title?.trim()) return null;
        return buildNotifyCard({
            tone: data.tone,
            brand: data.brand,
            title: String(data.title),
            intro: data.intro ? String(data.intro) : undefined,
            rows: Array.isArray(data.rows) ? data.rows.map((r)=>({
                    label: String(r?.label ?? ""),
                    value: String(r?.value ?? ""),
                    kind: normalizeKind(r?.kind)
                })) : [],
            note: data.note ? String(data.note) : undefined,
            cta: data.cta?.href && data.cta.label ? {
                label: String(data.cta.label),
                href: String(data.cta.href)
            } : undefined
        });
    } catch  {
        return null;
    }
}
function formatNotifyCardPreview(body, max = 80) {
    const card = parseNotifyCard(body);
    if (!card) return body;
    const highlight = card.rows?.find((r)=>r.kind === "secret" || r.kind === "highlight");
    const text = highlight ? `${card.title} · ${highlight.label}` : card.title;
    if (text.length <= max) return text;
    return `${text.slice(0, max - 1)}…`;
}
function formatNotifyCardPlainText(bodyOrCard) {
    const card = typeof bodyOrCard === "string" ? parseNotifyCard(bodyOrCard) : bodyOrCard;
    if (!card) {
        return typeof bodyOrCard === "string" ? bodyOrCard : "";
    }
    const lines = [];
    if (card.brand) lines.push(card.brand);
    lines.push(card.title);
    if (card.intro?.trim()) {
        lines.push("");
        lines.push(card.intro.trim());
    }
    if (card.rows?.length) {
        lines.push("");
        for (const row of card.rows){
            lines.push(`${row.label} : ${row.value}`);
        }
    }
    if (card.note?.trim()) {
        lines.push("");
        lines.push(card.note.trim());
    }
    if (card.cta?.href?.trim()) {
        lines.push("");
        lines.push(`${card.cta.label} : ${card.cta.href.trim()}`);
    }
    return lines.join("\n").trim().slice(0, 4000);
}
function toPlainClientMessageBody(body) {
    if (!isNotifyMessageBody(body)) return body;
    return formatNotifyCardPlainText(body);
}
function notifyCardToWhatsAppParts(card) {
    return formatNotifyCardPlainText(card).split("\n").map((line)=>line.trim()).filter(Boolean);
}
function prepareNotifyDelivery(input) {
    const card = buildNotifyCard({
        ...input,
        omitBrandRow: input.omitBrandRow ?? true
    });
    const parts = notifyCardToWhatsAppParts(card);
    const signature = input.signature === null ? null : input.signature?.trim() || (card.brand ? `— ${card.brand}` : null);
    if (signature && !parts.includes(signature)) {
        parts.push(signature);
    }
    return {
        card,
        richBody: serializeNotifyCard(card),
        parts
    };
}
}),
"[project]/lib/messaging/messaging-types.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ENCRYPTED_MESSAGE_PREVIEW",
    ()=>ENCRYPTED_MESSAGE_PREVIEW,
    "MESSAGE_DELETED_LABEL",
    ()=>MESSAGE_DELETED_LABEL,
    "MESSAGING_CONVERSATIONS_PAGE_SIZE",
    ()=>MESSAGING_CONVERSATIONS_PAGE_SIZE,
    "MESSAGING_MAX_BODY_LENGTH",
    ()=>MESSAGING_MAX_BODY_LENGTH,
    "MESSAGING_MAX_CIPHER_LENGTH",
    ()=>MESSAGING_MAX_CIPHER_LENGTH,
    "MESSAGING_MAX_GROUP_ADMINS",
    ()=>MESSAGING_MAX_GROUP_ADMINS,
    "MESSAGING_MAX_RECIPIENTS",
    ()=>MESSAGING_MAX_RECIPIENTS,
    "MESSAGING_MAX_SUBJECT_LENGTH",
    ()=>MESSAGING_MAX_SUBJECT_LENGTH,
    "MESSAGING_MESSAGES_PAGE_SIZE",
    ()=>MESSAGING_MESSAGES_PAGE_SIZE,
    "MESSAGING_PURGE_CONFIRMATION",
    ()=>MESSAGING_PURGE_CONFIRMATION,
    "MESSAGING_RATE_LIMIT_PER_MINUTE",
    ()=>MESSAGING_RATE_LIMIT_PER_MINUTE,
    "MESSAGING_SEARCH_PAGE_SIZE",
    ()=>MESSAGING_SEARCH_PAGE_SIZE,
    "formatCallTracePreview",
    ()=>formatCallTracePreview,
    "formatMessagingPersonName",
    ()=>formatMessagingPersonName,
    "isEncryptedMessageBody",
    ()=>isEncryptedMessageBody,
    "isStructuredMessageBody",
    ()=>isStructuredMessageBody,
    "messagingAccountPhone",
    ()=>messagingAccountPhone,
    "messagingFamilyName",
    ()=>messagingFamilyName,
    "parseConversationSince",
    ()=>parseConversationSince,
    "previewDeletedOrBody",
    ()=>previewDeletedOrBody,
    "previewMessageBody",
    ()=>previewMessageBody,
    "sanitizeMessageBody",
    ()=>sanitizeMessageBody
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$notify$2d$message$2d$card$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notify/notify-message-card.ts [app-rsc] (ecmascript)");
;
const MESSAGING_MAX_BODY_LENGTH = 4000;
const MESSAGING_MAX_CIPHER_LENGTH = 22000;
const ENCRYPTED_MESSAGE_PREVIEW = "Message";
const MESSAGING_MAX_SUBJECT_LENGTH = 120;
const MESSAGING_MAX_RECIPIENTS = 50;
const MESSAGING_MAX_GROUP_ADMINS = 5;
const MESSAGING_RATE_LIMIT_PER_MINUTE = 20;
const MESSAGING_SEARCH_PAGE_SIZE = 20;
const MESSAGING_CONVERSATIONS_PAGE_SIZE = 30;
const MESSAGING_MESSAGES_PAGE_SIZE = 40;
const MESSAGING_PURGE_CONFIRMATION = "NETTOYER";
const SATISFACTION_PREFIX = "__SATISFACTION__:";
const MESSAGE_DELETED_LABEL = "Ce message a été retiré";
function stripToken(value, token, edge) {
    const piece = token.trim();
    let rest = value.trim();
    if (!piece || !rest) return rest;
    const folded = (input)=>input.toLocaleLowerCase("fr");
    if (edge === "start") {
        const prefix = `${folded(piece)} `;
        while(folded(rest).startsWith(prefix)){
            rest = rest.slice(piece.length).trim();
        }
        if (folded(rest) === folded(piece)) return "";
        return rest;
    }
    const suffix = ` ${folded(piece)}`;
    if (folded(rest).endsWith(suffix)) {
        const cut = rest.slice(0, rest.length - piece.length).trim();
        if (cut) return cut;
    }
    return rest;
}
function formatMessagingPersonName(user) {
    if (!user) return "Utilisateur";
    const prenom = user.prenom?.trim() ?? "";
    let nom = stripToken(user.name?.trim() ?? "", prenom, "start");
    nom = stripToken(nom, user.postnom?.trim() ?? "", "end");
    nom = stripToken(nom, prenom, "start");
    if (prenom && nom) return `${prenom} ${nom}`;
    return prenom || nom || "Utilisateur";
}
function messagingAccountPhone(telephone) {
    const value = telephone?.trim() ?? "";
    return value.length > 0 ? value : null;
}
function parseConversationSince(since) {
    const raw = since?.trim() ?? "";
    if (!raw) return null;
    const date = new Date(raw);
    if (Number.isNaN(date.getTime())) return null;
    return date;
}
function messagingFamilyName(user) {
    if (!user) return "";
    const prenom = user.prenom?.trim() ?? "";
    let nom = stripToken(user.name?.trim() ?? "", prenom, "start");
    nom = stripToken(nom, user.postnom?.trim() ?? "", "end");
    return stripToken(nom, prenom, "start");
}
const STRUCTURED_BODY_PREFIX = /^(?:__CALL__:|__NOTIFY__:|__SATISFACTION__:)/i;
/** Enveloppe `k1.` + base64url (padding `=` optionnel). */ const ENCRYPTED_BODY = /^k1\.[A-Za-z0-9_-]{120,}={0,2}$/;
function isStructuredMessageBody(raw) {
    return STRUCTURED_BODY_PREFIX.test(raw.trimStart());
}
function isEncryptedMessageBody(raw) {
    const value = raw.trim();
    return value.length <= MESSAGING_MAX_CIPHER_LENGTH && ENCRYPTED_BODY.test(value);
}
function sanitizeMessageBody(raw, options) {
    const trimmed = raw.trim();
    if (isEncryptedMessageBody(trimmed)) return trimmed;
    if (options?.allowStructured && isStructuredMessageBody(trimmed)) {
        return trimmed.slice(0, MESSAGING_MAX_BODY_LENGTH);
    }
    // Injection client : neutraliser le préfixe réservé puis traiter comme texte.
    const withoutReserved = isStructuredMessageBody(trimmed) ? trimmed.replace(STRUCTURED_BODY_PREFIX, "").trim() : trimmed;
    return withoutReserved.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim().slice(0, MESSAGING_MAX_BODY_LENGTH);
}
function previewMessageBody(body, max = 80) {
    if (isEncryptedMessageBody(body)) return ENCRYPTED_MESSAGE_PREVIEW;
    if (body.trimStart().startsWith("__NOTIFY__:")) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$notify$2d$message$2d$card$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatNotifyCardPreview"])(body, max);
    }
    if (body.trimStart().startsWith(SATISFACTION_PREFIX)) {
        const preview = formatSatisfactionPreview(body);
        return preview.length <= max ? preview : `${preview.slice(0, max - 1)}…`;
    }
    const text = formatCallTracePreview(body).trim();
    if (text.length <= max) return text;
    return `${text.slice(0, max - 1)}…`;
}
function previewDeletedOrBody(body, deletedAt, max = 80) {
    if (deletedAt) return MESSAGE_DELETED_LABEL;
    if (isEncryptedMessageBody(body)) return ENCRYPTED_MESSAGE_PREVIEW;
    return previewMessageBody(body, max);
}
function formatCallTracePreview(body) {
    if (!body.startsWith("__CALL__:")) return body;
    try {
        const data = JSON.parse(body.slice("__CALL__:".length));
        const video = data.kind === "VIDEO";
        const label = video ? "Appel vidéo" : "Appel audio";
        if (data.status === "REJECTED") return `${label} · refusé`;
        if (data.status === "MISSED" || data.endReason === "missed") {
            return `${label} · manqué`;
        }
        if (data.endReason === "cancelled") return `${label} · annulé`;
        const ms = Number(data.durationMs ?? 0);
        if (ms > 0) {
            const totalSec = Math.round(ms / 1000);
            const m = Math.floor(totalSec / 60);
            const s = totalSec % 60;
            return `${label} · ${m}:${String(s).padStart(2, "0")}`;
        }
        return label;
    } catch  {
        return "Appel";
    }
}
function formatSatisfactionPreview(body) {
    try {
        const payload = JSON.parse(body.trimStart().slice(SATISFACTION_PREFIX.length));
        const total = Array.isArray(payload.items) ? payload.items.length : 0;
        const pending = Array.isArray(payload.items) ? payload.items.filter((item)=>item?.status !== "done").length : 0;
        if (pending > 0) {
            return `Avis du mois à compléter · ${pending}/${total || pending}`;
        }
        if (total > 0) {
            return `Avis du mois validé · ${total} établissement(s)`;
        }
        return payload.label ? `Avis parent · ${payload.label}` : "Avis parent mensuel";
    } catch  {
        return "Avis parent mensuel";
    }
}
}),
"[project]/lib/notify/school-notify-bot.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Identité du compte anonyme « Notifications » (paiement, absence, MDP…).
 * Domaine réservé — jamais un utilisateur humain.
 */ __turbopack_context__.s([
    "SCHOOL_NOTIFY_BOT_EMAIL_DOMAIN",
    ()=>SCHOOL_NOTIFY_BOT_EMAIL_DOMAIN,
    "SCHOOL_NOTIFY_BOT_EMAIL_PREFIX",
    ()=>SCHOOL_NOTIFY_BOT_EMAIL_PREFIX,
    "isSchoolNotifyBotEmail",
    ()=>isSchoolNotifyBotEmail,
    "schoolNotifyBotEmail",
    ()=>schoolNotifyBotEmail
]);
const SCHOOL_NOTIFY_BOT_EMAIL_PREFIX = "school-notify+";
const SCHOOL_NOTIFY_BOT_EMAIL_DOMAIN = "system.klambo.local";
function emailLocalToken(id, max = 40) {
    return id.replace(/[^a-zA-Z0-9]/g, "").slice(0, max);
}
function schoolNotifyBotEmail(organizationId, branchId) {
    const orgLocal = emailLocalToken(organizationId, 40);
    const branchLocal = branchId?.trim() ? emailLocalToken(branchId.trim(), 40) : "";
    const local = branchLocal ? `${orgLocal}.${branchLocal}` : orgLocal;
    return `${SCHOOL_NOTIFY_BOT_EMAIL_PREFIX}${local}@${SCHOOL_NOTIFY_BOT_EMAIL_DOMAIN}`;
}
function isSchoolNotifyBotEmail(email) {
    if (!email?.trim()) return false;
    const normalized = email.trim().toLowerCase();
    return normalized.startsWith(SCHOOL_NOTIFY_BOT_EMAIL_PREFIX) && normalized.endsWith(`@${SCHOOL_NOTIFY_BOT_EMAIL_DOMAIN}`);
}
}),
"[project]/lib/online-live/errors.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Erreur métier du live, renvoyée telle quelle au client avec son statut HTTP. */ __turbopack_context__.s([
    "OnlineLiveError",
    ()=>OnlineLiveError
]);
class OnlineLiveError extends Error {
    status;
    constructor(message, status = 400){
        super(message);
        this.name = "OnlineLiveError";
        this.status = status;
    }
}
}),
"[project]/lib/online-live/guest-policy.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Règles des invités d'un live (pures, sans base ni serveur) :
 * - COURS : la classe suit ; on peut inviter d'autres enseignants ;
 * - RÉUNION : enseignants, personnel et élèves, avec ou sans classe.
 * Un invité suit, écrit et peut recevoir la parole ; il ne gère jamais le live
 * et ne figure pas dans le registre de présence des élèves.
 */ __turbopack_context__.s([
    "ONLINE_LIVE_MAX_GUESTS",
    ()=>ONLINE_LIVE_MAX_GUESTS,
    "audienceError",
    ()=>audienceError,
    "guestRolesForKind",
    ()=>guestRolesForKind,
    "guestsError",
    ()=>guestsError,
    "resolveLiveSeat",
    ()=>resolveLiveSeat,
    "shouldEmailGuest",
    ()=>shouldEmailGuest,
    "uniqueGuests",
    ()=>uniqueGuests
]);
const ONLINE_LIVE_MAX_GUESTS = 200;
const GUEST_ROLES_BY_KIND = {
    COURSE: [
        "TEACHER"
    ],
    MEETING: [
        "TEACHER",
        "STAFF",
        "STUDENT"
    ]
};
function guestRolesForKind(kind) {
    return GUEST_ROLES_BY_KIND[kind];
}
function uniqueGuests(guests) {
    const byUser = new Map();
    for (const guest of guests){
        if (guest.userId && !byUser.has(guest.userId)) byUser.set(guest.userId, guest);
    }
    return [
        ...byUser.values()
    ];
}
function audienceError(input) {
    if (input.kind === "COURSE" && input.classCount === 0) {
        return "Choisissez au moins une classe.";
    }
    if (input.classCount === 0 && input.guests.length === 0) {
        return "Choisissez au moins une classe ou une personne à inviter.";
    }
    return guestsError(input.kind, input.guests);
}
function guestsError(kind, guests) {
    if (guests.length > ONLINE_LIVE_MAX_GUESTS) {
        return `${ONLINE_LIVE_MAX_GUESTS} invités au maximum.`;
    }
    const allowed = guestRolesForKind(kind);
    if (guests.some((g)=>!allowed.includes(g.role))) {
        return "Un cours n'accepte que des enseignants invités : créez une réunion pour le personnel ou des élèves.";
    }
    return null;
}
function resolveLiveSeat(input) {
    if (input.studentClassId != null && input.liveClassIds.includes(input.studentClassId)) {
        return "student";
    }
    return input.guestUserIds.includes(input.userId) ? "guest" : null;
}
function shouldEmailGuest(input) {
    return input.phase === "scheduled" || !input.alreadyNotified || !input.hasPhone;
}
}),
"[project]/lib/messaging/messaging-policy.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Politique messagerie (web + mobile Klambo)
 *
 * - Membres actifs hors élèves : read + send (parents inclus — app mobile).
 * - Élèves exclus de l'inbox.
 * - Groupes : staff / direction / owner (pas parent ni élève).
 * - Nettoyage global : propriétaire uniquement.
 * - Compte désactivé / archivé : pas d'accès.
 * - Limite : 50 destinataires. Corps : 4 000 caractères.
 */ __turbopack_context__.s([
    "MESSAGING_EXCLUDED_ROLES",
    ()=>MESSAGING_EXCLUDED_ROLES,
    "MESSAGING_GROUP_ROLES",
    ()=>MESSAGING_GROUP_ROLES,
    "MESSAGING_PARENT_ROLES",
    ()=>MESSAGING_PARENT_ROLES,
    "MESSAGING_STAFF_ROLES",
    ()=>MESSAGING_STAFF_ROLES,
    "canCreateGroup",
    ()=>canCreateGroup,
    "canPurgeOrganizationMessaging",
    ()=>canPurgeOrganizationMessaging,
    "canSendMessages",
    ()=>canSendMessages,
    "canUseMessaging",
    ()=>canUseMessaging,
    "isEligibleMessagingRecipient",
    ()=>isEligibleMessagingRecipient,
    "isMessagingEligibleRole",
    ()=>isMessagingEligibleRole,
    "messagingDeniedMessage",
    ()=>messagingDeniedMessage,
    "splitOrgRoles",
    ()=>splitOrgRoles
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-rsc] (ecmascript)");
;
const MESSAGING_EXCLUDED_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT
]);
const MESSAGING_PARENT_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].PARENT
]);
const MESSAGING_GROUP_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPPORT,
    "admin",
    "member",
    "director",
    "accountant",
    "teacher_titulaire"
]);
const MESSAGING_STAFF_ROLES = new Set([
    ...MESSAGING_GROUP_ROLES,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].PARENT
]);
function splitOrgRoles(value) {
    return (value ?? "").split(",").map((role)=>role.trim().toLowerCase()).filter(Boolean);
}
function isMessagingEligibleRole(memberRole, extraRoles = []) {
    const roles = [
        ...splitOrgRoles(memberRole),
        ...extraRoles.map((role)=>role.trim().toLowerCase()).filter(Boolean)
    ];
    // Rôle vide = pas d'accès (avant : true, donc membre sans rôle = inbox ouverte).
    if (roles.length === 0) return false;
    if (roles.every((role)=>MESSAGING_EXCLUDED_ROLES.has(role))) return false;
    return true;
}
function canUseMessaging(params) {
    if (params.organizationMessagingEnabled === false) return false;
    if (params.userBanned) return false;
    if (params.memberArchived) return false;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(params.appRole)) return true;
    return isMessagingEligibleRole(params.memberRole);
}
function canSendMessages(params) {
    return canUseMessaging(params);
}
function canCreateGroup(params) {
    if (!canSendMessages(params)) return false;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(params.appRole)) return true;
    const roles = splitOrgRoles(params.memberRole);
    if (roles.length === 0) return false;
    return roles.some((role)=>MESSAGING_GROUP_ROLES.has(role));
}
function canPurgeOrganizationMessaging(params) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(params.appRole)) return true;
    return splitOrgRoles(params.memberRole).includes(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER);
}
function isEligibleMessagingRecipient(params) {
    if (params.memberArchived) return false;
    if (params.userBanned) return false;
    if (params.statusUser === false) return false;
    return isMessagingEligibleRole(params.memberRole, params.extraRoles);
}
function messagingDeniedMessage(action) {
    if (action === "disabled") {
        return "La messagerie est désactivée pour cette organisation.";
    }
    if (action === "manage") {
        return "Le nettoyage de la messagerie est réservé au propriétaire de l'organisation.";
    }
    if (action === "group") {
        return "Vous ne pouvez pas créer de conversation de groupe.";
    }
    if (action === "send") {
        return "Vous ne pouvez pas envoyer de message.";
    }
    return "Accès à la messagerie refusé.";
}
}),
"[project]/lib/online-live/guests.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "hasOnlineLiveInvitation",
    ()=>hasOnlineLiveInvitation,
    "resolveGuestsToInvite",
    ()=>resolveGuestsToInvite,
    "searchOnlineLiveInvitees",
    ()=>searchOnlineLiveInvitees
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$deliverable$2d$mailbox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/deliverable-mailbox.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging/messaging-types.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$school$2d$notify$2d$bot$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notify/school-notify-bot.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/online-live/errors.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guest$2d$policy$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/online-live/guest-policy.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/org-role-labels.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging/messaging-policy.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
;
;
/** Élèves : recherche obligatoire au-delà ; équipe : liste complète en pratique. */ const PAGE_SIZE = {
    TEACHER: 200,
    STAFF: 200,
    STUDENT: 60
};
async function hasOnlineLiveInvitation(params) {
    const row = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].onlineLiveGuest.findFirst({
        where: {
            userId: params.userId,
            live: {
                branchId: params.branchId,
                status: params.upcomingOnly ? {
                    in: [
                        "SCHEDULED",
                        "LIVE"
                    ]
                } : {
                    not: "CANCELLED"
                }
            }
        },
        select: {
            id: true
        }
    });
    return Boolean(row);
}
function enrollmentFilter(scope) {
    return {
        branchId: scope.branchId,
        ...scope.schoolYearId ? {
            schoolYearId: scope.schoolYearId
        } : {},
        ...scope.studentClassIds ? {
            classeId: {
                in: scope.studentClassIds
            }
        } : {},
        OR: [
            {
                statusEnrollment: true
            },
            {
                statusEnrollment: null
            }
        ]
    };
}
function profileFilter(role, scope) {
    if (role === "TEACHER") return {
        teacher: {
            some: {
                isActive: true
            }
        }
    };
    if (role === "STUDENT") {
        return {
            student: {
                some: {
                    classEnrollment: {
                        some: enrollmentFilter(scope)
                    }
                }
            }
        };
    }
    // Personnel, et direction / caisse enregistrées sans fiche du personnel.
    return {
        OR: [
            {
                personel: {
                    some: {
                        isActive: true
                    }
                }
            },
            {
                role: {
                    in: [
                        "ADMIN",
                        "DIRECTOR",
                        "CAISSIER"
                    ]
                },
                personel: {
                    none: {}
                }
            }
        ]
    };
}
async function findInvitees(scope, role, filter) {
    const words = (filter.query ?? "").trim().split(/\s+/).filter(Boolean).slice(0, 5);
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.findMany({
        where: {
            branchId: scope.branchId,
            isActive: true,
            AND: [
                profileFilter(role, scope),
                {
                    member: {
                        isArchived: false,
                        ...filter.userIds ? {
                            userId: {
                                in: filter.userIds
                            }
                        } : {},
                        user: {
                            AND: [
                                {
                                    OR: [
                                        {
                                            banned: false
                                        },
                                        {
                                            banned: null
                                        }
                                    ]
                                },
                                {
                                    OR: [
                                        {
                                            statusUser: true
                                        },
                                        {
                                            statusUser: null
                                        }
                                    ]
                                },
                                ...words.map((word)=>({
                                        OR: [
                                            "name",
                                            "prenom",
                                            "postnom"
                                        ].map((field)=>({
                                                [field]: {
                                                    contains: word,
                                                    mode: "insensitive"
                                                }
                                            }))
                                    }))
                            ]
                        }
                    }
                }
            ]
        },
        orderBy: [
            {
                member: {
                    user: {
                        name: "asc"
                    }
                }
            },
            {
                id: "asc"
            }
        ],
        ...filter.take ? {
            take: filter.take
        } : {},
        select: {
            member: {
                select: {
                    role: true,
                    user: {
                        select: {
                            id: true,
                            name: true,
                            prenom: true,
                            postnom: true,
                            image: true,
                            telephone: true,
                            email: true
                        }
                    }
                }
            },
            student: {
                select: {
                    classEnrollment: {
                        where: enrollmentFilter(scope),
                        take: 1,
                        select: {
                            classe: {
                                select: {
                                    nameClasse: true
                                }
                            }
                        }
                    }
                }
            }
        }
    });
    return rows.filter((row)=>!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$school$2d$notify$2d$bot$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isSchoolNotifyBotEmail"])(row.member.user.email)).map((row)=>{
        const { user } = row.member;
        const roles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["splitOrgRoles"])(row.member.role);
        return {
            userId: user.id,
            role,
            name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(user),
            image: user.image,
            detail: role === "STUDENT" ? row.student[0]?.classEnrollment[0]?.classe?.nameClasse ?? null : role === "STAFF" && roles.length > 0 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["orgRoleLabel"])(roles[0]) : null,
            // Coordonnées jamais renvoyées au navigateur : seulement leur existence.
            hasPhone: Boolean(user.telephone?.trim()),
            hasEmail: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$deliverable$2d$mailbox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isDeliverableMailbox"])(user.email)
        };
    });
}
async function searchOnlineLiveInvitees(scope, role, query) {
    const size = PAGE_SIZE[role];
    const rows = await findInvitees(scope, role, {
        query,
        take: size + 1
    });
    return {
        items: rows.slice(0, size),
        hasMore: rows.length > size
    };
}
async function resolveGuestsToInvite(scope, kind, requested) {
    const guests = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guest$2d$policy$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["uniqueGuests"])(requested);
    const problem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guest$2d$policy$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["guestsError"])(kind, guests);
    if (problem) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["OnlineLiveError"](problem);
    const roles = [
        ...new Set(guests.map((g)=>g.role))
    ];
    const found = await Promise.all(roles.map(async (role)=>{
        const userIds = guests.filter((g)=>g.role === role).map((g)=>g.userId);
        const rows = await findInvitees(scope, role, {
            userIds
        });
        return rows.map((row)=>row.userId);
    }));
    const valid = new Set(found.flat());
    if (guests.some((g)=>!valid.has(g.userId))) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Une des personnes choisies ne peut pas être invitée (compte inactif ou hors de votre périmètre).");
    }
    return guests;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/layout.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>CoursEnLigneLayout
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/assert-branch-area-access.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/require-branch-context.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-capabilities.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guests$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/online-live/guests.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guests$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guests$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
async function CoursEnLigneLayout({ children }) {
    const { typebranch, branchId, userId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])({
        onMissing: "redirect"
    });
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isSchoolBranch"])(typebranch)) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    }
    // Même audience que les devoirs en ligne (admin, enseignant, élève), plus le
    // personnel invité : il ne voit que ses lives (cf. resolveOnlineLiveViewer).
    const invited = branchId ? await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guests$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasOnlineLiveInvitation"])({
        userId,
        branchId
    }) : false;
    if (!invited) await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["assertBranchAreaAccess"])("devoirs");
    return children;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=_f033d6f0._.js.map