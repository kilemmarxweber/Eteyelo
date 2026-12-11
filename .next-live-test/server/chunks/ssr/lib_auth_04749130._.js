module.exports = [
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
"[project]/lib/auth/sidebar-permission-flags.action.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

/* __next_internal_action_entry_do_not_use__ [{"4091ad02fdbc7fb0d8403890f3f515b5ce81050ce3":"getSidebarPermissionFlagsAction"},"",""] */ __turbopack_context__.s([
    "getSidebarPermissionFlagsAction",
    ()=>getSidebarPermissionFlagsAction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/get-session-cached.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/org-role-permissions.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/resolve-branch-area-permission.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/branch-area-permissions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guests$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/online-live/guests.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$titulaire$2d$teaching$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/titulaire-teaching.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/temporary-privilege.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$grant$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/temporary-grant-actions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guests$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guests$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
function defaultSettingsReads(allAllowed) {
    const out = {};
    for (const key of Object.keys(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SETTINGS_HREF_BRANCH_AREA"])){
        out[key] = allAllowed;
    }
    return out;
}
async function ownerGatedHideHrefs(session, organizationId, branchId) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isCanonicalOrganizationOwnerSession"])(session)) return [];
    const hide = [
        ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["OWNER_GATED_SIDEBAR_HREFS"]
    ];
    const roleStatements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPermissionsFromDacEnabled"])() ? await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["loadOrganizationRoleStatements"])(organizationId) : null;
    const temporaryGrants = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["loadActiveTemporaryGrants"])(session.user?.id ?? "", organizationId, branchId);
    return hide.filter((href)=>{
        const area = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SIDEBAR_HREF_BRANCH_AREA"][href];
        if (!area) return true;
        const allowedByRole = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaFromPermissions"])(area, session, roleStatements);
        const allowedByGrant = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$grant$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["grantsCoverBranchArea"])(temporaryGrants, area);
        return !allowedByRole && !allowedByGrant;
    });
}
async function getSidebarPermissionFlagsAction(input) {
    const empty = {
        hideHrefs: Object.keys(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SIDEBAR_HREF_BRANCH_AREA"]),
        settingsReads: defaultSettingsReads(false),
        inscriptionRead: false,
        dacStrictMenu: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPermissionsFromDacEnabled"])()
    };
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCachedSession"])();
    if (!session?.user?.id) {
        return empty;
    }
    const organizationId = input?.organizationId ?? session.organization?.id ?? session.session?.activeOrganizationId ?? null;
    if (!organizationId) {
        return empty;
    }
    const branchId = input?.branchId ?? session.branch?.id ?? session.session?.activeBranchId ?? null;
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["expireOutdatedGrants"])();
    // Propriétaire org / plateforme : tous les menus.
    // Admin de branche : tous les menus sauf paie / transactions (sauf DAC ou octroi).
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isOrganizationOwnerSession"])(session)) {
        const gatedHide = await ownerGatedHideHrefs(session, organizationId, branchId);
        return {
            hideHrefs: await hideMessagingIfDisabled(organizationId, gatedHide),
            settingsReads: defaultSettingsReads(true),
            inscriptionRead: true,
            dacStrictMenu: false
        };
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPermissionsFromDacEnabled"])()) {
        const roleStatements = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["loadOrganizationRoleStatements"])(organizationId);
        const temporaryGrants = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["loadActiveTemporaryGrants"])(session.user.id, organizationId, branchId);
        const hideHrefs = [];
        for (const [href, area] of Object.entries(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SIDEBAR_HREF_BRANCH_AREA"])){
            const allowedByRole = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaFromPermissions"])(area, session, roleStatements);
            const allowedByGrant = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$grant$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["grantsCoverBranchArea"])(temporaryGrants, area);
            const allowedByTitulaire = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$titulaire$2d$teaching$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["areaRequiresClassTitulaire"])(area) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessTitulaireFichesArea"])(session);
            if (!allowedByRole && !allowedByGrant && !allowedByTitulaire) {
                hideHrefs.push(href);
            }
        }
        const settingsReads = {};
        for (const [segment, area] of Object.entries(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SETTINGS_HREF_BRANCH_AREA"])){
            const allowedByRole = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaFromPermissions"])(area, session, roleStatements);
            settingsReads[segment] = allowedByRole || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$grant$2d$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["grantsCoverBranchArea"])(temporaryGrants, area);
        }
        return {
            hideHrefs: await hideMessagingIfDisabled(organizationId, hideFamilySelfScopedHrefs(session, await showOnlineLiveIfInvited(session.user.id, branchId, hideHrefs))),
            settingsReads,
            inscriptionRead: !hideHrefs.includes("/admin/registration"),
            dacStrictMenu: true
        };
    }
    const settingsReads = defaultSettingsReads(false);
    settingsReads.roles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isOrganizationOwnerSession"])(session);
    settingsReads.typeFrais = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessBranchOrgSettings"])(session);
    settingsReads["exchange-rates"] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessBranchOrgSettings"])(session);
    settingsReads.whatsapp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessBranchOrgSettings"])(session);
    settingsReads.notifications = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessBranchOrgSettings"])(session);
    settingsReads.messagerie = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessBranchOrgSettings"])(session);
    settingsReads.attendance = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessBranchOrgSettings"])(session);
    settingsReads["inscription-publique"] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessSchoolOpsSettings"])(session);
    settingsReads.calendar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessSchoolOpsSettings"])(session);
    settingsReads.periodes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessSchoolOpsSettings"])(session);
    settingsReads["annee-scolaire"] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessSchoolStructureSettings"])(session);
    settingsReads["structure-merge"] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessSchoolStructureSettings"])(session);
    settingsReads["primary-domains"] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessSchoolStructureSettings"])(session);
    settingsReads["practical-domains"] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessSchoolStructureSettings"])(session);
    settingsReads.support = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessSupportSettings"])(session);
    return {
        hideHrefs: await hideMessagingIfDisabled(organizationId, hideFamilySelfScopedHrefs(session, (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessRegistrationArea"])(session) ? [] : [
            "/admin/registration"
        ])),
        settingsReads,
        inscriptionRead: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessRegistrationArea"])(session),
        dacStrictMenu: false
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
    "/admin/teacher/horaire-global"
];
function hideFamilySelfScopedHrefs(session, hideHrefs) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canManageOrganization"])(session)) return hideHrefs;
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasSessionRole"])(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].PARENT,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT,
        "PARENT",
        "STUDENT",
        "parent",
        "student"
    ])) {
        return hideHrefs;
    }
    const next = new Set(hideHrefs);
    for (const href of FAMILY_SELF_SCOPED_HIDDEN_HREFS)next.add(href);
    return [
        ...next
    ];
}
const ONLINE_LIVE_HREF = "/admin/cours-en-ligne";
/** Personnel invité à un live à venir ou en cours : l'entrée de menu apparaît. */ async function showOnlineLiveIfInvited(userId, branchId, hideHrefs) {
    if (!branchId || !hideHrefs.includes(ONLINE_LIVE_HREF)) return hideHrefs;
    const invited = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guests$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasOnlineLiveInvitation"])({
        userId,
        branchId,
        upcomingOnly: true
    });
    return invited ? hideHrefs.filter((href)=>href !== ONLINE_LIVE_HREF) : hideHrefs;
}
async function hideMessagingIfDisabled(organizationId, hideHrefs) {
    const org = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].organization.findUnique({
        where: {
            id: organizationId
        },
        select: {
            messagingEnabled: true
        }
    });
    if (org && !org.messagingEnabled && !hideHrefs.includes("/admin/messagerie")) {
        return [
            ...hideHrefs,
            "/admin/messagerie"
        ];
    }
    return hideHrefs;
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getSidebarPermissionFlagsAction
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getSidebarPermissionFlagsAction, "4091ad02fdbc7fb0d8403890f3f515b5ce81050ce3", null);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/auth/temporary-privilege-session.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isGrantedWorkspacePage",
    ()=>isGrantedWorkspacePage,
    "pageStillAllowedAfterGrantExpiry",
    ()=>pageStillAllowedAfterGrantExpiry,
    "parseBranchWorkspacePath",
    ()=>parseBranchWorkspacePath
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/branch-area-permissions.ts [app-rsc] (ecmascript)");
;
function longestSidebarHref(segments) {
    if (segments.length === 0) return "/admin";
    const candidate = `/admin/${segments.join("/")}`;
    const keys = Object.keys(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SIDEBAR_HREF_BRANCH_AREA"]).sort((a, b)=>b.length - a.length);
    for (const key of keys){
        if (candidate === key || candidate.startsWith(`${key}/`)) {
            return key;
        }
    }
    return `/admin/${segments[0]}`;
}
function parseBranchWorkspacePath(pathname) {
    const match = pathname.match(/^\/admin\/organizations\/([^/]+)\/branches\/([^/]+)(?:\/(.*))?$/);
    if (!match) return null;
    const organizationId = match[1];
    const branchId = match[2];
    if ([
        "new",
        "edit",
        "enter"
    ].includes(branchId)) return null;
    const segments = (match[3] ?? "").split("/").filter(Boolean);
    const first = segments[0] ?? "";
    const settingsSegment = first === "settings" ? segments[1] ?? null : null;
    return {
        organizationId,
        branchId,
        dashboardHref: `/admin/organizations/${organizationId}/branches/${branchId}`,
        logicalHref: settingsSegment ? `/admin/settings` : first ? longestSidebarHref(segments) : "/admin",
        settingsSegment,
        isDashboard: segments.length === 0
    };
}
function isGrantedWorkspacePage(parsed) {
    if (parsed.isDashboard) return false;
    if (parsed.settingsSegment) {
        return Object.prototype.hasOwnProperty.call(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SETTINGS_HREF_BRANCH_AREA"], parsed.settingsSegment);
    }
    return Object.prototype.hasOwnProperty.call(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SIDEBAR_HREF_BRANCH_AREA"], parsed.logicalHref);
}
function pageStillAllowedAfterGrantExpiry(parsed, flags) {
    if (parsed.isDashboard) return true;
    if (parsed.settingsSegment) {
        if (Object.prototype.hasOwnProperty.call(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SETTINGS_HREF_BRANCH_AREA"], parsed.settingsSegment)) {
            return Boolean(flags.settingsReads[parsed.settingsSegment]);
        }
        return true;
    }
    if (Object.prototype.hasOwnProperty.call(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SIDEBAR_HREF_BRANCH_AREA"], parsed.logicalHref)) {
        return !flags.hideHrefs.includes(parsed.logicalHref);
    }
    return true;
}
}),
"[project]/lib/auth/temporary-grants.action.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

/* __next_internal_action_entry_do_not_use__ [{"40ad7a8f4a46963db695f7c3be6b6d44613e1c2146":"shouldLeavePageAfterGrantExpiryAction","607bc9df5b174997fe9c3cd3e9b79868ea47f679ca":"getMyActiveTemporaryGrantsAction"},"",""] */ __turbopack_context__.s([
    "getMyActiveTemporaryGrantsAction",
    ()=>getMyActiveTemporaryGrantsAction,
    "shouldLeavePageAfterGrantExpiryAction",
    ()=>shouldLeavePageAfterGrantExpiryAction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/require-organization-permission.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$sidebar$2d$permission$2d$flags$2e$action$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/sidebar-permission-flags.action.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/temporary-privilege-session.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/temporary-privilege.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$sidebar$2d$permission$2d$flags$2e$action$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$sidebar$2d$permission$2d$flags$2e$action$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
async function getMyActiveTemporaryGrantsAction(organizationId, branchId) {
    const context = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getOrganizationAuthContext"])();
    if (!context) {
        return {
            ok: false,
            grants: []
        };
    }
    try {
        const grants = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getUserActiveTemporaryGrants"])(context.userId, organizationId, branchId ?? context.session?.branch?.id ?? context.session?.session?.activeBranchId ?? null);
        return {
            ok: true,
            grants
        };
    } catch (error) {
        console.error("Erreur chargement mes privilèges temporaires:", error);
        return {
            ok: false,
            grants: []
        };
    }
}
async function shouldLeavePageAfterGrantExpiryAction(pathname) {
    const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parseBranchWorkspacePath"])(pathname);
    if (!parsed) {
        return {
            leave: false,
            dashboardHref: null
        };
    }
    if (parsed.isDashboard) {
        return {
            leave: false,
            dashboardHref: parsed.dashboardHref
        };
    }
    try {
        const flags = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$sidebar$2d$permission$2d$flags$2e$action$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSidebarPermissionFlagsAction"])({
            organizationId: parsed.organizationId,
            branchId: parsed.branchId
        });
        return {
            leave: !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pageStillAllowedAfterGrantExpiry"])(parsed, flags),
            dashboardHref: parsed.dashboardHref
        };
    } catch  {
        return {
            leave: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isGrantedWorkspacePage"])(parsed),
            dashboardHref: parsed.dashboardHref
        };
    }
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getMyActiveTemporaryGrantsAction,
    shouldLeavePageAfterGrantExpiryAction
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getMyActiveTemporaryGrantsAction, "607bc9df5b174997fe9c3cd3e9b79868ea47f679ca", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(shouldLeavePageAfterGrantExpiryAction, "40ad7a8f4a46963db695f7c3be6b6d44613e1c2146", null);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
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
"[project]/lib/auth/cursus-scope.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "assertStudentIdInScope",
    ()=>assertStudentIdInScope,
    "enforceNotesAreaAccess",
    ()=>enforceNotesAreaAccess,
    "enforceResultsAreaAccess",
    ()=>enforceResultsAreaAccess,
    "enforceScheduleAreaAccess",
    ()=>enforceScheduleAreaAccess,
    "isCursusSelfScopedRole",
    ()=>isCursusSelfScopedRole,
    "listAccessibleCursusStudents",
    ()=>listAccessibleCursusStudents,
    "resolveCursusViewerRole",
    ()=>resolveCursusViewerRole,
    "resolveGrantedCursusViewerRole",
    ()=>resolveGrantedCursusViewerRole,
    "resolveScopedCursusStudent",
    ()=>resolveScopedCursusStudent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
function formatPersonName(user) {
    if (!user) return "—";
    return [
        user.name,
        user.postnom,
        user.prenom
    ].filter(Boolean).join(" ").trim() || "—";
}
function resolveCursusViewerRole(session) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canManageOrganization"])(session)) return "admin";
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasSessionRole"])(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        "TEACHER",
        "teacher"
    ])) {
        return "teacher";
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasSessionRole"])(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT,
        "STUDENT",
        "student"
    ])) {
        return "student";
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasSessionRole"])(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].PARENT,
        "PARENT",
        "parent"
    ])) {
        return "parent";
    }
    return null;
}
function resolveGrantedCursusViewerRole(session) {
    return resolveCursusViewerRole(session) ?? "admin";
}
function isCursusSelfScopedRole(role) {
    return role === "student" || role === "parent";
}
async function listAccessibleCursusStudents(params) {
    const { role, userId, branchId } = params;
    if (role === "student") {
        const student = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].student.findFirst({
            where: {
                branchMember: {
                    branchId,
                    member: {
                        userId
                    }
                }
            },
            select: {
                id: true,
                branchMember: {
                    select: {
                        member: {
                            select: {
                                user: {
                                    select: {
                                        name: true,
                                        postnom: true,
                                        prenom: true
                                    }
                                }
                            }
                        }
                    }
                },
                classEnrollment: {
                    where: {
                        branchId
                    },
                    orderBy: [
                        {
                            schoolYear: {
                                isCurrentYear: "desc"
                            }
                        },
                        {
                            createdAt: "desc"
                        }
                    ],
                    take: 1,
                    select: {
                        schoolYearId: true,
                        classe: {
                            select: {
                                id: true,
                                nameClasse: true,
                                codeClasse: true
                            }
                        }
                    }
                }
            }
        });
        if (!student) return [];
        const enrollment = student.classEnrollment[0];
        return [
            {
                id: student.id,
                fullName: formatPersonName(student.branchMember?.member?.user),
                classId: enrollment?.classe?.id ?? null,
                className: enrollment?.classe?.nameClasse ?? null,
                classCode: enrollment?.classe?.codeClasse ?? null,
                schoolYearId: enrollment?.schoolYearId ?? null
            }
        ];
    }
    if (role === "parent") {
        const children = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].student.findMany({
            where: {
                branchMember: {
                    branchId
                },
                parent: {
                    branchMember: {
                        branchId,
                        member: {
                            userId
                        }
                    }
                }
            },
            select: {
                id: true,
                branchMember: {
                    select: {
                        member: {
                            select: {
                                user: {
                                    select: {
                                        name: true,
                                        postnom: true,
                                        prenom: true
                                    }
                                }
                            }
                        }
                    }
                },
                classEnrollment: {
                    where: {
                        branchId
                    },
                    orderBy: [
                        {
                            schoolYear: {
                                isCurrentYear: "desc"
                            }
                        },
                        {
                            createdAt: "desc"
                        }
                    ],
                    take: 1,
                    select: {
                        schoolYearId: true,
                        classe: {
                            select: {
                                id: true,
                                nameClasse: true,
                                codeClasse: true
                            }
                        }
                    }
                }
            },
            orderBy: {
                createdAt: "asc"
            }
        });
        return children.map((student)=>{
            const enrollment = student.classEnrollment[0];
            return {
                id: student.id,
                fullName: formatPersonName(student.branchMember?.member?.user),
                classId: enrollment?.classe?.id ?? null,
                className: enrollment?.classe?.nameClasse ?? null,
                classCode: enrollment?.classe?.codeClasse ?? null,
                schoolYearId: enrollment?.schoolYearId ?? null
            };
        });
    }
    return [];
}
async function resolveScopedCursusStudent(params) {
    const accessible = await listAccessibleCursusStudents(params);
    if (!accessible.length) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    }
    const requested = params.requestedStudentId?.trim() || null;
    if (params.role === "student") {
        const self = accessible[0];
        if (requested && requested !== self.id) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
        }
        return self;
    }
    if (params.role === "parent") {
        if (requested) {
            const match = accessible.find((s)=>s.id === requested);
            if (!match) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
            return match;
        }
        return accessible[0];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
}
function assertStudentIdInScope(studentId, allowedIds) {
    if (!studentId) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    }
    const allowed = new Set(allowedIds);
    if (!allowed.has(studentId)) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    }
}
function enforceNotesAreaAccess(session) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessNotesReadArea"])(session)) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    }
    const role = resolveCursusViewerRole(session);
    if (!role) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    return role;
}
function enforceScheduleAreaAccess(session) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessScheduleReadArea"])(session)) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    }
    const role = resolveCursusViewerRole(session);
    if (!role) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    return role;
}
function enforceResultsAreaAccess(session) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessResultsArea"])(session)) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    }
    const role = resolveCursusViewerRole(session);
    if (!role) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    return role;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/auth/fiche-area-access.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "canSeeFicheAreaFromSession",
    ()=>canSeeFicheAreaFromSession,
    "hasFicheAreaMatrixAccess",
    ()=>hasFicheAreaMatrixAccess,
    "hasFicheAreaTemporaryGrant",
    ()=>hasFicheAreaTemporaryGrant
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/resolve-branch-area-permission.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/temporary-privilege.ts [app-rsc] (ecmascript) <locals>");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
function hasFicheAreaMatrixAccess(session) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaFromPermissions"])("fiche_centrale", session) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaFromPermissions"])("fiches", session);
}
async function hasFicheAreaTemporaryGrant(params) {
    const [ficheCentrale, fiches] = await Promise.all([
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaViaTemporaryGrants"])(params.userId, params.organizationId, "fiche_centrale", params.branchId),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaViaTemporaryGrants"])(params.userId, params.organizationId, "fiches", params.branchId)
    ]);
    return ficheCentrale || fiches;
}
function canSeeFicheAreaFromSession(session) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessTitulaireFichesArea"])(session) || hasFicheAreaMatrixAccess(session);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/auth/data-scope.ts [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "assertAttendanceSchoolReportsPage",
    ()=>assertAttendanceSchoolReportsPage,
    "assertAttendanceSessionWriteAccess",
    ()=>assertAttendanceSessionWriteAccess,
    "assertClassRosterAccess",
    ()=>assertClassRosterAccess,
    "assertStudentAttendanceWriteAccess",
    ()=>assertStudentAttendanceWriteAccess,
    "assertStudentReadableInBranch",
    ()=>assertStudentReadableInBranch,
    "assertTeacherAttendanceWriteAccess",
    ()=>assertTeacherAttendanceWriteAccess,
    "assertTitulaireClassAccess",
    ()=>assertTitulaireClassAccess,
    "getPersonnelIdForUser",
    ()=>getPersonnelIdForUser,
    "getSelfScopedStudentIds",
    ()=>getSelfScopedStudentIds,
    "getTeacherAssignedClassIds",
    ()=>getTeacherAssignedClassIds,
    "getTeacherAssignedTeachingIds",
    ()=>getTeacherAssignedTeachingIds,
    "getTeacherAttendanceReadScope",
    ()=>getTeacherAttendanceReadScope,
    "getTeacherIdForUser",
    ()=>getTeacherIdForUser,
    "intersectTeacherClassIds",
    ()=>intersectTeacherClassIds,
    "listTitulaireClassIdsForUser",
    ()=>listTitulaireClassIdsForUser
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cursus$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/cursus-scope.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/attendance-teacher-session.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/assert-branch-area-access.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/require-branch-context.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$fiche$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/fiche-area-access.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$titulaire$2d$teaching$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/titulaire-teaching.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cursus$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$fiche$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cursus$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$fiche$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
;
function teachingBranchFilter(branchId) {
    return {
        OR: [
            {
                branchId
            },
            {
                branchId: null,
                classe: {
                    branchId
                }
            }
        ]
    };
}
async function getTeacherIdForUser(userId, branchId) {
    const teacher = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacher.findFirst({
        where: {
            isActive: true,
            branchMember: {
                branchId,
                isActive: true,
                member: {
                    userId
                }
            }
        },
        select: {
            id: true
        }
    });
    return teacher?.id ?? null;
}
async function getPersonnelIdForUser(userId, branchId) {
    const personnel = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].personnel.findFirst({
        where: {
            isActive: true,
            branchMember: {
                branchId,
                member: {
                    userId
                }
            }
        },
        select: {
            id: true
        }
    });
    return personnel?.id ?? null;
}
async function getTeacherAssignedTeachingIds(userId, branchId) {
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teaching.findMany({
        where: {
            OR: [
                {
                    statusTeaching: true
                },
                {
                    statusTeaching: null
                }
            ],
            AND: [
                teachingBranchFilter(branchId)
            ],
            teacher: {
                isActive: true,
                branchMember: {
                    branchId,
                    isActive: true,
                    member: {
                        userId
                    }
                }
            }
        },
        select: {
            id: true
        }
    });
    return rows.map((row)=>row.id);
}
async function getTeacherAssignedClassIds(userId, branchId) {
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teaching.findMany({
        where: {
            OR: [
                {
                    statusTeaching: true
                },
                {
                    statusTeaching: null
                }
            ],
            AND: [
                teachingBranchFilter(branchId)
            ],
            teacher: {
                isActive: true,
                branchMember: {
                    branchId,
                    isActive: true,
                    member: {
                        userId
                    }
                }
            }
        },
        select: {
            classeId: true
        },
        distinct: [
            "classeId"
        ]
    });
    return rows.map((row)=>row.classeId);
}
async function getTeacherAttendanceReadScope(params) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canViewAttendanceSchoolReports"])(params.session)) {
        return null;
    }
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasSessionRole"])(params.session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        "TEACHER"
    ])) {
        return null;
    }
    const teacherId = await getTeacherIdForUser(params.userId, params.branchId);
    if (!teacherId) return null;
    const [teachingIds, classIds] = await Promise.all([
        getTeacherAssignedTeachingIds(params.userId, params.branchId),
        getTeacherAssignedClassIds(params.userId, params.branchId)
    ]);
    return {
        teacherId,
        teachingIds,
        classIds
    };
}
function intersectTeacherClassIds(classeIds, teacherScope) {
    if (!teacherScope) return classeIds;
    if (teacherScope.classIds.length === 0) return [];
    if (classeIds == null) return teacherScope.classIds;
    const allowed = new Set(teacherScope.classIds);
    return classeIds.filter((id)=>allowed.has(id));
}
async function assertAttendanceSchoolReportsPage() {
    const { session, userId, branchId, organizationId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])({
        onMissing: "redirect"
    });
    const teacherScope = await getTeacherAttendanceReadScope({
        session,
        userId,
        branchId
    });
    if (!teacherScope) return;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])(`/admin/organizations/${organizationId}/branches/${branchId}/attendance`);
}
async function assertClassRosterAccess(params) {
    const { session, userId, branchId, classId } = params;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canManageOrganization"])(session)) {
        return;
    }
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessTeachingArea"])(session)) {
        const organizationId = session?.organization?.id ?? session?.session?.activeOrganizationId ?? null;
        const granted = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaAsync"])("schedule", session, organizationId, branchId) || await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaAsync"])("teaching", session, organizationId, branchId) || await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaAsync"])("attendance", session, organizationId, branchId) || await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaAsync"])("notes", session, organizationId, branchId);
        if (!granted) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
        return;
    }
    const teaching = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teaching.findFirst({
        where: {
            classeId: classId,
            OR: [
                {
                    statusTeaching: true
                },
                {
                    statusTeaching: null
                }
            ],
            AND: [
                {
                    OR: [
                        {
                            branchId
                        },
                        {
                            branchId: null,
                            classe: {
                                branchId
                            }
                        }
                    ]
                }
            ],
            teacher: {
                isActive: true,
                branchMember: {
                    branchId,
                    isActive: true,
                    member: {
                        userId
                    }
                }
            }
        },
        select: {
            id: true
        }
    });
    if (!teaching) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    }
}
async function listTitulaireClassIdsForUser(params) {
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teaching.findMany({
        where: {
            ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$titulaire$2d$teaching$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["activeTitulaireTeachingWhere"])(params.branchId),
            teacher: {
                isActive: true,
                branchMember: {
                    branchId: params.branchId,
                    isActive: true,
                    member: {
                        userId: params.userId
                    }
                }
            }
        },
        select: {
            classeId: true
        }
    });
    return [
        ...new Set(rows.map((row)=>row.classeId))
    ];
}
async function assertTitulaireClassAccess(params) {
    const { session, userId, branchId, classId } = params;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canManageOrganization"])(session)) {
        return;
    }
    const teaching = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teaching.findFirst({
        where: {
            ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$titulaire$2d$teaching$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["activeTitulaireTeachingWhere"])(branchId),
            classeId: classId,
            teacher: {
                isActive: true,
                branchMember: {
                    branchId,
                    isActive: true,
                    member: {
                        userId
                    }
                }
            }
        },
        select: {
            id: true
        }
    });
    if (teaching) {
        return;
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$fiche$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasFicheAreaMatrixAccess"])(session)) {
        return;
    }
    const organizationId = session?.organization?.id ?? session?.session?.activeOrganizationId ?? null;
    if (organizationId && await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$fiche$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasFicheAreaTemporaryGrant"])({
        userId,
        organizationId,
        branchId
    })) {
        return;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
}
async function assertStudentReadableInBranch(params) {
    const { session, userId, branchId, studentId } = params;
    const organizationId = session?.organization?.id ?? session?.session?.activeOrganizationId ?? null;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessStudentDirectory"])(session) || await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaAsync"])("students", session, organizationId, branchId)) {
        const exists = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].student.findFirst({
            where: {
                id: studentId,
                branchMember: {
                    branchId
                }
            },
            select: {
                id: true
            }
        });
        if (!exists) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
        return;
    }
    const role = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cursus$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveCursusViewerRole"])(session);
    if (role === "student" || role === "parent") {
        const accessible = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cursus$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["listAccessibleCursusStudents"])({
            role,
            userId,
            branchId
        });
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cursus$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["assertStudentIdInScope"])(studentId, accessible.map((s)=>s.id));
        return;
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasSessionRole"])(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        "TEACHER"
    ])) {
        const teaching = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teaching.findFirst({
            where: {
                OR: [
                    {
                        statusTeaching: true
                    },
                    {
                        statusTeaching: null
                    }
                ],
                AND: [
                    {
                        OR: [
                            {
                                branchId
                            },
                            {
                                branchId: null,
                                classe: {
                                    branchId
                                }
                            }
                        ]
                    }
                ],
                teacher: {
                    branchMember: {
                        branchId,
                        member: {
                            userId
                        }
                    }
                },
                classe: {
                    branchId,
                    classEnrollment: {
                        some: {
                            branchId,
                            studentId,
                            schoolYear: {
                                isCurrentYear: true,
                                branchId
                            }
                        }
                    }
                }
            },
            select: {
                id: true
            }
        });
        if (!teaching) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
        return;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
}
async function assertAttendanceSessionWriteAccess(params) {
    const { session, userId, branchId, sessionId } = params;
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessTeachingArea"])(session)) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canManageOrganization"])(session)) {
        return;
    }
    const attendanceSession = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findFirst({
        where: {
            id: sessionId,
            branchId,
            teaching: {
                OR: [
                    {
                        statusTeaching: true
                    },
                    {
                        statusTeaching: null
                    }
                ],
                teacher: {
                    branchMember: {
                        branchId,
                        member: {
                            userId
                        }
                    }
                }
            }
        },
        select: {
            id: true
        }
    });
    if (!attendanceSession) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    }
}
async function assertStudentAttendanceWriteAccess(params) {
    const { session, userId, branchId, sessionId, studentId } = params;
    const attendanceSession = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findFirst({
        where: {
            id: sessionId,
            branchId
        },
        select: {
            id: true,
            teachingId: true,
            teaching: {
                select: {
                    teacherId: true,
                    classeId: true
                }
            }
        }
    });
    if (!attendanceSession?.teaching) {
        throw new Error("Session de presence introuvable.");
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canManageOrganization"])(session)) {
        return;
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasSessionRole"])(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        "TEACHER"
    ])) {
        const teacherId = await getTeacherIdForUser(userId, branchId);
        if (!teacherId || attendanceSession.teaching.teacherId !== teacherId) {
            throw new Error("Vous ne pouvez pointer que les eleves de vos cours assignes.");
        }
        const candidates = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["listTeacherScheduleCandidates"])(teacherId, branchId);
        if (!candidates.some((candidate)=>candidate.teachingId === attendanceSession.teachingId)) {
            throw new Error("Pointage possible uniquement autour de l'heure de votre cours.");
        }
        const enrollment = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].classEnrollment.findFirst({
            where: {
                studentId,
                classeId: attendanceSession.teaching.classeId,
                branchId,
                schoolYear: {
                    isCurrentYear: true,
                    branchId
                }
            },
            select: {
                id: true
            }
        });
        if (!enrollment) {
            throw new Error("Cet eleve n'appartient pas a la classe de ce cours.");
        }
        return;
    }
    throw new Error("Acces non autorise pour ce pointage eleve.");
}
async function assertTeacherAttendanceWriteAccess(params) {
    const { session, userId, branchId, sessionId, teacherId } = params;
    const attendanceSession = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findFirst({
        where: {
            id: sessionId,
            branchId
        },
        select: {
            id: true,
            teachingId: true,
            teaching: {
                select: {
                    teacherId: true
                }
            }
        }
    });
    if (!attendanceSession?.teaching) {
        throw new Error("Session de presence introuvable.");
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canManageOrganization"])(session)) {
        return;
    }
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasSessionRole"])(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        "TEACHER"
    ])) {
        throw new Error("Acces non autorise pour ce pointage enseignant.");
    }
    const selfTeacherId = await getTeacherIdForUser(userId, branchId);
    if (!selfTeacherId || selfTeacherId !== teacherId) {
        throw new Error("Vous ne pouvez pointer que votre propre presence.");
    }
    if (attendanceSession.teaching.teacherId !== selfTeacherId) {
        throw new Error("Cette session ne vous appartient pas.");
    }
    const candidates = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["listTeacherScheduleCandidates"])(selfTeacherId, branchId);
    if (!candidates.some((candidate)=>candidate.teachingId === attendanceSession.teachingId)) {
        throw new Error("Pointage possible uniquement autour de l'heure de votre cours.");
    }
}
async function getSelfScopedStudentIds(params) {
    if (params.role !== "student" && params.role !== "parent") {
        return new Set();
    }
    const accessible = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cursus$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["listAccessibleCursusStudents"])(params);
    return new Set(accessible.map((s)=>s.id));
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/auth/ensure-branch-member-profile.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "ensureActivePersonnelProfile",
    ()=>ensureActivePersonnelProfile,
    "ensureBranchMemberRoleProfiles",
    ()=>ensureBranchMemberRoleProfiles
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/enums.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
function isPersonnelBranchRole(role) {
    return role === __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BranchRole"].DIRECTOR || role === __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BranchRole"].ADMIN || role === __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BranchRole"].CAISSIER;
}
async function ensureBranchMemberRoleProfiles(params) {
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.findMany({
        where: {
            memberId: params.memberId,
            branch: {
                organizationId: params.organizationId
            }
        },
        select: {
            id: true,
            branchId: true,
            role: true,
            _count: {
                select: {
                    teacher: true,
                    student: true,
                    parent: true,
                    personel: true
                }
            }
        }
    });
    for (const row of rows){
        await ensureProfileForBranchMember({
            branchMemberId: row.id,
            branchId: row.branchId,
            organizationId: params.organizationId,
            role: row.role,
            previousRole: params.previousRolesByBranchMemberId?.[row.id],
            counts: row._count
        });
    }
}
async function ensureActiveTeacherProfile(branchMemberId) {
    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacher.findUnique({
        where: {
            branchMemberId
        },
        select: {
            id: true,
            isActive: true
        }
    });
    if (!existing) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacher.create({
            data: {
                branchMemberId,
                isActive: true
            }
        });
        return;
    }
    if (!existing.isActive) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacher.update({
            where: {
                id: existing.id
            },
            data: {
                isActive: true,
                deactivatedAt: null
            }
        });
    }
}
async function ensureActivePersonnelProfile(branchMemberId) {
    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].personnel.findUnique({
        where: {
            branchMemberId
        },
        select: {
            id: true,
            isActive: true
        }
    });
    if (!existing) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].personnel.create({
            data: {
                branchMemberId,
                isActive: true
            }
        });
        return;
    }
    if (!existing.isActive) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].personnel.update({
            where: {
                id: existing.id
            },
            data: {
                isActive: true,
                deactivatedAt: null
            }
        });
    }
}
/** Soft-désactive le(s) profil(s) enseignant sans toucher au BranchMember. */ async function softDeactivateTeachersOnBranchMember(branchMemberId) {
    const teachers = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacher.findMany({
        where: {
            branchMemberId,
            isActive: true
        },
        select: {
            id: true
        }
    });
    if (teachers.length === 0) return;
    const now = new Date();
    for (const teacher of teachers){
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacher.update({
            where: {
                id: teacher.id
            },
            data: {
                isActive: false,
                deactivatedAt: now
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teaching.updateMany({
            where: {
                teacherId: teacher.id,
                OR: [
                    {
                        statusTeaching: true
                    },
                    {
                        statusTeaching: null
                    }
                ]
            },
            data: {
                statusTeaching: false
            }
        });
    }
}
/** Soft-désactive le(s) profil(s) personnel sans toucher au BranchMember. */ async function softDeactivatePersonnelOnBranchMember(branchMemberId) {
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].personnel.updateMany({
        where: {
            branchMemberId,
            isActive: true
        },
        data: {
            isActive: false,
            deactivatedAt: new Date()
        }
    });
}
async function ensureProfileForBranchMember(params) {
    const from = params.previousRole;
    const to = params.role;
    const switchedTeacherToPersonnel = from === __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BranchRole"].TEACHER && isPersonnelBranchRole(to);
    const switchedPersonnelToTeacher = from != null && isPersonnelBranchRole(from) && to === __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BranchRole"].TEACHER;
    switch(to){
        case __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BranchRole"].TEACHER:
            await ensureActiveTeacherProfile(params.branchMemberId);
            if (switchedPersonnelToTeacher) {
                await softDeactivatePersonnelOnBranchMember(params.branchMemberId);
            }
            return;
        case __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BranchRole"].STUDENT:
            if (params.counts.student === 0) {
                const parentId = await ensureStudentParentId({
                    branchId: params.branchId,
                    organizationId: params.organizationId
                });
                await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].student.createMany({
                    data: [
                        {
                            branchMemberId: params.branchMemberId,
                            parentId
                        }
                    ],
                    skipDuplicates: true
                });
            }
            return;
        case __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BranchRole"].PARENT:
            if (params.counts.parent === 0) {
                await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].parent.createMany({
                    data: [
                        {
                            branchMemberId: params.branchMemberId
                        }
                    ],
                    skipDuplicates: true
                });
            }
            return;
        case __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BranchRole"].DIRECTOR:
        case __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BranchRole"].ADMIN:
        case __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BranchRole"].CAISSIER:
            // Personnel d’abord pour garder le BranchMember actif après soft-désactivation enseignant.
            await ensureActivePersonnelProfile(params.branchMemberId);
            if (switchedTeacherToPersonnel) {
                await softDeactivateTeachersOnBranchMember(params.branchMemberId);
            }
            return;
        default:
            return;
    }
}
async function ensureStudentParentId(params) {
    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].parent.findFirst({
        where: {
            branchMember: {
                branchId: params.branchId,
                member: {
                    organizationId: params.organizationId
                }
            }
        },
        select: {
            id: true
        }
    });
    if (existing) return existing.id;
    const { isCentreFormationBranch } = await __turbopack_context__.A("[project]/lib/branch-capabilities.ts [app-rsc] (ecmascript, async loader)");
    const branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findUnique({
        where: {
            id: params.branchId
        },
        select: {
            typebranch: true,
            name: true
        }
    });
    if (isCentreFormationBranch(branch?.typebranch)) {
        const { ensureCentreDefaultParent } = await __turbopack_context__.A("[project]/lib/centre-default-parent.ts [app-rsc] (ecmascript, async loader)");
        return ensureCentreDefaultParent({
            branchId: params.branchId,
            organizationId: params.organizationId,
            branchName: branch?.name
        });
    }
    const email = `parent-systeme+${params.branchId}@eteyelo.local`.toLowerCase();
    const { createOrganizationMemberAction } = await __turbopack_context__.A("[project]/app/admin/organizations/[organizationId]/members/actions.ts [app-rsc] (ecmascript, async loader)");
    const created = await createOrganizationMemberAction({
        organizationId: params.organizationId,
        branchId: params.branchId,
        email,
        name: "Parent",
        postnom: "Système",
        prenom: "Établissement",
        orgRole: "parent"
    });
    const memberId = created.ok ? created.memberId : (await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
        where: {
            organizationId: params.organizationId,
            user: {
                email
            }
        },
        select: {
            id: true
        }
    }))?.id;
    if (!memberId) {
        throw new Error(created.ok ? "Parent système introuvable." : created.message);
    }
    const branchMember = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.findFirst({
        where: {
            branchId: params.branchId,
            memberId
        },
        select: {
            id: true,
            parent: {
                select: {
                    id: true
                }
            }
        }
    }) ?? await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.create({
        data: {
            branchId: params.branchId,
            memberId,
            role: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BranchRole"].PARENT
        },
        select: {
            id: true,
            parent: {
                select: {
                    id: true
                }
            }
        }
    });
    const existingParentId = branchMember.parent[0]?.id;
    if (existingParentId) return existingParentId;
    const parent = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].parent.create({
        data: {
            branchMemberId: branchMember.id
        },
        select: {
            id: true
        }
    });
    return parent.id;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/auth/ensure-owner-personnel-in-branches.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "ensureOwnerPersonnelInAllBranches",
    ()=>ensureOwnerPersonnelInAllBranches,
    "ensureOwnerPersonnelInBranch",
    ()=>ensureOwnerPersonnelInBranch
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/enums.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$ensure$2d$branch$2d$member$2d$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/ensure-branch-member-profile.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/role-labels.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$ensure$2d$branch$2d$member$2d$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$ensure$2d$branch$2d$member$2d$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
function isQualifyingOwner(member) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memberShouldAppearAsPersonnelInAllBranches"])(member.role, member.user?.role);
}
async function listOrganizationMembers(organizationId, memberId) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findMany({
        where: {
            organizationId,
            ...memberId ? {
                id: memberId
            } : {}
        },
        select: {
            id: true,
            role: true,
            user: {
                select: {
                    role: true
                }
            }
        }
    });
}
async function listQualifyingOwners(organizationId, memberId) {
    const members = await listOrganizationMembers(organizationId, memberId);
    return members.filter(isQualifyingOwner);
}
/** Retire du personnel les propriétaires sans `user.role = admin`. */ async function hidePersonnelForNonAdminOwners(organizationId, memberId) {
    const members = await listOrganizationMembers(organizationId, memberId);
    const toHide = members.filter((member)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isOrganizationOwnerMember"])(member.role) && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAppAdminRole"])(member.user?.role));
    if (toHide.length === 0) return;
    const branchMembers = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.findMany({
        where: {
            memberId: {
                in: toHide.map((member)=>member.id)
            },
            branch: {
                organizationId
            }
        },
        select: {
            id: true
        }
    });
    if (branchMembers.length === 0) return;
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].personnel.updateMany({
        where: {
            isActive: true,
            branchMemberId: {
                in: branchMembers.map((row)=>row.id)
            }
        },
        data: {
            isActive: false,
            deactivatedAt: new Date()
        }
    });
}
async function ensureMemberPersonnelOnBranches(params) {
    const { memberId, organizationId, branchIds } = params;
    if (branchIds.length === 0) return;
    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.findMany({
        where: {
            memberId,
            branchId: {
                in: branchIds
            }
        },
        select: {
            id: true,
            branchId: true,
            isActive: true
        }
    });
    const existingByBranch = new Map(existing.map((row)=>[
            row.branchId,
            row
        ]));
    const missingBranchIds = branchIds.filter((branchId)=>!existingByBranch.has(branchId));
    if (missingBranchIds.length > 0) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.createMany({
            data: missingBranchIds.map((branchId)=>({
                    memberId,
                    branchId,
                    role: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BranchRole"].ADMIN,
                    isActive: true
                })),
            skipDuplicates: true
        });
    }
    const inactiveIds = existing.filter((row)=>!row.isActive).map((row)=>row.id);
    if (inactiveIds.length > 0) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.updateMany({
            where: {
                id: {
                    in: inactiveIds
                }
            },
            data: {
                isActive: true,
                deactivatedAt: null
            }
        });
    }
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$ensure$2d$branch$2d$member$2d$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureBranchMemberRoleProfiles"])({
        memberId,
        organizationId
    });
    const branchMembers = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.findMany({
        where: {
            memberId,
            branchId: {
                in: branchIds
            }
        },
        select: {
            id: true
        }
    });
    for (const row of branchMembers){
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$ensure$2d$branch$2d$member$2d$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureActivePersonnelProfile"])(row.id);
    }
}
async function ensureOwnerPersonnelInAllBranches(params) {
    await hidePersonnelForNonAdminOwners(params.organizationId, params.memberId);
    const owners = await listQualifyingOwners(params.organizationId, params.memberId);
    if (owners.length === 0) return;
    const branches = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findMany({
        where: {
            organizationId: params.organizationId,
            isActive: true
        },
        select: {
            id: true
        }
    });
    const branchIds = branches.map((branch)=>branch.id);
    if (branchIds.length === 0) return;
    for (const owner of owners){
        await ensureMemberPersonnelOnBranches({
            memberId: owner.id,
            organizationId: params.organizationId,
            branchIds
        });
    }
}
async function ensureOwnerPersonnelInBranch(params) {
    const branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findFirst({
        where: {
            id: params.branchId,
            organizationId: params.organizationId,
            isActive: true
        },
        select: {
            id: true
        }
    });
    if (!branch) return;
    await hidePersonnelForNonAdminOwners(params.organizationId);
    const owners = await listQualifyingOwners(params.organizationId);
    for (const owner of owners){
        await ensureMemberPersonnelOnBranches({
            memberId: owner.id,
            organizationId: params.organizationId,
            branchIds: [
                branch.id
            ]
        });
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/auth/create-organization-user.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "createUserForOrganizationMember",
    ()=>createUserForOrganizationMember
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
async function createUserForOrganizationMember(input) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["auth"].api.createUser({
        body: {
            email: input.email,
            name: input.name,
            password: input.password,
            role: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].USER,
            data: input.data
        }
    });
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/auth/organization-member-operations.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "removeOrganizationMember",
    ()=>removeOrganizationMember,
    "updateOrganizationMemberRole",
    ()=>updateOrganizationMemberRole
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/role-labels.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
async function updateOrganizationMemberRole(input, requestHeaders) {
    const { organizationId, memberId, role, bypassBetterAuthMembership } = input;
    const member = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
        where: {
            id: memberId,
            organizationId
        }
    });
    if (!member) {
        throw new Error("Membre introuvable.");
    }
    const nextRole = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["preserveOrganizationOwnerRole"])(member.role, role);
    if (bypassBetterAuthMembership || nextRole.includes(",")) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.update({
            where: {
                id: memberId
            },
            data: {
                role: nextRole
            }
        });
        return;
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["auth"].api.updateMemberRole({
        body: {
            memberId,
            organizationId,
            role: nextRole
        },
        headers: requestHeaders
    });
}
async function removeOrganizationMember(input, requestHeaders) {
    const { organizationId, memberIdOrEmail, bypassBetterAuthMembership } = input;
    if (bypassBetterAuthMembership) {
        const member = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
            where: {
                organizationId,
                OR: [
                    {
                        id: memberIdOrEmail
                    },
                    {
                        user: {
                            email: memberIdOrEmail.toLowerCase()
                        }
                    }
                ]
            }
        });
        if (!member) {
            throw new Error("Membre introuvable.");
        }
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.delete({
            where: {
                id: member.id
            }
        });
        return;
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["auth"].api.removeMember({
        body: {
            memberIdOrEmail,
            organizationId
        },
        headers: requestHeaders
    });
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/auth/org-role-to-branch-role.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "orgRoleToBranchRole",
    ()=>orgRoleToBranchRole
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/enums.ts [app-rsc] (ecmascript)");
;
;
function splitRoles(value) {
    return (value ?? "").split(",").map((role)=>role.trim().toLowerCase()).filter(Boolean);
}
function orgRoleToBranchRole(orgRole) {
    const roles = splitRoles(orgRole);
    if (roles.some((role)=>role === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT || role === "student")) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BranchRole"].STUDENT;
    }
    if (roles.some((role)=>role === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].PARENT || role === "parent")) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BranchRole"].PARENT;
    }
    if (roles.some((role)=>role === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER || role === "teacher")) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BranchRole"].TEACHER;
    }
    if (roles.some((role)=>role === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER || role === "caissier")) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BranchRole"].CAISSIER;
    }
    if (roles.some((role)=>role === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU || role === "agent_bureau" || role === "membre_bureau")) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BranchRole"].ADMIN;
    }
    if (roles.some((role)=>role === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR || role === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET || role === "directeur" || role === "prefet")) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BranchRole"].DIRECTOR;
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BranchRole"].ADMIN;
}
}),
"[project]/lib/auth/cycle-global-roles.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CYCLE_GLOBAL_ROLES",
    ()=>CYCLE_GLOBAL_ROLES,
    "USER_DIRECTORY_GLOBAL_ROLES",
    ()=>USER_DIRECTORY_GLOBAL_ROLES,
    "canViewAllDirectoryUsers",
    ()=>canViewAllDirectoryUsers,
    "isCycleGlobalRole",
    ()=>isCycleGlobalRole
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-rsc] (ecmascript)");
;
const CYCLE_GLOBAL_ROLES = [
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER
];
const USER_DIRECTORY_GLOBAL_ROLES = [
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU
];
function memberRoleSlugs(role) {
    return (role ?? "").split(",").map((value)=>value.trim().toLowerCase()).filter(Boolean);
}
function isCycleGlobalRole(role) {
    return memberRoleSlugs(role).some((slug)=>CYCLE_GLOBAL_ROLES.includes(slug));
}
function canViewAllDirectoryUsers(role) {
    return memberRoleSlugs(role).some((slug)=>USER_DIRECTORY_GLOBAL_ROLES.includes(slug) || slug === "proprietaire" || slug === "membre_bureau" || slug === "agent de bureau");
}
}),
"[project]/lib/auth/cycle-scope.ts [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "assignBranchMemberCycles",
    ()=>assignBranchMemberCycles,
    "buildBranchMemberDirectoryWhere",
    ()=>buildBranchMemberDirectoryWhere,
    "classeCycleWhere",
    ()=>classeCycleWhere,
    "getBranchMemberCycles",
    ()=>getBranchMemberCycles,
    "loadBranchCycleContext",
    ()=>loadBranchCycleContext,
    "parseCyclesInput",
    ()=>parseCyclesInput,
    "primaryOrgRoleFromSession",
    ()=>primaryOrgRoleFromSession,
    "resolveAccessibleCycles",
    ()=>resolveAccessibleCycles,
    "sessionCanViewAllDirectoryUsers",
    ()=>sessionCanViewAllDirectoryUsers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cycle.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$global$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/cycle-global-roles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-rsc] (ecmascript)");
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
async function loadBranchCycleContext(branchId) {
    const branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findUnique({
        where: {
            id: branchId
        },
        select: {
            id: true,
            typebranch: true,
            cycles: {
                where: {
                    isActive: true
                },
                select: {
                    cycle: true,
                    sortOrder: true,
                    isActive: true
                },
                orderBy: {
                    sortOrder: "asc"
                }
            }
        }
    });
    if (!branch) {
        throw new Error("Branche introuvable.");
    }
    const cycles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBranchCycles"])(branch);
    return {
        branch,
        cycles,
        isMultiCycle: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isMultiCycleBranch"])(branch)
    };
}
function toPrismaCycles(cycles) {
    return cycles.map((cycle)=>cycle);
}
async function assignBranchMemberCycles(params) {
    const { cycles: branchCycles, isMultiCycle } = await loadBranchCycleContext(params.branchId);
    let next;
    // Propriétaire / gestionnaire : tous les cycles (annuaire + ACL).
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$global$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canViewAllDirectoryUsers"])(params.orgRole)) {
        next = branchCycles;
    } else if (params.cycles && params.cycles.length > 0) {
        next = [
            ...new Set(params.cycles.filter((value)=>value != null && value !== "").map((value)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(value)))
        ].filter((cycle)=>branchCycles.includes(cycle));
    } else if (!isMultiCycle) {
        next = branchCycles;
    } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$global$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isCycleGlobalRole"])(params.orgRole)) {
        // Caissier : accès data tous cycles via isCycleGlobalRole, sans lignes
        // BranchMemberCycle (sinon l'annuaire le verrait comme « tous les users »).
        next = [];
    } else {
        throw new Error("Choisissez au moins un cycle pour cet utilisateur (établissement multi-cycle).");
    }
    if (next.length === 0 && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$global$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isCycleGlobalRole"])(params.orgRole)) {
        throw new Error("Aucun cycle valide pour cet établissement.");
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].$transaction([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMemberCycle.deleteMany({
            where: {
                branchMemberId: params.branchMemberId
            }
        }),
        ...next.length ? [
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMemberCycle.createMany({
                data: next.map((cycle)=>({
                        branchMemberId: params.branchMemberId,
                        cycle: cycle
                    })),
                skipDuplicates: true
            })
        ] : []
    ]);
    return next.length ? next : branchCycles;
}
async function getBranchMemberCycles(branchMemberId) {
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMemberCycle.findMany({
        where: {
            branchMemberId
        },
        select: {
            cycle: true
        }
    });
    return rows.map((row)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(row.cycle));
}
async function resolveAccessibleCycles(params) {
    const { cycles: branchCycles } = await loadBranchCycleContext(params.branchId);
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$global$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isCycleGlobalRole"])(params.orgRole)) {
        return branchCycles;
    }
    if (!params.branchMemberId) {
        return branchCycles;
    }
    const assigned = await getBranchMemberCycles(params.branchMemberId);
    if (assigned.length === 0) {
        // Legacy : pas encore migrés → accès complet jusqu'à restriction.
        return branchCycles;
    }
    return assigned.filter((cycle)=>branchCycles.includes(cycle));
}
function classeCycleWhere(cycles, options) {
    if (cycles.length === 0) return {};
    const includeLegacyNull = options?.includeLegacyNull ?? cycles.length === 1;
    return {
        OR: [
            {
                cycle: {
                    in: toPrismaCycles(cycles)
                }
            },
            // Legacy null : visible seulement si mono-cycle (sauf override).
            ...includeLegacyNull ? [
                {
                    cycle: null
                }
            ] : []
        ]
    };
}
function parseCyclesInput(value) {
    if (!Array.isArray(value)) return [];
    return [
        ...new Set(value.filter((item)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isCycle"])(item) || typeof item === "string").map((item)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(item)))
    ];
}
function sessionCanViewAllDirectoryUsers(session, memberRole) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$global$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canViewAllDirectoryUsers"])(memberRole)) return true;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasSessionRole"])(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
        "owner",
        "gestionnaire",
        "proprietaire",
        "agent_bureau",
        "membre_bureau"
    ], memberRole);
}
async function buildBranchMemberDirectoryWhere(params) {
    if (params.seeAll || params.seeWholeBranch) return undefined;
    if (!params.viewerBranchMemberId) {
        return {
            id: "__none__"
        };
    }
    const cycles = await getBranchMemberCycles(params.viewerBranchMemberId);
    return {
        OR: [
            {
                id: params.viewerBranchMemberId
            },
            {
                member: {
                    OR: [
                        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
                        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
                        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
                        "owner",
                        "gestionnaire",
                        "agent_bureau",
                        "membre_bureau",
                        "admin"
                    ].flatMap((slug)=>[
                            {
                                role: slug
                            },
                            {
                                role: {
                                    startsWith: `${slug},`
                                }
                            },
                            {
                                role: {
                                    contains: `,${slug},`
                                }
                            },
                            {
                                role: {
                                    endsWith: `,${slug}`
                                }
                            }
                        ])
                }
            },
            cycles.length > 0 ? {
                memberCycles: {
                    some: {
                        cycle: {
                            in: toPrismaCycles(cycles)
                        }
                    }
                }
            } : {
                memberCycles: {
                    none: {}
                }
            }
        ]
    };
}
function primaryOrgRoleFromSession(session, memberRole) {
    if (memberRole) return memberRole;
    const roles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSessionRoles"])(session, memberRole);
    for (const role of [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER
    ]){
        if (roles.has(role)) return role;
    }
    return [
        ...roles
    ][0] ?? null;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/auth/branches-nav.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "canUseOrganizationBranchesList",
    ()=>canUseOrganizationBranchesList,
    "resolveBranchesNavHref",
    ()=>resolveBranchesNavHref
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/role-labels.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-rsc] (ecmascript)");
;
;
function canUseOrganizationBranchesList(session) {
    const value = session;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(value?.user?.role)) return true;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAppAdminRole"])(value?.user?.role)) return true;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memberHasImplicitAllBranchAccess"])(value?.organization?.role);
}
function resolveBranchesNavHref(input) {
    const organizationId = input.organizationId.trim();
    if (!organizationId) return null;
    if (input.useBranchesList) {
        return `/admin/organizations/${organizationId}/branches`;
    }
    if (input.accessibleBranchCount > 1) {
        return `/admin/organizations/${organizationId}/branch-picker`;
    }
    return null;
}
}),
"[project]/lib/auth/branches-nav.action.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

/* __next_internal_action_entry_do_not_use__ [{"40370bf5ee2faf02f4eedfcae60b3e1a3e458d883b":"getBranchesNavHrefAction"},"",""] */ __turbopack_context__.s([
    "getBranchesNavHrefAction",
    ()=>getBranchesNavHrefAction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/get-session-cached.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branches$2d$nav$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/branches-nav.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$user$2d$branch$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/user-branch-access.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$user$2d$branch$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$user$2d$branch$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
async function getBranchesNavHrefAction(organizationId) {
    const orgId = organizationId?.trim();
    if (!orgId) return null;
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCachedSession"])();
    if (!session?.user?.id) return null;
    const useBranchesList = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branches$2d$nav$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canUseOrganizationBranchesList"])(session);
    if (useBranchesList) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branches$2d$nav$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveBranchesNavHref"])({
            organizationId: orgId,
            useBranchesList: true,
            accessibleBranchCount: 0
        });
    }
    const memberships = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$user$2d$branch$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getUserBranchMembershipsForLogin"])(session.user.id, orgId, session.organization?.role);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branches$2d$nav$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveBranchesNavHref"])({
        organizationId: orgId,
        useBranchesList: false,
        accessibleBranchCount: memberships.length
    });
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getBranchesNavHrefAction
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getBranchesNavHrefAction, "40370bf5ee2faf02f4eedfcae60b3e1a3e458d883b", null);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/auth/dashboard-variant.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "canAccessSchoolAdminMetrics",
    ()=>canAccessSchoolAdminMetrics,
    "getDashboardDataBlocks",
    ()=>getDashboardDataBlocks,
    "resolveDashboardVariant",
    ()=>resolveDashboardVariant
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-rsc] (ecmascript)");
;
;
function resolveDashboardVariant(session) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasSessionRole"])(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
        "agent_bureau",
        "membre_bureau"
    ])) {
        // Comme le gestionnaire pour le pilotage école, sans finance (ni notes côté menus).
        return "prefet";
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canManageOrganization"])(session)) {
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isDirecteurEtudesRole"])(session)) return "directeur_etudes";
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isSchoolLeadershipRole"])(session)) return "directeur";
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canAccessFinanceArea"])(session)) return "directeur";
        return "prefet";
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasSessionRole"])(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER,
        "CAISSIER",
        "ACCOUNTANT",
        "accountant"
    ])) {
        return "caissier";
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasSessionRole"])(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        "TEACHER",
        "teacher"
    ])) {
        return "teacher";
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasSessionRole"])(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT,
        "STUDENT",
        "student"
    ])) {
        return "student";
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasSessionRole"])(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].PARENT,
        "PARENT",
        "parent"
    ])) {
        return "parent";
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isOrganizationSupportRole"])(session)) {
        return "support";
    }
    return "minimal";
}
const PEDAGOGY_SCHOOL_BLOCKS = {
    schoolStats: true,
    revenue: false,
    pedagogyMetrics: true,
    events: true,
    cashier: false,
    teacher: false,
    student: false,
    parent: false,
    parentFeedback: false
};
function getDashboardDataBlocks(variant) {
    switch(variant){
        case "directeur":
            return {
                schoolStats: true,
                revenue: true,
                pedagogyMetrics: true,
                events: true,
                cashier: false,
                teacher: false,
                student: false,
                parent: false,
                parentFeedback: false
            };
        case "directeur_etudes":
        case "prefet":
            return {
                ...PEDAGOGY_SCHOOL_BLOCKS
            };
        case "teacher":
            return {
                schoolStats: false,
                revenue: false,
                pedagogyMetrics: false,
                events: true,
                cashier: false,
                teacher: true,
                student: false,
                parent: false,
                parentFeedback: false
            };
        case "caissier":
            return {
                schoolStats: false,
                revenue: false,
                pedagogyMetrics: false,
                events: true,
                cashier: true,
                teacher: false,
                student: false,
                parent: false,
                parentFeedback: false
            };
        case "student":
            return {
                schoolStats: false,
                revenue: false,
                pedagogyMetrics: false,
                events: true,
                cashier: false,
                teacher: false,
                student: true,
                parent: false,
                parentFeedback: false
            };
        case "parent":
            return {
                schoolStats: false,
                revenue: false,
                pedagogyMetrics: false,
                events: false,
                cashier: false,
                teacher: false,
                student: false,
                parent: true,
                parentFeedback: true
            };
        case "support":
        case "minimal":
        default:
            return {
                schoolStats: false,
                revenue: false,
                pedagogyMetrics: false,
                events: true,
                cashier: false,
                teacher: false,
                student: false,
                parent: false,
                parentFeedback: false
            };
    }
}
function canAccessSchoolAdminMetrics(session) {
    const variant = resolveDashboardVariant(session);
    const blocks = getDashboardDataBlocks(variant);
    return blocks.schoolStats || blocks.pedagogyMetrics;
}
}),
];

//# sourceMappingURL=lib_auth_04749130._.js.map