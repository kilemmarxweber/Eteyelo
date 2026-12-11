module.exports = [
"[project]/lib/prisma-user-email.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Better Auth looks up sign-in emails with `email.toLowerCase()` and an exact
 * PostgreSQL match. Mixed-case or padded rows then log "User not found"
 * even though the account exists.
 */ __turbopack_context__.s([
    "applyUserEmailWhere",
    ()=>applyUserEmailWhere,
    "normalizeUserEmailData",
    ()=>normalizeUserEmailData
]);
function isRecord(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}
function normalizeEmailString(value) {
    return value.trim().toLowerCase();
}
function normalizeEmailFilter(email, insensitive) {
    if (typeof email === "string") {
        const normalized = normalizeEmailString(email);
        if (!insensitive) return normalized;
        return {
            equals: normalized,
            mode: "insensitive"
        };
    }
    if (!isRecord(email)) return email;
    const next = {
        ...email
    };
    if (typeof next.equals === "string") {
        next.equals = normalizeEmailString(next.equals);
        if (insensitive) next.mode = "insensitive";
    }
    if (Array.isArray(next.in)) {
        next.in = next.in.map((value)=>typeof value === "string" ? normalizeEmailString(value) : value);
    }
    return next;
}
function applyUserEmailWhere(where, options) {
    if (!isRecord(where)) return;
    if ("email" in where) {
        where.email = normalizeEmailFilter(where.email, options.insensitive);
    }
    for (const key of [
        "AND",
        "OR",
        "NOT"
    ]){
        const nested = where[key];
        if (Array.isArray(nested)) {
            for (const item of nested)applyUserEmailWhere(item, options);
        } else {
            applyUserEmailWhere(nested, options);
        }
    }
}
function normalizeUserEmailData(data) {
    if (!isRecord(data)) return;
    if (typeof data.email === "string") {
        data.email = normalizeEmailString(data.email);
    }
}
}),
"[project]/lib/prisma.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "prisma",
    ()=>prisma
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$dotenv$2f$config$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/dotenv/config.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/client.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$adapter$2d$pg$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@prisma/adapter-pg/dist/index.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2d$user$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma-user-email.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$adapter$2d$pg$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$adapter$2d$pg$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
const adapter = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$adapter$2d$pg$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PrismaPg"]({
    connectionString: process.env.DATABASE_URL
});
/**
 * Bump when Prisma schema fields change so the cached client is rebuilt in dev.
 * Also used to bust Turbopack module cache after `prisma generate`.
 */ const PRISMA_CLIENT_VERSION = "online-live-guests-1";
const globalForPrisma = globalThis;
function createPrismaClient() {
    const client = new __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["PrismaClient"]({
        adapter: adapter
    }).$extends({
        query: {
            user: {
                async findFirst ({ args, query }) {
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2d$user$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["applyUserEmailWhere"])(args.where, {
                        insensitive: true
                    });
                    return query(args);
                },
                async findFirstOrThrow ({ args, query }) {
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2d$user$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["applyUserEmailWhere"])(args.where, {
                        insensitive: true
                    });
                    return query(args);
                },
                async findMany ({ args, query }) {
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2d$user$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["applyUserEmailWhere"])(args.where, {
                        insensitive: true
                    });
                    return query(args);
                },
                async findUnique ({ args, query }) {
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2d$user$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["applyUserEmailWhere"])(args.where, {
                        insensitive: false
                    });
                    return query(args);
                },
                async findUniqueOrThrow ({ args, query }) {
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2d$user$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["applyUserEmailWhere"])(args.where, {
                        insensitive: false
                    });
                    return query(args);
                },
                async create ({ args, query }) {
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2d$user$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeUserEmailData"])(args.data);
                    return query(args);
                },
                async update ({ args, query }) {
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2d$user$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["applyUserEmailWhere"])(args.where, {
                        insensitive: false
                    });
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2d$user$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeUserEmailData"])(args.data);
                    return query(args);
                },
                async updateMany ({ args, query }) {
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2d$user$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["applyUserEmailWhere"])(args.where, {
                        insensitive: true
                    });
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2d$user$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeUserEmailData"])(args.data);
                    return query(args);
                },
                async upsert ({ args, query }) {
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2d$user$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["applyUserEmailWhere"])(args.where, {
                        insensitive: false
                    });
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2d$user$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeUserEmailData"])(args.create);
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2d$user$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeUserEmailData"])(args.update);
                    return query(args);
                }
            }
        }
    });
    return client;
}
function modelHasField(client, modelName, fieldName) {
    if (!client) return false;
    try {
        const models = client._runtimeDataModel?.models;
        const fields = models?.[modelName]?.fields ?? models?.[modelName.toLowerCase()]?.fields ?? [];
        return fields.some((field)=>field.name === fieldName);
    } catch  {
        return false;
    }
}
function getPrismaClient() {
    const existing = globalForPrisma.prisma;
    const hasLibraryBookDelegate = typeof existing?.libraryBook?.findFirst === "function";
    const hasBranchPrimaryDomainDelegate = typeof existing?.branchPrimaryDomain?.findMany === "function";
    const hasTeacherProfileDocumentDelegate = typeof existing?.teacherProfileDocument?.findMany === "function";
    const hasAttendanceFaceDescriptorDelegate = typeof existing?.attendanceFaceDescriptor?.findMany === "function";
    if (existing && globalForPrisma.prismaClientVersion === PRISMA_CLIENT_VERSION && hasLibraryBookDelegate && hasBranchPrimaryDomainDelegate && hasTeacherProfileDocumentDelegate && hasAttendanceFaceDescriptorDelegate && modelHasField(existing, "User", "theme") && modelHasField(existing, "PlatformSupportEscalation", "branch") && modelHasField(existing, "PlatformSupportEscalation", "channel") && modelHasField(existing, "StudentAttendance", "checkIn") && modelHasField(existing, "TeacherAttendance", "earlyExit") && modelHasField(existing, "PersonnelAttendance", "earlyExit") && modelHasField(existing, "ClassEnrollment", "e13") && modelHasField(existing, "ClassEnrollment", "e80") && modelHasField(existing, "Branch", "educationSystem") && modelHasField(existing, "Branch", "description") && modelHasField(existing, "Classe", "horaireType") && typeof existing?.absenceCase?.findFirst === "function" && typeof existing?.appNotification?.findFirst === "function" && typeof existing?.branchCycle?.findFirst === "function" && modelHasField(existing, "Personnel", "isActive") && modelHasField(existing, "Personnel", "deactivatedAt") && modelHasField(existing, "Teacher", "isActive") && modelHasField(existing, "Teacher", "deactivatedAt") && modelHasField(existing, "JobApplication", "desiredCycle") && modelHasField(existing, "Organization", "whatsappEnabled") && modelHasField(existing, "Organization", "whatsappApiKey") && modelHasField(existing, "Organization", "whatsappProvider") && modelHasField(existing, "Organization", "whatsappBaseUrl") && modelHasField(existing, "Organization", "emailNotificationsEnabled") && modelHasField(existing, "Organization", "notificationChannels") && modelHasField(existing, "Organization", "messagingEnabled") && modelHasField(existing, "Frais", "isOptional") && typeof existing?.conversation?.findFirst === "function" && typeof existing?.message?.findFirst === "function" && modelHasField(existing, "BranchPayrollPolicy", "maternelleSessionMinutes") && modelHasField(existing, "BranchPayrollPolicy", "maternelleMatriculeMonthly") && modelHasField(existing, "BranchPayrollPolicy", "personnelDayMinutes") && modelHasField(existing, "BranchPayrollPolicy", "personnelScales")) {
        return existing;
    }
    if (existing) {
        void existing.$disconnect();
    }
    const client = createPrismaClient();
    if ("TURBOPACK compile-time truthy", 1) {
        globalForPrisma.prisma = client;
        globalForPrisma.prismaClientVersion = PRISMA_CLIENT_VERSION;
    }
    return client;
}
const prisma = getPrismaClient();
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/admin-created-user-password.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Mot de passe en clair, réservé au flux admin `createUser` : associé à l’email juste avant l’appel
 * Better Auth, consommé dans `databaseHooks.user.create.after` pour l’email de bienvenue.
 * Mémoire processus uniquement (multi-instances / serverless : prévoir un store partagé si besoin).
 */ __turbopack_context__.s([
    "consumeAdminCreatedUserPlainPassword",
    ()=>consumeAdminCreatedUserPlainPassword,
    "stashAdminCreatedUserPlainPassword",
    ()=>stashAdminCreatedUserPlainPassword
]);
const pendingByEmail = new Map();
function stashAdminCreatedUserPlainPassword(email, plainPassword, meta) {
    const key = email.trim().toLowerCase();
    const existing = pendingByEmail.get(key);
    const normalized = typeof meta === "string" ? {
        role: meta
    } : meta ?? {};
    pendingByEmail.set(key, {
        password: plainPassword,
        role: normalized.role ?? existing?.role,
        organizationName: normalized.organizationName ?? existing?.organizationName,
        branchName: normalized.branchName ?? existing?.branchName,
        branchPhone: normalized.branchPhone ?? existing?.branchPhone,
        branchAddress: normalized.branchAddress ?? existing?.branchAddress,
        phone: normalized.phone ?? existing?.phone,
        organizationId: normalized.organizationId ?? existing?.organizationId,
        branchId: normalized.branchId ?? existing?.branchId
    });
}
function consumeAdminCreatedUserPlainPassword(email) {
    const key = email.trim().toLowerCase();
    const value = pendingByEmail.get(key);
    pendingByEmail.delete(key);
    return value;
}
}),
"[project]/lib/permissions.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Slugs de rôles, presets Better Auth (`adminAc`, `ownerAc`, …),
 * grilles métier pour les rôles d’organisation, et AC partagée pour `betterAuth`.
 */ __turbopack_context__.s([
    "ALL_ORG_ROLE_SLUGS",
    ()=>ALL_ORG_ROLE_SLUGS,
    "ALL_PERMISSIONS",
    ()=>ALL_PERMISSIONS,
    "APP_ROLE",
    ()=>APP_ROLE,
    "ATTENDANCE_KIOSK_ROLE_SLUGS",
    ()=>ATTENDANCE_KIOSK_ROLE_SLUGS,
    "ATTENDANCE_SCHOOL_REPORTS_ROLE_SLUGS",
    ()=>ATTENDANCE_SCHOOL_REPORTS_ROLE_SLUGS,
    "BRANCH_ROLE",
    ()=>BRANCH_ROLE,
    "ORGANIZATION_ROLE_GROUPS",
    ()=>ORGANIZATION_ROLE_GROUPS,
    "ORGANIZATION_ROLE_SLUGS",
    ()=>ORGANIZATION_ROLE_SLUGS,
    "ORG_ROLE",
    ()=>ORG_ROLE,
    "SCHOOL_HEAD_ORG_ROLES",
    ()=>SCHOOL_HEAD_ORG_ROLES,
    "STAFF_SELF_PAYROLL_ROLE_SLUGS",
    ()=>STAFF_SELF_PAYROLL_ROLE_SLUGS,
    "accessControlStatements",
    ()=>accessControlStatements,
    "applicationRoleStatements",
    ()=>applicationRoleStatements,
    "applicationRoles",
    ()=>applicationRoles,
    "authAccessControl",
    ()=>authAccessControl,
    "hasPlatformSupportPrivileges",
    ()=>hasPlatformSupportPrivileges,
    "isAppAdminRole",
    ()=>isAppAdminRole,
    "isOrganizationManagerAppRole",
    ()=>isOrganizationManagerAppRole,
    "isPlatformOwnerRole",
    ()=>isPlatformOwnerRole,
    "isPlatformSupportAppRole",
    ()=>isPlatformSupportAppRole,
    "organizationRoleStatements",
    ()=>organizationRoleStatements,
    "organizationRoles",
    ()=>organizationRoles
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$access$2f$access$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/better-auth/dist/plugins/access/access.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$admin$2f$access$2f$statement$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/better-auth/dist/plugins/admin/access/statement.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$access$2f$statement$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/better-auth/dist/plugins/organization/access/statement.mjs [app-route] (ecmascript)");
;
;
;
const APP_ROLE = {
    /** Propriétaire plateforme (root) : voit et gère toutes les organisations. */ OWNER: "owner",
    /** Gestionnaire d'organisation (compte applicatif) : CRU sur son organisation. */ ADMIN: "admin",
    USER: "user",
    PLATFORM_SUPPORT: "platform_support"
};
const BRANCH_ROLE = {
    DIRECTEUR: "directeur",
    RESPONSABLE: "responsable",
    MONITEUR: "moniteur",
    ACCUEIL: "accueil"
};
function isPlatformOwnerRole(role) {
    return role === APP_ROLE.OWNER;
}
function isAppAdminRole(role) {
    return role === APP_ROLE.ADMIN;
}
function isPlatformSupportAppRole(role) {
    return role === APP_ROLE.PLATFORM_SUPPORT;
}
function isOrganizationManagerAppRole(role) {
    return isPlatformOwnerRole(role) || isAppAdminRole(role);
}
function hasPlatformSupportPrivileges(role) {
    return isPlatformOwnerRole(role) || isAppAdminRole(role) || isPlatformSupportAppRole(role);
}
const ORG_ROLE = {
    OWNER: "owner",
    GESTIONNAIRE: "gestionnaire",
    /**
   * Agent / membre de bureau — pilotage large comme le gestionnaire,
   * **sans** finance ni notes.
   */ AGENT_BUREAU: "agent_bureau",
    /**
   * Chef d’établissement — alias secondaire/humanités de `directeur`.
   * Mêmes permissions (pédagogie + finance + RH).
   */ PREFET: "prefet",
    /**
   * Chef d’établissement — alias primaire de `prefet`.
   * Mêmes permissions (pédagogie + finance + RH).
   */ DIRECTEUR: "directeur",
    /**
   * Directeur des études : pilotage pédagogique (enseignants / enseignement),
   * sans finance ni CRUD RH personnel/parents.
   */ DIRECTEUR_ETUDES: "directeur_etudes",
    TEACHER: "teacher",
    SUPERVISEUR: "superviseur",
    CAISSIER: "caissier",
    STUDENT: "student",
    PARENT: "parent",
    SUPPORT: "support"
};
const SCHOOL_HEAD_ORG_ROLES = [
    ORG_ROLE.PREFET,
    ORG_ROLE.DIRECTEUR
];
const ALL_ORG_ROLE_SLUGS = [
    ORG_ROLE.OWNER,
    ORG_ROLE.GESTIONNAIRE,
    ORG_ROLE.AGENT_BUREAU,
    ORG_ROLE.PREFET,
    ORG_ROLE.DIRECTEUR,
    ORG_ROLE.DIRECTEUR_ETUDES,
    ORG_ROLE.TEACHER,
    ORG_ROLE.SUPERVISEUR,
    ORG_ROLE.CAISSIER,
    ORG_ROLE.STUDENT,
    ORG_ROLE.PARENT,
    ORG_ROLE.SUPPORT
];
const STAFF_SELF_PAYROLL_ROLE_SLUGS = [
    ORG_ROLE.AGENT_BUREAU,
    ORG_ROLE.PREFET,
    ORG_ROLE.DIRECTEUR,
    ORG_ROLE.DIRECTEUR_ETUDES,
    ORG_ROLE.TEACHER,
    ORG_ROLE.SUPERVISEUR,
    ORG_ROLE.CAISSIER,
    ORG_ROLE.SUPPORT
];
const ATTENDANCE_SCHOOL_REPORTS_ROLE_SLUGS = [
    ORG_ROLE.OWNER,
    ORG_ROLE.GESTIONNAIRE,
    ORG_ROLE.AGENT_BUREAU,
    ORG_ROLE.PREFET,
    ORG_ROLE.DIRECTEUR,
    ORG_ROLE.DIRECTEUR_ETUDES,
    ORG_ROLE.SUPERVISEUR
];
const ATTENDANCE_KIOSK_ROLE_SLUGS = [
    ORG_ROLE.OWNER,
    ORG_ROLE.PREFET,
    ORG_ROLE.DIRECTEUR,
    ORG_ROLE.DIRECTEUR_ETUDES
];
const accessControlStatements = {
    ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$admin$2f$access$2f$statement$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["defaultStatements"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$access$2f$statement$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["defaultStatements"],
    inscription: [
        "create",
        "read",
        "share",
        "update",
        "delete"
    ],
    member: [
        "create",
        "read",
        "update",
        "delete"
    ],
    branch: [
        "create",
        "read",
        "update",
        "delete"
    ],
    teacher: [
        "create",
        "read",
        "update",
        "delete"
    ],
    parent: [
        "create",
        "read",
        "update",
        "delete"
    ],
    personnel: [
        "create",
        "read",
        "update",
        "delete"
    ],
    schedule: [
        "create",
        "read",
        "update",
        "delete"
    ],
    /** Annuaire élèves (CRUD / lecture scoped). */ student: [
        "create",
        "read",
        "update",
        "delete"
    ],
    /** Paiement / caisse — `encaisser` = opération caisse. */ finance: [
        "create",
        "read",
        "update",
        "delete",
        "encaisser"
    ],
    /** Paie du personnel : consultation, calcul, validation et paiement. */ payroll: [
        "read",
        "compute",
        "validate",
        "pay"
    ],
    /** Journal des transactions (paiements / dépenses). */ transactions: [
        "create",
        "read",
        "update",
        "delete"
    ],
    /** Catalogue frais (affectation frais ↔ classe). */ fees: [
        "create",
        "read",
        "update",
        "delete"
    ],
    /** Affectations enseignant ↔ cours. */ teaching: [
        "create",
        "read",
        "update",
        "delete",
        "assign"
    ],
    attendance: [
        "create",
        "read",
        "update",
        "delete",
        "reports",
        "kiosk"
    ],
    notes: [
        "create",
        "read",
        "update",
        "delete"
    ],
    results: [
        "create",
        "read",
        "update",
        "delete"
    ],
    devoirs: [
        "create",
        "read",
        "update",
        "delete"
    ],
    library: [
        "create",
        "read",
        "update",
        "delete"
    ],
    fiches: [
        "create",
        "read",
        "update",
        "delete"
    ],
    ficheCentrale: [
        "create",
        "read",
        "update",
        "delete"
    ],
    /** Type « Fiche » (fiche de cotation) dans Notes — hors titulaire de classe. */ ficheCote: [
        "create",
        "read",
        "update",
        "delete"
    ],
    finalistes: [
        "create",
        "read",
        "update",
        "delete"
    ],
    documents: [
        "create",
        "read",
        "update",
        "delete"
    ],
    /** Catalogue cours. */ courses: [
        "create",
        "read",
        "update",
        "delete"
    ],
    /** Pondérations cours × option / niveau. */ ponderations: [
        "create",
        "read",
        "update",
        "delete"
    ],
    /** Vacations / créneaux horaires. */ vacation: [
        "create",
        "read",
        "update",
        "delete"
    ],
    sections: [
        "create",
        "read",
        "update",
        "delete"
    ],
    options: [
        "create",
        "read",
        "update",
        "delete"
    ],
    classe: [
        "create",
        "read",
        "update",
        "delete"
    ],
    /** Paramètres fins (sous-menus Settings). */ feeTypes: [
        "create",
        "read",
        "update",
        "delete"
    ],
    exchangeRates: [
        "create",
        "read",
        "update",
        "delete"
    ],
    publicCommunication: [
        "create",
        "read",
        "update",
        "delete"
    ],
    schoolCalendar: [
        "create",
        "read",
        "update",
        "delete"
    ],
    schoolYear: [
        "create",
        "read",
        "update",
        "delete"
    ],
    periods: [
        "create",
        "read",
        "update",
        "delete"
    ],
    structureCopy: [
        "create",
        "read",
        "update",
        "delete"
    ],
    settings: [
        "create",
        "read",
        "update",
        "delete"
    ],
    candidatures: [
        "create",
        "read",
        "update",
        "delete"
    ],
    platformSupport: [
        "create",
        "read",
        "update",
        "delete"
    ],
    organizationSupport: [
        "create",
        "read",
        "update",
        "delete"
    ],
    platformEscalation: [
        "create",
        "read",
        "update",
        "assign",
        "close"
    ],
    messaging: [
        "read",
        "send",
        "group",
        "manage"
    ]
};
const ORG_BUSINESS_RESOURCES = [
    "member",
    "branch",
    "teacher",
    "parent",
    "personnel",
    "schedule"
];
/** Modules scolaires hors RH « classique » (déclarés P1 — enforcement P6–P8). */ const SCHOOL_MODULE_RESOURCES = [
    "student",
    "teaching",
    "attendance",
    "notes",
    "results",
    "devoirs",
    "library",
    "fiches",
    "ficheCentrale",
    "ficheCote",
    "finalistes",
    "documents",
    "courses",
    "ponderations",
    "vacation",
    "sections",
    "options",
    "classe",
    "fees",
    "feeTypes",
    "exchangeRates",
    "publicCommunication",
    "schoolCalendar",
    "schoolYear",
    "periods",
    "structureCopy",
    "settings",
    "candidatures"
];
/**
 * Actions métier (membres, branches, pédagogie, inscription) sans droits
 * d’administration org Better Auth (organization / invitation / team / ac).
 */ function withBusinessActions(actions, options) {
    const actionSet = new Set(actions);
    const shape = {};
    for (const resource of ORG_BUSINESS_RESOURCES){
        shape[resource] = actions;
    }
    if (!options?.omitInscription) {
        const inscriptionActions = [];
        if (actionSet.has("create")) inscriptionActions.push("create");
        if (actionSet.has("read") || actionSet.has("create")) {
            inscriptionActions.push("read");
        }
        if (actionSet.has("read")) inscriptionActions.push("share");
        if (actionSet.has("update")) inscriptionActions.push("update");
        if (actionSet.has("delete")) inscriptionActions.push("delete");
        if (inscriptionActions.length > 0) {
            shape.inscription = [
                ...new Set(inscriptionActions)
            ];
        }
    }
    return shape;
}
/**
 * Pack modules scolaires (hors `finance`, gérée à part selon le rôle).
 */ function withSchoolModuleActions(actions, options) {
    const omit = new Set(options?.omit ?? []);
    const shape = {};
    for (const resource of SCHOOL_MODULE_RESOURCES){
        if (omit.has(resource)) continue;
        if (resource === "settings" && options?.settingsActions) {
            shape.settings = options.settingsActions;
            continue;
        }
        if (resource === "teaching" && options?.includeTeachingAssign) {
            shape.teaching = [
                ...actions,
                "assign"
            ];
            continue;
        }
        if (resource === "attendance" && actions.includes("read")) {
            const attendanceActions = [
                ...actions,
                "reports"
            ];
            if (options?.includeAttendanceKiosk) {
                attendanceActions.push("kiosk");
            }
            shape.attendance = [
                ...new Set(attendanceActions)
            ];
            continue;
        }
        shape[resource] = actions;
    }
    return shape;
}
/** Finance + paramètres établissement hors calendrier / communication / périodes. */ const LEADERSHIP_DEFAULT_OMIT = [
    "candidatures",
    "fees",
    "feeTypes",
    "exchangeRates",
    "schoolYear",
    "structureCopy",
    "settings"
];
function leadershipSchoolPreset(options) {
    return withSchoolModuleActions(CRU_ACTIONS, {
        includeTeachingAssign: true,
        includeAttendanceKiosk: true,
        omit: [
            ...LEADERSHIP_DEFAULT_OMIT
        ],
        ...options
    });
}
function leadershipBusinessPreset() {
    return withBusinessActions(CRU_ACTIONS, {
        omitInscription: true
    });
}
function withFinanceActions(actions, options) {
    const finance = options?.encaisser === false ? [
        ...actions
    ] : [
        ...actions,
        "encaisser"
    ];
    return {
        finance
    };
}
/**
 * Applique le même jeu d’actions CRUD sur les ressources métier org
 * et, quand applicable, sur les ressources Better Auth.
 */ function withActions(actions) {
    const actionSet = new Set(actions);
    const shape = {
        ...withBusinessActions(actions)
    };
    // Hard-delete d'organisation = APP_ROLE.OWNER uniquement (hors withActions).
    // Les rôles org peuvent update (ex. archiver via l'app) mais jamais organization:delete.
    const organizationActions = [];
    if (actionSet.has("update")) organizationActions.push("update");
    if (organizationActions.length > 0) {
        shape.organization = organizationActions;
    }
    if (actionSet.has("create") || actionSet.has("delete")) {
        const invitationActions = [];
        if (actionSet.has("create")) invitationActions.push("create");
        invitationActions.push("cancel");
        shape.invitation = invitationActions;
    }
    const teamActions = [];
    if (actionSet.has("create")) teamActions.push("create");
    if (actionSet.has("update")) teamActions.push("update");
    if (actionSet.has("delete")) teamActions.push("delete");
    if (teamActions.length > 0) {
        shape.team = teamActions;
    }
    const acActions = actions.filter((action)=>[
            "create",
            "read",
            "update",
            "delete"
        ].includes(action));
    if (acActions.length > 0) {
        shape.ac = acActions;
    }
    return shape;
}
const CRU_ACTIONS = [
    "create",
    "read",
    "update"
];
const CRUD_ACTIONS = [
    "create",
    "read",
    "update",
    "delete"
];
const READ_ACTIONS = [
    "read"
];
/** Personnel / enseignants : lire, envoyer, créer un groupe. */ const MESSAGING_STAFF = {
    messaging: [
        "read",
        "send",
        "group"
    ]
};
/** Propriétaire : + nettoyage / modération. */ const MESSAGING_OWNER = {
    messaging: [
        "read",
        "send",
        "group",
        "manage"
    ]
};
/** Paie complète : bulletin, détail, calcul, validation, paiement (matrice). */ const PAYROLL_FULL = {
    payroll: [
        "read",
        "compute",
        "validate",
        "pay"
    ]
};
const orgAdminWithoutDelete = {
    ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$access$2f$statement$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["adminAc"].statements,
    organization: [
        "update"
    ],
    member: [
        "create",
        "read",
        "update"
    ],
    invitation: [
        "create",
        "cancel"
    ],
    team: [
        "create",
        "update"
    ],
    ac: [
        "create",
        "read",
        "update"
    ]
};
const applicationRoleStatements = {
    [APP_ROLE.OWNER]: {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$admin$2f$access$2f$statement$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["adminAc"].statements,
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$access$2f$statement$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["adminAc"].statements,
        organization: [
            "update",
            "delete"
        ],
        schedule: [
            "create",
            "read",
            "update",
            "delete"
        ],
        platformSupport: [
            "create",
            "read",
            "update",
            "delete"
        ],
        organizationSupport: [
            "create",
            "read",
            "update",
            "delete"
        ],
        platformEscalation: [
            "create",
            "read",
            "update",
            "assign",
            "close"
        ],
        ...MESSAGING_OWNER
    },
    [APP_ROLE.ADMIN]: {
        ...orgAdminWithoutDelete,
        schedule: [
            "create",
            "read",
            "update"
        ],
        organizationSupport: [
            "create",
            "read",
            "update"
        ],
        platformEscalation: [
            "read"
        ],
        ...MESSAGING_STAFF
    },
    [APP_ROLE.PLATFORM_SUPPORT]: {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$access$2f$statement$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["adminAc"].statements,
        member: [
            "read"
        ],
        branch: [
            "read"
        ],
        platformSupport: [
            "read",
            "update"
        ],
        organizationSupport: [
            "read"
        ],
        platformEscalation: [
            "create",
            "read",
            "update",
            "assign",
            "close"
        ]
    },
    [APP_ROLE.USER]: {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$admin$2f$access$2f$statement$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["userAc"].statements
    }
};
const organizationRoleStatements = {
    [ORG_ROLE.OWNER]: {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$access$2f$statement$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ownerAc"].statements,
        ...withActions(CRUD_ACTIONS),
        ...withSchoolModuleActions(CRUD_ACTIONS, {
            includeTeachingAssign: true,
            includeAttendanceKiosk: true
        }),
        ...withFinanceActions(CRUD_ACTIONS),
        ...PAYROLL_FULL,
        transactions: [
            "create",
            "read",
            "update",
            "delete"
        ],
        // Propriétaire org : update/archive, pas de suppression physique (owner plateforme seul).
        organization: [
            "update"
        ],
        organizationSupport: [
            "create",
            "read",
            "update",
            "delete"
        ],
        platformEscalation: [
            "read"
        ],
        ...MESSAGING_OWNER
    },
    [ORG_ROLE.GESTIONNAIRE]: {
        // CRU : créer / lire / modifier / archiver. Jamais de suppression physique.
        ...withActions(CRU_ACTIONS),
        ...withSchoolModuleActions(CRU_ACTIONS, {
            includeTeachingAssign: true
        }),
        ...withFinanceActions(CRU_ACTIONS),
        ...PAYROLL_FULL,
        organizationSupport: [
            "create",
            "read",
            "update"
        ],
        platformEscalation: [
            "read"
        ],
        ...MESSAGING_STAFF
    },
    /**
   * Agent de bureau (membre de bureau) : comme le gestionnaire,
   * sans finance et sans notes.
   */ [ORG_ROLE.AGENT_BUREAU]: {
        ...withActions(CRU_ACTIONS),
        ...withSchoolModuleActions(CRU_ACTIONS, {
            includeTeachingAssign: true,
            omit: [
                "notes",
                "fees",
                "feeTypes",
                "exchangeRates"
            ]
        }),
        organizationSupport: [
            "create",
            "read",
            "update"
        ],
        platformEscalation: [
            "read"
        ],
        ...MESSAGING_STAFF
    },
    /**
   * Préfet / Directeur (chef d’établissement) : CRU pédagogie + RH.
   * Sans finance, inscription ni candidatures (octroi temporaire possible).
   * Paramètres par défaut : calendrier, communication publique, périodes.
   */ [ORG_ROLE.PREFET]: {
        ...leadershipBusinessPreset(),
        ...leadershipSchoolPreset(),
        ...MESSAGING_STAFF
    },
    [ORG_ROLE.DIRECTEUR]: {
        ...leadershipBusinessPreset(),
        ...leadershipSchoolPreset(),
        ...MESSAGING_STAFF
    },
    /**
   * Directeur des études : CRU pédagogique, RH lecture seule, enseignants lecture.
   * Sans finance, inscription ni candidatures (octroi temporaire possible).
   * Paramètres par défaut : calendrier, communication publique, périodes.
   */ [ORG_ROLE.DIRECTEUR_ETUDES]: {
        ...leadershipBusinessPreset(),
        ...leadershipSchoolPreset(),
        personnel: [
            "read"
        ],
        parent: [
            "read"
        ],
        teacher: [
            "read"
        ],
        ...MESSAGING_STAFF
    },
    [ORG_ROLE.TEACHER]: {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$access$2f$statement$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["memberAc"].statements,
        ac: [],
        attendance: [
            "create",
            "read",
            "update"
        ],
        notes: [
            "create",
            "read",
            "update"
        ],
        results: [
            "create",
            "read",
            "update"
        ],
        devoirs: [
            "create",
            "read",
            "update"
        ],
        library: [
            "create",
            "read",
            "update"
        ],
        ...MESSAGING_STAFF
    },
    [ORG_ROLE.SUPERVISEUR]: {
        ...withActions(CRUD_ACTIONS),
        ...withSchoolModuleActions(CRUD_ACTIONS, {
            includeTeachingAssign: true
        }),
        ...withFinanceActions(CRUD_ACTIONS),
        ...MESSAGING_STAFF
    },
    /**
   * Caissier : finance + inscription élèves (member:create pour comptes
   * parent/élève) + lecture annuaire. Pas de CRU sur schedule / personnel /
   * teacher / parent / branch.
   *
   * `finance` déclaré en P1 ; l’enforcement menus/actions bascule en P6–P8
   * (aujourd’hui encore helpers session).
   */ [ORG_ROLE.CAISSIER]: {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$access$2f$statement$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["memberAc"].statements,
        member: [
            "create",
            "read"
        ],
        inscription: [
            "create",
            "read",
            "share",
            "update"
        ],
        student: [
            "read"
        ],
        finance: [
            "create",
            "read",
            "update",
            "encaisser"
        ],
        fees: [
            "read"
        ],
        feeTypes: [
            "read"
        ],
        exchangeRates: [
            "read"
        ],
        ...MESSAGING_STAFF
    },
    [ORG_ROLE.STUDENT]: {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$access$2f$statement$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["memberAc"].statements,
        ...withActions(READ_ACTIONS),
        student: [
            "read"
        ],
        results: [
            "read"
        ],
        devoirs: [
            "create",
            "read"
        ],
        library: [
            "read"
        ],
        schedule: [
            "read"
        ],
        messaging: [
            "read",
            "send"
        ]
    },
    /**
   * Parent : lecture scoped (enfants) — résultats.
   * Pas d’annuaire RH / enseignement / horaire admin / inscription
   * (`withActions` ouvrait Utilisateurs + Enseignement via DAC).
   * Messagerie Klambo : read + send (inbox).
   */ [ORG_ROLE.PARENT]: {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$access$2f$statement$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["memberAc"].statements,
        ac: [],
        student: [
            "read"
        ],
        results: [
            "read"
        ],
        messaging: [
            "read",
            "send"
        ]
    },
    [ORG_ROLE.SUPPORT]: {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$access$2f$statement$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["memberAc"].statements,
        member: [
            "read"
        ],
        branch: [
            "read"
        ],
        organizationSupport: [
            "read"
        ],
        platformEscalation: [
            "create",
            "read"
        ],
        ...MESSAGING_STAFF
    }
};
const authAccessControl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$access$2f$access$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createAccessControl"])(accessControlStatements);
function rolesFromStatements(defs) {
    return Object.fromEntries(Object.entries(defs).map(([role, statements])=>[
            role,
            authAccessControl.newRole(statements)
        ]));
}
const applicationRoles = rolesFromStatements(applicationRoleStatements);
const organizationRoles = rolesFromStatements(organizationRoleStatements);
const PERMISSION_GROUPS = Object.entries(accessControlStatements).map(([resource, actions])=>[
        resource,
        actions.map(String)
    ]);
const ALL_PERMISSIONS = PERMISSION_GROUPS.flatMap(([resource, actions])=>actions.map((action)=>`${resource}:${action}`));
const ORGANIZATION_ROLE_SLUGS = Object.keys(organizationRoles);
const ORGANIZATION_ROLE_GROUPS = [
    {
        id: "management",
        label: "Gestion de l'organisation",
        description: "Gestion complete de l'organisation. Seul le owner plateforme peut supprimer une organisation ; le proprietaire peut l'archiver.",
        slugs: [
            ORG_ROLE.OWNER,
            ORG_ROLE.GESTIONNAIRE,
            ORG_ROLE.AGENT_BUREAU,
            ORG_ROLE.PREFET,
            ORG_ROLE.DIRECTEUR,
            ORG_ROLE.DIRECTEUR_ETUDES,
            ORG_ROLE.SUPERVISEUR
        ]
    },
    {
        id: "branch",
        label: "Acces branche",
        description: "Acces limite a la branche assignee. Lecture ou creation selon le role.",
        slugs: [
            ORG_ROLE.TEACHER,
            ORG_ROLE.CAISSIER,
            ORG_ROLE.PARENT,
            ORG_ROLE.STUDENT
        ]
    },
    {
        id: "support",
        label: "Support etablissement",
        description: "Lecture des membres et branches, gestion des tickets support.",
        slugs: [
            ORG_ROLE.SUPPORT
        ]
    }
];
;
}),
"[project]/lib/invitations/config.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "DEFAULT_INVITATION_EXPIRES_IN_DAYS",
    ()=>DEFAULT_INVITATION_EXPIRES_IN_DAYS,
    "DEFAULT_ORGANIZATION_INVITATIONS_CONFIG",
    ()=>DEFAULT_ORGANIZATION_INVITATIONS_CONFIG,
    "getOrganizationInvitationsConfig",
    ()=>getOrganizationInvitationsConfig,
    "invitationExpiresAtFromConfig",
    ()=>invitationExpiresAtFromConfig,
    "isInvitableRole",
    ()=>isInvitableRole,
    "organizationInvitationsConfigSchema",
    ()=>organizationInvitationsConfigSchema,
    "parseOrganizationInvitationsConfig",
    ()=>parseOrganizationInvitationsConfig,
    "parseOrganizationMetadata",
    ()=>parseOrganizationMetadata,
    "setOrganizationInvitationsConfig",
    ()=>setOrganizationInvitationsConfig,
    "stringifyOrganizationMetadata",
    ()=>stringifyOrganizationMetadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-route] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
const DEFAULT_INVITATION_EXPIRES_IN_DAYS = 7;
const organizationInvitationsConfigSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    enabled: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].boolean().default(false),
    /** Accepter un user déjà membre d'une autre org (données toujours isolées). */ allowMultiOrg: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].boolean().default(true),
    expiresInDays: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().int().min(1).max(30).default(DEFAULT_INVITATION_EXPIRES_IN_DAYS),
    invitableRoles: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string()).default([
        ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ALL_ORG_ROLE_SLUGS"]
    ])
});
const DEFAULT_ORGANIZATION_INVITATIONS_CONFIG = organizationInvitationsConfigSchema.parse({});
function parseOrganizationMetadata(raw) {
    if (!raw?.trim()) return {};
    try {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
            return parsed;
        }
    } catch  {
    // ignore invalid metadata
    }
    return {};
}
function stringifyOrganizationMetadata(metadata) {
    return JSON.stringify(metadata);
}
function parseOrganizationInvitationsConfig(raw) {
    const metadata = parseOrganizationMetadata(raw);
    const parsed = organizationInvitationsConfigSchema.safeParse(metadata.invitations ?? {});
    if (!parsed.success) {
        return DEFAULT_ORGANIZATION_INVITATIONS_CONFIG;
    }
    const invitableRoles = parsed.data.invitableRoles.filter((role)=>/^[a-z][a-z0-9_]*$/.test(role));
    return {
        ...parsed.data,
        invitableRoles: invitableRoles.length > 0 ? invitableRoles : [
            ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ALL_ORG_ROLE_SLUGS"]
        ]
    };
}
async function getOrganizationInvitationsConfig(organizationId) {
    const organization = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organization.findUnique({
        where: {
            id: organizationId
        },
        select: {
            metadata: true
        }
    });
    return parseOrganizationInvitationsConfig(organization?.metadata);
}
async function setOrganizationInvitationsConfig(organizationId, next) {
    const organization = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organization.findUnique({
        where: {
            id: organizationId
        },
        select: {
            metadata: true
        }
    });
    if (!organization) {
        throw new Error("Organisation introuvable.");
    }
    const config = organizationInvitationsConfigSchema.parse(next);
    const metadata = parseOrganizationMetadata(organization.metadata);
    metadata.invitations = {
        enabled: config.enabled,
        allowMultiOrg: config.allowMultiOrg,
        expiresInDays: config.expiresInDays,
        invitableRoles: config.invitableRoles
    };
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organization.update({
        where: {
            id: organizationId
        },
        data: {
            metadata: stringifyOrganizationMetadata(metadata)
        }
    });
    return config;
}
function invitationExpiresAtFromConfig(config, from = new Date()) {
    const days = config.expiresInDays || DEFAULT_INVITATION_EXPIRES_IN_DAYS;
    return new Date(from.getTime() + days * 24 * 60 * 60 * 1000);
}
function isInvitableRole(role, config) {
    return config.invitableRoles.includes(role);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/auth/org-role-permission-shared.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "completePermissionMatrix",
    ()=>completePermissionMatrix,
    "getStatementsForRole",
    ()=>getStatementsForRole,
    "parseOrganizationRolePermission",
    ()=>parseOrganizationRolePermission,
    "roleStatementsMapToRecord",
    ()=>roleStatementsMapToRecord,
    "seedStatementsForRole",
    ()=>seedStatementsForRole,
    "statementsMapFromSession",
    ()=>statementsMapFromSession
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-route] (ecmascript)");
;
function parseOrganizationRolePermission(raw) {
    if (!raw?.trim()) return {};
    try {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
            return {};
        }
        const out = {};
        for (const [key, value] of Object.entries(parsed)){
            if (Array.isArray(value)) {
                out[key] = value.map(String);
            }
        }
        return out;
    } catch  {
        return {};
    }
}
function completePermissionMatrix(input) {
    const catalog = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["accessControlStatements"];
    const out = {};
    for (const [resource, allowed] of Object.entries(catalog)){
        const allowSet = new Set(allowed.map(String));
        out[resource] = [
            ...new Set((input[resource] ?? []).map(String))
        ].filter((action)=>allowSet.has(action));
    }
    return out;
}
function roleStatementsMapToRecord(map) {
    const out = {};
    for (const [slug, statements] of map){
        const rec = {};
        for (const [key, value] of Object.entries(statements)){
            rec[key] = value ? [
                ...value
            ].map(String) : [];
        }
        out[slug] = rec;
    }
    return out;
}
function seedStatementsForRole(slug) {
    const org = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["organizationRoleStatements"][slug];
    if (org) return org;
    return null;
}
function statementsMapFromSession(session) {
    const org = session?.organization;
    const raw = org?.rolePermissions;
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    return new Map(Object.entries(raw));
}
function getStatementsForRole(slug, roleStatements) {
    const fromDb = roleStatements?.get(slug);
    if (roleStatements) {
        // Matrice dynamique (DB / session) : jamais de fusion avec le seed statique.
        return fromDb ?? null;
    }
    return seedStatementsForRole(slug);
}
}),
"[project]/lib/org/role-presets.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Métadonnées seed des presets OrganizationRole (P2).
 * Les statements viennent de `organizationRoleStatements` (source code).
 */ __turbopack_context__.s([
    "getOrgRolePresetPermissionJson",
    ()=>getOrgRolePresetPermissionJson,
    "getOrgRolePresetSeedRows",
    ()=>getOrgRolePresetSeedRows,
    "listOrgRolePresetMetas",
    ()=>listOrgRolePresetMetas
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/org-role-permission-shared.ts [app-route] (ecmascript)");
;
;
const PRESET_META = {
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER]: {
        label: "Propriétaire",
        description: "Contrôle total de l'organisation (hors suppression plateforme).",
        isSystem: true,
        sortOrder: 0,
        locked: true
    },
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE]: {
        label: "Gestionnaire",
        description: "CRU métier + paie complète + support ; pas de suppression physique.",
        isSystem: true,
        sortOrder: 10,
        locked: false
    },
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU]: {
        label: "Agent de bureau",
        description: "Comme le gestionnaire : tous les cycles et l'annuaire, sans finance ni notes.",
        isSystem: true,
        sortOrder: 15,
        locked: false
    },
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET]: {
        label: "Préfet",
        description: "Chef d'établissement — pédagogie et RH ; paramètres par défaut : calendrier, communication publique, périodes.",
        isSystem: true,
        sortOrder: 20,
        locked: false
    },
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR]: {
        label: "Directeur",
        description: "Chef d'établissement (primaire) — pédagogie et RH ; paramètres par défaut : calendrier, communication publique, périodes.",
        isSystem: true,
        sortOrder: 21,
        locked: false
    },
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES]: {
        label: "Directeur des études",
        description: "Pilotage pédagogique ; RH lecture ; paramètres par défaut : calendrier, communication publique, périodes.",
        isSystem: true,
        sortOrder: 30,
        locked: false
    },
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR]: {
        label: "Superviseur",
        description: "CRUD large sur les modules scolaires.",
        isSystem: true,
        sortOrder: 40,
        locked: false
    },
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER]: {
        label: "Enseignant",
        description: "Notes, devoirs, bibliothèque et pointage de ses classes / élèves — sans rapports ni historique des collègues (matrice : Présences · Rapports & historique).",
        isSystem: true,
        sortOrder: 50,
        locked: false
    },
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER]: {
        label: "Caissier",
        description: "Paiements + inscriptions ; pas de notes ni RH write.",
        isSystem: true,
        sortOrder: 60,
        locked: false
    },
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PARENT]: {
        label: "Parent",
        description: "Suivi des enfants (résultats, fiche) + messagerie Klambo — sans Enseignement ni Utilisateurs RH.",
        isSystem: true,
        sortOrder: 70,
        locked: false
    },
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT]: {
        label: "Élève",
        description: "Lecture scoped (soi) — résultats, devoirs, bibliothèque + messagerie Klambo.",
        isSystem: true,
        sortOrder: 80,
        locked: false
    },
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPPORT]: {
        label: "Support",
        description: "Tickets établissement ; pas finance ni notes.",
        isSystem: true,
        sortOrder: 90,
        locked: false
    }
};
function listOrgRolePresetMetas() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ALL_ORG_ROLE_SLUGS"].map((slug)=>{
        const meta = PRESET_META[slug];
        if (!meta) {
            return {
                slug,
                label: slug,
                description: "",
                isSystem: true,
                sortOrder: 999,
                locked: false
            };
        }
        return {
            slug,
            ...meta
        };
    }).sort((a, b)=>a.sortOrder - b.sortOrder);
}
function getOrgRolePresetPermissionJson(slug) {
    const statements = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["organizationRoleStatements"][slug] ?? {};
    const asRecord = {};
    for (const [key, value] of Object.entries(statements)){
        asRecord[key] = [
            ...value ?? []
        ].map(String);
    }
    return JSON.stringify((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["completePermissionMatrix"])(asRecord));
}
function getOrgRolePresetSeedRows() {
    return listOrgRolePresetMetas().map((meta)=>({
            ...meta,
            permission: getOrgRolePresetPermissionJson(meta.slug)
        }));
}
}),
"[project]/lib/auth/seed-organization-roles.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

/**
 * P2 — Upsert des presets OrganizationRole par organisation.
 * Remplace le clear agressif des overrides (migrate-organization-roles).
 */ __turbopack_context__.s([
    "ensureAttendanceKiosk",
    ()=>ensureAttendanceKiosk,
    "ensureAttendanceSchoolReports",
    ()=>ensureAttendanceSchoolReports,
    "ensureMessagingForAllRoles",
    ()=>ensureMessagingForAllRoles,
    "ensureStaffSelfPayrollRead",
    ()=>ensureStaffSelfPayrollRead,
    "formatSeedOrganizationRolesReport",
    ()=>formatSeedOrganizationRolesReport,
    "seedOrganizationRolePresets",
    ()=>seedOrganizationRolePresets,
    "syncPayrollPrivilegeDefaults",
    ()=>syncPayrollPrivilegeDefaults,
    "syncStaleLeadershipRolePresets",
    ()=>syncStaleLeadershipRolePresets,
    "syncStaleParentRolePreset",
    ()=>syncStaleParentRolePreset,
    "syncStaleTeacherRolePreset",
    ()=>syncStaleTeacherRolePreset
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2f$role$2d$presets$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/org/role-presets.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/org-role-permission-shared.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
const LEADERSHIP_ROLE_SLUGS = [
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES
];
function parsePermissionJson(raw) {
    if (!raw?.trim()) return {};
    try {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
        const out = {};
        for (const [key, value] of Object.entries(parsed)){
            if (Array.isArray(value)) out[key] = value.map(String);
        }
        return out;
    } catch  {
        return {};
    }
}
/** Ancien preset leadership : finance / inscription, ou trop / trop peu de paramètres établissement. */ function isStaleLeadershipPermission(permission) {
    return (permission.inscription?.length ?? 0) > 0 || (permission.candidatures?.length ?? 0) > 0 || (permission.finance?.length ?? 0) > 0 || (permission.fees?.length ?? 0) > 0 || (permission.schoolYear?.length ?? 0) > 0 || (permission.structureCopy?.length ?? 0) > 0 || (permission.settings?.length ?? 0) > 0 || lacksLeadershipDefaultSettings(permission);
}
function lacksLeadershipDefaultSettings(permission) {
    return (permission.schoolCalendar?.length ?? 0) === 0 || (permission.publicCommunication?.length ?? 0) === 0 || (permission.periods?.length ?? 0) === 0;
}
/** Ancien preset directeur des études : CRUD enseignants, ou trop / trop peu de paramètres. */ function isStaleDirecteurEtudesPermission(permission) {
    const teacher = permission.teacher ?? [];
    if (teacher.includes("create") || teacher.includes("update") || teacher.includes("delete")) {
        return true;
    }
    return isStaleLeadershipPermission(permission);
}
function isStaleLeadershipRolePermission(role, permission) {
    if (role === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES) {
        return isStaleDirecteurEtudesPermission(permission);
    }
    return isStaleLeadershipPermission(permission);
}
async function syncStaleLeadershipRolePresets(organizationId) {
    const seedBySlug = new Map((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2f$role$2d$presets$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getOrgRolePresetSeedRows"])().filter((row)=>LEADERSHIP_ROLE_SLUGS.includes(row.slug)).map((row)=>[
            row.slug,
            row.permission
        ]));
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organizationRole.findMany({
        where: {
            organizationId,
            role: {
                in: [
                    ...LEADERSHIP_ROLE_SLUGS
                ]
            },
            isSystem: true
        },
        select: {
            id: true,
            role: true,
            permission: true
        }
    });
    let updated = 0;
    for (const row of rows){
        const permission = parsePermissionJson(row.permission);
        const next = seedBySlug.get(row.role);
        if (!next || !isStaleLeadershipRolePermission(row.role, permission)) continue;
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organizationRole.update({
            where: {
                id: row.id
            },
            data: {
                permission: next
            }
        });
        updated += 1;
    }
    return updated;
}
/** Ancien preset enseignant : withActions + teaching/annuaire. */ function hasOldTeacherDirectory(permission) {
    return (permission.teacher?.includes("create") ?? false) && (permission.personnel?.includes("create") ?? false) && (permission.teaching?.includes("read") ?? false);
}
/** `memberAc` laissait ac:read → menu Paramètres · Rôles & privilèges. */ function teacherHasLeftoverRolesMenu(permission) {
    return (permission.ac?.includes("read") ?? false) && (permission.notes?.includes("create") ?? false);
}
async function syncStaleTeacherRolePreset(organizationId) {
    const seed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2f$role$2d$presets$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getOrgRolePresetSeedRows"])().find((row)=>row.slug === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER);
    if (!seed) return 0;
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organizationRole.findMany({
        where: {
            organizationId,
            role: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
            isSystem: true
        },
        select: {
            id: true,
            permission: true
        }
    });
    let updated = 0;
    for (const row of rows){
        const permission = parsePermissionJson(row.permission);
        const oldDirectory = hasOldTeacherDirectory(permission);
        const leftoverAc = teacherHasLeftoverRolesMenu(permission);
        if (!oldDirectory && !leftoverAc) continue;
        const nextPermission = oldDirectory ? seed.permission : JSON.stringify((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["completePermissionMatrix"])({
            ...permission,
            ac: []
        }));
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organizationRole.update({
            where: {
                id: row.id
            },
            data: {
                permission: nextPermission
            }
        });
        updated += 1;
    }
    return updated;
}
/** Ancien preset parent : `withActions(READ)` ouvrait RH / enseignement / inscription. */ function hasOldParentBroadRead(permission) {
    return (permission.teacher?.includes("read") ?? false) || (permission.personnel?.includes("read") ?? false) || (permission.teaching?.includes("read") ?? false) || (permission.ac?.includes("read") ?? false) || (permission.inscription?.includes("read") ?? false) || (permission.schedule?.includes("read") ?? false);
}
async function syncStaleParentRolePreset(organizationId) {
    const seed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2f$role$2d$presets$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getOrgRolePresetSeedRows"])().find((row)=>row.slug === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PARENT);
    if (!seed) return 0;
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organizationRole.findMany({
        where: {
            organizationId,
            role: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PARENT,
            isSystem: true
        },
        select: {
            id: true,
            permission: true
        }
    });
    let updated = 0;
    for (const row of rows){
        const permission = parsePermissionJson(row.permission);
        if (!hasOldParentBroadRead(permission)) continue;
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organizationRole.update({
            where: {
                id: row.id
            },
            data: {
                permission: seed.permission
            }
        });
        updated += 1;
    }
    return updated;
}
async function syncPayrollPrivilegeDefaults(organizationId) {
    const fullActions = [
        "read",
        "compute",
        "validate",
        "pay"
    ];
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organizationRole.findMany({
        where: {
            organizationId,
            role: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
            isSystem: true
        },
        select: {
            id: true,
            permission: true
        }
    });
    let updated = 0;
    for (const row of rows){
        const permission = parsePermissionJson(row.permission);
        const payroll = [
            ...new Set((permission.payroll ?? []).map(String))
        ];
        const onlyRead = payroll.length === 1 && payroll[0] === "read";
        if (!onlyRead) continue;
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organizationRole.update({
            where: {
                id: row.id
            },
            data: {
                permission: JSON.stringify((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["completePermissionMatrix"])({
                    ...permission,
                    payroll: fullActions
                }))
            }
        });
        updated += 1;
    }
    return updated;
}
async function ensureStaffSelfPayrollRead(organizationId) {
    return syncPayrollPrivilegeDefaults(organizationId);
}
async function ensureAttendanceSchoolReports(organizationId) {
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organizationRole.findMany({
        where: {
            organizationId,
            role: {
                in: [
                    ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ATTENDANCE_SCHOOL_REPORTS_ROLE_SLUGS"]
                ]
            },
            isSystem: true
        },
        select: {
            id: true,
            permission: true
        }
    });
    let updated = 0;
    for (const row of rows){
        const permission = parsePermissionJson(row.permission);
        const attendance = new Set(permission.attendance ?? []);
        if (!attendance.has("read") || attendance.has("reports")) continue;
        attendance.add("reports");
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organizationRole.update({
            where: {
                id: row.id
            },
            data: {
                permission: JSON.stringify((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["completePermissionMatrix"])({
                    ...permission,
                    attendance: [
                        ...attendance
                    ]
                }))
            }
        });
        updated += 1;
    }
    return updated;
}
async function ensureAttendanceKiosk(organizationId) {
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organizationRole.findMany({
        where: {
            organizationId,
            role: {
                in: [
                    ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ATTENDANCE_KIOSK_ROLE_SLUGS"]
                ]
            },
            isSystem: true
        },
        select: {
            id: true,
            permission: true
        }
    });
    let updated = 0;
    for (const row of rows){
        const permission = parsePermissionJson(row.permission);
        const attendance = new Set(permission.attendance ?? []);
        if (attendance.has("kiosk")) continue;
        attendance.add("kiosk");
        if (!attendance.has("read")) attendance.add("read");
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organizationRole.update({
            where: {
                id: row.id
            },
            data: {
                permission: JSON.stringify((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["completePermissionMatrix"])({
                    ...permission,
                    attendance: [
                        ...attendance
                    ]
                }))
            }
        });
        updated += 1;
    }
    return updated;
}
async function ensureMessagingForAllRoles(organizationId) {
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organizationRole.findMany({
        where: {
            organizationId,
            isSystem: true
        },
        select: {
            id: true,
            role: true,
            permission: true
        }
    });
    let updated = 0;
    for (const row of rows){
        const permission = parsePermissionJson(row.permission);
        const messaging = new Set(permission.messaging ?? []);
        if (messaging.has("read") && messaging.has("send")) continue;
        messaging.add("read");
        messaging.add("send");
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organizationRole.update({
            where: {
                id: row.id
            },
            data: {
                permission: JSON.stringify((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["completePermissionMatrix"])({
                    ...permission,
                    messaging: [
                        ...messaging
                    ]
                }))
            }
        });
        updated += 1;
    }
    return updated;
}
async function seedOrganizationRolePresets(options = {}) {
    const dryRun = Boolean(options.dryRun);
    const resetPermissions = Boolean(options.resetPermissions);
    const seedRows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2f$role$2d$presets$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getOrgRolePresetSeedRows"])();
    const presetSlugs = new Set(seedRows.map((r)=>r.slug));
    const organizations = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organization.findMany({
        where: options.organizationId ? {
            id: options.organizationId
        } : undefined,
        select: {
            id: true
        }
    });
    let created = 0;
    let updatedMeta = 0;
    let resetPermission = 0;
    let skippedCustom = 0;
    for (const org of organizations){
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organizationRole.findMany({
            where: {
                organizationId: org.id
            },
            select: {
                id: true,
                role: true,
                permission: true,
                label: true,
                description: true,
                isSystem: true,
                sortOrder: true
            }
        });
        const byRole = new Map(existing.map((row)=>[
                row.role,
                row
            ]));
        for (const row of existing){
            if (!presetSlugs.has(row.role) && !row.isSystem) {
                skippedCustom += 1;
            }
        }
        for (const seed of seedRows){
            const current = byRole.get(seed.slug);
            if (!current) {
                created += 1;
                if (!dryRun) {
                    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organizationRole.create({
                        data: {
                            id: (0, __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["randomUUID"])(),
                            organizationId: org.id,
                            role: seed.slug,
                            permission: seed.permission,
                            label: seed.label,
                            description: seed.description,
                            isSystem: seed.isSystem,
                            sortOrder: seed.sortOrder
                        }
                    });
                }
                continue;
            }
            const metaChanged = current.label !== seed.label || current.description !== seed.description || current.isSystem !== seed.isSystem || current.sortOrder !== seed.sortOrder;
            const shouldResetPermission = resetPermissions || !current.permission?.trim();
            if (!metaChanged && !shouldResetPermission) continue;
            if (metaChanged) updatedMeta += 1;
            if (shouldResetPermission) resetPermission += 1;
            if (!dryRun) {
                await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organizationRole.update({
                    where: {
                        id: current.id
                    },
                    data: {
                        label: seed.label,
                        description: seed.description,
                        isSystem: seed.isSystem,
                        sortOrder: seed.sortOrder,
                        ...shouldResetPermission ? {
                            permission: seed.permission
                        } : {}
                    }
                });
            }
        }
    }
    return {
        dryRun,
        resetPermissions,
        organizationsVisited: organizations.length,
        created,
        updatedMeta,
        resetPermission,
        skippedCustom
    };
}
function formatSeedOrganizationRolesReport(report) {
    return [
        `Orgs: ${report.organizationsVisited}`,
        `Créés: ${report.created}`,
        `Meta MAJ: ${report.updatedMeta}`,
        `Permissions reset: ${report.resetPermission}`,
        `Customs ignorés: ${report.skippedCustom}`,
        report.dryRun ? "(dry-run)" : ""
    ].filter(Boolean).join(" · ");
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/auth/org-role-permissions-load.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "fetchOrganizationRoleStatements",
    ()=>fetchOrganizationRoleStatements
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$seed$2d$organization$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/seed-organization-roles.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/org-role-permission-shared.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$seed$2d$organization$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$seed$2d$organization$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
async function fetchOrganizationRoleStatements(organizationId) {
    const count = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organizationRole.count({
        where: {
            organizationId
        }
    });
    if (count === 0) {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$seed$2d$organization$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["seedOrganizationRolePresets"])({
            organizationId,
            resetPermissions: false
        });
    } else {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$seed$2d$organization$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["syncStaleLeadershipRolePresets"])(organizationId);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$seed$2d$organization$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["syncStaleTeacherRolePreset"])(organizationId);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$seed$2d$organization$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["syncStaleParentRolePreset"])(organizationId);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$seed$2d$organization$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["syncPayrollPrivilegeDefaults"])(organizationId);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$seed$2d$organization$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ensureAttendanceSchoolReports"])(organizationId);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$seed$2d$organization$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ensureAttendanceKiosk"])(organizationId);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$seed$2d$organization$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ensureMessagingForAllRoles"])(organizationId);
    }
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organizationRole.findMany({
        where: {
            organizationId
        },
        select: {
            role: true,
            permission: true
        }
    });
    const map = new Map();
    for (const row of rows){
        map.set(row.role, (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseOrganizationRolePermission"])(row.permission));
    }
    return map;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/auth/org-membership.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "assertUserCanAcceptOrganizationInvitation",
    ()=>assertUserCanAcceptOrganizationInvitation,
    "assertUserCanJoinOrganization",
    ()=>assertUserCanJoinOrganization,
    "countUserOrganizations",
    ()=>countUserOrganizations,
    "getOrganizationMembership",
    ()=>getOrganizationMembership,
    "getSessionOrganizationContext",
    ()=>getSessionOrganizationContext,
    "getUserOrganizationMembership",
    ()=>getUserOrganizationMembership,
    "listAccessibleOrganizationMemberships",
    ()=>listAccessibleOrganizationMemberships,
    "userBelongsToAnotherOrganization",
    ()=>userBelongsToAnotherOrganization
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$invitations$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/invitations/config.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2d$load$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/org-role-permissions-load.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/org-role-permission-shared.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$invitations$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2d$load$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$invitations$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2d$load$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
const SINGLE_ORG_MESSAGE = "Un utilisateur ne peut appartenir qu'à une seule organisation.";
async function countUserOrganizations(userId) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.count({
        where: {
            userId,
            isArchived: false
        }
    });
}
async function userBelongsToAnotherOrganization(userId, organizationId) {
    const other = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
        where: {
            userId,
            organizationId: {
                not: organizationId
            },
            isArchived: false
        },
        select: {
            id: true
        }
    });
    return other !== null;
}
async function assertUserCanJoinOrganization(userId, organizationId) {
    if (await userBelongsToAnotherOrganization(userId, organizationId)) {
        throw new Error(SINGLE_ORG_MESSAGE);
    }
}
async function assertUserCanAcceptOrganizationInvitation(userId, organizationId) {
    const belongsElsewhere = await userBelongsToAnotherOrganization(userId, organizationId);
    if (!belongsElsewhere) return;
    const config = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$invitations$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getOrganizationInvitationsConfig"])(organizationId);
    if (config.enabled && config.allowMultiOrg) return;
    throw new Error(SINGLE_ORG_MESSAGE);
}
async function listAccessibleOrganizationMemberships(userId) {
    const memberships = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.findMany({
        where: {
            userId,
            isArchived: false,
            organization: {
                isArchived: false
            }
        },
        select: {
            organizationId: true,
            role: true,
            organization: {
                select: {
                    name: true,
                    slug: true
                }
            }
        },
        orderBy: {
            createdAt: "asc"
        }
    });
    return memberships.map((membership)=>({
            organizationId: membership.organizationId,
            role: membership.role,
            organizationName: membership.organization.name,
            organizationSlug: membership.organization.slug
        }));
}
async function getOrganizationMembership(userId, organizationId) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
        where: {
            userId,
            organizationId,
            isArchived: false,
            organization: {
                isArchived: false
            }
        },
        select: {
            organizationId: true,
            role: true
        }
    });
}
async function getUserOrganizationMembership(userId) {
    const membership = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
        where: {
            userId,
            isArchived: false,
            organization: {
                isArchived: false
            }
        },
        select: {
            organizationId: true,
            role: true
        },
        orderBy: {
            createdAt: "asc"
        }
    });
    return membership;
}
async function getSessionOrganizationContext(userId, activeOrganizationId, appRole) {
    // Owner plateforme : peut activer n’importe quelle org sans row Member.
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(appRole) && activeOrganizationId) {
        const organization = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organization.findUnique({
            where: {
                id: activeOrganizationId
            },
            select: {
                id: true,
                name: true
            }
        });
        if (organization) {
            return withRolePermissions({
                id: organization.id,
                name: organization.name,
                role: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER
            });
        }
    }
    if (activeOrganizationId) {
        const member = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
            where: {
                userId,
                organizationId: activeOrganizationId,
                isArchived: false,
                organization: {
                    isArchived: false
                }
            },
            select: {
                role: true,
                organizationId: true,
                organization: {
                    select: {
                        name: true
                    }
                }
            }
        });
        if (member) {
            return withRolePermissions({
                id: member.organizationId,
                name: member.organization.name,
                role: member.role
            });
        }
    }
    const member = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
        where: {
            userId,
            isArchived: false,
            organization: {
                isArchived: false
            }
        },
        select: {
            role: true,
            organizationId: true,
            organization: {
                select: {
                    name: true
                }
            }
        },
        orderBy: {
            createdAt: "asc"
        }
    });
    if (!member) return null;
    return withRolePermissions({
        id: member.organizationId,
        name: member.organization.name,
        role: member.role
    });
}
async function withRolePermissions(organization) {
    const map = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2d$load$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchOrganizationRoleStatements"])(organization.id);
    return {
        ...organization,
        rolePermissions: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["roleStatementsMapToRecord"])(map)
    };
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/email/deliverable-mailbox.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Les adresses @klambocore.com générées à l'inscription (élève/parent)
 * sont des identifiants de connexion, pas des boîtes mail. N'envoyer du SMTP
 * que vers les deux boîtes réelles, sinon Zoho/Gmail suspend le compte
 * (rebonds = activité « spam »).
 */ __turbopack_context__.s([
    "isDeliverableMailbox",
    ()=>isDeliverableMailbox
]);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REAL_KLAMBOCORE_MAILBOXES = [
    "contact@klambocore.com",
    "kilem@klambocore.com"
];
/** Identifiants RH générés : student.prenom.n@gmail.com, etc. */ const GENERATED_GMAIL_RE = /^(student|parent|teacher|personnel)\.[^@]+@gmail\.com$/i;
const BLOCKED_DOMAINS = new Set([
    "exemple.com",
    "example.com",
    "example.org",
    "example.net",
    "example.fr",
    "demoinbox.net",
    "test.com",
    "invalid",
    "localhost",
    "mailinator.com",
    "guerrillamail.com",
    "yopmail.com",
    "tempmail.com"
]);
const BLOCKED_TLDS = new Set([
    "test",
    "invalid",
    "example",
    "localhost"
]);
function normalizeEmail(email) {
    return email.trim().toLowerCase();
}
function extraAllowlistedMailboxes() {
    const raw = [
        process.env.SMTP_USER,
        process.env.CONTACT_EMAIL,
        process.env.KLAMBOCORE_MAILBOX_ALLOWLIST
    ].filter((value)=>Boolean(value?.trim())).join(",");
    return raw.split(",").map((part)=>normalizeEmail(part)).filter(Boolean);
}
function isDeliverableMailbox(email) {
    const value = email?.trim() ?? "";
    if (!EMAIL_RE.test(value)) return false;
    const normalized = normalizeEmail(value);
    const domain = normalized.split("@")[1] ?? "";
    if (domain.endsWith(".local")) return false;
    if (BLOCKED_DOMAINS.has(domain)) return false;
    const tld = domain.split(".").pop() ?? "";
    if (BLOCKED_TLDS.has(tld)) return false;
    if (domain === "klambocore.com") {
        const allowlist = new Set([
            ...REAL_KLAMBOCORE_MAILBOXES,
            ...extraAllowlistedMailboxes()
        ]);
        return allowlist.has(normalized);
    }
    if (GENERATED_GMAIL_RE.test(normalized)) return false;
    return true;
}
}),
"[project]/lib/email/email-logo.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "KLAMBOCORE_EMAIL_LOGO_CID",
    ()=>KLAMBOCORE_EMAIL_LOGO_CID,
    "buildKlambocoreEmailLogoAttachment",
    ()=>buildKlambocoreEmailLogoAttachment,
    "getKlambocoreEmailLogoSrc",
    ()=>getKlambocoreEmailLogoSrc,
    "resolveKlambocoreEmailLogoFilePath",
    ()=>resolveKlambocoreEmailLogoFilePath
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs [external] (fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
;
;
const KLAMBOCORE_EMAIL_LOGO_CID = "klambocore-logo@klambocore";
const DEFAULT_LOGO_RELATIVE = "uploads/klambocore.png";
function fileExists(filePath) {
    try {
        return __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].existsSync(filePath);
    } catch  {
        return false;
    }
}
function resolveFromAppLogoUrl() {
    const fromEnv = process.env.APP_LOGO_URL?.trim();
    if (!fromEnv) return null;
    if (fromEnv.startsWith("http://") || fromEnv.startsWith("https://")) {
        try {
            const url = new URL(fromEnv);
            const relativePath = url.pathname.replace(/^\//, "");
            const publicFile = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), "public", relativePath);
            if (fileExists(publicFile)) return publicFile;
            const uploadDir = process.env.UPLOAD_DIR?.trim();
            if (uploadDir) {
                const uploadFile = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(uploadDir, __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].basename(relativePath));
                if (fileExists(uploadFile)) return uploadFile;
            }
        } catch  {
            return null;
        }
        return null;
    }
    const relative = fromEnv.replace(/^\//, "");
    const publicFile = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), "public", relative);
    if (fileExists(publicFile)) return publicFile;
    const uploadDir = process.env.UPLOAD_DIR?.trim();
    if (uploadDir) {
        const uploadFile = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(uploadDir, __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].basename(relative));
        if (fileExists(uploadFile)) return uploadFile;
    }
    return null;
}
function resolveKlambocoreEmailLogoFilePath() {
    const fromEnv = resolveFromAppLogoUrl();
    if (fromEnv) return fromEnv;
    const defaultFile = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), "public", DEFAULT_LOGO_RELATIVE);
    if (fileExists(defaultFile)) return defaultFile;
    const uploadDir = process.env.UPLOAD_DIR?.trim();
    if (uploadDir) {
        const uploadFile = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(uploadDir, "klambocore.png");
        if (fileExists(uploadFile)) return uploadFile;
    }
    return null;
}
function getPublicLogoFallbackUrl() {
    const fromEnv = process.env.APP_LOGO_URL?.trim();
    if (fromEnv?.startsWith("http://") || fromEnv?.startsWith("https://")) {
        return fromEnv;
    }
    const origin = (process.env.BETTER_AUTH_URL || ("TURBOPACK compile-time value", "http://localhost:3017") || "https://klambocore.com").replace(/\/$/, "");
    const publicOrigin = origin.includes("localhost") || origin.includes("127.0.0.1") ? "https://klambocore.com" : origin;
    if (fromEnv) {
        const logoPath = fromEnv.startsWith("/") ? fromEnv : `/${fromEnv}`;
        return `${publicOrigin}${logoPath}`;
    }
    return `${publicOrigin}/${DEFAULT_LOGO_RELATIVE}`;
}
function getKlambocoreEmailLogoSrc() {
    if (resolveKlambocoreEmailLogoFilePath()) {
        return `cid:${KLAMBOCORE_EMAIL_LOGO_CID}`;
    }
    return getPublicLogoFallbackUrl();
}
function buildKlambocoreEmailLogoAttachment() {
    const logoPath = resolveKlambocoreEmailLogoFilePath();
    if (!logoPath) return null;
    return {
        filename: __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].basename(logoPath),
        path: logoPath,
        cid: KLAMBOCORE_EMAIL_LOGO_CID
    };
}
}),
"[project]/lib/email/smtp-circuit.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Coupe SMTP dès que Zoho/l'hébergeur refuse l'envoi, pour éviter
 * la boucle BullMQ → AUTH → 554/450 qui aggrave le blocage.
 */ __turbopack_context__.s([
    "applySmtpFailure",
    ()=>applySmtpFailure,
    "classifySmtpError",
    ()=>classifySmtpError,
    "isSmtpOutboundSuspended",
    ()=>isSmtpOutboundSuspended,
    "logSmtpSkip",
    ()=>logSmtpSkip,
    "suspendSmtpOutbound",
    ()=>suspendSmtpOutbound
]);
const OUTBOUND_DISABLED_RE = /554\s*5\.7\.1|outbound sending is disabled|envoi d['’]emails a été temporairement suspendu/i;
const TOO_MANY_AUTH_RE = /too many AUTH|450\s*4\.7\.1/i;
const OUTBOUND_DISABLED_MS = 12 * 60 * 60 * 1000;
const TOO_MANY_AUTH_MS = 30 * 60 * 1000;
const SKIP_LOG_INTERVAL_MS = 60_000;
let suspendedUntil = 0;
let lastSkipLogAt = 0;
let lastReason = "";
function errorMessage(err) {
    return err instanceof Error ? err.message : String(err);
}
function isSmtpOutboundSuspended() {
    if (process.env.SMTP_SUSPENDED === "true") return true;
    return Date.now() < suspendedUntil;
}
function suspendSmtpOutbound(reason, ms) {
    const until = Date.now() + ms;
    if (until <= suspendedUntil && lastReason === reason) return;
    suspendedUntil = Math.max(suspendedUntil, until);
    lastReason = reason;
    const minutes = Math.max(1, Math.round(ms / 60_000));
    // eslint-disable-next-line no-console
    console.warn(`[smtp] envoi suspendu ~${minutes} min — ${reason}. Réactivez le compte chez l'hébergeur, puis redémarrez le worker (ou SMTP_SUSPENDED=false).`);
}
function classifySmtpError(err) {
    const msg = errorMessage(err);
    if (OUTBOUND_DISABLED_RE.test(msg)) return "outbound-disabled";
    if (TOO_MANY_AUTH_RE.test(msg)) return "too-many-auth";
    return "other";
}
function applySmtpFailure(err) {
    const kind = classifySmtpError(err);
    if (kind === "outbound-disabled") {
        suspendSmtpOutbound(errorMessage(err), OUTBOUND_DISABLED_MS);
        return true;
    }
    if (kind === "too-many-auth") {
        suspendSmtpOutbound(errorMessage(err), TOO_MANY_AUTH_MS);
        return true;
    }
    return false;
}
function logSmtpSkip(to, subject) {
    const now = Date.now();
    if (now - lastSkipLogAt < SKIP_LOG_INTERVAL_MS) return;
    lastSkipLogAt = now;
    // eslint-disable-next-line no-console
    console.warn(`[smtp] skip (envoi suspendu) to=${to} subject=${subject} — les jobs suivants sont ignorés sans AUTH`);
}
}),
"[project]/lib/email/mailer.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "deliverMail",
    ()=>deliverMail,
    "getDefaultMailFrom",
    ()=>getDefaultMailFrom,
    "isSmtpConfigured",
    ()=>isSmtpConfigured,
    "resetMailTransporter",
    ()=>resetMailTransporter,
    "sendMail",
    ()=>sendMail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$nodemailer$2f$lib$2f$nodemailer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/nodemailer/lib/nodemailer.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$deliverable$2d$mailbox$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/deliverable-mailbox.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$logo$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/email-logo.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$smtp$2d$circuit$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/smtp-circuit.ts [app-route] (ecmascript)");
;
;
;
;
let transporter = null;
function createTransporter() {
    if (transporter) return transporter;
    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT ?? 465);
    const secure = process.env.SMTP_SECURE === "true";
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    if (host && user && pass) {
        transporter = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$nodemailer$2f$lib$2f$nodemailer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].createTransport({
            host,
            port,
            secure,
            pool: true,
            maxConnections: 1,
            maxMessages: 20,
            auth: {
                user,
                pass
            }
        });
        return transporter;
    }
    throw new Error("SMTP non configuré.");
}
function resetMailTransporter() {
    if (!transporter) return;
    try {
        transporter.close();
    } catch  {
    // ignore
    }
    transporter = null;
}
function getDefaultMailFrom() {
    const appName = process.env.APP_NAME ?? "Klambocore";
    const smtpUser = process.env.SMTP_USER?.trim();
    if (!smtpUser) {
        return undefined;
    }
    return `${appName} <${smtpUser}>`;
}
function isSmtpConfigured() {
    return !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}
async function deliverMail({ from, to, replyTo, subject, text, html }) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$deliverable$2d$mailbox$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isDeliverableMailbox"])(to)) {
        // eslint-disable-next-line no-console
        console.info(`[deliverMail] boîte inexistante — skip SMTP to=${to} subject=${subject}`);
        return;
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$smtp$2d$circuit$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isSmtpOutboundSuspended"])()) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$smtp$2d$circuit$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["logSmtpSkip"])(to, subject);
        return;
    }
    const t = createTransporter();
    if (!t) {
        throw new Error("Le transporteur d'email n'a pas pu être initialisé.");
    }
    const mailFrom = from ?? getDefaultMailFrom();
    if (!mailFrom) {
        throw new Error("Aucune adresse d'expéditeur configurée (SMTP_USER manquant).");
    }
    const logoAttachment = html ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$logo$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildKlambocoreEmailLogoAttachment"])() : null;
    try {
        return await t.sendMail({
            from: mailFrom,
            to,
            replyTo,
            subject,
            text,
            html,
            attachments: logoAttachment ? [
                logoAttachment
            ] : undefined
        });
    } catch (err) {
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$smtp$2d$circuit$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["applySmtpFailure"])(err)) {
            resetMailTransporter();
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$smtp$2d$circuit$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["logSmtpSkip"])(to, subject);
            return;
        }
        throw err;
    }
}
function queueWhatsAppMirror(payload) {
    const phone = payload.whatsappTo?.trim();
    if (!phone) return;
    void (async ()=>{
        const { isMessagingNotifyEnabled, getWhatsAppRuntimeConfig, isInboxProvider } = await __turbopack_context__.A("[project]/lib/whatsapp-settings.ts [app-route] (ecmascript, async loader)");
        if (!await isMessagingNotifyEnabled(payload.organizationId)) {
            if ("TURBOPACK compile-time truthy", 1) {
                // eslint-disable-next-line no-console
                console.info(`[sendMail] Canal mobile désactivé — skip to=${phone} subject=${payload.subject}`);
            }
            return;
        }
        const config = await getWhatsAppRuntimeConfig(payload.organizationId);
        if (isInboxProvider(config.provider)) {
            const { deliverSchoolNotify } = await __turbopack_context__.A("[project]/lib/notify/deliver-school-notify.ts [app-route] (ecmascript, async loader)");
            const { dayGreetingMessageKey, formatMessagingHello, getMessagingTranslator, resolveDayGreetingPeriod } = await __turbopack_context__.A("[project]/lib/messaging-locale.ts [app-route] (ecmascript, async loader)");
            const { normalizeUserLocale } = await __turbopack_context__.A("[project]/lib/user-locale.ts [app-route] (ecmascript, async loader)");
            const locale = normalizeUserLocale(payload.locale);
            const t = await getMessagingTranslator(locale);
            const greetingWord = t(dayGreetingMessageKey(resolveDayGreetingPeriod()));
            const greeting = payload.whatsappName?.trim() ? formatMessagingHello(t, payload.whatsappName) : t("common.helloBare", {
                greeting: greetingWord
            });
            await deliverSchoolNotify({
                to: phone,
                organizationId: payload.organizationId,
                locale,
                queueKind: "other",
                parts: [
                    greeting,
                    payload.subject,
                    payload.text
                ]
            });
            return;
        }
        const { mirrorEmailToWhatsApp } = await __turbopack_context__.A("[project]/lib/zindua.ts [app-route] (ecmascript, async loader)");
        await mirrorEmailToWhatsApp({
            to: phone,
            subject: payload.subject,
            body: payload.text,
            name: payload.whatsappName,
            organizationId: payload.organizationId
        });
    })().catch((err)=>{
        // eslint-disable-next-line no-console
        console.warn("[sendMail] miroir mobile failed:", err instanceof Error ? err.message : err);
    });
}
function stripMailJobPayload(payload) {
    const { whatsappTo: _wa, whatsappName: _wn, organizationId: _oid, notificationEvent: _ne, ...emailJob } = payload;
    return emailJob;
}
async function sendMail(payload) {
    let allowEmail = true;
    let allowWhatsApp = true;
    if (payload.notificationEvent) {
        const { resolveNotificationChannels } = await __turbopack_context__.A("[project]/lib/notification-channels.ts [app-route] (ecmascript, async loader)");
        const allow = await resolveNotificationChannels(payload.organizationId, payload.notificationEvent);
        allowEmail = allow.email;
        allowWhatsApp = allow.whatsapp;
    }
    if (allowWhatsApp) {
        queueWhatsAppMirror(payload);
    }
    if (!allowEmail) {
        return;
    }
    const emailTo = payload.to?.trim() ?? "";
    const hasValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTo);
    // WhatsApp seul (pas d'email parent/élève) — on s'arrête après le miroir.
    if (!hasValidEmail) {
        if ("TURBOPACK compile-time truthy", 1) {
            // eslint-disable-next-line no-console
            console.info(`[sendMail] email invalide/absent — WhatsApp only subject=${payload.subject}`);
        }
        return;
    }
    // Identifiants @klambocore.com générés (sauf contact@ / kilem@) : pas de SMTP.
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$deliverable$2d$mailbox$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isDeliverableMailbox"])(emailTo)) {
        // eslint-disable-next-line no-console
        console.info(`[sendMail] boîte inexistante — WhatsApp only to=${emailTo} subject=${payload.subject}`);
        return;
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$smtp$2d$circuit$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isSmtpOutboundSuspended"])()) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$smtp$2d$circuit$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["logSmtpSkip"])(emailTo, payload.subject);
        return;
    }
    if (!isSmtpConfigured()) {
        if ("TURBOPACK compile-time truthy", 1) {
            // eslint-disable-next-line no-console
            console.info(`[sendMail] SMTP off — skip queue to=${emailTo} subject=${payload.subject}`);
            return;
        }
        //TURBOPACK unreachable
        ;
    }
    try {
        const { getEmailQueue } = await __turbopack_context__.A("[project]/src/redis/queues/email.queue.ts [app-route] (ecmascript, async loader)");
        const { ensureRedisReady } = await __turbopack_context__.A("[project]/src/redis/redis.ts [app-route] (ecmascript, async loader)");
        await ensureRedisReady();
        await getEmailQueue().add("send-email", stripMailJobPayload(payload), {
            jobId: undefined
        });
    } catch (error) {
        // Redis down / queue ko : ne bloque pas l'utilisateur, envoi async.
        // eslint-disable-next-line no-console
        console.warn("[sendMail] File email indisponible, fallback envoi background:", error instanceof Error ? error.message : error);
        const emailOnly = stripMailJobPayload(payload);
        void deliverMail(emailOnly).catch((err)=>{
            // eslint-disable-next-line no-console
            console.error("[sendMail] Fallback SMTP failed:", err instanceof Error ? err.message : err);
        });
    }
}
}),
"[project]/lib/email/email-layout.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEFAULT_APP_NAME",
    ()=>DEFAULT_APP_NAME,
    "KLAMBOCORE_LOGIN_URL",
    ()=>KLAMBOCORE_LOGIN_URL,
    "emailCodeValue",
    ()=>emailCodeValue,
    "emailInfoCard",
    ()=>emailInfoCard,
    "emailLayoutHtml",
    ()=>emailLayoutHtml,
    "emailSecretValue",
    ()=>emailSecretValue,
    "escapeHtml",
    ()=>escapeHtml,
    "getEmailContactInfo",
    ()=>getEmailContactInfo,
    "getSignInUrl",
    ()=>getSignInUrl
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$logo$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/email-logo.ts [app-route] (ecmascript)");
;
function escapeHtml(value) {
    return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}
const DEFAULT_APP_NAME = process.env.APP_NAME ?? "Klambocore";
const KLAMBOCORE_LOGIN_URL = "https://klambocore.com";
function getSignInUrl(path = "/auth/sign-in") {
    const base = (("TURBOPACK compile-time value", "http://localhost:3017") || process.env.BETTER_AUTH_URL || ("TURBOPACK compile-time value", "http://localhost:3017") || KLAMBOCORE_LOGIN_URL).replace(/\/$/, "");
    // En local : toujours pointer vers klambocore.com dans les emails
    const publicBase = base.includes("localhost") || base.includes("127.0.0.1") ? KLAMBOCORE_LOGIN_URL : base;
    return `${publicBase}${path.startsWith("/") ? path : `/${path}`}`;
}
function getEmailContactInfo() {
    const name = process.env.CONTACT_NAME?.trim() || process.env.APP_NAME?.trim() || "Klambocore";
    const email = process.env.CONTACT_EMAIL?.trim() || process.env.SMTP_USER?.trim() || "contact@klambocore.com";
    const phone = process.env.CONTACT_PHONE?.trim() || "+243844952966";
    const logoUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$logo$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getKlambocoreEmailLogoSrc"])();
    return {
        name,
        email,
        phone,
        logoUrl
    };
}
function buildBranchSignatureHtml(branch) {
    if (!branch?.name && !branch?.phone && !branch?.address) return "";
    const lines = [];
    if (branch.name) {
        lines.push(`<div style="font-weight:600;color:#334155;">${escapeHtml(branch.name)}</div>`);
    }
    if (branch.phone) {
        lines.push(`<div><a href="tel:${escapeHtml(branch.phone)}" style="color:#64748b;text-decoration:none;">${escapeHtml(branch.phone)}</a></div>`);
    }
    if (branch.address) {
        lines.push(`<div>${escapeHtml(branch.address)}</div>`);
    }
    return `
    <div style="margin-bottom:12px;padding-bottom:12px;border-bottom:1px solid #e2e8f0;font-size:12px;line-height:1.6;color:#64748b;">
      ${lines.join("")}
    </div>
  `;
}
function buildPlatformSignatureHtml() {
    const contact = getEmailContactInfo();
    return `
    <div style="font-size:10px;line-height:1.5;color:#94a3b8;">
      <div style="margin-bottom:2px;">
        Plateforme
        <a href="${KLAMBOCORE_LOGIN_URL}" style="color:#94a3b8;text-decoration:none;font-weight:600;">
          ${escapeHtml(contact.name)}
        </a>
      </div>
      <div>
        <a href="mailto:${escapeHtml(contact.email)}" style="color:#94a3b8;text-decoration:none;">
          ${escapeHtml(contact.email)}
        </a>
        &nbsp;·&nbsp;
        <a href="tel:${escapeHtml(contact.phone)}" style="color:#94a3b8;text-decoration:none;">
          ${escapeHtml(contact.phone)}
        </a>
      </div>
    </div>
  `;
}
function emailLayoutHtml(input) {
    const contact = getEmailContactInfo();
    const footer = input.footerNote ?? `Email automatique envoyé depuis ${escapeHtml(input.appName)}.`;
    const ctaHtml = input.cta ? `
      <div style="margin-top:28px;">
        <a href="${escapeHtml(input.cta.href)}" style="display:inline-block;background:#172554;color:#ffffff;text-decoration:none;padding:12px 18px;border-radius:12px;font-size:14px;font-weight:bold;">
          ${escapeHtml(input.cta.label)}
        </a>
      </div>` : "";
    const branchSignature = buildBranchSignatureHtml(input.branchContact);
    const platformSignature = buildPlatformSignatureHtml();
    return `
    <div style="margin:0;padding:0;background:#f4f7fb;font-family:Arial,sans-serif;color:#0f172a;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f7fb;padding:32px 16px;">
        <tr>
          <td align="center">
            <table width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;border-radius:20px;overflow:hidden;border:1px solid #e5e7eb;">
              
              <tr>
                <td style="background:#172554;padding:28px 32px;color:#ffffff;">
                  <table width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td style="vertical-align:middle;">
                        <img src="${escapeHtml(contact.logoUrl)}" alt="${escapeHtml(contact.name)}" width="48" height="48" style="display:block;border:0;border-radius:12px;background:#ffffff;max-width:48px;height:auto;" />
                      </td>
                      <td style="vertical-align:middle;padding-left:14px;">
                        <div style="font-size:13px;letter-spacing:.08em;text-transform:uppercase;opacity:.85;">
                          ${escapeHtml(input.appName)}
                        </div>
                        <h1 style="margin:8px 0 0;font-size:24px;line-height:1.3;">
                          ${escapeHtml(input.title)}
                        </h1>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <tr>
                <td style="padding:28px 32px;">
                  <p style="margin:0 0 20px;font-size:15px;line-height:1.7;color:#475569;">
                    ${input.intro}
                  </p>

                  ${input.bodyHtml}

                  ${ctaHtml}
                </td>
              </tr>

              <tr>
                <td style="background:#f8fafc;padding:18px 32px;text-align:center;">
                  ${branchSignature}
                  ${platformSignature}
                  <div style="margin-top:10px;font-size:10px;color:#cbd5e1;">
                    ${footer}
                  </div>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </div>
  `;
}
function emailInfoCard(rows) {
    const items = rows.map((row, index)=>`
        <p style="margin:${index === 0 ? "0" : "10px"} 0 ${index === rows.length - 1 ? "0" : "10px"};font-size:14px;">
          <strong>${escapeHtml(row.label)} :</strong> ${row.valueHtml}
        </p>`).join("");
    return `
    <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:16px;padding:20px;margin-bottom:24px;">
      ${items}
    </div>
  `;
}
function emailSecretValue(value) {
    return `<span style="display:inline-block;margin-top:4px;background:#fffbeb;border:1px solid #f59e0b;border-radius:8px;padding:8px 12px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:15px;font-weight:700;letter-spacing:.04em;color:#92400e;">${escapeHtml(value)}</span>`;
}
function emailCodeValue(value) {
    return `<code style="background:#e2e8f0;padding:2px 8px;border-radius:6px;font-size:13px;">${escapeHtml(value)}</code>`;
}
}),
"[project]/lib/messaging-client.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Client HTTP minimal pour KlamboWhatsapp (API messaging).
 * Évite une dépendance monorepo ; même contrat que @messaging/sdk.
 */ __turbopack_context__.s([
    "MESSAGING_USER_MESSAGES",
    ()=>MESSAGING_USER_MESSAGES,
    "MessagingApiError",
    ()=>MessagingApiError,
    "MessagingClient",
    ()=>MessagingClient,
    "summarizeHttpBody",
    ()=>summarizeHttpBody
]);
class MessagingApiError extends Error {
    status;
    code;
    constructor(message, status, code = null){
        super(message);
        this.name = "MessagingApiError";
        this.status = status;
        this.code = code;
    }
}
function readTimeoutMs() {
    const raw = process.env.MESSAGING_API_TIMEOUT_MS?.trim();
    if (!raw) return 7_000;
    const n = Number(raw);
    if (!Number.isFinite(n) || n < 1_000) return 7_000;
    return Math.min(Math.round(n), 30_000);
}
function parseErrorPayload(text) {
    const body = text.trim();
    if (!body || body.startsWith("<")) {
        return {
            code: null,
            message: null
        };
    }
    try {
        const json = JSON.parse(body);
        const code = typeof json.code === "string" ? json.code : typeof json.error === "string" ? json.error : null;
        const message = typeof json.message === "string" ? json.message : typeof json.error === "object" && json.error && typeof json.error.message === "string" ? json.error.message : null;
        return {
            code,
            message
        };
    } catch  {
        return {
            code: null,
            message: null
        };
    }
}
function isWhatsAppNumberInvalid(status, code, body) {
    if (code === "WHATSAPP_NUMBER_INVALID" || code === "INVALID_JID") {
        return true;
    }
    return /WHATSAPP_NUMBER_INVALID|INVALID_JID|not registered on whatsapp|not (a )?whatsapp|n[’']a pas (de )?WhatsApp|ne possède pas de compte WhatsApp/i.test(body) && (status === 422 || status === 400 || status >= 400);
}
const MESSAGING_USER_MESSAGES = {
    numberNoWhatsApp: "Ce numéro n’a pas WhatsApp. Vérifiez le numéro et réessayez.",
    timeout: "WhatsApp met trop de temps à répondre. Réessayez dans un instant.",
    connection: "Impossible de contacter WhatsApp pour le moment. Réessayez plus tard.",
    sendFailed: "L’envoi WhatsApp a échoué. Réessayez plus tard."
};
function summarizeHttpBody(status, text) {
    const body = text.trim();
    const { code, message } = parseErrorPayload(body);
    if (isWhatsAppNumberInvalid(status, code, body)) {
        return MESSAGING_USER_MESSAGES.numberNoWhatsApp;
    }
    if (code === "WHATSAPP_TIMEOUT" || /504|Gateway Time-?out/i.test(body) || status === 504) {
        return MESSAGING_USER_MESSAGES.timeout;
    }
    if (code === "WHATSAPP_CONNECTION_ERROR" || code === "WHATSAPP_PROVIDER_ERROR" || /502|Bad Gateway/i.test(body) || status === 502) {
        return message?.trim() || MESSAGING_USER_MESSAGES.sendFailed;
    }
    if (/503/i.test(body) || status === 503) {
        return MESSAGING_USER_MESSAGES.connection;
    }
    if (body.startsWith("<!") || body.startsWith("<html")) {
        return MESSAGING_USER_MESSAGES.connection;
    }
    if (status === 401 || /Invalid API key|Unauthorized/i.test(body)) {
        return "Clé API messaging invalide. Contactez l’administrateur.";
    }
    if (message?.trim()) return message.trim().slice(0, 300);
    return body.slice(0, 300) || `Erreur d’envoi (${status}).`;
}
class MessagingClient {
    apiKey;
    baseUrl;
    timeoutMs;
    constructor(options){
        this.apiKey = options.apiKey;
        this.baseUrl = (options.baseUrl ?? "https://whatsapp-api.klambocore.com").replace(/\/$/, "");
        this.timeoutMs = options.timeoutMs ?? readTimeoutMs();
    }
    async send(payload) {
        const res = await this.request("/v1/send", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                type: "template",
                ...payload
            })
        });
        return {
            success: res.status !== "failed",
            logId: res.id,
            status: res.status,
            to: res.to
        };
    }
    async getProject() {
        return this.request("/v1/project");
    }
    async listDevices() {
        return this.request("/v1/devices");
    }
    async request(path, init = {}) {
        const headers = new Headers(init.headers);
        headers.set("Authorization", `Bearer ${this.apiKey}`);
        const controller = new AbortController();
        const timer = setTimeout(()=>controller.abort(), this.timeoutMs);
        const parentSignal = init.signal;
        const onParentAbort = ()=>controller.abort();
        if (parentSignal) {
            if (parentSignal.aborted) controller.abort();
            else parentSignal.addEventListener("abort", onParentAbort, {
                once: true
            });
        }
        try {
            const res = await fetch(`${this.baseUrl}${path}`, {
                ...init,
                headers,
                signal: controller.signal
            });
            const text = await res.text();
            if (!res.ok) {
                const { code } = parseErrorPayload(text);
                const resolvedCode = code ?? (isWhatsAppNumberInvalid(res.status, code, text) ? "WHATSAPP_NUMBER_INVALID" : res.status === 504 ? "WHATSAPP_TIMEOUT" : res.status === 502 ? "WHATSAPP_PROVIDER_ERROR" : null);
                throw new MessagingApiError(summarizeHttpBody(res.status, text), res.status, resolvedCode);
            }
            return text ? JSON.parse(text) : {};
        } catch (error) {
            if (error instanceof MessagingApiError) throw error;
            if (error instanceof Error && (error.name === "AbortError" || /aborted/i.test(error.message))) {
                throw new MessagingApiError(MESSAGING_USER_MESSAGES.timeout, 504, "WHATSAPP_TIMEOUT");
            }
            // Ne pas masquer les autres erreurs réseau sous « WhatsApp » :
            // l’appelant (SMS / batch) doit pouvoir continuer ou basculer.
            throw error;
        } finally{
            clearTimeout(timer);
            parentSignal?.removeEventListener("abort", onParentAbort);
        }
    }
}
}),
"[project]/lib/whatsapp-env-file.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "applyWhatsAppEnvRuntime",
    ()=>applyWhatsAppEnvRuntime,
    "envRaw",
    ()=>envRaw,
    "syncWhatsAppEnvFile",
    ()=>syncWhatsAppEnvFile
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:fs [external] (node:fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
;
;
;
const WHATSAPP_ENV_KEYS = [
    "WHATSAPP_PROVIDER",
    "NOTIFY_KLAMBO_APP_FIRST",
    "ZINDUA_WHATSAPP_ENABLED",
    "ZINDUA_API_KEY",
    "ZINDUA_WHATSAPP_MAIL_TEMPLATE",
    "ZINDUA_SITE_URL",
    "MESSAGING_WHATSAPP_ENABLED",
    "MESSAGING_API_KEY",
    "MESSAGING_META_API_KEY",
    "MESSAGING_WHATSAPP_TEMPLATE",
    "MESSAGING_API_BASE_URL"
];
const KEY_SET = new Set(WHATSAPP_ENV_KEYS);
let envFileCache = null;
function envFilePath() {
    return __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(process.cwd(), ".env");
}
function parseWhatsAppEnvFile() {
    let content = "";
    try {
        content = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].readFileSync(envFilePath(), "utf8");
    } catch  {
        return {};
    }
    const map = {};
    for (const rawLine of content.split(/\r?\n/)){
        const line = rawLine.trim();
        if (!line || line.startsWith("#")) continue;
        const eq = line.indexOf("=");
        if (eq <= 0) continue;
        const key = line.slice(0, eq).trim();
        if (!KEY_SET.has(key)) continue;
        let value = line.slice(eq + 1).trim();
        if (value.startsWith('"') && value.endsWith('"') || value.startsWith("'") && value.endsWith("'")) {
            value = value.slice(1, -1);
        }
        map[key] = value;
    }
    return map;
}
function envRaw(name) {
    const now = Date.now();
    if (!envFileCache || now - envFileCache.at > 2000) {
        envFileCache = {
            at: now,
            map: parseWhatsAppEnvFile()
        };
    }
    const fromFile = envFileCache.map[name];
    if (fromFile != null) return fromFile;
    const fromProcess = process.env[name];
    return typeof fromProcess === "string" ? fromProcess : undefined;
}
function applyWhatsAppEnvRuntime(updates) {
    for (const [key, value] of Object.entries(updates)){
        if (value == null) continue;
        process.env[key] = value;
    }
    if (envFileCache) {
        envFileCache = {
            at: Date.now(),
            map: {
                ...envFileCache.map,
                ...updates
            }
        };
    }
}
function syncWhatsAppEnvFile(updates) {
    const entries = Object.entries(updates).filter(([, value])=>typeof value === "string");
    if (entries.length === 0) return;
    applyWhatsAppEnvRuntime(Object.fromEntries(entries));
    envFileCache = null;
    const filePath = envFilePath();
    let content = "";
    try {
        content = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].readFileSync(filePath, "utf8");
    } catch  {
        content = "";
    }
    let next = content;
    const missing = [];
    for (const [key, value] of entries){
        const line = `${key}=${value}`;
        const pattern = new RegExp(`^${key}=.*$`, "m");
        if (pattern.test(next)) {
            next = next.replace(pattern, line);
        } else {
            missing.push(line);
        }
    }
    if (missing.length > 0) {
        next = `${next.replace(/\s*$/, "")}\n${missing.join("\n")}\n`;
    }
    __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].writeFileSync(filePath, next, "utf8");
}
}),
"[project]/lib/whatsapp-settings.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "KLAMBO_WHATSAPP_API_URL",
    ()=>KLAMBO_WHATSAPP_API_URL,
    "envDefaultsByProvider",
    ()=>envDefaultsByProvider,
    "getWhatsAppEnvDefaults",
    ()=>getWhatsAppEnvDefaults,
    "getWhatsAppEnvDefaultsFor",
    ()=>getWhatsAppEnvDefaultsFor,
    "getWhatsAppRuntimeConfig",
    ()=>getWhatsAppRuntimeConfig,
    "isEnvWhatsAppEnabled",
    ()=>isEnvWhatsAppEnabled,
    "isInboxProvider",
    ()=>isInboxProvider,
    "isMessagingNotifyEnabled",
    ()=>isMessagingNotifyEnabled,
    "isWhatsAppGatewayProvider",
    ()=>isWhatsAppGatewayProvider,
    "isWhatsAppProviderConfigured",
    ()=>isWhatsAppProviderConfigured,
    "isWhatsAppSendingEnabled",
    ()=>isWhatsAppSendingEnabled,
    "providerLabel",
    ()=>providerLabel,
    "usesMessagingApi",
    ()=>usesMessagingApi
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$env$2d$file$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/whatsapp-env-file.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
const KLAMBO_WHATSAPP_API_URL = "https://whatsapp-api.klambocore.com";
function isLoopbackUrl(url) {
    const raw = url?.trim();
    if (!raw) return true;
    try {
        const host = new URL(raw).hostname;
        return host === "localhost" || host === "127.0.0.1" || host === "::1";
    } catch  {
        return /localhost|127\.0\.0\.1/i.test(raw);
    }
}
function envFlagEnabled(raw) {
    const value = raw?.trim().toLowerCase();
    if (!value) return true;
    return value !== "false" && value !== "0" && value !== "off" && value !== "no";
}
function isInboxProvider(provider) {
    const value = provider?.trim().toLowerCase();
    return value === "inbox" || value === "klambo_inbox" || value === "klambo-inbox" || value === "app";
}
function parseProvider(raw) {
    const value = raw?.trim().toLowerCase();
    if (value === "inbox" || value === "klambo_inbox" || value === "klambo-inbox" || value === "app") {
        return "inbox";
    }
    if (value === "meta" || value === "whatsapp-meta" || value === "cloud") {
        return "meta";
    }
    if (value === "klambo" || value === "klambowhatsapp") {
        return "klambo";
    }
    return "zindua";
}
function isEnvWhatsAppEnabled() {
    const zindua = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$env$2d$file$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["envRaw"])("ZINDUA_WHATSAPP_ENABLED");
    if (zindua != null) {
        return envFlagEnabled(zindua);
    }
    return envFlagEnabled((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$env$2d$file$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["envRaw"])("MESSAGING_WHATSAPP_ENABLED"));
}
function envProvider() {
    return parseProvider((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$env$2d$file$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["envRaw"])("WHATSAPP_PROVIDER"));
}
function envApiKeyFor(provider) {
    if (provider === "inbox") return "";
    if (provider === "meta") {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$env$2d$file$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["envRaw"])("MESSAGING_META_API_KEY")?.trim() || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$env$2d$file$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["envRaw"])("MESSAGING_API_KEY")?.trim() || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$env$2d$file$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["envRaw"])("ZINDUA_API_KEY")?.trim() || "";
    }
    if (provider === "klambo") {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$env$2d$file$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["envRaw"])("MESSAGING_API_KEY")?.trim() || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$env$2d$file$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["envRaw"])("ZINDUA_API_KEY")?.trim() || "";
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$env$2d$file$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["envRaw"])("ZINDUA_API_KEY")?.trim() || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$env$2d$file$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["envRaw"])("MESSAGING_API_KEY")?.trim() || "";
}
function envTemplateFor(provider) {
    if (provider === "inbox") return "notification";
    if (provider === "klambo" || provider === "meta") {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$env$2d$file$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["envRaw"])("MESSAGING_WHATSAPP_TEMPLATE")?.trim() || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$env$2d$file$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["envRaw"])("ZINDUA_WHATSAPP_MAIL_TEMPLATE")?.trim() || "notification";
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$env$2d$file$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["envRaw"])("ZINDUA_WHATSAPP_MAIL_TEMPLATE")?.trim() || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$env$2d$file$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["envRaw"])("MESSAGING_WHATSAPP_TEMPLATE")?.trim() || "notification";
}
function envSiteUrl() {
    const raw = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$env$2d$file$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["envRaw"])("ZINDUA_SITE_URL")?.trim() || ("TURBOPACK compile-time value", "http://localhost:3017")?.trim() || process.env.BETTER_AUTH_URL?.trim() || "";
    const cleaned = raw.replace(/\/$/, "");
    return cleaned || undefined;
}
function envBaseUrl() {
    const raw = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$env$2d$file$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["envRaw"])("MESSAGING_API_BASE_URL")?.trim() || process.env.KLAMBO_BASE_URL?.trim() || KLAMBO_WHATSAPP_API_URL;
    const cleaned = raw.replace(/\/$/, "");
    return cleaned || undefined;
}
function getWhatsAppEnvDefaultsFor(provider) {
    return {
        apiKey: envApiKeyFor(provider),
        template: envTemplateFor(provider),
        siteUrl: envSiteUrl() ?? "",
        baseUrl: envBaseUrl() ?? KLAMBO_WHATSAPP_API_URL
    };
}
function getWhatsAppEnvDefaults() {
    const provider = envProvider();
    if (provider === "inbox") {
        return {
            enabled: false,
            provider: "inbox",
            apiKey: "",
            template: "notification",
            siteUrl: "",
            baseUrl: ""
        };
    }
    return {
        enabled: isEnvWhatsAppEnabled(),
        provider,
        ...getWhatsAppEnvDefaultsFor(provider)
    };
}
function envDefaultsByProvider() {
    return {
        inbox: getWhatsAppEnvDefaultsFor("inbox"),
        zindua: getWhatsAppEnvDefaultsFor("zindua"),
        klambo: getWhatsAppEnvDefaultsFor("klambo"),
        meta: getWhatsAppEnvDefaultsFor("meta")
    };
}
function isWhatsAppProviderConfigured() {
    const defaults = getWhatsAppEnvDefaults();
    return Boolean(defaults.apiKey);
}
function resolveEnabled(input) {
    return input.uiEnabled && isEnvWhatsAppEnabled() && Boolean(input.apiKey);
}
async function getWhatsAppRuntimeConfig(organizationId) {
    const defaults = getWhatsAppEnvDefaults();
    if (!organizationId?.trim()) {
        const provider = defaults.provider;
        if (provider === "inbox") {
            return {
                enabled: false,
                provider: "inbox",
                apiKey: "",
                template: defaults.template,
                siteUrl: undefined,
                baseUrl: undefined,
                providerConfigured: true
            };
        }
        const apiKey = defaults.apiKey;
        return {
            enabled: resolveEnabled({
                uiEnabled: defaults.enabled,
                apiKey
            }),
            provider,
            apiKey,
            template: defaults.template,
            siteUrl: defaults.siteUrl || undefined,
            baseUrl: defaults.baseUrl || undefined,
            providerConfigured: Boolean(apiKey)
        };
    }
    const org = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organization.findUnique({
        where: {
            id: organizationId
        },
        select: {
            whatsappEnabled: true,
            whatsappProvider: true,
            whatsappApiKey: true,
            whatsappTemplate: true,
            whatsappSiteUrl: true,
            whatsappBaseUrl: true
        }
    });
    const orgBaseUrl = org?.whatsappBaseUrl?.replace(/\/$/, "").trim() || "";
    const orgIsLocal = isLoopbackUrl(orgBaseUrl);
    // WhatsApp coupé (ou provider inbox) → canal exclusif inbox
    const rawProvider = !orgIsLocal && org?.whatsappProvider?.trim() ? parseProvider(org.whatsappProvider) : defaults.provider;
    const resolvedProvider = org?.whatsappEnabled === false || isInboxProvider(rawProvider) ? "inbox" : rawProvider;
    if (resolvedProvider === "inbox") {
        return {
            enabled: false,
            provider: "inbox",
            apiKey: "",
            template: org?.whatsappTemplate?.trim() || "notification",
            siteUrl: undefined,
            baseUrl: undefined,
            providerConfigured: true
        };
    }
    const envForProvider = getWhatsAppEnvDefaultsFor(resolvedProvider);
    // Meta : uniquement .env (MESSAGING_META_API_KEY + MESSAGING_API_BASE_URL)
    const apiKey = resolvedProvider === "meta" ? envForProvider.apiKey : org?.whatsappApiKey?.trim() || envForProvider.apiKey;
    const template = org?.whatsappTemplate?.trim() || envForProvider.template;
    const siteUrl = resolvedProvider === "meta" ? undefined : org?.whatsappSiteUrl?.replace(/\/$/, "").trim() || envForProvider.siteUrl || undefined;
    const baseUrl = resolvedProvider === "meta" || orgIsLocal ? envForProvider.baseUrl || undefined : orgBaseUrl || envForProvider.baseUrl || undefined;
    const uiEnabled = org?.whatsappEnabled ?? defaults.enabled;
    return {
        enabled: resolveEnabled({
            uiEnabled,
            apiKey
        }),
        provider: resolvedProvider,
        apiKey,
        template,
        siteUrl,
        baseUrl,
        providerConfigured: Boolean(apiKey)
    };
}
async function isWhatsAppSendingEnabled(organizationId) {
    const config = await getWhatsAppRuntimeConfig(organizationId);
    return config.enabled;
}
async function isMessagingNotifyEnabled(organizationId) {
    const config = await getWhatsAppRuntimeConfig(organizationId);
    if (isInboxProvider(config.provider)) return true;
    return config.enabled;
}
function providerLabel(provider) {
    if (provider === "inbox") return "Klambo Inbox";
    if (provider === "meta") return "Meta WhatsApp";
    if (provider === "klambo") return "KlamboWhatsapp";
    return "Zindua";
}
function usesMessagingApi(provider) {
    return provider === "klambo" || provider === "meta";
}
function isWhatsAppGatewayProvider(provider) {
    return provider === "zindua" || provider === "klambo" || provider === "meta";
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/whatsapp-pace.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__resetWhatsAppPaceForTests",
    ()=>__resetWhatsAppPaceForTests,
    "enqueueWhatsAppTask",
    ()=>enqueueWhatsAppTask,
    "estimateWhatsAppBatchDurationMs",
    ()=>estimateWhatsAppBatchDurationMs,
    "getWhatsAppCircuitRemainingMs",
    ()=>getWhatsAppCircuitRemainingMs,
    "getWhatsAppPaceProfile",
    ()=>getWhatsAppPaceProfile,
    "isWhatsAppCircuitOpen",
    ()=>isWhatsAppCircuitOpen,
    "nextWhatsAppGapMs",
    ()=>nextWhatsAppGapMs,
    "parseWhatsAppRetryWaitMs",
    ()=>parseWhatsAppRetryWaitMs,
    "setWhatsAppPaceProfile",
    ()=>setWhatsAppPaceProfile,
    "sleepMs",
    ()=>sleepMs,
    "withWhatsAppGuardianRetry",
    ()=>withWhatsAppGuardianRetry
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-route] (ecmascript)");
;
const PROFILES = {
    // ~30–45 s entre msgs + pause 3–6 min tous les 8 + pause longue vers 45+
    qr: {
        baseGapMs: readEnvMs("WHATSAPP_SEND_GAP_MS", 32_000, 12_000),
        minGapMs: 12_000,
        maxGapMs: 12 * 60_000,
        chunkEvery: 8,
        chunkBreakMinMs: 3 * 60_000,
        chunkBreakMaxMs: 6 * 60_000,
        softCap: 32,
        hardCap: 48,
        hardBreakMinMs: 8 * 60_000,
        hardBreakMaxMs: 14 * 60_000
    },
    cloud: {
        baseGapMs: readEnvMs("WHATSAPP_SEND_GAP_MS", 8_000, 3_500),
        minGapMs: 3_500,
        maxGapMs: 90_000,
        chunkEvery: 20,
        chunkBreakMinMs: 20_000,
        chunkBreakMaxMs: 45_000,
        softCap: 80,
        hardCap: 150,
        hardBreakMinMs: 60_000,
        hardBreakMaxMs: 120_000
    }
};
const MAX_GUARDIAN_RETRIES = 4;
const SESSION_IDLE_MS = 8 * 60_000;
/** Après restriction détectée : refuser / attendre longtemps. */ const CIRCUIT_HOLD_MS = 20 * 60_000;
let profile = "qr";
let lastSendAt = 0;
let consecutiveOk = 0;
let elevatedUntil = 0;
let elevatedGapMs = 0;
let moodFactor = 1;
let sinceHumanBreak = 0;
let sinceChunk = 0;
let circuitOpenUntil = 0;
function readEnvMs(name, fallback, minFloor) {
    const raw = process.env[name];
    if (!raw) return fallback;
    const n = Number(raw);
    if (!Number.isFinite(n) || n < minFloor) return fallback;
    return Math.round(n);
}
function cfg() {
    return PROFILES[profile];
}
function setWhatsAppPaceProfile(next) {
    profile = next;
}
function getWhatsAppPaceProfile() {
    return profile;
}
function isWhatsAppCircuitOpen() {
    return Date.now() < circuitOpenUntil;
}
function getWhatsAppCircuitRemainingMs() {
    return Math.max(0, circuitOpenUntil - Date.now());
}
function sleepMs(ms) {
    return new Promise((resolve)=>{
        setTimeout(resolve, ms);
    });
}
function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
}
function rand() {
    return Math.random();
}
function randInt(min, max) {
    return Math.floor(rand() * (max - min + 1)) + min;
}
function gaussianNoise(sigma = 1) {
    const u = Math.max(1e-9, rand());
    const v = Math.max(1e-9, rand());
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v) * sigma;
}
function humanJitter(baseMs) {
    const { minGapMs, maxGapMs } = cfg();
    const noisy = baseMs * (1.08 + gaussianNoise(0.2));
    const crumbs = randInt(73, 1_247);
    return Math.round(clamp(noisy + crumbs, minGapMs, maxGapMs));
}
function driftMood() {
    moodFactor += gaussianNoise(0.045);
    moodFactor = clamp(moodFactor * 0.9 + 0.1 * 1, 0.88, 1.45);
}
function warmUpExtraMs() {
    if (consecutiveOk === 0) return randInt(2_000, 8_000);
    if (consecutiveOk === 1) return randInt(800, 4_000);
    if (consecutiveOk === 2) return randInt(0, 2_000);
    return 0;
}
function fatigueExtraMs(okCount) {
    const { softCap } = cfg();
    if (okCount < 5) return 0;
    const t = okCount - 4;
    let soft = Math.sqrt(t) * 3_500 + t * 1_200;
    if (okCount >= softCap) {
        soft += (okCount - softCap + 1) * 4_500;
    }
    return Math.round(clamp(soft + gaussianNoise(600), 0, 90_000));
}
function maybeHumanBreakMs() {
    sinceHumanBreak += 1;
    const pressure = Math.min(0.5, 0.06 + sinceHumanBreak * 0.028);
    if (rand() > pressure) return 0;
    sinceHumanBreak = 0;
    const roll = rand();
    if (roll < 0.5) return randInt(3_000, 9_000);
    if (roll < 0.85) return randInt(12_000, 35_000);
    return randInt(40_000, 90_000);
}
/** Pause structurée tous les N messages (anti-rafale WhatsApp). */ function maybeChunkBreakMs() {
    const { chunkEvery, chunkBreakMinMs, chunkBreakMaxMs } = cfg();
    sinceChunk += 1;
    if (sinceChunk < chunkEvery) return 0;
    sinceChunk = 0;
    return randInt(chunkBreakMinMs, chunkBreakMaxMs);
}
/** Pause longue après un gros volume dans la session. */ function maybeHardBreakMs() {
    const { hardCap, hardBreakMinMs, hardBreakMaxMs } = cfg();
    if (consecutiveOk === 0 || consecutiveOk % hardCap !== 0) return 0;
    return randInt(hardBreakMinMs, hardBreakMaxMs);
}
function currentBaseGapMs() {
    const now = Date.now();
    const base = cfg().baseGapMs;
    if (now < elevatedUntil && elevatedGapMs > 0) {
        return Math.max(base, elevatedGapMs);
    }
    return base;
}
function refreshSessionIfIdle() {
    if (lastSendAt > 0 && Date.now() - lastSendAt > SESSION_IDLE_MS) {
        consecutiveOk = 0;
        sinceHumanBreak = 0;
        sinceChunk = 0;
        moodFactor = 0.95 + rand() * 0.2;
    }
}
function nextWhatsAppGapMs() {
    refreshSessionIfIdle();
    driftMood();
    const base = currentBaseGapMs() * moodFactor + fatigueExtraMs(consecutiveOk) + warmUpExtraMs() + maybeHumanBreakMs() + maybeChunkBreakMs() + maybeHardBreakMs();
    return humanJitter(base);
}
function preSendHesitationMs() {
    const roll = rand();
    if (roll < 0.12) return 0;
    if (roll < 0.65) return randInt(250, 1_200);
    if (roll < 0.9) return randInt(1_200, 3_000);
    return randInt(3_000, 6_500);
}
function parseWhatsAppRetryWaitMs(message) {
    if (!message) return null;
    const waitSec = message.match(/Wait\s+(\d+(?:\.\d+)?)\s*s/i) ?? message.match(/réessayez?\s+dans\s+(\d+(?:\.\d+)?)\s*s/i) ?? message.match(/retry\s+after\s+(\d+(?:\.\d+)?)\s*s/i) ?? message.match(/(\d+(?:\.\d+)?)\s*seconds?\s+(?:before|to)\s+retry/i);
    if (waitSec) {
        const sec = Number(waitSec[1]);
        if (Number.isFinite(sec) && sec > 0) {
            return humanJitter((sec + 2) * 1000);
        }
    }
    if (/Guardian|anti-ban|RATE_LIMIT|rate.?limit|too many|pace WhatsApp|429|restrict|bloqu|spam|temporarily banned|connexion.*limit/i.test(message)) {
        return humanJitter(Math.max(cfg().baseGapMs, currentBaseGapMs()) * 2.2);
    }
    return null;
}
function openCircuit(reasonMs) {
    const hold = Math.max(reasonMs ?? 0, CIRCUIT_HOLD_MS);
    circuitOpenUntil = Date.now() + hold;
    consecutiveOk = 0;
    sinceChunk = 0;
    sinceHumanBreak = 0;
    moodFactor = 1.25;
    elevatedGapMs = cfg().baseGapMs * 2.5;
    elevatedUntil = circuitOpenUntil;
}
function noteRateLimitHit(waitMs) {
    consecutiveOk = 0;
    sinceHumanBreak = 0;
    sinceChunk = 0;
    moodFactor = clamp(moodFactor + 0.2, 1.1, 1.45);
    elevatedGapMs = Math.round(Math.max(waitMs, cfg().baseGapMs * 2, currentBaseGapMs() * 2));
    elevatedUntil = Date.now() + Math.max(waitMs * 3, 5 * 60_000);
}
function noteSuccessfulSend() {
    consecutiveOk += 1;
    if (Date.now() >= elevatedUntil) {
        elevatedGapMs = 0;
    }
}
const KIND_ROTATION = [
    "absence",
    "payment",
    "results",
    "schedule",
    "credentials",
    "finance",
    "mirror",
    "test",
    "other"
];
const lanes = new Map();
let lastServedKind = null;
let pumpRunning = false;
function laneOf(kind) {
    let lane = lanes.get(kind);
    if (!lane) {
        lane = [];
        lanes.set(kind, lane);
    }
    return lane;
}
function pendingKinds() {
    return KIND_ROTATION.filter((kind)=>(lanes.get(kind)?.length ?? 0) > 0);
}
/** Choisit une file différente de la précédente dès que possible. */ function pickNextJob() {
    const ready = pendingKinds();
    if (ready.length === 0) return null;
    let start = 0;
    if (lastServedKind) {
        const idx = KIND_ROTATION.indexOf(lastServedKind);
        start = idx >= 0 ? (idx + 1) % KIND_ROTATION.length : 0;
    }
    for(let step = 0; step < KIND_ROTATION.length; step += 1){
        const kind = KIND_ROTATION[(start + step) % KIND_ROTATION.length];
        const lane = lanes.get(kind);
        if (lane && lane.length > 0) {
            return lane.shift() ?? null;
        }
    }
    return null;
}
async function executeQueuedJob(job) {
    profile = job.paceProfile;
    refreshSessionIfIdle();
    const circuitWait = getWhatsAppCircuitRemainingMs();
    if (circuitWait > 0) {
        await sleepMs(circuitWait);
    }
    const gap = nextWhatsAppGapMs();
    const wait = lastSendAt > 0 ? lastSendAt + gap - Date.now() : 0;
    if (wait > 0) await sleepMs(wait);
    // Petit extra si on enchaîne le même type (moins naturel)
    if (lastServedKind === job.kind && lastSendAt > 0) {
        await sleepMs(randInt(1_500, 4_500));
    }
    const hesitate = preSendHesitationMs();
    if (hesitate > 0) await sleepMs(hesitate);
    try {
        const result = await job.runTask();
        noteSuccessfulSend();
        job.resolve(result);
    } catch (error) {
        job.reject(error);
    } finally{
        lastSendAt = Date.now();
        lastServedKind = job.kind;
    }
}
async function pumpWhatsAppQueue() {
    if (pumpRunning) return;
    pumpRunning = true;
    try {
        for(;;){
            const job = pickNextJob();
            if (!job) break;
            await executeQueuedJob(job);
        }
    } finally{
        pumpRunning = false;
        // Des jobs ont pu arriver pendant le finally
        if (pendingKinds().length > 0) {
            void pumpWhatsAppQueue();
        }
    }
}
function enqueueWhatsAppTask(task, paceProfile = "qr", kind = "other") {
    return new Promise((resolve, reject)=>{
        laneOf(kind).push({
            kind,
            paceProfile,
            runTask: ()=>task(),
            resolve: (value)=>resolve(value),
            reject
        });
        void pumpWhatsAppQueue();
    });
}
async function withWhatsAppGuardianRetry(task, getErrorMessage) {
    let lastError;
    for(let attempt = 0; attempt < MAX_GUARDIAN_RETRIES; attempt += 1){
        try {
            return await task();
        } catch (error) {
            lastError = error;
            const message = getErrorMessage(error);
            const waitMs = parseWhatsAppRetryWaitMs(message);
            if (waitMs == null || attempt === MAX_GUARDIAN_RETRIES - 1) {
                if (waitMs != null) {
                    // Restriction confirmée : coupe-circuit, on arrête de marteler
                    openCircuit(Math.max(waitMs * 5, CIRCUIT_HOLD_MS));
                }
                throw error;
            }
            noteRateLimitHit(waitMs);
            const backoff = waitMs * Math.pow(1.5, attempt) + randInt(1_000, 5_000);
            await sleepMs(clamp(Math.round(backoff), cfg().minGapMs, cfg().maxGapMs));
        }
    }
    throw lastError;
}
function estimateWhatsAppBatchDurationMs(count, paceProfile = profile) {
    if (count <= 1) return 0;
    const c = PROFILES[paceProfile];
    const avgGap = c.baseGapMs * 1.25;
    const chunks = Math.floor((count - 1) / c.chunkEvery);
    const chunkAvg = (c.chunkBreakMinMs + c.chunkBreakMaxMs) / 2;
    return Math.round(avgGap * (count - 1) + chunks * chunkAvg);
}
function __resetWhatsAppPaceForTests() {
    lastSendAt = 0;
    consecutiveOk = 0;
    elevatedUntil = 0;
    elevatedGapMs = 0;
    moodFactor = 1;
    sinceHumanBreak = 0;
    sinceChunk = 0;
    circuitOpenUntil = 0;
    profile = "qr";
    lastServedKind = null;
    pumpRunning = false;
    lanes.clear();
}
}),
"[project]/lib/education-system.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEFAULT_EDUCATION_SYSTEM",
    ()=>DEFAULT_EDUCATION_SYSTEM,
    "EDUCATION_SYSTEMS",
    ()=>EDUCATION_SYSTEMS,
    "bulletinLocaleForEducationSystem",
    ()=>bulletinLocaleForEducationSystem,
    "educationSystemLabel",
    ()=>educationSystemLabel,
    "educationSystemShortLabel",
    ()=>educationSystemShortLabel,
    "effectiveEducationSystem",
    ()=>effectiveEducationSystem,
    "isCongoleseEducationSystem",
    ()=>isCongoleseEducationSystem,
    "isEducationSystem",
    ()=>isEducationSystem,
    "isSchoolBranchType",
    ()=>isSchoolBranchType,
    "normalizeEducationSystem",
    ()=>normalizeEducationSystem,
    "usesTermPeriodCalendar",
    ()=>usesTermPeriodCalendar
]);
const EDUCATION_SYSTEMS = [
    "CONGOLAIS",
    "ANGOLAIS",
    "ANGLAIS"
];
const DEFAULT_EDUCATION_SYSTEM = "CONGOLAIS";
function isEducationSystem(value) {
    return typeof value === "string" && EDUCATION_SYSTEMS.includes(value);
}
function normalizeEducationSystem(value) {
    return isEducationSystem(value) ? value : DEFAULT_EDUCATION_SYSTEM;
}
function isCongoleseEducationSystem(value) {
    return normalizeEducationSystem(value) === "CONGOLAIS";
}
function isSchoolBranchType(typebranch) {
    return typebranch === "PRIMAIRE" || typebranch === "SECONDAIRE" || typebranch === "MATERNELLE";
}
function usesTermPeriodCalendar(typebranch, educationSystem) {
    if (!isSchoolBranchType(typebranch)) return false;
    const system = normalizeEducationSystem(educationSystem);
    return system === "ANGOLAIS" || system === "ANGLAIS";
}
function effectiveEducationSystem(typebranch, educationSystem) {
    const system = normalizeEducationSystem(educationSystem);
    return usesTermPeriodCalendar(typebranch, system) ? system : DEFAULT_EDUCATION_SYSTEM;
}
function educationSystemLabel(system) {
    switch(system){
        case "ANGOLAIS":
            return "Enseignement angolais";
        case "ANGLAIS":
            return "Enseignement anglais";
        default:
            return "Enseignement congolais";
    }
}
function educationSystemShortLabel(value) {
    switch(normalizeEducationSystem(value)){
        case "ANGOLAIS":
            return "Angolais";
        case "ANGLAIS":
            return "Anglais";
        default:
            return "Congolais";
    }
}
function bulletinLocaleForEducationSystem(educationSystem) {
    switch(normalizeEducationSystem(educationSystem)){
        case "ANGOLAIS":
            return "pt";
        case "ANGLAIS":
            return "en";
        default:
            return "fr";
    }
}
}),
"[project]/lib/user-locale.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LOCALE_OPTIONS",
    ()=>LOCALE_OPTIONS,
    "USER_LOCALE_COOKIE",
    ()=>USER_LOCALE_COOKIE,
    "USER_LOCALE_VALUES",
    ()=>USER_LOCALE_VALUES,
    "intlLocaleFromUserLocale",
    ()=>intlLocaleFromUserLocale,
    "isUserLocale",
    ()=>isUserLocale,
    "normalizeUserLocale",
    ()=>normalizeUserLocale,
    "readLocaleFromDocumentCookie",
    ()=>readLocaleFromDocumentCookie,
    "readUserLocalePreference",
    ()=>readUserLocalePreference,
    "userLocaleStorageKey",
    ()=>userLocaleStorageKey,
    "writeLocaleCookie",
    ()=>writeLocaleCookie,
    "writeUserLocalePreference",
    ()=>writeUserLocalePreference
]);
const USER_LOCALE_VALUES = [
    "fr",
    "en",
    "pt"
];
const USER_LOCALE_COOKIE = "eteyelo-locale";
const LOCALE_OPTIONS = [
    {
        value: "fr",
        label: "Français",
        nativeLabel: "Français"
    },
    {
        value: "en",
        label: "English",
        nativeLabel: "English"
    },
    {
        value: "pt",
        label: "Português (Portugal)",
        nativeLabel: "Português (Portugal)"
    }
];
function isUserLocale(value) {
    return typeof value === "string" && USER_LOCALE_VALUES.includes(value);
}
function normalizeUserLocale(value) {
    if (typeof value !== "string") return "fr";
    const base = value.trim().toLowerCase().split("-")[0];
    if (base === "pt") return "pt";
    if (base === "en") return "en";
    if (base === "fr") return "fr";
    return "fr";
}
function intlLocaleFromUserLocale(locale) {
    if (locale === "en") return "en-GB";
    if (locale === "pt") return "pt-PT";
    return "fr-FR";
}
function userLocaleStorageKey(userId) {
    return `eteyelo-locale-${userId}`;
}
function readLocaleFromDocumentCookie() {
    if (typeof document === "undefined") return null;
    const match = document.cookie.split("; ").find((row)=>row.startsWith(`${USER_LOCALE_COOKIE}=`));
    if (!match) return null;
    return normalizeUserLocale(decodeURIComponent(match.split("=")[1] ?? ""));
}
function writeLocaleCookie(locale) {
    if (typeof document === "undefined") return;
    const maxAge = 60 * 60 * 24 * 365;
    document.cookie = `${USER_LOCALE_COOKIE}=${encodeURIComponent(locale)}; path=/; max-age=${maxAge}; samesite=lax`;
}
function readUserLocalePreference(userId) {
    if ("TURBOPACK compile-time truthy", 1) return "fr";
    //TURBOPACK unreachable
    ;
    const cookie = undefined;
    // Compat ancienne clé globale
    const legacy = undefined;
}
function writeUserLocalePreference(locale, userId) {
    writeLocaleCookie(locale);
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
}
}),
"[project]/lib/messaging-locale.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "dayGreetingMessageKey",
    ()=>dayGreetingMessageKey,
    "formatMessagingDate",
    ()=>formatMessagingDate,
    "formatMessagingHello",
    ()=>formatMessagingHello,
    "formatMessagingHelloPlain",
    ()=>formatMessagingHelloPlain,
    "getBranchMessagingLocale",
    ()=>getBranchMessagingLocale,
    "getMessagingTranslator",
    ()=>getMessagingTranslator,
    "messagingLocaleToWhatsAppLang",
    ()=>messagingLocaleToWhatsAppLang,
    "resolveBranchMessagingLocale",
    ()=>resolveBranchMessagingLocale,
    "resolveDayGreetingPeriod",
    ()=>resolveDayGreetingPeriod,
    "resolveMessagingLocaleForUser",
    ()=>resolveMessagingLocaleForUser,
    "resolveSenderMessagingLocale",
    ()=>resolveSenderMessagingLocale
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$core$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/use-intl/dist/esm/development/core.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/education-system.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/user-locale.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
function isAngolaCountry(pays) {
    if (typeof pays !== "string") return false;
    const n = pays.normalize("NFD").replace(/\p{M}/gu, "").trim().toLowerCase();
    return n === "ao" || n === "angola" || n.includes("angola") || n === "republica de angola" || n === "republique d angola";
}
function resolveBranchMessagingLocale(input) {
    if (isAngolaCountry(input.pays)) return "pt";
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["bulletinLocaleForEducationSystem"])(input.educationSystem);
}
function resolveMessagingLocaleForUser(input) {
    if (input.branch) {
        return resolveBranchMessagingLocale(input.branch);
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeUserLocale"])(input.userLocale);
}
const loadNotificationsMessages = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cache"])(async (locale)=>{
    const safe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeUserLocale"])(locale);
    const mod = await __turbopack_context__.f({
        "../messages/en/notifications.json": {
            id: ()=>"[project]/messages/en/notifications.json (json, async loader)",
            module: ()=>__turbopack_context__.A("[project]/messages/en/notifications.json (json, async loader)")
        },
        "../messages/fr/notifications.json": {
            id: ()=>"[project]/messages/fr/notifications.json (json, async loader)",
            module: ()=>__turbopack_context__.A("[project]/messages/fr/notifications.json (json, async loader)")
        },
        "../messages/pt/notifications.json": {
            id: ()=>"[project]/messages/pt/notifications.json (json, async loader)",
            module: ()=>__turbopack_context__.A("[project]/messages/pt/notifications.json (json, async loader)")
        }
    }).import(`../messages/${safe}/notifications.json`);
    return mod.default;
});
async function getMessagingTranslator(locale = "fr") {
    const safe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeUserLocale"])(locale);
    const notifications = await loadNotificationsMessages(safe);
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$core$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createTranslator"])({
        locale: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["intlLocaleFromUserLocale"])(safe),
        messages: {
            notifications
        },
        namespace: "notifications"
    });
    return (key, values)=>t(key, values);
}
function formatMessagingDate(date, locale) {
    return new Intl.DateTimeFormat((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["intlLocaleFromUserLocale"])(locale), {
        dateStyle: "long"
    }).format(date);
}
function messagingLocaleToWhatsAppLang(locale) {
    return locale;
}
const branchLocaleCache = new Map();
function getBranchMessagingLocale(branchId) {
    const existing = branchLocaleCache.get(branchId);
    if (existing) return existing;
    const promise = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branch.findUnique({
        where: {
            id: branchId
        },
        select: {
            educationSystem: true,
            pays: true
        }
    }).then((branch)=>resolveBranchMessagingLocale({
            educationSystem: branch?.educationSystem,
            pays: branch?.pays
        })).catch(()=>"fr");
    branchLocaleCache.set(branchId, promise);
    return promise;
}
async function resolveSenderMessagingLocale(input) {
    if (input.locale) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeUserLocale"])(input.locale);
    if (input.branchId) return getBranchMessagingLocale(input.branchId);
    return "fr";
}
function resolveDayGreetingPeriod(now = new Date(), timeZone = process.env.MESSAGING_TZ?.trim() || process.env.TZ?.trim() || "Africa/Kinshasa") {
    let hour = now.getHours();
    try {
        const raw = new Intl.DateTimeFormat("en-GB", {
            timeZone,
            hour: "numeric",
            hour12: false
        }).format(now);
        const parsed = Number.parseInt(raw, 10);
        if (Number.isFinite(parsed)) hour = parsed;
    } catch  {
    // fuseau invalide → heure locale du process
    }
    if (hour < 12) return "morning";
    if (hour < 18) return "afternoon";
    return "evening";
}
function dayGreetingMessageKey(period = resolveDayGreetingPeriod()) {
    if (period === "morning") return "common.greetingMorning";
    if (period === "afternoon") return "common.greetingAfternoon";
    return "common.greetingEvening";
}
function formatMessagingHello(t, name, now) {
    const greeting = t(dayGreetingMessageKey(resolveDayGreetingPeriod(now)));
    return t("common.hello", {
        greeting,
        name: name.trim() || "…"
    });
}
function formatMessagingHelloPlain(t, name, now) {
    const greeting = t(dayGreetingMessageKey(resolveDayGreetingPeriod(now)));
    return t("common.helloPlain", {
        greeting,
        name: name.trim() || "…"
    });
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/zindua.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "DEFAULT_WHATSAPP_TO",
    ()=>DEFAULT_WHATSAPP_TO,
    "ZINDUA_MAIL_MIRROR_TEMPLATE",
    ()=>ZINDUA_MAIL_MIRROR_TEMPLATE,
    "formatZinduaError",
    ()=>formatZinduaError,
    "getZindua",
    ()=>getZindua,
    "getZinduaWhatsAppStatus",
    ()=>getZinduaWhatsAppStatus,
    "isZinduaConfigured",
    ()=>isZinduaConfigured,
    "mirrorEmailToWhatsApp",
    ()=>mirrorEmailToWhatsApp,
    "resolveWhatsAppTo",
    ()=>resolveWhatsAppTo,
    "sendNewUserCredentialsWhatsApp",
    ()=>sendNewUserCredentialsWhatsApp,
    "sendResetPasswordWhatsApp",
    ()=>sendResetPasswordWhatsApp,
    "sendTransactionalWhatsApp",
    ()=>sendTransactionalWhatsApp,
    "sendTransactionalWhatsAppViaProvider",
    ()=>sendTransactionalWhatsAppViaProvider,
    "sendWhatsApp",
    ()=>sendWhatsApp,
    "sendWhatsAppTest",
    ()=>sendWhatsAppTest,
    "toE164Phone",
    ()=>toE164Phone
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$zindua$2f$sdk$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@zindua/sdk/dist/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging-client.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/whatsapp-settings.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$pace$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/whatsapp-pace.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging-locale.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
function outcomeFromSendResult(result, disabledMessage = "Envoi WhatsApp désactivé (paramètres ou .env).") {
    if (!result) {
        return {
            sent: false,
            error: disabledMessage,
            channel: "none"
        };
    }
    if (!result.success) {
        return {
            sent: false,
            channel: "none",
            error: result.status ? `WhatsApp non délivré (${result.status}).` : "WhatsApp non délivré."
        };
    }
    return {
        sent: true,
        channel: "whatsapp"
    };
}
function formatZinduaError(error) {
    if (typeof error === "string") {
        return summarizeProviderError(error);
    }
    if (error && typeof error === "object" && "code" in error) {
        const code = String(error.code ?? "");
        if (code === "WHATSAPP_NUMBER_INVALID" || code === "INVALID_JID") {
            return "Ce numéro n’a pas WhatsApp. Vérifiez le numéro et réessayez.";
        }
        if (code === "WHATSAPP_TIMEOUT") {
            return "WhatsApp met trop de temps à répondre. Réessayez dans un instant.";
        }
        if (code === "WHATSAPP_CONNECTION_ERROR" || code === "WHATSAPP_PROVIDER_ERROR") {
            return "L’envoi WhatsApp a échoué. Réessayez plus tard.";
        }
        if (code === "WHATSAPP_NOT_CONNECTED") {
            return "WhatsApp n'est pas connecté — ouvrez le dashboard et scannez le QR.";
        }
        if ("message" in error && typeof error.message === "string" && error.message.trim()) {
            return summarizeProviderError(error.message);
        }
    }
    if (error && typeof error === "object" && "status" in error && Number(error.status) === 422) {
        return "Ce numéro n’a pas WhatsApp. Vérifiez le numéro et réessayez.";
    }
    if (error instanceof Error && error.message.trim()) {
        return summarizeProviderError(error.message);
    }
    return "Échec d'envoi WhatsApp.";
}
/** Évite de polluer les logs PM2 avec du HTML nginx (504/502…). */ function summarizeProviderError(raw) {
    const text = raw.trim();
    if (/WHATSAPP_NUMBER_INVALID/i.test(text) || /n[’']a pas WhatsApp/i.test(text) || /n[’']est pas enregistré sur WhatsApp/i.test(text) || /ne possède pas de compte WhatsApp/i.test(text) || /not (a )?whatsapp/i.test(text)) {
        return "Ce numéro n’a pas WhatsApp. Vérifiez le numéro et réessayez.";
    }
    if (/WHATSAPP_TIMEOUT/i.test(text) || /met trop de temps à répondre/i.test(text) || /504\s*Gateway\s*Time-?out/i.test(text) || /<title>504/i.test(text)) {
        return "WhatsApp met trop de temps à répondre. Réessayez dans un instant.";
    }
    if (/502\s*Bad\s*Gateway/i.test(text) || /<title>502/i.test(text)) {
        return "L’envoi WhatsApp a échoué. Réessayez plus tard.";
    }
    if (/503\s*Service/i.test(text) || /<title>503/i.test(text)) {
        return "Gateway WhatsApp 503 — service messaging indisponible.";
    }
    if (text.startsWith("<!DOCTYPE") || text.startsWith("<html")) {
        return "Réponse HTML inattendue du gateway messaging (pas JSON API).";
    }
    return text.slice(0, 500);
}
const DEFAULT_WHATSAPP_TO = "+243971651881";
const ZINDUA_MAIL_MIRROR_TEMPLATE = process.env.ZINDUA_WHATSAPP_MAIL_TEMPLATE?.trim() || "notification";
const APP_NAME = process.env.APP_NAME?.trim() || "Klambocore";
const WHATSAPP_CODE_MAX = 3500;
/** Zindua refuse les caractères de contrôle (\\n, \\t, …) dans les variables. */ function sanitizeWhatsAppVariable(value) {
    return value.replace(/\r\n/g, "\n").replace(/[\r\n\t]+/g, " | ").replace(/[^\S\n]+/g, " ").replace(/( \| ){2,}/g, " | ").replace(/[\u0000-\u001F\u007F]/g, "").trim();
}
function truncateWhatsAppCode(value) {
    const cleaned = sanitizeWhatsAppVariable(value);
    if (cleaned.length <= WHATSAPP_CODE_MAX) return cleaned;
    return `${cleaned.slice(0, WHATSAPP_CODE_MAX - 1)}…`;
}
function getApiKey(override) {
    return override?.trim() || process.env.ZINDUA_API_KEY?.trim() || null;
}
function getSiteUrl(override) {
    const fromOverride = override?.replace(/\/$/, "").trim();
    if (fromOverride) return fromOverride;
    return process.env.ZINDUA_SITE_URL?.replace(/\/$/, "") || ("TURBOPACK compile-time value", "http://localhost:3017")?.replace(/\/$/, "") || process.env.BETTER_AUTH_URL?.replace(/\/$/, "") || undefined;
}
function isZinduaConfigured() {
    return Boolean(getApiKey());
}
function getZindua(options) {
    const apiKey = getApiKey(options?.apiKey);
    if (!apiKey) {
        throw new Error("Clé API Zindua manquante (Paramètres WhatsApp ou ZINDUA_API_KEY).");
    }
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$zindua$2f$sdk$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Zindua"]({
        apiKey,
        siteUrl: getSiteUrl(options?.siteUrl)
    });
}
function toE164Phone(phone) {
    const trimmed = phone.trim();
    if (!trimmed) {
        throw new Error("Numéro WhatsApp vide.");
    }
    let digits = trimmed.replace(/\D/g, "");
    if (!digits) {
        throw new Error("Numéro non reconnu. Vérifiez le numéro et réessayez.");
    }
    // 0XXXXXXXXX (10 chiffres locaux RDC)
    if (digits.startsWith("0") && digits.length === 10) {
        digits = `243${digits.slice(1)}`;
    } else if (digits.length === 9 && /^[89]/.test(digits)) {
        digits = `243${digits}`;
    }
    if (digits.length < 10) {
        throw new Error("Numéro WhatsApp trop court.");
    }
    return `+${digits}`;
}
function resolveWhatsAppTo(phone) {
    if (!phone?.trim()) return null;
    try {
        const e164 = toE164Phone(phone);
        const digits = e164.replace(/\D/g, "");
        if (digits.length < 11) return null;
        // Placeholder fréquent à la création élève / centre
        if (/^2430+$/.test(digits) || /^0+$/.test(digits)) return null;
        return e164;
    } catch  {
        return null;
    }
}
async function sendWhatsApp(options) {
    const config = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getWhatsAppRuntimeConfig"])(options.organizationId);
    if (!config.enabled && !options.force) {
        if ("TURBOPACK compile-time truthy", 1) {
            // eslint-disable-next-line no-console
            console.info(`[sendWhatsApp] skip (WhatsApp désactivé) to=${options.to ?? ""}`);
        }
        return null;
    }
    if (!config.apiKey) {
        throw new Error(`Clé API manquante pour ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["providerLabel"])(config.provider)} (Paramètres WhatsApp ou .env).`);
    }
    const template = options.template ?? config.template ?? ZINDUA_MAIL_MIRROR_TEMPLATE;
    const to = toE164Phone(options.to ?? DEFAULT_WHATSAPP_TO);
    const raw = options.variables ?? {};
    const variables = {};
    for (const [key, value] of Object.entries(raw)){
        if (value != null && value !== "") {
            variables[key] = key === "code" ? truncateWhatsAppCode(value) : sanitizeWhatsAppVariable(value);
        }
    }
    const queueKind = options.queueKind ?? "other";
    // Klambo / Meta : le pacing vit dans l’API (file appareil). Pas de double délai ici.
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["usesMessagingApi"])(config.provider)) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$pace$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withWhatsAppGuardianRetry"])(async ()=>{
            const client = new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MessagingClient"]({
                apiKey: config.apiKey,
                baseUrl: config.baseUrl
            });
            const res = config.provider === "klambo" ? await client.send({
                to,
                channel: "whatsapp",
                type: "text",
                text: variables.code || Object.values(variables).filter(Boolean).join(" | "),
                queue_kind: queueKind
            }) : await client.send({
                to,
                channel: "whatsapp",
                type: "template",
                template,
                lang: options.lang ?? "fr",
                variables,
                queue_kind: queueKind
            });
            return {
                success: res.success,
                logId: res.logId,
                status: res.status
            };
        }, formatZinduaError);
    }
    // Zindua : pacing local (ne passe pas par Klambo API)
    const paceProfile = "qr";
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$pace$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["enqueueWhatsAppTask"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$pace$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withWhatsAppGuardianRetry"])(async ()=>{
            const client = getZindua({
                siteUrl: config.siteUrl,
                apiKey: config.apiKey
            });
            const res = await client.send({
                to,
                channel: "whatsapp",
                template,
                lang: options.lang ?? "fr",
                variables
            });
            return {
                success: Boolean(res.success),
                logId: res.logId,
                status: res.status
            };
        }, formatZinduaError), paceProfile, queueKind);
}
async function mirrorEmailToWhatsApp(options) {
    const config = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getWhatsAppRuntimeConfig"])(options.organizationId);
    if (!config.enabled) {
        if ("TURBOPACK compile-time truthy", 1) {
            // eslint-disable-next-line no-console
            console.info(`[mirrorEmailToWhatsApp] WhatsApp off — skip to=${options.to} subject=${options.subject}`);
        }
        return null;
    }
    const to = resolveWhatsAppTo(options.to);
    if (!to) {
        // eslint-disable-next-line no-console
        console.warn(`[mirrorEmailToWhatsApp] numéro invalide (« ${options.to} »), skip subject=${options.subject}`);
        return null;
    }
    // Le template n’accepte que {{code}} (sans \\n — Zindua refuse les control chars).
    const code = truncateWhatsAppCode(`${options.subject.trim()} | ${options.body.trim()}`);
    try {
        const result = await sendWhatsApp({
            to,
            template: config.template,
            organizationId: options.organizationId,
            lang: options.lang ?? "fr",
            queueKind: "mirror",
            variables: {
                code
            }
        });
        if (!result) return null;
        // eslint-disable-next-line no-console
        console.info(`[mirrorEmailToWhatsApp] ok to=${to} logId=${result.logId} status=${result.status}`);
        return result;
    } catch (error) {
        // eslint-disable-next-line no-console
        console.warn("[mirrorEmailToWhatsApp] échec:", formatZinduaError(error));
        return null;
    }
}
function resolveWhatsAppLoginUrl(loginUrl) {
    const raw = loginUrl?.trim() || ("TURBOPACK compile-time value", "http://localhost:3017")?.replace(/\/$/, "") || "https://klambocore.com";
    // Évite …/auth/sign-in/auth/sign-in si loginUrl est déjà complet
    if (/\/auth\/sign-in\/?$/i.test(raw)) return raw.replace(/\/$/, "");
    return `${raw.replace(/\/$/, "")}/auth/sign-in`;
}
function buildWhatsAppBody(parts) {
    return truncateWhatsAppCode(parts.map((part)=>part?.trim()).filter((part)=>Boolean(part)).join(" | "));
}
async function sendTransactionalWhatsAppViaProvider(options) {
    const to = resolveWhatsAppTo(options.to);
    if (!to) {
        return {
            sent: false,
            error: "Ce numéro n’a pas WhatsApp. Vérifiez le numéro et réessayez.",
            channel: "none"
        };
    }
    const locale = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveSenderMessagingLocale"])({
        locale: options.locale,
        branchId: options.branchId
    });
    try {
        const result = await sendWhatsApp({
            to,
            organizationId: options.organizationId,
            lang: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["messagingLocaleToWhatsAppLang"])(locale),
            queueKind: options.queueKind ?? "other",
            variables: {
                code: buildWhatsAppBody(options.parts)
            },
            attachments: options.attachments
        });
        return outcomeFromSendResult(result);
    } catch (error) {
        const message = formatZinduaError(error);
        // eslint-disable-next-line no-console
        console.warn("[sendTransactionalWhatsAppViaProvider] échec:", message);
        return {
            sent: false,
            error: message,
            channel: "none"
        };
    }
}
async function sendTransactionalWhatsApp(options) {
    const { deliverSchoolNotify } = await __turbopack_context__.A("[project]/lib/notify/deliver-school-notify.ts [app-route] (ecmascript, async loader)");
    const result = await deliverSchoolNotify(options);
    return {
        sent: result.sent,
        error: result.error,
        channel: result.channel
    };
}
async function sendNewUserCredentialsWhatsApp(options) {
    const to = resolveWhatsAppTo(options.to);
    if (!to) {
        // eslint-disable-next-line no-console
        console.warn(`[sendNewUserCredentialsWhatsApp] numéro invalide (« ${options.to} »)`);
        return {
            sent: false,
            error: "Numéro non reconnu. Vérifiez le numéro et réessayez.",
            channel: "none"
        };
    }
    const locale = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveSenderMessagingLocale"])({
        locale: options.locale,
        branchId: options.branchId
    });
    const t = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getMessagingTranslator"])(locale);
    const loginUrl = resolveWhatsAppLoginUrl(options.loginUrl);
    const displayName = options.name.trim() || t("common.defaultParent");
    const role = options.role?.trim() || t("common.defaultRole");
    const branchLabel = options.branchName?.trim() || null;
    const brand = branchLabel || APP_NAME;
    const { prepareNotifyDelivery } = await __turbopack_context__.A("[project]/lib/notify/notify-message-card.ts [app-route] (ecmascript, async loader)");
    const hello = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingHello"])(t, displayName);
    const { parts: waParts, richBody } = prepareNotifyDelivery({
        tone: "amber",
        brand,
        title: t("accountCreate.title"),
        intro: `${hello} ${t("accountCreate.intro", {
            app: APP_NAME,
            context: t("accountCreate.contextRole", {
                role
            })
        })}`.trim(),
        rows: [
            {
                label: t("common.role"),
                value: role
            },
            {
                label: t("common.email"),
                value: options.email,
                kind: "email"
            },
            {
                label: t("common.temporaryPassword"),
                value: options.temporaryPassword,
                kind: "secret"
            }
        ],
        note: t("accountCreate.waSecurity"),
        cta: {
            label: t("common.signInKlambo"),
            href: loginUrl
        }
    });
    try {
        // Inbox Klambo d'abord ; gateway WhatsApp en secours (file + pacing).
        const { deliverSchoolNotify } = await __turbopack_context__.A("[project]/lib/notify/deliver-school-notify.ts [app-route] (ecmascript, async loader)");
        const result = await deliverSchoolNotify({
            to,
            organizationId: options.organizationId,
            locale,
            branchId: options.branchId,
            queueKind: "credentials",
            parts: waParts,
            richBody
        });
        if (result.sent) {
            // eslint-disable-next-line no-console
            console.info(`[sendNewUserCredentialsWhatsApp] ok to=${to} channel=${result.channel}`);
        }
        return {
            sent: result.sent,
            error: result.error,
            channel: result.channel
        };
    } catch (error) {
        const errMsg = formatZinduaError(error);
        // eslint-disable-next-line no-console
        console.warn("[sendNewUserCredentialsWhatsApp] échec:", errMsg);
        return {
            sent: false,
            error: errMsg,
            channel: "none"
        };
    }
}
async function sendResetPasswordWhatsApp(options) {
    const to = resolveWhatsAppTo(options.to);
    if (!to) {
        // eslint-disable-next-line no-console
        console.warn(`[sendResetPasswordWhatsApp] numéro invalide (« ${options.to} »)`);
        return {
            sent: false,
            error: "Numéro non reconnu. Vérifiez le numéro et réessayez.",
            channel: "none"
        };
    }
    const locale = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveSenderMessagingLocale"])({
        locale: options.locale,
        branchId: options.branchId
    });
    const t = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getMessagingTranslator"])(locale);
    const loginUrl = resolveWhatsAppLoginUrl(options.loginUrl);
    const displayName = options.name.trim() || t("common.defaultParent");
    const branchLabel = options.branchName?.trim() || null;
    const brand = branchLabel || APP_NAME;
    const { prepareNotifyDelivery } = await __turbopack_context__.A("[project]/lib/notify/notify-message-card.ts [app-route] (ecmascript, async loader)");
    const hello = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingHello"])(t, displayName);
    const { parts: waParts, richBody } = prepareNotifyDelivery({
        tone: "amber",
        brand,
        title: t("passwordReset.title"),
        intro: `${hello} ${t("passwordReset.intro", {
            app: APP_NAME
        })}`.trim(),
        rows: [
            {
                label: t("common.email"),
                value: options.email,
                kind: "email"
            },
            {
                label: t("common.newPassword"),
                value: options.temporaryPassword,
                kind: "secret"
            }
        ],
        note: t("passwordReset.waSecurity"),
        cta: {
            label: t("common.signInKlambo"),
            href: loginUrl
        }
    });
    try {
        const { deliverSchoolNotify } = await __turbopack_context__.A("[project]/lib/notify/deliver-school-notify.ts [app-route] (ecmascript, async loader)");
        const result = await deliverSchoolNotify({
            to,
            organizationId: options.organizationId,
            locale,
            branchId: options.branchId,
            queueKind: "credentials",
            parts: waParts,
            richBody
        });
        if (result.sent) {
            // eslint-disable-next-line no-console
            console.info(`[sendResetPasswordWhatsApp] ok to=${to} channel=${result.channel}`);
        } else if (result.error) {
            // eslint-disable-next-line no-console
            console.warn(`[sendResetPasswordWhatsApp] échec: ${formatZinduaError(result.error)}`);
        }
        return {
            sent: result.sent,
            error: result.error,
            channel: result.channel
        };
    } catch (error) {
        const errMsg = formatZinduaError(error);
        // eslint-disable-next-line no-console
        console.warn("[sendResetPasswordWhatsApp] échec:", errMsg);
        return {
            sent: false,
            error: errMsg,
            channel: "none"
        };
    }
}
async function getZinduaWhatsAppStatus(organizationId) {
    const config = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getWhatsAppRuntimeConfig"])(organizationId);
    const base = {
        sendingEnabled: config.enabled,
        envEnabled: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isEnvWhatsAppEnabled"])(),
        connected: false,
        status: null,
        setupUrl: null,
        projectName: null,
        provider: config.provider
    };
    if (config.provider === "inbox") {
        return {
            ...base,
            sendingEnabled: false,
            connected: true,
            status: "inbox",
            projectName: "Klambo Inbox (messagerie app)",
            envEnabled: false
        };
    }
    if (!config.apiKey) {
        return {
            ...base,
            error: `Clé API ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["providerLabel"])(config.provider)} manquante.`
        };
    }
    try {
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["usesMessagingApi"])(config.provider)) {
            const client = new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MessagingClient"]({
                apiKey: config.apiKey,
                baseUrl: config.baseUrl
            });
            const project = await client.getProject();
            const isMeta = config.provider === "meta" || project.whatsapp_provider === "meta";
            if (isMeta) {
                return {
                    ...base,
                    connected: true,
                    status: "connected",
                    setupUrl: config.baseUrl ? `${config.baseUrl.replace(/\/$/, "")}` : null,
                    projectName: project.name ? `${project.name} · Meta Cloud` : "Meta Cloud API"
                };
            }
            const devices = await client.listDevices().catch(()=>[]);
            const connected = devices.some((d)=>d.status === "connected");
            const phone = devices.find((d)=>d.phone)?.phone;
            return {
                ...base,
                connected,
                status: connected ? "connected" : devices[0]?.status ?? "disconnected",
                setupUrl: config.baseUrl ? `${config.baseUrl.replace(/\/$/, "")}` : null,
                projectName: phone ? `${project.name} · ${phone}` : project.name ?? null
            };
        }
        const project = await getZindua({
            siteUrl: config.siteUrl,
            apiKey: config.apiKey
        }).getProject();
        const channel = project.channels?.whatsapp;
        return {
            ...base,
            connected: Boolean(channel?.ready ?? project.checklist?.canSendWhatsapp),
            status: channel?.status ?? null,
            setupUrl: channel?.setupUrl ?? null,
            projectName: project.project?.name ?? null
        };
    } catch (error) {
        return {
            ...base,
            error: formatZinduaError(error)
        };
    }
}
async function sendWhatsAppTest(options) {
    const to = resolveWhatsAppTo(options.to);
    if (!to) {
        return {
            sent: false,
            error: "Numéro non reconnu. Vérifiez le numéro et réessayez."
        };
    }
    const config = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getWhatsAppRuntimeConfig"])(options.organizationId);
    if (config.provider === "inbox") {
        return {
            sent: false,
            error: "Canal actif = Klambo Inbox. Basculez sur Zindua / KlamboWhatsapp / Meta pour un test WhatsApp."
        };
    }
    const label = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["providerLabel"])(config.provider);
    const locale = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveSenderMessagingLocale"])({
        locale: options.locale
    });
    try {
        const result = await sendWhatsApp({
            to,
            organizationId: options.organizationId,
            force: true,
            lang: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["messagingLocaleToWhatsAppLang"])(locale),
            queueKind: "test",
            variables: {
                code: `Test Klambocore — vérification ${label}. Ignorez si vous n'êtes pas concerné.`
            }
        });
        return outcomeFromSendResult(result, "Envoi WhatsApp désactivé.");
    } catch (error) {
        return {
            sent: false,
            error: formatZinduaError(error)
        };
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/notification-channels-shared.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEFAULT_NOTIFICATION_CHANNEL",
    ()=>DEFAULT_NOTIFICATION_CHANNEL,
    "NOTIFICATION_EVENT_KEYS",
    ()=>NOTIFICATION_EVENT_KEYS,
    "NOTIFICATION_EVENT_META",
    ()=>NOTIFICATION_EVENT_META,
    "emptyNotificationChannelsMap",
    ()=>emptyNotificationChannelsMap,
    "parseNotificationChannels",
    ()=>parseNotificationChannels,
    "serializeNotificationChannels",
    ()=>serializeNotificationChannels
]);
const NOTIFICATION_EVENT_KEYS = [
    "attendance",
    "results",
    "teacherSchedule",
    "payment",
    "accountCreate",
    "profileUpdate",
    "passwordReset",
    "inscription",
    "communique",
    "calendarEvent",
    "invitation",
    "payroll",
    "emailVerification",
    "ownerDailyFinance",
    "liveCourse"
];
const DEFAULT_NOTIFICATION_CHANNEL = {
    email: true,
    whatsapp: true
};
const NOTIFICATION_EVENT_META = [
    {
        key: "attendance",
        label: "Présences / absences",
        hint: "Absence, justification, acceptation, refus, retour."
    },
    {
        key: "results",
        label: "Résultats scolaires",
        hint: "Bouton « Notifier les parents » sur les résultats."
    },
    {
        key: "teacherSchedule",
        label: "Horaire enseignants",
        hint: "PDF de l'horaire envoyé aux enseignants depuis Horaire global (WhatsApp)."
    },
    {
        key: "payment",
        label: "Paiement",
        hint: "Encaissement, modification ou annulation."
    },
    {
        key: "accountCreate",
        label: "Création de compte",
        hint: "Identifiants temporaires (parent, élève, personnel, membre)."
    },
    {
        key: "profileUpdate",
        label: "Modification de profil",
        hint: "Changement des informations du compte."
    },
    {
        key: "passwordReset",
        label: "Réinitialisation du mot de passe",
        hint: "Nouveau mot de passe temporaire."
    },
    {
        key: "inscription",
        label: "Inscription élève",
        hint: "Confirmation de demande d'inscription."
    },
    {
        key: "communique",
        label: "Communiqué",
        hint: "Interrupteurs prêts ; l'envoi aux parents viendra ensuite.",
        comingSoon: true
    },
    {
        key: "calendarEvent",
        label: "Événement calendrier",
        hint: "Interrupteurs prêts ; l'envoi aux parents viendra ensuite.",
        comingSoon: true
    },
    {
        key: "invitation",
        label: "Invitation membre",
        hint: "Invitation à rejoindre l'organisation."
    },
    {
        key: "payroll",
        label: "Paie",
        hint: "Retenue estimée liée à un événement de présence."
    },
    {
        key: "emailVerification",
        label: "Vérification d'email",
        hint: "L'e-mail reste obligatoire pour activer le compte.",
        emailForced: true
    },
    {
        key: "ownerDailyFinance",
        label: "Situation quotidienne (propriétaire)",
        hint: "Caisse et nouveaux inscrits, toutes les branches, vers 17h55 — destinataires : owner/propriétaire, admin/gestionnaire et admin/propriétaire (jamais le dimanche ni un jour férié calendrier)."
    },
    {
        key: "liveCourse",
        label: "Cours en ligne (live)",
        hint: "Live programmé ou démarré. WhatsApp / Klambo : élèves et parents des classes, et invités. Mail : enseignants, personnel et élèves invités."
    }
];
function emptyNotificationChannelsMap() {
    return Object.fromEntries(NOTIFICATION_EVENT_KEYS.map((key)=>[
            key,
            {
                ...DEFAULT_NOTIFICATION_CHANNEL
            }
        ]));
}
function parseNotificationChannels(raw, options) {
    const map = emptyNotificationChannelsMap();
    const source = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : null;
    if (source) {
        for (const key of NOTIFICATION_EVENT_KEYS){
            const row = source[key];
            if (!row || typeof row !== "object" || Array.isArray(row)) continue;
            const flags = row;
            map[key] = {
                email: flags.email !== false,
                whatsapp: flags.whatsapp !== false
            };
        }
    } else if (options?.notifyParentOnPayment === false) {
        map.payment = {
            email: false,
            whatsapp: false
        };
    }
    map.emailVerification.email = true;
    return map;
}
function serializeNotificationChannels(input) {
    const parsed = parseNotificationChannels(input);
    parsed.emailVerification.email = true;
    return parsed;
}
}),
"[project]/lib/notification-channels.ts [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "getNotificationPolicy",
    ()=>getNotificationPolicy,
    "resolveNotificationChannels",
    ()=>resolveNotificationChannels
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/whatsapp-settings.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notification-channels-shared.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
async function getNotificationPolicy(organizationId) {
    if (!organizationId?.trim()) {
        return {
            emailMaster: true,
            whatsappMaster: await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isMessagingNotifyEnabled"])(null),
            events: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["emptyNotificationChannelsMap"])()
        };
    }
    const org = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organization.findUnique({
        where: {
            id: organizationId
        },
        select: {
            emailNotificationsEnabled: true,
            whatsappEnabled: true,
            notificationChannels: true,
            notifyParentOnPayment: true
        }
    });
    return {
        emailMaster: org?.emailNotificationsEnabled ?? true,
        whatsappMaster: await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isMessagingNotifyEnabled"])(organizationId),
        events: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseNotificationChannels"])(org?.notificationChannels, {
            notifyParentOnPayment: org?.notifyParentOnPayment ?? true
        })
    };
}
async function resolveNotificationChannels(organizationId, event) {
    const policy = await getNotificationPolicy(organizationId);
    const row = policy.events[event] ?? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_NOTIFICATION_CHANNEL"];
    const email = event === "emailVerification" ? true : policy.emailMaster && row.email;
    // « whatsapp » = canal mobile (inbox Klambo ou gateway WhatsApp)
    const whatsapp = row.whatsapp && await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isMessagingNotifyEnabled"])(organizationId);
    return {
        email,
        whatsapp
    };
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/email/send-new-user-credentials.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "sendNewUserCredentialsEmail",
    ()=>sendNewUserCredentialsEmail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$deliverable$2d$mailbox$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/deliverable-mailbox.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/mailer.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/email-layout.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/zindua.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/notification-channels.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging-locale.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
const APP_NAME = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_APP_NAME"];
async function sendNewUserCredentialsEmail(input) {
    const { to, name, temporaryPassword } = input;
    const allow = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveNotificationChannels"])(input.organizationId, "accountCreate");
    if (!allow.email && !allow.whatsapp) {
        return {
            emailSent: false,
            whatsappSent: false,
            mobileChannel: "none"
        };
    }
    const locale = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveSenderMessagingLocale"])({
        locale: input.locale,
        branchId: input.branchId
    });
    const t = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getMessagingTranslator"])(locale);
    const role = input.role?.trim() || t("common.defaultRole");
    const organizationName = input.organizationName?.trim();
    const branchName = input.branchName?.trim();
    const branchPhone = input.branchPhone?.trim();
    const branchAddress = input.branchAddress?.trim();
    const loginUrl = input.loginUrl ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSignInUrl"])();
    const contextParts = [
        t("accountCreate.contextRole", {
            role
        }),
        organizationName ? t("accountCreate.contextOrg", {
            org: organizationName
        }) : null,
        branchName ? t("accountCreate.contextBranch", {
            branch: branchName
        }) : null
    ].filter(Boolean);
    const context = contextParts.join(", ");
    const subject = t("accountCreate.subject", {
        app: APP_NAME
    });
    const helloPlain = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingHelloPlain"])(t, name);
    const introText = `${helloPlain}, ${t("accountCreate.intro", {
        app: APP_NAME,
        context
    })}`;
    const text = [
        helloPlain,
        "",
        t("accountCreate.bodyLead", {
            app: APP_NAME,
            context
        }),
        "",
        `${t("common.email")} : ${to}`,
        `${t("common.role")} : ${role}`,
        ...organizationName ? [
            `${t("common.organization")} : ${organizationName}`
        ] : [],
        ...branchName ? [
            `${t("common.branch")} : ${branchName}`
        ] : [],
        ...branchPhone ? [
            `${t("common.branchPhone")} : ${branchPhone}`
        ] : [],
        ...branchAddress ? [
            `${t("common.branchAddress")} : ${branchAddress}`
        ] : [],
        `${t("common.temporaryPassword")} : ${temporaryPassword}`,
        "",
        t("common.connectHere", {
            url: loginUrl
        }),
        "",
        t("accountCreate.securityNote"),
        "",
        t("common.signatureTeam", {
            app: APP_NAME
        })
    ].join("\n");
    const infoRows = [
        {
            label: t("common.email"),
            valueHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(to)
        },
        {
            label: t("common.role"),
            valueHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(role)
        },
        ...organizationName ? [
            {
                label: t("common.organization"),
                valueHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(organizationName)
            }
        ] : [],
        ...branchName ? [
            {
                label: t("common.branch"),
                valueHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(branchName)
            }
        ] : [],
        ...branchPhone ? [
            {
                label: t("common.branchPhone"),
                valueHtml: `<a href="tel:${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(branchPhone)}" style="color:#1d4ed8;text-decoration:none;">${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(branchPhone)}</a>`
            }
        ] : [],
        {
            label: t("common.temporaryPassword"),
            valueHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["emailSecretValue"])(temporaryPassword)
        },
        {
            label: t("common.login"),
            valueHtml: `<a href="${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(loginUrl)}" style="color:#1d4ed8;text-decoration:none;">klambocore.com</a>`
        }
    ];
    const bodyHtml = `
    ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["emailInfoCard"])(infoRows)}
    <p style="margin:0;font-size:14px;line-height:1.7;color:#64748b;">
      ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(t("accountCreate.securityNote"))}
    </p>
  `;
    const html = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["emailLayoutHtml"])({
        appName: APP_NAME,
        title: t("accountCreate.title"),
        intro: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(introText),
        bodyHtml,
        cta: {
            href: loginUrl,
            label: t("common.signInKlambo")
        },
        branchContact: {
            name: branchName,
            phone: branchPhone,
            address: branchAddress
        }
    });
    if (allow.email) {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendMail"])({
            to,
            organizationId: input.organizationId,
            notificationEvent: "accountCreate",
            subject,
            text,
            html
        });
    }
    let whatsappSent = false;
    let whatsappError;
    let mobileChannel;
    if (allow.whatsapp && input.phone?.trim()) {
        const wa = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendNewUserCredentialsWhatsApp"])({
            to: input.phone,
            name,
            email: to,
            temporaryPassword,
            role,
            organizationName,
            branchName,
            loginUrl,
            organizationId: input.organizationId,
            branchId: input.branchId,
            locale
        });
        whatsappSent = wa.sent;
        whatsappError = wa.error;
        mobileChannel = wa.channel ?? (wa.sent ? "whatsapp" : "none");
    }
    return {
        emailSent: allow.email && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$deliverable$2d$mailbox$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isDeliverableMailbox"])(to),
        whatsappSent,
        whatsappError,
        mobileChannel
    };
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/university-lmd-labels.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Appellations officielles du calendrier LMD (ESU RDC) — reservees a UNIVERSITE.
 * Fichier sans dependance pour eviter les imports circulaires.
 */ __turbopack_context__.s([
    "UNIVERSITY_LMD_CALENDAR_OUTLINE",
    ()=>UNIVERSITY_LMD_CALENDAR_OUTLINE,
    "UNIVERSITY_LMD_LABELS",
    ()=>UNIVERSITY_LMD_LABELS,
    "UNIVERSITY_NOTES_LABELS",
    ()=>UNIVERSITY_NOTES_LABELS
]);
const UNIVERSITY_LMD_LABELS = {
    academicYear: "Année académique",
    academicYearPlural: "Années académiques",
    firstSemester: "Premier semestre",
    secondSemester: "Deuxième semestre",
    courses: "Cours",
    evaluations: "Évaluations",
    firstSession: "Première session",
    secondSession: "Deuxième session",
    /** Alias historiques — periodes retirees du calendrier actif. */ deliberations: "Délibérations",
    defense: "Défense de TFC ou de mémoire (pour les finalistes)"
};
const UNIVERSITY_NOTES_LABELS = {
    session: "Session",
    sessionPlaceholder: "Sélectionner une session",
    courseAuditoire: "Cours · Auditoire",
    coursesAndAuditoires: "Cours et auditoires",
    auditoire: "Auditoire",
    course: "Cours",
    auditoireUndefined: "Auditoire non défini"
};
const UNIVERSITY_LMD_CALENDAR_OUTLINE = [
    {
        semester: UNIVERSITY_LMD_LABELS.firstSemester,
        periods: [
            UNIVERSITY_LMD_LABELS.courses,
            UNIVERSITY_LMD_LABELS.evaluations,
            UNIVERSITY_LMD_LABELS.firstSession
        ]
    },
    {
        semester: UNIVERSITY_LMD_LABELS.secondSemester,
        periods: [
            UNIVERSITY_LMD_LABELS.courses,
            UNIVERSITY_LMD_LABELS.evaluations,
            UNIVERSITY_LMD_LABELS.secondSession
        ]
    }
];
}),
"[project]/lib/academic-structure.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ACADEMIC_STRUCTURES",
    ()=>ACADEMIC_STRUCTURES,
    "BRANCH_TYPES",
    ()=>BRANCH_TYPES,
    "areAllAcademicGroupsComplete",
    ()=>areAllAcademicGroupsComplete,
    "buildEmptySubjectGroupScores",
    ()=>buildEmptySubjectGroupScores,
    "buildPeriodFieldMap",
    ()=>buildPeriodFieldMap,
    "filterPeriodsForGroup",
    ()=>filterPeriodsForGroup,
    "getAcademicGroupByOrder",
    ()=>getAcademicGroupByOrder,
    "getAcademicGroupByPeriodKey",
    ()=>getAcademicGroupByPeriodKey,
    "getAcademicGroupExamLabel",
    ()=>getAcademicGroupExamLabel,
    "getAcademicGroupLabels",
    ()=>getAcademicGroupLabels,
    "getAcademicGroupPeriodKeys",
    ()=>getAcademicGroupPeriodKeys,
    "getAcademicGroupTotalKey",
    ()=>getAcademicGroupTotalKey,
    "getAcademicPeriodAliases",
    ()=>getAcademicPeriodAliases,
    "getAcademicPeriodKey",
    ()=>getAcademicPeriodKey,
    "getAcademicPeriodLabels",
    ()=>getAcademicPeriodLabels,
    "getAcademicPeriodOrder",
    ()=>getAcademicPeriodOrder,
    "getAcademicPeriodOrderForSemester",
    ()=>getAcademicPeriodOrderForSemester,
    "getAcademicStructure",
    ()=>getAcademicStructure,
    "getActivePeriodKeys",
    ()=>getActivePeriodKeys,
    "getGroupPeriodLabelAliases",
    ()=>getGroupPeriodLabelAliases,
    "getGroupPeriodLabels",
    ()=>getGroupPeriodLabels,
    "getGroupPeriodOrder",
    ()=>getGroupPeriodOrder,
    "getPeriodStorageGroupKey",
    ()=>getPeriodStorageGroupKey,
    "getStorageGroupKey",
    ()=>getStorageGroupKey,
    "isAcademicExamPeriodName",
    ()=>isAcademicExamPeriodName,
    "isAcademicGroupComplete",
    ()=>isAcademicGroupComplete,
    "isManagedBranchType",
    ()=>isManagedBranchType,
    "normalizeAcademicPeriodLabel",
    ()=>normalizeAcademicPeriodLabel,
    "normalizeBranchType",
    ()=>normalizeBranchType,
    "resolveAcademicPeriodConfig",
    ()=>resolveAcademicPeriodConfig
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/university-lmd-labels.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/education-system.ts [app-route] (ecmascript)");
;
;
const BRANCH_TYPES = [
    "PRIMAIRE",
    "SECONDAIRE",
    "ATELIER",
    "CENTRE_FORMATION",
    "UNIVERSITE"
];
const TERM_PERIOD_GROUPS_PT = [
    {
        key: "trim1",
        label: "1.º Trimestre",
        order: 1,
        periods: [
            {
                key: "p1",
                label: "1.ª Período",
                groupLabel: "1.º Trimestre",
                order: 1,
                kind: "PERIOD"
            }
        ]
    },
    {
        key: "trim2",
        label: "2.º Trimestre",
        order: 2,
        periods: [
            {
                key: "p2",
                label: "2.ª Período",
                groupLabel: "2.º Trimestre",
                order: 2,
                kind: "PERIOD"
            }
        ]
    },
    {
        key: "trim3",
        label: "3.º Trimestre",
        order: 3,
        periods: [
            {
                key: "p3",
                label: "3.ª Período",
                groupLabel: "3.º Trimestre",
                order: 3,
                kind: "PERIOD"
            }
        ]
    }
];
const TERM_PERIOD_GROUPS_EN = [
    {
        key: "trim1",
        label: "Term 1",
        order: 1,
        periods: [
            {
                key: "p1",
                label: "Period 1",
                groupLabel: "Term 1",
                order: 1,
                kind: "PERIOD"
            }
        ]
    },
    {
        key: "trim2",
        label: "Term 2",
        order: 2,
        periods: [
            {
                key: "p2",
                label: "Period 2",
                groupLabel: "Term 2",
                order: 2,
                kind: "PERIOD"
            }
        ]
    },
    {
        key: "trim3",
        label: "Term 3",
        order: 3,
        periods: [
            {
                key: "p3",
                label: "Period 3",
                groupLabel: "Term 3",
                order: 3,
                kind: "PERIOD"
            }
        ]
    }
];
function buildTermPeriodStructure(typebranch, educationSystem) {
    const groups = educationSystem === "ANGLAIS" ? TERM_PERIOD_GROUPS_EN : TERM_PERIOD_GROUPS_PT;
    return {
        typebranch,
        groups,
        periods: groups.flatMap((group)=>group.periods)
    };
}
const SECONDARY_GROUPS = [
    {
        key: "sem1",
        label: "Semestre 1",
        order: 1,
        periods: [
            {
                key: "p1",
                label: "1ere Periode",
                groupLabel: "Semestre 1",
                order: 1,
                kind: "PERIOD"
            },
            {
                key: "p2",
                label: "2e Periode",
                groupLabel: "Semestre 1",
                order: 2,
                kind: "PERIOD"
            },
            {
                key: "exam1",
                label: "Examen 1er semestre",
                groupLabel: "Semestre 1",
                order: 3,
                kind: "EXAM"
            }
        ]
    },
    {
        key: "sem2",
        label: "Semestre 2",
        order: 2,
        periods: [
            {
                key: "p3",
                label: "3e Periode",
                groupLabel: "Semestre 2",
                order: 4,
                kind: "PERIOD"
            },
            {
                key: "p4",
                label: "4e Periode",
                groupLabel: "Semestre 2",
                order: 5,
                kind: "PERIOD"
            },
            {
                key: "exam2",
                label: "Examen 2e semestre",
                groupLabel: "Semestre 2",
                order: 6,
                kind: "EXAM"
            }
        ]
    }
];
const PRIMARY_GROUPS = [
    {
        key: "trim1",
        label: "1er trimestre",
        order: 1,
        periods: [
            {
                key: "p1",
                label: "1ere Periode",
                groupLabel: "1er trimestre",
                order: 1,
                kind: "PERIOD"
            },
            {
                key: "p2",
                label: "2e Periode",
                groupLabel: "1er trimestre",
                order: 2,
                kind: "PERIOD"
            },
            {
                key: "exam1",
                label: "Examen 1er trimestre",
                groupLabel: "1er trimestre",
                order: 3,
                kind: "EXAM"
            }
        ]
    },
    {
        key: "trim2",
        label: "2e trimestre",
        order: 2,
        periods: [
            {
                key: "p3",
                label: "3e Periode",
                groupLabel: "2e trimestre",
                order: 4,
                kind: "PERIOD"
            },
            {
                key: "p4",
                label: "4e Periode",
                groupLabel: "2e trimestre",
                order: 5,
                kind: "PERIOD"
            },
            {
                key: "exam2",
                label: "Examen 2e trimestre",
                groupLabel: "2e trimestre",
                order: 6,
                kind: "EXAM"
            }
        ]
    },
    {
        key: "trim3",
        label: "3e trimestre",
        order: 3,
        periods: [
            {
                key: "p5",
                label: "5e Periode",
                groupLabel: "3e trimestre",
                order: 7,
                kind: "PERIOD"
            },
            {
                key: "p6",
                label: "6e Periode",
                groupLabel: "3e trimestre",
                order: 8,
                kind: "PERIOD"
            },
            {
                key: "exam3",
                label: "Examen 3e trimestre",
                groupLabel: "3e trimestre",
                order: 9,
                kind: "EXAM"
            }
        ]
    }
];
const WORKSHOP_GROUPS = [
    {
        key: "session",
        label: "Session",
        order: 1,
        periods: [
            {
                key: "p1",
                label: "Session pratique",
                groupLabel: "Session",
                order: 1,
                kind: "PERIOD"
            }
        ]
    }
];
const TRAINING_GROUPS = [
    {
        key: "mod1",
        label: "Module 1",
        order: 1,
        periods: [
            {
                key: "p1",
                label: "Periode 1",
                groupLabel: "Module 1",
                order: 1,
                kind: "PERIOD"
            },
            {
                key: "p2",
                label: "Periode 2",
                groupLabel: "Module 1",
                order: 2,
                kind: "PERIOD"
            },
            {
                key: "exam1",
                label: "Evaluation module 1",
                groupLabel: "Module 1",
                order: 3,
                kind: "EXAM"
            }
        ]
    },
    {
        key: "mod2",
        label: "Module 2",
        order: 2,
        periods: [
            {
                key: "p3",
                label: "Periode 3",
                groupLabel: "Module 2",
                order: 4,
                kind: "PERIOD"
            },
            {
                key: "exam2",
                label: "Evaluation finale",
                groupLabel: "Module 2",
                order: 5,
                kind: "EXAM"
            }
        ]
    }
];
/** Calendrier ESU / LMD (RDC) : 2 semestres par année académique. */ const UNIVERSITY_LMD_GROUPS = [
    {
        key: "sem1",
        label: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].firstSemester,
        order: 1,
        periods: [
            {
                key: "cours1",
                label: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].courses,
                groupLabel: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].firstSemester,
                order: 1,
                kind: "PERIOD"
            },
            {
                key: "eval1",
                label: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].evaluations,
                groupLabel: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].firstSemester,
                order: 2,
                kind: "PERIOD"
            },
            {
                key: "session1",
                label: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].firstSession,
                groupLabel: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].firstSemester,
                order: 3,
                kind: "EXAM"
            }
        ]
    },
    {
        key: "sem2",
        label: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].secondSemester,
        order: 2,
        periods: [
            {
                key: "cours2",
                label: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].courses,
                groupLabel: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].secondSemester,
                order: 5,
                kind: "PERIOD"
            },
            {
                key: "eval2",
                label: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].evaluations,
                groupLabel: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].secondSemester,
                order: 6,
                kind: "PERIOD"
            },
            {
                key: "session2",
                label: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].secondSession,
                groupLabel: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].secondSemester,
                order: 7,
                kind: "EXAM"
            }
        ]
    }
];
const ACADEMIC_STRUCTURES = {
    PRIMAIRE: {
        typebranch: "PRIMAIRE",
        groups: PRIMARY_GROUPS,
        periods: PRIMARY_GROUPS.flatMap((group)=>group.periods)
    },
    SECONDAIRE: {
        typebranch: "SECONDAIRE",
        groups: SECONDARY_GROUPS,
        periods: SECONDARY_GROUPS.flatMap((group)=>group.periods)
    },
    ATELIER: {
        typebranch: "ATELIER",
        groups: WORKSHOP_GROUPS,
        periods: WORKSHOP_GROUPS.flatMap((group)=>group.periods)
    },
    CENTRE_FORMATION: {
        typebranch: "CENTRE_FORMATION",
        groups: TRAINING_GROUPS,
        periods: TRAINING_GROUPS.flatMap((group)=>group.periods)
    },
    UNIVERSITE: {
        typebranch: "UNIVERSITE",
        groups: UNIVERSITY_LMD_GROUPS,
        periods: UNIVERSITY_LMD_GROUPS.flatMap((group)=>group.periods)
    }
};
function isManagedBranchType(value) {
    return typeof value === "string" && BRANCH_TYPES.includes(value);
}
function normalizeBranchType(value) {
    return isManagedBranchType(value) ? value : "SECONDAIRE";
}
function getAcademicStructure(typebranch, educationSystem) {
    const type = typebranch === "MATERNELLE" ? "PRIMAIRE" : normalizeBranchType(typebranch);
    const system = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeEducationSystem"])(educationSystem);
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["usesTermPeriodCalendar"])(typebranch, system)) {
        return buildTermPeriodStructure(type, system === "ANGLAIS" ? "ANGLAIS" : "ANGOLAIS");
    }
    return ACADEMIC_STRUCTURES[type];
}
function structuresForLookup(typebranch, educationSystem) {
    if (typebranch !== undefined && typebranch !== null && typebranch !== "") {
        return [
            getAcademicStructure(typebranch, educationSystem)
        ];
    }
    return [
        ...Object.values(ACADEMIC_STRUCTURES),
        buildTermPeriodStructure("PRIMAIRE", "ANGOLAIS"),
        buildTermPeriodStructure("PRIMAIRE", "ANGLAIS")
    ];
}
function getAcademicPeriodLabels(typebranch, educationSystem) {
    return getAcademicStructure(typebranch, educationSystem).periods.map((period)=>period.label);
}
const ACADEMIC_PERIOD_ALIASES = {
    "1st Period": "1ere Periode",
    "2nd Period": "2e Periode",
    "3tr Period": "3e Periode",
    "4th Period": "4e Periode",
    "Exam 1st semester": "Examen 1er semestre",
    "Exam 2nd semester": "Examen 2e semestre",
    "1er Periode": "1ere Periode",
    "Exam 1er trimestre": "Examen 1er trimestre",
    "Exam 2e trimestre": "Examen 2e trimestre",
    "Exam 3e trimestre": "Examen 3e trimestre",
    // Anciens libelles universite LMD → appellations ESU actuelles
    "Évaluations (1er semestre)": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].evaluations,
    "Évaluations (2e semestre)": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].evaluations,
    "Examen (1re session — 1er semestre)": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].firstSession,
    "Examen (1re session — 2e semestre)": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].firstSession,
    "Délibérations (1er semestre)": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].deliberations,
    "Délibérations (2e semestre)": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].deliberations,
    "2e session (Rattrapage)": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].secondSession,
    "Défense TFC / Mémoire": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].defense,
    "1re session (examens ordinaires)": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].firstSession,
    "2e session (rattrapage)": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].secondSession,
    "Première session (examens ordinaires)": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].firstSession,
    "Deuxième session (rattrapage, si organisée)": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].secondSession,
    "1ª Período": "1.ª Período",
    "1.a Período": "1.ª Período",
    "1º Período": "1.ª Período",
    "1.º Período": "1.ª Período",
    "1.ª Periodo": "1.ª Período",
    "2ª Período": "2.ª Período",
    "2.a Período": "2.ª Período",
    "2º Período": "2.ª Período",
    "2.º Período": "2.ª Período",
    "2.ª Periodo": "2.ª Período",
    "3ª Período": "3.ª Período",
    "3.a Período": "3.ª Período",
    "3º Período": "3.ª Período",
    "3.º Período": "3.ª Período",
    "3.ª Periodo": "3.ª Período"
};
function normalizeAcademicPeriodLabel(label) {
    return ACADEMIC_PERIOD_ALIASES[label] ?? label;
}
function getAcademicPeriodAliases(label) {
    const normalized = normalizeAcademicPeriodLabel(label);
    return Object.entries(ACADEMIC_PERIOD_ALIASES).filter(([, target])=>target === normalized).map(([alias])=>alias);
}
function getAcademicPeriodKey(label, typebranch, educationSystem) {
    const normalizedLabel = normalizeAcademicPeriodLabel(label);
    const structures = structuresForLookup(typebranch, educationSystem);
    for (const structure of structures){
        const match = structure.periods.find((period)=>period.label === normalizedLabel);
        if (match) return match.key;
    }
    return null;
}
function getAcademicPeriodOrder(label, typebranch, educationSystem) {
    const normalizedLabel = normalizeAcademicPeriodLabel(label);
    const structures = structuresForLookup(typebranch, educationSystem);
    for (const structure of structures){
        const match = structure.periods.find((period)=>period.label === normalizedLabel);
        if (match) return match.order;
    }
    return Number.MAX_SAFE_INTEGER;
}
function resolveAcademicPeriodConfig(label, typebranch, semesterLabel, educationSystem) {
    const normalizedLabel = normalizeAcademicPeriodLabel(label);
    const structure = getAcademicStructure(typebranch, educationSystem);
    if (semesterLabel) {
        const group = structure.groups.find((item)=>item.label === semesterLabel);
        const match = group?.periods.find((period)=>period.label === normalizedLabel);
        if (match) return match;
    }
    return structure.periods.find((period)=>period.label === normalizedLabel) ?? null;
}
function getAcademicPeriodOrderForSemester(label, typebranch, semesterLabel, educationSystem) {
    return resolveAcademicPeriodConfig(label, typebranch, semesterLabel, educationSystem)?.order ?? Number.MAX_SAFE_INTEGER;
}
function getActivePeriodKeys(label, typebranch, educationSystem) {
    const structure = typebranch !== undefined && typebranch !== null && typebranch !== "" ? getAcademicStructure(typebranch, educationSystem) : undefined;
    const order = getAcademicPeriodOrder(label, typebranch, educationSystem);
    const periods = structure?.periods ?? structuresForLookup(undefined, educationSystem).flatMap((item)=>item.periods);
    return periods.filter((period)=>period.order <= order).sort((a, b)=>a.order - b.order).map((period)=>period.key);
}
function getAcademicGroupLabels(label, typebranch, educationSystem) {
    const normalizedLabel = normalizeAcademicPeriodLabel(label);
    const structures = structuresForLookup(typebranch, educationSystem);
    for (const structure of structures){
        const group = structure.groups.find((item)=>item.periods.some((period)=>period.label === normalizedLabel));
        if (group) return group.periods.map((period)=>period.label);
    }
    return [
        label
    ];
}
function getStorageGroupKey(group) {
    return `sem${group.order}`;
}
function getAcademicGroupTotalKey(groupOrder) {
    return `tt${groupOrder}`;
}
function getAcademicGroupPeriodKeys(group) {
    return group.periods.map((period)=>period.key);
}
function getAcademicGroupByOrder(typebranch, groupOrder, educationSystem) {
    return getAcademicStructure(typebranch, educationSystem).groups.find((group)=>group.order === groupOrder);
}
function getAcademicGroupByPeriodKey(periodKey, typebranch, educationSystem) {
    const structures = structuresForLookup(typebranch, educationSystem);
    for (const structure of structures){
        const group = structure.groups.find((item)=>item.periods.some((period)=>period.key === periodKey));
        if (group) return group;
    }
    return undefined;
}
function getPeriodStorageGroupKey(periodKey, typebranch, educationSystem) {
    const group = getAcademicGroupByPeriodKey(periodKey, typebranch, educationSystem);
    return group ? getStorageGroupKey(group) : undefined;
}
function getGroupPeriodOrder(typebranch, groupOrder, educationSystem) {
    const group = getAcademicGroupByOrder(typebranch, groupOrder, educationSystem);
    if (!group) return [];
    return [
        ...group.periods.map((period)=>period.key),
        getAcademicGroupTotalKey(group.order)
    ];
}
function getGroupPeriodLabels(group) {
    return group.periods.map((period)=>period.label);
}
function getGroupPeriodLabelAliases(label) {
    const normalized = normalizeAcademicPeriodLabel(label);
    const aliases = getAcademicPeriodAliases(normalized);
    return [
        normalized,
        ...aliases
    ];
}
function buildPeriodFieldMap(typebranch, educationSystem) {
    const structure = getAcademicStructure(typebranch, educationSystem);
    const map = {};
    for (const group of structure.groups){
        const storageKey = getStorageGroupKey(group);
        for (const period of group.periods){
            const entry = {
                storageKey,
                field: period.key
            };
            map[period.label] = entry;
            for (const alias of getAcademicPeriodAliases(period.label)){
                map[alias] = entry;
            }
        }
    }
    return map;
}
function isAcademicGroupComplete(periods, group) {
    const periodNames = new Set(periods.map((period)=>period.periodName));
    return getGroupPeriodLabels(group).every((label)=>getGroupPeriodLabelAliases(label).some((alias)=>periodNames.has(alias)));
}
function areAllAcademicGroupsComplete(periods, typebranch, educationSystem) {
    return getAcademicStructure(typebranch, educationSystem).groups.every((group)=>isAcademicGroupComplete(periods, group));
}
function filterPeriodsForGroup(periods, group) {
    const aliases = new Set(getGroupPeriodLabels(group).flatMap((label)=>getGroupPeriodLabelAliases(label)));
    return periods.filter((period)=>aliases.has(period.periodName));
}
function getAcademicGroupExamLabel(group) {
    return group.periods.find((period)=>period.kind === "EXAM")?.label ?? "";
}
function isAcademicExamPeriodName(periodName, typebranch, educationSystem) {
    const periodKey = getAcademicPeriodKey(periodName, typebranch, educationSystem);
    if (!periodKey) return false;
    const group = getAcademicGroupByPeriodKey(periodKey, typebranch, educationSystem);
    if (!group) return false;
    return group.periods.some((period)=>period.key === periodKey && period.kind === "EXAM");
}
function buildEmptySubjectGroupScores(typebranch, educationSystem) {
    const structure = getAcademicStructure(typebranch, educationSystem);
    const groups = {};
    for (const group of structure.groups){
        const storageKey = getStorageGroupKey(group);
        groups[storageKey] = Object.fromEntries(group.periods.map((period)=>[
                period.key,
                0
            ]));
    }
    return groups;
}
}),
"[project]/lib/branch-capabilities.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EXTENDED_BRANCH_TYPES",
    ()=>EXTENDED_BRANCH_TYPES,
    "PUBLIC_REGISTRATION_BRANCH_TYPES",
    ()=>PUBLIC_REGISTRATION_BRANCH_TYPES,
    "SCHOOL_BRANCH_TYPES",
    ()=>SCHOOL_BRANCH_TYPES,
    "assertExtendedBranchFeatures",
    ()=>assertExtendedBranchFeatures,
    "assertSchoolBranchFeatures",
    ()=>assertSchoolBranchFeatures,
    "assertSectionOptionBranchFeatures",
    ()=>assertSectionOptionBranchFeatures,
    "canCreateStudentInBranch",
    ()=>canCreateStudentInBranch,
    "getBranchCapabilities",
    ()=>getBranchCapabilities,
    "getBranchTypeLabel",
    ()=>getBranchTypeLabel,
    "getBranchTypeShortLabel",
    ()=>getBranchTypeShortLabel,
    "getClassDisplayLabel",
    ()=>getClassDisplayLabel,
    "getClassDisplayLabelPlural",
    ()=>getClassDisplayLabelPlural,
    "hidesParentManagement",
    ()=>hidesParentManagement,
    "hidesProvenanceEcole",
    ()=>hidesProvenanceEcole,
    "isAtelierBranch",
    ()=>isAtelierBranch,
    "isBranchTypeCreatable",
    ()=>isBranchTypeCreatable,
    "isBranchTypePubliclyRegistrable",
    ()=>isBranchTypePubliclyRegistrable,
    "isCentreFormationBranch",
    ()=>isCentreFormationBranch,
    "isExtendedBranch",
    ()=>isExtendedBranch,
    "isPrimaryBranch",
    ()=>isPrimaryBranch,
    "isSchoolBranch",
    ()=>isSchoolBranch,
    "isSecondaryBranch",
    ()=>isSecondaryBranch,
    "isUniversiteBranch",
    ()=>isUniversiteBranch,
    "listBranchTypesForCreation",
    ()=>listBranchTypesForCreation,
    "listBranchTypesForPublicRegistration",
    ()=>listBranchTypesForPublicRegistration,
    "requiresStudentImport",
    ()=>requiresStudentImport,
    "usesAttestationForBranch",
    ()=>usesAttestationForBranch,
    "usesBrevetForBranch",
    ()=>usesBrevetForBranch,
    "usesBulletinForBranch",
    ()=>usesBulletinForBranch,
    "usesFinanceForBranch",
    ()=>usesFinanceForBranch,
    "usesPaymentDiscountsForBranch",
    ()=>usesPaymentDiscountsForBranch,
    "usesPonderationForBranch",
    ()=>usesPonderationForBranch,
    "usesReleveForBranch",
    ()=>usesReleveForBranch,
    "usesSectionOptionForBranch",
    ()=>usesSectionOptionForBranch,
    "usesUniversityLmdFeatures",
    ()=>usesUniversityLmdFeatures
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/academic-structure.ts [app-route] (ecmascript)");
;
const BRANCH_CAPABILITIES = {
    PRIMAIRE: {
        typebranch: "PRIMAIRE",
        label: "Primaire",
        shortLabel: "Primaire",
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
    },
    SECONDAIRE: {
        typebranch: "SECONDAIRE",
        label: "Secondaire",
        shortLabel: "Secondaire",
        studentPolicy: "CREATE_OR_LINK",
        usesSectionOption: true,
        classLabel: "Classe",
        classLabelPlural: "Classes",
        usesBulletin: true,
        usesReleve: false,
        usesBrevet: false,
        usesAttestation: false,
        usesPonderation: true,
        usesFinance: true,
        usesPaymentDiscounts: true,
        academicStructureKey: "secondary",
        isSchoolBranch: true
    },
    ATELIER: {
        typebranch: "ATELIER",
        label: "Atelier",
        shortLabel: "Atelier",
        studentPolicy: "LINK_ONLY",
        usesSectionOption: false,
        classLabel: "Groupe",
        classLabelPlural: "Groupes",
        usesBulletin: false,
        usesReleve: false,
        usesBrevet: false,
        usesAttestation: true,
        usesPonderation: false,
        usesFinance: true,
        usesPaymentDiscounts: false,
        academicStructureKey: "workshop",
        isSchoolBranch: false
    },
    CENTRE_FORMATION: {
        typebranch: "CENTRE_FORMATION",
        label: "Centre de formation",
        shortLabel: "Centre",
        studentPolicy: "CREATE_OR_LINK",
        usesSectionOption: true,
        classLabel: "Session",
        classLabelPlural: "Sessions",
        usesBulletin: false,
        usesReleve: false,
        usesBrevet: true,
        usesAttestation: false,
        usesPonderation: true,
        usesFinance: true,
        usesPaymentDiscounts: true,
        academicStructureKey: "training",
        isSchoolBranch: false
    },
    UNIVERSITE: {
        typebranch: "UNIVERSITE",
        label: "Université",
        shortLabel: "Université",
        studentPolicy: "CREATE_OR_LINK",
        usesSectionOption: true,
        classLabel: "Auditoire",
        classLabelPlural: "Auditoires",
        usesBulletin: false,
        usesReleve: true,
        usesBrevet: false,
        usesAttestation: true,
        usesPonderation: true,
        usesFinance: true,
        usesPaymentDiscounts: true,
        academicStructureKey: "university",
        isSchoolBranch: false
    }
};
const EXTENDED_BRANCH_TYPES = [
    "ATELIER",
    "CENTRE_FORMATION",
    "UNIVERSITE"
];
const SCHOOL_BRANCH_TYPES = [
    "PRIMAIRE",
    "SECONDAIRE"
];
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
function getBranchCapabilities(typebranch) {
    if (typebranch === "MATERNELLE") {
        return MATERNELLE_CAPABILITY;
    }
    const normalized = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch);
    return BRANCH_CAPABILITIES[normalized];
}
function getBranchTypeLabel(typebranch) {
    return getBranchCapabilities(typebranch).label;
}
function getBranchTypeShortLabel(typebranch) {
    return getBranchCapabilities(typebranch).shortLabel;
}
function canCreateStudentInBranch(typebranch) {
    return getBranchCapabilities(typebranch).studentPolicy === "CREATE_OR_LINK";
}
function requiresStudentImport(typebranch) {
    return getBranchCapabilities(typebranch).studentPolicy === "LINK_ONLY";
}
function getClassDisplayLabel(typebranch) {
    return getBranchCapabilities(typebranch).classLabel;
}
function getClassDisplayLabelPlural(typebranch) {
    return getBranchCapabilities(typebranch).classLabelPlural;
}
function usesSectionOptionForBranch(typebranch) {
    return getBranchCapabilities(typebranch).usesSectionOption;
}
function usesBulletinForBranch(typebranch) {
    return getBranchCapabilities(typebranch).usesBulletin;
}
function usesReleveForBranch(typebranch) {
    return getBranchCapabilities(typebranch).usesReleve;
}
function usesBrevetForBranch(typebranch) {
    return getBranchCapabilities(typebranch).usesBrevet;
}
function usesAttestationForBranch(typebranch) {
    return getBranchCapabilities(typebranch).usesAttestation;
}
function usesPonderationForBranch(typebranch) {
    return getBranchCapabilities(typebranch).usesPonderation;
}
function usesFinanceForBranch(typebranch) {
    return getBranchCapabilities(typebranch).usesFinance;
}
function usesPaymentDiscountsForBranch(typebranch) {
    return getBranchCapabilities(typebranch).usesPaymentDiscounts;
}
function isSchoolBranch(typebranch) {
    return getBranchCapabilities(typebranch).isSchoolBranch;
}
function isExtendedBranch(typebranch) {
    const normalized = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch);
    return EXTENDED_BRANCH_TYPES.includes(normalized);
}
function isAtelierBranch(typebranch) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch) === "ATELIER";
}
function isCentreFormationBranch(typebranch) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch) === "CENTRE_FORMATION";
}
function isUniversiteBranch(typebranch) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch) === "UNIVERSITE";
}
function usesUniversityLmdFeatures(typebranch) {
    return isUniversiteBranch(typebranch);
}
function hidesParentManagement(typebranch) {
    return isAtelierBranch(typebranch) || isUniversiteBranch(typebranch) || isCentreFormationBranch(typebranch);
}
function hidesProvenanceEcole(typebranch) {
    return isCentreFormationBranch(typebranch);
}
function isPrimaryBranch(typebranch) {
    return typebranch === "PRIMAIRE";
}
function isSecondaryBranch(typebranch) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch) === "SECONDAIRE";
}
function assertSchoolBranchFeatures(typebranch) {
    if (!isSchoolBranch(typebranch)) {
        throw new Error("Cette fonctionnalite n'est disponible que pour les branches scolaires (primaire/secondaire)");
    }
}
function assertSectionOptionBranchFeatures(typebranch) {
    if (!usesSectionOptionForBranch(typebranch)) {
        throw new Error("Cette fonctionnalite n'est pas disponible pour ce type de branche");
    }
}
function assertExtendedBranchFeatures(typebranch) {
    if (!isExtendedBranch(typebranch)) {
        throw new Error("Cette fonctionnalite n'est disponible que pour atelier, centre de formation ou universite");
    }
}
function listBranchTypesForCreation() {
    return Object.keys(BRANCH_CAPABILITIES);
}
const PUBLIC_REGISTRATION_BRANCH_TYPES = listBranchTypesForCreation().filter((type)=>type !== "ATELIER");
function listBranchTypesForPublicRegistration() {
    return PUBLIC_REGISTRATION_BRANCH_TYPES;
}
function isBranchTypePubliclyRegistrable(value) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isManagedBranchType"])(value) && value !== "ATELIER";
}
function isBranchTypeCreatable(value) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isManagedBranchType"])(value);
}
}),
"[project]/lib/people-labels.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEFAULT_PEOPLE_LABELS",
    ()=>DEFAULT_PEOPLE_LABELS,
    "getPeopleLabels",
    ()=>getPeopleLabels,
    "getUniversityPeopleLabels",
    ()=>getUniversityPeopleLabels,
    "pluralizeLabel",
    ()=>pluralizeLabel,
    "pluralizeStudentLabel",
    ()=>pluralizeStudentLabel,
    "pluralizeStudentLabelLower",
    ()=>pluralizeStudentLabelLower
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-capabilities.ts [app-route] (ecmascript)");
;
function buildPeopleLabels(base) {
    const studentLower = base.student.toLowerCase();
    const studentPluralLower = base.studentPlural.toLowerCase();
    const teacherLower = base.teacher.toLowerCase();
    const teacherPluralLower = base.teacherPlural.toLowerCase();
    const studentDefinite = `l'${studentLower}`;
    return {
        student: base.student,
        studentPlural: base.studentPlural,
        studentLower,
        studentPluralLower,
        teacher: base.teacher,
        teacherPlural: base.teacherPlural,
        teacherLower,
        teacherPluralLower,
        studentDefinite,
        studentIndefinite: `un ${studentLower}`,
        studentNew: `Nouvel ${studentLower}`,
        studentExisting: `Ancien ${studentLower}`,
        matriculeLabel: `Matricule ${studentLower}`,
        matriculeAutoLabel: `Matricule ${studentLower} (automatique)`,
        emailAutoLabel: `Email ${studentLower} (automatique)`,
        photoOptionalLabel: `Photo ${studentLower} (facultatif)`,
        photoPreviewAlt: `Aperçu photo ${studentLower}`,
        editTitle: `Modifier ${studentDefinite}`,
        editDescription: `Ajustez les informations de ${studentDefinite}, puis enregistrez.`,
        saveLabel: `Enregistrer ${studentDefinite}`,
        updateLabel: `Mettre à jour ${studentDefinite}`,
        namePlaceholder: `Le nom de ${studentDefinite}`,
        postnomPlaceholder: `Le postnom de ${studentDefinite}`,
        prenomPlaceholder: `Le prénom de ${studentDefinite}`,
        addressPlaceholder: `Adresse de ${studentDefinite}`,
        searchPlaceholder: `chercher un ${studentLower}...`,
        searchLabel: `Rechercher un ${studentLower}`,
        noneLabel: `Aucun ${studentLower}`,
        noneEnrolledTitle: `Aucun ${studentLower} inscrit`,
        noneEnrolledDescription: `Aucun ${studentLower} n'est actuellement inscrit dans cette classe.`,
        enrollmentsPageTitle: `Gérer les inscriptions des ${studentPluralLower}`,
        detailsTitle: `Details de ${studentDefinite}`,
        archiveTitle: `Archiver ${studentDefinite} ?`,
        archiveDescriptionSingular: `L'${studentLower} sera masqué des listes actives mais l'historique sera conservé.`,
        archiveDescriptionPlural: `Ces ${studentPluralLower} seront masqués des listes actives mais l'historique sera conservé.`
    };
}
const SCHOOL_LABELS = buildPeopleLabels({
    student: "Élève",
    studentPlural: "Élèves",
    teacher: "Enseignant",
    teacherPlural: "Enseignants"
});
const DEFAULT_PEOPLE_LABELS = SCHOOL_LABELS;
const TRAINING_LABELS = buildPeopleLabels({
    student: "Apprenant",
    studentPlural: "Apprenants",
    teacher: "Enseignant",
    teacherPlural: "Enseignants"
});
const UNIVERSITY_LABELS = buildPeopleLabels({
    student: "Étudiant",
    studentPlural: "Étudiants",
    teacher: "Professeur",
    teacherPlural: "Professeurs"
});
function getPeopleLabels(typebranch) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isUniversiteBranch"])(typebranch)) {
        return UNIVERSITY_LABELS;
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isCentreFormationBranch"])(typebranch)) {
        return TRAINING_LABELS;
    }
    return SCHOOL_LABELS;
}
function getUniversityPeopleLabels() {
    return UNIVERSITY_LABELS;
}
function pluralizeLabel(singular, plural, count) {
    return count === 1 ? singular : plural;
}
function pluralizeStudentLabel(labels, count) {
    return pluralizeLabel(labels.student, labels.studentPlural, count);
}
function pluralizeStudentLabelLower(labels, count) {
    return pluralizeLabel(labels.studentLower, labels.studentPluralLower, count);
}
}),
"[project]/lib/org-role-labels.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ORG_ROLE_LABEL",
    ()=>ORG_ROLE_LABEL,
    "isSchoolHeadOrgRole",
    ()=>isSchoolHeadOrgRole,
    "orgRoleLabel",
    ()=>orgRoleLabel,
    "schoolHeadRoleLabel",
    ()=>schoolHeadRoleLabel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/academic-structure.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$people$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/people-labels.ts [app-route] (ecmascript)");
;
;
;
const ORG_ROLE_LABEL = {
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER]: "Propriétaire",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE]: "Gestionnaire",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU]: "Agent de bureau",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET]: "Préfet",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR]: "Directeur",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES]: "Directeur des études",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER]: "Enseignant",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR]: "Superviseur",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER]: "Caissier",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT]: "Élève",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PARENT]: "Parent",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPPORT]: "Support établissement"
};
function schoolHeadRoleLabel(typebranch) {
    const type = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch);
    if (type === "SECONDAIRE") return "Préfet";
    return "Directeur";
}
function isSchoolHeadOrgRole(slug) {
    const normalized = (slug ?? "").trim().toLowerCase();
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["SCHOOL_HEAD_ORG_ROLES"].includes(normalized);
}
function orgRoleLabel(slug, options) {
    const normalized = slug.trim().toLowerCase();
    if (options?.typebranch != null && isSchoolHeadOrgRole(normalized)) {
        return schoolHeadRoleLabel(options.typebranch);
    }
    if (options?.typebranch != null && normalized === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$people$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getPeopleLabels"])(options.typebranch).student;
    }
    if (options?.typebranch != null && normalized === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$people$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getPeopleLabels"])(options.typebranch).teacher;
    }
    return ORG_ROLE_LABEL[normalized] ?? slug;
}
}),
"[project]/lib/email/send-organization-invitation-email.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "sendOrganizationInvitationEmail",
    ()=>sendOrganizationInvitationEmail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/org-role-labels.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging-locale.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/mailer.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/email-layout.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
const APP_NAME = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_APP_NAME"];
function getAcceptInvitationUrl(invitationId) {
    const base = (("TURBOPACK compile-time value", "http://localhost:3017") || process.env.BETTER_AUTH_URL || ("TURBOPACK compile-time value", "http://localhost:3017") || "http://localhost:3000").replace(/\/$/, "");
    return `${base}/accept-invitation?invitationId=${encodeURIComponent(invitationId)}`;
}
async function sendOrganizationInvitationEmail(input) {
    const acceptUrl = getAcceptInvitationUrl(input.invitationId);
    const locale = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveSenderMessagingLocale"])({
        locale: input.locale,
        branchId: input.branchId
    });
    const t = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getMessagingTranslator"])(locale);
    const roleLabel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["orgRoleLabel"])(input.role);
    const inviter = input.inviterName?.trim() || t("invitation.defaultInviter");
    const greeting = t((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["dayGreetingMessageKey"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveDayGreetingPeriod"])()));
    const hello = t("common.helloBare", {
        greeting
    });
    const subject = t("invitation.subject", {
        app: APP_NAME,
        org: input.organizationName
    });
    const introText = t("invitation.intro", {
        inviter,
        org: input.organizationName,
        app: APP_NAME,
        role: roleLabel
    });
    const text = [
        hello,
        "",
        introText,
        "",
        `${t("common.organization")} : ${input.organizationName}`,
        `${t("common.role")} : ${roleLabel}`,
        "",
        t("invitation.acceptUrl", {
            url: acceptUrl
        }),
        "",
        t("invitation.ignore"),
        "",
        t("common.signatureTeam", {
            app: APP_NAME
        })
    ].join("\n");
    const bodyHtml = `
    ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["emailInfoCard"])([
        {
            label: t("common.organization"),
            valueHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(input.organizationName)
        },
        {
            label: t("common.role"),
            valueHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(roleLabel)
        },
        {
            label: t("common.email"),
            valueHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(input.to)
        }
    ])}
    <p style="margin:16px 0 0;font-size:14px;line-height:1.7;color:#64748b;">
      ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(t("invitation.scopeNote"))}
    </p>
    <p style="margin:12px 0 0;font-size:14px;line-height:1.7;color:#64748b;">
      ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(t("common.ignoreIfUnexpected"))}
    </p>
  `;
    const html = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["emailLayoutHtml"])({
        appName: APP_NAME,
        title: t("invitation.title"),
        intro: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(`${hello} ${introText}`.trim()),
        bodyHtml,
        cta: {
            href: acceptUrl,
            label: t("invitation.accept")
        }
    });
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isSmtpConfigured"])()) {
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendMail"])({
                to: input.to,
                subject,
                text,
                html,
                organizationId: input.organizationId,
                notificationEvent: "invitation",
                locale
            });
            return;
        } catch (err) {
            const message = err instanceof Error ? err.message : String(err);
            throw new Error(`Nodemailer: ${message}`);
        }
    }
    if ("TURBOPACK compile-time truthy", 1) {
        // eslint-disable-next-line no-console
        console.info(`[sendOrganizationInvitationEmail] to=${input.to} url=${acceptUrl}`);
        return;
    }
    //TURBOPACK unreachable
    ;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/email/send-verification-email.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "sendVerificationEmail",
    ()=>sendVerificationEmail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging-locale.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/mailer.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/email-layout.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
const APP_NAME = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_APP_NAME"];
async function sendVerificationEmail(input) {
    const locale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveMessagingLocaleForUser"])({
        branch: null,
        userLocale: input.userLocale
    });
    const t = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getMessagingTranslator"])(locale);
    const greeting = t((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["dayGreetingMessageKey"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveDayGreetingPeriod"])()));
    const hello = input.name?.trim() ? t("common.hello", {
        greeting,
        name: input.name.trim()
    }) : t("common.helloBare", {
        greeting
    });
    const subject = input.subject ?? t("emailVerification.subject", {
        app: APP_NAME
    });
    const introText = `${hello} ${t("emailVerification.intro", {
        app: APP_NAME
    })}`.trim();
    const text = [
        hello,
        "",
        t("emailVerification.linkHint"),
        input.url,
        "",
        t("common.ignoreIfUnexpected"),
        "",
        t("common.signatureTeam", {
            app: APP_NAME
        })
    ].join("\n");
    const bodyHtml = `
    <p style="margin:0;font-size:14px;line-height:1.7;color:#64748b;">
      ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(t("common.ignoreIfUnexpected"))}
    </p>
  `;
    const html = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["emailLayoutHtml"])({
        appName: APP_NAME,
        title: t("emailVerification.title"),
        intro: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(introText),
        bodyHtml,
        cta: {
            href: input.url,
            label: t("emailVerification.cta")
        }
    });
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendMail"])({
            to: input.to,
            whatsappTo: input.phone,
            whatsappName: input.name,
            organizationId: input.organizationId,
            notificationEvent: "emailVerification",
            locale,
            subject,
            text,
            html
        });
    } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        throw new Error(`Nodemailer: ${message}`);
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/invitations/messages.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "INVITATION_MESSAGES",
    ()=>INVITATION_MESSAGES
]);
const INVITATION_MESSAGES = {
    disabled: "Les invitations ne sont pas activées pour cette organisation.",
    roleRequired: "Le rôle est obligatoire pour envoyer une invitation.",
    roleInvalid: "Rôle d’organisation invalide ou non autorisé pour l’invitation.",
    alreadyMember: "Cet utilisateur est déjà membre de cette organisation.",
    alreadyInvited: "Une invitation est déjà en attente pour cet email.",
    mustChangePasswordFirst: "Cet utilisateur doit d’abord changer son mot de passe temporaire avant d’être invité dans une autre organisation.",
    acceptMustChangePassword: "Changez votre mot de passe temporaire avant d’accepter cette invitation.",
    orgNotFound: "Organisation introuvable.",
    notOwner: "Seul le super administrateur peut gérer les invitations.",
    inviteSent: "Invitation envoyée.",
    inviteCancelled: "Invitation annulée.",
    configSaved: "Configuration des invitations enregistrée.",
    acceptNeedsLogin: "Connectez-vous avec l’email invité pour accepter.",
    acceptEmailMismatch: "Cette invitation est destinée à une autre adresse email.",
    acceptSuccess: "Vous avez rejoint l’organisation.",
    acceptFailed: "Impossible d’accepter l’invitation.",
    notFoundOrExpired: "Invitation introuvable, expirée ou déjà traitée."
};
}),
"[project]/lib/auth/titulaire-teaching.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Titulaire de classe avec un cours, sur l’année en cours.
 * Utilisé pour le menu / l’accès fiche centrale (pas un simple teaching).
 */ __turbopack_context__.s([
    "activeTitulaireTeachingWhere",
    ()=>activeTitulaireTeachingWhere,
    "areaRequiresClassTitulaire",
    ()=>areaRequiresClassTitulaire
]);
function activeTitulaireTeachingWhere(branchId) {
    return {
        titulaire: true,
        coursId: {
            not: ""
        },
        classeId: {
            not: ""
        },
        AND: [
            {
                OR: [
                    {
                        statusTeaching: true
                    },
                    {
                        statusTeaching: null
                    }
                ]
            },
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
        schoolYear: {
            branchId,
            isCurrentYear: true,
            isArchived: false
        }
    };
}
function areaRequiresClassTitulaire(area) {
    return area === "fiches" || area === "fiche_centrale";
}
}),
"[project]/lib/auth.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "auth",
    ()=>auth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$auth$2f$full$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/better-auth/dist/auth/full.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$better$2d$auth$2f$prisma$2d$adapter$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@better-auth/prisma-adapter/dist/index.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$admin$2d$created$2d$user$2d$password$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/admin-created-user-password.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$membership$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/org-membership.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$new$2d$user$2d$credentials$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/send-new-user-credentials.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$organization$2d$invitation$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/send-organization-invitation-email.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$verification$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/send-verification-email.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$invitations$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/invitations/config.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$invitations$2f$messages$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/invitations/messages.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$titulaire$2d$teaching$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/titulaire-teaching.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$admin$2f$admin$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/better-auth/dist/plugins/admin/admin.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$bearer$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/better-auth/dist/plugins/bearer/index.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$custom$2d$session$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/better-auth/dist/plugins/custom-session/index.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$organization$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/better-auth/dist/plugins/organization/organization.mjs [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$membership$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$new$2d$user$2d$credentials$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$organization$2d$invitation$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$verification$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$invitations$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$membership$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$new$2d$user$2d$credentials$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$organization$2d$invitation$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$verification$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$invitations$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
;
;
/**
 * Better Auth fusionne (union) les rôles statiques avec OrganizationRole DB.
 * Pour que décocher un privilège retire réellement le droit, seuls les rôles
 * non éditables restent en static — le reste vient de la DB (seed + matrice UI).
 */ const organizationRolesForPlugin = {
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER]: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["organizationRoles"][__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER]
};
const authOptions = {
    database: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$better$2d$auth$2f$prisma$2d$adapter$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prismaAdapter"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"], {
        provider: "postgresql"
    }),
    // UN SEUL bloc user qui contient tout
    user: {
        // Champs additionnels
        additionalFields: {
            prenom: {
                type: "string",
                required: false
            },
            postnom: {
                type: "string",
                required: false
            },
            sexe: {
                type: "string",
                required: false
            },
            telephone: {
                type: "string",
                required: false
            },
            dateOfBirth: {
                type: "date",
                required: false
            },
            address: {
                type: "string",
                required: false
            },
            statusUser: {
                type: "boolean",
                required: false
            },
            mustChangePassword: {
                type: "boolean",
                required: false,
                defaultValue: false,
                input: false
            },
            theme: {
                type: "string",
                required: false,
                defaultValue: "light",
                input: false
            },
            locale: {
                type: "string",
                required: false,
                defaultValue: "fr",
                input: false
            }
        },
        // Configuration changeEmail
        changeEmail: {
            enabled: true
        },
        // Tu peux aussi ajouter deleteUser ici si besoin
        deleteUser: {
            enabled: true
        }
    },
    session: {
        // Ajoute ce bloc pour déclarer le champ custom
        additionalFields: {
            activeBranchId: {
                type: "string",
                required: false,
                defaultValue: null
            }
        }
    },
    baseURL: process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
    secret: process.env.BETTER_AUTH_SECRET,
    // Autorise :3001 quand Next bascule de port (Origin ≠ BETTER_AUTH_URL).
    trustedOrigins: [
        process.env.BETTER_AUTH_URL,
        ("TURBOPACK compile-time value", "http://localhost:3017"),
        "http://localhost:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:3001",
        // Serveur local : adresses du poste sur le réseau (ex. http://192.168.1.10:3000).
        ...(process.env.BETTER_AUTH_TRUSTED_ORIGINS ?? "").split(",").map((o)=>o.trim())
    ].filter((origin, index, all)=>{
        return Boolean(origin) && all.indexOf(origin) === index;
    }),
    emailAndPassword: {
        enabled: true,
        autoSignIn: false
    },
    emailVerification: {
        sendVerificationEmail: async ({ user, url })=>{
            const { normalizeUserLocale } = await __turbopack_context__.A("[project]/lib/user-locale.ts [app-route] (ecmascript, async loader)");
            void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$verification$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendVerificationEmail"])({
                to: user.email,
                phone: user.telephone,
                url,
                name: user.name,
                userLocale: normalizeUserLocale(user.locale)
            });
        }
    },
    advanced: {
        // Serveur local en HTTP sur le réseau de l'école : AUTH_INSECURE_COOKIES=1.
        useSecureCookies: ("TURBOPACK compile-time value", "development") === "production" && process.env.AUTH_INSECURE_COOKIES !== "1"
    },
    databaseHooks: {
        user: {
            create: {
                after: async (user)=>{
                    if (!user?.email) return;
                    const pending = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$admin$2d$created$2d$user$2d$password$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["consumeAdminCreatedUserPlainPassword"])(user.email);
                    if (!pending?.password) return;
                    try {
                        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.update({
                            where: {
                                id: user.id
                            },
                            data: {
                                mustChangePassword: true
                            }
                        });
                        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$new$2d$user$2d$credentials$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendNewUserCredentialsEmail"])({
                            to: user.email,
                            phone: user.telephone || pending.phone,
                            name: user.name,
                            temporaryPassword: pending.password,
                            role: pending.role,
                            organizationName: pending.organizationName,
                            branchName: pending.branchName,
                            branchPhone: pending.branchPhone,
                            branchAddress: pending.branchAddress,
                            organizationId: pending.organizationId,
                            branchId: pending.branchId
                        });
                    } catch (err) {
                        // eslint-disable-next-line no-console
                        console.error("[databaseHooks.user.create.after] envoi email nouveau compte:", err);
                    }
                }
            }
        }
    },
    plugins: [
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$admin$2f$admin$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["admin"])({
            ac: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["authAccessControl"],
            defaultRole: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].USER,
            adminRoles: [
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].PLATFORM_SUPPORT
            ],
            roles: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["applicationRoles"]
        }),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$organization$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["organization"])({
            ac: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["authAccessControl"],
            creatorRole: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
            allowUserToCreateOrganization: async (user)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(user.role),
            organizationLimit: async (user)=>{
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(user.role)) return false;
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isAppAdminRole"])(user.role)) return true;
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["hasPlatformSupportPrivileges"])(user.role)) return true;
                const count = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$membership$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["countUserOrganizations"])(user.id);
                return count >= 1;
            },
            membershipLimit: 15000,
            invitationExpiresIn: 60 * 60 * 24 * 7,
            cancelPendingInvitationsOnReInvite: true,
            requireEmailVerificationOnInvitation: false,
            sendInvitationEmail: async (data)=>{
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$organization$2d$invitation$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendOrganizationInvitationEmail"])({
                    to: data.email,
                    invitationId: data.id,
                    organizationName: data.organization.name,
                    role: data.role,
                    inviterName: data.inviter.user.name,
                    organizationId: data.organization.id
                });
            },
            dynamicAccessControl: {
                enabled: true
            },
            roles: organizationRolesForPlugin,
            organizationHooks: {
                beforeCreateOrganization: async ({ organization })=>{
                    const name = organization.name?.trim();
                    if (!name) {
                        throw new Error("Le nom de l’organisation est requis.");
                    }
                    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organization.findFirst({
                        where: {
                            name: {
                                equals: name,
                                mode: "insensitive"
                            }
                        },
                        select: {
                            id: true
                        }
                    });
                    if (existing) {
                        throw new Error("Une organisation avec ce nom existe déjà. Choisissez un autre nom.");
                    }
                },
                beforeCreateInvitation: async ({ invitation, organization })=>{
                    const config = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$invitations$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getOrganizationInvitationsConfig"])(organization.id);
                    if (!config.enabled) {
                        throw new Error(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$invitations$2f$messages$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["INVITATION_MESSAGES"].disabled);
                    }
                    const role = String(invitation.role ?? "").trim();
                    if (!role) {
                        throw new Error(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$invitations$2f$messages$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["INVITATION_MESSAGES"].roleRequired);
                    }
                    const roleRow = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organizationRole.findUnique({
                        where: {
                            organizationId_role: {
                                organizationId: organization.id,
                                role
                            }
                        },
                        select: {
                            id: true
                        }
                    });
                    if (!roleRow || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$invitations$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isInvitableRole"])(role, config)) {
                        throw new Error(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$invitations$2f$messages$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["INVITATION_MESSAGES"].roleInvalid);
                    }
                    return {
                        data: {
                            ...invitation,
                            role,
                            expiresAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$invitations$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["invitationExpiresAtFromConfig"])(config)
                        }
                    };
                },
                beforeAddMember: async ({ user, organization })=>{
                    // Les owners plateforme peuvent appartenir à plusieurs organisations.
                    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(user.role)) return;
                    // Ajout direct : toujours 1 org max (hors invitation).
                    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$membership$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["assertUserCanJoinOrganization"])(user.id, organization.id);
                },
                beforeAcceptInvitation: async ({ user, organization })=>{
                    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(user.role)) return;
                    // Multi-org uniquement via invitation + config org.
                    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$membership$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["assertUserCanAcceptOrganizationInvitation"])(user.id, organization.id);
                }
            }
        })
    ]
};
const auth = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$auth$2f$full$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["betterAuth"])({
    ...authOptions,
    plugins: [
        ...authOptions.plugins ?? [],
        /** Auth mobile (Flutter) : Authorization Bearer → session cookie. */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$bearer$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["bearer"])(),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$custom$2d$session$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["customSession"])(async ({ user, session })=>{
            const [organization, userWithFields] = await Promise.all([
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$membership$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSessionOrganizationContext"])(user.id, session.activeOrganizationId, user.role),
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.findUnique({
                    where: {
                        id: user.id
                    },
                    select: {
                        username: true,
                        prenom: true,
                        postnom: true,
                        sexe: true,
                        telephone: true,
                        address: true,
                        dateOfBirth: true,
                        statusUser: true,
                        mustChangePassword: true,
                        theme: true
                    }
                })
            ]);
            let branch = null;
            let branchMemberRole = null;
            const loadTeacher = (branchId, organizationId)=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teacher.findFirst({
                    where: {
                        isActive: true,
                        branchMember: {
                            branchId,
                            isActive: true,
                            member: {
                                userId: user.id,
                                organizationId
                            }
                        }
                    },
                    select: {
                        id: true,
                        teaching: {
                            where: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$titulaire$2d$teaching$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["activeTitulaireTeachingWhere"])(branchId),
                            select: {
                                id: true
                            },
                            take: 1
                        }
                    }
                });
            let teacher = null;
            if (session.activeBranchId && organization) {
                // Branche, rôle et contexte enseignant en parallèle (appelé à chaque getSession).
                const [activeBranch, branchMember, activeTeacher] = await Promise.all([
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branch.findFirst({
                        where: {
                            id: session.activeBranchId,
                            organizationId: organization.id
                        },
                        select: {
                            id: true,
                            name: true,
                            typebranch: true,
                            educationSystem: true,
                            locale: true,
                            isActive: true,
                            organizationId: true,
                            image: true,
                            cycles: {
                                where: {
                                    isActive: true
                                },
                                orderBy: {
                                    sortOrder: "asc"
                                },
                                select: {
                                    cycle: true,
                                    isActive: true,
                                    sortOrder: true
                                }
                            }
                        }
                    }),
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branchMember.findFirst({
                        where: {
                            branchId: session.activeBranchId,
                            member: {
                                userId: user.id,
                                organizationId: organization.id
                            },
                            isActive: true
                        },
                        select: {
                            role: true
                        }
                    }),
                    loadTeacher(session.activeBranchId, organization.id)
                ]);
                branch = activeBranch;
                branchMemberRole = branchMember?.role ?? null;
                teacher = activeBranch ? activeTeacher : null;
            }
            // Fallback 1ʳᵉ branche uniquement s'il n'y a pas de branche active :
            // sinon on écrase activeBranchId et le dashboard URL ≠ session.
            if (!branch && !session.activeBranchId && organization) {
                branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branch.findFirst({
                    where: {
                        organizationId: organization.id,
                        isActive: true
                    },
                    orderBy: {
                        createdAt: "asc"
                    },
                    select: {
                        id: true,
                        name: true,
                        typebranch: true,
                        educationSystem: true,
                        locale: true,
                        isActive: true,
                        organizationId: true,
                        image: true,
                        cycles: {
                            where: {
                                isActive: true
                            },
                            orderBy: {
                                sortOrder: "asc"
                            },
                            select: {
                                cycle: true,
                                isActive: true,
                                sortOrder: true
                            }
                        }
                    }
                });
                if (branch) {
                    const [branchMember, fallbackTeacher] = await Promise.all([
                        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branchMember.findFirst({
                            where: {
                                branchId: branch.id,
                                member: {
                                    userId: user.id,
                                    organizationId: organization.id
                                },
                                isActive: true
                            },
                            select: {
                                role: true
                            }
                        }),
                        loadTeacher(branch.id, organization.id)
                    ]);
                    branchMemberRole = branchMember?.role ?? null;
                    teacher = fallbackTeacher;
                }
            }
            return {
                user: {
                    ...user,
                    ...userWithFields
                },
                session: {
                    ...session,
                    // Ne jamais remapper vers une autre branche que celle active en DB.
                    activeBranchId: session.activeBranchId ?? branch?.id ?? null
                },
                organization,
                branch,
                branchMemberRole,
                teacherContext: teacher ? {
                    teacherId: teacher.id,
                    isTitulaire: teacher.teaching.length > 0
                } : null
            };
        }, authOptions)
    ]
});
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/auth/get-session-cached.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "getCachedSession",
    ()=>getCachedSession,
    "invalidateCachedSession",
    ()=>invalidateCachedSession
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
/**
 * Génération par requête RSC : permet d'invalider le cache session
 * après un switch org/branche dans la même requête (sinon React.cache
 * renvoie encore l'ancienne activeBranchId → data vide jusqu'au F5).
 */ const getSessionGeneration = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cache"])(()=>({
        current: 0
    }));
const getSessionByGeneration = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cache"])(async (generation)=>{
    void generation;
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["auth"].api.getSession({
        headers: await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["headers"])()
    });
});
async function getCachedSession() {
    const generation = getSessionGeneration();
    return getSessionByGeneration(generation.current);
}
function invalidateCachedSession() {
    const generation = getSessionGeneration();
    generation.current += 1;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/auth/role-labels.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "canArchiveOrganizationAsMember",
    ()=>canArchiveOrganizationAsMember,
    "getApplicationRoleLabel",
    ()=>getApplicationRoleLabel,
    "getOrganizationAccessRoleLabel",
    ()=>getOrganizationAccessRoleLabel,
    "isOrganizationGestionnaireMember",
    ()=>isOrganizationGestionnaireMember,
    "isOrganizationManagerMember",
    ()=>isOrganizationManagerMember,
    "isOrganizationOwnerMember",
    ()=>isOrganizationOwnerMember,
    "isRestrictedGestionnaire",
    ()=>isRestrictedGestionnaire,
    "memberHasImplicitAllBranchAccess",
    ()=>memberHasImplicitAllBranchAccess,
    "memberShouldAppearAsPersonnelInAllBranches",
    ()=>memberShouldAppearAsPersonnelInAllBranches,
    "normalizeMemberRole",
    ()=>normalizeMemberRole,
    "preserveOrganizationOwnerRole",
    ()=>preserveOrganizationOwnerRole
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/org-role-labels.ts [app-route] (ecmascript)");
;
;
const APP_ROLE_LABEL = {
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER]: "Propriétaire",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN]: "Gestionnaire",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].USER]: "Utilisateur",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].PLATFORM_SUPPORT]: "Support"
};
function getApplicationRoleLabel(appRole) {
    const normalized = (appRole ?? "").trim().toLowerCase();
    return APP_ROLE_LABEL[normalized] ?? (normalized || "Utilisateur");
}
function getOrganizationAccessRoleLabel(appRole, memberRole, typebranch) {
    const normalizedAppRole = (appRole ?? "").trim().toLowerCase();
    if (normalizedAppRole === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER) {
        return APP_ROLE_LABEL[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER];
    }
    if (isOrganizationOwnerMember(memberRole)) {
        return APP_ROLE_LABEL[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER];
    }
    if (normalizedAppRole === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN) {
        return APP_ROLE_LABEL[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN];
    }
    const primaryMemberRole = (memberRole ?? "").split(",").map((role)=>role.trim()).filter(Boolean)[0];
    if (primaryMemberRole) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["orgRoleLabel"])(primaryMemberRole, {
            typebranch
        });
    }
    return getApplicationRoleLabel(appRole);
}
function normalizeMemberRole(memberRole) {
    const role = (memberRole ?? "").split(",").map((value)=>value.trim().toLowerCase()).filter(Boolean)[0];
    return role ?? null;
}
function isOrganizationOwnerMember(memberRole) {
    return memberRolesInclude(memberRole, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER);
}
function preserveOrganizationOwnerRole(currentRole, nextRole) {
    const next = (nextRole ?? "").split(",").map((value)=>value.trim().toLowerCase()).filter(Boolean);
    const extras = next.filter((role)=>role !== __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER);
    if (isOrganizationOwnerMember(currentRole) || next.includes(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER)) {
        return [
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
            ...extras
        ].join(",");
    }
    return extras.join(",") || nextRole.trim();
}
function memberHasImplicitAllBranchAccess(memberRole) {
    return isOrganizationOwnerMember(memberRole);
}
function memberShouldAppearAsPersonnelInAllBranches(memberRole, appRole) {
    return isOrganizationOwnerMember(memberRole) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isAppAdminRole"])(appRole);
}
const ORG_MANAGER_MEMBER_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR
]);
function isOrganizationManagerMember(role) {
    return (role ?? "").split(",").map((memberRole)=>memberRole.trim().toLowerCase()).filter(Boolean).some((memberRole)=>ORG_MANAGER_MEMBER_ROLES.has(memberRole));
}
function memberRolesInclude(memberRole, expected) {
    return (memberRole ?? "").split(",").map((role)=>role.trim().toLowerCase()).includes(expected);
}
function isOrganizationGestionnaireMember(memberRole) {
    return memberRolesInclude(memberRole, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE);
}
function isRestrictedGestionnaire(appRole, memberRole) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(appRole)) return false;
    if (isOrganizationOwnerMember(memberRole)) return false;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isAppAdminRole"])(appRole)) return true;
    return isOrganizationGestionnaireMember(memberRole) || memberRolesInclude(memberRole, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU);
}
function canArchiveOrganizationAsMember(memberRole) {
    return memberRolesInclude(memberRole, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER) || memberRolesInclude(memberRole, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE);
}
}),
"[project]/lib/auth/organization-access.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "canAccessOrganization",
    ()=>canAccessOrganization,
    "canAccessOrganizationOwnerSections",
    ()=>canAccessOrganizationOwnerSections,
    "canAccessOrganizationOwnerSectionsForOrg",
    ()=>canAccessOrganizationOwnerSectionsForOrg,
    "canAccessOrganizationPartenaires",
    ()=>canAccessOrganizationPartenaires,
    "canAccessOrganizationPartenairesForOrg",
    ()=>canAccessOrganizationPartenairesForOrg,
    "canArchiveOrganization",
    ()=>canArchiveOrganization,
    "canArchiveSpecificOrganization",
    ()=>canArchiveSpecificOrganization,
    "canCreateOrganization",
    ()=>canCreateOrganization,
    "canDeleteOrganization",
    ()=>canDeleteOrganization,
    "canDeleteSpecificOrganization",
    ()=>canDeleteSpecificOrganization,
    "canListAllOrganizations",
    ()=>canListAllOrganizations,
    "canManageOrganizationAsAppAdmin",
    ()=>canManageOrganizationAsAppAdmin,
    "getOrganizationByIdForUser",
    ()=>getOrganizationByIdForUser,
    "getOrganizationsAccessContext",
    ()=>getOrganizationsAccessContext,
    "listOrganizationsForUser",
    ()=>listOrganizationsForUser
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$membership$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/org-membership.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/role-labels.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$membership$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$membership$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
function canListAllOrganizations(appRole) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(appRole);
}
function canCreateOrganization(appRole) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(appRole);
}
function canDeleteOrganization(appRole, _orgMemberRole) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(appRole);
}
function canArchiveOrganization(appRole, orgMemberRole) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(appRole)) return true;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canArchiveOrganizationAsMember"])(orgMemberRole);
}
function canAccessOrganizationOwnerSections(appRole, orgMemberRole) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(appRole)) return true;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isOrganizationOwnerMember"])(orgMemberRole);
}
function canAccessOrganizationOwnerSectionsForOrg(appRole, organizationId, membership) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(appRole)) return true;
    if (!membership || membership.organizationId !== organizationId) {
        return false;
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isOrganizationOwnerMember"])(membership.role);
}
function canAccessOrganizationPartenaires(appRole, _orgMemberRole) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(appRole);
}
function canAccessOrganizationPartenairesForOrg(appRole, _organizationId, _membership) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(appRole);
}
function canDeleteSpecificOrganization(appRole, _organizationId, _membership) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(appRole);
}
function canArchiveSpecificOrganization(appRole, organizationId, membership) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(appRole)) return true;
    if (!membership || membership.organizationId !== organizationId) {
        return false;
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canArchiveOrganizationAsMember"])(membership.role);
}
function canManageOrganizationAsAppAdmin(appRole) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isAppAdminRole"])(appRole);
}
const organizationSelect = {
    id: true,
    name: true,
    slug: true,
    createdAt: true,
    isArchived: true
};
async function listOrganizationsForUser(userId, appRole) {
    if (canListAllOrganizations(appRole)) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organization.findMany({
            select: organizationSelect,
            orderBy: {
                createdAt: "asc"
            }
        });
    }
    const memberships = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.findMany({
        where: {
            userId,
            isArchived: false,
            organization: {
                isArchived: false
            }
        },
        select: {
            organization: {
                select: organizationSelect
            }
        },
        orderBy: {
            createdAt: "asc"
        }
    });
    return memberships.map((membership)=>membership.organization);
}
async function canAccessOrganization(userId, appRole, organizationId) {
    if (canListAllOrganizations(appRole)) return true;
    const membership = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.findUnique({
        where: {
            organizationId_userId: {
                organizationId,
                userId
            }
        },
        select: {
            id: true,
            isArchived: true,
            organization: {
                select: {
                    isArchived: true
                }
            }
        }
    });
    if (!membership) return false;
    if (membership.isArchived) return false;
    if (membership.organization.isArchived) return false;
    return true;
}
async function getOrganizationByIdForUser(userId, appRole, organizationId) {
    const canAccess = await canAccessOrganization(userId, appRole, organizationId);
    if (!canAccess) return null;
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organization.findUnique({
        where: {
            id: organizationId
        },
        select: organizationSelect
    });
}
async function getOrganizationsAccessContext(requestHeaders) {
    const session = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["auth"].api.getSession({
        headers: requestHeaders
    });
    if (!session?.user?.id) {
        return null;
    }
    const appRole = session.user.role;
    const organizations = await listOrganizationsForUser(session.user.id, appRole);
    const membership = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$membership$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getUserOrganizationMembership"])(session.user.id);
    return {
        userId: session.user.id,
        appRole,
        organizations: organizations.map((organization)=>({
                ...organization,
                canDelete: canDeleteSpecificOrganization(appRole, organization.id, membership),
                canArchive: canArchiveSpecificOrganization(appRole, organization.id, membership)
            })),
        membership,
        canCreate: canCreateOrganization(appRole),
        canDelete: canDeleteOrganization(appRole, membership?.role),
        canArchive: canArchiveOrganization(appRole, membership?.role),
        canListAll: canListAllOrganizations(appRole),
        isPlatformOwner: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(appRole),
        isOrgManager: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isAppAdminRole"])(appRole),
        roleLabel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getOrganizationAccessRoleLabel"])(appRole, membership?.role),
        membershipRole: membership?.role ?? null,
        membershipOrganizationId: membership?.organizationId ?? null
    };
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/auth/user-branch-access.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "BRANCH_LOGIN_ORG_ROLES",
    ()=>BRANCH_LOGIN_ORG_ROLES,
    "GESTIONNAIRE_LOGIN_ORG_ROLES",
    ()=>GESTIONNAIRE_LOGIN_ORG_ROLES,
    "SCHOOL_LEADERSHIP_LOGIN_ORG_ROLES",
    ()=>SCHOOL_LEADERSHIP_LOGIN_ORG_ROLES,
    "buildBranchPickerPath",
    ()=>buildBranchPickerPath,
    "buildGestionnaireLandingPath",
    ()=>buildGestionnaireLandingPath,
    "getAnyUserBranchMemberships",
    ()=>getAnyUserBranchMemberships,
    "getUserBranchMemberships",
    ()=>getUserBranchMemberships,
    "getUserBranchMembershipsForLogin",
    ()=>getUserBranchMembershipsForLogin,
    "isGestionnaireBranchLandingRole",
    ()=>isGestionnaireBranchLandingRole,
    "resolveActiveBranchId",
    ()=>resolveActiveBranchId
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
const BRANCH_LOGIN_ORG_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PARENT,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER
]);
const SCHOOL_LEADERSHIP_LOGIN_ORG_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES
]);
const GESTIONNAIRE_LOGIN_ORG_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU
]);
function splitRoles(value) {
    return (value ?? "").split(",").map((role)=>role.trim().toLowerCase()).filter(Boolean);
}
function isGestionnaireBranchLandingRole(membershipRole) {
    const roles = splitRoles(membershipRole);
    return roles.some((role)=>GESTIONNAIRE_LOGIN_ORG_ROLES.has(role)) && !roles.includes(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER);
}
function buildGestionnaireLandingPath(organizationId, branchId) {
    const base = `/admin/organizations/${organizationId}/branches`;
    return branchId ? `${base}/${branchId}` : base;
}
function mapBranchMemberships(memberships) {
    return memberships.map((membership)=>{
        const assigned = membership.memberCycles ?? [];
        return {
            branchId: membership.branchId,
            branchName: membership.branch.name,
            typebranch: membership.branch.typebranch,
            // Afficher uniquement le(s) cycle(s) d'affectation (SEC / PRIM / …).
            cycles: assigned.length > 0 ? assigned.map((row)=>({
                    cycle: row.cycle,
                    isActive: true,
                    sortOrder: 0
                })) : membership.branch.cycles
        };
    });
}
async function getUserBranchMemberships(userId, organizationId) {
    const memberships = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branchMember.findMany({
        where: {
            isActive: true,
            member: {
                userId,
                organizationId
            },
            branch: {
                organizationId,
                isActive: true
            }
        },
        select: {
            branchId: true,
            memberCycles: {
                select: {
                    cycle: true
                }
            },
            branch: {
                select: {
                    name: true,
                    typebranch: true,
                    cycles: {
                        where: {
                            isActive: true
                        },
                        select: {
                            cycle: true,
                            isActive: true,
                            sortOrder: true
                        },
                        orderBy: {
                            sortOrder: "asc"
                        }
                    }
                }
            }
        },
        orderBy: {
            createdAt: "asc"
        }
    });
    return mapBranchMemberships(memberships);
}
async function getAnyUserBranchMemberships(userId, organizationId) {
    const memberships = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branchMember.findMany({
        where: {
            isActive: true,
            member: {
                userId,
                organizationId
            },
            branch: {
                organizationId,
                isActive: true
            }
        },
        select: {
            branchId: true,
            memberCycles: {
                select: {
                    cycle: true
                }
            },
            branch: {
                select: {
                    name: true,
                    typebranch: true,
                    cycles: {
                        where: {
                            isActive: true
                        },
                        select: {
                            cycle: true,
                            isActive: true,
                            sortOrder: true
                        },
                        orderBy: {
                            sortOrder: "asc"
                        }
                    }
                }
            }
        },
        orderBy: {
            createdAt: "asc"
        }
    });
    return mapBranchMemberships(memberships);
}
async function getUserBranchMembershipsForLogin(userId, organizationId, membershipRole) {
    const scoped = await getUserBranchMemberships(userId, organizationId);
    if (scoped.length > 0) {
        return scoped;
    }
    const roles = splitRoles(membershipRole);
    if (roles.includes(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER)) {
        return scoped;
    }
    const isBranchLoginRole = roles.some((role)=>BRANCH_LOGIN_ORG_ROLES.has(role));
    const isSchoolLeadershipRole = roles.some((role)=>SCHOOL_LEADERSHIP_LOGIN_ORG_ROLES.has(role));
    const isGestionnaireRole = roles.some((role)=>GESTIONNAIRE_LOGIN_ORG_ROLES.has(role));
    if (!isBranchLoginRole && !isSchoolLeadershipRole && !isGestionnaireRole) {
        return [];
    }
    const anyMembership = await getAnyUserBranchMemberships(userId, organizationId);
    if (anyMembership.length > 0) {
        return anyMembership;
    }
    // Leadership : uniquement la branche d’affectation BranchMember — pas de fallback org.
    if (!isBranchLoginRole) {
        return [];
    }
    const fallbackBranch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branch.findFirst({
        where: {
            organizationId,
            isActive: true
        },
        orderBy: {
            createdAt: "asc"
        },
        select: {
            id: true,
            name: true,
            typebranch: true,
            cycles: {
                where: {
                    isActive: true
                },
                select: {
                    cycle: true,
                    isActive: true,
                    sortOrder: true
                },
                orderBy: {
                    sortOrder: "asc"
                }
            }
        }
    });
    if (!fallbackBranch) {
        return [];
    }
    return [
        {
            branchId: fallbackBranch.id,
            branchName: fallbackBranch.name,
            typebranch: fallbackBranch.typebranch,
            cycles: fallbackBranch.cycles
        }
    ];
}
async function resolveActiveBranchId(userId, organizationId, preferredBranchId, membershipRole) {
    const memberships = await getUserBranchMembershipsForLogin(userId, organizationId, membershipRole);
    if (memberships.length === 0) {
        return null;
    }
    if (preferredBranchId && memberships.some((membership)=>membership.branchId === preferredBranchId)) {
        return preferredBranchId;
    }
    if (memberships.length === 1) {
        return memberships[0].branchId;
    }
    return null;
}
function buildBranchPickerPath(organizationId) {
    return `/admin/organizations/${organizationId}/branch-picker`;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/auth/branch-role-access.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Accès complets propres à la branche active (menus + zones).
 *
 * Réservé au membre branche `ADMIN` **dont le rôle d'organisation autorise
 * l'administration de branche** (owner, gestionnaire, membre `user`, etc.).
 *
 * Un directeur / directeur des études / enseignant / caissier reste limité
 * à la matrice OrganizationRole même s'il est `ADMIN` sur la branche.
 */ __turbopack_context__.s([
    "isBranchOwnerSession",
    ()=>isBranchOwnerSession,
    "isFullBranchAccessRole",
    ()=>isFullBranchAccessRole
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-route] (ecmascript)");
;
const FULL_BRANCH_ACCESS_ROLES = new Set([
    "admin",
    "owner",
    "proprietaire",
    "branch_admin",
    "branch_owner"
]);
/** Rôles org : BranchMember ADMIN ne doit pas bypasser le DAC. */ const BRANCH_ADMIN_DAC_LIMITED_ORG_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PARENT,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPPORT
]);
function splitRoles(value) {
    if (typeof value !== "string") return [];
    return value.split(",").map((role)=>role.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[-\s]+/g, "_")).filter(Boolean);
}
function isFullBranchAccessRole(role) {
    return splitRoles(role).some((value)=>FULL_BRANCH_ACCESS_ROLES.has(value));
}
function getOrganizationRoleSlugs(session) {
    const value = session;
    return [
        ...splitRoles(value?.organization?.role),
        ...splitRoles(value?.member?.role),
        ...splitRoles(value?.activeMember?.role)
    ];
}
function isOrgRoleLimitedToDacMatrix(session, extraRoles) {
    const orgRoles = [
        ...getOrganizationRoleSlugs(session),
        ...extraRoles.flatMap(splitRoles)
    ];
    return orgRoles.some((role)=>BRANCH_ADMIN_DAC_LIMITED_ORG_ROLES.has(role));
}
function isBranchOwnerSession(session, ...extraRoles) {
    const value = session;
    const hasBranchAdminRole = [
        value?.branchMemberRole,
        value?.branchMember?.role,
        ...extraRoles
    ].some(isFullBranchAccessRole);
    if (!hasBranchAdminRole) return false;
    if (isOrgRoleLimitedToDacMatrix(session, extraRoles)) return false;
    return true;
}
}),
"[project]/lib/auth/require-organization-permission.ts [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "enforceOrganizationBranchPage",
    ()=>enforceOrganizationBranchPage,
    "enforceOrganizationListPage",
    ()=>enforceOrganizationListPage,
    "enforceOrganizationManagerPage",
    ()=>enforceOrganizationManagerPage,
    "enforceOrganizationOwnerPage",
    ()=>enforceOrganizationOwnerPage,
    "enforceOrganizationPartenairesPage",
    ()=>enforceOrganizationPartenairesPage,
    "enforceOrganizationSectionAccess",
    ()=>enforceOrganizationSectionAccess,
    "getOrganizationAuthContext",
    ()=>getOrganizationAuthContext,
    "guardOrganizationAccess",
    ()=>guardOrganizationAccess,
    "guardOrganizationArchive",
    ()=>guardOrganizationArchive,
    "guardOrganizationBranchAccess",
    ()=>guardOrganizationBranchAccess,
    "guardOrganizationDelete",
    ()=>guardOrganizationDelete,
    "guardOrganizationManager",
    ()=>guardOrganizationManager,
    "guardOrganizationOwner",
    ()=>guardOrganizationOwner,
    "guardOrganizationPartenaires",
    ()=>guardOrganizationPartenaires,
    "guardPlatformOwner",
    ()=>guardPlatformOwner,
    "requireOrganizationAccess",
    ()=>requireOrganizationAccess,
    "requireOrganizationArchive",
    ()=>requireOrganizationArchive,
    "requireOrganizationDelete",
    ()=>requireOrganizationDelete,
    "requireOrganizationManager",
    ()=>requireOrganizationManager,
    "requireOrganizationOwner",
    ()=>requireOrganizationOwner,
    "requirePlatformOwner",
    ()=>requirePlatformOwner
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/get-session-cached.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$organization$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/organization-access.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$membership$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/org-membership.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$user$2d$branch$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/user-branch-access.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/role-labels.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/branch-role-access.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$organization$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$membership$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$user$2d$branch$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$organization$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$membership$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$user$2d$branch$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
function splitRoles(value) {
    return (value ?? "").split(",").map((role)=>role.trim().toLowerCase()).filter(Boolean);
}
;
const getOrganizationAuthContext = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cache"])(async ()=>{
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getCachedSession"])();
    if (!session?.user?.id) {
        return null;
    }
    const membership = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$membership$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getUserOrganizationMembership"])(session.user.id);
    return {
        session,
        userId: session.user.id,
        appRole: session.user.role ?? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].USER,
        membership
    };
});
async function getMembershipForOrganization(userId, organizationId) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.findUnique({
        where: {
            organizationId_userId: {
                organizationId,
                userId
            }
        },
        select: {
            organizationId: true,
            role: true,
            isArchived: true,
            organization: {
                select: {
                    isArchived: true
                }
            }
        }
    }).then((member)=>{
        if (!member || member.isArchived || member.organization.isArchived) {
            return null;
        }
        return {
            organizationId: member.organizationId,
            role: member.role
        };
    });
}
async function guardPlatformOwner() {
    const context = await getOrganizationAuthContext();
    if (!context) {
        return {
            ok: false,
            message: "Session introuvable."
        };
    }
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(context.appRole)) {
        return {
            ok: false,
            message: "Action reservee au proprietaire plateforme."
        };
    }
    return {
        ok: true,
        context
    };
}
async function guardOrganizationAccess(organizationId) {
    const context = await getOrganizationAuthContext();
    if (!context) {
        return {
            ok: false,
            message: "Session introuvable."
        };
    }
    const allowed = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$organization$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessOrganization"])(context.userId, context.appRole, organizationId);
    if (!allowed) {
        return {
            ok: false,
            message: "Acces a cette organisation refuse."
        };
    }
    return {
        ok: true,
        context
    };
}
async function guardOrganizationManager(organizationId) {
    const access = await guardOrganizationAccess(organizationId);
    if (!access.ok) {
        return access;
    }
    const { context } = access;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(context.appRole) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isAppAdminRole"])(context.appRole)) {
        return {
            ok: true,
            context
        };
    }
    const membership = context.membership?.organizationId === organizationId ? context.membership : await getMembershipForOrganization(context.userId, organizationId);
    if (membership && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isOrganizationManagerMember"])(membership.role)) {
        return {
            ok: true,
            context
        };
    }
    return {
        ok: false,
        message: "Action reservee aux gestionnaires de l'organisation."
    };
}
async function guardOrganizationOwner(organizationId) {
    const access = await guardOrganizationAccess(organizationId);
    if (!access.ok) {
        return access;
    }
    const { context } = access;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(context.appRole)) {
        return {
            ok: true,
            context
        };
    }
    const membership = context.membership?.organizationId === organizationId ? context.membership : await getMembershipForOrganization(context.userId, organizationId);
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(context.session) && context.session.branch?.organizationId === organizationId) {
        return {
            ok: true,
            context
        };
    }
    if (splitRoles(membership?.role).includes(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER)) {
        return {
            ok: true,
            context
        };
    }
    return {
        ok: false,
        message: "Action reservee au proprietaire de l'organisation."
    };
}
async function guardOrganizationPartenaires(organizationId) {
    const access = await guardOrganizationAccess(organizationId);
    if (!access.ok) {
        return access;
    }
    const { context } = access;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(context.appRole)) {
        return {
            ok: true,
            context
        };
    }
    return {
        ok: false,
        message: "Creation et gestion des partenaires reservees au owner plateforme."
    };
}
async function guardOrganizationDelete(organizationId) {
    const access = await guardOrganizationAccess(organizationId);
    if (!access.ok) {
        return access;
    }
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(access.context.appRole)) {
        return {
            ok: false,
            message: "Suppression reservee au owner plateforme. Le proprietaire ou le gestionnaire peut archiver l'organisation."
        };
    }
    return {
        ok: true,
        context: access.context
    };
}
async function guardOrganizationArchive(organizationId) {
    const access = await guardOrganizationAccess(organizationId);
    if (!access.ok) {
        return access;
    }
    const { context } = access;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(context.appRole)) {
        return {
            ok: true,
            context
        };
    }
    const membership = context.membership?.organizationId === organizationId ? context.membership : await getMembershipForOrganization(context.userId, organizationId);
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canArchiveOrganizationAsMember"])(membership?.role)) {
        return {
            ok: true,
            context
        };
    }
    return {
        ok: false,
        message: "Archivage reserve au proprietaire ou au gestionnaire de l'organisation."
    };
}
const guardOrganizationBranchAccess = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cache"])(async (organizationId, branchId)=>{
    const access = await guardOrganizationAccess(organizationId);
    if (!access.ok) {
        return access;
    }
    const { context } = access;
    const branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branch.findFirst({
        where: {
            id: branchId,
            organizationId
        },
        select: {
            id: true,
            isActive: true
        }
    });
    if (!branch) {
        return {
            ok: false,
            message: "Etablissement introuvable."
        };
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(context.appRole) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isAppAdminRole"])(context.appRole)) {
        return {
            ok: true,
            context
        };
    }
    const membership = context.membership?.organizationId === organizationId ? context.membership : await getMembershipForOrganization(context.userId, organizationId);
    if (membership && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["memberHasImplicitAllBranchAccess"])(membership.role)) {
        return {
            ok: true,
            context
        };
    }
    const assignedBranches = membership ? await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branchMember.findMany({
        where: {
            member: {
                userId: context.userId,
                organizationId
            },
            branch: {
                organizationId,
                isActive: true
            }
        },
        select: {
            branchId: true
        }
    }) : [];
    const assignedBranchIds = new Set(assignedBranches.map((row)=>row.branchId));
    if (membership && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isOrganizationManagerMember"])(membership.role)) {
        if (assignedBranchIds.size === 0 || assignedBranchIds.has(branchId)) {
            return {
                ok: true,
                context
            };
        }
        return {
            ok: false,
            message: "Acces a cette branche refuse."
        };
    }
    if (membership && splitRoles(membership.role).some((role)=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$user$2d$branch$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BRANCH_LOGIN_ORG_ROLES"].has(role))) {
        if (!branch.isActive) {
            return {
                ok: false,
                message: "Acces a cette branche refuse."
            };
        }
        if (assignedBranchIds.size === 0 || assignedBranchIds.has(branchId)) {
            return {
                ok: true,
                context
            };
        }
        return {
            ok: false,
            message: "Acces a cette branche refuse."
        };
    }
    if (!assignedBranchIds.has(branchId)) {
        return {
            ok: false,
            message: "Acces a cette branche refuse."
        };
    }
    return {
        ok: true,
        context
    };
});
async function enforceOrganizationSectionAccess(organizationId) {
    const context = await getOrganizationAuthContext();
    if (!context) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redirect"])("/auth/sign-in");
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(context.appRole)) {
        return context;
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isAppAdminRole"])(context.appRole)) {
        if (context.membership?.organizationId !== organizationId) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
        }
        return context;
    }
    const hasAccess = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$organization$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessOrganization"])(context.userId, context.appRole, organizationId);
    if (!hasAccess) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
    }
    return context;
}
async function enforceOrganizationManagerPage(organizationId) {
    const guard = await guardOrganizationManager(organizationId);
    if (guard.ok) {
        return guard.context;
    }
    const context = await getOrganizationAuthContext();
    if (!context) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redirect"])("/auth/sign-in");
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
}
async function enforceOrganizationOwnerPage(organizationId) {
    const guard = await guardOrganizationOwner(organizationId);
    if (guard.ok) {
        return guard.context;
    }
    const context = await getOrganizationAuthContext();
    if (!context) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redirect"])("/auth/sign-in");
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
}
async function enforceOrganizationPartenairesPage(organizationId) {
    const guard = await guardOrganizationPartenaires(organizationId);
    if (guard.ok) {
        return guard.context;
    }
    const context = await getOrganizationAuthContext();
    if (!context) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redirect"])("/auth/sign-in");
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
}
async function enforceOrganizationListPage() {
    const context = await getOrganizationAuthContext();
    if (!context) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redirect"])("/auth/sign-in");
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(context.appRole)) {
        return context;
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isAppAdminRole"])(context.appRole)) {
        const orgId = context.membership?.organizationId;
        if (orgId) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redirect"])(`/admin/organizations/${orgId}`);
        }
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redirect"])("/admin/no-organization");
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
}
async function enforceOrganizationBranchPage(organizationId, branchId) {
    const guard = await guardOrganizationBranchAccess(organizationId, branchId);
    if (guard.ok) {
        return guard.context;
    }
    const context = await getOrganizationAuthContext();
    if (!context) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redirect"])("/auth/sign-in");
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
}
const requirePlatformOwner = guardPlatformOwner;
const requireOrganizationAccess = guardOrganizationAccess;
const requireOrganizationManager = guardOrganizationManager;
const requireOrganizationOwner = guardOrganizationOwner;
const requireOrganizationDelete = guardOrganizationDelete;
const requireOrganizationArchive = guardOrganizationArchive;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/mobile/phone.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Normalisation téléphone (RDC / Angola / E.164) pour auth messagerie mobile.
 */ __turbopack_context__.s([
    "DEFAULT_COUNTRY_CODE",
    ()=>DEFAULT_COUNTRY_CODE,
    "SUPPORTED_COUNTRY_CODES",
    ()=>SUPPORTED_COUNTRY_CODES,
    "digitsOnly",
    ()=>digitsOnly,
    "maskPhone",
    ()=>maskPhone,
    "normalizePhoneE164",
    ()=>normalizePhoneE164,
    "phoneDigitKeys",
    ()=>phoneDigitKeys,
    "phoneLookupVariants",
    ()=>phoneLookupVariants,
    "phoneSearchNeedle",
    ()=>phoneSearchNeedle
]);
const DIGITS = /\D/g;
const SUPPORTED_COUNTRY_CODES = [
    "243",
    "244"
];
const DEFAULT_COUNTRY_CODE = (process.env.MOBILE_DEFAULT_COUNTRY_CODE ?? "243").replace(/\D/g, "") || "243";
function digitsOnly(value) {
    return value.replace(DIGITS, "");
}
function phoneDigitKeys(input) {
    let digits = digitsOnly(input);
    if (!digits) return [];
    if (digits.startsWith("00")) digits = digits.slice(2);
    const keys = new Set([
        digits
    ]);
    const addNationalForms = (national)=>{
        if (!national) return;
        keys.add(national);
        keys.add(`0${national}`);
        for (const cc of SUPPORTED_COUNTRY_CODES){
            keys.add(`${cc}${national}`);
        }
    };
    for (const cc of SUPPORTED_COUNTRY_CODES){
        if (digits.startsWith(cc) && digits.length > cc.length) {
            addNationalForms(digits.slice(cc.length));
        }
    }
    // Local avec 0 : 0XXXXXXXXX
    if (digits.startsWith("0") && digits.length >= 9) {
        addNationalForms(digits.slice(1));
    }
    // National nu (souvent Angola 9 chiffres, ou CD sans 0)
    if (digits.length >= 8 && digits.length <= 10 && !digits.startsWith("0")) {
        const looksLikeCc = SUPPORTED_COUNTRY_CODES.some((cc)=>digits.startsWith(cc));
        if (!looksLikeCc) {
            addNationalForms(digits);
        }
    }
    return Array.from(keys);
}
/**
 * Choisit l'indicatif pour un national à 9 chiffres.
 * AO mobiles : 90–96… ; CD : 81–89, 97, 99…
 */ function countryForNational9(national) {
    if (/^9[0-6]/.test(national)) return "244";
    if (DEFAULT_COUNTRY_CODE === "244" || DEFAULT_COUNTRY_CODE === "243") {
        return DEFAULT_COUNTRY_CODE;
    }
    return "243";
}
function normalizePhoneE164(input) {
    const raw = input.trim();
    if (!raw) return null;
    let digits = digitsOnly(raw);
    if (!digits) return null;
    if (digits.startsWith("00")) {
        digits = digits.slice(2);
    }
    // Déjà avec indicatif supporté
    for (const cc of SUPPORTED_COUNTRY_CODES){
        if (digits.startsWith(cc) && digits.length >= cc.length + 8) {
            return `+${digits}`;
        }
    }
    // Local avec 0 + 9 chiffres (forme classique CD ; aussi possible ailleurs)
    if (digits.startsWith("0") && digits.length === 10) {
        const national = digits.slice(1);
        digits = `${countryForNational9(national)}${national}`;
        return `+${digits}`;
    }
    // 9 chiffres sans indicatif
    if (digits.length === 9) {
        digits = `${countryForNational9(digits)}${digits}`;
        return `+${digits}`;
    }
    if (digits.length < 10 || digits.length > 15) return null;
    return `+${digits}`;
}
function phoneLookupVariants(e164) {
    const digits = digitsOnly(e164);
    const keys = phoneDigitKeys(e164);
    const variants = new Set();
    for (const key of keys){
        variants.add(key);
        variants.add(`+${key}`);
        for (const cc of SUPPORTED_COUNTRY_CODES){
            if (key.startsWith(cc) && key.length > cc.length) {
                const national = key.slice(cc.length);
                variants.add(`+${cc} ${national}`);
                variants.add(`${cc} ${national}`);
            }
        }
    }
    variants.add(e164);
    variants.add(digits);
    variants.add(`+${digits}`);
    return Array.from(variants).filter(Boolean);
}
function maskPhone(e164) {
    const digits = digitsOnly(e164);
    if (digits.length < 4) return "****";
    return `+${digits.slice(0, 3)}****${digits.slice(-2)}`;
}
function phoneSearchNeedle(query) {
    const digits = digitsOnly(query);
    if (digits.length < 4) return null;
    return digits;
}
}),
"[project]/lib/messaging/messaging-policy.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-route] (ecmascript)");
;
const MESSAGING_EXCLUDED_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT
]);
const MESSAGING_PARENT_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PARENT
]);
const MESSAGING_GROUP_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPPORT,
    "admin",
    "member",
    "director",
    "accountant",
    "teacher_titulaire"
]);
const MESSAGING_STAFF_ROLES = new Set([
    ...MESSAGING_GROUP_ROLES,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PARENT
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
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(params.appRole)) return true;
    return isMessagingEligibleRole(params.memberRole);
}
function canSendMessages(params) {
    return canUseMessaging(params);
}
function canCreateGroup(params) {
    if (!canSendMessages(params)) return false;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(params.appRole)) return true;
    const roles = splitOrgRoles(params.memberRole);
    if (roles.length === 0) return false;
    return roles.some((role)=>MESSAGING_GROUP_ROLES.has(role));
}
function canPurgeOrganizationMessaging(params) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(params.appRole)) return true;
    return splitOrgRoles(params.memberRole).includes(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER);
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
"[project]/lib/notify/notify-message-card.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/lib/messaging/messaging-types.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$notify$2d$message$2d$card$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notify/notify-message-card.ts [app-route] (ecmascript)");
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
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$notify$2d$message$2d$card$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatNotifyCardPreview"])(body, max);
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
"[project]/lib/notify/school-notify-bot.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/lib/messaging/messaging-service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "MessagingError",
    ()=>MessagingError,
    "appendCallTraceMessage",
    ()=>appendCallTraceMessage,
    "assertConversationAllowsHumanReply",
    ()=>assertConversationAllowsHumanReply,
    "countUnreadConversations",
    ()=>countUnreadConversations,
    "createConversation",
    ()=>createConversation,
    "createGroup",
    ()=>createGroup,
    "deleteMessage",
    ()=>deleteMessage,
    "editMessage",
    ()=>editMessage,
    "getConversationMessages",
    ()=>getConversationMessages,
    "getGroupSettings",
    ()=>getGroupSettings,
    "getMessagingContact",
    ()=>getMessagingContact,
    "isEffectiveGroupAdmin",
    ()=>isEffectiveGroupAdmin,
    "isOrganizationMessagingEnabled",
    ()=>isOrganizationMessagingEnabled,
    "listMyConversations",
    ()=>listMyConversations,
    "markConversationRead",
    ()=>markConversationRead,
    "markConversationUnread",
    ()=>markConversationUnread,
    "markMessagesDelivered",
    ()=>markMessagesDelivered,
    "purgeOrganizationMessaging",
    ()=>purgeOrganizationMessaging,
    "removeConversationForMe",
    ()=>removeConversationForMe,
    "searchMessagingRecipients",
    ()=>searchMessagingRecipients,
    "sendMessage",
    ()=>sendMessage,
    "setConversationArchived",
    ()=>setConversationArchived,
    "setConversationMuted",
    ()=>setConversationMuted,
    "setGroupParticipantRole",
    ()=>setGroupParticipantRole,
    "setGroupRepliesLocked",
    ()=>setGroupRepliesLocked,
    "setMessageArchived",
    ()=>setMessageArchived
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/org-role-labels.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$phone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/mobile/phone.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging/messaging-policy.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging/messaging-types.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$school$2d$notify$2d$bot$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notify/school-notify-bot.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/client.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$internal$2f$prismaNamespace$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Prisma$3e$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/internal/prismaNamespace.ts [app-route] (ecmascript) <export * as Prisma>");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
const userNameSelect = {
    id: true,
    name: true,
    prenom: true,
    postnom: true,
    image: true,
    telephone: true,
    email: true,
    banned: true,
    statusUser: true
};
function messageBodyLimit(body) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isEncryptedMessageBody"])(body) ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MESSAGING_MAX_CIPHER_LENGTH"] : __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MESSAGING_MAX_BODY_LENGTH"];
}
function assertBodyLength(body) {
    const max = messageBodyLimit(body);
    if (body.length > max) {
        throw new MessagingError(`Le message ne peut pas dépasser ${max} caractères.`);
    }
}
class MessagingError extends Error {
    statusCode;
    constructor(message, statusCode = 400){
        super(message);
        this.name = "MessagingError";
        this.statusCode = statusCode;
    }
}
async function isOrganizationMessagingEnabled(organizationId) {
    const org = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organization.findUnique({
        where: {
            id: organizationId
        },
        select: {
            messagingEnabled: true
        }
    });
    return org?.messagingEnabled !== false;
}
function actorPolicy(actor) {
    return {
        appRole: actor.appRole,
        memberRole: actor.memberRole,
        memberArchived: actor.memberArchived,
        userBanned: actor.userBanned,
        organizationMessagingEnabled: actor.messagingEnabled
    };
}
function assertCanUse(actor) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canUseMessaging"])(actorPolicy(actor))) {
        throw new MessagingError(actor.messagingEnabled === false ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["messagingDeniedMessage"])("disabled") : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["messagingDeniedMessage"])("read"), 403);
    }
}
function assertCanSend(actor) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canSendMessages"])(actorPolicy(actor))) {
        throw new MessagingError(actor.messagingEnabled === false ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["messagingDeniedMessage"])("disabled") : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["messagingDeniedMessage"])("send"), 403);
    }
}
function participantBranches(rows) {
    return rows.map((row)=>({
            id: row.id,
            name: row.name
        }));
}
function conversationTitle(params) {
    if (params.type === "GROUP" && params.subject?.trim()) {
        return params.subject.trim();
    }
    const others = params.participants.filter((row)=>row.userId !== params.currentUserId);
    if (others.length === 0) {
        return params.participants[0]?.name ?? "Conversation";
    }
    if (others.length === 1) return others[0].name;
    const names = others.slice(0, 3).map((row)=>row.name);
    if (others.length > 3) names.push(`+${others.length - 3}`);
    return names.join(", ");
}
function contextHref(params) {
    if (!params.contextType || !params.contextId) return null;
    if (params.contextType === "ABSENCE_CASE" && params.sourceBranchId) {
        return `/admin/organizations/${params.organizationId}/branches/${params.sourceBranchId}/attendance?absenceCaseId=${params.contextId}`;
    }
    return null;
}
async function assertConversationAllowsHumanReply(conversationId, actorUserId) {
    const conversation = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversation.findFirst({
        where: {
            id: conversationId,
            deletedAt: null
        },
        select: {
            type: true,
            repliesLocked: true,
            createdById: true
        }
    });
    if (!conversation) {
        throw new MessagingError("Conversation introuvable.");
    }
    const peers = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversationParticipant.findMany({
        where: {
            conversationId,
            leftAt: null
        },
        select: {
            userId: true,
            role: true,
            user: {
                select: {
                    email: true
                }
            }
        }
    });
    const notifyBot = peers.find((p)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$school$2d$notify$2d$bot$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isSchoolNotifyBotEmail"])(p.user.email));
    if (notifyBot && notifyBot.userId !== actorUserId) {
        throw new MessagingError("Les notifications automatiques ne permettent pas de réponse.");
    }
    if (conversation.type === "GROUP" && conversation.repliesLocked) {
        const me = peers.find((p)=>p.userId === actorUserId);
        if (!isEffectiveGroupAdmin({
            actorUserId,
            actorRole: me?.role,
            createdById: conversation.createdById,
            type: conversation.type,
            participants: peers
        })) {
            throw new MessagingError("Les réponses sont verrouillées : seuls les admins du groupe peuvent écrire.");
        }
    }
}
async function getGroupAdminContext(params) {
    const conversation = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversation.findFirst({
        where: {
            id: params.conversationId,
            organizationId: params.organizationId,
            deletedAt: null
        },
        select: {
            id: true,
            type: true,
            createdById: true,
            repliesLocked: true,
            subject: true
        }
    });
    if (!conversation) throw new MessagingError("Conversation introuvable.");
    if (conversation.type !== "GROUP") {
        throw new MessagingError("Cette action est réservée aux groupes.");
    }
    const participants = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversationParticipant.findMany({
        where: {
            conversationId: params.conversationId,
            leftAt: null
        },
        select: {
            userId: true,
            role: true,
            user: {
                select: {
                    telephone: true
                }
            }
        }
    });
    // Rétrocompat : si aucun ADMIN en base, le créateur compte comme admin.
    const hasExplicitAdmin = participants.some((p)=>p.role === "ADMIN");
    const adminUserIds = new Set(participants.filter((p)=>isEffectiveGroupAdmin({
            actorUserId: p.userId,
            actorRole: p.role,
            createdById: conversation.createdById,
            type: conversation.type,
            participants
        })).map((p)=>p.userId));
    if (!hasExplicitAdmin && conversation.createdById) {
        adminUserIds.add(conversation.createdById);
    }
    const isAdmin = isEffectiveGroupAdmin({
        actorUserId: params.actorUserId,
        actorRole: participants.find((p)=>p.userId === params.actorUserId)?.role,
        createdById: conversation.createdById,
        type: conversation.type,
        participants
    });
    return {
        conversation,
        participants,
        adminUserIds,
        adminCount: adminUserIds.size,
        isAdmin
    };
}
function resolveParticipantGroupRole(params) {
    if (params.type !== "GROUP") return "MEMBER";
    if (params.role === "ADMIN") return "ADMIN";
    if (!params.hasExplicitAdmin && params.userId === params.createdById) {
        return "ADMIN";
    }
    return "MEMBER";
}
function isEffectiveGroupAdmin(params) {
    if (params.type !== "GROUP") return false;
    const hasExplicitAdmin = params.participants.some((p)=>p.role === "ADMIN");
    return resolveParticipantGroupRole({
        userId: params.actorUserId,
        role: params.actorRole ?? "MEMBER",
        createdById: params.createdById ?? "",
        type: params.type,
        hasExplicitAdmin
    }) === "ADMIN";
}
async function loadRecipientMap(organizationId, userIds) {
    if (userIds.length === 0) return new Map();
    const members = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.findMany({
        where: {
            organizationId,
            userId: {
                in: userIds
            }
        },
        select: {
            id: true,
            userId: true,
            role: true,
            isArchived: true,
            user: {
                select: userNameSelect
            },
            branchMember: {
                where: {
                    isActive: true,
                    branch: {
                        isActive: true
                    }
                },
                select: {
                    branch: {
                        select: {
                            id: true,
                            name: true
                        }
                    }
                }
            }
        }
    });
    const map = new Map();
    for (const member of members){
        map.set(member.userId, {
            userId: member.userId,
            memberId: member.id,
            name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(member.user),
            image: member.user.image,
            telephone: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["messagingAccountPhone"])(member.user.telephone),
            prenom: member.user.prenom ?? null,
            nom: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["messagingFamilyName"])(member.user) || null,
            postnom: member.user.postnom ?? null,
            role: member.role,
            roleLabel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["orgRoleLabel"])(member.role.split(",")[0] ?? member.role),
            branches: participantBranches(member.branchMember.map((row)=>row.branch))
        });
    }
    return map;
}
async function assertEligibleRecipients(organizationId, recipientIds, actorUserId) {
    const unique = Array.from(new Set(recipientIds.filter(Boolean)));
    if (unique.includes(actorUserId)) {
        throw new MessagingError("Vous ne pouvez pas vous ajouter comme destinataire.");
    }
    if (unique.length === 0) {
        throw new MessagingError("Choisissez au moins un destinataire.");
    }
    if (unique.length > __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MESSAGING_MAX_RECIPIENTS"]) {
        throw new MessagingError(`Maximum ${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MESSAGING_MAX_RECIPIENTS"]} destinataires.`);
    }
    const members = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.findMany({
        where: {
            organizationId,
            userId: {
                in: unique
            }
        },
        select: {
            userId: true,
            role: true,
            isArchived: true,
            user: {
                select: {
                    banned: true,
                    statusUser: true
                }
            },
            branchMember: {
                select: {
                    role: true
                }
            }
        }
    });
    if (members.length !== unique.length) {
        throw new MessagingError("Un destinataire n'appartient pas à cette organisation.");
    }
    for (const member of members){
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isEligibleMessagingRecipient"])({
            memberRole: member.role,
            extraRoles: member.branchMember.map((row)=>String(row.role)),
            memberArchived: member.isArchived,
            userBanned: member.user.banned,
            statusUser: member.user.statusUser
        })) {
            throw new MessagingError("Un destinataire n'est plus autorisé à recevoir des messages.");
        }
    }
    return unique;
}
async function getParticipantOrThrow(conversationId, userId, organizationId) {
    const conversation = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversation.findFirst({
        where: {
            id: conversationId,
            organizationId,
            deletedAt: null
        },
        include: {
            participants: {
                where: {
                    userId,
                    leftAt: null
                },
                take: 1
            }
        }
    });
    if (!conversation) {
        throw new MessagingError("Conversation introuvable.");
    }
    const participant = conversation.participants[0];
    if (!participant) {
        throw new MessagingError("Vous n'appartenez pas à cette conversation.");
    }
    return {
        conversation,
        participant
    };
}
async function searchMessagingRecipients(params) {
    assertCanUse(params.actor);
    const q = params.query.trim();
    const phoneNeedle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$phone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["phoneSearchNeedle"])(q);
    const members = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.findMany({
        where: {
            organizationId: params.organizationId,
            isArchived: false,
            userId: {
                not: params.actor.userId
            }
        },
        select: {
            id: true,
            userId: true,
            role: true,
            user: {
                select: userNameSelect
            },
            branchMember: {
                where: {
                    branch: {
                        organizationId: params.organizationId,
                        isActive: true
                    }
                },
                select: {
                    role: true,
                    isActive: true,
                    branch: {
                        select: {
                            id: true,
                            name: true
                        }
                    }
                }
            }
        },
        orderBy: {
            createdAt: "asc"
        },
        take: 500
    });
    const needle = q.toLowerCase();
    const filtered = members.filter((member)=>{
        const extraRoles = member.branchMember.map((row)=>String(row.role));
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$school$2d$notify$2d$bot$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isSchoolNotifyBotEmail"])(member.user.email)) {
            return false;
        }
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isEligibleMessagingRecipient"])({
            memberRole: member.role,
            extraRoles,
            memberArchived: false,
            userBanned: member.user.banned,
            statusUser: member.user.statusUser
        })) {
            return false;
        }
        if (!needle) return true;
        const name = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(member.user).toLowerCase();
        const email = (member.user.email ?? "").toLowerCase();
        const phoneDigits = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$phone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["digitsOnly"])(member.user.telephone ?? "");
        const role = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["orgRoleLabel"])(member.role.split(",")[0] ?? member.role).toLowerCase();
        const branches = member.branchMember.map((row)=>row.branch.name.toLowerCase()).join(" ");
        const phoneHit = phoneNeedle != null && phoneDigits.length > 0 && (phoneDigits.includes(phoneNeedle) || phoneNeedle.includes(phoneDigits));
        return name.includes(needle) || email.includes(needle) || role.includes(needle) || branches.includes(needle) || phoneHit || (member.user.telephone ?? "").toLowerCase().includes(needle);
    });
    const start = params.cursor ? filtered.findIndex((row)=>row.userId === params.cursor) + 1 : 0;
    const page = filtered.slice(start, start + __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MESSAGING_SEARCH_PAGE_SIZE"]);
    const items = page.map((member)=>({
            userId: member.userId,
            memberId: member.id,
            name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(member.user),
            image: member.user.image,
            telephone: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["messagingAccountPhone"])(member.user.telephone),
            prenom: member.user.prenom ?? null,
            nom: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["messagingFamilyName"])(member.user) || null,
            postnom: member.user.postnom ?? null,
            role: member.role,
            roleLabel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["orgRoleLabel"])(member.role.split(",")[0] ?? member.role),
            branches: participantBranches(member.branchMember.filter((row)=>row.isActive).map((row)=>row.branch))
        }));
    const nextCursor = start + page.length < filtered.length ? page[page.length - 1]?.userId ?? null : null;
    return {
        items,
        nextCursor
    };
}
async function getMessagingContact(params) {
    assertCanUse(params.actor);
    const member = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
        where: {
            organizationId: params.organizationId,
            userId: params.userId,
            isArchived: false
        },
        select: {
            id: true,
            role: true,
            user: {
                select: userNameSelect
            }
        }
    });
    if (!member || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$school$2d$notify$2d$bot$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isSchoolNotifyBotEmail"])(member.user.email)) {
        throw new MessagingError("Contact introuvable.", 404);
    }
    return {
        userId: member.user.id,
        memberId: member.id,
        name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(member.user),
        prenom: member.user.prenom ?? null,
        nom: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["messagingFamilyName"])(member.user) || null,
        image: member.user.image,
        telephone: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["messagingAccountPhone"])(member.user.telephone),
        roleLabel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["orgRoleLabel"])(member.role.split(",")[0] ?? member.role)
    };
}
async function findDirectConversation(organizationId, userA, userB) {
    const mine = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversation.findMany({
        where: {
            organizationId,
            type: "DIRECT",
            deletedAt: null,
            participants: {
                some: {
                    userId: userA,
                    leftAt: null
                }
            }
        },
        select: {
            id: true,
            participants: {
                where: {
                    leftAt: null
                },
                select: {
                    userId: true
                }
            }
        }
    });
    return mine.find((row)=>{
        const ids = row.participants.map((p)=>p.userId).sort();
        return ids.length === 2 && ids[0] === [
            userA,
            userB
        ].sort()[0] && ids[1] === [
            userA,
            userB
        ].sort()[1];
    })?.id ?? null;
}
async function findContextualConversation(organizationId, contextType, contextId) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversation.findFirst({
        where: {
            organizationId,
            type: "CONTEXTUAL",
            contextType,
            contextId,
            deletedAt: null
        },
        select: {
            id: true
        }
    });
}
async function assertAbsenceContextAccess(params) {
    const caseRow = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].absenceCase.findFirst({
        where: {
            id: params.contextId,
            organizationId: params.organizationId
        },
        select: {
            id: true,
            userId: true,
            branchId: true
        }
    });
    if (!caseRow) {
        throw new MessagingError("Dossier d'absence introuvable.");
    }
    if (caseRow.userId === params.actorUserId) return caseRow;
    const reviewers = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.findMany({
        where: {
            organizationId: params.organizationId,
            isArchived: false,
            branchMember: {
                some: {
                    branchId: caseRow.branchId,
                    isActive: true
                }
            }
        },
        select: {
            userId: true,
            role: true
        }
    });
    const allowed = reviewers.some((row)=>row.userId === params.actorUserId && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canUseMessaging"])({
            appRole: params.appRole,
            memberRole: row.role
        }));
    if (!allowed) {
        throw new MessagingError("Vous n'avez pas accès à ce dossier pour y répondre.");
    }
    return caseRow;
}
async function createConversation(params) {
    assertCanSend(params.actor);
    const body = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sanitizeMessageBody"])(params.body, {
        allowStructured: Boolean(params.actor.skipRateLimit)
    });
    if (!body) throw new MessagingError("Le message ne peut pas être vide.");
    assertBodyLength(body);
    let recipientIds = params.recipientIds.filter(Boolean);
    let type = "DIRECT";
    if (params.contextType && params.contextId) {
        type = "CONTEXTUAL";
        const caseRow = await assertAbsenceContextAccess({
            organizationId: params.organizationId,
            actorUserId: params.actor.userId,
            actorRole: params.actor.memberRole,
            appRole: params.actor.appRole,
            contextId: params.contextId
        });
        if (caseRow.userId !== params.actor.userId && !recipientIds.includes(caseRow.userId)) {
            recipientIds = [
                ...recipientIds,
                caseRow.userId
            ];
        }
        if (recipientIds.length === 0) {
            throw new MessagingError("Impossible de créer le fil : aucun correspondant sur ce dossier.");
        }
        const others = recipientIds.filter((id)=>id !== caseRow.userId);
        if (others.length > 0) {
            await assertEligibleRecipients(params.organizationId, others, params.actor.userId);
        }
        const subjectMember = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
            where: {
                organizationId: params.organizationId,
                userId: caseRow.userId,
                isArchived: false
            },
            select: {
                user: {
                    select: {
                        banned: true
                    }
                }
            }
        });
        if (caseRow.userId !== params.actor.userId) {
            if (!subjectMember || subjectMember.user.banned) {
                throw new MessagingError("Le destinataire de ce dossier n'est plus joignable.");
            }
        }
    } else {
        recipientIds = await assertEligibleRecipients(params.organizationId, recipientIds, params.actor.userId);
        if (recipientIds.length >= 2) {
            if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canCreateGroup"])(actorPolicy(params.actor))) {
                throw new MessagingError((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["messagingDeniedMessage"])("group"));
            }
            type = "GROUP";
        }
    }
    if (params.clientMessageId) {
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].message.findFirst({
            where: {
                senderId: params.actor.userId,
                clientMessageId: params.clientMessageId
            },
            select: {
                conversationId: true
            }
        });
        if (existing) {
            return {
                conversationId: existing.conversationId,
                reused: true
            };
        }
    }
    let conversationId = null;
    if (type === "DIRECT") {
        conversationId = await findDirectConversation(params.organizationId, params.actor.userId, recipientIds[0]);
    } else if (type === "CONTEXTUAL" && params.contextType && params.contextId) {
        const existing = await findContextualConversation(params.organizationId, params.contextType, params.contextId);
        conversationId = existing?.id ?? null;
    }
    if (conversationId) {
        await sendMessage({
            organizationId: params.organizationId,
            actor: params.actor,
            conversationId,
            body,
            clientMessageId: params.clientMessageId
        });
        return {
            conversationId,
            reused: true
        };
    }
    const participantIds = Array.from(new Set([
        params.actor.userId,
        ...recipientIds
    ]));
    const created = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
        const conversation = await tx.conversation.create({
            data: {
                organizationId: params.organizationId,
                type,
                subject: type === "GROUP" ? params.subject?.trim() || null : null,
                createdById: params.actor.userId,
                sourceBranchId: params.actor.sourceBranchId ?? null,
                contextType: type === "CONTEXTUAL" ? params.contextType : null,
                contextId: type === "CONTEXTUAL" ? params.contextId : null,
                participants: {
                    create: participantIds.map((userId)=>({
                            userId,
                            role: type === "GROUP" && userId === params.actor.userId ? "ADMIN" : "MEMBER",
                            lastReadAt: userId === params.actor.userId ? new Date() : null
                        }))
                }
            },
            select: {
                id: true
            }
        });
        const message = await insertMessageAndNotify(tx, {
            organizationId: params.organizationId,
            conversationId: conversation.id,
            senderId: params.actor.userId,
            body,
            clientMessageId: params.clientMessageId,
            sourceBranchId: params.actor.sourceBranchId ?? null,
            skipRateLimit: params.actor.skipRateLimit
        });
        return {
            conversationId: conversation.id,
            messageId: message.id
        };
    });
    void __turbopack_context__.A("[project]/lib/mobile/realtime.ts [app-route] (ecmascript, async loader)").then(async ({ publishMobileEvent })=>{
        const sender = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.findUnique({
            where: {
                id: params.actor.userId
            },
            select: {
                name: true,
                prenom: true,
                image: true
            }
        });
        const senderName = [
            sender?.prenom,
            sender?.name
        ].filter(Boolean).join(" ") || "Klambo";
        return publishMobileEvent({
            type: "message.created",
            organizationId: params.organizationId,
            conversationId: created.conversationId,
            messageId: created.messageId,
            senderId: params.actor.userId,
            recipientUserIds: participantIds.filter((id)=>id !== params.actor.userId),
            bodyPreview: body.slice(0, 160),
            senderName,
            senderImage: sender?.image ?? null
        });
    });
    return {
        conversationId: created.conversationId,
        reused: false
    };
}
async function createGroup(params) {
    assertCanSend(params.actor);
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canCreateGroup"])(actorPolicy(params.actor))) {
        throw new MessagingError((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["messagingDeniedMessage"])("group"));
    }
    const subject = params.subject.trim().slice(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MESSAGING_MAX_SUBJECT_LENGTH"]);
    if (!subject) {
        throw new MessagingError("Le nom du groupe est obligatoire.");
    }
    const recipientIds = await assertEligibleRecipients(params.organizationId, params.recipientIds, params.actor.userId);
    const body = params.body ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sanitizeMessageBody"])(params.body, {
        allowStructured: Boolean(params.actor.skipRateLimit)
    }) : "";
    assertBodyLength(body);
    if (params.clientMessageId) {
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].message.findFirst({
            where: {
                senderId: params.actor.userId,
                clientMessageId: params.clientMessageId
            },
            select: {
                conversationId: true
            }
        });
        if (existing) {
            return {
                conversationId: existing.conversationId,
                reused: true
            };
        }
    }
    const participantIds = Array.from(new Set([
        params.actor.userId,
        ...recipientIds
    ]));
    const created = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
        const conversation = await tx.conversation.create({
            data: {
                organizationId: params.organizationId,
                type: "GROUP",
                subject,
                createdById: params.actor.userId,
                sourceBranchId: params.actor.sourceBranchId ?? null,
                participants: {
                    create: participantIds.map((userId)=>({
                            userId,
                            role: userId === params.actor.userId ? "ADMIN" : "MEMBER",
                            lastReadAt: userId === params.actor.userId ? new Date() : null
                        }))
                }
            },
            select: {
                id: true
            }
        });
        if (body) {
            await insertMessageAndNotify(tx, {
                organizationId: params.organizationId,
                conversationId: conversation.id,
                senderId: params.actor.userId,
                body,
                clientMessageId: params.clientMessageId,
                sourceBranchId: params.actor.sourceBranchId ?? null
            });
        } else {
            const sender = await tx.user.findUnique({
                where: {
                    id: params.actor.userId
                },
                select: userNameSelect
            });
            const senderName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(sender);
            const href = `/admin/organizations/${params.organizationId}/messagerie?c=${conversation.id}`;
            const recipients = participantIds.filter((userId)=>userId !== params.actor.userId);
            for (const userId of recipients){
                await tx.appNotification.create({
                    data: {
                        organizationId: params.organizationId,
                        branchId: params.actor.sourceBranchId ?? null,
                        userId,
                        type: "MESSAGE",
                        title: subject,
                        body: `${senderName} vous a ajouté au groupe.`,
                        href,
                        conversationId: conversation.id
                    }
                });
            }
        }
        return conversation.id;
    });
    return {
        conversationId: created,
        reused: false
    };
}
async function insertMessageAndNotify(tx, params) {
    if (!params.skipRateLimit) {
        const recent = await tx.message.count({
            where: {
                senderId: params.senderId,
                createdAt: {
                    gte: new Date(Date.now() - 60_000)
                }
            }
        });
        if (recent >= __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MESSAGING_RATE_LIMIT_PER_MINUTE"]) {
            throw new MessagingError("Trop de messages envoyés. Réessayez dans une minute.");
        }
    }
    const sender = await tx.user.findUnique({
        where: {
            id: params.senderId
        },
        select: userNameSelect
    });
    const senderName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(sender);
    const message = await tx.message.create({
        data: {
            conversationId: params.conversationId,
            senderId: params.senderId,
            body: params.body,
            replyToId: params.replyToId ?? null,
            clientMessageId: params.clientMessageId || null
        }
    });
    await tx.conversation.update({
        where: {
            id: params.conversationId
        },
        data: {
            updatedAt: new Date()
        }
    });
    await tx.conversationParticipant.update({
        where: {
            conversationId_userId: {
                conversationId: params.conversationId,
                userId: params.senderId
            }
        },
        data: {
            lastReadAt: new Date(),
            archivedAt: null
        }
    });
    const recipients = await tx.conversationParticipant.findMany({
        where: {
            conversationId: params.conversationId,
            leftAt: null,
            userId: {
                not: params.senderId
            }
        },
        select: {
            userId: true,
            mutedAt: true
        }
    });
    await tx.conversationParticipant.updateMany({
        where: {
            conversationId: params.conversationId,
            userId: {
                in: recipients.map((row)=>row.userId)
            }
        },
        data: {
            archivedAt: null
        }
    });
    const href = `/admin/organizations/${params.organizationId}/messagerie?c=${params.conversationId}`;
    const preview = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["previewMessageBody"])(params.body, 90);
    // Notifications en 2 requêtes au total (au lieu de 2 par destinataire) :
    // un message à un groupe de centaines de parents reste instantané.
    const notifiedUserIds = recipients.filter((recipient)=>!recipient.mutedAt).map((recipient)=>recipient.userId);
    if (notifiedUserIds.length > 0) {
        const alreadyNotified = new Set((await tx.appNotification.findMany({
            where: {
                messageId: message.id,
                userId: {
                    in: notifiedUserIds
                }
            },
            select: {
                userId: true
            }
        })).map((row)=>row.userId));
        const toCreate = Array.from(new Set(notifiedUserIds)).filter((userId)=>!alreadyNotified.has(userId));
        if (toCreate.length > 0) {
            await tx.appNotification.createMany({
                data: toCreate.map((userId)=>({
                        organizationId: params.organizationId,
                        branchId: params.sourceBranchId ?? null,
                        userId,
                        type: "MESSAGE",
                        title: senderName,
                        body: preview,
                        href,
                        conversationId: params.conversationId,
                        messageId: message.id
                    }))
            });
        }
    }
    return message;
}
async function sendMessage(params) {
    assertCanSend(params.actor);
    const body = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sanitizeMessageBody"])(params.body, {
        allowStructured: Boolean(params.actor.skipRateLimit)
    });
    if (!body) throw new MessagingError("Le message ne peut pas être vide.");
    assertBodyLength(body);
    await getParticipantOrThrow(params.conversationId, params.actor.userId, params.organizationId);
    await assertConversationAllowsHumanReply(params.conversationId, params.actor.userId);
    if (params.clientMessageId) {
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].message.findFirst({
            where: {
                senderId: params.actor.userId,
                clientMessageId: params.clientMessageId
            },
            select: {
                id: true,
                conversationId: true
            }
        });
        if (existing) {
            return {
                messageId: existing.id,
                conversationId: existing.conversationId,
                reused: true
            };
        }
    }
    if (params.replyToId) {
        const reply = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].message.findFirst({
            where: {
                id: params.replyToId,
                conversationId: params.conversationId,
                deletedAt: null
            },
            select: {
                id: true
            }
        });
        if (!reply) throw new MessagingError("Message cité introuvable.");
    }
    const message = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction((tx)=>insertMessageAndNotify(tx, {
            organizationId: params.organizationId,
            conversationId: params.conversationId,
            senderId: params.actor.userId,
            body,
            clientMessageId: params.clientMessageId,
            replyToId: params.replyToId,
            sourceBranchId: params.actor.sourceBranchId ?? null,
            skipRateLimit: params.actor.skipRateLimit
        }));
    const participants = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversationParticipant.findMany({
        where: {
            conversationId: params.conversationId,
            leftAt: null
        },
        select: {
            userId: true
        }
    });
    void __turbopack_context__.A("[project]/lib/mobile/realtime.ts [app-route] (ecmascript, async loader)").then(async ({ publishMobileEvent })=>{
        const sender = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.findUnique({
            where: {
                id: params.actor.userId
            },
            select: {
                name: true,
                prenom: true,
                image: true
            }
        });
        const senderName = [
            sender?.prenom,
            sender?.name
        ].filter(Boolean).join(" ") || "Klambo";
        return publishMobileEvent({
            type: "message.created",
            organizationId: params.organizationId,
            conversationId: params.conversationId,
            messageId: message.id,
            senderId: params.actor.userId,
            recipientUserIds: participants.map((p)=>p.userId).filter((id)=>id !== params.actor.userId),
            bodyPreview: body.slice(0, 160),
            senderName,
            senderImage: sender?.image ?? null
        });
    });
    return {
        messageId: message.id,
        conversationId: params.conversationId,
        reused: false
    };
}
async function publishMessageLifecycle(params) {
    const participants = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversationParticipant.findMany({
        where: {
            conversationId: params.conversationId,
            leftAt: null
        },
        select: {
            userId: true
        }
    });
    const recipientUserIds = participants.map((p)=>p.userId).filter((id)=>id !== params.senderId);
    void __turbopack_context__.A("[project]/lib/mobile/realtime.ts [app-route] (ecmascript, async loader)").then(async ({ publishMobileEvent })=>{
        let senderImage = null;
        if (params.type === "message.created") {
            const sender = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.findUnique({
                where: {
                    id: params.senderId
                },
                select: {
                    image: true
                }
            });
            senderImage = sender?.image ?? null;
        }
        return publishMobileEvent({
            type: params.type,
            organizationId: params.organizationId,
            conversationId: params.conversationId,
            messageId: params.messageId,
            senderId: params.senderId,
            recipientUserIds,
            ...params.type === "message.created" ? {
                bodyPreview: params.bodyPreview ?? null,
                senderName: params.senderName ?? null,
                senderImage
            } : {}
        });
    });
}
async function editMessage(params) {
    assertCanSend(params.actor);
    // Édition client uniquement — jamais de payload structuré injecté.
    const body = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sanitizeMessageBody"])(params.body, {
        allowStructured: false
    });
    if (!body) throw new MessagingError("Le message ne peut pas être vide.");
    assertBodyLength(body);
    const message = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].message.findFirst({
        where: {
            id: params.messageId,
            deletedAt: null
        },
        select: {
            id: true,
            body: true,
            conversationId: true,
            senderId: true,
            conversation: {
                select: {
                    organizationId: true
                }
            }
        }
    });
    if (!message || message.conversation.organizationId !== params.organizationId) {
        throw new MessagingError("Message introuvable.");
    }
    if (params.conversationId && params.conversationId !== message.conversationId) {
        throw new MessagingError("Message hors conversation.");
    }
    if (message.senderId !== params.actor.userId) {
        throw new MessagingError("Vous ne pouvez modifier que vos propres messages.");
    }
    if (message.body.startsWith("__CALL__:")) {
        throw new MessagingError("Ce message système ne peut pas être modifié.");
    }
    if (message.body.startsWith("__NOTIFY__:") || message.body.startsWith("__SATISFACTION__:")) {
        throw new MessagingError("Ce message système ne peut pas être modifié.");
    }
    await getParticipantOrThrow(message.conversationId, params.actor.userId, params.organizationId);
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].message.update({
        where: {
            id: message.id
        },
        data: {
            body,
            editedAt: new Date()
        }
    });
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversation.update({
        where: {
            id: message.conversationId
        },
        data: {
            updatedAt: new Date()
        }
    });
    await publishMessageLifecycle({
        type: "message.updated",
        organizationId: params.organizationId,
        conversationId: message.conversationId,
        messageId: message.id,
        senderId: params.actor.userId
    });
    return {
        messageId: message.id,
        conversationId: message.conversationId,
        body
    };
}
async function deleteMessage(params) {
    assertCanSend(params.actor);
    const message = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].message.findFirst({
        where: {
            id: params.messageId,
            deletedAt: null
        },
        select: {
            id: true,
            conversationId: true,
            senderId: true,
            conversation: {
                select: {
                    organizationId: true,
                    type: true,
                    createdById: true
                }
            }
        }
    });
    if (!message || message.conversation.organizationId !== params.organizationId) {
        throw new MessagingError("Message introuvable.");
    }
    if (params.conversationId && params.conversationId !== message.conversationId) {
        throw new MessagingError("Message hors conversation.");
    }
    const isOwn = message.senderId === params.actor.userId;
    let isGroupAdmin = false;
    if (!isOwn && message.conversation.type === "GROUP") {
        const ctx = await getGroupAdminContext({
            organizationId: params.organizationId,
            conversationId: message.conversationId,
            actorUserId: params.actor.userId
        });
        isGroupAdmin = ctx.isAdmin;
    }
    if (!isOwn && !isGroupAdmin) {
        throw new MessagingError("Vous ne pouvez supprimer que vos propres messages (ou ceux du groupe si vous êtes admin).");
    }
    await getParticipantOrThrow(message.conversationId, params.actor.userId, params.organizationId);
    // Soft-delete : on conserve la place dans le fil, on retire le contenu
    // (texte + pièces jointes) pour que l'autre voie « message retiré ».
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
        await tx.messageAttachment.deleteMany({
            where: {
                messageId: message.id
            }
        });
        await tx.message.update({
            where: {
                id: message.id
            },
            data: {
                deletedAt: new Date(),
                body: "",
                editedAt: null
            }
        });
        await tx.conversation.update({
            where: {
                id: message.conversationId
            },
            data: {
                updatedAt: new Date()
            }
        });
    });
    await publishMessageLifecycle({
        type: "message.deleted",
        organizationId: params.organizationId,
        conversationId: message.conversationId,
        messageId: message.id,
        senderId: params.actor.userId
    });
    return {
        messageId: message.id,
        conversationId: message.conversationId,
        deletedAt: new Date().toISOString()
    };
}
async function appendCallTraceMessage(params) {
    const clientMessageId = `call:${params.callId}`;
    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].message.findFirst({
        where: {
            clientMessageId
        },
        select: {
            id: true,
            conversationId: true
        }
    });
    if (existing) {
        return {
            messageId: existing.id,
            conversationId: existing.conversationId,
            reused: true
        };
    }
    const conversation = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversation.findFirst({
        where: {
            id: params.conversationId,
            organizationId: params.organizationId,
            deletedAt: null
        },
        select: {
            id: true
        }
    });
    if (!conversation) {
        return {
            messageId: null,
            conversationId: null,
            reused: false
        };
    }
    const body = `__CALL__:${JSON.stringify({
        kind: params.kind,
        status: params.status,
        endReason: params.endReason ?? null,
        durationMs: Math.max(0, params.durationMs ?? 0),
        callId: params.callId
    })}`;
    const message = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].message.create({
        data: {
            conversationId: params.conversationId,
            senderId: params.actorUserId,
            body,
            clientMessageId
        }
    });
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversation.update({
        where: {
            id: params.conversationId
        },
        data: {
            updatedAt: new Date()
        }
    });
    await publishMessageLifecycle({
        type: "message.created",
        organizationId: params.organizationId,
        conversationId: params.conversationId,
        messageId: message.id,
        senderId: params.actorUserId,
        bodyPreview: body.startsWith("__CALL__:") ? "Appel" : body.slice(0, 160),
        senderName: "Klambo"
    });
    return {
        messageId: message.id,
        conversationId: params.conversationId,
        reused: false
    };
}
async function listMyConversations(params) {
    assertCanUse(params.actor);
    const archived = params.filter === "archived";
    const sinceDate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseConversationSince"])(params.since);
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversation.findMany({
        where: {
            organizationId: params.organizationId,
            deletedAt: null,
            ...sinceDate ? {
                updatedAt: {
                    gte: sinceDate
                }
            } : {},
            participants: {
                some: {
                    userId: params.actor.userId,
                    leftAt: null,
                    archivedAt: archived ? {
                        not: null
                    } : null
                }
            },
            ...params.filter === "groups" ? {
                type: "GROUP"
            } : {},
            ...params.filter === "direct" ? {
                type: "DIRECT"
            } : {}
        },
        include: {
            participants: {
                where: {
                    leftAt: null
                },
                include: {
                    user: {
                        select: userNameSelect
                    }
                }
            }
        },
        orderBy: {
            updatedAt: "desc"
        },
        take: 80
    });
    const conversationIds = rows.map((row)=>row.id);
    // 3 requêtes groupées, indépendantes → en parallèle.
    const [recipientMap, unreadByConversation, lastByConversation] = await Promise.all([
        loadRecipientMap(params.organizationId, Array.from(new Set(rows.flatMap((row)=>row.participants.map((p)=>p.userId))))),
        countUnreadMessagesByConversation({
            userId: params.actor.userId,
            conversationIds
        }),
        loadLastMessages(conversationIds)
    ]);
    // Expéditeur du dernier message : en général un participant actif (déjà
    // chargé) ; sinon (membre parti) un seul findMany pour tous.
    const knownUsers = new Map();
    for (const row of rows){
        for (const p of row.participants)knownUsers.set(p.userId, p.user);
    }
    const missingSenderIds = Array.from(new Set(Array.from(lastByConversation.values()).map((m)=>m.senderId).filter((id)=>!knownUsers.has(id))));
    if (missingSenderIds.length > 0) {
        const senders = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.findMany({
            where: {
                id: {
                    in: missingSenderIds
                }
            },
            select: userNameSelect
        });
        for (const sender of senders)knownUsers.set(sender.id, sender);
    }
    const items = [];
    // Identifiants de contexte (ex. dossier d'absence) : staff uniquement.
    // Calculé une fois — ne dépend que de l'acteur, pas de chaque conversation.
    const canSeeAdminContext = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canCreateGroup"])(actorPolicy(params.actor));
    for (const row of rows){
        const me = row.participants.find((p)=>p.userId === params.actor.userId);
        if (!me) continue;
        const last = lastByConversation.get(row.id);
        const unreadCount = unreadByConversation.get(row.id) ?? 0;
        // Calculé une fois par conversation (avant : une fois par participant).
        const hasExplicitAdmin = row.participants.some((x)=>x.role === "ADMIN");
        const participants = row.participants.map((p)=>{
            const mapped = recipientMap.get(p.userId);
            const groupRole = resolveParticipantGroupRole({
                userId: p.userId,
                role: p.role,
                createdById: row.createdById,
                type: row.type,
                hasExplicitAdmin
            });
            return {
                userId: p.userId,
                name: mapped?.name ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(p.user),
                image: mapped?.image ?? p.user.image,
                telephone: mapped?.telephone ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["messagingAccountPhone"])(p.user.telephone),
                prenom: mapped?.prenom ?? p.user.prenom ?? null,
                nom: mapped?.nom ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["messagingFamilyName"])(p.user) ?? null,
                postnom: mapped?.postnom ?? p.user.postnom ?? null,
                roleLabel: mapped?.roleLabel ?? "",
                groupRole: row.type === "GROUP" ? groupRole : undefined,
                branches: mapped?.branches ?? []
            };
        });
        const noReply = row.participants.some((p)=>p.userId !== params.actor.userId && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$school$2d$notify$2d$bot$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isSchoolNotifyBotEmail"])(p.user.email));
        const myGroupRole = row.type === "GROUP" ? resolveParticipantGroupRole({
            userId: params.actor.userId,
            role: me.role,
            createdById: row.createdById,
            type: row.type,
            hasExplicitAdmin
        }) : null;
        const adminCount = row.type === "GROUP" ? participants.filter((p)=>p.groupRole === "ADMIN").length : 0;
        const item = {
            id: row.id,
            type: row.type,
            subject: row.subject,
            contextType: canSeeAdminContext ? row.contextType : null,
            contextId: canSeeAdminContext ? row.contextId : null,
            contextHref: canSeeAdminContext ? contextHref({
                organizationId: params.organizationId,
                contextType: row.contextType,
                contextId: row.contextId,
                sourceBranchId: row.sourceBranchId
            }) : null,
            updatedAt: row.updatedAt.toISOString(),
            lastMessage: last ? {
                id: last.id,
                body: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["previewDeletedOrBody"])(last.body, last.deletedAt, 120),
                senderId: last.senderId,
                senderName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(knownUsers.get(last.senderId) ?? null),
                createdAt: last.createdAt.toISOString()
            } : null,
            unreadCount,
            archived: Boolean(me.archivedAt),
            muted: Boolean(me.mutedAt),
            noReply,
            repliesLocked: Boolean(row.repliesLocked),
            myRole: myGroupRole,
            adminCount,
            participants,
            title: conversationTitle({
                type: row.type,
                subject: row.subject,
                currentUserId: params.actor.userId,
                participants
            })
        };
        if (params.filter === "unread" && item.unreadCount === 0) continue;
        const q = params.query?.trim().toLowerCase();
        if (q) {
            const hay = [
                item.title,
                item.lastMessage?.body ?? "",
                ...item.participants.flatMap((p)=>[
                        p.name,
                        p.roleLabel,
                        ...p.branches.map((b)=>b.name)
                    ])
            ].join(" ").toLowerCase();
            if (!hay.includes(q)) continue;
        }
        items.push(item);
    }
    const start = params.cursor ? items.findIndex((row)=>row.id === params.cursor) + 1 : 0;
    const page = items.slice(start, start + __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MESSAGING_CONVERSATIONS_PAGE_SIZE"]);
    const unreadConversations = items.filter((row)=>!row.archived && row.unreadCount > 0).length;
    const unreadMessages = items.filter((row)=>!row.archived).reduce((sum, row)=>sum + row.unreadCount, 0);
    return {
        items: page,
        nextCursor: start + page.length < items.length ? page[page.length - 1]?.id ?? null : null,
        unreadConversations,
        unreadMessages
    };
}
async function getConversationMessages(params) {
    assertCanUse(params.actor);
    await getParticipantOrThrow(params.conversationId, params.actor.userId, params.organizationId);
    // Curseur invalide → 400 propre (avant : `new Date("x")` faisait planter
    // Prisma et renvoyait l'erreur interne au client).
    const cursorDate = params.cursor ? new Date(params.cursor) : null;
    if (cursorDate && Number.isNaN(cursorDate.getTime())) {
        throw new MessagingError("Curseur invalide.");
    }
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].message.findMany({
        where: {
            conversationId: params.conversationId,
            // Inclure les messages soft-deleted pour afficher la trace « retiré ».
            ...cursorDate ? {
                createdAt: {
                    lt: cursorDate
                }
            } : {}
        },
        include: {
            sender: {
                select: userNameSelect
            },
            replyTo: {
                select: {
                    id: true,
                    body: true,
                    deletedAt: true,
                    sender: {
                        select: userNameSelect
                    }
                }
            },
            attachments: {
                select: {
                    id: true,
                    kind: true,
                    url: true,
                    mimeType: true,
                    sizeBytes: true,
                    durationMs: true,
                    fileName: true
                }
            },
            archives: {
                where: {
                    userId: params.actor.userId
                },
                select: {
                    id: true
                }
            }
        },
        orderBy: {
            createdAt: "desc"
        },
        take: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MESSAGING_MESSAGES_PAGE_SIZE"]
    });
    // Indépendantes du résultat ci-dessus → en parallèle (au lieu de 3
    // allers-retours successifs).
    const [recipientMap, conversationMeta, conversationPeers] = await Promise.all([
        loadRecipientMap(params.organizationId, Array.from(new Set(rows.map((row)=>row.senderId)))),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversation.findFirst({
            where: {
                id: params.conversationId,
                deletedAt: null
            },
            select: {
                type: true,
                createdById: true,
                repliesLocked: true,
                subject: true
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversationParticipant.findMany({
            where: {
                conversationId: params.conversationId,
                leftAt: null
            },
            select: {
                userId: true,
                role: true,
                lastReadAt: true,
                user: {
                    select: {
                        email: true
                    }
                }
            }
        })
    ]);
    const items = rows.slice().reverse().map((row)=>{
        const mapped = recipientMap.get(row.senderId);
        const isDeleted = row.deletedAt != null;
        return {
            id: row.id,
            conversationId: row.conversationId,
            senderId: row.senderId,
            senderName: mapped?.name ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(row.sender),
            senderPrenom: mapped?.prenom ?? row.sender.prenom ?? null,
            senderTelephone: mapped?.telephone ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["messagingAccountPhone"])(row.sender.telephone),
            senderNom: mapped?.nom ?? ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["messagingFamilyName"])(row.sender) || null),
            senderPostnom: mapped?.postnom ?? row.sender.postnom ?? null,
            senderImage: mapped?.image ?? row.sender.image,
            senderRoleLabel: mapped?.roleLabel ?? "",
            senderBranches: mapped?.branches ?? [],
            body: isDeleted ? "" : row.body,
            replyTo: row.replyTo ? {
                id: row.replyTo.id,
                senderName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(row.replyTo.sender),
                body: row.replyTo.deletedAt ? "" : row.replyTo.body,
                deletedAt: row.replyTo.deletedAt ? row.replyTo.deletedAt.toISOString() : null
            } : null,
            attachments: isDeleted ? [] : row.attachments.map((att)=>({
                    id: att.id,
                    kind: att.kind,
                    url: att.url,
                    mimeType: att.mimeType,
                    sizeBytes: att.sizeBytes,
                    durationMs: att.durationMs,
                    fileName: att.fileName
                })),
            createdAt: row.createdAt.toISOString(),
            editedAt: !isDeleted && "editedAt" in row && row.editedAt instanceof Date ? row.editedAt.toISOString() : null,
            deletedAt: isDeleted ? row.deletedAt.toISOString() : null,
            archivedForMe: row.archives.length > 0
        };
    });
    const noReply = conversationPeers.some((p)=>p.userId !== params.actor.userId && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$school$2d$notify$2d$bot$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isSchoolNotifyBotEmail"])(p.user.email));
    /** Watermark lecture des autres humains (✓✓ si createdAt ≤ peerLastReadAt). */ const humanPeers = conversationPeers.filter((p)=>p.userId !== params.actor.userId && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$school$2d$notify$2d$bot$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isSchoolNotifyBotEmail"])(p.user.email));
    let peerLastReadAt = null;
    if (humanPeers.length === 1) {
        peerLastReadAt = humanPeers[0]?.lastReadAt?.toISOString() ?? null;
    } else if (humanPeers.length > 1 && humanPeers.every((p)=>p.lastReadAt != null)) {
        const earliest = humanPeers.reduce((min, p)=>{
            const t = p.lastReadAt.getTime();
            return t < min.getTime() ? p.lastReadAt : min;
        }, humanPeers[0].lastReadAt);
        peerLastReadAt = earliest.toISOString();
    }
    const outgoingMessageIds = items.filter((item)=>item.senderId === params.actor.userId).map((item)=>item.id);
    const humanPeerIds = humanPeers.map((peer)=>peer.userId);
    const receiptRows = outgoingMessageIds.length > 0 && humanPeerIds.length > 0 ? await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].messageDeliveryReceipt.findMany({
        where: {
            messageId: {
                in: outgoingMessageIds
            },
            userId: {
                in: humanPeerIds
            }
        },
        select: {
            messageId: true,
            userId: true
        }
    }) : [];
    const deliveredByMessage = new Map();
    for (const receipt of receiptRows){
        const users = deliveredByMessage.get(receipt.messageId) ?? new Set();
        users.add(receipt.userId);
        deliveredByMessage.set(receipt.messageId, users);
    }
    const itemsWithStatus = items.map((item)=>{
        if (item.senderId !== params.actor.userId) return item;
        const created = Date.parse(item.createdAt);
        const readAt = peerLastReadAt ? Date.parse(peerLastReadAt) : NaN;
        const read = Number.isFinite(readAt) && created <= readAt;
        const deliveredUsers = deliveredByMessage.get(item.id);
        const delivered = humanPeerIds.length > 0 && humanPeerIds.every((userId)=>deliveredUsers?.has(userId) === true);
        const deliveryStatus = read ? "READ" : delivered ? "DELIVERED" : "SENT";
        return {
            ...item,
            deliveryStatus
        };
    });
    const hasExplicitAdmin = conversationPeers.some((p)=>p.role === "ADMIN");
    const myRole = conversationMeta?.type === "GROUP" ? resolveParticipantGroupRole({
        userId: params.actor.userId,
        role: conversationPeers.find((p)=>p.userId === params.actor.userId)?.role ?? "MEMBER",
        createdById: conversationMeta.createdById,
        type: conversationMeta.type,
        hasExplicitAdmin
    }) : null;
    const adminCount = conversationMeta?.type === "GROUP" ? conversationPeers.filter((p)=>resolveParticipantGroupRole({
            userId: p.userId,
            role: p.role,
            createdById: conversationMeta.createdById,
            type: conversationMeta.type,
            hasExplicitAdmin
        }) === "ADMIN").length : 0;
    return {
        items: itemsWithStatus,
        noReply,
        peerLastReadAt,
        repliesLocked: Boolean(conversationMeta?.repliesLocked),
        myRole,
        adminCount,
        conversationType: conversationMeta?.type ?? null,
        subject: conversationMeta?.subject ?? null,
        nextCursor: rows.length === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MESSAGING_MESSAGES_PAGE_SIZE"] ? rows[rows.length - 1]?.createdAt.toISOString() ?? null : null
    };
}
async function markMessagesDelivered(params) {
    assertCanUse(params.actor);
    await getParticipantOrThrow(params.conversationId, params.actor.userId, params.organizationId);
    const requestedIds = [
        ...new Set(params.messageIds)
    ].slice(0, 100);
    if (requestedIds.length === 0) return {
        deliveredCount: 0
    };
    const messages = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].message.findMany({
        where: {
            id: {
                in: requestedIds
            },
            conversationId: params.conversationId,
            senderId: {
                not: params.actor.userId
            }
        },
        select: {
            id: true,
            senderId: true
        }
    });
    if (messages.length === 0) return {
        deliveredCount: 0
    };
    const alreadyRecorded = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].messageDeliveryReceipt.findMany({
        where: {
            userId: params.actor.userId,
            messageId: {
                in: messages.map((message)=>message.id)
            }
        },
        select: {
            messageId: true
        }
    });
    const recordedIds = new Set(alreadyRecorded.map((receipt)=>receipt.messageId));
    const newMessages = messages.filter((message)=>!recordedIds.has(message.id));
    if (newMessages.length === 0) return {
        deliveredCount: 0
    };
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].messageDeliveryReceipt.createMany({
        data: newMessages.map((message)=>({
                messageId: message.id,
                userId: params.actor.userId
            })),
        skipDuplicates: true
    });
    const bySender = new Map();
    for (const message of newMessages){
        const ids = bySender.get(message.senderId) ?? [];
        ids.push(message.id);
        bySender.set(message.senderId, ids);
    }
    const { publishMobileEvent } = await __turbopack_context__.A("[project]/lib/mobile/realtime.ts [app-route] (ecmascript, async loader)");
    await Promise.all([
        ...bySender.entries()
    ].map(([senderId, messageIds])=>publishMobileEvent({
            type: "message.delivered",
            organizationId: params.organizationId,
            conversationId: params.conversationId,
            messageIds,
            senderId,
            recipientUserIds: [
                senderId
            ]
        })));
    return {
        deliveredCount: newMessages.length
    };
}
async function markConversationRead(params) {
    assertCanUse(params.actor);
    const { participant } = await getParticipantOrThrow(params.conversationId, params.actor.userId, params.organizationId);
    // Rien de neuf depuis la dernière lecture → aucune écriture ni diffusion.
    // (Le filet HTTP mobile appelait `read` toutes les 12 s : réécriture de
    // lastReadAt + event WS « read » envoyé à chaque participant.)
    if (participant.lastReadAt) {
        const unseen = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].message.findFirst({
            where: {
                conversationId: params.conversationId,
                senderId: {
                    not: params.actor.userId
                },
                deletedAt: null,
                createdAt: {
                    gt: participant.lastReadAt
                }
            },
            select: {
                id: true
            }
        });
        if (!unseen) return;
    }
    const lastReadAt = new Date();
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversationParticipant.update({
        where: {
            conversationId_userId: {
                conversationId: params.conversationId,
                userId: params.actor.userId
            }
        },
        data: {
            lastReadAt
        }
    });
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].appNotification.updateMany({
        where: {
            conversationId: params.conversationId,
            userId: params.actor.userId,
            readAt: null
        },
        data: {
            readAt: lastReadAt
        }
    });
    const others = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversationParticipant.findMany({
        where: {
            conversationId: params.conversationId,
            leftAt: null,
            userId: {
                not: params.actor.userId
            }
        },
        select: {
            userId: true
        }
    });
    const recipientUserIds = others.map((p)=>p.userId);
    if (recipientUserIds.length > 0) {
        void __turbopack_context__.A("[project]/lib/mobile/realtime.ts [app-route] (ecmascript, async loader)").then(({ publishMobileEvent })=>publishMobileEvent({
                type: "conversation.updated",
                organizationId: params.organizationId,
                conversationId: params.conversationId,
                recipientUserIds,
                userId: params.actor.userId,
                lastReadAt: lastReadAt.toISOString(),
                reason: "read"
            }));
    }
}
async function markConversationUnread(params) {
    assertCanUse(params.actor);
    await getParticipantOrThrow(params.conversationId, params.actor.userId, params.organizationId);
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversationParticipant.update({
        where: {
            conversationId_userId: {
                conversationId: params.conversationId,
                userId: params.actor.userId
            }
        },
        data: {
            lastReadAt: null
        }
    });
}
async function setGroupRepliesLocked(params) {
    assertCanSend(params.actor);
    const ctx = await getGroupAdminContext({
        organizationId: params.organizationId,
        conversationId: params.conversationId,
        actorUserId: params.actor.userId
    });
    if (!ctx.isAdmin) {
        throw new MessagingError("Seuls les admins du groupe peuvent modifier ce réglage.");
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversation.update({
        where: {
            id: params.conversationId
        },
        data: {
            repliesLocked: params.locked,
            updatedAt: new Date()
        }
    });
    return {
        conversationId: params.conversationId,
        repliesLocked: params.locked
    };
}
async function setGroupParticipantRole(params) {
    assertCanSend(params.actor);
    const ctx = await getGroupAdminContext({
        organizationId: params.organizationId,
        conversationId: params.conversationId,
        actorUserId: params.actor.userId
    });
    if (!ctx.isAdmin) {
        throw new MessagingError("Seuls les admins du groupe peuvent gérer les rôles.");
    }
    const target = ctx.participants.find((p)=>p.userId === params.targetUserId);
    if (!target) {
        throw new MessagingError("Membre introuvable dans ce groupe.");
    }
    const nextRole = params.role === "ADMIN" ? "ADMIN" : "MEMBER";
    const currentlyAdmin = ctx.adminUserIds.has(params.targetUserId);
    if (nextRole === "ADMIN" && !currentlyAdmin) {
        if (ctx.adminCount >= __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MESSAGING_MAX_GROUP_ADMINS"]) {
            throw new MessagingError(`Maximum ${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MESSAGING_MAX_GROUP_ADMINS"]} admins par groupe.`);
        }
    }
    if (nextRole === "MEMBER" && currentlyAdmin) {
        if (ctx.adminCount <= 1) {
            throw new MessagingError("Impossible de retirer le dernier admin du groupe.");
        }
    }
    // Matérialise le créateur en ADMIN si besoin avant de promouvoir d'autres.
    if (!ctx.participants.some((p)=>p.role === "ADMIN")) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversationParticipant.updateMany({
            where: {
                conversationId: params.conversationId,
                userId: ctx.conversation.createdById,
                leftAt: null
            },
            data: {
                role: "ADMIN"
            }
        });
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversationParticipant.update({
        where: {
            conversationId_userId: {
                conversationId: params.conversationId,
                userId: params.targetUserId
            }
        },
        data: {
            role: nextRole
        }
    });
    return {
        conversationId: params.conversationId,
        userId: params.targetUserId,
        role: nextRole
    };
}
async function getGroupSettings(params) {
    assertCanUse(params.actor);
    await getParticipantOrThrow(params.conversationId, params.actor.userId, params.organizationId);
    const ctx = await getGroupAdminContext({
        organizationId: params.organizationId,
        conversationId: params.conversationId,
        actorUserId: params.actor.userId
    });
    const recipientMap = await loadRecipientMap(params.organizationId, ctx.participants.map((p)=>p.userId));
    const hasExplicitAdmin = ctx.participants.some((p)=>p.role === "ADMIN");
    const members = ctx.participants.map((p)=>{
        const mapped = recipientMap.get(p.userId);
        const groupRole = resolveParticipantGroupRole({
            userId: p.userId,
            role: p.role,
            createdById: ctx.conversation.createdById,
            type: "GROUP",
            hasExplicitAdmin
        });
        return {
            userId: p.userId,
            name: mapped?.name ?? "Membre",
            prenom: mapped?.prenom ?? null,
            nom: mapped?.nom ?? null,
            postnom: mapped?.postnom ?? null,
            image: mapped?.image ?? null,
            telephone: mapped?.telephone ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["messagingAccountPhone"])(p.user.telephone),
            roleLabel: mapped?.roleLabel ?? "",
            groupRole,
            isCreator: p.userId === ctx.conversation.createdById
        };
    });
    members.sort((a, b)=>{
        if (a.groupRole !== b.groupRole) {
            return a.groupRole === "ADMIN" ? -1 : 1;
        }
        return a.name.localeCompare(b.name, "fr");
    });
    return {
        conversationId: params.conversationId,
        subject: ctx.conversation.subject,
        repliesLocked: Boolean(ctx.conversation.repliesLocked),
        myRole: ctx.isAdmin ? "ADMIN" : "MEMBER",
        adminCount: ctx.adminCount,
        maxAdmins: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MESSAGING_MAX_GROUP_ADMINS"],
        members
    };
}
async function setConversationArchived(params) {
    assertCanUse(params.actor);
    await getParticipantOrThrow(params.conversationId, params.actor.userId, params.organizationId);
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversationParticipant.update({
        where: {
            conversationId_userId: {
                conversationId: params.conversationId,
                userId: params.actor.userId
            }
        },
        data: {
            archivedAt: params.archived ? new Date() : null
        }
    });
}
async function removeConversationForMe(params) {
    assertCanUse(params.actor);
    await getParticipantOrThrow(params.conversationId, params.actor.userId, params.organizationId);
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversationParticipant.update({
        where: {
            conversationId_userId: {
                conversationId: params.conversationId,
                userId: params.actor.userId
            }
        },
        data: {
            leftAt: new Date()
        }
    });
}
async function setMessageArchived(params) {
    assertCanUse(params.actor);
    const message = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].message.findFirst({
        where: {
            id: params.messageId,
            deletedAt: null
        },
        select: {
            id: true,
            conversationId: true
        }
    });
    if (!message) throw new MessagingError("Message introuvable.");
    await getParticipantOrThrow(message.conversationId, params.actor.userId, params.organizationId);
    if (params.archived) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].userMessageArchive.upsert({
            where: {
                userId_messageId: {
                    userId: params.actor.userId,
                    messageId: params.messageId
                }
            },
            update: {
                archivedAt: new Date()
            },
            create: {
                userId: params.actor.userId,
                messageId: params.messageId
            }
        });
    } else {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].userMessageArchive.deleteMany({
            where: {
                userId: params.actor.userId,
                messageId: params.messageId
            }
        });
    }
}
async function setConversationMuted(params) {
    assertCanUse(params.actor);
    await getParticipantOrThrow(params.conversationId, params.actor.userId, params.organizationId);
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].conversationParticipant.update({
        where: {
            conversationId_userId: {
                conversationId: params.conversationId,
                userId: params.actor.userId
            }
        },
        data: {
            mutedAt: params.muted ? new Date() : null
        }
    });
}
async function countUnreadConversations(params) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canUseMessaging"])(actorPolicy(params.actor))) {
        return 0;
    }
    // Badge global = total messages non lus. Avant : construisait toute la
    // liste (participants, annuaire, aperçus) juste pour un nombre.
    return countUnreadMessagesForUser({
        organizationId: params.organizationId,
        userId: params.actor.userId
    });
}
/**
 * Dernier message de chaque conversation, en UNE requête.
 *
 * Remplace `include: { messages: { take: 1 } }` dans `findMany` : sans
 * `relationJoins`, Prisma charge les messages de toutes les conversations
 * puis coupe en mémoire — sur 80 fils actifs cela remonte tout l'historique
 * à chaque rafraîchissement de la liste. Ici : LATERAL + LIMIT 1 servi par
 * l'index (conversationId, createdAt).
 */ async function loadLastMessages(conversationIds) {
    const result = new Map();
    if (conversationIds.length === 0) return result;
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$queryRaw(__TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$internal$2f$prismaNamespace$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Prisma$3e$__["Prisma"].sql`
    SELECT lm."id", lm."conversationId", lm."body", lm."senderId",
           lm."createdAt", lm."deletedAt"
    FROM unnest(ARRAY[${__TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$internal$2f$prismaNamespace$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Prisma$3e$__["Prisma"].join(conversationIds)}]::text[]) AS c(id)
    CROSS JOIN LATERAL (
      SELECT m."id", m."conversationId", m."body", m."senderId",
             m."createdAt", m."deletedAt"
      FROM "Message" m
      WHERE m."conversationId" = c.id
      ORDER BY m."createdAt" DESC, m."id" DESC
      LIMIT 1
    ) lm
  `);
    for (const row of rows)result.set(row.conversationId, row);
    return result;
}
/** Total des messages non lus (badge), sans construire toute la liste. */ async function countUnreadMessagesForUser(params) {
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$queryRaw(__TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$internal$2f$prismaNamespace$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Prisma$3e$__["Prisma"].sql`
      SELECT COUNT(*)::int AS count
      FROM "ConversationParticipant" p
      INNER JOIN "Conversation" c
        ON c."id" = p."conversationId"
       AND c."organizationId" = ${params.organizationId}
       AND c."deletedAt" IS NULL
      INNER JOIN "Message" m
        ON m."conversationId" = p."conversationId"
       AND m."deletedAt" IS NULL
       AND m."senderId" <> ${params.userId}
       AND (p."lastReadAt" IS NULL OR m."createdAt" > p."lastReadAt")
      WHERE p."userId" = ${params.userId}
        AND p."leftAt" IS NULL
        AND p."archivedAt" IS NULL
    `);
    return Number(rows[0]?.count ?? 0);
}
/**
 * Compte les messages non lus par conversation (hors messages de l'utilisateur).
 */ async function countUnreadMessagesByConversation(params) {
    const result = new Map();
    if (params.conversationIds.length === 0) return result;
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$queryRaw(__TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$internal$2f$prismaNamespace$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Prisma$3e$__["Prisma"].sql`
    SELECT m."conversationId" AS "conversationId", COUNT(*)::int AS count
    FROM "Message" m
    INNER JOIN "ConversationParticipant" p
      ON p."conversationId" = m."conversationId"
     AND p."userId" = ${params.userId}
     AND p."leftAt" IS NULL
    WHERE m."conversationId" IN (${__TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$internal$2f$prismaNamespace$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Prisma$3e$__["Prisma"].join(params.conversationIds)})
      AND m."deletedAt" IS NULL
      AND m."senderId" <> ${params.userId}
      AND (p."lastReadAt" IS NULL OR m."createdAt" > p."lastReadAt")
    GROUP BY m."conversationId"
  `);
    for (const row of rows){
        result.set(row.conversationId, Number(row.count));
    }
    return result;
}
async function purgeOrganizationMessaging(params) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canPurgeOrganizationMessaging"])({
        appRole: params.actor.appRole,
        memberRole: params.actor.memberRole
    })) {
        throw new MessagingError((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["messagingDeniedMessage"])("manage"));
    }
    if (params.confirmation.trim().toUpperCase() !== __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MESSAGING_PURGE_CONFIRMATION"]) {
        throw new MessagingError(`Saisissez ${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MESSAGING_PURGE_CONFIRMATION"]} pour confirmer le nettoyage.`);
    }
    const before = params.before ? new Date(params.before) : null;
    if (params.before && before && Number.isNaN(before.getTime())) {
        throw new MessagingError("Date de filtre invalide.");
    }
    const where = {
        organizationId: params.organizationId,
        deletedAt: null,
        type: {
            not: "CONTEXTUAL"
        },
        ...params.conversationId ? {
            id: params.conversationId
        } : {},
        ...before ? {
            updatedAt: {
                lte: before
            }
        } : {}
    };
    const result = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
        const conversations = await tx.conversation.findMany({
            where,
            select: {
                id: true
            }
        });
        const ids = conversations.map((row)=>row.id);
        if (ids.length === 0) {
            return {
                conversations: 0,
                messages: 0
            };
        }
        const messages = await tx.message.updateMany({
            where: {
                conversationId: {
                    in: ids
                },
                deletedAt: null
            },
            data: {
                deletedAt: new Date()
            }
        });
        await tx.conversation.updateMany({
            where: {
                id: {
                    in: ids
                }
            },
            data: {
                deletedAt: new Date()
            }
        });
        await tx.messagingAuditLog.create({
            data: {
                organizationId: params.organizationId,
                actorUserId: params.actor.userId,
                action: "PURGE",
                details: JSON.stringify({
                    conversationIds: ids,
                    conversationCount: ids.length,
                    messages: messages.count,
                    before: before?.toISOString() ?? null
                })
            }
        });
        return {
            conversations: ids.length,
            messages: messages.count
        };
    });
    return result;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=lib_62ecaccc._.js.map