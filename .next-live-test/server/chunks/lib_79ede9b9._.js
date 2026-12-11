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
"[project]/lib/email/get-branch-manager-emails.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "getBranchAbsenceReviewers",
    ()=>getBranchAbsenceReviewers,
    "getBranchManagerEmails",
    ()=>getBranchManagerEmails,
    "getBranchPayrollOwners",
    ()=>getBranchPayrollOwners
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/branch-role-access.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
const INSCRIPTION_NOTIFY_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR
]);
const CANDIDATURE_NOTIFY_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES
]);
const ORG_WIDE_NOTIFY_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE
]);
const ABSENCE_NOTIFY_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES
]);
/** Impacts paie : propriétaires seulement — pas préfet, directeur ni études. */ const PAYROLL_NOTIFY_ORG_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
    "proprietaire"
]);
/** Chef d’établissement / études : jamais destinataires paie, même avec ADMIN branche. */ const PAYROLL_EXCLUDED_ORG_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER
]);
function isSchoolLeadershipOrgMember(memberRole) {
    return memberHasRole(memberRole, PAYROLL_EXCLUDED_ORG_ROLES);
}
function memberHasRole(memberRole, allowed) {
    return memberRole.split(",").map((role)=>role.trim().toLowerCase()).some((role)=>allowed.has(role));
}
async function getBranchManagerEmails(params) {
    const allowed = params.kind === "inscription" ? INSCRIPTION_NOTIFY_ROLES : CANDIDATURE_NOTIFY_ROLES;
    const [branchLinked, orgWide] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branchMember.findMany({
            where: {
                branchId: params.branchId,
                member: {
                    organizationId: params.organizationId,
                    isArchived: false
                }
            },
            select: {
                role: true,
                member: {
                    select: {
                        role: true,
                        user: {
                            select: {
                                email: true
                            }
                        }
                    }
                }
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.findMany({
            where: {
                organizationId: params.organizationId,
                isArchived: false
            },
            select: {
                role: true,
                user: {
                    select: {
                        email: true
                    }
                }
            }
        })
    ]);
    const emails = new Set();
    for (const row of branchLinked){
        const email = row.member.user.email?.trim().toLowerCase();
        if (!email) continue;
        if (memberHasRole(row.member.role, allowed) || row.role === "DIRECTOR" || row.role === "ADMIN") {
            emails.add(email);
        }
    }
    for (const row of orgWide){
        const email = row.user.email?.trim().toLowerCase();
        if (!email) continue;
        if (memberHasRole(row.role, ORG_WIDE_NOTIFY_ROLES)) {
            emails.add(email);
        }
    }
    return [
        ...emails
    ];
}
async function getBranchAbsenceReviewers(params) {
    const [branchLinked, orgWide] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branchMember.findMany({
            where: {
                branchId: params.branchId,
                member: {
                    organizationId: params.organizationId,
                    isArchived: false
                }
            },
            select: {
                role: true,
                member: {
                    select: {
                        role: true,
                        user: {
                            select: {
                                id: true,
                                email: true,
                                telephone: true,
                                name: true,
                                prenom: true,
                                postnom: true
                            }
                        }
                    }
                }
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.findMany({
            where: {
                organizationId: params.organizationId,
                isArchived: false
            },
            select: {
                role: true,
                user: {
                    select: {
                        id: true,
                        email: true,
                        telephone: true,
                        name: true,
                        prenom: true,
                        postnom: true
                    }
                }
            }
        })
    ]);
    const byUserId = new Map();
    function addReviewer(user) {
        if (byUserId.has(user.id)) return;
        const name = [
            user.prenom,
            user.name,
            user.postnom
        ].filter(Boolean).join(" ").trim();
        byUserId.set(user.id, {
            userId: user.id,
            email: user.email?.trim().toLowerCase() || null,
            name: name || user.name,
            telephone: user.telephone
        });
    }
    for (const row of branchLinked){
        if (memberHasRole(row.member.role, ABSENCE_NOTIFY_ROLES) || row.role === "DIRECTOR" || row.role === "ADMIN") {
            addReviewer(row.member.user);
        }
    }
    for (const row of orgWide){
        if (memberHasRole(row.role, ABSENCE_NOTIFY_ROLES)) {
            addReviewer(row.user);
        }
    }
    return [
        ...byUserId.values()
    ];
}
async function getBranchPayrollOwners(params) {
    const [branchLinked, orgWide] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branchMember.findMany({
            where: {
                branchId: params.branchId,
                member: {
                    organizationId: params.organizationId,
                    isArchived: false
                }
            },
            select: {
                role: true,
                member: {
                    select: {
                        role: true,
                        user: {
                            select: {
                                id: true,
                                email: true,
                                telephone: true,
                                name: true,
                                prenom: true,
                                postnom: true
                            }
                        }
                    }
                }
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.findMany({
            where: {
                organizationId: params.organizationId,
                isArchived: false
            },
            select: {
                role: true,
                user: {
                    select: {
                        id: true,
                        email: true,
                        telephone: true,
                        name: true,
                        prenom: true,
                        postnom: true
                    }
                }
            }
        })
    ]);
    const byUserId = new Map();
    function addOwner(user) {
        if (byUserId.has(user.id)) return;
        const name = [
            user.prenom,
            user.name,
            user.postnom
        ].filter(Boolean).join(" ").trim();
        byUserId.set(user.id, {
            userId: user.id,
            email: user.email?.trim().toLowerCase() || null,
            name: name || user.name,
            telephone: user.telephone
        });
    }
    for (const row of branchLinked){
        if (memberHasRole(row.member.role, PAYROLL_NOTIFY_ORG_ROLES)) {
            addOwner(row.member.user);
            continue;
        }
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isFullBranchAccessRole"])(row.role) && !isSchoolLeadershipOrgMember(row.member.role)) {
            addOwner(row.member.user);
        }
    }
    for (const row of orgWide){
        if (memberHasRole(row.role, PAYROLL_NOTIFY_ORG_ROLES)) {
            addOwner(row.user);
        }
    }
    return [
        ...byUserId.values()
    ];
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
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
"[project]/lib/email/send-absence-notification-email.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "sendAbsenceLifecycleEmail",
    ()=>sendAbsenceLifecycleEmail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/notification-channels.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging-locale.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/mailer.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/email-layout.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/zindua.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$notify$2d$message$2d$card$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notify/notify-message-card.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
const APP_NAME = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_APP_NAME"];
function absenceTone(kind) {
    if (kind === "accepted" || kind === "return") return "emerald";
    if (kind === "rejected") return "amber";
    return "rose";
}
async function sendAbsenceMail(input) {
    const email = input.to?.trim();
    if (!email && !input.phone) return;
    const allow = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveNotificationChannels"])(input.organizationId, "attendance");
    if (!allow.email && !allow.whatsapp) return;
    const t = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getMessagingTranslator"])(input.locale);
    const hello = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingHello"])(t, input.recipientName);
    const intro = `${hello} ${input.introBody}`.trim();
    const loginUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSignInUrl"])();
    const text = [
        intro,
        "",
        ...input.rows.map((row)=>`${row.label} : ${row.value}`),
        input.note ? `\n${input.note}` : "",
        "",
        `klambocore.com`
    ].filter((line)=>line !== undefined).join("\n");
    const bodyHtml = `
    ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["emailInfoCard"])(input.rows.map((row)=>({
            label: row.label,
            valueHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(row.value)
        })))}
    ${input.note ? `<p style="margin:0;font-size:14px;line-height:1.7;color:#64748b;">${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(input.note)}</p>` : ""}
  `;
    const html = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["emailLayoutHtml"])({
        appName: APP_NAME,
        title: input.title,
        intro: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(intro),
        bodyHtml,
        cta: input.ctaLabel ? {
            href: loginUrl,
            label: input.ctaLabel
        } : undefined
    });
    if (allow.email) {
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendMail"])({
                to: email || "",
                organizationId: input.organizationId,
                notificationEvent: "attendance",
                subject: input.subject,
                text,
                html
            });
        } catch (err) {
            const message = err instanceof Error ? err.message : String(err);
            console.error(`[sendAbsenceNotificationEmail] ${message}`);
        }
    }
    if (allow.whatsapp && input.phone?.trim()) {
        const brand = input.brand || input.rows.find((row)=>row.label === input.schoolLabel)?.value || APP_NAME;
        const { parts, richBody } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$notify$2d$message$2d$card$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prepareNotifyDelivery"])({
            tone: absenceTone(input.kind),
            brand,
            title: input.title,
            intro,
            rows: input.rows,
            note: input.note,
            cta: input.ctaLabel ? {
                label: input.ctaLabel,
                href: loginUrl
            } : null,
            omitBrandRow: true
        });
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendTransactionalWhatsApp"])({
            to: input.phone,
            organizationId: input.organizationId,
            branchId: input.branchId,
            locale: input.locale,
            queueKind: "absence",
            parts,
            richBody
        });
    }
}
function qualityLabel(t, subjectType, fallback) {
    if (subjectType === "TEACHER") return t("common.teacher");
    if (subjectType === "PERSONNEL") return t("common.staff");
    if (subjectType === "STUDENT") return t("common.student");
    return fallback;
}
async function sendAbsenceLifecycleEmail(input) {
    const locale = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveSenderMessagingLocale"])({
        locale: input.locale,
        branchId: input.branchId
    });
    const t = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getMessagingTranslator"])(locale);
    const dateLabel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingDate"])(input.occurredOn, locale);
    const schoolLabel = t("common.school");
    const rows = [
        {
            label: schoolLabel,
            value: input.branchName
        },
        {
            label: t("common.person"),
            value: input.personName
        },
        {
            label: t("common.quality"),
            value: qualityLabel(t, input.subjectType, input.subjectLabel)
        },
        {
            label: t("common.date"),
            value: dateLabel
        },
        {
            label: t("common.session"),
            value: input.contextLabel
        }
    ];
    if (input.justification?.trim()) {
        rows.push({
            label: t("common.justification"),
            value: input.justification.trim()
        });
    }
    if (input.reviewComment?.trim()) {
        rows.push({
            label: t("common.decision"),
            value: input.reviewComment.trim()
        });
    }
    const forParent = input.audience === "parent";
    const base = `attendance.${input.kind}`;
    const introKey = forParent && input.kind !== "justification_received" ? `${base}.introParent` : `${base}.intro`;
    const selected = {
        subject: t(`${base}.subject`, {
            app: APP_NAME
        }),
        title: t(`${base}.title`),
        introBody: t(introKey, {
            person: input.personName,
            school: input.branchName
        }),
        note: t(`${base}.note`),
        cta: t(`${base}.cta`)
    };
    await sendAbsenceMail({
        to: input.to,
        phone: input.phone,
        recipientName: input.recipientName,
        subject: selected.subject,
        title: selected.title,
        introBody: selected.introBody,
        rows,
        note: selected.note,
        ctaLabel: selected.cta,
        organizationId: input.organizationId,
        branchId: input.branchId,
        locale,
        schoolLabel,
        kind: input.kind,
        brand: input.branchName
    });
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/attendance-schedule-label.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "formatExpectedSessionLabel",
    ()=>formatExpectedSessionLabel,
    "formatScheduleHour",
    ()=>formatScheduleHour
]);
function formatScheduleHour(hour) {
    return hour.toISOString().slice(11, 16);
}
function formatExpectedSessionLabel(hour, teaching, endHour) {
    const time = formatScheduleHour(hour);
    const end = endHour && endHour.getTime() !== hour.getTime() ? formatScheduleHour(endHour) : null;
    const timeLabel = end ? `${time}–${end}` : time;
    const cours = teaching?.cours?.nameCours?.trim() || "—";
    const classe = teaching?.classe?.codeClasse ?? teaching?.classe?.nameClasse ?? null;
    return classe ? `${timeLabel} • ${classe} • ${cours}` : `${timeLabel} • ${cours}`;
}
}),
"[project]/lib/timezone.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Fuseau horaire des établissements (RDC). Surcharge possible via APP_TIMEZONE. */ __turbopack_context__.s([
    "APP_TIMEZONE",
    ()=>APP_TIMEZONE,
    "TEACHER_CHECK_IN_MINUTES_AFTER_START",
    ()=>TEACHER_CHECK_IN_MINUTES_AFTER_START,
    "TEACHER_CHECK_IN_MINUTES_BEFORE",
    ()=>TEACHER_CHECK_IN_MINUTES_BEFORE,
    "TEACHER_COURSE_DURATION_MINUTES",
    ()=>TEACHER_COURSE_DURATION_MINUTES,
    "calendarDateKeyInTimezone",
    ()=>calendarDateKeyInTimezone,
    "clockMinutesOf",
    ()=>clockMinutesOf,
    "dayRangeInAppTimezone",
    ()=>dayRangeInAppTimezone,
    "formatClockTime",
    ()=>formatClockTime,
    "getAppWeekday",
    ()=>getAppWeekday,
    "getParisWeekday",
    ()=>getParisWeekday,
    "isTeacherCheckInWindow",
    ()=>isTeacherCheckInWindow,
    "isUtcWallClockTime",
    ()=>isUtcWallClockTime,
    "minutesToUtcWallClock",
    ()=>minutesToUtcWallClock,
    "nowLocal",
    ()=>nowLocal,
    "resolveCheckInStatus",
    ()=>resolveCheckInStatus,
    "scheduleHourToMinutes",
    ()=>scheduleHourToMinutes,
    "setClockProvider",
    ()=>setClockProvider,
    "startOfTodayInTimezone",
    ()=>startOfTodayInTimezone,
    "startOfTodayParis",
    ()=>startOfTodayParis,
    "toMinutes",
    ()=>toMinutes
]);
const APP_TIMEZONE = process.env.APP_TIMEZONE ?? "Africa/Kinshasa";
const TIMEZONE = APP_TIMEZONE;
const TEACHER_CHECK_IN_MINUTES_BEFORE = 15;
const TEACHER_CHECK_IN_MINUTES_AFTER_START = 10;
const TEACHER_COURSE_DURATION_MINUTES = 45;
function getZonedParts(date) {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: TIMEZONE,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
    }).formatToParts(date);
    return {
        hour: Number(parts.find((p)=>p.type === "hour")?.value),
        minute: Number(parts.find((p)=>p.type === "minute")?.value)
    };
}
function toMinutes(date) {
    const { hour, minute } = getZonedParts(date);
    return hour * 60 + minute;
}
function scheduleHourToMinutes(hour) {
    return hour.getUTCHours() * 60 + hour.getUTCMinutes();
}
function getAppWeekday(date = nowLocal()) {
    const weekday = new Intl.DateTimeFormat("en-US", {
        timeZone: TIMEZONE,
        weekday: "short"
    }).format(date);
    const map = {
        Sun: 0,
        Mon: 1,
        Tue: 2,
        Wed: 3,
        Thu: 4,
        Fri: 5,
        Sat: 6
    };
    return map[weekday] ?? 0;
}
function startOfTodayInTimezone(date = nowLocal()) {
    const dateStr = new Intl.DateTimeFormat("en-CA", {
        timeZone: TIMEZONE,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(date);
    const [year, month, day] = dateStr.split("-").map(Number);
    return new Date(Date.UTC(year, month - 1, day));
}
function calendarDateKeyInTimezone(date = nowLocal(), timeZone = TIMEZONE) {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(date);
}
function dayRangeInAppTimezone(date = nowLocal()) {
    const dateKey = calendarDateKeyInTimezone(date);
    const utcNoon = Date.parse(`${dateKey}T12:00:00.000Z`);
    const localParts = (ms)=>{
        const parts = new Intl.DateTimeFormat("en-CA", {
            timeZone: TIMEZONE,
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
        }).formatToParts(new Date(ms));
        const get = (type)=>parts.find((part)=>part.type === type)?.value ?? "00";
        return {
            date: `${get("year")}-${get("month")}-${get("day")}`,
            seconds: Number(get("hour")) * 3600 + Number(get("minute")) * 60 + Number(get("second"))
        };
    };
    let lo = utcNoon - 36 * 3_600_000;
    let hi = utcNoon + 36 * 3_600_000;
    // Cherche le premier instant dont la date locale == dateKey.
    while(hi - lo > 1000){
        const mid = Math.floor((lo + hi) / 2);
        const local = localParts(mid);
        if (local.date < dateKey) lo = mid;
        else hi = mid;
    }
    const start = new Date(hi);
    return {
        start,
        end: new Date(start.getTime() + 86_400_000),
        dateKey
    };
}
function isTeacherCheckInWindow(currentMinutes, startMinutes, courseDurationMinutes = TEACHER_COURSE_DURATION_MINUTES) {
    const end = startMinutes + courseDurationMinutes;
    return currentMinutes >= startMinutes - TEACHER_CHECK_IN_MINUTES_BEFORE && currentMinutes <= end + TEACHER_CHECK_IN_MINUTES_AFTER_START;
}
const getParisWeekday = getAppWeekday;
const startOfTodayParis = startOfTodayInTimezone;
let clockProvider = null;
function setClockProvider(provider) {
    clockProvider = provider;
}
function nowLocal() {
    const forced = clockProvider?.();
    return forced ? new Date(forced.getTime()) : new Date();
}
function isUtcWallClockTime(date) {
    return date.getUTCFullYear() < 2010;
}
function clockMinutesOf(date) {
    return isUtcWallClockTime(date) ? scheduleHourToMinutes(date) : toMinutes(date);
}
function resolveCheckInStatus(start, at = nowLocal()) {
    return clockMinutesOf(at) > clockMinutesOf(start) ? "LATE" : "PRESENT";
}
function formatClockTime(date, options) {
    if (!date) return null;
    const locale = options?.locale ?? "fr-FR";
    if (isUtcWallClockTime(date)) {
        const h = String(date.getUTCHours()).padStart(2, "0");
        const m = String(date.getUTCMinutes()).padStart(2, "0");
        if (!options?.withSeconds) return `${h}:${m}`;
        const s = String(date.getUTCSeconds()).padStart(2, "0");
        return `${h}:${m}:${s}`;
    }
    return date.toLocaleTimeString(locale, {
        timeZone: TIMEZONE,
        hour: "2-digit",
        minute: "2-digit",
        ...options?.withSeconds ? {
            second: "2-digit"
        } : {}
    });
}
function minutesToUtcWallClock(minutes) {
    const safe = Math.max(0, Math.round(minutes));
    return new Date(Date.UTC(2000, 1, 1, Math.floor(safe / 60), safe % 60));
}
}),
"[project]/lib/schedule-auto-generate.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SCHEDULE_WORK_DAYS",
    ()=>SCHEDULE_WORK_DAYS,
    "findConsecutiveSlotBlocks",
    ()=>findConsecutiveSlotBlocks,
    "formatMinutesToHm",
    ()=>formatMinutesToHm,
    "generateCourseStartSlots",
    ()=>generateCourseStartSlots,
    "intervalsOverlap",
    ()=>intervalsOverlap,
    "maxConsecutiveRun",
    ()=>maxConsecutiveRun,
    "maxSessionsPerSpreadDay",
    ()=>maxSessionsPerSpreadDay,
    "normalizeConsecutiveSlots",
    ()=>normalizeConsecutiveSlots,
    "orderDaysByLoad",
    ()=>orderDaysByLoad,
    "parseHmToMinutes",
    ()=>parseHmToMinutes,
    "placeTeachingsGreedy",
    ()=>placeTeachingsGreedy,
    "placeTeachingsWithRetries",
    ()=>placeTeachingsWithRetries,
    "resolveScheduleWorkDays",
    ()=>resolveScheduleWorkDays,
    "sessionsNeededFromWeeklyHours",
    ()=>sessionsNeededFromWeeklyHours,
    "sessionsNeededFromWeeklyMinutes",
    ()=>sessionsNeededFromWeeklyMinutes,
    "shuffleInPlace",
    ()=>shuffleInPlace,
    "shuffledCopy",
    ()=>shuffledCopy,
    "slotKey",
    ()=>slotKey,
    "teacherIntervalConflicts",
    ()=>teacherIntervalConflicts
]);
const SCHEDULE_WORK_DAYS = [
    "Lundi",
    "Mardi",
    "Mercredi",
    "Jeudi",
    "Vendredi",
    "Samedi"
];
function resolveScheduleWorkDays(days) {
    if (!Array.isArray(days) || days.length === 0) {
        return [
            ...SCHEDULE_WORK_DAYS
        ];
    }
    const allowed = new Set(SCHEDULE_WORK_DAYS);
    const unique = [
        ...new Set(days.filter((day)=>allowed.has(day)))
    ];
    if (!unique.length) return [
        ...SCHEDULE_WORK_DAYS
    ];
    return SCHEDULE_WORK_DAYS.filter((day)=>unique.includes(day));
}
function parseHmToMinutes(value) {
    const [hours, minutes] = value.split(":").map(Number);
    if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return 0;
    return hours * 60 + minutes;
}
function formatMinutesToHm(total) {
    const hours = Math.floor(total / 60);
    const minutes = total % 60;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}
function intervalsOverlap(aStart, aEnd, bStart, bEnd) {
    return aStart < bEnd && bStart < aEnd;
}
function generateCourseStartSlots(params) {
    const start = parseHmToMinutes(params.startTime);
    const end = parseHmToMinutes(params.endTime);
    const interval = params.durationCourse;
    if (!(interval > 0) || !(end > start)) return [];
    const recreationStart = params.recreationHour && (params.recreationDuration ?? 0) > 0 ? parseHmToMinutes(params.recreationHour) : null;
    const recreationDuration = params.recreationDuration ?? 0;
    const recreationEnd = recreationStart != null ? recreationStart + recreationDuration : null;
    const hasRecreation = recreationStart != null && recreationEnd != null && recreationDuration > 0 && recreationStart > start && recreationStart < end;
    const slots = [];
    let current = start;
    while(current < end){
        if (hasRecreation && current < recreationStart) {
            slots.push(current);
            const next = current + interval;
            current = next > recreationStart ? recreationStart : next;
            continue;
        }
        if (hasRecreation && current >= recreationStart && current < recreationEnd) {
            current = recreationEnd;
            continue;
        }
        slots.push(current);
        current += interval;
    }
    const lastStart = end - interval;
    if (lastStart >= start && (!hasRecreation || lastStart < recreationStart || lastStart >= recreationEnd)) {
        slots.push(lastStart);
    }
    return [
        ...new Set(slots)
    ].filter((value)=>value <= lastStart).sort((a, b)=>a - b).map(formatMinutesToHm);
}
function sessionsNeededFromWeeklyMinutes(weeklyMinutes, durationCourseMinutes) {
    if (!(weeklyMinutes != null && weeklyMinutes > 0) || !(durationCourseMinutes > 0)) {
        return 0;
    }
    return Math.max(1, Math.ceil(weeklyMinutes / durationCourseMinutes));
}
const sessionsNeededFromWeeklyHours = sessionsNeededFromWeeklyMinutes;
function slotKey(day, hourHm) {
    return `${day}|${hourHm}`;
}
function findConsecutiveSlotBlocks(courseSlots, blockSize, durationMinutes) {
    const size = Math.min(4, Math.max(1, Math.floor(blockSize) || 1));
    if (size <= 1) {
        return courseSlots.map((slot)=>[
                slot
            ]);
    }
    if (!(durationMinutes > 0) || courseSlots.length < size) return [];
    const mins = courseSlots.map(parseHmToMinutes);
    const blocks = [];
    for(let i = 0; i <= courseSlots.length - size; i += 1){
        let ok = true;
        for(let k = 1; k < size; k += 1){
            if (mins[i + k] !== mins[i] + k * durationMinutes) {
                ok = false;
                break;
            }
        }
        if (ok) blocks.push(courseSlots.slice(i, i + size));
    }
    return blocks;
}
function normalizeConsecutiveSlots(value) {
    if (value == null || !Number.isFinite(value)) return 1;
    return Math.min(4, Math.max(1, Math.floor(value)));
}
function maxConsecutiveRun(courseSlots, durationMinutes) {
    if (!(durationMinutes > 0) || courseSlots.length === 0) return 0;
    const mins = courseSlots.map(parseHmToMinutes);
    let best = 1;
    let run = 1;
    for(let i = 1; i < mins.length; i += 1){
        if (mins[i] === mins[i - 1] + durationMinutes) {
            run += 1;
            best = Math.max(best, run);
        } else {
            run = 1;
        }
    }
    return best;
}
function resolveCandidateBlockSize(candidate) {
    if (candidate.consecutiveSlots != null && Number.isFinite(candidate.consecutiveSlots)) {
        return normalizeConsecutiveSlots(candidate.consecutiveSlots);
    }
    return 1;
}
function maxSessionsPerSpreadDay(params) {
    const needed = Math.max(0, params.sessionsNeeded);
    const days = Math.max(1, params.attachedDayCount);
    if (days < 2) return needed;
    const consecutive = normalizeConsecutiveSlots(params.consecutiveSlots);
    return Math.max(consecutive, Math.ceil(needed / days));
}
function orderDaysByLoad(days, loadForDay) {
    const groups = new Map();
    for (const day of days){
        const load = loadForDay(day);
        const bucket = groups.get(load);
        if (bucket) bucket.push(day);
        else groups.set(load, [
            day
        ]);
    }
    const ordered = [];
    for (const load of [
        ...groups.keys()
    ].sort((a, b)=>a - b)){
        ordered.push(...shuffledCopy(groups.get(load)));
    }
    return ordered;
}
function sessionsFromBusyIntervals(intervals, durationMinutes) {
    const byDay = new Map();
    const duration = durationMinutes > 0 ? durationMinutes : 1;
    for (const slot of intervals){
        const n = Math.max(1, Math.round((slot.endMin - slot.startMin) / duration));
        byDay.set(slot.day, (byDay.get(slot.day) ?? 0) + n);
    }
    return byDay;
}
function resolveCandidateDays(workDays, preferredDays) {
    if (!preferredDays?.length) return workDays;
    const preferred = new Set(preferredDays);
    const filtered = workDays.filter((day)=>preferred.has(day));
    return filtered.length ? filtered : workDays;
}
function shuffleInPlace(items) {
    for(let i = items.length - 1; i > 0; i -= 1){
        const j = Math.floor(Math.random() * (i + 1));
        [items[i], items[j]] = [
            items[j],
            items[i]
        ];
    }
    return items;
}
function shuffledCopy(items) {
    return shuffleInPlace([
        ...items
    ]);
}
function teacherIntervalConflicts(params) {
    return params.busy.find((slot)=>slot.day === params.day && intervalsOverlap(params.startMin, params.endMin, slot.startMin, slot.endMin));
}
function placeTeachingsGreedy(params) {
    const workDays = resolveScheduleWorkDays(params.workDays);
    const byPriority = [
        ...params.candidates
    ].sort((a, b)=>{
        if (a.titulaire !== b.titulaire) return a.titulaire ? -1 : 1;
        if (b.weeklyMinutes !== a.weeklyMinutes) {
            return b.weeklyMinutes - a.weeklyMinutes;
        }
        return a.courseName.localeCompare(b.courseName, "fr");
    });
    const ordered = [];
    let i = 0;
    while(i < byPriority.length){
        let j = i + 1;
        while(j < byPriority.length && byPriority[j].titulaire === byPriority[i].titulaire && byPriority[j].weeklyMinutes === byPriority[i].weeklyMinutes){
            j += 1;
        }
        ordered.push(...shuffledCopy(byPriority.slice(i, j)));
        i = j;
    }
    const occupiedClass = new Set(params.occupiedClassSlots);
    const occupiedTeachers = new Map();
    const teacherDayLoad = new Map();
    for (const [teacherId, intervals] of params.occupiedTeacherIntervals){
        occupiedTeachers.set(teacherId, intervals.map((item)=>({
                ...item
            })));
        teacherDayLoad.set(teacherId, sessionsFromBusyIntervals(intervals, params.durationCourseMinutes));
    }
    const placed = [];
    const failures = [];
    const duration = params.durationCourseMinutes;
    for (const candidate of ordered){
        let remaining = candidate.sessionsNeeded;
        const teacherBusy = occupiedTeachers.get(candidate.teacherId) ?? [];
        const requestedBlock = resolveCandidateBlockSize(candidate);
        let daysPool = resolveCandidateDays(workDays, candidate.preferredDays);
        const canRelaxPreferredDays = Array.isArray(candidate.preferredDays) && candidate.preferredDays.length > 0 && daysPool.length < workDays.length;
        const teacherLoad = teacherDayLoad.get(candidate.teacherId) ?? new Map();
        const teachingDayLoad = new Map();
        if (!daysPool.length) {
            failures.push({
                teachingId: candidate.teachingId,
                courseName: candidate.courseName,
                missing: remaining,
                reason: "Aucun des jours préférés n'est ouvrable pour cette vacation."
            });
            continue;
        }
        const slotsForDay = (day)=>params.courseSlotsByDay?.[day] ?? params.courseSlots;
        const maxGridBlock = Math.max(1, ...daysPool.map((day)=>maxConsecutiveRun(slotsForDay(day), duration)));
        const blockSize = Math.min(requestedBlock, maxGridBlock);
        const spreadCap = maxSessionsPerSpreadDay({
            sessionsNeeded: candidate.sessionsNeeded,
            attachedDayCount: daysPool.length,
            consecutiveSlots: blockSize
        });
        let enforceSpread = daysPool.length >= 2;
        const blocksForDay = (day, size)=>findConsecutiveSlotBlocks(slotsForDay(day), size, duration);
        const dayLoadScore = (day)=>(teachingDayLoad.get(day) ?? 0) * 1000 + (teacherLoad.get(day) ?? 0);
        const orderedDays = ()=>orderDaysByLoad(daysPool, dayLoadScore);
        const tryPlaceBlock = (day, block)=>{
            if (enforceSpread && (teachingDayLoad.get(day) ?? 0) + block.length > spreadCap) {
                return false;
            }
            const starts = block.map(parseHmToMinutes);
            const blockStart = starts[0];
            const blockEnd = starts[starts.length - 1] + duration;
            for (const hourHm of block){
                if (occupiedClass.has(slotKey(day, hourHm))) return false;
            }
            const conflict = teacherIntervalConflicts({
                day,
                startMin: blockStart,
                endMin: blockEnd,
                busy: teacherBusy
            });
            if (conflict) return false;
            for (const hourHm of block){
                occupiedClass.add(slotKey(day, hourHm));
                placed.push({
                    teachingId: candidate.teachingId,
                    day,
                    hourHm
                });
            }
            teacherBusy.push({
                day,
                startMin: blockStart,
                endMin: blockEnd,
                label: candidate.courseName
            });
            teachingDayLoad.set(day, (teachingDayLoad.get(day) ?? 0) + block.length);
            teacherLoad.set(day, (teacherLoad.get(day) ?? 0) + block.length);
            remaining -= block.length;
            return true;
        };
        const placeOnePerDay = (chunkSize)=>{
            let placedThisRound = 0;
            for (const day of orderedDays()){
                if (remaining < chunkSize) break;
                const availableBlocks = blocksForDay(day, chunkSize);
                if (!availableBlocks.length) continue;
                for (const block of shuffledCopy(availableBlocks)){
                    if (tryPlaceBlock(day, block)) {
                        placedThisRound += 1;
                        break;
                    }
                }
            }
            return placedThisRound;
        };
        while(remaining > 0){
            let placedThisRound = 0;
            const startSize = Math.min(blockSize, remaining);
            for(let size = startSize; size >= 1; size -= 1){
                placedThisRound = placeOnePerDay(size);
                if (placedThisRound > 0) break;
            }
            if (placedThisRound === 0) {
                if (enforceSpread) {
                    enforceSpread = false;
                    continue;
                }
                if (canRelaxPreferredDays && daysPool.length < workDays.length) {
                    daysPool = workDays;
                    enforceSpread = daysPool.length >= 2;
                    continue;
                }
                break;
            }
        }
        occupiedTeachers.set(candidate.teacherId, teacherBusy);
        teacherDayLoad.set(candidate.teacherId, teacherLoad);
        if (remaining > 0) {
            failures.push({
                teachingId: candidate.teachingId,
                courseName: candidate.courseName,
                missing: remaining,
                reason: "Pas assez de créneaux libres : classe saturée ou enseignant déjà pris (autre classe, autre cycle ou autre établissement) sur ces plages."
            });
        }
    }
    return {
        placed,
        failures
    };
}
function missingSessionsCount(failures) {
    return failures.reduce((sum, item)=>sum + item.missing, 0);
}
function placeTeachingsWithRetries(params, options) {
    const maxAttempts = Math.max(1, options?.maxAttempts ?? 48);
    let best = null;
    for(let attempt = 1; attempt <= maxAttempts; attempt += 1){
        const result = placeTeachingsGreedy(params);
        if (result.failures.length === 0) {
            return {
                ...result,
                attempts: attempt,
                foundComplete: true
            };
        }
        if (!best) {
            best = result;
            continue;
        }
        const bestMissing = missingSessionsCount(best.failures);
        const nextMissing = missingSessionsCount(result.failures);
        if (nextMissing < bestMissing || nextMissing === bestMissing && result.placed.length > best.placed.length) {
            best = result;
        }
    }
    return {
        ...best ?? {
            placed: [],
            failures: []
        },
        attempts: maxAttempts,
        foundComplete: false
    };
}
}),
"[project]/lib/creneau-saturday.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SATURDAY_SESSION_END",
    ()=>SATURDAY_SESSION_END,
    "SATURDAY_SESSION_START",
    ()=>SATURDAY_SESSION_START,
    "buildVacationDisplaySlots",
    ()=>buildVacationDisplaySlots,
    "generateCourseStartSlotsForDay",
    ()=>generateCourseStartSlotsForDay,
    "hmToUtcTimeDate",
    ()=>hmToUtcTimeDate,
    "isAfternoonVacation",
    ()=>isAfternoonVacation,
    "resolveVacationHoursForDay",
    ()=>resolveVacationHoursForDay,
    "saturdayUsesShiftedMorningHours",
    ()=>saturdayUsesShiftedMorningHours,
    "slotHourOnDay",
    ()=>slotHourOnDay
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/schedule-auto-generate.ts [app-route] (ecmascript)");
;
const SATURDAY_SESSION_START = "07:30";
const SATURDAY_SESSION_END = "12:30";
const NOON_MINUTES = 12 * 60;
const SATURDAY_END_LIMIT_MINUTES = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(SATURDAY_SESSION_END);
function isAfternoonVacation(startTime) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(startTime) >= NOON_MINUTES;
}
function saturdayUsesShiftedMorningHours(startTime) {
    return isAfternoonVacation(startTime);
}
function resolveVacationHoursForDay(hours, day) {
    if (day !== "Samedi") return hours;
    if (!isAfternoonVacation(hours.startTime)) {
        const start = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(hours.startTime);
        const end = Math.min((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(hours.endTime), SATURDAY_END_LIMIT_MINUTES);
        return {
            ...hours,
            endTime: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMinutesToHm"])(Math.max(start, end))
        };
    }
    const weekdayStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(hours.startTime);
    const weekdayEnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(hours.endTime);
    const satStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(SATURDAY_SESSION_START);
    const span = Math.max(0, weekdayEnd - weekdayStart);
    const satEnd = Math.min(SATURDAY_END_LIMIT_MINUTES, satStart + span);
    const offset = satStart - weekdayStart;
    const recre = hours.recreationHour ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(hours.recreationHour) + offset : null;
    return {
        ...hours,
        startTime: SATURDAY_SESSION_START,
        endTime: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMinutesToHm"])(satEnd),
        recreationHour: recre != null && recre > satStart && recre < satEnd ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMinutesToHm"])(recre) : hours.recreationHour
    };
}
function generateCourseStartSlotsForDay(hours, day) {
    const resolved = resolveVacationHoursForDay(hours, day);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateCourseStartSlots"])({
        startTime: resolved.startTime,
        endTime: resolved.endTime,
        durationCourse: resolved.durationCourse,
        recreationHour: resolved.recreationHour,
        recreationDuration: resolved.recreationDuration
    });
}
function buildVacationDisplaySlots(hours, day) {
    const resolved = resolveVacationHoursForDay(hours, day);
    const courseSlots = generateCourseStartSlotsForDay(hours, day);
    const recreationHour = resolved.recreationHour ?? "";
    const unique = new Set(courseSlots.filter(Boolean));
    if (recreationHour) unique.add(recreationHour);
    const slots = [
        ...unique
    ].sort((a, b)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(a) - (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(b));
    return {
        slots,
        recreationHour,
        endTime: resolved.endTime
    };
}
function slotHourOnDay(params) {
    if (params.day !== "Samedi" || params.saturdaySlots.length === 0) {
        return params.weekdaySlot;
    }
    const index = params.weekdaySlots.indexOf(params.weekdaySlot);
    if (index < 0) return params.weekdaySlot;
    return params.saturdaySlots[index] ?? params.weekdaySlot;
}
function hmToUtcTimeDate(hm) {
    const minutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(hm);
    if (!hm || !Number.isFinite(minutes)) return null;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return new Date(Date.UTC(2000, 1, 1, hours, mins));
}
}),
"[project]/lib/attendance-exit.ts [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ATTENDANCE_EXIT_REASON_LABELS",
    ()=>ATTENDANCE_EXIT_REASON_LABELS,
    "ATTENDANCE_EXIT_REASON_OPTIONS",
    ()=>ATTENDANCE_EXIT_REASON_OPTIONS,
    "combineDateWithCreneauTime",
    ()=>combineDateWithCreneauTime,
    "creneauEndTimeDate",
    ()=>creneauEndTimeDate,
    "creneauStartTimeDate",
    ()=>creneauStartTimeDate,
    "formatDurationMinutes",
    ()=>formatDurationMinutes,
    "formatSessionOrdinal",
    ()=>formatSessionOrdinal,
    "isAtOrAfterCreneauEnd",
    ()=>isAtOrAfterCreneauEnd,
    "minutesBetween",
    ()=>minutesBetween,
    "resolveCreneauClockHours",
    ()=>resolveCreneauClockHours
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/timezone.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$creneau$2d$saturday$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/creneau-saturday.ts [app-route] (ecmascript)");
;
;
;
const DAY_BY_WEEKDAY = {
    0: "Dimanche",
    1: "Lundi",
    2: "Mardi",
    3: "Mercredi",
    4: "Jeudi",
    5: "Vendredi",
    6: "Samedi"
};
function dateToHm(value) {
    if (!value) return "";
    return `${String(value.getUTCHours()).padStart(2, "0")}:${String(value.getUTCMinutes()).padStart(2, "0")}`;
}
function resolveCreneauClockHours(creneau, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const day = DAY_BY_WEEKDAY[(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getParisWeekday"])(now)];
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$creneau$2d$saturday$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveVacationHoursForDay"])({
        startTime: dateToHm(creneau.startTime),
        endTime: dateToHm(creneau.endTime),
        durationCourse: 45
    }, day);
}
function isAtOrAfterCreneauEnd(creneau, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const resolved = resolveCreneauClockHours(creneau, now);
    const end = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$creneau$2d$saturday$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["hmToUtcTimeDate"])(resolved.endTime);
    if (!end) return true;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toMinutes"])(now) >= (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(end);
}
function creneauStartTimeDate(creneau, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const resolved = resolveCreneauClockHours(creneau, now);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$creneau$2d$saturday$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["hmToUtcTimeDate"])(resolved.startTime) ?? creneau.startTime;
}
function creneauEndTimeDate(creneau, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const resolved = resolveCreneauClockHours(creneau, now);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$creneau$2d$saturday$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["hmToUtcTimeDate"])(resolved.endTime) ?? creneau.endTime;
}
const ATTENDANCE_EXIT_REASON_LABELS = {
    MALADIE: "Maladie",
    URGENCE: "Urgence",
    AUTORISE: "Sortie autorisée",
    AUTRE: "Autre motif"
};
const ATTENDANCE_EXIT_REASON_OPTIONS = Object.keys(ATTENDANCE_EXIT_REASON_LABELS).map((value)=>({
        value,
        label: ATTENDANCE_EXIT_REASON_LABELS[value]
    }));
function formatSessionOrdinal(index) {
    const n = index + 1;
    if (n === 1) return "1ère séance";
    return `${n}e séance`;
}
function formatDurationMinutes(minutes) {
    if (minutes == null || Number.isNaN(minutes) || minutes < 0) return "—";
    const h = Math.floor(minutes / 60);
    const m = Math.round(minutes % 60);
    if (h <= 0) return `${m} min`;
    if (m === 0) return `${h} h`;
    return `${h} h ${m.toString().padStart(2, "0")}`;
}
function minutesBetween(start, end) {
    if (!start || !end) return null;
    const diff = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["clockMinutesOf"])(end) - (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["clockMinutesOf"])(start);
    return diff >= 0 ? diff : null;
}
function combineDateWithCreneauTime(day, time) {
    const result = new Date(day);
    result.setHours(time.getUTCHours(), time.getUTCMinutes(), time.getUTCSeconds(), 0);
    return result;
}
}),
"[project]/lib/branch-closed-days.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "getBranchDayEndDate",
    ()=>getBranchDayEndDate,
    "getBranchEarliestStartMinutes",
    ()=>getBranchEarliestStartMinutes,
    "getBranchLatestEndMinutes",
    ()=>getBranchLatestEndMinutes,
    "getBranchPointageWindowMinutes",
    ()=>getBranchPointageWindowMinutes,
    "isBranchClosedOn",
    ()=>isBranchClosedOn,
    "isPersonnelNormalCheckoutAllowed",
    ()=>isPersonnelNormalCheckoutAllowed,
    "listBranchClosedDayKeys",
    ()=>listBranchClosedDayKeys,
    "minutesToLocalDate",
    ()=>minutesToLocalDate,
    "resolvePersonnelStatusFromSchedule",
    ()=>resolvePersonnelStatusFromSchedule
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/attendance-exit.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/schedule-auto-generate.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/timezone.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
function audienceWhere(audience) {
    if (audience === "students") return {
        closesForStudents: true
    };
    if (audience === "teachers") return {
        closesForTeachers: true
    };
    if (audience === "personnel") return {
        closesForPersonnel: true
    };
    return {};
}
async function isBranchClosedOn(branchId, date = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])(), audience) {
    const dayStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["startOfTodayInTimezone"])(date);
    const nextDay = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000);
    const closed = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].calendarEvent.findFirst({
        where: {
            branchId,
            isArchived: false,
            closesAttendance: true,
            ...audienceWhere(audience),
            dateStart: {
                lt: nextDay
            },
            OR: [
                {
                    dateEnd: {
                        gte: dayStart
                    }
                },
                {
                    AND: [
                        {
                            dateEnd: null
                        },
                        {
                            dateStart: {
                                gte: dayStart
                            }
                        }
                    ]
                }
            ]
        },
        select: {
            id: true
        }
    });
    return Boolean(closed);
}
async function listBranchClosedDayKeys(branchId, start, end, audience) {
    const events = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].calendarEvent.findMany({
        where: {
            branchId,
            isArchived: false,
            closesAttendance: true,
            ...audienceWhere(audience),
            dateStart: {
                lt: end
            },
            OR: [
                {
                    dateEnd: {
                        gte: start
                    }
                },
                {
                    AND: [
                        {
                            dateEnd: null
                        },
                        {
                            dateStart: {
                                gte: start
                            }
                        }
                    ]
                }
            ]
        },
        select: {
            dateStart: true,
            dateEnd: true
        }
    });
    const keys = new Set();
    for (const event of events){
        const from = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["startOfTodayInTimezone"])(event.dateStart);
        const to = event.dateEnd ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["startOfTodayInTimezone"])(event.dateEnd) : from;
        for(let time = from.getTime(); time <= to.getTime(); time += 86_400_000){
            const day = new Date(time);
            if (day >= start && day < end) {
                keys.add(day.toISOString().slice(0, 10));
            }
        }
    }
    return keys;
}
async function listActiveBranchCreneaux(branchId) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].creneau.findMany({
        where: {
            branchId,
            isArchived: false
        },
        select: {
            startTime: true,
            endTime: true
        }
    });
}
async function getBranchPointageWindowMinutes(branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const creneaux = await listActiveBranchCreneaux(branchId);
    if (creneaux.length === 0) {
        return {
            startMinutes: 8 * 60,
            endMinutes: 16 * 60
        };
    }
    const windows = creneaux.map((row)=>{
        const resolved = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveCreneauClockHours"])(row, now);
        return {
            startMinutes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(resolved.startTime),
            endMinutes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(resolved.endTime)
        };
    });
    return {
        startMinutes: Math.min(...windows.map((row)=>row.startMinutes)),
        endMinutes: Math.max(...windows.map((row)=>row.endMinutes))
    };
}
async function getBranchEarliestStartMinutes(branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const { startMinutes } = await getBranchPointageWindowMinutes(branchId, now);
    return startMinutes;
}
async function getBranchLatestEndMinutes(branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const { endMinutes } = await getBranchPointageWindowMinutes(branchId, now);
    return endMinutes;
}
function minutesToLocalDate(minutes, day = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const result = new Date(day);
    result.setHours(Math.floor(minutes / 60), minutes % 60, 0, 0);
    return result;
}
async function getBranchDayEndDate(branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const endMinutes = await getBranchLatestEndMinutes(branchId, now);
    return minutesToLocalDate(endMinutes, now);
}
async function isPersonnelNormalCheckoutAllowed(branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const endMinutes = await getBranchLatestEndMinutes(branchId, now);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toMinutes"])(now) >= endMinutes;
}
async function resolvePersonnelStatusFromSchedule(branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const startMinutes = await getBranchEarliestStartMinutes(branchId, now);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveCheckInStatus"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["minutesToUtcWallClock"])(startMinutes), now);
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
"[project]/lib/cycle.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-capabilities.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/academic-structure.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/education-system.ts [app-route] (ecmascript)");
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
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeBranchType"])(value);
}
function cycleToManagedType(cycle) {
    const normalized = normalizeCycle(cycle);
    if (normalized === "MATERNELLE") return "PRIMAIRE";
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeBranchType"])(normalized);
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
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isExtendedBranch"])(input.typebranch)) return [];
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
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getBranchCapabilities"])(cycle);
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
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isExtendedBranch"])(input.typebranch)) {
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
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isSchoolBranchType"])(input.typebranch)) {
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
"[project]/lib/attendance-teacher-session.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "ensureAttendanceSessionForSchedule",
    ()=>ensureAttendanceSessionForSchedule,
    "findTeacherCheckInSession",
    ()=>findTeacherCheckInSession,
    "findTeacherDayArrivalSession",
    ()=>findTeacherDayArrivalSession,
    "getBranchCourseDurationMinutes",
    ()=>getBranchCourseDurationMinutes,
    "getExpectedTeacherSessionLabel",
    ()=>getExpectedTeacherSessionLabel,
    "getOrCreateTeacherAttendanceSession",
    ()=>getOrCreateTeacherAttendanceSession,
    "getTeacherDayCreneauEnd",
    ()=>getTeacherDayCreneauEnd,
    "getTeacherDayPeriodEnd",
    ()=>getTeacherDayPeriodEnd,
    "getTeacherDayPointageLabel",
    ()=>getTeacherDayPointageLabel,
    "getTeacherDayPunchContext",
    ()=>getTeacherDayPunchContext,
    "getTeacherPointageStart",
    ()=>getTeacherPointageStart,
    "groupConsecutiveScheduleBlocks",
    ()=>groupConsecutiveScheduleBlocks,
    "isTeacherArrivalPending",
    ()=>isTeacherArrivalPending,
    "isTeacherDayArrivalOpen",
    ()=>isTeacherDayArrivalOpen,
    "isTeacherNormalCheckoutAllowed",
    ()=>isTeacherNormalCheckoutAllowed,
    "listTeacherDaySchedules",
    ()=>listTeacherDaySchedules,
    "listTeacherScheduleCandidates",
    ()=>listTeacherScheduleCandidates,
    "teacherIdsWithScheduledCourseToday",
    ()=>teacherIdsWithScheduledCourseToday,
    "teacherUsesDayLevelPunch",
    ()=>teacherUsesDayLevelPunch
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/client.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/enums.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$schedule$2d$label$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/attendance-schedule-label.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-closed-days.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/attendance-exit.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cycle.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/timezone.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
const DAY_BY_WEEKDAY = {
    0: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Day"].Dimanche,
    1: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Day"].Lundi,
    2: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Day"].Mardi,
    3: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Day"].Mercredi,
    4: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Day"].Jeudi,
    5: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Day"].Vendredi,
    6: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Day"].Samedi
};
async function getBranchCourseDurationMinutes(branchId) {
    const creneau = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].creneau.findFirst({
        where: {
            branchId,
            isArchived: false
        },
        orderBy: {
            createdAt: "desc"
        },
        select: {
            durationCourse: true
        }
    });
    return creneau?.durationCourse ?? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TEACHER_COURSE_DURATION_MINUTES"];
}
function getTodayDay(date = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    return DAY_BY_WEEKDAY[(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getParisWeekday"])(date)];
}
function teachingBranchWhere(branchId) {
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
        ],
        schoolYear: {
            branchId,
            isCurrentYear: true
        }
    };
}
function groupConsecutiveScheduleBlocks(slots, courseDurationMinutes) {
    const duration = Math.max(1, courseDurationMinutes);
    const byTeaching = new Map();
    for (const slot of slots){
        const list = byTeaching.get(slot.teachingId) ?? [];
        list.push(slot);
        byTeaching.set(slot.teachingId, list);
    }
    const blocks = [];
    for (const [teachingId, teachingSlots] of byTeaching){
        const sorted = [
            ...teachingSlots
        ].sort((left, right)=>left.startMinutes - right.startMinutes);
        let current = [];
        const flush = ()=>{
            if (!current.length) return;
            const first = current[0];
            const last = current[current.length - 1];
            const durationMinutes = current.length * duration;
            blocks.push({
                teachingId,
                scheduleIds: current.map((slot)=>slot.scheduleId),
                startMinutes: first.startMinutes,
                endMinutes: last.startMinutes + duration,
                durationMinutes,
                firstScheduleId: first.scheduleId
            });
            current = [];
        };
        for (const slot of sorted){
            if (!current.length) {
                current = [
                    slot
                ];
                continue;
            }
            const prev = current[current.length - 1];
            if (slot.startMinutes === prev.startMinutes + duration) {
                current.push(slot);
            } else {
                flush();
                current = [
                    slot
                ];
            }
        }
        flush();
    }
    return blocks.sort((left, right)=>left.startMinutes - right.startMinutes);
}
function rankTeacherScheduleCandidates(candidates, currentMinutes) {
    return [
        ...candidates
    ].sort((left, right)=>{
        const leftDistance = Math.abs(left.startMinutes - currentMinutes);
        const rightDistance = Math.abs(right.startMinutes - currentMinutes);
        const leftUpcoming = left.startMinutes >= currentMinutes;
        const rightUpcoming = right.startMinutes >= currentMinutes;
        if (leftUpcoming !== rightUpcoming) {
            return leftUpcoming ? -1 : 1;
        }
        if (leftDistance !== rightDistance) {
            return leftDistance - rightDistance;
        }
        const leftEndsAt = left.startMinutes + (left.durationMinutes ?? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TEACHER_COURSE_DURATION_MINUTES"]);
        const rightEndsAt = right.startMinutes + (right.durationMinutes ?? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TEACHER_COURSE_DURATION_MINUTES"]);
        if (leftEndsAt !== rightEndsAt) {
            return leftEndsAt - rightEndsAt;
        }
        return left.startMinutes - right.startMinutes;
    });
}
async function resolveTeachingDayBlockForSchedule(teachingId, scheduleId, courseDurationMinutes, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const daySchedules = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].schedule.findMany({
        where: {
            teachingId,
            day: getTodayDay(now),
            isArchived: false
        },
        select: {
            id: true,
            hour: true
        }
    });
    const slots = [];
    for (const row of daySchedules){
        if (!row.hour) continue;
        slots.push({
            teachingId,
            scheduleId: row.id,
            startMinutes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(row.hour)
        });
    }
    const blocks = groupConsecutiveScheduleBlocks(slots, courseDurationMinutes);
    return blocks.find((block)=>block.scheduleIds.includes(scheduleId)) ?? null;
}
async function listTeacherDaySchedules(teacherId, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    if (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isBranchClosedOn"])(branchId, now, "teachers")) return [];
    const today = getTodayDay(now);
    const teacher = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teacher.findFirst({
        where: {
            id: teacherId,
            branchMember: {
                branchId
            }
        },
        include: {
            teaching: {
                where: teachingBranchWhere(branchId),
                include: {
                    Schedule: {
                        where: {
                            day: today,
                            isArchived: false
                        }
                    }
                }
            }
        }
    });
    if (!teacher) return [];
    const candidates = [];
    for (const teaching of teacher.teaching){
        for (const schedule of teaching.Schedule){
            if (!schedule.hour) continue;
            candidates.push({
                teachingId: teaching.id,
                scheduleId: schedule.id,
                startMinutes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(schedule.hour)
            });
        }
    }
    return candidates.sort((left, right)=>left.startMinutes - right.startMinutes);
}
async function teacherIdsWithScheduledCourseToday(teacherIds, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    if (teacherIds.length === 0) return new Set();
    if (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isBranchClosedOn"])(branchId, now, "teachers")) return new Set();
    const today = getTodayDay(now);
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teaching.findMany({
        where: {
            teacherId: {
                in: teacherIds
            },
            ...teachingBranchWhere(branchId),
            Schedule: {
                some: {
                    day: today,
                    isArchived: false
                }
            }
        },
        select: {
            teacherId: true
        }
    });
    return new Set(rows.map((row)=>row.teacherId));
}
async function listTeacherScheduleCandidates(teacherId, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const currentMinutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toMinutes"])(now);
    const courseDurationMinutes = await getBranchCourseDurationMinutes(branchId);
    const daySchedules = await listTeacherDaySchedules(teacherId, branchId, now);
    const blocks = groupConsecutiveScheduleBlocks(daySchedules, courseDurationMinutes);
    const candidates = blocks.filter((block)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isTeacherCheckInWindow"])(currentMinutes, block.startMinutes, block.durationMinutes)).map((block)=>({
            teachingId: block.teachingId,
            scheduleId: block.firstScheduleId,
            startMinutes: block.startMinutes,
            durationMinutes: block.durationMinutes
        }));
    return rankTeacherScheduleCandidates(candidates, currentMinutes);
}
async function getOrCreateTeacherAttendanceSession(teachingId, scheduleId, branchId, courseDurationMinutes = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TEACHER_COURSE_DURATION_MINUTES"]) {
    return ensureAttendanceSessionForSchedule(teachingId, scheduleId, branchId, courseDurationMinutes, {
        requireCheckInWindow: true
    });
}
async function ensureAttendanceSessionForSchedule(teachingId, scheduleId, branchId, courseDurationMinutes = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TEACHER_COURSE_DURATION_MINUTES"], options) {
    const now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])();
    const schedule = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].schedule.findFirst({
        where: {
            id: scheduleId,
            teachingId,
            isArchived: false,
            teaching: teachingBranchWhere(branchId)
        },
        include: {
            teaching: true
        }
    });
    if (!schedule?.teachingId || !schedule.hour || !schedule.teaching) {
        return null;
    }
    if (schedule.teaching.branchId && schedule.teaching.branchId !== branchId) {
        return null;
    }
    const block = await resolveTeachingDayBlockForSchedule(teachingId, scheduleId, courseDurationMinutes, now) ?? {
        teachingId,
        scheduleIds: [
            scheduleId
        ],
        startMinutes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(schedule.hour),
        endMinutes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(schedule.hour) + courseDurationMinutes,
        durationMinutes: courseDurationMinutes,
        firstScheduleId: scheduleId
    };
    const firstSchedule = block.firstScheduleId === scheduleId ? schedule : await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].schedule.findFirst({
        where: {
            id: block.firstScheduleId,
            teachingId,
            isArchived: false
        }
    });
    if (!firstSchedule?.hour) return null;
    const today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["startOfTodayParis"])(now);
    const sessionStart = firstSchedule.hour;
    const sessionEnd = new Date(new Date(sessionStart).getTime() + block.durationMinutes * 60 * 1000);
    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findFirst({
        where: {
            teachingId,
            date: today,
            startTime: sessionStart
        }
    });
    if (existing) {
        const patch = {};
        if (existing.branchId !== branchId) patch.branchId = branchId;
        if (existing.endTime.getTime() < sessionEnd.getTime()) {
            patch.endTime = sessionEnd;
        }
        if (Object.keys(patch).length) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.update({
                where: {
                    id: existing.id
                },
                data: patch
            });
        }
        return existing;
    }
    if (options?.requireCheckInWindow !== false) {
        const currentMinutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toMinutes"])(now);
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isTeacherCheckInWindow"])(currentMinutes, block.startMinutes, block.durationMinutes)) {
            return null;
        }
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.create({
        data: {
            teachingId,
            branchId,
            date: today,
            startTime: sessionStart,
            endTime: sessionEnd,
            schoolYearId: schedule.teaching.schoolYearId
        }
    });
}
async function getExpectedTeacherSessionLabel(teacherId, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const context = await getTeacherDayPunchContext(teacherId, branchId, now);
    if (context.usesDayLevel) {
        return getTeacherDayPointageLabelFromContext(context, "arrival", now);
    }
    const candidates = await listTeacherScheduleCandidates(teacherId, branchId, now);
    if (!candidates.length) return null;
    const schedule = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].schedule.findFirst({
        where: {
            id: candidates[0].scheduleId
        },
        include: {
            teaching: {
                include: {
                    cours: {
                        select: {
                            nameCours: true
                        }
                    },
                    classe: {
                        select: {
                            codeClasse: true,
                            nameClasse: true
                        }
                    }
                }
            }
        }
    });
    if (!schedule?.hour || !schedule.teaching) return null;
    const courseDurationMinutes = await getBranchCourseDurationMinutes(branchId);
    const block = await resolveTeachingDayBlockForSchedule(candidates[0].teachingId, candidates[0].scheduleId, courseDurationMinutes, now);
    const endHour = block && block.durationMinutes > courseDurationMinutes ? new Date(new Date(schedule.hour).getTime() + block.durationMinutes * 60 * 1000) : null;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$schedule$2d$label$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatExpectedSessionLabel"])(schedule.hour, schedule.teaching, endHour);
}
async function findTeacherCheckInSession(teacherId, branchId, include) {
    const courseDurationMinutes = await getBranchCourseDurationMinutes(branchId);
    const candidates = await listTeacherScheduleCandidates(teacherId, branchId);
    for (const candidate of candidates){
        const session = await getOrCreateTeacherAttendanceSession(candidate.teachingId, candidate.scheduleId, branchId, courseDurationMinutes);
        if (!session) continue;
        return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findFirst({
            where: {
                id: session.id
            },
            include
        });
    }
    return null;
}
async function loadTeacherDayTeachings(teacherId, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teacher.findFirst({
        where: {
            id: teacherId,
            branchMember: {
                branchId
            }
        },
        select: {
            teaching: {
                where: teachingBranchWhere(branchId),
                select: {
                    id: true,
                    schoolYearId: true,
                    classe: {
                        select: {
                            cycle: true,
                            creneau: {
                                select: {
                                    nameCreneau: true,
                                    startTime: true,
                                    endTime: true
                                }
                            },
                            branch: {
                                select: {
                                    typebranch: true
                                }
                            }
                        }
                    },
                    Schedule: {
                        where: {
                            day: getTodayDay(now),
                            isArchived: false
                        },
                        select: {
                            id: true,
                            hour: true
                        }
                    }
                }
            }
        }
    });
}
async function getTeacherDayPunchContext(teacherId, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const empty = {
        usesDayLevel: false,
        creneau: null,
        firstSchedule: null,
        firstTeachingId: null
    };
    if (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isBranchClosedOn"])(branchId, now, "teachers")) return empty;
    const teacher = await loadTeacherDayTeachings(teacherId, branchId, now);
    if (!teacher) return empty;
    const primaryTeachings = [];
    const secondaryToday = [];
    for (const teaching of teacher.teaching){
        const cycle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveCycle"])(teaching.classe, teaching.classe?.branch);
        const todaySchedules = teaching.Schedule.filter((row)=>row.hour);
        if (cycle === "SECONDAIRE" && todaySchedules.length > 0) {
            secondaryToday.push(teaching);
        }
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPrimaryLikeCycle"])(cycle)) {
            primaryTeachings.push(teaching);
        }
    }
    if (secondaryToday.length > 0 || primaryTeachings.length === 0) {
        return empty;
    }
    const schedules = primaryTeachings.flatMap((teaching)=>teaching.Schedule.filter((row)=>Boolean(row.hour)).map((row)=>({
                teachingId: teaching.id,
                scheduleId: row.id,
                startMinutes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(row.hour),
                creneau: teaching.classe?.creneau ?? null
            }))).sort((left, right)=>left.startMinutes - right.startMinutes);
    const firstSchedule = schedules[0] ? {
        teachingId: schedules[0].teachingId,
        scheduleId: schedules[0].scheduleId,
        startMinutes: schedules[0].startMinutes
    } : null;
    const creneau = schedules[0]?.creneau ?? primaryTeachings.find((row)=>row.classe?.creneau)?.classe?.creneau ?? null;
    return {
        usesDayLevel: true,
        creneau: creneau?.startTime && creneau.endTime ? creneau : null,
        firstSchedule,
        firstTeachingId: firstSchedule?.teachingId ?? primaryTeachings[0]?.id ?? null
    };
}
async function teacherUsesDayLevelPunch(teacherId, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const context = await getTeacherDayPunchContext(teacherId, branchId, now);
    return context.usesDayLevel;
}
function getTeacherDayPointageLabelFromContext(context, phase, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    if (context.creneau) {
        const resolved = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveCreneauClockHours"])(context.creneau, now);
        return phase === "arrival" ? `Arrivée · ${resolved.startTime}` : `Sortie · ${resolved.endTime}`;
    }
    return phase === "arrival" ? "Arrivée" : "Sortie";
}
async function getTeacherDayPointageLabel(teacherId, branchId, phase, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const context = await getTeacherDayPunchContext(teacherId, branchId, now);
    if (!context.usesDayLevel) return null;
    return getTeacherDayPointageLabelFromContext(context, phase, now);
}
async function getTeacherPointageStart(teacherId, branchId, fallback, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const context = await getTeacherDayPunchContext(teacherId, branchId, now);
    if (context.usesDayLevel && context.creneau) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["creneauStartTimeDate"])(context.creneau, now);
    }
    return fallback;
}
async function getTeacherDayPeriodEnd(teacherId, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const context = await getTeacherDayPunchContext(teacherId, branchId, now);
    if (context.usesDayLevel) {
        if (context.creneau) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["combineDateWithCreneauTime"])(now, (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["creneauEndTimeDate"])(context.creneau, now));
        }
        if (!context.firstSchedule) return null;
        const duration = await getBranchCourseDurationMinutes(branchId);
        const endMinutes = context.firstSchedule.startMinutes + duration;
        const end = new Date(now);
        end.setHours(Math.floor(endMinutes / 60), endMinutes % 60, 0, 0);
        return end;
    }
    const schedules = await listTeacherDaySchedules(teacherId, branchId, now);
    const last = schedules[schedules.length - 1];
    if (!last) return null;
    const duration = await getBranchCourseDurationMinutes(branchId);
    const endMinutes = last.startMinutes + duration;
    const end = new Date(now);
    end.setHours(Math.floor(endMinutes / 60), endMinutes % 60, 0, 0);
    return end;
}
async function isTeacherNormalCheckoutAllowed(teacherId, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const context = await getTeacherDayPunchContext(teacherId, branchId, now);
    if (context.usesDayLevel) {
        if (context.creneau) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isAtOrAfterCreneauEnd"])(context.creneau, now);
        if (!context.firstSchedule) return true;
        const duration = await getBranchCourseDurationMinutes(branchId);
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toMinutes"])(now) >= context.firstSchedule.startMinutes + duration;
    }
    const schedules = await listTeacherDaySchedules(teacherId, branchId, now);
    const last = schedules[schedules.length - 1];
    if (!last) return true;
    const duration = await getBranchCourseDurationMinutes(branchId);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toMinutes"])(now) >= last.startMinutes + duration;
}
async function isTeacherDayArrivalOpen(teacherId, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const context = await getTeacherDayPunchContext(teacherId, branchId, now);
    if (!context.usesDayLevel) return false;
    if (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isBranchClosedOn"])(branchId, now, "teachers")) return false;
    const currentMinutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toMinutes"])(now);
    if (context.creneau) {
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isAtOrAfterCreneauEnd"])(context.creneau, now)) return false;
        const startMinutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["creneauStartTimeDate"])(context.creneau, now));
        return currentMinutes >= startMinutes - __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TEACHER_CHECK_IN_MINUTES_BEFORE"];
    }
    if (!context.firstSchedule) return false;
    const duration = await getBranchCourseDurationMinutes(branchId);
    const startMinutes = context.firstSchedule.startMinutes;
    if (currentMinutes >= startMinutes + duration) return false;
    return currentMinutes >= startMinutes - __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TEACHER_CHECK_IN_MINUTES_BEFORE"];
}
async function isTeacherArrivalPending(teacherId, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    if (await isTeacherNormalCheckoutAllowed(teacherId, branchId, now)) {
        return false;
    }
    const context = await getTeacherDayPunchContext(teacherId, branchId, now);
    if (context.usesDayLevel) {
        if (await isTeacherDayArrivalOpen(teacherId, branchId, now)) return false;
        if (context.creneau) {
            const startMinutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["creneauStartTimeDate"])(context.creneau, now));
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toMinutes"])(now) < startMinutes - __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TEACHER_CHECK_IN_MINUTES_BEFORE"];
        }
        if (context.firstSchedule) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toMinutes"])(now) < context.firstSchedule.startMinutes - __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TEACHER_CHECK_IN_MINUTES_BEFORE"];
        }
        return false;
    }
    const courseDurationMinutes = await getBranchCourseDurationMinutes(branchId);
    const daySchedules = await listTeacherDaySchedules(teacherId, branchId, now);
    const blocks = groupConsecutiveScheduleBlocks(daySchedules, courseDurationMinutes);
    if (!blocks.length) return false;
    const currentMinutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toMinutes"])(now);
    const openNow = blocks.some((block)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isTeacherCheckInWindow"])(currentMinutes, block.startMinutes, block.durationMinutes));
    if (openNow) return false;
    return blocks.some((block)=>currentMinutes < block.startMinutes - __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TEACHER_CHECK_IN_MINUTES_BEFORE"]);
}
async function getTeacherDayCreneauEnd(teacherId, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const context = await getTeacherDayPunchContext(teacherId, branchId, now);
    if (!context.creneau) return null;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["creneauEndTimeDate"])(context.creneau, now);
}
async function ensureTeacherDaySessionFromCreneau(teachingId, schoolYearId, branchId, creneau) {
    const sessionStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["creneauStartTimeDate"])(creneau);
    const sessionEnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["creneauEndTimeDate"])(creneau);
    const today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["startOfTodayParis"])();
    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findFirst({
        where: {
            teachingId,
            date: today,
            startTime: sessionStart
        }
    });
    if (existing) {
        if (existing.branchId !== branchId) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.update({
                where: {
                    id: existing.id
                },
                data: {
                    branchId
                }
            });
        }
        return existing;
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.create({
        data: {
            teachingId,
            branchId,
            date: today,
            startTime: sessionStart,
            endTime: sessionEnd,
            schoolYearId
        }
    });
}
async function findTeacherDayArrivalSession(teacherId, branchId, include) {
    const context = await getTeacherDayPunchContext(teacherId, branchId);
    if (!context.usesDayLevel) return null;
    const courseDurationMinutes = await getBranchCourseDurationMinutes(branchId);
    if (context.firstSchedule) {
        const session = await ensureAttendanceSessionForSchedule(context.firstSchedule.teachingId, context.firstSchedule.scheduleId, branchId, courseDurationMinutes, {
            requireCheckInWindow: false
        });
        if (session) {
            if (context.creneau) {
                const expectedEnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["creneauEndTimeDate"])(context.creneau);
                if (session.endTime.getTime() !== expectedEnd.getTime()) {
                    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.update({
                        where: {
                            id: session.id
                        },
                        data: {
                            endTime: expectedEnd
                        }
                    });
                }
            }
            return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findFirst({
                where: {
                    id: session.id
                },
                include
            });
        }
    }
    if (context.firstTeachingId && context.creneau) {
        const teaching = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teaching.findFirst({
            where: {
                id: context.firstTeachingId
            },
            select: {
                schoolYearId: true
            }
        });
        if (!teaching?.schoolYearId) return null;
        const fallback = await ensureTeacherDaySessionFromCreneau(context.firstTeachingId, teaching.schoolYearId, branchId, context.creneau);
        return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findFirst({
            where: {
                id: fallback.id
            },
            include
        });
    }
    return null;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/reports/types.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEFAULT_EXCHANGE_RATE_USD_CDF",
    ()=>DEFAULT_EXCHANGE_RATE_USD_CDF
]);
const DEFAULT_EXCHANGE_RATE_USD_CDF = 2800;
}),
"[project]/lib/exchange-rate.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CURRENCY_LABELS",
    ()=>CURRENCY_LABELS,
    "DEFAULT_EXCHANGE_PAIRS",
    ()=>DEFAULT_EXCHANGE_PAIRS,
    "DEFAULT_EXCHANGE_RATE_USD_AOA",
    ()=>DEFAULT_EXCHANGE_RATE_USD_AOA,
    "convertAmount",
    ()=>convertAmount,
    "formatCurrencyAmount",
    ()=>formatCurrencyAmount,
    "getBaseCurrency",
    ()=>getBaseCurrency,
    "getQuoteCurrency",
    ()=>getQuoteCurrency,
    "getRateUsed",
    ()=>getRateUsed,
    "getSelectedRate",
    ()=>getSelectedRate,
    "listSelectableCurrencies",
    ()=>listSelectableCurrencies,
    "roundCurrency",
    ()=>roundCurrency
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/enums.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/reports/types.ts [app-route] (ecmascript)");
;
;
const CURRENCY_LABELS = {
    USD: "Dollar (USD)",
    CDF: "Franc congolais (CDF)",
    AOA: "Kwanza (AOA)"
};
const DEFAULT_EXCHANGE_RATE_USD_AOA = 918;
const DEFAULT_EXCHANGE_PAIRS = [
    {
        fromCurrency: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CurrencyCode"].USD,
        toCurrency: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CurrencyCode"].CDF,
        rate: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_EXCHANGE_RATE_USD_CDF"],
        isSelected: true
    },
    {
        fromCurrency: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CurrencyCode"].CDF,
        toCurrency: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CurrencyCode"].USD,
        rate: 1 / __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_EXCHANGE_RATE_USD_CDF"]
    },
    {
        fromCurrency: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CurrencyCode"].USD,
        toCurrency: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CurrencyCode"].AOA,
        rate: DEFAULT_EXCHANGE_RATE_USD_AOA
    },
    {
        fromCurrency: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CurrencyCode"].AOA,
        toCurrency: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CurrencyCode"].USD,
        rate: 1 / DEFAULT_EXCHANGE_RATE_USD_AOA
    }
];
function roundCurrency(amount, currency) {
    if (currency === __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CurrencyCode"].USD) {
        return Math.round(amount * 100) / 100;
    }
    return Math.round(amount);
}
function getBaseCurrency(rates, fallback = __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CurrencyCode"].USD) {
    const selected = rates.find((rate)=>rate.isSelected && rate.isActive);
    if (selected) return selected.fromCurrency;
    const anySelected = rates.find((rate)=>rate.isSelected);
    if (anySelected) return anySelected.fromCurrency;
    const anyActive = rates.find((rate)=>rate.isActive);
    if (anyActive) return anyActive.fromCurrency;
    return fallback;
}
function getQuoteCurrency(rates) {
    const selected = rates.find((rate)=>rate.isSelected && rate.isActive);
    return selected?.toCurrency ?? null;
}
function getSelectedRate(rates) {
    return rates.find((rate)=>rate.isSelected && rate.isActive) ?? null;
}
function convertAmount(amount, from, to, rates, baseCurrency = getBaseCurrency(rates)) {
    if (from === to) return roundCurrency(amount, to);
    const direct = rates.find((rate)=>rate.isActive && rate.fromCurrency === from && rate.toCurrency === to);
    if (direct) {
        return roundCurrency(amount * direct.rate, to);
    }
    // Inverse de la paire directe
    const inverse = rates.find((rate)=>rate.isActive && rate.fromCurrency === to && rate.toCurrency === from);
    if (inverse && inverse.rate !== 0) {
        return roundCurrency(amount / inverse.rate, to);
    }
    // Pivot via la devise de base
    if (from !== baseCurrency && to !== baseCurrency) {
        const toBase = convertAmount(amount, from, baseCurrency, rates, baseCurrency);
        return convertAmount(toBase, baseCurrency, to, rates, baseCurrency);
    }
    throw new Error(`Taux de change inactif ou introuvable pour ${from} → ${to}.`);
}
function getRateUsed(from, to, rates) {
    if (from === to) return 1;
    const direct = rates.find((rate)=>rate.isActive && rate.fromCurrency === from && rate.toCurrency === to);
    if (direct) return direct.rate;
    const inverse = rates.find((rate)=>rate.isActive && rate.fromCurrency === to && rate.toCurrency === from);
    if (inverse && inverse.rate !== 0) return 1 / inverse.rate;
    return null;
}
function listSelectableCurrencies(rates, baseCurrency = getBaseCurrency(rates)) {
    const rest = new Set();
    for (const rate of rates){
        if (!rate.isActive) continue;
        if (rate.fromCurrency === baseCurrency || rate.toCurrency === baseCurrency) {
            if (rate.fromCurrency !== baseCurrency) rest.add(rate.fromCurrency);
            if (rate.toCurrency !== baseCurrency) rest.add(rate.toCurrency);
        }
    }
    return [
        baseCurrency,
        ...Array.from(rest)
    ];
}
function formatCurrencyAmount(amount, currency) {
    const rounded = roundCurrency(amount, currency);
    return `${rounded.toLocaleString("fr-FR", {
        minimumFractionDigits: currency === __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CurrencyCode"].USD ? 2 : 0,
        maximumFractionDigits: currency === __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CurrencyCode"].USD ? 2 : 0
    })} ${currency}`;
}
}),
"[project]/lib/email/send-payroll-notification-email.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "sendPayrollDeductionEmail",
    ()=>sendPayrollDeductionEmail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging-locale.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/user-locale.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/email-layout.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/mailer.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/exchange-rate.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$notify$2d$message$2d$card$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notify/notify-message-card.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/zindua.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
const APP_NAME = process.env.APP_NAME?.trim() || "Klambocore";
function payrollStatusKey(status) {
    if (status === "ABSENT") return "payroll.statusAbsent";
    if (status === "EARLY_EXIT") return "payroll.statusEarlyExit";
    return "payroll.statusLate";
}
function payrollRuleKey(status, cycle) {
    if (status === "ABSENT") {
        return cycle === "SECONDAIRE" ? "payroll.ruleAbsentSecondary" : "payroll.ruleAbsentPrimary";
    }
    if (status === "EARLY_EXIT") return "payroll.ruleEarlyExit";
    return "payroll.ruleLate";
}
async function sendPayrollDeductionEmail(input) {
    const email = input.to?.trim() ?? "";
    const phone = input.phone?.trim() ?? "";
    if (!email && !phone) return;
    const locale = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveSenderMessagingLocale"])({
        locale: input.locale,
        branchId: input.branchId
    });
    const t = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getMessagingTranslator"])(locale);
    const statusLabel = t(payrollStatusKey(input.status));
    const rule = t(payrollRuleKey(input.status, input.cycle ?? "SECONDAIRE"), {
        grace: input.graceMinutes ?? 5
    });
    const amount = `${input.deduction.toLocaleString((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["intlLocaleFromUserLocale"])(locale))} ${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CURRENCY_LABELS"][input.currency]}`;
    const date = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingDate"])(input.occurredOn, locale);
    const hello = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingHello"])(t, input.recipientName);
    const intro = `${hello} ${t("payroll.intro")}`.trim();
    const subject = t("payroll.subject", {
        status: statusLabel
    });
    const rows = [
        {
            label: t("common.school"),
            value: input.branchName
        },
        {
            label: t("common.session"),
            value: input.contextLabel
        },
        {
            label: t("common.date"),
            value: date
        },
        {
            label: t("common.status"),
            value: statusLabel
        },
        {
            label: t("payroll.estimatedDeduction"),
            value: amount
        },
        {
            label: t("common.rule"),
            value: rule
        }
    ];
    const text = [
        intro,
        "",
        t("payroll.impactLine", {
            status: statusLabel
        }),
        ...rows.map((row)=>`${row.label} : ${row.value}`),
        "",
        t("payroll.footer")
    ].join("\n");
    const html = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["emailLayoutHtml"])({
        appName: APP_NAME,
        title: t("payroll.title"),
        intro: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(intro),
        bodyHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["emailInfoCard"])(rows.map((row)=>({
                label: row.label,
                valueHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(row.value)
            }))),
        footerNote: t("payroll.footer")
    });
    if (email) {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendMail"])({
            to: email,
            subject,
            text,
            html,
            organizationId: input.organizationId,
            notificationEvent: "payroll",
            locale,
            whatsappTo: null
        });
    }
    if (phone) {
        const { parts, richBody } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$notify$2d$message$2d$card$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prepareNotifyDelivery"])({
            tone: "amber",
            brand: input.branchName || APP_NAME,
            title: t("payroll.title"),
            intro,
            rows: rows.map((row)=>({
                    label: row.label,
                    value: row.value,
                    ...row.label === t("payroll.estimatedDeduction") ? {
                        kind: "highlight"
                    } : {}
                })),
            note: t("payroll.footer"),
            omitBrandRow: true
        });
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendTransactionalWhatsApp"])({
            to: phone,
            organizationId: input.organizationId,
            branchId: input.branchId,
            locale,
            queueKind: "finance",
            parts,
            richBody
        });
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/payroll/primary-volume.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PAYROLL_WEEKEND_DAYS",
    ()=>PAYROLL_WEEKEND_DAYS,
    "billableLateMinutes",
    ()=>billableLateMinutes,
    "contractualSessionMinutes",
    ()=>contractualSessionMinutes,
    "emptyWeeklyVolume",
    ()=>emptyWeeklyVolume,
    "isPayrollWeekendDate",
    ()=>isPayrollWeekendDate,
    "isPayrollWeekendDay",
    ()=>isPayrollWeekendDay,
    "monthlyMinutesFromWeeklyVolume",
    ()=>monthlyMinutesFromWeeklyVolume,
    "monthlySessionGross",
    ()=>monthlySessionGross,
    "monthlySessionsFromWeeklyVolume",
    ()=>monthlySessionsFromWeeklyVolume,
    "payrollSessionAmount",
    ()=>payrollSessionAmount,
    "personnelUnitRates",
    ()=>personnelUnitRates,
    "primaryUnitRates",
    ()=>primaryUnitRates,
    "rawLateMinutes",
    ()=>rawLateMinutes,
    "secondaryMatriculeRates",
    ()=>secondaryMatriculeRates,
    "secondaryNonMatriculeRates",
    ()=>secondaryNonMatriculeRates,
    "sessionGrossFromRate",
    ()=>sessionGrossFromRate,
    "weekdayCountInMonth",
    ()=>weekdayCountInMonth,
    "weekdayDatesInMonth",
    ()=>weekdayDatesInMonth,
    "weekdayOccurrencesInMonth",
    ()=>weekdayOccurrencesInMonth,
    "weeklyVolumeFromScheduleSlots",
    ()=>weeklyVolumeFromScheduleSlots
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/exchange-rate.ts [app-route] (ecmascript)");
;
const PAYROLL_WEEKEND_DAYS = new Set([
    "Samedi",
    "Dimanche"
]);
const UTC_TO_DAY = {
    1: "Lundi",
    2: "Mardi",
    3: "Mercredi",
    4: "Jeudi",
    5: "Vendredi"
};
function isPayrollWeekendDate(date) {
    const day = date.getUTCDay();
    return day === 0 || day === 6;
}
function isPayrollWeekendDay(day) {
    return PAYROLL_WEEKEND_DAYS.has(day);
}
function rawLateMinutes(checkIn, start) {
    if (!checkIn) return 0;
    return Math.max(0, (checkIn.getTime() - start.getTime()) / 60000);
}
function billableLateMinutes(rawLate, graceMinutes) {
    if (rawLate <= 0) return 0;
    return Math.max(0, rawLate - Math.max(0, graceMinutes));
}
function emptyWeeklyVolume() {
    return {
        minutes: 0,
        sessions: 0,
        minutesByDay: {},
        sessionsByDay: {}
    };
}
function weeklyVolumeFromScheduleSlots(slots) {
    const minutesByDay = {};
    const sessionsByDay = {};
    let minutes = 0;
    let sessions = 0;
    for (const slot of slots){
        if (isPayrollWeekendDay(slot.day)) continue;
        const duration = Math.max(0, slot.durationMinutes);
        if (duration <= 0) continue;
        minutesByDay[slot.day] = (minutesByDay[slot.day] ?? 0) + duration;
        sessionsByDay[slot.day] = (sessionsByDay[slot.day] ?? 0) + 1;
        minutes += duration;
        sessions += 1;
    }
    return {
        minutes,
        sessions,
        minutesByDay,
        sessionsByDay
    };
}
function weekdayDatesInMonth(year, month) {
    const dates = [];
    const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
    for(let day = 1; day <= days; day += 1){
        const date = new Date(Date.UTC(year, month - 1, day));
        if (isPayrollWeekendDate(date)) continue;
        dates.push(date);
    }
    return dates;
}
function weekdayCountInMonth(year, month) {
    return weekdayDatesInMonth(year, month).length;
}
function weekdayOccurrencesInMonth(year, month) {
    const counts = {
        Lundi: 0,
        Mardi: 0,
        Mercredi: 0,
        Jeudi: 0,
        Vendredi: 0
    };
    const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
    for(let day = 1; day <= days; day += 1){
        const utcDay = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
        const name = UTC_TO_DAY[utcDay];
        if (!name) continue;
        counts[name] = (counts[name] ?? 0) + 1;
    }
    return counts;
}
function monthlyMinutesFromWeeklyVolume(weekly, year, month) {
    const occurrences = weekdayOccurrencesInMonth(year, month);
    let total = 0;
    for (const [day, minutes] of Object.entries(weekly.minutesByDay)){
        total += minutes * (occurrences[day] ?? 0);
    }
    return total;
}
function primaryUnitRates(forfait, monthlyMinutes, sessionMinutes, currency) {
    const ratePerMinute = monthlyMinutes > 0 && forfait > 0 ? forfait / monthlyMinutes : 0;
    return {
        ratePerMinute,
        ratePerSession: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["roundCurrency"])(ratePerMinute * Math.max(0, sessionMinutes), currency)
    };
}
function contractualSessionMinutes(creneauDuration, policyMinutes, fallback) {
    if (creneauDuration != null && creneauDuration > 0) return creneauDuration;
    return policyMinutes > 0 ? policyMinutes : fallback;
}
function secondaryNonMatriculeRates(sessionRate, sessionMinutes, currency) {
    const ratePerMinute = sessionMinutes > 0 && sessionRate > 0 ? sessionRate / sessionMinutes : 0;
    return {
        ratePerMinute,
        ratePerSession: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["roundCurrency"])(Math.max(0, sessionRate), currency)
    };
}
function payrollSessionAmount(policy) {
    const session = Number(policy.secondaryNonMatriculeSessionRate ?? 0);
    if (session > 0) return session;
    return Math.max(0, Number(policy.secondaryHourlyRate ?? 0));
}
function secondaryMatriculeRates(sessionAmount, primePercent, sessionMinutes, currency) {
    const sessionGross = Math.max(0, sessionAmount) * Math.max(0, primePercent) / 100;
    const ratePerMinute = sessionMinutes > 0 && sessionGross > 0 ? sessionGross / sessionMinutes : 0;
    return {
        ratePerMinute,
        ratePerSession: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["roundCurrency"])(sessionGross, currency)
    };
}
function monthlySessionsFromWeeklyVolume(weekly, year, month) {
    const occurrences = weekdayOccurrencesInMonth(year, month);
    let total = 0;
    for (const [day, sessions] of Object.entries(weekly.sessionsByDay)){
        total += sessions * (occurrences[day] ?? 0);
    }
    return total;
}
function monthlySessionGross(sessionRate, monthlySessions, currency) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["roundCurrency"])(Math.max(0, sessionRate) * Math.max(0, monthlySessions), currency);
}
function sessionGrossFromRate(ratePerMinute, durationMinutes, currency) {
    if (ratePerMinute <= 0 || durationMinutes <= 0) return 0;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["roundCurrency"])(ratePerMinute * durationMinutes, currency);
}
function personnelUnitRates(total, weekdayCount, dayMinutes, currency) {
    const ratePerDay = weekdayCount > 0 && total > 0 ? total / weekdayCount : 0;
    const ratePerMinute = dayMinutes > 0 && ratePerDay > 0 ? ratePerDay / dayMinutes : 0;
    return {
        ratePerDay: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["roundCurrency"])(ratePerDay, currency),
        ratePerMinute
    };
}
}),
"[project]/lib/payroll/session-rate.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "allocateSessionGross",
    ()=>allocateSessionGross,
    "sessionLossAmount",
    ()=>sessionLossAmount,
    "settlePayrollTotals",
    ()=>settlePayrollTotals
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/enums.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/exchange-rate.ts [app-route] (ecmascript)");
;
;
function currencyUnit(currency) {
    return currency === __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CurrencyCode"].USD ? 0.01 : 1;
}
function allocateSessionGross(totalGross, durations, currency) {
    const n = durations.length;
    if (n === 0) return [];
    const roundedTotal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["roundCurrency"])(Math.max(0, totalGross), currency);
    const weightSum = durations.reduce((sum, duration)=>sum + Math.max(0, duration), 0);
    if (roundedTotal <= 0 || weightSum <= 0) return Array.from({
        length: n
    }, ()=>0);
    const unit = currencyUnit(currency);
    const exact = durations.map((duration)=>roundedTotal * Math.max(0, duration) / weightSum);
    const floored = exact.map((value)=>Math.floor(value / unit + 1e-9) * unit);
    let leftoverUnits = Math.round((roundedTotal - floored.reduce((sum, value)=>sum + value, 0)) / unit);
    const order = exact.map((value, index)=>({
            index,
            frac: value / unit - Math.floor(value / unit + 1e-9)
        })).sort((left, right)=>right.frac - left.frac);
    const allocated = [
        ...floored
    ];
    for(let i = 0; leftoverUnits > 0 && i < order.length; i += 1){
        allocated[order[i].index] += unit;
        leftoverUnits -= 1;
    }
    return allocated.map((value)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["roundCurrency"])(value, currency));
}
function sessionLossAmount(sessionGross, lostMinutes, durationMinutes, currency) {
    if (sessionGross <= 0 || durationMinutes <= 0 || lostMinutes <= 0) return 0;
    if (lostMinutes >= durationMinutes) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["roundCurrency"])(sessionGross, currency);
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["roundCurrency"])(sessionGross * (lostMinutes / durationMinutes), currency);
}
function settlePayrollTotals(gross, rawDeductions, currency) {
    const roundedGross = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["roundCurrency"])(Math.max(0, gross), currency);
    const deductions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["roundCurrency"])(Math.min(roundedGross, Math.max(0, rawDeductions)), currency);
    return {
        gross: roundedGross,
        deductions,
        net: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["roundCurrency"])(Math.max(0, roundedGross - deductions), currency)
    };
}
}),
"[project]/lib/payroll/teacher-payslip-line-detail.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Snapshot figé d’une séance sur une ligne de bulletin de paie. */ __turbopack_context__.s([
    "isPayslipLineWaived",
    ()=>isPayslipLineWaived,
    "parsePayslipLineDetail",
    ()=>parsePayslipLineDetail,
    "waivedSessionIdsFromLines",
    ()=>waivedSessionIdsFromLines
]);
function parsePayslipLineDetail(value) {
    if (!value || typeof value !== "object") return null;
    return value;
}
function isPayslipLineWaived(detail) {
    return parsePayslipLineDetail(detail)?.waived === true;
}
function waivedSessionIdsFromLines(lines) {
    return lines.filter((line)=>line.sessionId && isPayslipLineWaived(line.detail)).map((line)=>line.sessionId);
}
}),
"[project]/lib/teacher-schedule-load.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "academicScheduleCalendarMeta",
    ()=>academicScheduleCalendarMeta,
    "formatTeachingHoursLabel",
    ()=>formatTeachingHoursLabel,
    "sumScheduleMinutes",
    ()=>sumScheduleMinutes,
    "teachingHourUnitMinutes",
    ()=>teachingHourUnitMinutes,
    "teachingHoursFromMinutes",
    ()=>teachingHoursFromMinutes
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/academic-structure.ts [app-route] (ecmascript)");
;
function teachingHourUnitMinutes(cycle) {
    if (cycle === "MATERNELLE" || cycle === "PRIMAIRE") return 30;
    if (cycle === "SECONDAIRE") return 45;
    return 45;
}
function sumScheduleMinutes(entries, durationByCreneauId, fallbackMinutes) {
    let total = 0;
    for (const entry of entries){
        const fromCreneau = entry.creneauId ? durationByCreneauId.get(entry.creneauId) : undefined;
        const minutes = fromCreneau != null && fromCreneau > 0 ? fromCreneau : fallbackMinutes;
        total += minutes;
    }
    return total;
}
function teachingHoursFromMinutes(totalMinutes, hourUnitMinutes) {
    if (!(totalMinutes > 0) || !(hourUnitMinutes > 0)) return 0;
    return Math.round(totalMinutes / hourUnitMinutes * 10) / 10;
}
function formatTeachingHoursLabel(hours) {
    if (!(hours > 0)) return "0H";
    const rounded = Math.round(hours * 10) / 10;
    if (Number.isInteger(rounded)) return `${rounded}H`;
    return `${String(rounded).replace(".", ",")}H`;
}
function isPeriodKind(kind) {
    return kind === "PERIOD";
}
function academicScheduleCalendarMeta(cycle, educationSystem) {
    const structure = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAcademicStructure"])(cycle, educationSystem);
    const academicPeriodCount = structure.periods.filter((period)=>isPeriodKind(period.kind)).length;
    const academicGroupCount = structure.groups.length;
    if (cycle === "SECONDAIRE" || cycle === "UNIVERSITE") {
        return {
            academicPeriodCount,
            academicGroupCount,
            groupKind: "semester"
        };
    }
    if (cycle === "CENTRE_FORMATION") {
        return {
            academicPeriodCount,
            academicGroupCount,
            groupKind: "module"
        };
    }
    if (cycle === "ATELIER") {
        return {
            academicPeriodCount,
            academicGroupCount,
            groupKind: "session"
        };
    }
    return {
        academicPeriodCount,
        academicGroupCount,
        groupKind: "trimester"
    };
}
}),
"[project]/lib/payroll/teacher-payroll.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "calculateTeacherPayroll",
    ()=>calculateTeacherPayroll,
    "getBranchPayrollContext",
    ()=>getBranchPayrollContext,
    "loadPrimaryWeeklyVolume",
    ()=>loadPrimaryWeeklyVolume,
    "loadTeacherWeeklyVolume",
    ()=>loadTeacherWeeklyVolume,
    "persistTeacherPayroll",
    ()=>persistTeacherPayroll
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/exchange-rate.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/payroll/primary-volume.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/payroll/session-rate.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payslip$2d$line$2d$detail$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/payroll/teacher-payslip-line-detail.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$teacher$2d$schedule$2d$load$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/teacher-schedule-load.ts [app-route] (ecmascript)");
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
const SCHOOL_CYCLES = new Set([
    "PRIMAIRE",
    "SECONDAIRE",
    "MATERNELLE"
]);
function periodBounds(year, month) {
    return {
        start: new Date(Date.UTC(year, month - 1, 1)),
        end: new Date(Date.UTC(year, month, 1))
    };
}
function roundInternal(value) {
    return Math.round(value * 10) / 10;
}
/** Durée contractuelle : créneau (30 min primaire / 45 min secondaire). */ function plannedSessionMinutes(creneauDuration, policyMinutes, fallback) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["contractualSessionMinutes"])(creneauDuration, policyMinutes, fallback);
}
function forfaitCycleMinutes(cycle, policy) {
    if (cycle === "MATERNELLE") return policy.maternelleSessionMinutes;
    if (cycle === "PRIMAIRE") return policy.primarySessionMinutes;
    return policy.secondarySessionMinutes;
}
function forfaitCycleFallback(cycle) {
    return cycle === "SECONDAIRE" ? 45 : 30;
}
function forfaitMonthlyAmount(cycle, employmentKind, policy) {
    if (cycle === "MATERNELLE") {
        return employmentKind === "MATRICULE" ? policy.maternelleMatriculeMonthly : policy.maternelleNonMatriculeMonthly;
    }
    return employmentKind === "MATRICULE" ? policy.primaryMatriculeMonthly : policy.primaryNonMatriculeMonthly;
}
function applyForfaitToDetails(details, weekly, year, month, forfait, sessionMinutes, currency) {
    const monthlyFromSchedule = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["monthlyMinutesFromWeeklyVolume"])(weekly, year, month);
    const plannedMinutes = details.reduce((sum, detail)=>sum + detail.durationMinutes, 0);
    const monthlyMinutes = monthlyFromSchedule > 0 ? monthlyFromSchedule : plannedMinutes;
    const rates = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["primaryUnitRates"])(forfait, monthlyMinutes, sessionMinutes, currency);
    let deductions = 0;
    if (monthlyFromSchedule > 0) {
        for (const detail of details){
            const sessionGross = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sessionGrossFromRate"])(rates.ratePerMinute, detail.durationMinutes, currency);
            detail.gross = sessionGross;
            detail.deduction = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sessionLossAmount"])(sessionGross, detail.lostMinutes, detail.durationMinutes, currency);
            deductions += detail.deduction;
        }
    } else {
        const allocated = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["allocateSessionGross"])(forfait, details.map((detail)=>detail.durationMinutes), currency);
        details.forEach((detail, index)=>{
            const sessionGross = allocated[index] ?? 0;
            detail.gross = sessionGross;
            detail.deduction = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sessionLossAmount"])(sessionGross, detail.lostMinutes, detail.durationMinutes, currency);
            deductions += detail.deduction;
        });
    }
    return {
        deductions,
        rates
    };
}
function weeklyMinutesFromVolume(weekly, plannedMinutes, year, month) {
    if (weekly.minutes > 0) return weekly.minutes;
    if (plannedMinutes > 0) {
        return plannedMinutes / weeksInCalendarMonth(year, month);
    }
    return 0;
}
function weeksInCalendarMonth(year, month) {
    const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
    return Math.max(1, days / 7);
}
function teacherDisplayName(teacher) {
    const user = teacher.branchMember?.member?.user;
    return [
        user?.name,
        user?.postnom,
        user?.prenom
    ].filter(Boolean).join(" ") || "Enseignant";
}
async function getPolicy(branchId) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branchPayrollPolicy.upsert({
        where: {
            branchId
        },
        create: {
            branchId
        },
        update: {},
        select: {
            id: true,
            secondarySessionMinutes: true,
            primarySessionMinutes: true,
            secondaryHourlyRate: true,
            secondaryMatriculePrimePercent: true,
            secondaryNonMatriculeSessionRate: true,
            primaryMatriculeMonthly: true,
            primaryNonMatriculeMonthly: true,
            maternelleSessionMinutes: true,
            maternelleMatriculeMonthly: true,
            maternelleNonMatriculeMonthly: true,
            personnelDayMinutes: true,
            personnelScales: true,
            lateGraceMinutes: true,
            notifyByEmail: true
        }
    });
}
async function getBranchPayrollContext(branchId, organizationId) {
    const [policy, currencySnapshot] = await Promise.all([
        getPolicy(branchId),
        getCurrencySnapshot(organizationId)
    ]);
    return {
        policy,
        ...currencySnapshot
    };
}
async function loadTeacherWeeklyVolume(input) {
    const slots = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].schedule.findMany({
        where: {
            isArchived: false,
            teaching: {
                teacherId: input.teacherId,
                branchId: input.branchId,
                classe: {
                    cycle: input.cycle
                },
                ...input.schoolYearId ? {
                    schoolYearId: input.schoolYearId
                } : {}
            }
        },
        select: {
            day: true,
            teaching: {
                select: {
                    classe: {
                        select: {
                            creneau: {
                                select: {
                                    durationCourse: true
                                }
                            }
                        }
                    }
                }
            }
        }
    });
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["weeklyVolumeFromScheduleSlots"])(slots.map((slot)=>({
            day: slot.day,
            durationMinutes: plannedSessionMinutes(slot.teaching?.classe?.creneau?.durationCourse, input.fallbackMinutes, input.cycle === "SECONDAIRE" ? 45 : 30)
        })));
}
async function loadPrimaryWeeklyVolume(input) {
    return loadTeacherWeeklyVolume({
        ...input,
        cycle: "PRIMAIRE"
    });
}
async function getCurrencySnapshot(organizationId) {
    const rates = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].exchangeRate.findMany({
        where: {
            organizationId,
            isActive: true
        },
        select: {
            id: true,
            fromCurrency: true,
            toCurrency: true,
            rate: true,
            isActive: true,
            isSelected: true
        }
    });
    const selected = rates.find((rate)=>rate.isSelected && rate.isActive);
    return {
        currency: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getBaseCurrency"])(rates),
        quoteCurrency: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getQuoteCurrency"])(rates),
        rateSnapshot: selected?.rate ?? null,
        exchangeRateId: selected?.id ?? null,
        missingExchangeRate: !selected
    };
}
async function calculateTeacherPayroll(input) {
    if (input.period.month < 1 || input.period.month > 12) {
        throw new Error("Le mois doit être compris entre 1 et 12");
    }
    const [teacher, policy, currencySnapshot] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teacher.findFirst({
            where: {
                id: input.teacherId,
                isActive: true,
                branchMember: {
                    branchId: input.branchId
                }
            },
            select: {
                id: true,
                branchMemberId: true,
                employmentKind: true,
                matriculeEtat: true,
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
                }
            }
        }),
        getPolicy(input.branchId),
        getCurrencySnapshot(input.organizationId)
    ]);
    if (!teacher) throw new Error("Enseignant introuvable dans cette branche");
    if (!teacher.branchMemberId) {
        throw new Error("Enseignant sans rattachement de branche");
    }
    const { start, end } = periodBounds(input.period.year, input.period.month);
    const [sessions, primaryWeekly, secondaryWeekly, maternelleWeekly] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findMany({
            where: {
                branchId: input.branchId,
                date: {
                    gte: start,
                    lt: end
                },
                ...input.period.schoolYearId ? {
                    schoolYearId: input.period.schoolYearId
                } : {},
                teaching: {
                    teacherId: input.teacherId,
                    branchId: input.branchId
                }
            },
            orderBy: [
                {
                    date: "asc"
                },
                {
                    startTime: "asc"
                }
            ],
            select: {
                id: true,
                date: true,
                startTime: true,
                endTime: true,
                teaching: {
                    select: {
                        classe: {
                            select: {
                                nameClasse: true,
                                cycle: true,
                                creneau: {
                                    select: {
                                        durationCourse: true
                                    }
                                }
                            }
                        },
                        cours: {
                            select: {
                                nameCours: true
                            }
                        },
                        schoolYearId: true
                    }
                },
                teacherAttendance: {
                    where: {
                        teacherId: input.teacherId
                    },
                    select: {
                        status: true,
                        checkIn: true,
                        checkOut: true,
                        earlyExit: true,
                        absenceCase: {
                            select: {
                                status: true
                            }
                        }
                    }
                }
            }
        }),
        loadTeacherWeeklyVolume({
            branchId: input.branchId,
            teacherId: input.teacherId,
            schoolYearId: input.period.schoolYearId,
            cycle: "PRIMAIRE",
            fallbackMinutes: policy.primarySessionMinutes
        }),
        loadTeacherWeeklyVolume({
            branchId: input.branchId,
            teacherId: input.teacherId,
            schoolYearId: input.period.schoolYearId,
            cycle: "SECONDAIRE",
            fallbackMinutes: policy.secondarySessionMinutes
        }),
        loadTeacherWeeklyVolume({
            branchId: input.branchId,
            teacherId: input.teacherId,
            schoolYearId: input.period.schoolYearId,
            cycle: "MATERNELLE",
            fallbackMinutes: policy.maternelleSessionMinutes
        })
    ]);
    const details = [];
    let primaryPlannedMinutes = 0;
    let primaryLostMinutes = 0;
    let primarySessions = 0;
    let primaryHeldSessions = 0;
    let primaryLateSessions = 0;
    let primaryJustifiedAbsences = 0;
    let primaryUnjustifiedAbsences = 0;
    let maternellePlannedMinutes = 0;
    let maternelleLostMinutes = 0;
    let maternelleSessions = 0;
    let maternelleHeldSessions = 0;
    let maternelleLateSessions = 0;
    let maternelleJustifiedAbsences = 0;
    let maternelleUnjustifiedAbsences = 0;
    let secondaryGross = 0;
    let secondaryDeductions = 0;
    let secondarySessions = 0;
    let secondaryHeldSessions = 0;
    let secondaryLateSessions = 0;
    let secondaryJustifiedAbsences = 0;
    let secondaryUnjustifiedAbsences = 0;
    const sessionAmount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["payrollSessionAmount"])(policy);
    for (const session of sessions){
        const cycle = session.teaching.classe?.cycle;
        if (!cycle || !SCHOOL_CYCLES.has(cycle)) continue;
        const payrollCycle = cycle;
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPayrollWeekendDate"])(session.date)) continue;
        const creneauDuration = session.teaching.classe?.creneau?.durationCourse;
        const duration = plannedSessionMinutes(creneauDuration, forfaitCycleMinutes(payrollCycle, policy), forfaitCycleFallback(payrollCycle));
        const attendance = session.teacherAttendance[0];
        const status = attendance?.status ?? "ABSENT";
        const justified = status === "EXCUSED" || attendance?.absenceCase?.status === "ACCEPTED";
        const rawLate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["rawLateMinutes"])(attendance?.checkIn, session.startTime);
        const lateMinutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["billableLateMinutes"])(rawLate, policy.lateGraceMinutes);
        const earlyExitMinutes = attendance?.earlyExit && attendance.checkOut ? Math.max(0, (session.endTime.getTime() - attendance.checkOut.getTime()) / 60000) : 0;
        const lost = justified ? 0 : status === "ABSENT" ? duration : Math.min(duration, Math.max(0, lateMinutes) + Math.max(0, earlyExitMinutes));
        const payrollStatus = status === "ABSENT" || status === "EXCUSED" ? status : rawLate > 0 || status === "LATE" ? "LATE" : status;
        const lateWithinGrace = !justified && payrollStatus === "LATE" && lost <= 0 && rawLate > 0;
        const reason = lost > 0 ? status === "ABSENT" ? "ABSENCE" : earlyExitMinutes > 0 ? "EARLY_EXIT" : "LATE" : lateWithinGrace ? "LATE" : null;
        const isHeld = status !== "ABSENT" || justified;
        const secondarySessionGross = payrollCycle === "SECONDAIRE" ? teacher.employmentKind === "MATRICULE" ? sessionAmount * (policy.secondaryMatriculePrimePercent / 100) : sessionAmount : 0;
        const roundedSecondaryGross = payrollCycle === "SECONDAIRE" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["roundCurrency"])(secondarySessionGross, currencySnapshot.currency) : 0;
        const secondaryDeduction = payrollCycle === "SECONDAIRE" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sessionLossAmount"])(roundedSecondaryGross, lost, duration, currencySnapshot.currency) : 0;
        if (payrollCycle === "PRIMAIRE") {
            primarySessions += 1;
            primaryPlannedMinutes += duration;
            primaryLostMinutes += lost;
            if (isHeld) primaryHeldSessions += 1;
            if (payrollStatus === "LATE") primaryLateSessions += 1;
            if (justified && status === "ABSENT") primaryJustifiedAbsences += 1;
            if (!justified && status === "ABSENT") primaryUnjustifiedAbsences += 1;
        } else if (payrollCycle === "MATERNELLE") {
            maternelleSessions += 1;
            maternellePlannedMinutes += duration;
            maternelleLostMinutes += lost;
            if (isHeld) maternelleHeldSessions += 1;
            if (payrollStatus === "LATE") maternelleLateSessions += 1;
            if (justified && status === "ABSENT") maternelleJustifiedAbsences += 1;
            if (!justified && status === "ABSENT") maternelleUnjustifiedAbsences += 1;
        } else {
            secondarySessions += 1;
            secondaryGross += roundedSecondaryGross;
            secondaryDeductions += secondaryDeduction;
            if (isHeld) secondaryHeldSessions += 1;
            if (payrollStatus === "LATE") secondaryLateSessions += 1;
            if (justified && status === "ABSENT") secondaryJustifiedAbsences += 1;
            if (!justified && status === "ABSENT") secondaryUnjustifiedAbsences += 1;
        }
        details.push({
            sessionId: session.id,
            occurredOn: session.date,
            cycle: payrollCycle,
            className: session.teaching.classe?.nameClasse ?? "Classe",
            courseName: session.teaching.cours.nameCours,
            status: payrollStatus,
            startTime: session.startTime,
            endTime: session.endTime,
            durationMinutes: roundInternal(duration),
            lateMinutes: roundInternal(rawLate),
            earlyExitMinutes: roundInternal(earlyExitMinutes),
            lostMinutes: roundInternal(lost),
            checkIn: attendance?.checkIn ?? null,
            checkOut: attendance?.checkOut ?? null,
            graceMinutes: policy.lateGraceMinutes,
            deduction: secondaryDeduction,
            gross: roundedSecondaryGross,
            reason,
            lateWithinGrace
        });
    }
    // Forfait primaire : 70 000 (ou 15 000) ÷ minutes dues du mois (horaire Lun–Ven).
    // Une séance de 30 min a un coût réel ; une absence retranche uniquement ce coût.
    const primaryGross = primarySessions > 0 ? forfaitMonthlyAmount("PRIMAIRE", teacher.employmentKind, policy) : 0;
    const primaryDetails = details.filter((detail)=>detail.cycle === "PRIMAIRE");
    const { deductions: primaryDeductions, rates: primaryRates } = applyForfaitToDetails(primaryDetails, primaryWeekly, input.period.year, input.period.month, primaryGross, policy.primarySessionMinutes, currencySnapshot.currency);
    const weeklyPlannedMinutes = weeklyMinutesFromVolume(primaryWeekly, primaryPlannedMinutes, input.period.year, input.period.month);
    const maternelleGross = maternelleSessions > 0 ? forfaitMonthlyAmount("MATERNELLE", teacher.employmentKind, policy) : 0;
    const maternelleDetails = details.filter((detail)=>detail.cycle === "MATERNELLE");
    const { deductions: maternelleDeductions, rates: maternelleRates } = applyForfaitToDetails(maternelleDetails, maternelleWeekly, input.period.year, input.period.month, maternelleGross, policy.maternelleSessionMinutes, currencySnapshot.currency);
    const maternelleWeeklyMinutes = weeklyMinutesFromVolume(maternelleWeekly, maternellePlannedMinutes, input.period.year, input.period.month);
    const secondaryDetails = details.filter((detail)=>detail.cycle === "SECONDAIRE");
    const secondaryPlanned = secondaryDetails.reduce((sum, detail)=>sum + detail.durationMinutes, 0);
    const secondaryLost = secondaryDetails.reduce((sum, detail)=>sum + detail.lostMinutes, 0);
    const secondaryMonthlySessions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["monthlySessionsFromWeeklyVolume"])(secondaryWeekly, input.period.year, input.period.month);
    const secondaryRates = teacher.employmentKind === "MATRICULE" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["secondaryMatriculeRates"])(sessionAmount, policy.secondaryMatriculePrimePercent, policy.secondarySessionMinutes, currencySnapshot.currency) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["secondaryNonMatriculeRates"])(sessionAmount, policy.secondarySessionMinutes, currencySnapshot.currency);
    if (secondaryMonthlySessions > 0) {
        secondaryGross = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["monthlySessionGross"])(secondaryRates.ratePerSession, secondaryMonthlySessions, currencySnapshot.currency);
        secondaryDeductions = 0;
        for (const detail of secondaryDetails){
            const sessionGross = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sessionGrossFromRate"])(secondaryRates.ratePerMinute, detail.durationMinutes, currencySnapshot.currency);
            detail.gross = sessionGross;
            detail.deduction = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sessionLossAmount"])(sessionGross, detail.lostMinutes, detail.durationMinutes, currencySnapshot.currency);
            secondaryDeductions += detail.deduction;
        }
    }
    const displayWeeklyMinutes = weeklyPlannedMinutes > 0 ? weeklyPlannedMinutes : maternelleWeeklyMinutes > 0 ? maternelleWeeklyMinutes : secondaryWeekly.minutes > 0 ? secondaryWeekly.minutes : secondaryPlanned > 0 ? secondaryPlanned / weeksInCalendarMonth(input.period.year, input.period.month) : 0;
    const displayWeeklySessions = primaryWeekly.sessions > 0 ? primaryWeekly.sessions : maternelleWeekly.sessions > 0 ? maternelleWeekly.sessions : secondaryWeekly.sessions;
    const displayRatePerMinute = primarySessions > 0 ? primaryRates.ratePerMinute : maternelleSessions > 0 ? maternelleRates.ratePerMinute : secondaryRates.ratePerMinute;
    const displayRatePerSession = primarySessions > 0 ? primaryRates.ratePerSession : maternelleSessions > 0 ? maternelleRates.ratePerSession : secondaryRates.ratePerSession;
    const settled = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["settlePayrollTotals"])(primaryGross + maternelleGross + secondaryGross, primaryDeductions + maternelleDeductions + secondaryDeductions, currencySnapshot.currency);
    return {
        teacherId: teacher.id,
        branchMemberId: teacher.branchMemberId,
        teacherName: teacherDisplayName(teacher),
        employmentKind: teacher.employmentKind,
        matriculeEtat: teacher.matriculeEtat,
        year: input.period.year,
        month: input.period.month,
        schoolYearId: input.period.schoolYearId ?? sessions[0]?.teaching.schoolYearId ?? null,
        currency: currencySnapshot.currency,
        quoteCurrency: currencySnapshot.quoteCurrency,
        rateSnapshot: currencySnapshot.rateSnapshot,
        exchangeRateId: currencySnapshot.exchangeRateId,
        missingExchangeRate: currencySnapshot.missingExchangeRate,
        policy,
        gross: settled.gross,
        deductions: settled.deductions,
        net: settled.net,
        sessions: primarySessions + maternelleSessions + secondarySessions,
        heldSessions: primaryHeldSessions + maternelleHeldSessions + secondaryHeldSessions,
        lateSessions: primaryLateSessions + maternelleLateSessions + secondaryLateSessions,
        justifiedAbsences: primaryJustifiedAbsences + maternelleJustifiedAbsences + secondaryJustifiedAbsences,
        unjustifiedAbsences: primaryUnjustifiedAbsences + maternelleUnjustifiedAbsences + secondaryUnjustifiedAbsences,
        plannedMinutes: roundInternal(primaryPlannedMinutes + maternellePlannedMinutes + secondaryPlanned),
        lostMinutes: roundInternal(primaryLostMinutes + maternelleLostMinutes + secondaryLost),
        weeklyPlannedMinutes: roundInternal(displayWeeklyMinutes),
        weeklySessions: displayWeeklySessions,
        secondaryWeeklyPlannedMinutes: roundInternal(secondaryWeekly.minutes > 0 ? secondaryWeekly.minutes : secondaryPlanned > 0 ? secondaryPlanned / weeksInCalendarMonth(input.period.year, input.period.month) : 0),
        secondaryWeeklySessions: secondaryWeekly.sessions,
        secondaryMonthlySessions,
        secondaryGross,
        maternelleWeeklyPlannedMinutes: roundInternal(maternelleWeeklyMinutes),
        maternelleWeeklySessions: maternelleWeekly.sessions,
        ratePerMinute: roundInternal(displayRatePerMinute * 1000) / 1000,
        ratePerSession: displayRatePerSession,
        details
    };
}
async function persistTeacherPayroll(input, result) {
    const branchMemberId = input.branchMemberId || result.branchMemberId;
    if (!branchMemberId) {
        throw new Error("Agent sans rattachement de branche");
    }
    const teacherId = input.teacherId || result.teacherId || null;
    const personnelPayroll = input.personnelPayroll ?? null;
    const personnelGross = Math.max(0, (personnelPayroll?.gross ?? 0) + (personnelPayroll?.prime ?? 0));
    const agentKind = input.agentKind ?? (teacherId && personnelGross > 0 ? "BOTH" : teacherId ? "TEACHER" : "PERSONNEL");
    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teacherPayslip.findUnique({
        where: {
            branchId_branchMemberId_year_month: {
                branchId: input.branchId,
                branchMemberId,
                year: input.period.year,
                month: input.period.month
            }
        },
        select: {
            id: true,
            status: true,
            lines: {
                select: {
                    sessionId: true,
                    detail: true
                }
            }
        }
    });
    if (existing && existing.status !== "DRAFT") {
        throw new Error("Ce bulletin est déjà validé ou payé");
    }
    const waivedSessionIds = new Set([
        ...input.waivedSessionIds ?? [],
        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payslip$2d$line$2d$detail$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["waivedSessionIdsFromLines"])(existing?.lines ?? [])
    ]);
    if (waivedSessionIds.size > 0) {
        let teacherWaived = 0;
        for (const detail of result.details){
            if (!waivedSessionIds.has(detail.sessionId) || detail.deduction <= 0) continue;
            detail.waived = true;
            detail.waivedAmount = detail.deduction;
            teacherWaived += detail.deduction;
            detail.deduction = 0;
        }
        if (teacherWaived > 0) {
            const settled = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["settlePayrollTotals"])(result.gross, result.deductions - teacherWaived, result.currency);
            result.deductions = settled.deductions;
            result.net = settled.net;
        }
        if (personnelPayroll) {
            for (const day of personnelPayroll.days){
                if (!waivedSessionIds.has(day.sessionId) || day.deduction <= 0) continue;
                day.waived = true;
                day.waivedAmount = day.deduction;
                day.deduction = 0;
            }
            const personnelSettled = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["settlePayrollTotals"])(personnelGross, personnelPayroll.days.reduce((sum, day)=>sum + day.deduction, 0), result.currency);
            personnelPayroll.deductions = personnelSettled.deductions;
            personnelPayroll.net = personnelSettled.net;
        }
    }
    const combined = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["settlePayrollTotals"])(result.gross + personnelGross, result.deductions + (personnelPayroll?.deductions ?? 0), result.currency);
    const data = {
        branchId: input.branchId,
        branchMemberId,
        teacherId,
        personnelId: input.personnelId ?? null,
        agentKind,
        schoolYearId: result.schoolYearId,
        policyId: result.policy.id,
        year: result.year,
        month: result.month,
        status: "DRAFT",
        currency: result.currency,
        quoteCurrency: result.quoteCurrency,
        exchangeRateId: result.exchangeRateId,
        rateSnapshot: result.rateSnapshot,
        gross: combined.gross,
        deductions: combined.deductions,
        net: combined.net,
        policySnapshot: result.policy,
        generatedAt: new Date()
    };
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
        const payslip = existing ? await tx.teacherPayslip.update({
            where: {
                id: existing.id
            },
            data
        }) : await tx.teacherPayslip.create({
            data
        });
        await tx.teacherPayslipLine.deleteMany({
            where: {
                payslipId: payslip.id
            }
        });
        const lines = result.details.map((detail)=>{
            const snapshot = {
                startTime: detail.startTime.toISOString(),
                endTime: detail.endTime.toISOString(),
                plannedMinutes: detail.durationMinutes,
                lateMinutes: detail.lateMinutes,
                earlyExitMinutes: detail.earlyExitMinutes,
                lostMinutes: detail.lostMinutes,
                checkIn: detail.checkIn?.toISOString() ?? null,
                checkOut: detail.checkOut?.toISOString() ?? null,
                status: detail.status,
                className: detail.className,
                courseName: detail.courseName,
                graceMinutes: detail.graceMinutes,
                reason: detail.reason,
                sessionGross: detail.gross,
                ...detail.lateWithinGrace ? {
                    lateWithinGrace: true
                } : {},
                ...detail.waived ? {
                    waived: true,
                    waivedAmount: detail.waivedAmount
                } : {}
            };
            return {
                payslipId: payslip.id,
                cycle: detail.cycle,
                kind: detail.reason === "ABSENCE" ? "ABSENCE" : detail.reason === "LATE" ? "LATE" : detail.reason === "EARLY_EXIT" ? "EARLY_EXIT" : "GROSS",
                occurredOn: detail.occurredOn,
                sessionId: detail.sessionId,
                label: `${detail.className} · ${detail.courseName}`,
                sessions: 1,
                minutes: detail.lostMinutes,
                amount: detail.reason ? detail.deduction : detail.cycle === "SECONDAIRE" ? detail.gross : 0,
                detail: snapshot
            };
        });
        if (result.details.some((detail)=>detail.cycle === "PRIMAIRE")) {
            const primaryMinutes = result.details.filter((detail)=>detail.cycle === "PRIMAIRE").reduce((sum, detail)=>sum + detail.durationMinutes, 0);
            const primaryGrossAmount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["roundCurrency"])(forfaitMonthlyAmount("PRIMAIRE", result.employmentKind, result.policy), result.currency);
            const rateLabel = result.ratePerSession > 0 ? ` · ${result.weeklySessions > 0 ? `${result.weeklySessions} séances/sem · ` : ""}${roundInternal(result.weeklyPlannedMinutes)} min/sem · ${result.policy.primarySessionMinutes} min/séance · ${result.ratePerSession} /séance · ${result.ratePerMinute.toFixed(3)} /min` : result.ratePerMinute > 0 ? ` · ${roundInternal(result.weeklyPlannedMinutes)} min/sem · ${roundInternal(primaryMinutes)} min/mois · ${result.ratePerMinute.toFixed(3)} /min` : "";
            const primaryWeeklyHours = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$teacher$2d$schedule$2d$load$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["teachingHoursFromMinutes"])(result.weeklyPlannedMinutes, result.policy.primarySessionMinutes);
            lines.unshift({
                payslipId: payslip.id,
                cycle: "PRIMAIRE",
                kind: "GROSS",
                occurredOn: undefined,
                sessionId: undefined,
                label: `Forfait mensuel primaire${rateLabel}`,
                sessions: result.details.filter((detail)=>detail.cycle === "PRIMAIRE").length,
                minutes: primaryMinutes,
                amount: primaryGrossAmount,
                detail: {
                    weeklyPlannedMinutes: roundInternal(result.weeklyPlannedMinutes),
                    weeklySessions: result.weeklySessions,
                    hourUnitMinutes: result.policy.primarySessionMinutes,
                    weeklyHours: primaryWeeklyHours
                }
            });
        }
        if (result.details.some((detail)=>detail.cycle === "MATERNELLE")) {
            const maternelleMinutes = result.details.filter((detail)=>detail.cycle === "MATERNELLE").reduce((sum, detail)=>sum + detail.durationMinutes, 0);
            const maternelleGrossAmount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["roundCurrency"])(forfaitMonthlyAmount("MATERNELLE", result.employmentKind, result.policy), result.currency);
            const sample = result.details.find((detail)=>detail.cycle === "MATERNELLE");
            const ratePerMinute = sample && sample.durationMinutes > 0 ? sample.gross / sample.durationMinutes : 0;
            const ratePerSession = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["roundCurrency"])(ratePerMinute * result.policy.maternelleSessionMinutes, result.currency);
            const rateLabel = ratePerSession > 0 ? ` · ${result.maternelleWeeklySessions > 0 ? `${result.maternelleWeeklySessions} séances/sem · ` : ""}${roundInternal(result.maternelleWeeklyPlannedMinutes)} min/sem · ${result.policy.maternelleSessionMinutes} min/séance · ${ratePerSession} /séance · ${ratePerMinute.toFixed(3)} /min` : "";
            const maternelleWeeklyHours = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$teacher$2d$schedule$2d$load$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["teachingHoursFromMinutes"])(result.maternelleWeeklyPlannedMinutes, result.policy.maternelleSessionMinutes);
            lines.unshift({
                payslipId: payslip.id,
                cycle: "MATERNELLE",
                kind: "GROSS",
                occurredOn: undefined,
                sessionId: undefined,
                label: `Forfait mensuel maternelle${rateLabel}`,
                sessions: result.details.filter((detail)=>detail.cycle === "MATERNELLE").length,
                minutes: maternelleMinutes,
                amount: maternelleGrossAmount,
                detail: {
                    weeklyPlannedMinutes: roundInternal(result.maternelleWeeklyPlannedMinutes),
                    weeklySessions: result.maternelleWeeklySessions,
                    hourUnitMinutes: result.policy.maternelleSessionMinutes,
                    weeklyHours: maternelleWeeklyHours
                }
            });
        }
        if (result.secondaryGross > 0 || result.details.some((detail)=>detail.cycle === "SECONDAIRE")) {
            const secondaryMinutes = result.details.filter((detail)=>detail.cycle === "SECONDAIRE").reduce((sum, detail)=>sum + detail.durationMinutes, 0);
            const secondaryGrossAmount = result.secondaryGross > 0 ? result.secondaryGross : result.details.filter((detail)=>detail.cycle === "SECONDAIRE").reduce((sum, detail)=>sum + detail.gross, 0);
            const secondaryRatesForLabel = result.employmentKind === "MATRICULE" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["secondaryMatriculeRates"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["payrollSessionAmount"])(result.policy), result.policy.secondaryMatriculePrimePercent, result.policy.secondarySessionMinutes, result.currency) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["secondaryNonMatriculeRates"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["payrollSessionAmount"])(result.policy), result.policy.secondarySessionMinutes, result.currency);
            const billedSessions = result.secondaryMonthlySessions > 0 ? result.secondaryMonthlySessions : result.details.filter((detail)=>detail.cycle === "SECONDAIRE").length;
            const secondaryLabel = ` · ${billedSessions} séances du mois × ${secondaryRatesForLabel.ratePerSession}${result.secondaryWeeklySessions > 0 ? ` · ${result.secondaryWeeklySessions} séances/sem` : ""} · ${roundInternal(result.secondaryWeeklyPlannedMinutes)} min/sem · ${result.policy.secondarySessionMinutes} min/séance · ${result.employmentKind === "MATRICULE" ? `${result.policy.secondaryMatriculePrimePercent} % · ` : ""}${secondaryRatesForLabel.ratePerMinute.toFixed(3)} /min`;
            const secondaryWeeklyHours = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$teacher$2d$schedule$2d$load$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["teachingHoursFromMinutes"])(result.secondaryWeeklyPlannedMinutes, result.policy.secondarySessionMinutes);
            lines.unshift({
                payslipId: payslip.id,
                cycle: "SECONDAIRE",
                kind: "GROSS",
                occurredOn: undefined,
                sessionId: undefined,
                label: `${result.employmentKind === "MATRICULE" ? `Prime matriculé (${result.policy.secondaryMatriculePrimePercent} % du montant séance)` : "Secondaire à la séance (horaire)"}${secondaryLabel}`,
                sessions: billedSessions,
                minutes: secondaryMinutes,
                amount: secondaryGrossAmount,
                detail: {
                    weeklyPlannedMinutes: roundInternal(result.secondaryWeeklyPlannedMinutes),
                    weeklySessions: result.secondaryWeeklySessions,
                    hourUnitMinutes: result.policy.secondarySessionMinutes,
                    weeklyHours: secondaryWeeklyHours
                }
            });
        }
        if (personnelPayroll && personnelGross > 0) {
            const roleSuffix = input.personnelRoleLabel ? ` · ${input.personnelRoleLabel}` : "";
            const personnelDayLines = personnelPayroll.days.filter((detail)=>Boolean(detail.reason) || Boolean(detail.waived)).map((detail)=>{
                const snapshot = {
                    startTime: detail.startTime.toISOString(),
                    endTime: detail.endTime.toISOString(),
                    plannedMinutes: detail.durationMinutes,
                    lateMinutes: detail.lateMinutes,
                    earlyExitMinutes: detail.earlyExitMinutes,
                    lostMinutes: detail.lostMinutes,
                    checkIn: detail.checkIn?.toISOString() ?? null,
                    checkOut: detail.checkOut?.toISOString() ?? null,
                    status: detail.status,
                    className: detail.className,
                    courseName: detail.courseName,
                    graceMinutes: detail.graceMinutes,
                    reason: detail.reason,
                    sessionGross: detail.gross,
                    ...detail.lateWithinGrace ? {
                        lateWithinGrace: true
                    } : {},
                    ...detail.waived ? {
                        waived: true,
                        waivedAmount: detail.waivedAmount
                    } : {}
                };
                return {
                    payslipId: payslip.id,
                    cycle: undefined,
                    kind: detail.reason === "ABSENCE" ? "ABSENCE" : detail.reason === "LATE" ? "LATE" : detail.reason === "EARLY_EXIT" ? "EARLY_EXIT" : "GROSS",
                    occurredOn: detail.occurredOn,
                    sessionId: detail.sessionId,
                    label: `${detail.className} · ${detail.courseName}`,
                    sessions: 1,
                    minutes: detail.lostMinutes,
                    amount: detail.reason ? detail.deduction : 0,
                    detail: snapshot
                };
            });
            lines.push(...personnelDayLines);
            if (personnelPayroll.prime > 0) {
                lines.unshift({
                    payslipId: payslip.id,
                    cycle: undefined,
                    kind: "GROSS",
                    occurredOn: undefined,
                    sessionId: undefined,
                    label: `Prime personnel${roleSuffix} · ${personnelPayroll.weekdayCount} j · ${personnelPayroll.dayMinutes} min/j · ${personnelPayroll.ratePerDay} /j`,
                    sessions: personnelPayroll.weekdayCount,
                    minutes: personnelPayroll.weekdayCount * personnelPayroll.dayMinutes,
                    amount: personnelPayroll.prime
                });
            }
            if (personnelPayroll.gross > 0) {
                lines.unshift({
                    payslipId: payslip.id,
                    cycle: undefined,
                    kind: "GROSS",
                    occurredOn: undefined,
                    sessionId: undefined,
                    label: `Salaire brut personnel${roleSuffix} · ${personnelPayroll.weekdayCount} j · ${personnelPayroll.dayMinutes} min/j · ${personnelPayroll.ratePerDay} /j`,
                    sessions: personnelPayroll.weekdayCount,
                    minutes: personnelPayroll.weekdayCount * personnelPayroll.dayMinutes,
                    amount: personnelPayroll.gross
                });
            }
        }
        if (lines.length > 0) await tx.teacherPayslipLine.createMany({
            data: lines
        });
        const personnelId = input.personnelId ?? null;
        if (!teacherId && !personnelId) return payslip;
        const linked = await tx.salaryAdvanceInstallment.findMany({
            where: {
                payslipId: payslip.id
            },
            select: {
                advanceId: true
            }
        });
        if (linked.length > 0) {
            await tx.salaryAdvanceInstallment.updateMany({
                where: {
                    payslipId: payslip.id
                },
                data: {
                    status: "PLANNED",
                    payslipId: null,
                    deductedAt: null
                }
            });
            await tx.salaryAdvance.updateMany({
                where: {
                    id: {
                        in: [
                            ...new Set(linked.map((row)=>row.advanceId))
                        ]
                    },
                    status: "SETTLED"
                },
                data: {
                    status: "APPROVED"
                }
            });
        }
        const dueInstallments = await tx.salaryAdvanceInstallment.findMany({
            where: {
                status: "PLANNED",
                advance: {
                    branchId: input.branchId,
                    status: "APPROVED",
                    OR: [
                        ...teacherId ? [
                            {
                                teacherId
                            }
                        ] : [],
                        ...personnelId ? [
                            {
                                personnelId
                            }
                        ] : []
                    ]
                },
                OR: [
                    {
                        year: {
                            lt: result.year
                        }
                    },
                    {
                        AND: [
                            {
                                year: result.year
                            },
                            {
                                month: {
                                    lte: result.month
                                }
                            }
                        ]
                    }
                ]
            },
            include: {
                advance: {
                    select: {
                        id: true,
                        installmentCount: true
                    }
                }
            },
            orderBy: [
                {
                    year: "asc"
                },
                {
                    month: "asc"
                },
                {
                    sequence: "asc"
                }
            ]
        });
        let remainingNet = combined.net;
        const applied = [];
        for (const row of dueInstallments){
            if (row.amount <= 0) continue;
            if (remainingNet < row.amount) continue;
            remainingNet = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["roundCurrency"])(remainingNet - row.amount, result.currency);
            applied.push(row);
        }
        if (applied.length === 0) return payslip;
        const advanceLines = applied.map((row)=>({
                payslipId: payslip.id,
                kind: "ADVANCE",
                label: `Avance sur salaire · séance ${row.sequence}/${row.advance.installmentCount} · ${String(row.month).padStart(2, "0")}/${row.year}`,
                sessions: 1,
                minutes: 0,
                amount: row.amount,
                detail: {
                    advanceId: row.advance.id,
                    installmentId: row.id,
                    sequence: row.sequence,
                    installmentCount: row.advance.installmentCount,
                    plannedYear: row.year,
                    plannedMonth: row.month
                }
            }));
        await tx.teacherPayslipLine.createMany({
            data: advanceLines
        });
        const advanceDeductions = advanceLines.reduce((sum, line)=>sum + (line.amount ?? 0), 0);
        const settled = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["settlePayrollTotals"])(combined.gross, combined.deductions + advanceDeductions, result.currency);
        await tx.salaryAdvanceInstallment.updateMany({
            where: {
                id: {
                    in: applied.map((row)=>row.id)
                }
            },
            data: {
                status: "DEDUCTED",
                payslipId: payslip.id,
                deductedAt: new Date()
            }
        });
        const advanceIds = [
            ...new Set(applied.map((row)=>row.advance.id))
        ];
        for (const advanceId of advanceIds){
            const remaining = await tx.salaryAdvanceInstallment.count({
                where: {
                    advanceId,
                    status: {
                        not: "DEDUCTED"
                    }
                }
            });
            if (remaining === 0) {
                await tx.salaryAdvance.update({
                    where: {
                        id: advanceId
                    },
                    data: {
                        status: "SETTLED"
                    }
                });
            }
        }
        return tx.teacherPayslip.update({
            where: {
                id: payslip.id
            },
            data: {
                deductions: settled.deductions,
                net: settled.net
            }
        });
    });
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/payroll/teacher-payroll-notifications.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "isPayrollManagerAppNotification",
    ()=>isPayrollManagerAppNotification,
    "notifyTeacherPayrollImpact",
    ()=>notifyTeacherPayrollImpact
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/get-branch-manager-emails.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$payroll$2d$notification$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/send-payroll-notification-email.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/exchange-rate.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/payroll/primary-volume.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/payroll/session-rate.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payroll$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/payroll/teacher-payroll.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/timezone.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$payroll$2d$notification$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payroll$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$payroll$2d$notification$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payroll$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
;
;
function isPayrollManagerAppNotification(row) {
    if (row.type === "PAYROLL") {
        return row.title === "Paie enseignants générée" || row.title === "Paie du personnel générée";
    }
    if (row.type === "PAYROLL_DEDUCTION") {
        return row.title === "Impact paie enseignant" || row.title === "Impacts paie enseignants";
    }
    return false;
}
async function notifyTeacherPayrollImpact(input) {
    if (input.status !== "LATE" && input.status !== "ABSENT" && input.status !== "EARLY_EXIT") return;
    const [branch, attendance, policy, rates] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branch.findUnique({
            where: {
                id: input.branchId
            },
            select: {
                name: true
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teacherAttendance.findUnique({
            where: {
                teacherId_sessionId_branchId: {
                    teacherId: input.teacherId,
                    sessionId: input.sessionId,
                    branchId: input.branchId
                }
            },
            select: {
                checkIn: true,
                checkOut: true,
                earlyExit: true,
                absenceCase: {
                    select: {
                        status: true
                    }
                }
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branchPayrollPolicy.findUnique({
            where: {
                branchId: input.branchId
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].exchangeRate.findMany({
            where: {
                organizationId: input.organizationId,
                isActive: true
            },
            select: {
                id: true,
                fromCurrency: true,
                toCurrency: true,
                rate: true,
                isActive: true,
                isSelected: true
            }
        })
    ]);
    const session = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findFirst({
        where: {
            id: input.sessionId,
            branchId: input.branchId,
            teaching: {
                teacherId: input.teacherId
            }
        },
        select: {
            date: true,
            startTime: true,
            endTime: true,
            teaching: {
                select: {
                    classe: {
                        select: {
                            nameClasse: true,
                            cycle: true,
                            creneau: {
                                select: {
                                    durationCourse: true
                                }
                            }
                        }
                    },
                    cours: {
                        select: {
                            nameCours: true
                        }
                    }
                }
            }
        }
    });
    if (!branch || !session || !attendance) return;
    if (attendance.absenceCase?.status === "ACCEPTED") return;
    const cycleRaw = session.teaching.classe?.cycle;
    const cycle = cycleRaw === "PRIMAIRE" || cycleRaw === "MATERNELLE" || cycleRaw === "SECONDAIRE" ? cycleRaw : "SECONDAIRE";
    const creneauDuration = session.teaching.classe?.creneau?.durationCourse;
    const duration = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["contractualSessionMinutes"])(creneauDuration, cycle === "PRIMAIRE" ? policy?.primarySessionMinutes ?? 30 : cycle === "MATERNELLE" ? policy?.maternelleSessionMinutes ?? 30 : policy?.secondarySessionMinutes ?? 45, cycle === "SECONDAIRE" ? 45 : 30);
    const grace = policy?.lateGraceMinutes ?? 5;
    const rawLate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["rawLateMinutes"])(attendance.checkIn, session.startTime);
    const lost = input.status === "ABSENT" ? duration : Math.min(duration, (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["billableLateMinutes"])(attendance.checkIn ? rawLate : input.status === "LATE" ? duration : 0, grace) + (attendance.earlyExit && attendance.checkOut ? Math.max(0, (session.endTime.getTime() - attendance.checkOut.getTime()) / 60000) : 0));
    const lateWithinGrace = input.status === "LATE" && lost <= 0;
    if (lost <= 0 && !lateWithinGrace) return;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPayrollWeekendDate"])(session.date)) return;
    const currency = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getBaseCurrency"])(rates);
    const teacher = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teacher.findUnique({
        where: {
            id: input.teacherId
        },
        select: {
            employmentKind: true,
            branchMember: {
                select: {
                    member: {
                        select: {
                            user: {
                                select: {
                                    id: true,
                                    name: true,
                                    prenom: true,
                                    postnom: true,
                                    email: true,
                                    telephone: true
                                }
                            }
                        }
                    }
                }
            }
        }
    });
    const user = teacher?.branchMember?.member?.user;
    if (!user) return;
    let estimate;
    if (cycle === "SECONDAIRE") {
        const sessionAmount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["payrollSessionAmount"])({
            secondaryNonMatriculeSessionRate: policy?.secondaryNonMatriculeSessionRate,
            secondaryHourlyRate: policy?.secondaryHourlyRate
        });
        const sessionGross = teacher.employmentKind === "MATRICULE" ? sessionAmount * ((policy?.secondaryMatriculePrimePercent ?? 30) / 100) : sessionAmount;
        estimate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sessionLossAmount"])(sessionGross, lost, duration, currency);
    } else {
        const isMaternelle = cycle === "MATERNELLE";
        const forfait = isMaternelle ? teacher.employmentKind === "MATRICULE" ? policy?.maternelleMatriculeMonthly ?? 100000 : policy?.maternelleNonMatriculeMonthly ?? 100000 : teacher.employmentKind === "MATRICULE" ? policy?.primaryMatriculeMonthly ?? 15000 : policy?.primaryNonMatriculeMonthly ?? 70000;
        const fallbackMinutes = isMaternelle ? policy?.maternelleSessionMinutes ?? 30 : policy?.primarySessionMinutes ?? 30;
        const weekly = isMaternelle ? await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payroll$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadTeacherWeeklyVolume"])({
            branchId: input.branchId,
            teacherId: input.teacherId,
            cycle: "MATERNELLE",
            fallbackMinutes
        }) : await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payroll$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadPrimaryWeeklyVolume"])({
            branchId: input.branchId,
            teacherId: input.teacherId,
            fallbackMinutes
        });
        const monthlyMinutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["monthlyMinutesFromWeeklyVolume"])(weekly, session.date.getUTCFullYear(), session.date.getUTCMonth() + 1);
        const sessionGross = monthlyMinutes > 0 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sessionGrossFromRate"])(forfait / monthlyMinutes, duration, currency) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["roundCurrency"])(forfait, currency);
        estimate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sessionLossAmount"])(sessionGross, lost, duration, currency);
    }
    estimate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["roundCurrency"])(estimate, currency);
    const contextLabel = `${session.teaching.classe?.nameClasse ?? "Classe"} · ${session.teaching.cours.nameCours}`;
    const year = session.date.getUTCFullYear();
    const month = session.date.getUTCMonth() + 1;
    const payslip = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teacherPayslip.findFirst({
        where: {
            branchId: input.branchId,
            teacherId: input.teacherId,
            year,
            month
        },
        orderBy: {
            updatedAt: "desc"
        },
        select: {
            id: true
        }
    });
    const listHref = `/admin/organizations/${input.organizationId}/branches/${input.branchId}/paie-enseignants`;
    const teacherHref = payslip ? `${listHref}/${payslip.id}` : listHref;
    const alreadyNotified = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].appNotification.findFirst({
        where: {
            userId: user.id,
            branchId: input.branchId,
            type: "PAYROLL_DEDUCTION",
            href: teacherHref,
            createdAt: {
                gte: new Date(Date.now() - 5 * 60 * 1000)
            }
        },
        select: {
            id: true
        }
    });
    if (alreadyNotified) return;
    const body = lateWithinGrace ? `${contextLabel} · retard de ${Math.round(rawLate * 10) / 10} min (franchise ${grace} min, retenue 0) · signalé au bulletin.` : `${contextLabel} · retenue estimée : ${estimate} ${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CURRENCY_LABELS"][currency]} · le montant définitif figure sur le bulletin du mois.`;
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].appNotification.create({
        data: {
            branchId: input.branchId,
            organizationId: input.organizationId,
            userId: user.id,
            type: "PAYROLL_DEDUCTION",
            title: input.status === "ABSENT" ? "Absence avec impact paie" : input.status === "EARLY_EXIT" ? "Sortie anticipée avec impact paie" : lateWithinGrace ? "Retard signalé (franchise)" : "Retard avec impact paie",
            body,
            href: teacherHref
        }
    });
    const owners = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getBranchPayrollOwners"])({
        branchId: input.branchId,
        organizationId: input.organizationId
    });
    const todayStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["startOfTodayParis"])();
    for (const owner of owners.filter((r)=>r.userId !== user.id)){
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].appNotification.findFirst({
            where: {
                userId: owner.userId,
                branchId: input.branchId,
                type: "PAYROLL_DEDUCTION",
                readAt: null,
                createdAt: {
                    gte: todayStart
                }
            },
            select: {
                id: true,
                body: true
            },
            orderBy: {
                createdAt: "desc"
            }
        });
        if (existing) {
            const countMatch = existing.body.match(/^(\d+) impact/);
            const currentCount = countMatch ? parseInt(countMatch[1], 10) : 1;
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].appNotification.update({
                where: {
                    id: existing.id
                },
                data: {
                    title: "Impacts paie enseignants",
                    body: `${currentCount + 1} impacts paie détectés aujourd'hui`
                }
            });
        } else {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].appNotification.create({
                data: {
                    branchId: input.branchId,
                    organizationId: input.organizationId,
                    userId: owner.userId,
                    type: "PAYROLL_DEDUCTION",
                    title: "Impact paie enseignant",
                    body: `${user.name} · ${body}`,
                    href: listHref
                }
            });
        }
    }
    if (policy?.notifyByEmail !== false && estimate > 0) {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$payroll$2d$notification$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendPayrollDeductionEmail"])({
            to: user.email,
            phone: user.telephone,
            recipientName: [
                user.prenom,
                user.name,
                user.postnom
            ].filter(Boolean).join(" "),
            branchName: branch.name,
            contextLabel,
            occurredOn: session.date,
            status: input.status === "ABSENT" ? "ABSENT" : input.status === "EARLY_EXIT" ? "EARLY_EXIT" : "LATE",
            deduction: estimate,
            currency: currency,
            graceMinutes: grace,
            cycle,
            organizationId: input.organizationId,
            branchId: input.branchId
        }).catch((error)=>{
            console.error("PAYROLL_EMAIL_ERROR", error);
        });
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/absence-justification-shared.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Nombre max d'images de preuve pour une justification d'absence. */ __turbopack_context__.s([
    "MAX_ABSENCE_JUSTIFICATION_IMAGES",
    ()=>MAX_ABSENCE_JUSTIFICATION_IMAGES
]);
const MAX_ABSENCE_JUSTIFICATION_IMAGES = 5;
}),
"[project]/lib/attendance-absence.ts [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "ABSENCE_GRACE_MINUTES",
    ()=>ABSENCE_GRACE_MINUTES,
    "afterPersonnelAttendanceWrite",
    ()=>afterPersonnelAttendanceWrite,
    "afterStudentAttendanceWrite",
    ()=>afterStudentAttendanceWrite,
    "afterTeacherAttendanceWrite",
    ()=>afterTeacherAttendanceWrite,
    "countUnreadAppNotifications",
    ()=>countUnreadAppNotifications,
    "countUnreadMessageNotifications",
    ()=>countUnreadMessageNotifications,
    "ensureTeacherAttendanceAbsenceCase",
    ()=>ensureTeacherAttendanceAbsenceCase,
    "getAbsenceCaseForUser",
    ()=>getAbsenceCaseForUser,
    "listMyAbsenceCases",
    ()=>listMyAbsenceCases,
    "listPendingAbsenceReviews",
    ()=>listPendingAbsenceReviews,
    "listStudentAbsenceCases",
    ()=>listStudentAbsenceCases,
    "listUnreadAppNotifications",
    ()=>listUnreadAppNotifications,
    "markAppNotificationRead",
    ()=>markAppNotificationRead,
    "resolveAbsenceIfPresent",
    ()=>resolveAbsenceIfPresent,
    "reviewAbsenceJustification",
    ()=>reviewAbsenceJustification,
    "signalEndedAbsencesForAllBranches",
    ()=>signalEndedAbsencesForAllBranches,
    "signalEndedAbsencesForBranch",
    ()=>signalEndedAbsencesForBranch,
    "signalEndedAbsencesForBranchDebounced",
    ()=>signalEndedAbsencesForBranchDebounced,
    "submitAbsenceJustification",
    ()=>submitAbsenceJustification,
    "syncPersonnelAttendanceAbsence",
    ()=>syncPersonnelAttendanceAbsence,
    "syncStudentAttendanceAbsence",
    ()=>syncStudentAttendanceAbsence,
    "syncTeacherAttendanceAbsence",
    ()=>syncTeacherAttendanceAbsence
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$deliverable$2d$mailbox$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/deliverable-mailbox.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/get-branch-manager-emails.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$absence$2d$notification$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/send-absence-notification-email.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/attendance-teacher-session.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$schedule$2d$label$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/attendance-schedule-label.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-closed-days.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payroll$2d$notifications$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/payroll/teacher-payroll-notifications.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/timezone.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/client.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/enums.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$absence$2d$justification$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/absence-justification-shared.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$absence$2d$notification$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payroll$2d$notifications$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$absence$2d$notification$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payroll$2d$notifications$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
const ABSENCE_GRACE_MINUTES = 15;
const DASHBOARD_SIGNAL_INTERVAL_MS = 2 * 60 * 1000;
const lastSignalByBranch = new Map();
const DAY_BY_WEEKDAY = {
    0: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Day"].Dimanche,
    1: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Day"].Lundi,
    2: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Day"].Mardi,
    3: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Day"].Mercredi,
    4: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Day"].Jeudi,
    5: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Day"].Vendredi,
    6: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Day"].Samedi
};
const userContactSelect = {
    id: true,
    email: true,
    telephone: true,
    name: true,
    prenom: true,
    postnom: true
};
const absenceCaseViewInclude = {
    user: {
        select: userContactSelect
    },
    reviewedBy: {
        select: userContactSelect
    }
};
function formatPersonName(user) {
    if (!user) return "Utilisateur";
    return [
        user.prenom,
        user.name,
        user.postnom
    ].filter(Boolean).join(" ").trim() || user.name || "Utilisateur";
}
function subjectLabel(type) {
    if (type === "TEACHER") return "Enseignant";
    if (type === "PERSONNEL") return "Personnel";
    return "Élève";
}
function isDeliverableEmail(email) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$deliverable$2d$mailbox$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isDeliverableMailbox"])(email);
}
async function getParentContactForStudent(studentId) {
    if (!studentId) return null;
    const student = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].student.findUnique({
        where: {
            id: studentId
        },
        select: {
            parent: {
                select: {
                    branchMember: {
                        select: {
                            member: {
                                select: {
                                    user: {
                                        select: userContactSelect
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    });
    return student?.parent?.branchMember?.member?.user ?? null;
}
async function getStudentIdsForParentUser(userId) {
    const parents = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].parent.findMany({
        where: {
            branchMember: {
                member: {
                    userId
                }
            }
        },
        select: {
            students: {
                select: {
                    id: true
                }
            }
        }
    });
    return parents.flatMap((parent)=>parent.students.map((student)=>student.id));
}
async function resolveAbsenceSubjectMail(params) {
    if (params.subjectType === "STUDENT") {
        const parent = await getParentContactForStudent(params.studentId);
        if (parent) {
            const parentEmail = isDeliverableEmail(parent.email) ? parent.email : null;
            const parentPhone = parent.telephone?.trim() || null;
            if (parentEmail || parentPhone) {
                return {
                    to: parentEmail,
                    phone: parentPhone,
                    recipientName: formatPersonName(parent),
                    audience: "parent",
                    parentUserId: parent.id
                };
            }
            return {
                to: params.subjectUser.email,
                phone: params.subjectUser.telephone,
                recipientName: formatPersonName(params.subjectUser),
                audience: "subject",
                parentUserId: parent.id
            };
        }
    }
    return {
        to: params.subjectUser.email,
        phone: params.subjectUser.telephone,
        recipientName: formatPersonName(params.subjectUser),
        audience: "subject",
        parentUserId: null
    };
}
async function notifyAbsenceAudienceInApp(params) {
    const userIds = new Set([
        params.subjectUserId
    ]);
    if (params.parentUserId) userIds.add(params.parentUserId);
    await Promise.all(Array.from(userIds).map((userId)=>createAppNotification({
            branchId: params.caseRow.branchId,
            userId,
            type: params.type,
            title: params.title,
            body: params.body,
            absenceCaseId: params.caseRow.id
        })));
}
function isPresentLike(status, checkIn) {
    return status === "PRESENT" || status === "LATE" || Boolean(checkIn);
}
async function getBranchContact(branchId) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branch.findUnique({
        where: {
            id: branchId
        },
        select: {
            id: true,
            name: true,
            organizationId: true
        }
    });
}
async function createAppNotification(input) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].appNotification.create({
        data: input
    });
}
async function markRelatedNotificationsRead(params) {
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].appNotification.updateMany({
        where: {
            absenceCaseId: params.absenceCaseId,
            userId: params.userId,
            readAt: null,
            ...params.types ? {
                type: {
                    in: params.types
                }
            } : {}
        },
        data: {
            readAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()
        }
    });
}
async function notifyAbsenceOpened(params) {
    const personName = formatPersonName(params.user);
    const mail = await resolveAbsenceSubjectMail({
        subjectType: params.caseRow.subjectType,
        studentId: params.caseRow.studentId,
        subjectUser: params.user
    });
    await notifyAbsenceAudienceInApp({
        caseRow: params.caseRow,
        subjectUserId: params.user.id,
        parentUserId: mail.parentUserId,
        type: "ABSENCE",
        title: "Absence signalée",
        body: `${params.caseRow.contextLabel} — cliquez pour justifier.`
    });
    void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$absence$2d$notification$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendAbsenceLifecycleEmail"])({
        kind: "absence",
        to: mail.to,
        phone: mail.phone,
        recipientName: mail.recipientName,
        audience: mail.audience,
        personName,
        branchName: params.branchName,
        contextLabel: params.caseRow.contextLabel,
        occurredOn: params.caseRow.occurredOn,
        subjectLabel: subjectLabel(params.caseRow.subjectType),
        subjectType: params.caseRow.subjectType,
        organizationId: params.caseRow.organizationId,
        branchId: params.caseRow.branchId
    });
}
async function notifyJustificationToReviewers(params) {
    const reviewers = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getBranchAbsenceReviewers"])({
        branchId: params.caseRow.branchId,
        organizationId: params.organizationId
    });
    await Promise.all(reviewers.map(async (reviewer)=>{
        await createAppNotification({
            branchId: params.caseRow.branchId,
            userId: reviewer.userId,
            type: "JUSTIFICATION_SUBMITTED",
            title: "Justification d'absence à examiner",
            body: `${params.personName} · ${params.caseRow.contextLabel}`,
            absenceCaseId: params.caseRow.id
        });
        void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$absence$2d$notification$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendAbsenceLifecycleEmail"])({
            kind: "justification_received",
            to: reviewer.email,
            phone: reviewer.telephone,
            recipientName: reviewer.name,
            personName: params.personName,
            branchName: params.branchName,
            contextLabel: params.caseRow.contextLabel,
            occurredOn: params.caseRow.occurredOn,
            subjectLabel: subjectLabel(params.caseRow.subjectType),
            subjectType: params.caseRow.subjectType,
            justification: params.caseRow.justification,
            organizationId: params.organizationId,
            branchId: params.caseRow.branchId
        });
    }));
}
async function openAbsenceCase(input) {
    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].absenceCase.findUnique({
        where: {
            branchId_sourceKey: {
                branchId: input.branchId,
                sourceKey: input.sourceKey
            }
        }
    });
    if (existing) {
        if (existing.status === "CLEARED" || existing.status === "ACCEPTED") {
            return existing;
        }
        if (!existing.absenceNotifiedAt) {
            const branch = await getBranchContact(input.branchId);
            if (branch) {
                await notifyAbsenceOpened({
                    caseRow: existing,
                    user: input.user,
                    branchName: branch.name
                });
                return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].absenceCase.update({
                    where: {
                        id: existing.id
                    },
                    data: {
                        absenceNotifiedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()
                    }
                });
            }
        }
        return existing;
    }
    try {
        const created = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].absenceCase.create({
            data: {
                branchId: input.branchId,
                organizationId: input.organizationId,
                userId: input.user.id,
                subjectType: input.subjectType,
                sourceKey: input.sourceKey,
                occurredOn: input.occurredOn,
                contextLabel: input.contextLabel,
                studentId: input.studentId,
                teacherId: input.teacherId,
                personnelId: input.personnelId,
                sessionId: input.sessionId,
                studentAttendanceId: input.studentAttendanceId,
                teacherAttendanceId: input.teacherAttendanceId,
                personnelAttendanceId: input.personnelAttendanceId,
                absenceNotifiedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()
            }
        });
        const branch = await getBranchContact(input.branchId);
        if (branch) {
            await notifyAbsenceOpened({
                caseRow: created,
                user: input.user,
                branchName: branch.name
            });
        }
        return created;
    } catch (error) {
        const code = error.code;
        if (code === "P2002") {
            return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].absenceCase.findUnique({
                where: {
                    branchId_sourceKey: {
                        branchId: input.branchId,
                        sourceKey: input.sourceKey
                    }
                }
            });
        }
        throw error;
    }
}
async function resolveAbsenceIfPresent(params) {
    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].absenceCase.findUnique({
        where: {
            branchId_sourceKey: {
                branchId: params.branchId,
                sourceKey: params.sourceKey
            }
        }
    });
    if (!existing) return null;
    if (existing.status === "ACCEPTED" || existing.status === "CLEARED" || existing.status === "REJECTED") {
        return existing;
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].absenceCase.update({
        where: {
            id: existing.id
        },
        data: {
            status: "CLEARED",
            reviewedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()
        }
    });
}
async function syncStudentAttendanceAbsence(params) {
    const sourceKey = `student:${params.sessionId}:${params.studentId}`;
    if (isPresentLike(params.status, params.checkIn) || params.status === "EXCUSED") {
        return resolveAbsenceIfPresent({
            branchId: params.branchId,
            sourceKey
        });
    }
    if (params.status !== "ABSENT") return null;
    return openAbsenceCase({
        branchId: params.branchId,
        organizationId: params.organizationId,
        user: params.user,
        subjectType: "STUDENT",
        sourceKey,
        occurredOn: params.occurredOn,
        contextLabel: params.contextLabel,
        studentId: params.studentId,
        sessionId: params.sessionId,
        studentAttendanceId: params.attendanceId
    });
}
async function syncTeacherAttendanceAbsence(params) {
    const sourceKey = `teacher:${params.sessionId}:${params.teacherId}`;
    if (isPresentLike(params.status, params.checkIn) || params.status === "EXCUSED") {
        return resolveAbsenceIfPresent({
            branchId: params.branchId,
            sourceKey
        });
    }
    if (params.status !== "ABSENT") return null;
    const result = await openAbsenceCase({
        branchId: params.branchId,
        organizationId: params.organizationId,
        user: params.user,
        subjectType: "TEACHER",
        sourceKey,
        occurredOn: params.occurredOn,
        contextLabel: params.contextLabel,
        teacherId: params.teacherId,
        sessionId: params.sessionId,
        teacherAttendanceId: params.attendanceId
    });
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payroll$2d$notifications$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notifyTeacherPayrollImpact"])({
        branchId: params.branchId,
        organizationId: params.organizationId,
        teacherId: params.teacherId,
        sessionId: params.sessionId,
        status: "ABSENT"
    });
    return result;
}
async function syncPersonnelAttendanceAbsence(params) {
    const dayKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["startOfTodayParis"])(params.date).toISOString().slice(0, 10);
    const sourceKey = `personnel:${dayKey}:${params.personnelId}`;
    if (isPresentLike(params.status, params.checkIn) || params.status === "EXCUSED") {
        return resolveAbsenceIfPresent({
            branchId: params.branchId,
            sourceKey
        });
    }
    if (params.status !== "ABSENT") return null;
    return openAbsenceCase({
        branchId: params.branchId,
        organizationId: params.organizationId,
        user: params.user,
        subjectType: "PERSONNEL",
        sourceKey,
        occurredOn: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["startOfTodayParis"])(params.date),
        contextLabel: "Présence journalière",
        personnelId: params.personnelId,
        personnelAttendanceId: params.attendanceId
    });
}
async function loadStudentUser(studentId, branchId) {
    const student = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].student.findFirst({
        where: {
            id: studentId,
            branchMember: {
                branchId
            }
        },
        select: {
            id: true,
            branchMember: {
                select: {
                    member: {
                        select: {
                            user: {
                                select: userContactSelect
                            }
                        }
                    }
                }
            }
        }
    });
    return student?.branchMember?.member?.user ?? null;
}
async function loadTeacherUser(teacherId, branchId) {
    const teacher = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teacher.findFirst({
        where: {
            id: teacherId,
            branchMember: {
                branchId
            }
        },
        select: {
            id: true,
            branchMember: {
                select: {
                    member: {
                        select: {
                            user: {
                                select: userContactSelect
                            }
                        }
                    }
                }
            }
        }
    });
    return teacher?.branchMember?.member?.user ?? null;
}
async function loadPersonnelUser(personnelId, branchId) {
    const personnel = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].personnel.findFirst({
        where: {
            id: personnelId,
            branchMember: {
                branchId
            }
        },
        select: {
            id: true,
            branchMember: {
                select: {
                    member: {
                        select: {
                            user: {
                                select: userContactSelect
                            }
                        }
                    }
                }
            }
        }
    });
    return personnel?.branchMember?.member?.user ?? null;
}
async function signalEndedSessionAbsences(branchId, options) {
    const skipStudents = Boolean(options?.skipStudents);
    const skipTeachers = Boolean(options?.skipTeachers);
    if (skipStudents && skipTeachers) return 0;
    const now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])();
    const today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["startOfTodayParis"])(now);
    const currentMinutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toMinutes"])(now);
    const weekday = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getParisWeekday"])(now);
    const day = DAY_BY_WEEKDAY[weekday];
    const courseDurationMinutes = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getBranchCourseDurationMinutes"])(branchId);
    const branch = await getBranchContact(branchId);
    if (!branch) return 0;
    const schedules = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].schedule.findMany({
        where: {
            day,
            isArchived: false,
            teaching: {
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
                ],
                schoolYear: {
                    branchId,
                    isCurrentYear: true
                }
            }
        },
        include: {
            teaching: {
                include: {
                    cours: {
                        select: {
                            nameCours: true
                        }
                    },
                    classe: {
                        select: {
                            id: true,
                            codeClasse: true,
                            nameClasse: true,
                            creneau: {
                                select: {
                                    startTime: true,
                                    endTime: true
                                }
                            }
                        }
                    }
                }
            }
        }
    });
    let created = 0;
    const dayLevelTeacherIds = new Set();
    const firstScheduleByClasse = new Map();
    for (const schedule of schedules){
        const classeId = schedule.teaching?.classeId;
        if (!classeId || !schedule.hour) continue;
        const startMinutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(schedule.hour);
        const existing = firstScheduleByClasse.get(classeId);
        if (!existing || startMinutes < existing.startMinutes) {
            firstScheduleByClasse.set(classeId, {
                id: schedule.id,
                startMinutes
            });
        }
    }
    const blockByScheduleId = new Map();
    {
        const slots = schedules.filter((row)=>Boolean(row.teachingId && row.hour)).map((row)=>({
                teachingId: row.teachingId,
                scheduleId: row.id,
                startMinutes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(row.hour)
            }));
        for (const block of (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["groupConsecutiveScheduleBlocks"])(slots, courseDurationMinutes)){
            for (const scheduleId of block.scheduleIds){
                blockByScheduleId.set(scheduleId, block);
            }
        }
    }
    const studentsPresentToday = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].studentAttendance.findMany({
        where: {
            branchId,
            checkIn: {
                not: null
            },
            session: {
                date: today
            }
        },
        select: {
            studentId: true
        }
    });
    const presentStudentIds = new Set(studentsPresentToday.map((row)=>row.studentId));
    for (const schedule of schedules){
        if (!schedule.teachingId || !schedule.hour || !schedule.teaching) continue;
        const block = blockByScheduleId.get(schedule.id) ?? {
            teachingId: schedule.teachingId,
            scheduleIds: [
                schedule.id
            ],
            startMinutes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(schedule.hour),
            endMinutes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(schedule.hour) + courseDurationMinutes,
            durationMinutes: courseDurationMinutes,
            firstScheduleId: schedule.id
        };
        const isBlockHead = block.firstScheduleId === schedule.id;
        const blockEnded = currentMinutes > block.endMinutes + ABSENCE_GRACE_MINUTES;
        const contextLabel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$schedule$2d$label$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatExpectedSessionLabel"])(schedule.hour, schedule.teaching, block.durationMinutes > courseDurationMinutes ? new Date(new Date(schedule.hour).getTime() + block.durationMinutes * 60 * 1000) : null);
        const teacherId = schedule.teaching.teacherId;
        if (teacherId && !skipTeachers && isBlockHead && blockEnded) {
            const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ensureAttendanceSessionForSchedule"])(schedule.teachingId, schedule.id, branchId, courseDurationMinutes, {
                requireCheckInWindow: false
            });
            if (session) {
                if (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["teacherUsesDayLevelPunch"])(teacherId, branchId, now)) {
                    dayLevelTeacherIds.add(teacherId);
                } else {
                    const existingTeacher = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teacherAttendance.findUnique({
                        where: {
                            teacherId_sessionId_branchId: {
                                teacherId,
                                sessionId: session.id,
                                branchId
                            }
                        }
                    });
                    if (!existingTeacher || existingTeacher.status === "ABSENT" && !existingTeacher.checkIn) {
                        const attendance = existingTeacher ?? await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teacherAttendance.create({
                            data: {
                                teacherId,
                                sessionId: session.id,
                                status: "ABSENT",
                                date: today,
                                branchId
                            }
                        });
                        const user = await loadTeacherUser(teacherId, branchId);
                        if (user) {
                            await syncTeacherAttendanceAbsence({
                                branchId,
                                organizationId: branch.organizationId,
                                teacherId,
                                sessionId: session.id,
                                attendanceId: attendance.id,
                                status: "ABSENT",
                                contextLabel,
                                occurredOn: today,
                                user
                            });
                            created += 1;
                        }
                    }
                }
            }
        }
        if (skipStudents) continue;
        const classeId = schedule.teaching.classeId;
        if (!classeId) continue;
        if (firstScheduleByClasse.get(classeId)?.id !== schedule.id) continue;
        const creneauEnd = schedule.teaching.classe?.creneau?.endTime;
        if (creneauEnd) {
            const vacationEnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(creneauEnd);
            if (currentMinutes <= vacationEnd + ABSENCE_GRACE_MINUTES) continue;
        } else if (!blockEnded) {
            continue;
        }
        const studentSession = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ensureAttendanceSessionForSchedule"])(schedule.teachingId, schedule.id, branchId, courseDurationMinutes, {
            requireCheckInWindow: false
        });
        if (!studentSession) continue;
        const enrollments = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].classEnrollment.findMany({
            where: {
                classeId,
                branchId,
                statusEnrollment: {
                    not: false
                },
                schoolYear: {
                    branchId,
                    isCurrentYear: true
                }
            },
            select: {
                studentId: true,
                student: {
                    select: {
                        branchMember: {
                            select: {
                                member: {
                                    select: {
                                        user: {
                                            select: userContactSelect
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });
        const existingStudentRows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].studentAttendance.findMany({
            where: {
                sessionId: studentSession.id,
                branchId
            },
            select: {
                studentId: true,
                status: true,
                checkIn: true,
                id: true
            }
        });
        const byStudentId = new Map(existingStudentRows.map((row)=>[
                row.studentId,
                row
            ]));
        for (const enrollment of enrollments){
            if (presentStudentIds.has(enrollment.studentId)) continue;
            const existing = byStudentId.get(enrollment.studentId);
            if (existing && isPresentLike(existing.status, existing.checkIn)) continue;
            if (existing?.status === "EXCUSED") continue;
            const attendance = existing ?? await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].studentAttendance.create({
                data: {
                    studentId: enrollment.studentId,
                    sessionId: studentSession.id,
                    status: "ABSENT",
                    branchId
                }
            });
            const user = enrollment.student?.branchMember?.member?.user;
            if (!user) continue;
            await syncStudentAttendanceAbsence({
                branchId,
                organizationId: branch.organizationId,
                studentId: enrollment.studentId,
                sessionId: studentSession.id,
                attendanceId: attendance.id,
                status: "ABSENT",
                contextLabel,
                occurredOn: today,
                user
            });
            created += 1;
        }
    }
    if (!skipTeachers) {
        // Enseignants déjà pointés aujourd'hui : une requête au lieu d'une par enseignant.
        const teacherIdsToCheck = Array.from(dayLevelTeacherIds);
        const punchedTeacherIds = new Set(teacherIdsToCheck.length > 0 ? (await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teacherAttendance.findMany({
            where: {
                branchId,
                teacherId: {
                    in: teacherIdsToCheck
                },
                date: today,
                checkIn: {
                    not: null
                }
            },
            select: {
                teacherId: true
            },
            distinct: [
                "teacherId"
            ]
        })).map((row)=>row.teacherId) : []);
        for (const teacherId of dayLevelTeacherIds){
            if (punchedTeacherIds.has(teacherId)) continue;
            const creneauEnd = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getTeacherDayCreneauEnd"])(teacherId, branchId, now);
            if (creneauEnd) {
                if (currentMinutes <= (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(creneauEnd) + ABSENCE_GRACE_MINUTES) {
                    continue;
                }
            }
            const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["findTeacherDayArrivalSession"])(teacherId, branchId);
            if (!session) continue;
            const existingTeacher = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teacherAttendance.findUnique({
                where: {
                    teacherId_sessionId_branchId: {
                        teacherId,
                        sessionId: session.id,
                        branchId
                    }
                }
            });
            if (existingTeacher?.checkIn) continue;
            if (existingTeacher?.status === "EXCUSED") continue;
            const attendance = existingTeacher ?? await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teacherAttendance.create({
                data: {
                    teacherId,
                    sessionId: session.id,
                    status: "ABSENT",
                    date: today,
                    branchId
                }
            });
            const user = await loadTeacherUser(teacherId, branchId);
            if (!user) continue;
            await syncTeacherAttendanceAbsence({
                branchId,
                organizationId: branch.organizationId,
                teacherId,
                sessionId: session.id,
                attendanceId: attendance.id,
                status: "ABSENT",
                contextLabel: "Vacation du jour",
                occurredOn: today,
                user
            });
            created += 1;
        }
    }
    return created;
}
async function signalPersonnelDayAbsences(branchId) {
    const now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])();
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getParisWeekday"])(now) === 0) return 0;
    const currentMinutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toMinutes"])(now);
    const creneaux = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].creneau.findMany({
        where: {
            branchId,
            isArchived: false
        },
        select: {
            endTime: true
        }
    });
    const lastEnd = creneaux.length > 0 ? Math.max(...creneaux.map((row)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(row.endTime))) : 16 * 60;
    if (currentMinutes <= lastEnd + ABSENCE_GRACE_MINUTES) return 0;
    const branch = await getBranchContact(branchId);
    if (!branch) return 0;
    const today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["startOfTodayParis"])(now);
    const personnelRows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].personnel.findMany({
        where: {
            branchMember: {
                branchId,
                member: {
                    isArchived: false,
                    organizationId: branch.organizationId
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
                                select: userContactSelect
                            }
                        }
                    }
                }
            }
        }
    });
    // Pointages du jour en une requête (évite une lecture par membre du personnel).
    const existingPersonnelRows = personnelRows.length > 0 ? await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].personnelAttendance.findMany({
        where: {
            branchId,
            date: today,
            personnelId: {
                in: personnelRows.map((row)=>row.id)
            }
        }
    }) : [];
    const existingByPersonnelId = new Map(existingPersonnelRows.map((row)=>[
            row.personnelId,
            row
        ]));
    let created = 0;
    for (const row of personnelRows){
        const existing = existingByPersonnelId.get(row.id) ?? null;
        if (existing && isPresentLike(existing.status, existing.checkIn)) continue;
        if (existing?.status === "EXCUSED") continue;
        const attendance = existing ?? await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].personnelAttendance.create({
            data: {
                personnelId: row.id,
                date: today,
                status: "ABSENT",
                branchId
            }
        });
        const user = row.branchMember?.member?.user;
        if (!user) continue;
        await syncPersonnelAttendanceAbsence({
            branchId,
            organizationId: branch.organizationId,
            personnelId: row.id,
            attendanceId: attendance.id,
            date: today,
            status: "ABSENT",
            user
        });
        created += 1;
    }
    return created;
}
async function signalEndedAbsencesForBranch(branchId) {
    const [studentsClosed, teachersClosed, personnelClosed] = await Promise.all([
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isBranchClosedOn"])(branchId, undefined, "students"),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isBranchClosedOn"])(branchId, undefined, "teachers"),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isBranchClosedOn"])(branchId, undefined, "personnel")
    ]);
    if (studentsClosed && teachersClosed && personnelClosed) {
        return {
            created: 0
        };
    }
    const [sessions, personnel] = await Promise.all([
        studentsClosed && teachersClosed ? Promise.resolve(0) : signalEndedSessionAbsences(branchId, {
            skipStudents: studentsClosed,
            skipTeachers: teachersClosed
        }),
        personnelClosed ? Promise.resolve(0) : signalPersonnelDayAbsences(branchId)
    ]);
    return {
        created: sessions + personnel
    };
}
async function signalEndedAbsencesForBranchDebounced(branchId) {
    const last = lastSignalByBranch.get(branchId) ?? 0;
    if (Date.now() - last < DASHBOARD_SIGNAL_INTERVAL_MS) {
        return {
            created: 0,
            skipped: true
        };
    }
    lastSignalByBranch.set(branchId, Date.now());
    const result = await signalEndedAbsencesForBranch(branchId);
    return {
        ...result,
        skipped: false
    };
}
async function signalEndedAbsencesForAllBranches() {
    const branches = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branch.findMany({
        where: {
            isActive: true
        },
        select: {
            id: true
        }
    });
    let created = 0;
    for (const branch of branches){
        const result = await signalEndedAbsencesForBranch(branch.id);
        created += result.created;
    }
    return {
        created,
        branches: branches.length
    };
}
async function ensureTeacherAttendanceAbsenceCase(params) {
    const attendance = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teacherAttendance.findFirst({
        where: {
            id: params.attendanceId,
            branchId: params.branchId
        },
        include: {
            absenceCase: {
                include: absenceCaseViewInclude
            },
            session: {
                include: {
                    teaching: {
                        include: {
                            cours: {
                                select: {
                                    nameCours: true
                                }
                            },
                            classe: {
                                select: {
                                    nameClasse: true,
                                    codeClasse: true
                                }
                            }
                        }
                    }
                }
            },
            teacher: {
                select: {
                    branchMember: {
                        select: {
                            member: {
                                select: {
                                    userId: true,
                                    user: {
                                        select: userContactSelect
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    });
    if (!attendance) throw new Error("Présence introuvable.");
    const ownerUserId = attendance.teacher.branchMember?.member?.userId;
    const isSelf = ownerUserId === params.userId;
    if (!isSelf && !params.canManageTeachers) {
        throw new Error("Vous n'êtes pas habilité à justifier cette absence.");
    }
    if (attendance.absenceCase) {
        return toView(attendance.absenceCase);
    }
    if (attendance.status !== "ABSENT") {
        throw new Error("Seules les absences peuvent être justifiées.");
    }
    const user = attendance.teacher.branchMember?.member?.user;
    if (!user) throw new Error("Compte enseignant introuvable.");
    await syncTeacherAttendanceAbsence({
        branchId: params.branchId,
        organizationId: params.organizationId,
        teacherId: attendance.teacherId,
        sessionId: attendance.sessionId,
        attendanceId: attendance.id,
        status: "ABSENT",
        checkIn: attendance.checkIn,
        contextLabel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$schedule$2d$label$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatExpectedSessionLabel"])(attendance.session.startTime, attendance.session.teaching),
        occurredOn: attendance.date,
        user
    });
    const opened = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].absenceCase.findFirst({
        where: {
            branchId: params.branchId,
            teacherAttendanceId: attendance.id
        },
        include: absenceCaseViewInclude
    });
    if (!opened) {
        throw new Error("Impossible d'ouvrir le dossier d'absence.");
    }
    return toView(opened);
}
async function submitAbsenceJustification(params) {
    const text = params.justification.trim();
    if (text.length < 8) {
        throw new Error("Expliquez le motif de l'absence (au moins 8 caractères).");
    }
    const imageUrls = normalizeJustificationImageUrls(params.imageUrls);
    const parentStudentIds = await getStudentIdsForParentUser(params.userId);
    const caseRow = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].absenceCase.findFirst({
        where: {
            id: params.caseId,
            branchId: params.branchId,
            OR: [
                {
                    userId: params.userId
                },
                ...parentStudentIds.length ? [
                    {
                        studentId: {
                            in: parentStudentIds
                        }
                    }
                ] : [],
                ...params.canManageTeachers ? [
                    {
                        subjectType: "TEACHER"
                    }
                ] : []
            ]
        },
        include: {
            user: {
                select: userContactSelect
            },
            branch: {
                select: {
                    name: true,
                    organizationId: true
                }
            }
        }
    });
    if (!caseRow) throw new Error("Absence introuvable.");
    if (caseRow.status !== "OPEN" && caseRow.status !== "REJECTED") {
        throw new Error("Cette absence n'attend plus de justification.");
    }
    const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].absenceCase.update({
        where: {
            id: caseRow.id
        },
        data: {
            status: "PENDING_REVIEW",
            justification: text,
            justificationImageUrls: imageUrls,
            justifiedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()
        },
        include: {
            user: {
                select: userContactSelect
            },
            branch: {
                select: {
                    name: true,
                    organizationId: true
                }
            }
        }
    });
    if (updated.studentAttendanceId) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].studentAttendance.update({
            where: {
                id: updated.studentAttendanceId
            },
            data: {
                justification: text
            }
        });
    }
    const relatedUserIds = Array.from(new Set([
        params.userId,
        updated.userId
    ]));
    await Promise.all(relatedUserIds.map((userId)=>markRelatedNotificationsRead({
            absenceCaseId: updated.id,
            userId,
            types: [
                "ABSENCE",
                "JUSTIFICATION_DECISION"
            ]
        })));
    const personName = formatPersonName(updated.user);
    const mail = await resolveAbsenceSubjectMail({
        subjectType: updated.subjectType,
        studentId: updated.studentId,
        subjectUser: updated.user
    });
    await notifyAbsenceAudienceInApp({
        caseRow: updated,
        subjectUserId: updated.userId,
        parentUserId: mail.parentUserId,
        type: "JUSTIFICATION_SUBMITTED",
        title: "Justification envoyée",
        body: `${updated.contextLabel} — en attente de décision.`
    });
    void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$absence$2d$notification$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendAbsenceLifecycleEmail"])({
        kind: "justification_submitted",
        to: mail.to,
        phone: mail.phone,
        recipientName: mail.recipientName,
        audience: mail.audience,
        personName,
        branchName: updated.branch.name,
        contextLabel: updated.contextLabel,
        occurredOn: updated.occurredOn,
        subjectLabel: subjectLabel(updated.subjectType),
        subjectType: updated.subjectType,
        justification: text,
        organizationId: updated.branch.organizationId,
        branchId: updated.branchId
    });
    await notifyJustificationToReviewers({
        caseRow: updated,
        personName,
        branchName: updated.branch.name,
        organizationId: updated.branch.organizationId
    });
    return updated;
}
async function reviewAbsenceJustification(params) {
    const caseRow = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].absenceCase.findFirst({
        where: {
            id: params.caseId,
            branchId: params.branchId
        },
        include: {
            user: {
                select: userContactSelect
            },
            branch: {
                select: {
                    name: true,
                    organizationId: true
                }
            }
        }
    });
    if (!caseRow) throw new Error("Dossier d'absence introuvable.");
    if (caseRow.status !== "PENDING_REVIEW") {
        throw new Error("Cette justification a déjà été traitée.");
    }
    const comment = params.comment?.trim() || null;
    const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].absenceCase.update({
        where: {
            id: caseRow.id
        },
        data: {
            status: params.decision,
            reviewComment: comment,
            reviewedById: params.reviewerId,
            reviewedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])(),
            returnNotifiedAt: params.decision === "ACCEPTED" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])() : caseRow.returnNotifiedAt
        },
        include: {
            user: {
                select: userContactSelect
            },
            branch: {
                select: {
                    name: true,
                    organizationId: true
                }
            }
        }
    });
    if (params.decision === "ACCEPTED") {
        if (updated.studentAttendanceId) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].studentAttendance.update({
                where: {
                    id: updated.studentAttendanceId
                },
                data: {
                    status: "EXCUSED",
                    justification: updated.justification
                }
            });
        }
        if (updated.teacherAttendanceId) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teacherAttendance.update({
                where: {
                    id: updated.teacherAttendanceId
                },
                data: {
                    status: "EXCUSED"
                }
            });
        }
        if (updated.personnelAttendanceId) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].personnelAttendance.update({
                where: {
                    id: updated.personnelAttendanceId
                },
                data: {
                    status: "EXCUSED"
                }
            });
        }
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].appNotification.updateMany({
        where: {
            absenceCaseId: updated.id,
            type: "JUSTIFICATION_SUBMITTED",
            readAt: null
        },
        data: {
            readAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()
        }
    });
    const personName = formatPersonName(updated.user);
    const accepted = params.decision === "ACCEPTED";
    const mail = await resolveAbsenceSubjectMail({
        subjectType: updated.subjectType,
        studentId: updated.studentId,
        subjectUser: updated.user
    });
    await notifyAbsenceAudienceInApp({
        caseRow: updated,
        subjectUserId: updated.userId,
        parentUserId: mail.parentUserId,
        type: "JUSTIFICATION_DECISION",
        title: accepted ? "Justification acceptée" : "Justification refusée",
        body: accepted ? `${updated.contextLabel} — un retour a été signalé dans votre compte.` : `${updated.contextLabel}${comment ? ` — ${comment}` : ""}`
    });
    void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$absence$2d$notification$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendAbsenceLifecycleEmail"])({
        kind: accepted ? "accepted" : "rejected",
        to: mail.to,
        phone: mail.phone,
        recipientName: mail.recipientName,
        audience: mail.audience,
        personName,
        branchName: updated.branch.name,
        contextLabel: updated.contextLabel,
        occurredOn: updated.occurredOn,
        subjectLabel: subjectLabel(updated.subjectType),
        subjectType: updated.subjectType,
        justification: updated.justification,
        reviewComment: comment,
        organizationId: updated.branch.organizationId,
        branchId: updated.branchId
    });
    if (accepted) {
        await notifyAbsenceAudienceInApp({
            caseRow: updated,
            subjectUserId: updated.userId,
            parentUserId: mail.parentUserId,
            type: "RETURN",
            title: "Retour signalé",
            body: `Retour enregistré après absence · ${updated.contextLabel}`
        });
        void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$absence$2d$notification$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendAbsenceLifecycleEmail"])({
            kind: "return",
            to: mail.to,
            phone: mail.phone,
            recipientName: mail.recipientName,
            audience: mail.audience,
            personName,
            branchName: updated.branch.name,
            contextLabel: updated.contextLabel,
            occurredOn: updated.occurredOn,
            subjectLabel: subjectLabel(updated.subjectType),
            subjectType: updated.subjectType,
            organizationId: updated.branch.organizationId,
            branchId: updated.branchId
        });
    }
    return updated;
}
function toIsoDate(value) {
    if (!value) return null;
    try {
        const date = value instanceof Date ? value : new Date(value);
        if (Number.isNaN(date.getTime())) return null;
        return date.toISOString();
    } catch  {
        return null;
    }
}
function normalizeJustificationImageUrls(urls) {
    const unique = [
        ...new Set((urls ?? []).map((url)=>url.trim()).filter(Boolean))
    ];
    if (unique.length > __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$absence$2d$justification$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MAX_ABSENCE_JUSTIFICATION_IMAGES"]) {
        throw new Error(`Cinq images maximum (${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$absence$2d$justification$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MAX_ABSENCE_JUSTIFICATION_IMAGES"]}).`);
    }
    for (const url of unique){
        const ok = url.startsWith("/uploads/") || url.startsWith("https://") || url.startsWith("http://");
        if (!ok) {
            throw new Error("Image de preuve invalide.");
        }
    }
    return unique;
}
function toView(row) {
    return {
        id: row.id,
        status: row.status,
        subjectType: row.subjectType,
        contextLabel: row.contextLabel,
        occurredOn: toIsoDate(row.occurredOn) ?? new Date(0).toISOString(),
        personName: formatPersonName(row.user),
        justification: row.justification,
        justificationImageUrls: row.justificationImageUrls ?? [],
        reviewComment: row.reviewComment,
        reviewerName: row.reviewedBy ? formatPersonName(row.reviewedBy) : null,
        justifiedAt: toIsoDate(row.justifiedAt),
        reviewedAt: toIsoDate(row.reviewedAt)
    };
}
async function listMyAbsenceCases(params) {
    const since = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000);
    const parentStudentIds = await getStudentIdsForParentUser(params.userId);
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].absenceCase.findMany({
        where: {
            branchId: params.branchId,
            OR: [
                {
                    userId: params.userId
                },
                ...parentStudentIds.length ? [
                    {
                        studentId: {
                            in: parentStudentIds
                        }
                    }
                ] : []
            ],
            AND: [
                {
                    OR: [
                        {
                            status: {
                                in: [
                                    "OPEN",
                                    "PENDING_REVIEW"
                                ]
                            }
                        },
                        {
                            status: {
                                in: [
                                    "ACCEPTED",
                                    "REJECTED"
                                ]
                            },
                            reviewedAt: {
                                gte: since
                            }
                        }
                    ]
                }
            ]
        },
        include: absenceCaseViewInclude,
        orderBy: {
            occurredOn: "desc"
        },
        take: 20
    });
    return rows.map(toView);
}
async function listStudentAbsenceCases(params) {
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].absenceCase.findMany({
        where: {
            branchId: params.branchId,
            studentId: params.studentId,
            subjectType: "STUDENT"
        },
        include: absenceCaseViewInclude,
        orderBy: {
            occurredOn: "desc"
        },
        take: 50
    });
    return rows.map(toView);
}
async function listPendingAbsenceReviews(params) {
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].absenceCase.findMany({
        where: {
            branchId: params.branchId,
            status: "PENDING_REVIEW"
        },
        include: absenceCaseViewInclude,
        orderBy: {
            justifiedAt: "desc"
        },
        take: 30
    });
    return rows.map(toView);
}
async function getAbsenceCaseForUser(params) {
    const parentStudentIds = params.asReviewer ? [] : await getStudentIdsForParentUser(params.userId);
    const row = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].absenceCase.findFirst({
        where: {
            id: params.caseId,
            branchId: params.branchId,
            ...params.asReviewer ? {} : {
                OR: [
                    {
                        userId: params.userId
                    },
                    ...parentStudentIds.length ? [
                        {
                            studentId: {
                                in: parentStudentIds
                            }
                        }
                    ] : []
                ]
            }
        },
        include: absenceCaseViewInclude
    });
    return row ? toView(row) : null;
}
async function listUnreadAppNotifications(params) {
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].appNotification.findMany({
        where: {
            userId: params.userId,
            readAt: null,
            branchId: params.branchId,
            type: {
                not: "MESSAGE"
            }
        },
        include: {
            absenceCase: {
                include: absenceCaseViewInclude
            },
            gradeModificationRequest: {
                select: {
                    id: true,
                    status: true,
                    contextLabel: true,
                    justification: true,
                    evidenceUrl: true,
                    reviewComment: true,
                    requestedById: true
                }
            }
        },
        orderBy: {
            createdAt: "desc"
        },
        take: 40
    });
    // L'enseignant ne voit pas sa propre « demande envoyée », seulement la décision.
    return rows.filter((row)=>{
        if (row.type !== "GRADE_MODIFICATION_SUBMITTED") return true;
        return row.gradeModificationRequest?.requestedById !== params.userId;
    }).slice(0, 30);
}
async function countUnreadAppNotifications(params) {
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].appNotification.findMany({
        where: {
            userId: params.userId,
            readAt: null,
            branchId: params.branchId,
            type: {
                not: "MESSAGE"
            }
        },
        select: {
            type: true,
            gradeModificationRequest: {
                select: {
                    requestedById: true
                }
            }
        }
    });
    return rows.filter((row)=>{
        if (row.type !== "GRADE_MODIFICATION_SUBMITTED") return true;
        return row.gradeModificationRequest?.requestedById !== params.userId;
    }).length;
}
async function countUnreadMessageNotifications(params) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].appNotification.count({
        where: {
            userId: params.userId,
            organizationId: params.organizationId,
            type: "MESSAGE",
            readAt: null
        }
    });
}
async function markAppNotificationRead(params) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].appNotification.updateMany({
        where: {
            id: params.notificationId,
            userId: params.userId
        },
        data: {
            readAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nowLocal"])()
        }
    });
}
async function sessionContextLabel(sessionId, branchId) {
    const session = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findFirst({
        where: {
            id: sessionId,
            branchId
        },
        include: {
            teaching: {
                include: {
                    cours: {
                        select: {
                            nameCours: true
                        }
                    },
                    classe: {
                        select: {
                            codeClasse: true,
                            nameClasse: true
                        }
                    }
                }
            }
        }
    });
    if (!session) return "Séance";
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$schedule$2d$label$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatExpectedSessionLabel"])(session.startTime, session.teaching);
}
async function afterStudentAttendanceWrite(params) {
    const [user, contextLabel] = await Promise.all([
        loadStudentUser(params.studentId, params.branchId),
        sessionContextLabel(params.sessionId, params.branchId)
    ]);
    if (!user) return null;
    return syncStudentAttendanceAbsence({
        ...params,
        contextLabel,
        occurredOn: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["startOfTodayParis"])(),
        user
    });
}
async function afterTeacherAttendanceWrite(params) {
    const [user, contextLabel] = await Promise.all([
        loadTeacherUser(params.teacherId, params.branchId),
        sessionContextLabel(params.sessionId, params.branchId)
    ]);
    if (!user) return null;
    const result = await syncTeacherAttendanceAbsence({
        ...params,
        contextLabel,
        occurredOn: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["startOfTodayParis"])(),
        user
    });
    if (params.status === "LATE") {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payroll$2d$notifications$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notifyTeacherPayrollImpact"])({
            branchId: params.branchId,
            organizationId: params.organizationId,
            teacherId: params.teacherId,
            sessionId: params.sessionId,
            status: "LATE"
        });
    }
    return result;
}
async function afterPersonnelAttendanceWrite(params) {
    const user = await loadPersonnelUser(params.personnelId, params.branchId);
    if (!user) return null;
    return syncPersonnelAttendanceAbsence({
        ...params,
        user
    });
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/active-cours.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Un cours est utilisable s’il n’est pas désactivé (`statusCours !== false`).
 * `null` est traité comme actif (données historiques).
 */ __turbopack_context__.s([
    "activeCoursStatusFilter",
    ()=>activeCoursStatusFilter,
    "isCoursActive",
    ()=>isCoursActive
]);
const activeCoursStatusFilter = {
    OR: [
        {
            statusCours: true
        },
        {
            statusCours: null
        }
    ]
};
function isCoursActive(statusCours) {
    return statusCours !== false;
}
}),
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
"[project]/lib/auth/session-roles.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/branch-role-access.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/org-role-permission-shared.ts [app-route] (ecmascript)");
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
    if (roles.has("proprietaire")) roles.add(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER);
    if (roles.has("gestionnaire") && !roles.has(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE)) {
        roles.add(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE);
    }
    return roles;
}
function hasSessionRole(session, expectedRoles, ...extraRoles) {
    const roles = getSessionRoles(session, ...extraRoles);
    return expectedRoles.some((role)=>splitSessionRoles(role).some((normalizedRole)=>roles.has(normalizedRole)));
}
const APP_MANAGER_ROLES = [
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN
];
/** Rôles managers org/école — sans caissier (unit-00 §4 / unit-01). */ const ORG_MANAGER_ROLES = [
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR
];
function canManageOrganization(session, ...extraRoles) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles)) return true;
    return hasSessionRole(session, [
        ...APP_MANAGER_ROLES,
        ...ORG_MANAGER_ROLES
    ], ...extraRoles);
}
function canViewAttendanceSchoolReports(session, ...extraRoles) {
    if (canManageOrganization(session, ...extraRoles) || isOrganizationOwnerSession(session, ...extraRoles)) {
        return true;
    }
    const map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["statementsMapFromSession"])(session);
    for (const slug of getSessionRoles(session, ...extraRoles)){
        const statements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getStatementsForRole"])(slug, map);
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
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN
    ], ...extraRoles)) {
        return true;
    }
    const map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["statementsMapFromSession"])(session);
    for (const slug of getSessionRoles(session, ...extraRoles)){
        const statements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getStatementsForRole"])(slug, map);
        const have = new Set((statements?.attendance ?? []).map(String));
        if (have.has("kiosk")) return true;
    }
    return false;
}
function isSchoolLeadershipRole(session, ...extraRoles) {
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR
    ], ...extraRoles);
}
function isDirecteurEtudesRole(session, ...extraRoles) {
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES
    ], ...extraRoles);
}
function canManageTeachers(session, ...extraRoles) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles)) return true;
    if (isDirecteurEtudesRole(session, ...extraRoles)) return false;
    return canManageOrganization(session, ...extraRoles);
}
function canSeePayrollImpactNotifications(session, ...extraRoles) {
    const roles = getSessionRoles(session, ...extraRoles);
    if (roles.has(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER) || roles.has(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER) || roles.has("proprietaire") || roles.has(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN)) {
        return true;
    }
    const isSchoolLead = roles.has(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET) || roles.has(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR) || roles.has(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES);
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles) && !isSchoolLead) {
        return true;
    }
    return false;
}
function canAccessFinanceArea(session, ...extraRoles) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles)) return true;
    return hasSessionRole(session, [
        ...APP_MANAGER_ROLES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER
    ], ...extraRoles);
}
function canAccessFinanceOversight(session, ...extraRoles) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles)) return true;
    return hasSessionRole(session, [
        ...APP_MANAGER_ROLES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE
    ], ...extraRoles);
}
function isCanonicalOrganizationOwnerSession(session, ...extraRoles) {
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        "proprietaire"
    ], ...extraRoles);
}
function sessionAllowsResourceAction(session, resource, action, extraRoles) {
    const roles = getSessionRoles(session, ...extraRoles);
    const map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["statementsMapFromSession"])(session);
    for (const slug of roles){
        const statements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getStatementsForRole"])(slug, map);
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
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE
    ])) {
        return null;
    }
    return userId;
}
function canAccessPedagogyArea(session, ...extraRoles) {
    return hasSessionRole(session, [
        ...APP_MANAGER_ROLES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR
    ], ...extraRoles);
}
function canAccessRegistrationArea(session, ...extraRoles) {
    if (isOrganizationOwnerSession(session, ...extraRoles)) return true;
    return hasSessionRole(session, [
        ...APP_MANAGER_ROLES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER,
        "CAISSIER",
        "ACCOUNTANT",
        "accountant"
    ], ...extraRoles);
}
function canAccessCandidaturesArea(session, ...extraRoles) {
    if (isOrganizationOwnerSession(session, ...extraRoles)) return true;
    return hasSessionRole(session, [
        ...APP_MANAGER_ROLES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR
    ], ...extraRoles);
}
const canAccessPedagogyAdminArea = canAccessPedagogyArea;
function canAccessStudentDirectory(session, ...extraRoles) {
    return canAccessPedagogyArea(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER,
        "CAISSIER",
        "ACCOUNTANT",
        "accountant"
    ], ...extraRoles);
}
function canManageHrDirectory(session, ...extraRoles) {
    return hasSessionRole(session, [
        ...APP_MANAGER_ROLES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR
    ], ...extraRoles);
}
const canManagePersonnelRecords = canManageHrDirectory;
const canManageParentRecords = canManageHrDirectory;
function canDeleteOrganizationResource(session, ...extraRoles) {
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER
    ], ...extraRoles);
}
function isOrganizationOwnerSession(session, ...extraRoles) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles)) return true;
    return isCanonicalOrganizationOwnerSession(session, ...extraRoles);
}
const PERMANENT_DELETE_DENIED_MESSAGE = "Le gestionnaire ne peut pas supprimer une information. Archivez-la ou modifiez-la.";
function canPermanentlyDeleteInformation(session, ...extraRoles) {
    if (isOrganizationOwnerSession(session, ...extraRoles)) {
        return true;
    }
    if (hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN
    ], ...extraRoles)) {
        return false;
    }
    return canManageOrganization(session, ...extraRoles);
}
function canAccessBranchOrgSettings(session, ...extraRoles) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles)) return true;
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        "proprietaire"
    ], ...extraRoles);
}
function canAccessSchoolOpsSettings(session, ...extraRoles) {
    return canAccessBranchOrgSettings(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        "proprietaire",
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES,
        "DIRECTOR",
        "director"
    ], ...extraRoles);
}
function canAccessSchoolStructureSettings(session, ...extraRoles) {
    return canAccessBranchOrgSettings(session, ...extraRoles);
}
function canAccessSupportSettings(session, ...extraRoles) {
    return canAccessBranchOrgSettings(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER,
        "CAISSIER",
        "ACCOUNTANT",
        "accountant",
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        "TEACHER",
        "teacher",
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPPORT,
        "support"
    ], ...extraRoles);
}
function canSeeCandidatureNotifications(session, ...extraRoles) {
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE
    ], ...extraRoles);
}
function canSeeInscriptionNotifications(session, ...extraRoles) {
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER
    ], ...extraRoles);
}
function canSeeBranchNotifications(session, ...extraRoles) {
    return canSeeCandidatureNotifications(session, ...extraRoles) || canSeeInscriptionNotifications(session, ...extraRoles) || canReviewAbsenceJustifications(session, ...extraRoles);
}
function canReviewAbsenceJustifications(session, ...extraRoles) {
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES
    ], ...extraRoles);
}
function isPlatformOwnerSession(session, ...extraRoles) {
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER
    ], ...extraRoles);
}
function isOrganizationSupportRole(session, ...extraRoles) {
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPPORT,
        "support"
    ], ...extraRoles);
}
function canAccessTeachingArea(session, ...extraRoles) {
    return canManageOrganization(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        "TEACHER"
    ], ...extraRoles);
}
function canAccessTitulaireFichesArea(session, ...extraRoles) {
    if (canManageOrganization(session, ...extraRoles)) return true;
    return Boolean(session?.teacherContext?.isTitulaire);
}
function canReadScheduleArea(session, ...extraRoles) {
    return canManageOrganization(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        "TEACHER"
    ], ...extraRoles);
}
const canAccessScheduleReadArea = canReadScheduleArea;
function canAccessNotesReadArea(session, ...extraRoles) {
    if (hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
        "agent_bureau",
        "membre_bureau"
    ], ...extraRoles)) {
        return false;
    }
    return canManageOrganization(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        "TEACHER"
    ], ...extraRoles);
}
function canAccessResultsArea(session, ...extraRoles) {
    return canManageOrganization(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PARENT,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT,
        "TEACHER",
        "PARENT",
        "STUDENT"
    ], ...extraRoles);
}
function canAccessDevoirsArea(session, ...extraRoles) {
    return canManageOrganization(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT,
        "TEACHER",
        "STUDENT",
        "teacher",
        "student"
    ], ...extraRoles);
}
function canAccessLibraryArea(session, ...extraRoles) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles)) return true;
    return isPlatformOwnerSession(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT,
        "ADMIN",
        "DIRECTOR",
        "TEACHER",
        "STUDENT",
        "teacher",
        "student"
    ], ...extraRoles);
}
}),
"[project]/lib/auth/cursus-scope.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canManageOrganization"])(session)) return "admin";
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["hasSessionRole"])(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        "TEACHER",
        "teacher"
    ])) {
        return "teacher";
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["hasSessionRole"])(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT,
        "STUDENT",
        "student"
    ])) {
        return "student";
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["hasSessionRole"])(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].PARENT,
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
        const student = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].student.findFirst({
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
        const children = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].student.findMany({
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
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
    }
    const requested = params.requestedStudentId?.trim() || null;
    if (params.role === "student") {
        const self = accessible[0];
        if (requested && requested !== self.id) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
        }
        return self;
    }
    if (params.role === "parent") {
        if (requested) {
            const match = accessible.find((s)=>s.id === requested);
            if (!match) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
            return match;
        }
        return accessible[0];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
}
function assertStudentIdInScope(studentId, allowedIds) {
    if (!studentId) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
    }
    const allowed = new Set(allowedIds);
    if (!allowed.has(studentId)) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
    }
}
function enforceNotesAreaAccess(session) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessNotesReadArea"])(session)) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
    }
    const role = resolveCursusViewerRole(session);
    if (!role) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
    return role;
}
function enforceScheduleAreaAccess(session) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessScheduleReadArea"])(session)) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
    }
    const role = resolveCursusViewerRole(session);
    if (!role) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
    return role;
}
function enforceResultsAreaAccess(session) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessResultsArea"])(session)) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
    }
    const role = resolveCursusViewerRole(session);
    if (!role) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
    return role;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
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
"[project]/lib/auth/branch-area-permissions.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/lib/auth/resolve-branch-area-permission.ts [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/branch-area-permissions.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/org-role-permission-shared.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-route] (ecmascript)");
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
    const dacRequired = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BRANCH_AREA_PERMISSION"][area];
    const grantRequired = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GRANT_BRANCH_AREA_PERMISSION"][area];
    if (!dacRequired && !grantRequired) return false;
    const roles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSessionRoles"])(session);
    const map = roleStatements ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["statementsMapFromSession"])(session);
    const covers = (required)=>{
        if (!required) return ()=>false;
        return (statements)=>Object.keys(required).every((resource)=>roleAllowsAll(statements, resource, [
                    action
                ]));
    };
    const dacCovers = covers(dacRequired);
    const grantCovers = covers(grantRequired);
    for (const slug of roles){
        const statements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getStatementsForRole"])(slug, map);
        if (!statements) continue;
        if (dacCovers(statements) || grantCovers(statements)) return true;
    }
    return false;
}
function canAccessBranchAreaFromPermissions(area, session, roleStatements) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isOwnerGatedBranchArea"])(area)) {
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isCanonicalOrganizationOwnerSession"])(session)) return true;
    } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isOrganizationOwnerSession"])(session)) {
        return true;
    }
    const roles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSessionRoles"])(session);
    const appRole = [
        ...roles
    ].find((r)=>[
            "owner",
            "admin",
            "platform_support",
            "user"
        ].includes(r));
    if (appRole && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["hasPlatformSupportPrivileges"])(appRole)) {
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isOwnerGatedBranchArea"])(area)) return true;
    }
    const required = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BRANCH_AREA_PERMISSION"][area];
    if (!required) return false;
    const map = roleStatements ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["statementsMapFromSession"])(session);
    for (const slug of roles){
        const statements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getStatementsForRole"])(slug, map);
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
"[project]/lib/auth/branch-area-access.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "canAccessBranchArea",
    ()=>canAccessBranchArea
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/resolve-branch-area-permission.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/branch-area-permissions.ts [app-route] (ecmascript)");
;
;
;
function canAccessBranchArea(area, session) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isOwnerGatedBranchArea"])(area)) {
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isCanonicalOrganizationOwnerSession"])(session)) return true;
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPermissionsFromDacEnabled"])()) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaFromPermissions"])(area, session);
        }
        return area === "transactions" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessTransactionsArea"])(session) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessPayrollArea"])(session);
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isOrganizationOwnerSession"])(session)) return true;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPermissionsFromDacEnabled"])()) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaFromPermissions"])(area, session);
    }
    switch(area){
        case "finance":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessFinanceArea"])(session);
        case "fee_catalog":
        case "fee_types":
        case "exchange_rates":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessFinanceOversight"])(session);
        case "notes":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessNotesReadArea"])(session);
        case "schedule":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessScheduleReadArea"])(session);
        case "teaching":
        case "courses":
        case "ponderations":
        case "vacation":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessTeachingArea"])(session);
        case "pedagogy":
        case "school_admin":
        case "sections":
        case "options":
        case "classe":
        case "finalistes":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessPedagogyArea"])(session);
        case "attendance":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessTeachingArea"])(session) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessPedagogyArea"])(session);
        case "registration":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessRegistrationArea"])(session);
        case "candidatures":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessCandidaturesArea"])(session);
        case "students":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessStudentDirectory"])(session);
        case "results":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessResultsArea"])(session);
        case "devoirs":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessDevoirsArea"])(session);
        case "library":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessLibraryArea"])(session);
        case "hr_directory":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessPedagogyArea"])(session);
        case "hr_write":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canManageHrDirectory"])(session);
        case "branch_org_settings":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessBranchOrgSettings"])(session);
        case "school_ops_settings":
        case "public_communication":
        case "school_calendar":
        case "periods":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessSchoolOpsSettings"])(session);
        case "school_year":
        case "structure_copy":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessSchoolStructureSettings"])(session);
        case "support_settings":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessSupportSettings"])(session);
        case "fiches":
        case "fiche_centrale":
        case "fiche_cote":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessTitulaireFichesArea"])(session);
        case "roles_privileges":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessBranchOrgSettings"])(session);
        case "parents":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessPedagogyArea"])(session);
        case "documents":
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessResultsArea"])(session) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessPedagogyArea"])(session);
        default:
            {
                const _exhaustive = area;
                return _exhaustive;
            }
    }
}
}),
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
"[project]/lib/auth/org-role-permissions.ts [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "loadOrganizationRoleStatements",
    ()=>loadOrganizationRoleStatements
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2d$load$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/org-role-permissions-load.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/org-role-permission-shared.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2d$load$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2d$load$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
const loadOrganizationRoleStatements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cache"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2d$load$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchOrganizationRoleStatements"]);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/auth/temporary-grant-actions.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/branch-area-permissions.ts [app-route] (ecmascript)");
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
    const required = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GRANT_BRANCH_AREA_PERMISSION"][area];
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
"[project]/lib/auth/temporary-privilege.ts [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$grant$2d$actions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/temporary-grant-actions.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].temporaryGrant.findMany({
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
            const covered = grants.some((grant)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$grant$2d$actions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["grantMatchesPermission"])(grant, resource, action));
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
    const matchedGrant = grants.find((grant)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$grant$2d$actions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["grantMatchesPermission"])(grant, resource, action));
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
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$grant$2d$actions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["grantsCoverBranchArea"])(grants, area);
}
async function getUserActiveTemporaryGrants(userId, organizationId, branchId) {
    if (!organizationId) {
        return [];
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].temporaryGrant.findMany({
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
    const grants = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].temporaryGrant.findMany({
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
        const alreadyActive = active.some((grant)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$grant$2d$actions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatGrantPair"])(grant) === (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$grant$2d$actions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatGrantPair"])({
                resource,
                action
            }) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$grant$2d$actions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["grantBranchScopesOverlap"])(grant.branchId, input.branchId));
        if (alreadyActive) {
            throw new DuplicateActiveTemporaryGrantError(resource, action);
        }
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].temporaryGrant.create({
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
    const result = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].temporaryGrant.updateMany({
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
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].temporaryGrant.updateMany({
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
"[project]/lib/auth/assert-branch-area-access.ts [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/branch-area-access.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/branch-area-permissions.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/get-session-cached.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/org-role-permissions.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/resolve-branch-area-permission.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$titulaire$2d$teaching$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/titulaire-teaching.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/temporary-privilege.ts [app-route] (ecmascript) <locals>");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
    const resolved = session === undefined || session === null ? await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getCachedSession"])() : session;
    if (!resolved || !resolved.user?.id) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redirect"])("/auth/sign-in");
    }
    const orgId = resolveOrganizationId(resolved, options?.organizationId);
    const userId = resolved.user?.id;
    const branchId = options?.branchId ?? resolved.branch?.id ?? resolved.session?.activeBranchId ?? null;
    let allowed = false;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPermissionsFromDacEnabled"])() && orgId) {
        const roleStatements = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["loadOrganizationRoleStatements"])(orgId);
        allowed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaFromPermissions"])(area, resolved, roleStatements);
    } else {
        allowed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessBranchArea"])(area, resolved);
    }
    if (!allowed && orgId && userId) {
        allowed = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaViaTemporaryGrants"])(userId, orgId, area, branchId);
    }
    if (!allowed && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$titulaire$2d$teaching$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["areaRequiresClassTitulaire"])(area) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessTitulaireFichesArea"])(resolved)) {
        allowed = true;
    }
    if (allowed) {
        return resolved;
    }
    const onDeny = options?.onDeny ?? (resolveBranchHome(resolved, options?.organizationId, options?.branchId) ? "redirect" : "notFound");
    if (onDeny === "redirect") {
        const home = resolveBranchHome(resolved, options?.organizationId, options?.branchId);
        if (home) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redirect"])(home);
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
}
async function canAccessBranchAreaAsync(area, session, organizationId, branchId) {
    const orgId = resolveOrganizationId(session, organizationId);
    const userId = session?.user?.id;
    const resolvedBranchId = branchId ?? session?.branch?.id ?? session?.session?.activeBranchId ?? null;
    let allowed = false;
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPermissionsFromDacEnabled"])()) {
        allowed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessBranchArea"])(area, session);
    } else if (!orgId) {
        allowed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaFromPermissions"])(area, session);
    } else {
        const roleStatements = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["loadOrganizationRoleStatements"])(orgId);
        allowed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaFromPermissions"])(area, session, roleStatements);
    }
    if (!allowed && orgId && userId) {
        allowed = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaViaTemporaryGrants"])(userId, orgId, area, resolvedBranchId);
    }
    if (!allowed && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$titulaire$2d$teaching$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["areaRequiresClassTitulaire"])(area) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessTitulaireFichesArea"])(session)) {
        allowed = true;
    }
    return allowed;
}
function resolveBranchId(session, branchId) {
    return branchId ?? session?.branch?.id ?? session?.session?.activeBranchId ?? null;
}
async function getBranchAreaMutationFlags(area, session, organizationId, branchId, extraRoles = []) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isOrganizationOwnerSession"])(session, ...extraRoles)) {
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isOwnerGatedBranchArea"])(area) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isCanonicalOrganizationOwnerSession"])(session, ...extraRoles)) {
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
    const ownerGated = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isOwnerGatedBranchArea"])(area);
    const roleCanWrite = !ownerGated && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canManageOrganization"])(session, ...extraRoles);
    const roleCanDelete = !ownerGated && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canPermanentlyDeleteInformation"])(session, ...extraRoles);
    let grantCreate = false;
    let grantUpdate = false;
    let grantDelete = false;
    if (orgId && userId) {
        const grants = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["loadActiveTemporaryGrants"])(userId, orgId, resolvedBranchId);
        const resource = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["grantResourceForArea"])(area);
        grantCreate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["grantsCoverPermissions"])(grants, {
            [resource]: [
                "create"
            ]
        });
        grantUpdate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["grantsCoverPermissions"])(grants, {
            [resource]: [
                "update"
            ]
        });
        grantDelete = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["grantsCoverPermissions"])(grants, {
            [resource]: [
                "delete"
            ]
        });
    }
    let dacCreate = false;
    let dacUpdate = false;
    let dacDelete = false;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPermissionsFromDacEnabled"])() && orgId) {
        const roleStatements = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["loadOrganizationRoleStatements"])(orgId);
        dacCreate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["roleAllowsAreaAction"])(area, "create", session, roleStatements);
        dacUpdate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["roleAllowsAreaAction"])(area, "update", session, roleStatements);
        dacDelete = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$resolve$2d$branch$2d$area$2d$permission$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["roleAllowsAreaAction"])(area, "delete", session, roleStatements);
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
    if (action === "compute" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canComputePayroll"])(session)) return true;
    if (action === "validate" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canValidatePayroll"])(session)) return true;
    if (action === "pay" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canPayPayroll"])(session)) return true;
    const orgId = resolveOrganizationId(session, organizationId);
    const userId = session?.user?.id;
    if (!orgId || !userId) return false;
    const grants = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["loadActiveTemporaryGrants"])(userId, orgId, resolveBranchId(session, branchId));
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["grantsCoverPermissions"])(grants, {
        payroll: [
            action
        ]
    });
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
"[project]/lib/auth/has-organization-permission.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "checkOrganizationPermission",
    ()=>checkOrganizationPermission,
    "guardOrganizationMemberPermission",
    ()=>guardOrganizationMemberPermission
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/require-organization-permission.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/temporary-privilege.ts [app-route] (ecmascript) <locals>");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
async function checkTemporaryGrantsForPermissions(userId, organizationId, permissions, branchId) {
    const grants = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["loadActiveTemporaryGrants"])(userId, organizationId, branchId);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["grantsCoverPermissions"])(grants, permissions);
}
async function checkOrganizationPermission(organizationId, permissions, options) {
    const context = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getOrganizationAuthContext"])();
    if (!context) {
        return {
            ok: false,
            message: "Session introuvable."
        };
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(context.appRole)) {
        return {
            ok: true,
            bypassed: true
        };
    }
    try {
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["auth"].api.hasPermission({
            headers: await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["headers"])(),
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
    const access = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["guardOrganizationAccess"])(organizationId);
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
"[project]/lib/auth/require-branch-context.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/assert-branch-area-access.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/get-session-cached.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$has$2d$organization$2d$permission$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/has-organization-permission.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cycle.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$has$2d$organization$2d$permission$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$has$2d$organization$2d$permission$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
async function requireBranchContext(options) {
    const onMissing = options?.onMissing ?? "throw";
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getCachedSession"])();
    const userId = session?.user?.id;
    const organizationId = session?.organization?.id ?? session?.session?.activeOrganizationId;
    const branchId = session?.branch?.id ?? session?.session?.activeBranchId;
    if (!userId) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redirect"])("/auth/sign-in");
    }
    if (!organizationId || !branchId) {
        if (onMissing === "redirect") (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redirect"])("/admin/organizations");
        throw new Error("Aucune branche active");
    }
    // Si customSession a déjà chargé la branche courante, éviter un findFirst.
    const sessionEducationSystem = session.branch?.educationSystem;
    const sessionLocale = session.branch?.locale;
    const sessionCycles = session.branch?.cycles;
    const loadCycles = async (branchId, typebranch)=>{
        if (sessionCycles && session.branch?.id === branchId) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getBranchCycles"])({
                typebranch,
                cycles: sessionCycles
            });
        }
        const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branchCycle.findMany({
            where: {
                branchId,
                isActive: true
            },
            orderBy: {
                sortOrder: "asc"
            }
        });
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getBranchCycles"])({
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
    const branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branch.findFirst({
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
        if (onMissing === "redirect") (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redirect"])("/admin/organizations");
        throw new Error("Branche introuvable dans cette organisation");
    }
    return {
        userId,
        organizationId,
        branchId,
        typebranch: branch.typebranch,
        educationSystem: branch.educationSystem,
        locale: branch.locale ?? null,
        cycles: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getBranchCycles"])(branch),
        session
    };
}
async function assertBranchAreaOrThrow(area, ctx) {
    const allowed = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaAsync"])(area, ctx.session, ctx.organizationId, ctx.branchId);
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
    const allowed = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canWriteBranchAreaAsync"])(area, ctx.session, ctx.organizationId, ctx.branchId);
    if (!allowed) {
        throw new Error("Action non autorisée");
    }
    return ctx;
}
async function requireBranchAreaActionContext(area, action) {
    const ctx = await requireBranchContext();
    const allowed = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canMutateBranchAreaAsync"])(area, action, ctx.session, ctx.organizationId, ctx.branchId);
    if (!allowed) {
        throw new Error("Action non autorisée");
    }
    return ctx;
}
async function hasFinanceAction(ctx, action) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessFinanceArea"])(ctx.session)) return true;
    const permission = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$has$2d$organization$2d$permission$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["checkOrganizationPermission"])(ctx.organizationId, {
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
"[project]/lib/online-assignments/access.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "assertManageAssignmentOwnership",
    ()=>assertManageAssignmentOwnership,
    "canAccessOnlineAssignments",
    ()=>canAccessOnlineAssignments,
    "canManageOnlineAssignments",
    ()=>canManageOnlineAssignments,
    "enforceOnlineAssignmentAccess",
    ()=>enforceOnlineAssignmentAccess,
    "enforceOnlineAssignmentManage",
    ()=>enforceOnlineAssignmentManage,
    "getAccessibleStudentsForOnline",
    ()=>getAccessibleStudentsForOnline,
    "isOnlineAssignmentsBranch",
    ()=>isOnlineAssignmentsBranch,
    "listTeacherTeachingsForDevoirs",
    ()=>listTeacherTeachingsForDevoirs,
    "resolveOwnedTeachingForManage",
    ()=>resolveOwnedTeachingForManage,
    "resolveTeacherIdForUser",
    ()=>resolveTeacherIdForUser
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/require-branch-context.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cursus$2d$scope$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/cursus-scope.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-capabilities.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cursus$2d$scope$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cursus$2d$scope$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
function isOnlineAssignmentsBranch(typebranch) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isSchoolBranch"])(typebranch);
}
function canManageOnlineAssignments(session) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canManageOrganization"])(session) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["hasSessionRole"])(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        "TEACHER",
        "teacher"
    ]);
}
function canAccessOnlineAssignments(session) {
    return canManageOnlineAssignments(session) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["hasSessionRole"])(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT,
        "STUDENT",
        "student"
    ]);
}
async function enforceOnlineAssignmentAccess(options) {
    const ctx = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    if (!isOnlineAssignmentsBranch(ctx.typebranch)) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
    }
    const branchId = ctx.branchId?.trim();
    if (!branchId) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
    }
    const role = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cursus$2d$scope$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveCursusViewerRole"])(ctx.session) ?? "admin";
    const admittedParent = role === "parent" && Boolean(await options?.admitParent?.({
        userId: ctx.userId,
        branchId
    }));
    if (role === "parent" && !admittedParent) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
    }
    if (role !== "student" && !admittedParent && !canAccessOnlineAssignments(ctx.session) && role !== "admin") {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
    }
    let mode = "manage";
    if (role === "student") mode = "student";
    else mode = "manage";
    const teacherId = ctx.session?.teacherContext?.teacherId ?? null;
    return {
        mode,
        role,
        userId: ctx.userId,
        organizationId: ctx.organizationId,
        branchId,
        typebranch: ctx.typebranch,
        teacherId,
        session: ctx.session
    };
}
async function enforceOnlineAssignmentManage() {
    const access = await enforceOnlineAssignmentAccess();
    if (access.mode !== "manage") (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
    return access;
}
async function getAccessibleStudentsForOnline(access) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cursus$2d$scope$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["listAccessibleCursusStudents"])({
        role: access.role,
        userId: access.userId,
        branchId: access.branchId
    });
}
async function resolveTeacherIdForUser(userId, branchId, preferredTeacherId) {
    if (preferredTeacherId) {
        const ok = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teacher.findFirst({
            where: {
                id: preferredTeacherId,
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
        if (ok) return ok.id;
    }
    const teacher = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teacher.findFirst({
        where: {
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
    return teacher?.id ?? null;
}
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
async function listTeacherTeachingsForDevoirs(params) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teaching.findMany({
        where: {
            teacherId: params.teacherId,
            OR: [
                {
                    statusTeaching: true
                },
                {
                    statusTeaching: null
                }
            ],
            AND: [
                teachingBranchFilter(params.branchId)
            ],
            ...params.schoolYearId ? {
                schoolYearId: params.schoolYearId
            } : {}
        },
        select: {
            id: true,
            schoolYearId: true,
            teacherId: true,
            classeId: true,
            coursId: true,
            classe: {
                select: {
                    id: true,
                    nameClasse: true
                }
            },
            cours: {
                select: {
                    id: true,
                    nameCours: true
                }
            }
        },
        orderBy: [
            {
                classe: {
                    nameClasse: "asc"
                }
            },
            {
                cours: {
                    nameCours: "asc"
                }
            }
        ]
    });
}
async function assertManageAssignmentOwnership(access, assignment) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canManageOrganization"])(access.session)) return;
    const teacherId = await resolveTeacherIdForUser(access.userId, access.branchId, access.teacherId);
    if (!teacherId || assignment.teacherId !== teacherId) {
        throw new Error("Accès refusé : ce devoir ne vous est pas affecté.");
    }
}
async function resolveOwnedTeachingForManage(access, input) {
    const isAdmin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canManageOrganization"])(access.session);
    const teacherId = await resolveTeacherIdForUser(access.userId, access.branchId, access.teacherId);
    if (!isAdmin && !teacherId) {
        throw new Error("Profil enseignant introuvable.");
    }
    const teaching = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teaching.findFirst({
        where: {
            id: input.teachingId,
            OR: [
                {
                    statusTeaching: true
                },
                {
                    statusTeaching: null
                }
            ],
            AND: [
                teachingBranchFilter(access.branchId)
            ],
            ...!isAdmin && teacherId ? {
                teacherId
            } : {}
        },
        select: {
            id: true,
            teacherId: true,
            classeId: true,
            coursId: true,
            schoolYearId: true
        }
    });
    if (!teaching) {
        throw new Error("Affectation cours/classe introuvable ou non autorisée.");
    }
    if (teaching.classeId !== input.classId || teaching.coursId !== input.courseId) {
        throw new Error("Le cours et la classe doivent correspondre à votre affectation.");
    }
    if (input.schoolYearId && teaching.schoolYearId !== input.schoolYearId) {
        throw new Error("L'affectation ne correspond pas à l'année scolaire sélectionnée.");
    }
    return teaching;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/online-live/errors.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/lib/online-live/guest-policy.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/lib/online-live/guests.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$deliverable$2d$mailbox$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/deliverable-mailbox.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging/messaging-types.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$school$2d$notify$2d$bot$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notify/school-notify-bot.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/online-live/errors.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guest$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/online-live/guest-policy.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/org-role-labels.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging/messaging-policy.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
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
;
;
/** Élèves : recherche obligatoire au-delà ; équipe : liste complète en pratique. */ const PAGE_SIZE = {
    TEACHER: 200,
    STAFF: 200,
    STUDENT: 60
};
async function hasOnlineLiveInvitation(params) {
    const row = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveGuest.findFirst({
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
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branchMember.findMany({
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
    return rows.filter((row)=>!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$school$2d$notify$2d$bot$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isSchoolNotifyBotEmail"])(row.member.user.email)).map((row)=>{
        const { user } = row.member;
        const roles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["splitOrgRoles"])(row.member.role);
        return {
            userId: user.id,
            role,
            name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(user),
            image: user.image,
            detail: role === "STUDENT" ? row.student[0]?.classEnrollment[0]?.classe?.nameClasse ?? null : role === "STAFF" && roles.length > 0 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["orgRoleLabel"])(roles[0]) : null,
            // Coordonnées jamais renvoyées au navigateur : seulement leur existence.
            hasPhone: Boolean(user.telephone?.trim()),
            hasEmail: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$deliverable$2d$mailbox$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isDeliverableMailbox"])(user.email)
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
    const guests = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guest$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["uniqueGuests"])(requested);
    const problem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guest$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["guestsError"])(kind, guests);
    if (problem) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"](problem);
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
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Une des personnes choisies ne peut pas être invitée (compte inactif ou hors de votre périmètre).");
    }
    return guests;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/online-live/sfu.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "closeOnlineLiveRoom",
    ()=>closeOnlineLiveRoom,
    "isOnlineLiveSfuConfigured",
    ()=>isOnlineLiveSfuConfigured,
    "mintOnlineLiveToken",
    ()=>mintOnlineLiveToken,
    "onlineLiveRoomName",
    ()=>onlineLiveRoomName,
    "removeOnlineLiveParticipant",
    ()=>removeOnlineLiveParticipant,
    "setOnlineLiveSpeaker",
    ()=>setOnlineLiveSpeaker
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$server$2d$sdk$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/livekit-server-sdk/dist/index.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$server$2d$sdk$2f$dist$2f$AccessToken$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/livekit-server-sdk/dist/AccessToken.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$server$2d$sdk$2f$dist$2f$RoomServiceClient$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/livekit-server-sdk/dist/RoomServiceClient.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$server$2d$sdk$2f$node_modules$2f40$livekit$2f$protocol$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/livekit-server-sdk/node_modules/@livekit/protocol/dist/index.mjs [app-route] (ecmascript) <locals>");
;
;
function isOnlineLiveSfuConfigured() {
    return Boolean(process.env.LIVEKIT_URL?.trim() && process.env.LIVEKIT_API_KEY?.trim() && process.env.LIVEKIT_API_SECRET?.trim());
}
function onlineLiveRoomName(liveId) {
    return `ol_${liveId}`;
}
function credentials() {
    const url = process.env.LIVEKIT_URL?.trim() ?? "";
    const apiKey = process.env.LIVEKIT_API_KEY?.trim() ?? "";
    const apiSecret = process.env.LIVEKIT_API_SECRET?.trim() ?? "";
    if (!url || !apiKey || !apiSecret) {
        throw new Error("Live non configuré (LIVEKIT_URL / API_KEY / API_SECRET).");
    }
    return {
        url,
        apiKey,
        apiSecret
    };
}
/** Sources publiables : l'hôte a tout ; un élève avec la parole a micro + caméra. */ function publishSources(role) {
    if (role === "host") {
        return [
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$server$2d$sdk$2f$node_modules$2f40$livekit$2f$protocol$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["TrackSource"].CAMERA,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$server$2d$sdk$2f$node_modules$2f40$livekit$2f$protocol$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["TrackSource"].MICROPHONE,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$server$2d$sdk$2f$node_modules$2f40$livekit$2f$protocol$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["TrackSource"].SCREEN_SHARE,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$server$2d$sdk$2f$node_modules$2f40$livekit$2f$protocol$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["TrackSource"].SCREEN_SHARE_AUDIO
        ];
    }
    // Élève sur scène : peut aussi partager son écran pour présenter sa réponse.
    if (role === "speaker") {
        return [
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$server$2d$sdk$2f$node_modules$2f40$livekit$2f$protocol$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["TrackSource"].CAMERA,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$server$2d$sdk$2f$node_modules$2f40$livekit$2f$protocol$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["TrackSource"].MICROPHONE,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$server$2d$sdk$2f$node_modules$2f40$livekit$2f$protocol$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["TrackSource"].SCREEN_SHARE
        ];
    }
    return [];
}
async function mintOnlineLiveToken(input) {
    const { url, apiKey, apiSecret } = credentials();
    const room = onlineLiveRoomName(input.liveId);
    const at = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$server$2d$sdk$2f$dist$2f$AccessToken$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AccessToken"](apiKey, apiSecret, {
        identity: input.identity,
        name: input.name.trim() || input.identity,
        ttl: input.guest ? "15m" : "6h",
        metadata: JSON.stringify({
            role: input.role
        })
    });
    const grant = {
        room,
        roomJoin: true,
        canSubscribe: true,
        // Tout le monde peut envoyer des réactions (data channel).
        canPublishData: true,
        canPublish: input.role !== "viewer",
        canPublishSources: publishSources(input.role),
        roomAdmin: input.role === "host"
    };
    at.addGrant(grant);
    return {
        token: await at.toJwt(),
        url,
        room,
        identity: input.identity
    };
}
function roomService() {
    const { url, apiKey, apiSecret } = credentials();
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$server$2d$sdk$2f$dist$2f$RoomServiceClient$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["RoomServiceClient"](url.replace(/^wss:/, "https:"), apiKey, apiSecret);
}
async function setOnlineLiveSpeaker(params) {
    if (!isOnlineLiveSfuConfigured()) return;
    try {
        await roomService().updateParticipant(onlineLiveRoomName(params.liveId), params.identity, {
            permission: {
                canSubscribe: true,
                canPublishData: true,
                canPublish: params.canSpeak,
                canPublishSources: publishSources(params.canSpeak ? "speaker" : "viewer")
            }
        });
    } catch (error) {
        // Élève pas (encore) connecté : son prochain token portera le bon droit.
        console.warn("[online-live] updateParticipant", error);
    }
}
async function removeOnlineLiveParticipant(params) {
    if (!isOnlineLiveSfuConfigured()) return;
    try {
        await roomService().removeParticipant(onlineLiveRoomName(params.liveId), params.identity, // Sans cela, son jeton encore valide lui permettrait de revenir.
        {
            revokeTokenTs: BigInt(Math.floor(Date.now() / 1000))
        });
    } catch  {
    /* pas connecté : aucun nouveau jeton ne lui sera délivré */ }
}
async function closeOnlineLiveRoom(liveId) {
    if (!isOnlineLiveSfuConfigured()) return;
    try {
        await roomService().deleteRoom(onlineLiveRoomName(liveId));
    } catch  {
    /* room déjà fermée */ }
}
}),
"[project]/lib/online-live/video-filters.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Filtres vidéo du live (repris du live ShipShop) : appliqués en CSS sur la
 * caméra de l'hôte, synchronisés vers tous les élèves via l'état du live.
 * Le partage d'écran n'est jamais filtré (lisibilité du support de cours).
 */ __turbopack_context__.s([
    "ONLINE_LIVE_VIDEO_FILTERS",
    ()=>ONLINE_LIVE_VIDEO_FILTERS,
    "findOnlineLiveVideoFilter",
    ()=>findOnlineLiveVideoFilter,
    "isOnlineLiveVideoFilterId",
    ()=>isOnlineLiveVideoFilterId
]);
const ONLINE_LIVE_VIDEO_FILTERS = [
    {
        id: "natural",
        label: "Aucun",
        hint: "Sans filtre",
        filter: "none",
        grade: null,
        swatch: "linear-gradient(135deg, #c4b5a5 0%, #8a7a6a 100%)",
        emoji: "🚫"
    },
    {
        id: "hd",
        label: "HD",
        hint: "Net · clair",
        filter: "brightness(1.08) contrast(1.14) saturate(1.08)",
        grade: "linear-gradient(180deg, rgba(255,255,255,0.06) 0%, transparent 40%)",
        swatch: "linear-gradient(135deg, #e8eef5 0%, #6a8ab0 100%)",
        emoji: "✨"
    },
    {
        id: "board",
        label: "Tableau",
        hint: "Tableau / cahier lisible",
        filter: "brightness(1.12) contrast(1.35) saturate(0.9)",
        grade: null,
        swatch: "linear-gradient(135deg, #ffffff 0%, #1f2937 100%)",
        emoji: "📝"
    },
    {
        id: "studio",
        label: "Studio",
        hint: "Teint chaud",
        filter: "brightness(1.06) contrast(1.08) saturate(1.12) sepia(0.12) hue-rotate(-6deg)",
        grade: "linear-gradient(180deg, rgba(255,210,185,0.16) 0%, transparent 42%, rgba(255,150,120,0.08) 100%)",
        swatch: "linear-gradient(135deg, #ffd4b8 0%, #c4785a 100%)",
        emoji: "🤍"
    },
    {
        id: "soft",
        label: "Doux",
        hint: "Peau douce",
        filter: "brightness(1.05) contrast(0.96) saturate(1.05) blur(0.15px)",
        grade: "linear-gradient(180deg, rgba(255,220,210,0.14) 0%, transparent 50%)",
        swatch: "linear-gradient(135deg, #ffe4dc 0%, #e0a090 100%)",
        emoji: "🌸"
    },
    {
        id: "lowlight",
        label: "Salle sombre",
        hint: "Éclaircit une pièce peu éclairée",
        filter: "brightness(1.3) contrast(1.05) saturate(1.1)",
        grade: null,
        swatch: "linear-gradient(135deg, #fde68a 0%, #78350f 100%)",
        emoji: "💡"
    },
    {
        id: "warm",
        label: "Chaud",
        hint: "Golden hour",
        filter: "brightness(1.04) contrast(1.06) saturate(1.2) sepia(0.18) hue-rotate(-12deg)",
        grade: "linear-gradient(180deg, rgba(255,190,120,0.18) 0%, transparent 45%)",
        swatch: "linear-gradient(135deg, #ffc078 0%, #c45c2a 100%)",
        emoji: "🌅"
    },
    {
        id: "cool",
        label: "Froid",
        hint: "Ciné bleu",
        filter: "brightness(1.02) contrast(1.1) saturate(0.95) hue-rotate(12deg)",
        grade: "linear-gradient(180deg, rgba(140,180,255,0.12) 0%, transparent 45%)",
        swatch: "linear-gradient(135deg, #a8c8f0 0%, #3a5a8a 100%)",
        emoji: "🧊"
    },
    {
        id: "cinema",
        label: "Ciné",
        hint: "Contraste film",
        filter: "brightness(0.98) contrast(1.22) saturate(0.92) sepia(0.08)",
        grade: "linear-gradient(180deg, rgba(0,0,0,0.12) 0%, transparent 30%, rgba(40,20,10,0.2) 100%)",
        swatch: "linear-gradient(135deg, #2a2418 0%, #8a6a40 55%, #1a1210 100%)",
        emoji: "🎬"
    },
    {
        id: "vivid",
        label: "Vif",
        hint: "Couleurs pop",
        filter: "brightness(1.05) contrast(1.16) saturate(1.35)",
        grade: "linear-gradient(180deg, rgba(255,120,180,0.08) 0%, transparent 40%, rgba(80,200,255,0.08) 100%)",
        swatch: "linear-gradient(135deg, #ff6b9d 0%, #4ecdc4 50%, #ffe66d 100%)",
        emoji: "🌈"
    },
    {
        id: "mono",
        label: "N&B",
        hint: "Noir et blanc",
        filter: "grayscale(1) contrast(1.12)",
        grade: null,
        swatch: "linear-gradient(135deg, #f5f5f5 0%, #171717 100%)",
        emoji: "🖤"
    }
];
function findOnlineLiveVideoFilter(id) {
    return ONLINE_LIVE_VIDEO_FILTERS.find((f)=>f.id === id) ?? ONLINE_LIVE_VIDEO_FILTERS[0];
}
function isOnlineLiveVideoFilterId(id) {
    return ONLINE_LIVE_VIDEO_FILTERS.some((f)=>f.id === id);
}
}),
"[project]/lib/online-live/types.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Types partagés client / serveur — cours en ligne (live). */ __turbopack_context__.s([
    "ONLINE_LIVE_GUEST_ROLE_LABEL",
    ()=>ONLINE_LIVE_GUEST_ROLE_LABEL,
    "ONLINE_LIVE_LATE_AFTER_MS",
    ()=>ONLINE_LIVE_LATE_AFTER_MS,
    "ONLINE_LIVE_MAX_ON_STAGE",
    ()=>ONLINE_LIVE_MAX_ON_STAGE,
    "ONLINE_LIVE_MESSAGE_MAX",
    ()=>ONLINE_LIVE_MESSAGE_MAX,
    "ONLINE_LIVE_ONLINE_MS",
    ()=>ONLINE_LIVE_ONLINE_MS,
    "ONLINE_LIVE_PING_MS",
    ()=>ONLINE_LIVE_PING_MS,
    "ONLINE_LIVE_POLL_MS",
    ()=>ONLINE_LIVE_POLL_MS,
    "ONLINE_LIVE_STUDENT_POLL_MS",
    ()=>ONLINE_LIVE_STUDENT_POLL_MS
]);
const ONLINE_LIVE_GUEST_ROLE_LABEL = {
    TEACHER: {
        one: "Enseignant",
        many: "Enseignants"
    },
    STAFF: {
        one: "Personnel",
        many: "Personnel"
    },
    STUDENT: {
        one: "Élève",
        many: "Élèves"
    }
};
const ONLINE_LIVE_ONLINE_MS = 45_000;
const ONLINE_LIVE_LATE_AFTER_MS = 10 * 60_000;
const ONLINE_LIVE_PING_MS = 20_000;
const ONLINE_LIVE_POLL_MS = 3_000;
const ONLINE_LIVE_STUDENT_POLL_MS = 5_000;
const ONLINE_LIVE_MESSAGE_MAX = 500;
const ONLINE_LIVE_MAX_ON_STAGE = 6;
}),
"[project]/lib/online-live/service.ts [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "createOnlineLive",
    ()=>createOnlineLive,
    "endOnlineLive",
    ()=>endOnlineLive,
    "getOnlineLiveFormOptions",
    ()=>getOnlineLiveFormOptions,
    "getOnlineLiveState",
    ()=>getOnlineLiveState,
    "invalidateOnlineLiveState",
    ()=>invalidateOnlineLiveState,
    "inviteOnlineLiveGuests",
    ()=>inviteOnlineLiveGuests,
    "issueOnlineLiveToken",
    ()=>issueOnlineLiveToken,
    "leaveOnlineLive",
    ()=>leaveOnlineLive,
    "leaveStage",
    ()=>leaveStage,
    "listOnlineLiveInvitees",
    ()=>listOnlineLiveInvitees,
    "listOnlineLiveTargets",
    ()=>listOnlineLiveTargets,
    "listOnlineLives",
    ()=>listOnlineLives,
    "markAttendance",
    ()=>markAttendance,
    "markOnlinePresent",
    ()=>markOnlinePresent,
    "pingOnlineLive",
    ()=>pingOnlineLive,
    "postOnlineLiveMessage",
    ()=>postOnlineLiveMessage,
    "removeOnlineLiveGuest",
    ()=>removeOnlineLiveGuest,
    "resolveOnlineLiveViewer",
    ()=>resolveOnlineLiveViewer,
    "selfReportPresence",
    ()=>selfReportPresence,
    "setChatEnabled",
    ()=>setChatEnabled,
    "setGuestSpeak",
    ()=>setGuestSpeak,
    "setHandRaised",
    ()=>setHandRaised,
    "setStudentSpeak",
    ()=>setStudentSpeak,
    "startOnlineLive",
    ()=>startOnlineLive,
    "syncOnlineLiveToRegister",
    ()=>syncOnlineLiveToRegister,
    "updateOnlineLiveSettings",
    ()=>updateOnlineLiveSettings
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$active$2d$cours$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/active-cours.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cursus$2d$scope$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/cursus-scope.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging/messaging-types.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$assignments$2f$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/online-assignments/access.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$creneau$2d$saturday$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/creneau-saturday.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/online-live/errors.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guest$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/online-live/guest-policy.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guests$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/online-live/guests.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/timezone.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$sfu$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/online-live/sfu.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$video$2d$filters$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/online-live/video-filters.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/online-live/types.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cursus$2d$scope$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$assignments$2f$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guests$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cursus$2d$scope$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$assignments$2f$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guests$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
;
;
/**
 * Même périmètre que les devoirs en ligne : admin école + enseignant + élève,
 * branches Primaire / Secondaire, plus les invités nominatifs (personnel).
 * Les parents sont alertés par messagerie.
 */ /*
 * Profil du spectateur (enseignant / élève + classe) : stable pendant un live,
 * mais relu à chaque appel de polling. Gardé 60 s en mémoire par compte et
 * branche ; la session, elle, est toujours vérifiée.
 */ const VIEWER_TTL_MS = 60_000;
const viewerProfiles = new Map();
function cachedViewerProfile(key) {
    const hit = viewerProfiles.get(key);
    if (hit && Date.now() - hit.at < VIEWER_TTL_MS) return hit;
    if (hit) viewerProfiles.delete(key);
    return null;
}
function storeViewerProfile(key, profile) {
    if (viewerProfiles.size >= 5_000) {
        const now = Date.now();
        for (const [k, v] of viewerProfiles){
            if (now - v.at >= VIEWER_TTL_MS) viewerProfiles.delete(k);
        }
        if (viewerProfiles.size >= 5_000) viewerProfiles.clear();
    }
    viewerProfiles.set(key, {
        at: Date.now(),
        ...profile
    });
}
async function resolveOnlineLiveViewer() {
    const access = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$assignments$2f$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["enforceOnlineAssignmentAccess"])({
        // Membre du personnel aussi parent d'élève : admis s'il est invité.
        admitParent: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guests$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["hasOnlineLiveInvitation"]
    });
    const isAdmin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canManageOrganization"])(access.session);
    const profileKey = `${access.mode}|${access.userId}|${access.branchId}|${access.teacherId ?? ""}`;
    const cached = cachedViewerProfile(profileKey);
    if (access.mode === "manage") {
        let teacherId = cached ? cached.teacherId : undefined;
        if (teacherId === undefined) {
            teacherId = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$assignments$2f$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveTeacherIdForUser"])(access.userId, access.branchId, access.teacherId);
            storeViewerProfile(profileKey, {
                teacherId,
                student: null
            });
        }
        return {
            userId: access.userId,
            organizationId: access.organizationId,
            branchId: access.branchId,
            isAdmin,
            mode: "manage",
            teacherId,
            student: null
        };
    }
    let student = cached ? cached.student : undefined;
    if (student === undefined) {
        const [row] = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cursus$2d$scope$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["listAccessibleCursusStudents"])({
            role: "student",
            userId: access.userId,
            branchId: access.branchId
        });
        student = row ? {
            id: row.id,
            classId: row.classId
        } : null;
        storeViewerProfile(profileKey, {
            teacherId: null,
            student
        });
    }
    return {
        userId: access.userId,
        organizationId: access.organizationId,
        branchId: access.branchId,
        isAdmin: false,
        mode: "student",
        teacherId: null,
        student
    };
}
function canManageLive(viewer, live) {
    if (viewer.mode !== "manage") return false;
    return viewer.isAdmin || live.hostUserId === viewer.userId || Boolean(viewer.teacherId && live.teacherId === viewer.teacherId);
}
function seatOnLive(viewer, live) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guest$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveLiveSeat"])({
        userId: viewer.userId,
        studentClassId: viewer.student?.classId ?? null,
        liveClassIds: live.classes.map((c)=>c.classeId),
        guestUserIds: live.guests.map((g)=>g.userId)
    });
}
const NOT_CONCERNED = "Ce live ne vous concerne pas, ou votre invitation a été retirée.";
async function loadLiveForViewer(viewer, liveId) {
    const live = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLive.findFirst({
        where: {
            id: liveId,
            branchId: viewer.branchId
        },
        select: {
            id: true,
            branchId: true,
            organizationId: true,
            hostUserId: true,
            teacherId: true,
            status: true,
            startedAt: true,
            title: true,
            kind: true,
            schoolYearId: true,
            classes: {
                select: {
                    classeId: true
                }
            },
            guests: {
                where: {
                    userId: viewer.userId
                },
                select: {
                    userId: true
                }
            }
        }
    });
    if (!live) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Live introuvable.", 404);
    const canManage = canManageLive(viewer, live);
    const seat = seatOnLive(viewer, live);
    if (!canManage && !seat) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"](NOT_CONCERNED, 403);
    return {
        live,
        canManage,
        seat,
        isHost: live.hostUserId === viewer.userId
    };
}
function assertManage(canManage) {
    if (!canManage) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Réservé à l'enseignant du live.", 403);
    }
}
/* ------------------------------------------------------------------ */ /* Élèves ciblés                                                       */ /* ------------------------------------------------------------------ */ const personSelect = {
    id: true,
    name: true,
    prenom: true,
    postnom: true,
    image: true,
    telephone: true
};
async function listOnlineLiveTargets(params) {
    if (params.classIds.length === 0) return [];
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].classEnrollment.findMany({
        where: {
            branchId: params.branchId,
            classeId: {
                in: params.classIds
            },
            ...params.schoolYearId ? {
                schoolYearId: params.schoolYearId
            } : {},
            OR: [
                {
                    statusEnrollment: true
                },
                {
                    statusEnrollment: null
                }
            ]
        },
        select: {
            classeId: true,
            classe: {
                select: {
                    nameClasse: true
                }
            },
            student: {
                select: {
                    id: true,
                    branchMember: {
                        select: {
                            member: {
                                select: {
                                    user: {
                                        select: personSelect
                                    }
                                }
                            }
                        }
                    },
                    parent: {
                        select: {
                            id: true,
                            branchMember: {
                                select: {
                                    member: {
                                        select: {
                                            user: {
                                                select: personSelect
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    });
    return rows.filter((row)=>row.student).map((row)=>{
        const studentUser = row.student.branchMember?.member?.user ?? null;
        const parentUser = row.student.parent?.branchMember?.member?.user ?? null;
        return {
            studentId: row.student.id,
            classeId: row.classeId,
            className: row.classe?.nameClasse ?? null,
            studentUser,
            studentName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(studentUser),
            parentId: row.student.parent?.id ?? null,
            parentUser,
            parentName: parentUser ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(parentUser) : null
        };
    });
}
async function currentSchoolYearId(branchId) {
    const year = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].schoolYear.findFirst({
        where: {
            branchId,
            isCurrentYear: true,
            isArchived: false
        },
        select: {
            id: true
        }
    });
    return year?.id ?? null;
}
/** Crée / complète la feuille de présence (une ligne par élève ciblé). */ async function seedAttendance(liveId) {
    const live = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLive.findUniqueOrThrow({
        where: {
            id: liveId
        },
        select: {
            branchId: true,
            schoolYearId: true,
            classes: {
                select: {
                    classeId: true
                }
            }
        }
    });
    const targets = await listOnlineLiveTargets({
        branchId: live.branchId,
        classIds: live.classes.map((c)=>c.classeId),
        schoolYearId: live.schoolYearId
    });
    if (targets.length === 0) return 0;
    const created = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveAttendance.createMany({
        data: targets.map((t)=>({
                liveId,
                studentId: t.studentId,
                userId: t.studentUser?.id ?? null,
                classeId: t.classeId
            })),
        skipDuplicates: true
    });
    return created.count;
}
/** Qui l'organisateur peut inviter : toute l'école, ou ses propres élèves. */ async function inviteScope(viewer, schoolYearId) {
    if (viewer.mode !== "manage" || !viewer.isAdmin && !viewer.teacherId) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Réservé aux enseignants.", 403);
    }
    if (viewer.isAdmin || !viewer.teacherId) {
        return {
            branchId: viewer.branchId,
            schoolYearId,
            studentClassIds: null
        };
    }
    const teachings = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$assignments$2f$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["listTeacherTeachingsForDevoirs"])({
        branchId: viewer.branchId,
        teacherId: viewer.teacherId,
        ...schoolYearId ? {
            schoolYearId
        } : {}
    });
    return {
        branchId: viewer.branchId,
        schoolYearId,
        studentClassIds: [
            ...new Set(teachings.map((t)=>t.classeId))
        ]
    };
}
async function listOnlineLiveInvitees(viewer, role, query) {
    const scope = await inviteScope(viewer, await currentSchoolYearId(viewer.branchId));
    const found = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guests$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["searchOnlineLiveInvitees"])(scope, role, query);
    return {
        ...found,
        items: found.items.filter((item)=>item.userId !== viewer.userId)
    };
}
/**
 * Retire les comptes qui ont déjà leur place : organisateur, enseignant du
 * cours, élèves des classes ciblées (ils sont sur la feuille de présence).
 */ async function dropSeatedGuests(params) {
    const userIds = params.guests.map((g)=>g.userId);
    if (userIds.length === 0) return [];
    const memberUser = {
        branchMember: {
            select: {
                member: {
                    select: {
                        userId: true
                    }
                }
            }
        }
    };
    const [teacher, enrollments] = await Promise.all([
        params.teacherId ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teacher.findUnique({
            where: {
                id: params.teacherId
            },
            select: memberUser
        }) : null,
        params.classIds.length > 0 ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].classEnrollment.findMany({
            where: {
                classeId: {
                    in: params.classIds
                },
                ...params.schoolYearId ? {
                    schoolYearId: params.schoolYearId
                } : {},
                OR: [
                    {
                        statusEnrollment: true
                    },
                    {
                        statusEnrollment: null
                    }
                ],
                student: {
                    branchMember: {
                        member: {
                            userId: {
                                in: userIds
                            }
                        }
                    }
                }
            },
            select: {
                student: {
                    select: memberUser
                }
            }
        }) : []
    ]);
    const seated = new Set([
        params.hostUserId,
        teacher?.branchMember?.member.userId,
        ...enrollments.map((e)=>e.student?.branchMember.member.userId)
    ]);
    return params.guests.filter((g)=>!seated.has(g.userId));
}
async function createOnlineLive(viewer, input) {
    if (viewer.mode !== "manage") {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Réservé aux enseignants.", 403);
    }
    const title = input.title.trim().slice(0, 140);
    if (!title) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Le titre est obligatoire.");
    const classIds = Array.from(new Set(input.classIds.filter(Boolean)));
    const requestedGuests = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guest$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["uniqueGuests"])(input.guests ?? []);
    const audienceProblem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guest$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["audienceError"])({
        kind: input.kind,
        classCount: classIds.length,
        guests: requestedGuests
    });
    if (audienceProblem) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"](audienceProblem);
    if (Number.isNaN(input.scheduledAt.getTime())) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Date de début invalide.");
    }
    const courseId = input.kind === "COURSE" ? input.courseId || null : null;
    if (input.kind === "COURSE" && !courseId) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Choisissez le cours.");
    }
    const classes = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].classe.findMany({
        where: {
            id: {
                in: classIds
            },
            branchId: viewer.branchId
        },
        select: {
            id: true
        }
    });
    if (classes.length !== classIds.length) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Classe introuvable dans cette branche.");
    }
    // Enseignant : uniquement ses classes (et le cours affecté pour un cours).
    if (!viewer.isAdmin) {
        if (!viewer.teacherId) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Profil enseignant introuvable.", 403);
        }
        const teachings = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$assignments$2f$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["listTeacherTeachingsForDevoirs"])({
            branchId: viewer.branchId,
            teacherId: viewer.teacherId
        });
        for (const classId of classIds){
            const ok = teachings.some((t)=>t.classeId === classId && (!courseId || t.coursId === courseId));
            if (!ok) {
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Vous ne pouvez programmer un live que pour vos classes / cours affectés.", 403);
            }
        }
    }
    let teacherId = viewer.teacherId;
    if (viewer.isAdmin && courseId) {
        // Admin : rattacher l'enseignant affecté (il pourra animer le live).
        const teaching = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teaching.findFirst({
            where: {
                classeId: {
                    in: classIds
                },
                coursId: courseId,
                OR: [
                    {
                        statusTeaching: true
                    },
                    {
                        statusTeaching: null
                    }
                ]
            },
            select: {
                teacherId: true
            }
        });
        teacherId = teaching?.teacherId ?? teacherId;
    }
    if (courseId) {
        const cours = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].cours.findFirst({
            where: {
                id: courseId,
                branchId: viewer.branchId
            },
            select: {
                id: true
            }
        });
        if (!cours) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Cours introuvable.");
    }
    const schoolYearId = await currentSchoolYearId(viewer.branchId);
    const guests = requestedGuests.length ? await dropSeatedGuests({
        guests: await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guests$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveGuestsToInvite"])(await inviteScope(viewer, schoolYearId), input.kind, requestedGuests),
        hostUserId: viewer.userId,
        teacherId,
        classIds,
        schoolYearId
    }) : [];
    if (classIds.length === 0 && guests.length === 0) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Invitez au moins une autre personne que vous.");
    }
    const live = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLive.create({
        data: {
            organizationId: viewer.organizationId,
            branchId: viewer.branchId,
            schoolYearId,
            kind: input.kind,
            title,
            description: input.description?.trim().slice(0, 2000) || null,
            courseId,
            teacherId,
            hostUserId: viewer.userId,
            scheduledAt: input.scheduledAt,
            chatEnabled: input.chatEnabled ?? true,
            classes: {
                create: classIds.map((classeId)=>({
                        classeId
                    }))
            },
            guests: {
                create: guests.map((g)=>({
                        userId: g.userId,
                        role: g.role,
                        invitedById: viewer.userId
                    }))
            }
        },
        select: {
            id: true
        }
    });
    await seedAttendance(live.id);
    return live;
}
async function inviteOnlineLiveGuests(viewer, liveId, requested) {
    const { live, canManage } = await loadLiveForViewer(viewer, liveId);
    assertManage(canManage);
    if (live.status === "ENDED" || live.status === "CANCELLED") {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Ce live est terminé.");
    }
    const guests = await dropSeatedGuests({
        guests: await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guests$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveGuestsToInvite"])(await inviteScope(viewer, live.schoolYearId), live.kind, requested),
        hostUserId: live.hostUserId,
        teacherId: live.teacherId,
        classIds: live.classes.map((c)=>c.classeId),
        schoolYearId: live.schoolYearId
    });
    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveGuest.findMany({
        where: {
            liveId
        },
        select: {
            userId: true
        }
    });
    const already = new Set(existing.map((g)=>g.userId));
    const added = guests.filter((g)=>!already.has(g.userId));
    if (added.length === 0) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Ces personnes participent déjà à ce live.");
    }
    if (already.size + added.length > __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guest$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ONLINE_LIVE_MAX_GUESTS"]) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"](`${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guest$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ONLINE_LIVE_MAX_GUESTS"]} invités au maximum.`);
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveGuest.createMany({
        data: added.map((g)=>({
                liveId,
                userId: g.userId,
                role: g.role,
                invitedById: viewer.userId
            })),
        skipDuplicates: true
    });
    return {
        userIds: added.map((g)=>g.userId),
        phase: live.status === "LIVE" ? "started" : "scheduled"
    };
}
async function removeOnlineLiveGuest(viewer, liveId, userId) {
    const { live, canManage } = await loadLiveForViewer(viewer, liveId);
    assertManage(canManage);
    if (live.status === "ENDED" || live.status === "CANCELLED") {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Ce live est terminé.");
    }
    if (live.classes.length === 0) {
        const others = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveGuest.count({
            where: {
                liveId,
                userId: {
                    not: userId
                }
            }
        });
        if (others === 0) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("C'est le dernier invité : ajoutez quelqu'un d'autre avant de le retirer.");
        }
    }
    const removed = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveGuest.deleteMany({
        where: {
            liveId,
            userId
        }
    });
    if (removed.count > 0 && live.status === "LIVE") {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$sfu$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["removeOnlineLiveParticipant"])({
            liveId,
            identity: userId
        });
    }
}
async function startOnlineLive(viewer, liveId) {
    const { live, canManage } = await loadLiveForViewer(viewer, liveId);
    assertManage(canManage);
    if (live.status === "ENDED" || live.status === "CANCELLED") {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Ce live est terminé.");
    }
    if (live.status !== "LIVE") {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLive.update({
            where: {
                id: liveId
            },
            data: {
                status: "LIVE",
                startedAt: live.startedAt ?? new Date(),
                // L'enseignant qui démarre devient l'hôte (caméra principale).
                hostUserId: viewer.userId
            }
        });
    }
    await seedAttendance(liveId);
    return {
        started: live.status !== "LIVE"
    };
}
async function endOnlineLive(viewer, liveId) {
    const { live, canManage } = await loadLiveForViewer(viewer, liveId);
    assertManage(canManage);
    if (live.status === "ENDED") return;
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLive.update({
            where: {
                id: liveId
            },
            data: {
                status: live.status === "LIVE" ? "ENDED" : "CANCELLED",
                endedAt: new Date()
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveAttendance.updateMany({
            where: {
                liveId
            },
            data: {
                handRaisedAt: null,
                canSpeak: false
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveGuest.updateMany({
            where: {
                liveId
            },
            data: {
                handRaisedAt: null,
                canSpeak: false
            }
        })
    ]);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$sfu$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["closeOnlineLiveRoom"])(liveId);
}
async function issueOnlineLiveToken(viewer, liveId) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$sfu$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isOnlineLiveSfuConfigured"])()) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("La diffusion vidéo n'est pas configurée sur ce serveur (LiveKit).", 503);
    }
    const { live, canManage, seat } = await loadLiveForViewer(viewer, liveId);
    if (live.status !== "LIVE") {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Le live n'a pas encore commencé.");
    }
    const user = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.findUnique({
        where: {
            id: viewer.userId
        },
        select: {
            name: true,
            prenom: true,
            postnom: true
        }
    });
    let role = canManage ? "host" : "viewer";
    if (!canManage) {
        const row = seat === "student" && viewer.student ? await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveAttendance.findUnique({
            where: {
                liveId_studentId: {
                    liveId,
                    studentId: viewer.student.id
                }
            },
            select: {
                canSpeak: true
            }
        }) : await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveGuest.findUnique({
            where: {
                liveId_userId: {
                    liveId,
                    userId: viewer.userId
                }
            },
            select: {
                canSpeak: true
            }
        });
        if (row?.canSpeak) role = "speaker";
    }
    const minted = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$sfu$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["mintOnlineLiveToken"])({
        liveId,
        identity: viewer.userId,
        name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(user),
        role,
        guest: !canManage && seat === "guest"
    });
    return {
        ...minted,
        role
    };
}
/* ------------------------------------------------------------------ */ /* Présence : élèves des classes et invités                            */ /* ------------------------------------------------------------------ */ async function requireStudentRow(viewer, liveId) {
    if (!viewer.student) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Réservé aux élèves de la classe.", 403);
    }
    const { live, seat } = await loadLiveForViewer(viewer, liveId);
    // Élève invité hors de sa classe : il n'est pas sur la feuille de présence.
    if (seat !== "student") {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Réservé aux élèves de la classe.", 403);
    }
    const studentId = viewer.student.id;
    const row = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveAttendance.upsert({
        where: {
            liveId_studentId: {
                liveId,
                studentId
            }
        },
        create: {
            liveId,
            studentId,
            userId: viewer.userId,
            classeId: viewer.student.classId
        },
        update: {}
    });
    return {
        live,
        row
    };
}
/** Main levée / parole d'un participant, élève de la classe ou invité. */ async function updateMyStage(viewer, liveId, data, options) {
    const { live, seat } = await loadLiveForViewer(viewer, liveId);
    if (options.requireLive && live.status !== "LIVE") {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Le live n'est pas en cours.");
    }
    if (seat === "guest") {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveGuest.updateMany({
            where: {
                liveId,
                userId: viewer.userId
            },
            data
        });
        return;
    }
    const { row } = await requireStudentRow(viewer, liveId);
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveAttendance.update({
        where: {
            id: row.id
        },
        data
    });
}
async function pingOnlineLive(viewer, liveId) {
    // Chemin rapide (appel le plus fréquent) : accès vérifié sur l'état partagé,
    // puis UNE requête. Les colonnes sont des timestamp sans fuseau, en UTC.
    const snapshot = await loadLiveSnapshot(liveId);
    const { live: shared, seat } = assertSnapshotAccess(viewer, snapshot);
    if (shared.status !== "LIVE") return;
    if (seat === "guest") {
        const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$queryRaw`
      update "OnlineLiveGuest"
         set "watchedSeconds" = "watchedSeconds" + case
               when "lastSeenAt" is null then 0
               else round(least(30, greatest(0,
                      extract(epoch from (timezone('utc', now()) - "lastSeenAt")))))::int
             end,
             "firstJoinedAt" = coalesce("firstJoinedAt", timezone('utc', now())),
             "lastSeenAt" = timezone('utc', now()),
             "updatedAt" = timezone('utc', now())
       where "liveId" = ${liveId} and "userId" = ${viewer.userId}
      returning ("watchedSeconds" = 0) as arrived`;
        // Première connexion : l'hôte voit l'invité arriver tout de suite.
        if (rows[0]?.arrived) invalidateOnlineLiveState(liveId);
        return;
    }
    if (seat !== "student" || !viewer.student) return;
    const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$executeRaw`
    update "OnlineLiveAttendance"
       set "watchedSeconds" = "watchedSeconds" + case
             when "lastSeenAt" is null then 0
             else round(least(30, greatest(0,
                    extract(epoch from (timezone('utc', now()) - "lastSeenAt")))))::int
           end,
           "firstJoinedAt" = coalesce("firstJoinedAt", timezone('utc', now())),
           "lastSeenAt" = timezone('utc', now()),
           "userId" = ${viewer.userId},
           "updatedAt" = timezone('utc', now())
     where "liveId" = ${liveId} and "studentId" = ${viewer.student.id}`;
    if (updated > 0) return;
    // Première connexion de l'élève à ce live : création de sa ligne.
    const { live, row } = await requireStudentRow(viewer, liveId);
    invalidateOnlineLiveState(liveId);
    if (live.status !== "LIVE") return;
    const now = new Date();
    const delta = row.lastSeenAt ? Math.min(30, Math.max(0, (now.getTime() - row.lastSeenAt.getTime()) / 1000)) : 0;
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveAttendance.update({
        where: {
            id: row.id
        },
        data: {
            lastSeenAt: now,
            firstJoinedAt: row.firstJoinedAt ?? now,
            watchedSeconds: {
                increment: Math.round(delta)
            },
            userId: viewer.userId
        }
    });
}
async function leaveOnlineLive(viewer, liveId) {
    const data = {
        lastSeenAt: new Date(Date.now() - __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ONLINE_LIVE_ONLINE_MS"] - 1000)
    };
    if (viewer.student) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveAttendance.updateMany({
            where: {
                liveId,
                studentId: viewer.student.id
            },
            data
        });
    }
    // Invité jamais venu : ne pas faire croire qu'il a été vu.
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveGuest.updateMany({
        where: {
            liveId,
            userId: viewer.userId,
            firstJoinedAt: {
                not: null
            }
        },
        data
    });
}
async function selfReportPresence(viewer, liveId) {
    const { live, row } = await requireStudentRow(viewer, liveId);
    if (live.status !== "LIVE") {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Le live n'est pas en cours.");
    }
    if (row.selfReportedAt) return row.status;
    const late = live.startedAt != null && Date.now() - live.startedAt.getTime() > __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ONLINE_LIVE_LATE_AFTER_MS"];
    // Ne pas écraser un statut déjà posé par l'enseignant.
    const status = row.markedAt ? row.status : late ? "LATE" : "PRESENT";
    const now = new Date();
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveAttendance.update({
        where: {
            id: row.id
        },
        data: {
            status,
            selfReportedAt: now,
            lastSeenAt: now,
            firstJoinedAt: row.firstJoinedAt ?? now
        }
    });
    return status;
}
async function setHandRaised(viewer, liveId, raised) {
    await updateMyStage(viewer, liveId, {
        handRaisedAt: raised ? new Date() : null
    }, {
        requireLive: true
    });
}
async function markAttendance(viewer, liveId, studentIds, status) {
    const { canManage } = await loadLiveForViewer(viewer, liveId);
    assertManage(canManage);
    const ids = Array.from(new Set(studentIds)).slice(0, 500);
    if (ids.length === 0) return 0;
    const res = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveAttendance.updateMany({
        where: {
            liveId,
            studentId: {
                in: ids
            }
        },
        data: {
            status,
            markedById: viewer.userId,
            markedAt: new Date()
        }
    });
    return res.count;
}
async function markOnlinePresent(viewer, liveId) {
    const { canManage } = await loadLiveForViewer(viewer, liveId);
    assertManage(canManage);
    const res = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveAttendance.updateMany({
        where: {
            liveId,
            lastSeenAt: {
                gte: new Date(Date.now() - __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ONLINE_LIVE_ONLINE_MS"])
            },
            status: {
                in: [
                    "ABSENT"
                ]
            }
        },
        data: {
            status: "PRESENT",
            markedById: viewer.userId,
            markedAt: new Date()
        }
    });
    return res.count;
}
/** Refuse une montée de plus quand la scène (élèves + invités) est pleine. */ async function assertStageRoom(liveId, except) {
    const [students, guests] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveAttendance.count({
            where: {
                liveId,
                canSpeak: true,
                ...except.studentId ? {
                    studentId: {
                        not: except.studentId
                    }
                } : {}
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveGuest.count({
            where: {
                liveId,
                canSpeak: true,
                ...except.userId ? {
                    userId: {
                        not: except.userId
                    }
                } : {}
            }
        })
    ]);
    if (students + guests >= __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ONLINE_LIVE_MAX_ON_STAGE"]) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"](`Scène pleine (${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ONLINE_LIVE_MAX_ON_STAGE"]} personnes) : faites d'abord descendre quelqu'un.`);
    }
}
async function setGuestSpeak(viewer, liveId, userId, canSpeak) {
    const { live, canManage } = await loadLiveForViewer(viewer, liveId);
    assertManage(canManage);
    if (live.status !== "LIVE") {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Le live n'est pas en cours.");
    }
    if (canSpeak) await assertStageRoom(liveId, {
        userId
    });
    const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveGuest.updateMany({
        where: {
            liveId,
            userId
        },
        data: {
            canSpeak,
            handRaisedAt: null
        }
    });
    if (updated.count === 0) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Invité introuvable sur ce live.", 404);
    }
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$sfu$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["setOnlineLiveSpeaker"])({
        liveId,
        identity: userId,
        canSpeak
    });
}
async function setStudentSpeak(viewer, liveId, studentId, canSpeak) {
    const { live, canManage } = await loadLiveForViewer(viewer, liveId);
    assertManage(canManage);
    if (live.status !== "LIVE") {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Le live n'est pas en cours.");
    }
    const row = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveAttendance.findUnique({
        where: {
            liveId_studentId: {
                liveId,
                studentId
            }
        },
        select: {
            id: true,
            userId: true
        }
    });
    if (!row) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Élève introuvable sur ce live.", 404);
    if (canSpeak) await assertStageRoom(liveId, {
        studentId
    });
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveAttendance.update({
        where: {
            id: row.id
        },
        data: {
            canSpeak,
            handRaisedAt: null
        }
    });
    if (row.userId) {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$sfu$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["setOnlineLiveSpeaker"])({
            liveId,
            identity: row.userId,
            canSpeak
        });
    }
}
async function leaveStage(viewer, liveId) {
    await updateMyStage(viewer, liveId, {
        canSpeak: false,
        handRaisedAt: null
    }, {
        requireLive: false
    });
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$sfu$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["setOnlineLiveSpeaker"])({
        liveId,
        identity: viewer.userId,
        canSpeak: false
    });
}
async function updateOnlineLiveSettings(viewer, liveId, settings) {
    const { canManage } = await loadLiveForViewer(viewer, liveId);
    assertManage(canManage);
    if (settings.videoFilter !== undefined && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$video$2d$filters$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isOnlineLiveVideoFilterId"])(settings.videoFilter)) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Filtre inconnu.");
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
        await tx.onlineLive.update({
            where: {
                id: liveId
            },
            data: {
                ...settings.videoFilter !== undefined ? {
                    videoFilter: settings.videoFilter
                } : {},
                ...settings.stageRequestsEnabled !== undefined ? {
                    stageRequestsEnabled: settings.stageRequestsEnabled
                } : {}
            }
        });
        // Fermeture des montées : les demandes en attente tombent.
        if (settings.stageRequestsEnabled === false) {
            const pending = {
                where: {
                    liveId,
                    canSpeak: false,
                    handRaisedAt: {
                        not: null
                    }
                },
                data: {
                    handRaisedAt: null
                }
            };
            await tx.onlineLiveAttendance.updateMany(pending);
            await tx.onlineLiveGuest.updateMany(pending);
        }
    });
}
/* ------------------------------------------------------------------ */ /* Validation dans le registre de présences                            */ /* ------------------------------------------------------------------ */ function minutesToHm(total) {
    const m = (Math.round(total) % 1440 + 1440) % 1440;
    return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}
async function syncOnlineLiveToRegister(viewer, liveId) {
    const { canManage } = await loadLiveForViewer(viewer, liveId);
    assertManage(canManage);
    const live = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLive.findUniqueOrThrow({
        where: {
            id: liveId
        },
        select: {
            id: true,
            kind: true,
            status: true,
            courseId: true,
            teacherId: true,
            schoolYearId: true,
            startedAt: true,
            endedAt: true,
            classes: {
                select: {
                    classe: {
                        select: {
                            id: true,
                            nameClasse: true
                        }
                    }
                }
            }
        }
    });
    if (live.kind !== "COURSE" || !live.courseId) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Seuls les cours (liés à un cours affecté) vont dans le registre.");
    }
    if (!live.startedAt || live.status !== "LIVE" && live.status !== "ENDED") {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Le live n'a pas eu lieu.");
    }
    // Les dossiers d'absence sont datés du jour : valider le jour même.
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calendarDateKeyInTimezone"])(live.startedAt) !== (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calendarDateKeyInTimezone"])(new Date())) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("La validation dans le registre se fait le jour du live.");
    }
    const date = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["startOfTodayInTimezone"])(live.startedAt);
    const startMin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toMinutes"])(live.startedAt);
    let endMin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toMinutes"])(live.endedAt ?? new Date());
    if (endMin <= startMin) endMin = startMin + 45;
    const startTime = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$creneau$2d$saturday$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["hmToUtcTimeDate"])(minutesToHm(startMin));
    const endTime = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$creneau$2d$saturday$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["hmToUtcTimeDate"])(minutesToHm(Math.min(endMin, 1439)));
    if (!startTime || !endTime) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Horaire du live invalide.");
    }
    const now = new Date();
    const writes = [];
    const skippedClasses = [];
    let sessions = 0;
    for (const { classe } of live.classes){
        const teaching = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teaching.findFirst({
            where: {
                classeId: classe.id,
                coursId: live.courseId,
                ...live.schoolYearId ? {
                    schoolYearId: live.schoolYearId
                } : {},
                OR: [
                    {
                        statusTeaching: true
                    },
                    {
                        statusTeaching: null
                    }
                ]
            },
            select: {
                id: true,
                teacherId: true,
                schoolYearId: true
            }
        });
        if (!teaching) {
            skippedClasses.push(classe.nameClasse);
            continue;
        }
        const session = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.upsert({
            where: {
                teachingId_date_startTime: {
                    teachingId: teaching.id,
                    date,
                    startTime
                }
            },
            update: {
                endTime,
                branchId: viewer.branchId,
                isClosed: true,
                closedAt: now,
                validatedByTeacherId: live.teacherId ?? teaching.teacherId
            },
            create: {
                teachingId: teaching.id,
                branchId: viewer.branchId,
                date,
                startTime,
                endTime,
                schoolYearId: teaching.schoolYearId,
                isClosed: true,
                closedAt: now,
                validatedByTeacherId: live.teacherId ?? teaching.teacherId
            },
            select: {
                id: true
            }
        });
        sessions += 1;
        const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveAttendance.findMany({
            where: {
                liveId,
                classeId: classe.id
            },
            select: {
                studentId: true,
                status: true,
                selfReportedAt: true,
                firstJoinedAt: true
            }
        });
        for (const row of rows){
            const attended = row.status === "PRESENT" || row.status === "LATE";
            const checkIn = attended ? row.selfReportedAt ?? row.firstJoinedAt ?? live.startedAt : null;
            const saved = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].studentAttendance.upsert({
                where: {
                    branchId_sessionId_studentId: {
                        branchId: viewer.branchId,
                        sessionId: session.id,
                        studentId: row.studentId
                    }
                },
                update: {
                    status: row.status,
                    checkIn,
                    remark: "Cours en ligne (live)"
                },
                create: {
                    branchId: viewer.branchId,
                    sessionId: session.id,
                    studentId: row.studentId,
                    status: row.status,
                    checkIn,
                    remark: "Cours en ligne (live)"
                },
                select: {
                    id: true
                }
            });
            writes.push({
                studentId: row.studentId,
                sessionId: session.id,
                attendanceId: saved.id,
                status: row.status,
                checkIn
            });
        }
    }
    if (sessions === 0) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Aucune affectation classe / cours trouvée : rien à enregistrer.");
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLive.update({
        where: {
            id: liveId
        },
        data: {
            registerSyncedAt: now,
            registerSyncedById: viewer.userId
        }
    });
    return {
        sessions,
        students: writes.length,
        absents: writes.filter((w)=>w.status === "ABSENT").length,
        skippedClasses,
        writes
    };
}
async function postOnlineLiveMessage(viewer, liveId, rawBody) {
    const { live, canManage } = await loadLiveForViewer(viewer, liveId);
    if (live.status !== "LIVE") {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Le live n'est pas en cours.");
    }
    const body = rawBody.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "").trim().slice(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ONLINE_LIVE_MESSAGE_MAX"]);
    if (!body) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Message vide.");
    if (!canManage) {
        const full = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLive.findUnique({
            where: {
                id: liveId
            },
            select: {
                chatEnabled: true
            }
        });
        if (!full?.chatEnabled) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("L'enseignant a fermé les commentaires.");
        }
        const recent = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveMessage.count({
            where: {
                liveId,
                userId: viewer.userId,
                createdAt: {
                    gte: new Date(Date.now() - 10_000)
                }
            }
        });
        if (recent >= 4) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Doucement : patientez quelques secondes.");
        }
    }
    const message = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveMessage.create({
        data: {
            liveId,
            userId: viewer.userId,
            body
        },
        select: {
            id: true
        }
    });
    return message;
}
async function setChatEnabled(viewer, liveId, enabled) {
    const { canManage } = await loadLiveForViewer(viewer, liveId);
    assertManage(canManage);
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLive.update({
        where: {
            id: liveId
        },
        data: {
            chatEnabled: enabled
        }
    });
}
/* ------------------------------------------------------------------ */ /* État (polling)                                                      */ /* ------------------------------------------------------------------ */ const CHAT_KEEP = 60;
/*
 * Plusieurs lives en parallèle, chacun avec des dizaines d'élèves qui
 * interrogent l'état toutes les quelques secondes : sans partage, chaque
 * appel relit toute la liste de la classe (N élèves × N lignes). On lit donc
 * l'état d'un live UNE fois pour tous ses spectateurs (cache court, appels
 * simultanés fusionnés), puis on en dérive la vue de chacun en mémoire.
 * Toute action (hors battement de présence) invalide le cache du live.
 */ const SNAPSHOT_TTL_MS = 1_500;
const SNAPSHOT_MAX_ENTRIES = 500;
const snapshots = new Map();
async function fetchLiveSnapshot(liveId) {
    const [live, messages, attendance, guests] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLive.findUnique({
            where: {
                id: liveId
            },
            select: {
                id: true,
                branchId: true,
                teacherId: true,
                title: true,
                kind: true,
                status: true,
                scheduledAt: true,
                startedAt: true,
                endedAt: true,
                chatEnabled: true,
                videoFilter: true,
                stageRequestsEnabled: true,
                registerSyncedAt: true,
                courseId: true,
                hostUserId: true,
                host: {
                    select: personSelect
                },
                cours: {
                    select: {
                        nameCours: true
                    }
                },
                classes: {
                    select: {
                        classeId: true,
                        classe: {
                            select: {
                                id: true,
                                nameClasse: true
                            }
                        }
                    }
                },
                guests: {
                    select: {
                        userId: true
                    }
                }
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveMessage.findMany({
            where: {
                liveId
            },
            orderBy: {
                createdAt: "desc"
            },
            take: CHAT_KEEP,
            select: {
                id: true,
                body: true,
                createdAt: true,
                user: {
                    select: personSelect
                }
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveAttendance.findMany({
            where: {
                liveId
            },
            select: {
                studentId: true,
                userId: true,
                status: true,
                selfReportedAt: true,
                markedAt: true,
                lastSeenAt: true,
                watchedSeconds: true,
                handRaisedAt: true,
                canSpeak: true,
                classeId: true,
                student: {
                    select: {
                        branchMember: {
                            select: {
                                member: {
                                    select: {
                                        user: {
                                            select: personSelect
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveGuest.findMany({
            where: {
                liveId
            },
            select: {
                userId: true,
                role: true,
                notifiedAt: true,
                firstJoinedAt: true,
                lastSeenAt: true,
                watchedSeconds: true,
                handRaisedAt: true,
                canSpeak: true,
                user: {
                    select: personSelect
                }
            }
        })
    ]);
    return {
        live,
        messages,
        attendance,
        guests
    };
}
function loadLiveSnapshot(liveId) {
    const now = Date.now();
    const hit = snapshots.get(liveId);
    if (hit && now - hit.at < SNAPSHOT_TTL_MS) return hit.promise;
    if (snapshots.size >= SNAPSHOT_MAX_ENTRIES) {
        for (const [key, entry] of snapshots){
            if (now - entry.at >= SNAPSHOT_TTL_MS) snapshots.delete(key);
        }
    }
    const promise = fetchLiveSnapshot(liveId);
    snapshots.set(liveId, {
        at: now,
        promise
    });
    promise.catch(()=>{
        if (snapshots.get(liveId)?.promise === promise) snapshots.delete(liveId);
    });
    return promise;
}
function invalidateOnlineLiveState(liveId) {
    snapshots.delete(liveId);
}
/** Mêmes règles que loadLiveForViewer, sur l'état partagé (sans requête). */ function assertSnapshotAccess(viewer, snapshot) {
    const live = snapshot.live;
    if (!live || live.branchId !== viewer.branchId) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]("Live introuvable.", 404);
    }
    const canManage = canManageLive(viewer, live);
    const seat = seatOnLive(viewer, live);
    if (!canManage && !seat) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"](NOT_CONCERNED, 403);
    return {
        live,
        canManage,
        seat
    };
}
/** Mains levées d'abord, puis en ligne, puis alphabétique. */ function byAttention(a, b) {
    if (Boolean(a.handRaisedAt) !== Boolean(b.handRaisedAt)) {
        return a.handRaisedAt ? -1 : 1;
    }
    if (a.online !== b.online) return a.online ? -1 : 1;
    return a.name.localeCompare(b.name, "fr");
}
async function getOnlineLiveState(viewer, liveId) {
    const snapshot = await loadLiveSnapshot(liveId);
    const { live, canManage, seat } = assertSnapshotAccess(viewer, snapshot);
    const { messages, attendance, guests } = snapshot;
    const participants = [
        ...attendance,
        ...guests
    ];
    const onlineSince = new Date(Date.now() - __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ONLINE_LIVE_ONLINE_MS"]);
    const classNames = new Map(live.classes.map((c)=>[
            c.classe.id,
            c.classe.nameClasse
        ]));
    const isOnline = (d)=>d != null && d >= onlineSince;
    const mine = seat === "student" ? attendance.find((a)=>a.studentId === viewer.student?.id) : undefined;
    const myGuest = seat === "guest" ? guests.find((g)=>g.userId === viewer.userId) : undefined;
    const guestRows = canManage ? guests.map((g)=>({
            userId: g.userId,
            role: g.role,
            name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(g.user),
            image: g.user.image,
            notifiedAt: g.notifiedAt?.toISOString() ?? null,
            joined: g.firstJoinedAt != null,
            online: isOnline(g.lastSeenAt),
            watchedSeconds: g.watchedSeconds,
            handRaisedAt: g.handRaisedAt?.toISOString() ?? null,
            canSpeak: g.canSpeak
        })).sort(byAttention) : undefined;
    const roster = canManage ? attendance.map((a)=>{
        const user = a.student.branchMember?.member?.user ?? null;
        return {
            studentId: a.studentId,
            userId: a.userId,
            name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(user),
            image: user?.image ?? null,
            className: a.classeId ? classNames.get(a.classeId) ?? null : null,
            status: a.status,
            selfReportedAt: a.selfReportedAt?.toISOString() ?? null,
            markedAt: a.markedAt?.toISOString() ?? null,
            online: isOnline(a.lastSeenAt),
            watchedSeconds: a.watchedSeconds,
            handRaisedAt: a.handRaisedAt?.toISOString() ?? null,
            canSpeak: a.canSpeak
        };
    }).sort(byAttention) : undefined;
    return {
        id: live.id,
        title: live.title,
        kind: live.kind,
        status: live.status,
        scheduledAt: live.scheduledAt.toISOString(),
        startedAt: live.startedAt?.toISOString() ?? null,
        endedAt: live.endedAt?.toISOString() ?? null,
        courseName: live.cours?.nameCours ?? null,
        classes: live.classes.map((c)=>({
                id: c.classe.id,
                name: c.classe.nameClasse
            })),
        host: {
            userId: live.hostUserId,
            name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(live.host),
            image: live.host.image
        },
        chatEnabled: live.chatEnabled,
        videoFilter: live.videoFilter ?? "natural",
        stageRequestsEnabled: live.stageRequestsEnabled,
        onStageCount: participants.filter((p)=>p.canSpeak).length,
        canSyncRegister: canManage && live.kind === "COURSE" && Boolean(live.courseId),
        registerSyncedAt: live.registerSyncedAt?.toISOString() ?? null,
        onlineCount: participants.filter((p)=>isOnline(p.lastSeenAt)).length,
        presentCount: attendance.filter((a)=>a.status === "PRESENT" || a.status === "LATE").length,
        studentCount: attendance.length,
        guestCount: guests.length,
        guestJoinedCount: guests.filter((g)=>g.firstJoinedAt).length,
        handsRaised: participants.filter((p)=>p.handRaisedAt).length,
        messages: messages.slice().reverse().map((m)=>({
                id: m.id,
                body: m.body,
                createdAt: m.createdAt.toISOString(),
                user: {
                    id: m.user.id,
                    name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(m.user),
                    image: m.user.image
                },
                isHost: m.user.id === live.hostUserId
            })),
        me: mine ? {
            as: "student",
            status: mine.status,
            selfReportedAt: mine.selfReportedAt?.toISOString() ?? null,
            handRaisedAt: mine.handRaisedAt?.toISOString() ?? null,
            canSpeak: mine.canSpeak
        } : myGuest ? {
            as: "guest",
            status: null,
            selfReportedAt: null,
            handRaisedAt: myGuest.handRaisedAt?.toISOString() ?? null,
            canSpeak: myGuest.canSpeak
        } : null,
        canManage,
        ...roster ? {
            roster
        } : {},
        ...guestRows ? {
            guests: guestRows
        } : {}
    };
}
async function listOnlineLives(viewer) {
    const since = new Date(Date.now() - 30 * 24 * 3600_000);
    const invited = {
        guests: {
            some: {
                userId: viewer.userId
            }
        }
    };
    const where = viewer.mode === "student" ? {
        branchId: viewer.branchId,
        status: {
            not: "CANCELLED"
        },
        OR: [
            {
                classes: {
                    some: {
                        classeId: viewer.student?.classId ?? "__none__"
                    }
                }
            },
            invited
        ],
        scheduledAt: {
            gte: since
        }
    } : {
        branchId: viewer.branchId,
        scheduledAt: {
            gte: since
        },
        ...viewer.isAdmin ? {} : {
            OR: [
                {
                    hostUserId: viewer.userId
                },
                {
                    teacherId: viewer.teacherId ?? "__none__"
                },
                {
                    ...invited,
                    status: {
                        not: "CANCELLED"
                    }
                }
            ]
        }
    };
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLive.findMany({
        where,
        orderBy: [
            {
                scheduledAt: "desc"
            }
        ],
        take: 100,
        select: {
            id: true,
            title: true,
            kind: true,
            status: true,
            scheduledAt: true,
            startedAt: true,
            endedAt: true,
            hostUserId: true,
            teacherId: true,
            branchId: true,
            host: {
                select: personSelect
            },
            cours: {
                select: {
                    nameCours: true
                }
            },
            classes: {
                select: {
                    classeId: true,
                    classe: {
                        select: {
                            id: true,
                            nameClasse: true
                        }
                    }
                }
            },
            attendances: {
                select: {
                    status: true,
                    studentId: true
                }
            },
            guests: {
                select: {
                    userId: true,
                    firstJoinedAt: true
                }
            }
        }
    });
    return rows.map((row)=>{
        const mine = viewer.student ? row.attendances.find((a)=>a.studentId === viewer.student.id) : undefined;
        return {
            id: row.id,
            title: row.title,
            kind: row.kind,
            status: row.status,
            scheduledAt: row.scheduledAt.toISOString(),
            startedAt: row.startedAt?.toISOString() ?? null,
            endedAt: row.endedAt?.toISOString() ?? null,
            courseName: row.cours?.nameCours ?? null,
            hostName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(row.host),
            classes: row.classes.map((c)=>({
                    id: c.classe.id,
                    name: c.classe.nameClasse
                })),
            presentCount: row.attendances.filter((a)=>a.status === "PRESENT" || a.status === "LATE").length,
            studentCount: row.attendances.length,
            guestCount: row.guests.length,
            guestJoinedCount: row.guests.filter((g)=>g.firstJoinedAt).length,
            invited: row.guests.some((g)=>g.userId === viewer.userId),
            canManage: canManageLive(viewer, row),
            ...viewer.student ? {
                myStatus: mine?.status ?? null
            } : {}
        };
    });
}
async function getOnlineLiveFormOptions(viewer) {
    if (viewer.mode !== "manage") return null;
    if (!viewer.isAdmin) {
        // Personnel invité : il suit, il ne programme pas.
        if (!viewer.teacherId) return null;
        const yearId = await currentSchoolYearId(viewer.branchId);
        const rows = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$assignments$2f$access$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["listTeacherTeachingsForDevoirs"])({
            branchId: viewer.branchId,
            teacherId: viewer.teacherId,
            ...yearId ? {
                schoolYearId: yearId
            } : {}
        });
        const classes = new Map();
        const courses = new Map();
        for (const t of rows){
            classes.set(t.classeId, t.classe?.nameClasse ?? "");
            courses.set(t.coursId, t.cours?.nameCours ?? "");
        }
        return {
            classes: [
                ...classes
            ].map(([id, label])=>({
                    id,
                    label
                })),
            courses: [
                ...courses
            ].map(([id, label])=>({
                    id,
                    label
                })),
            teachings: rows.map((t)=>({
                    classId: t.classeId,
                    courseId: t.coursId
                }))
        };
    }
    const [classes, courses] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].classe.findMany({
            where: {
                branchId: viewer.branchId
            },
            orderBy: {
                nameClasse: "asc"
            },
            select: {
                id: true,
                nameClasse: true
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].cours.findMany({
            where: {
                branchId: viewer.branchId,
                ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$active$2d$cours$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["activeCoursStatusFilter"]
            },
            orderBy: {
                nameCours: "asc"
            },
            select: {
                id: true,
                nameCours: true
            }
        })
    ]);
    return {
        classes: classes.map((c)=>({
                id: c.id,
                label: c.nameClasse
            })),
        courses: courses.map((c)=>({
                id: c.id,
                label: c.nameCours
            })),
        teachings: null
    };
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/online-live/http.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "onlineLiveErrorResponse",
    ()=>onlineLiveErrorResponse
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/online-live/service.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/online-live/errors.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
function onlineLiveErrorResponse(error) {
    const digest = error?.digest;
    if (typeof digest === "string" && digest.startsWith("NEXT_")) throw error;
    if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OnlineLiveError"]) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: error.message
        }, {
            status: error.status
        });
    }
    console.error("[online-live]", error);
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        error: "Erreur inattendue sur le live."
    }, {
        status: 500
    });
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/email/send-online-live-invitation-email.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "sendOnlineLiveInvitationEmail",
    ()=>sendOnlineLiveInvitationEmail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/email-layout.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/mailer.ts [app-route] (ecmascript)");
;
;
async function sendOnlineLiveInvitationEmail(input) {
    const text = [
        input.intro,
        "",
        ...input.rows.map((row)=>`${row.label} : ${row.value}`),
        "",
        `Rejoindre : ${input.href}`,
        "",
        input.note
    ].join("\n");
    const html = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["emailLayoutHtml"])({
        appName: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_APP_NAME"],
        title: input.title,
        intro: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(input.intro),
        bodyHtml: `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["emailInfoCard"])(input.rows.map((row)=>({
                label: row.label,
                valueHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(row.value).replace(/\n/g, "<br />")
            })))}<p style="margin:0;font-size:13px;line-height:1.6;color:#64748b;">${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeHtml"])(input.note)}</p>`,
        cta: {
            href: input.href,
            label: "Rejoindre"
        },
        branchContact: {
            name: input.branch.name,
            phone: input.branch.tel ?? undefined,
            address: input.branch.adresse ?? undefined
        }
    });
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendMail"])({
        to: input.to,
        subject: input.subject,
        text,
        html,
        organizationId: input.organizationId,
        notificationEvent: "liveCourse",
        // La messagerie école part à part, avec sa propre carte (cf. notify.ts).
        whatsappTo: null
    });
}
}),
"[project]/lib/online-live/notify.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "notifyOnlineLive",
    ()=>notifyOnlineLive,
    "notifyOnlineLiveGuests",
    ()=>notifyOnlineLiveGuests
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$deliverable$2d$mailbox$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/deliverable-mailbox.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/email-layout.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$online$2d$live$2d$invitation$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/send-online-live-invitation-email.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging/messaging-types.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/notification-channels.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$notify$2d$message$2d$card$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notify/notify-message-card.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guest$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/online-live/guest-policy.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/online-live/service.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/timezone.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/zindua.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
function formatWhen(date, timeZone) {
    try {
        return new Intl.DateTimeFormat("fr-FR", {
            dateStyle: "full",
            timeStyle: "short",
            ...timeZone ? {
                timeZone
            } : {}
        }).format(date);
    } catch  {
        return date.toLocaleString("fr-FR");
    }
}
async function loadLiveNotice(liveId, phase) {
    const live = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLive.findUnique({
        where: {
            id: liveId
        },
        select: {
            id: true,
            organizationId: true,
            branchId: true,
            schoolYearId: true,
            title: true,
            description: true,
            kind: true,
            scheduledAt: true,
            branch: {
                select: {
                    name: true,
                    tel: true,
                    adresse: true
                }
            },
            cours: {
                select: {
                    nameCours: true
                }
            },
            host: {
                select: {
                    name: true,
                    prenom: true
                }
            },
            classes: {
                select: {
                    classeId: true
                }
            }
        }
    });
    if (!live) return null;
    const meeting = live.kind === "MEETING";
    const what = meeting ? "Réunion en ligne" : "Cours en ligne";
    const hostName = [
        live.host.prenom,
        live.host.name
    ].filter(Boolean).join(" ") || null;
    const when = formatWhen(live.scheduledAt, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_TIMEZONE"]);
    return {
        live,
        phase,
        what,
        hostName,
        when,
        allow: await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveNotificationChannels"])(live.organizationId, "liveCourse"),
        title: phase === "started" ? `🔴 ${what} en direct` : `${what} ${meeting ? "programmée" : "programmé"}`,
        liveUrl: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSignInUrl"])(`/admin/organizations/${live.organizationId}/branches/${live.branchId}/cours-en-ligne/${live.id}`),
        rows: [
            {
                label: "Sujet",
                value: live.title
            },
            live.cours ? {
                label: "Cours",
                value: live.cours.nameCours
            } : null,
            hostName ? {
                label: "Animé par",
                value: hostName
            } : null,
            phase === "scheduled" ? {
                label: "Début",
                value: when
            } : null
        ].filter((row)=>row !== null)
    };
}
/** Message au canal école (inbox Klambo ou WhatsApp, cf. deliverSchoolNotify). */ function sendNotice(notice, phone, card) {
    const { parts, richBody } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$notify$2d$message$2d$card$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prepareNotifyDelivery"])({
        // Navy : un live n'est pas une alerte critique (rose enverrait un SMS).
        tone: "navy",
        brand: notice.live.branch.name,
        title: notice.title,
        ...card
    });
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendTransactionalWhatsApp"])({
        to: phone,
        organizationId: notice.live.organizationId,
        branchId: notice.live.branchId,
        queueKind: "schedule",
        parts,
        richBody
    });
}
async function notifyOnlineLive(liveId, phase) {
    const notice = await loadLiveNotice(liveId, phase);
    if (!notice) return;
    await notifyClasses(notice);
    await notifyGuests(notice);
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLive.update({
        where: {
            id: liveId
        },
        data: {
            notifiedAt: new Date()
        }
    });
}
async function notifyOnlineLiveGuests(liveId, phase, userIds) {
    const notice = await loadLiveNotice(liveId, phase);
    if (notice) await notifyGuests(notice, userIds);
}
/** Un parent avec plusieurs enfants concernés reçoit un seul message. */ async function notifyClasses(notice) {
    const { live, phase, rows: baseRows } = notice;
    if (!notice.allow.whatsapp || live.classes.length === 0) return;
    const targets = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["listOnlineLiveTargets"])({
        branchId: live.branchId,
        classIds: live.classes.map((c)=>c.classeId),
        schoolYearId: live.schoolYearId
    });
    const sends = [];
    // Élèves : lien direct vers la salle.
    for (const t of targets){
        const phone = t.studentUser?.telephone?.trim();
        if (!phone) continue;
        sends.push(sendNotice(notice, phone, {
            intro: phase === "started" ? `Bonjour ${t.studentName}, le live a commencé. Rejoignez-le et signalez votre présence.` : `Bonjour ${t.studentName}, un live est prévu pour votre classe${t.className ? ` (${t.className})` : ""}.`,
            rows: [
                ...baseRows,
                t.className ? {
                    label: "Classe",
                    value: t.className
                } : null
            ],
            note: "Pensez à cliquer sur « Je suis présent » pendant le live.",
            cta: {
                label: "Rejoindre le live",
                href: notice.liveUrl
            }
        }));
    }
    // Parents : un message regroupant leurs enfants concernés.
    const byParent = new Map();
    for (const t of targets){
        const phone = t.parentUser?.telephone?.trim();
        if (!t.parentId || !phone) continue;
        if (phone === t.studentUser?.telephone?.trim()) continue;
        const entry = byParent.get(t.parentId) ?? {
            phone,
            name: t.parentName,
            children: []
        };
        entry.children.push(t.className ? `${t.studentName} (${t.className})` : t.studentName);
        byParent.set(t.parentId, entry);
    }
    for (const parent of byParent.values()){
        const kids = parent.children.join(", ");
        sends.push(sendNotice(notice, parent.phone, {
            intro: phase === "started" ? `Bonjour${parent.name ? ` ${parent.name}` : ""}, le live de ${kids} vient de commencer.` : `Bonjour${parent.name ? ` ${parent.name}` : ""}, un live est programmé pour ${kids}.`,
            rows: [
                ...baseRows,
                {
                    label: "Élève(s)",
                    value: kids
                }
            ],
            note: "La présence de l'élève est relevée par l'enseignant pendant le live."
        }));
    }
    await Promise.allSettled(sends);
}
/**
 * Invités : messagerie école et email, chacun selon les réglages de
 * Paramètres → Notifications. Un canal coupé ou absent n'arrête pas l'autre.
 */ async function notifyGuests(notice, userIds) {
    const { live, phase, what, allow } = notice;
    if (!allow.whatsapp && !allow.email) return;
    const guests = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveGuest.findMany({
        where: {
            liveId: live.id,
            ...userIds ? {
                userId: {
                    in: userIds
                }
            } : {},
            user: {
                OR: [
                    {
                        banned: false
                    },
                    {
                        banned: null
                    }
                ]
            }
        },
        select: {
            id: true,
            userId: true,
            role: true,
            notifiedAt: true,
            user: {
                select: {
                    name: true,
                    prenom: true,
                    postnom: true,
                    telephone: true,
                    email: true
                }
            }
        }
    });
    if (guests.length === 0) return;
    const noun = live.kind === "MEETING" ? "à une réunion" : "à suivre un cours";
    const introFor = (name)=>phase === "started" ? `Bonjour ${name}, ${live.kind === "MEETING" ? "la réunion" : "le cours"} en ligne a commencé. Vous êtes invité(e) à rejoindre la salle.` : `Bonjour ${name}, vous êtes invité(e) ${noun} en ligne.`;
    const note = "Connectez-vous avec votre compte pour entrer. Levez la main pour demander la parole.";
    const sends = [];
    if (allow.whatsapp) {
        for (const guest of guests){
            const phone = guest.user.telephone?.trim();
            if (!phone) continue;
            sends.push(sendNotice(notice, phone, {
                intro: introFor((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(guest.user)),
                rows: notice.rows,
                note,
                cta: {
                    label: "Rejoindre",
                    href: notice.liveUrl
                }
            }));
        }
        // La messagerie Klambo n'est pas ouverte aux élèves : prévenir le parent.
        const studentGuests = guests.filter((g)=>g.role === "STUDENT");
        for (const parent of (await listGuestParents(live.branchId, studentGuests))){
            const kids = parent.children.join(", ");
            sends.push(sendNotice(notice, parent.phone, {
                intro: phase === "started" ? `Bonjour ${parent.name}, la réunion en ligne à laquelle ${kids} est invité(e) a commencé.` : `Bonjour ${parent.name}, ${kids} est invité(e) à une réunion en ligne.`,
                rows: [
                    ...notice.rows,
                    {
                        label: "Élève(s)",
                        value: kids
                    }
                ],
                note: "L'élève rejoint la réunion avec son propre compte."
            }));
        }
    }
    if (allow.email) {
        for (const guest of guests){
            const email = guest.user.email?.trim();
            if (!email || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$deliverable$2d$mailbox$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isDeliverableMailbox"])(email)) continue;
            const wanted = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guest$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["shouldEmailGuest"])({
                phase,
                alreadyNotified: guest.notifiedAt != null,
                hasPhone: allow.whatsapp && Boolean(guest.user.telephone?.trim())
            });
            if (!wanted) continue;
            sends.push((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$online$2d$live$2d$invitation$2d$email$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendOnlineLiveInvitationEmail"])({
                to: email,
                subject: phase === "started" ? `${what} en direct : ${live.title}` : `Invitation — ${what} : ${live.title}`,
                title: phase === "started" ? `${what} en direct` : `Invitation : ${what}`,
                intro: introFor((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(guest.user)),
                rows: [
                    {
                        label: "École",
                        value: live.branch.name
                    },
                    ...notice.rows,
                    ...live.description ? [
                        {
                            label: "Consignes",
                            value: live.description
                        }
                    ] : []
                ],
                note,
                href: notice.liveUrl,
                organizationId: live.organizationId,
                branch: live.branch
            }));
        }
    }
    await Promise.allSettled(sends);
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].onlineLiveGuest.updateMany({
        where: {
            id: {
                in: guests.map((g)=>g.id)
            }
        },
        data: {
            notifiedAt: new Date()
        }
    });
}
/** Parents des élèves invités, un par famille, avec leur numéro. */ async function listGuestParents(branchId, guests) {
    if (guests.length === 0) return [];
    const person = {
        select: {
            name: true,
            prenom: true,
            postnom: true,
            telephone: true
        }
    };
    const students = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].student.findMany({
        where: {
            branchMember: {
                branchId,
                member: {
                    userId: {
                        in: guests.map((g)=>g.userId)
                    }
                }
            }
        },
        select: {
            parentId: true,
            branchMember: {
                select: {
                    member: {
                        select: {
                            user: person
                        }
                    }
                }
            },
            parent: {
                select: {
                    branchMember: {
                        select: {
                            member: {
                                select: {
                                    user: person
                                }
                            }
                        }
                    }
                }
            }
        }
    });
    const parents = new Map();
    for (const student of students){
        const child = student.branchMember.member.user;
        const parent = student.parent.branchMember?.member.user;
        const phone = parent?.telephone?.trim();
        // Même numéro que l'élève : il a déjà reçu l'invitation.
        if (!parent || !phone || phone === child.telephone?.trim()) continue;
        const entry = parents.get(student.parentId) ?? {
            phone,
            name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(parent),
            children: []
        };
        entry.children.push((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatMessagingPersonName"])(child));
        parents.set(student.parentId, entry);
    }
    return [
        ...parents.values()
    ];
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=lib_79ede9b9._.js.map