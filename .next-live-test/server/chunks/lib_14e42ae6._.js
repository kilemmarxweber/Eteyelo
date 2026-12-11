module.exports = [
"[project]/lib/mobile/session.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "createMobileSession",
    ()=>createMobileSession,
    "ensureUserForPhone",
    ()=>ensureUserForPhone,
    "findUserByTelephone",
    ()=>findUserByTelephone,
    "isProfileComplete",
    ()=>isProfileComplete,
    "revokeMobileSession",
    ()=>revokeMobileSession
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/client.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$internal$2f$prismaNamespace$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Prisma$3e$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/internal/prismaNamespace.ts [app-route] (ecmascript) <export * as Prisma>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$phone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/mobile/phone.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
const SESSION_TTL_MS = 60 * 60 * 24 * 30 * 1000; // 30 jours
const userPhoneSelect = {
    id: true,
    name: true,
    prenom: true,
    postnom: true,
    image: true,
    telephone: true,
    email: true,
    role: true,
    banned: true,
    statusUser: true
};
function isProfileComplete(user) {
    const hasName = Boolean(user.prenom && user.prenom.trim() || user.name && user.name.trim() && !user.name.startsWith("+"));
    // Photo optionnelle (Klambo) — le nom suffit pour accéder.
    return hasName;
}
function scorePhoneCandidate(user) {
    let score = 0;
    if (user.email && !user.email.endsWith("@mobile.klambo.local")) score += 100;
    if (user.telephone && !user.telephone.startsWith("+")) score += 5;
    if (user.prenom?.trim()) score += 10;
    if (user.name?.trim() && !user.name.startsWith("+")) score += 10;
    if (user.image?.trim()) score += 5;
    if (user.statusUser !== false) score += 2;
    if (!user.banned) score += 2;
    return score;
}
async function pickBestPhoneUser(candidates) {
    if (candidates.length === 0) return null;
    if (candidates.length === 1) return candidates[0];
    const ids = candidates.map((c)=>c.id);
    const members = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.findMany({
        where: {
            userId: {
                in: ids
            },
            isArchived: false
        },
        select: {
            userId: true
        }
    });
    const withMembership = new Set(members.map((m)=>m.userId));
    return [
        ...candidates
    ].sort((a, b)=>{
        const ma = withMembership.has(a.id) ? 1 : 0;
        const mb = withMembership.has(b.id) ? 1 : 0;
        if (mb !== ma) return mb - ma;
        return scorePhoneCandidate(b) - scorePhoneCandidate(a);
    })[0];
}
async function findUserByTelephone(phoneE164) {
    const variants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$phone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["phoneLookupVariants"])(phoneE164);
    const digitKeys = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$phone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["phoneDigitKeys"])(phoneE164);
    const exact = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.findMany({
        where: {
            OR: variants.map((telephone)=>({
                    telephone
                }))
        },
        select: userPhoneSelect,
        take: 20
    });
    const exactBest = await pickBestPhoneUser(exact);
    if (exactBest) return exactBest;
    if (digitKeys.length === 0) return null;
    // Match sur chiffres uniquement (ignore espaces / + / 0 / indicatif).
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$queryRaw(__TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$internal$2f$prismaNamespace$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Prisma$3e$__["Prisma"].sql`
    SELECT id
    FROM "user"
    WHERE telephone IS NOT NULL
      AND btrim(telephone) <> ''
      AND regexp_replace(telephone, '\D', '', 'g') IN (${__TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$internal$2f$prismaNamespace$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Prisma$3e$__["Prisma"].join(digitKeys)})
    LIMIT 30
  `);
    if (rows.length === 0) return null;
    const digitMatched = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.findMany({
        where: {
            id: {
                in: rows.map((r)=>r.id)
            }
        },
        select: userPhoneSelect
    });
    return pickBestPhoneUser(digitMatched);
}
async function ensureUserForPhone(phoneE164) {
    const existing = await findUserByTelephone(phoneE164);
    if (existing) {
        // Normalise le téléphone stocké pour les prochains login.
        if (existing.telephone !== phoneE164) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.update({
                where: {
                    id: existing.id
                },
                data: {
                    telephone: phoneE164
                }
            });
            return {
                ...existing,
                telephone: phoneE164
            };
        }
        return existing;
    }
    const id = crypto.randomUUID();
    const email = `phone.${phoneE164.replace(/\D/g, "")}@mobile.klambo.local`;
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.create({
        data: {
            id,
            name: phoneE164,
            email,
            emailVerified: false,
            telephone: phoneE164,
            statusUser: true
        },
        select: userPhoneSelect
    });
}
async function createMobileSession(params) {
    const token = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomBytes"])(32).toString("hex");
    const id = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
    // Première org active si non fournie
    let activeOrganizationId = params.activeOrganizationId ?? null;
    if (!activeOrganizationId) {
        const membership = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
            where: {
                userId: params.userId,
                isArchived: false
            },
            orderBy: {
                createdAt: "asc"
            },
            select: {
                organizationId: true
            }
        });
        activeOrganizationId = membership?.organizationId ?? null;
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].session.create({
        data: {
            id,
            token,
            userId: params.userId,
            expiresAt,
            ipAddress: params.ipAddress ?? null,
            userAgent: params.userAgent ?? null,
            activeOrganizationId
        }
    });
    return {
        token,
        expiresAt,
        sessionId: id,
        activeOrganizationId
    };
}
async function revokeMobileSession(token) {
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].session.deleteMany({
        where: {
            token
        }
    });
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/notify/school-notify-queue.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * File process-wide pour les alertes école → inbox Klambo.
 *
 * Même idée que WhatsApp (`enqueueWhatsAppTask`) : sérialise les envois
 * et alterne les natures (absence / paiement / résultats…) en round-robin
 * pour éviter une rafale de createConversation + WS sur le process.
 *
 * Pacing léger (DB / realtime), pas anti-ban QR.
 */ __turbopack_context__.s([
    "__resetSchoolNotifyQueueForTests",
    ()=>__resetSchoolNotifyQueueForTests,
    "enqueueSchoolNotifyTask",
    ()=>enqueueSchoolNotifyTask,
    "getSchoolNotifyQueueDepth",
    ()=>getSchoolNotifyQueueDepth
]);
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
let lastRunAt = 0;
let pumpRunning = false;
function readGapMs() {
    const raw = process.env.KLAMBO_NOTIFY_GAP_MS;
    if (!raw) return 120;
    const n = Number(raw);
    if (!Number.isFinite(n) || n < 0) return 120;
    return Math.min(Math.round(n), 5_000);
}
function sleepMs(ms) {
    return new Promise((resolve)=>{
        setTimeout(resolve, ms);
    });
}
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
function pickNextJob() {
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
async function executeJob(job) {
    const gap = readGapMs();
    if (lastRunAt > 0 && gap > 0) {
        const wait = lastRunAt + gap - Date.now();
        if (wait > 0) await sleepMs(wait);
    }
    try {
        const result = await job.runTask();
        job.resolve(result);
    } catch (error) {
        job.reject(error);
    } finally{
        lastRunAt = Date.now();
        lastServedKind = job.kind;
    }
}
async function pumpSchoolNotifyQueue() {
    if (pumpRunning) return;
    pumpRunning = true;
    try {
        for(;;){
            const job = pickNextJob();
            if (!job) break;
            await executeJob(job);
        }
    } finally{
        pumpRunning = false;
        if (pendingKinds().length > 0) {
            void pumpSchoolNotifyQueue();
        }
    }
}
function enqueueSchoolNotifyTask(task, kind = "other") {
    return new Promise((resolve, reject)=>{
        laneOf(kind).push({
            kind,
            runTask: ()=>task(),
            resolve: (value)=>resolve(value),
            reject
        });
        void pumpSchoolNotifyQueue();
    });
}
function getSchoolNotifyQueueDepth() {
    let n = 0;
    for (const lane of lanes.values())n += lane.length;
    return n;
}
function __resetSchoolNotifyQueueForTests() {
    lastRunAt = 0;
    lastServedKind = null;
    pumpRunning = false;
    lanes.clear();
}
}),
"[project]/lib/branch-document-name.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Nom court (cartes, menus) vs nom officiel des documents. */ __turbopack_context__.s([
    "branchDocumentName",
    ()=>branchDocumentName
]);
function branchDocumentName(branch) {
    const description = branch.description?.trim();
    if (description) return description;
    return (branch.name ?? "").trim();
}
}),
"[project]/lib/brand/klambocore-image.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Logo / image par défaut Klambocore (fichier dans public/uploads). */ __turbopack_context__.s([
    "KLAMBOCORE_DEFAULT_IMAGE_PATH",
    ()=>KLAMBOCORE_DEFAULT_IMAGE_PATH,
    "KLAMBOCORE_DEFAULT_IMAGE_URL",
    ()=>KLAMBOCORE_DEFAULT_IMAGE_URL,
    "KLAMBOCORE_LOGO_PATH",
    ()=>KLAMBOCORE_LOGO_PATH,
    "KLAMBOCORE_LOGO_TRANSPARENT_PATH",
    ()=>KLAMBOCORE_LOGO_TRANSPARENT_PATH,
    "KLAMBOCORE_PUBLIC_ORIGIN",
    ()=>KLAMBOCORE_PUBLIC_ORIGIN,
    "getKlambocoreEmailLogoUrl",
    ()=>getKlambocoreEmailLogoUrl,
    "resolveImageSrc",
    ()=>resolveImageSrc
]);
const KLAMBOCORE_DEFAULT_IMAGE_PATH = "/uploads/klambocore.png";
const KLAMBOCORE_LOGO_PATH = "/klambocore-logo.png";
const KLAMBOCORE_LOGO_TRANSPARENT_PATH = "/klambocore-logo-transparent.png";
const KLAMBOCORE_PUBLIC_ORIGIN = ("TURBOPACK compile-time value", "http://localhost:3017")?.replace(/\/$/, "") || process.env.BETTER_AUTH_URL?.replace(/\/$/, "") || ("TURBOPACK compile-time value", "http://localhost:3017")?.replace(/\/$/, "") || "https://klambocore.com";
const KLAMBOCORE_DEFAULT_IMAGE_URL = `${KLAMBOCORE_PUBLIC_ORIGIN.replace(/\/$/, "")}${KLAMBOCORE_DEFAULT_IMAGE_PATH}`;
function resolveImageSrc(src, fallback = KLAMBOCORE_DEFAULT_IMAGE_PATH) {
    if (src == null) return fallback;
    if (typeof src === "string") {
        const trimmed = src.trim();
        if (!trimmed) return fallback;
        if (trimmed.startsWith("http://") || trimmed.startsWith("https://") || trimmed.startsWith("data:") || trimmed.startsWith("/")) {
            return trimmed;
        }
        return `/uploads/${trimmed}`;
    }
    if (Array.isArray(src) && src.length > 0) {
        return resolveImageSrc(src[0], fallback);
    }
    if (typeof src === "object" && src !== null) {
        const data = src;
        if (typeof data.logo === "string" && data.logo.trim()) {
            return resolveImageSrc(data.logo, fallback);
        }
        for (const key of [
            "ecole",
            "event",
            "gallery"
        ]){
            const list = data[key];
            if (Array.isArray(list) && list.length > 0) {
                return resolveImageSrc(String(list[0]), fallback);
            }
        }
    }
    return fallback;
}
function getKlambocoreEmailLogoUrl() {
    const fromEnv = process.env.APP_LOGO_URL?.trim();
    if (!fromEnv) return KLAMBOCORE_DEFAULT_IMAGE_URL;
    if (fromEnv.startsWith("http://") || fromEnv.startsWith("https://")) {
        return fromEnv;
    }
    const path = fromEnv.startsWith("/") ? fromEnv : `/${fromEnv}`;
    return `${KLAMBOCORE_PUBLIC_ORIGIN.replace(/\/$/, "")}${path}`;
}
}),
"[project]/lib/bulletin-context.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildBulletinBranchContext",
    ()=>buildBulletinBranchContext,
    "extractBulletinBranchLogo",
    ()=>extractBulletinBranchLogo,
    "resolveBulletinLayoutKind",
    ()=>resolveBulletinLayoutKind,
    "resolveBulletinLogoUrl",
    ()=>resolveBulletinLogoUrl
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/academic-structure.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-capabilities.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2f$klambocore$2d$image$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/brand/klambocore-image.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$document$2d$name$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-document-name.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/education-system.ts [app-route] (ecmascript)");
;
;
;
;
;
function resolveBulletinLayoutKind(branchType, educationSystem) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["usesTermPeriodCalendar"])(branchType, educationSystem)) {
        // Angola (1ª–6ª et 7ª–13ª) : Declaração de Estudo. Anglais : boletim trimestre.
        return "term-period";
    }
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["usesBulletinForBranch"])(branchType)) {
        return "secondary";
    }
    if (branchType === "MATERNELLE" || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeBranchType"])(branchType) === "PRIMAIRE") {
        return "primary";
    }
    return "secondary";
}
function normalizeOptionalImageUrl(value) {
    if (typeof value !== "string") return "";
    const image = value.trim();
    if (!image) return "";
    if (image.startsWith("http://") || image.startsWith("https://") || image.startsWith("data:") || image.startsWith("/")) {
        return image;
    }
    return `/uploads/${image}`;
}
function extractBulletinBranchLogo(image) {
    if (!image) return "";
    let parsedImage = image;
    if (typeof image === "string") {
        try {
            parsedImage = JSON.parse(image);
        } catch  {
            return normalizeOptionalImageUrl(image);
        }
    }
    if (!parsedImage || typeof parsedImage !== "object" || Array.isArray(parsedImage)) {
        return "";
    }
    return normalizeOptionalImageUrl(parsedImage.logo);
}
function resolveBulletinLogoUrl(branchImage, organizationLogo) {
    return extractBulletinBranchLogo(branchImage) || normalizeOptionalImageUrl(organizationLogo) || __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2f$klambocore$2d$image$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["KLAMBOCORE_DEFAULT_IMAGE_PATH"];
}
function buildBulletinBranchContext(branch) {
    return {
        organizationName: branch.organization.name.trim(),
        branchName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$document$2d$name$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["branchDocumentName"])(branch),
        branchCode: branch.code?.trim() ?? "",
        address: branch.adresse?.trim() ?? "",
        phone: branch.tel?.trim() ?? "",
        province: branch.province?.trim() ?? "",
        city: branch.ville?.trim() ?? "",
        commune: branch.commune?.trim() ?? "",
        country: branch.pays?.trim() ?? "",
        logoUrl: resolveBulletinLogoUrl(branch.image, branch.organization.logo),
        branchType: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeBranchType"])(branch.typebranch),
        educationSystem: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeEducationSystem"])(branch.educationSystem)
    };
}
}),
"[project]/lib/branch-locale.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "branchLocaleHint",
    ()=>branchLocaleHint,
    "defaultLocaleForEducationSystem",
    ()=>defaultLocaleForEducationSystem,
    "resolveBranchUiLocale",
    ()=>resolveBranchUiLocale
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/education-system.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/user-locale.ts [app-route] (ecmascript)");
;
;
function defaultLocaleForEducationSystem(educationSystem) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["bulletinLocaleForEducationSystem"])(educationSystem);
}
function resolveBranchUiLocale(input) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isUserLocale"])(input.locale)) return input.locale;
    if (typeof input.locale === "string" && input.locale.trim()) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeUserLocale"])(input.locale);
    }
    return defaultLocaleForEducationSystem(input.educationSystem);
}
function branchLocaleHint(educationSystem) {
    return defaultLocaleForEducationSystem((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeEducationSystem"])(educationSystem));
}
}),
"[project]/lib/reports/pdf-font-scale.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Taille de police de base des rapports PDF (paramètre organisation). */ __turbopack_context__.s([
    "DEFAULT_PDF_FONT_SIZE",
    ()=>DEFAULT_PDF_FONT_SIZE,
    "PDF_FONT_SIZE_OPTIONS",
    ()=>PDF_FONT_SIZE_OPTIONS,
    "parsePdfFontSize",
    ()=>parsePdfFontSize,
    "pdfFontsFromContext",
    ()=>pdfFontsFromContext,
    "reportPdfFonts",
    ()=>reportPdfFonts
]);
const DEFAULT_PDF_FONT_SIZE = 12;
const PDF_FONT_SIZE_OPTIONS = [
    8,
    9,
    10,
    11,
    12,
    14,
    16,
    18
];
function parsePdfFontSize(value) {
    const n = Number(value);
    if (!Number.isFinite(n)) return DEFAULT_PDF_FONT_SIZE;
    return Math.min(18, Math.max(8, Math.round(n)));
}
function reportPdfFonts(size) {
    const base = parsePdfFontSize(size);
    return {
        base,
        body: base,
        head: base,
        title: base + 4,
        school: base + 3,
        subtitle: Math.max(7, base - 1),
        meta: Math.max(6, base - 2),
        footer: Math.max(6, base - 2),
        small: Math.max(6, base - 2),
        dense: Math.max(5.5, base - 3)
    };
}
function pdfFontsFromContext(context) {
    return reportPdfFonts(context?.pdfFontSize);
}
}),
"[project]/lib/reports/resolve-school-branding.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildLocalizedSchoolReportContext",
    ()=>buildLocalizedSchoolReportContext,
    "buildSchoolReportContext",
    ()=>buildSchoolReportContext,
    "formatSchoolAddress",
    ()=>formatSchoolAddress,
    "resolveReportLogoUrl",
    ()=>resolveReportLogoUrl,
    "schoolReportBranchSelect",
    ()=>schoolReportBranchSelect
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$context$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/bulletin-context.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$document$2d$name$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-document-name.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-locale.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$pdf$2d$font$2d$scale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/reports/pdf-font-scale.ts [app-route] (ecmascript)");
;
;
;
;
function normalizeOptionalImageUrl(value) {
    if (typeof value !== "string") return "";
    const image = value.trim();
    if (!image) return "";
    if (image.startsWith("http://") || image.startsWith("https://") || image.startsWith("data:") || image.startsWith("/")) {
        return image;
    }
    return `/uploads/${image}`;
}
function resolveReportLogoUrl(branchImage, organizationLogo) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$context$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractBulletinBranchLogo"])(branchImage) || normalizeOptionalImageUrl(organizationLogo) || "";
}
function formatSchoolAddress(branch) {
    const parts = [
        branch.adresse,
        branch.commune,
        branch.ville,
        branch.province,
        branch.pays
    ].map((part)=>part?.trim()).filter((part)=>Boolean(part));
    return parts.length > 0 ? parts.join(", ") : undefined;
}
function buildSchoolReportContext(branch, options = {}) {
    const documentName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$document$2d$name$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["branchDocumentName"])(branch) || "Établissement";
    const academicYearFromBranch = branch.schoolYear?.[0]?.nameYear?.trim();
    return {
        organizationId: branch.organization.id ?? branch.organizationId,
        branchId: branch.id,
        schoolName: documentName,
        locale: options.locale,
        branchName: documentName,
        address: formatSchoolAddress(branch),
        city: branch.ville?.trim() || undefined,
        phone: branch.tel?.trim() || undefined,
        logoUrl: resolveReportLogoUrl(branch.image, branch.organization.logo),
        academicYearLabel: options.academicYearLabel?.trim() || academicYearFromBranch || undefined,
        generatedAt: options.generatedAt ?? new Date().toISOString(),
        exchangeRateUsdCdf: options.exchangeRateUsdCdf,
        baseCurrency: options.baseCurrency,
        quoteCurrency: options.quoteCurrency,
        selectedRate: options.selectedRate,
        showConversion: options.showConversion,
        receiptPrintFormat: options.receiptPrintFormat,
        pdfFontSize: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$pdf$2d$font$2d$scale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parsePdfFontSize"])(options.pdfFontSize ?? branch.organization.pdfFontSize)
    };
}
async function buildLocalizedSchoolReportContext(branch, options = {}) {
    const locale = options.locale ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$locale$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveBranchUiLocale"])({
        locale: branch.locale,
        educationSystem: branch.educationSystem
    });
    return buildSchoolReportContext(branch, {
        ...options,
        locale
    });
}
const schoolReportBranchSelect = {
    id: true,
    name: true,
    description: true,
    organizationId: true,
    adresse: true,
    commune: true,
    ville: true,
    province: true,
    pays: true,
    tel: true,
    image: true,
    educationSystem: true,
    locale: true,
    organization: {
        select: {
            id: true,
            name: true,
            logo: true,
            pdfFontSize: true
        }
    },
    schoolYear: {
        where: {
            isCurrentYear: true,
            isArchived: false
        },
        select: {
            nameYear: true
        },
        take: 1
    }
};
}),
"[project]/lib/notify/critical-sms.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * P3 SMS bridge — avis critiques école (absence / tone rose).
 * Réutilise MessagingClient (même chemin que OTP SMS), sans USSD.
 */ __turbopack_context__.s([
    "enqueueOrSendCriticalNoticeSms",
    ()=>enqueueOrSendCriticalNoticeSms,
    "formatCriticalNoticeSms",
    ()=>formatCriticalNoticeSms,
    "isCriticalSmsAckText",
    ()=>isCriticalSmsAckText
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging-client.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$phone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/mobile/phone.ts [app-route] (ecmascript)");
;
;
const CONFIRM_HINT = {
    fr: "Repondez OK ou 1 pour confirmer.",
    en: "Reply OK or 1 to confirm.",
    pt: "Responda OK ou 1 para confirmar."
};
const PREFIX = {
    fr: "Avis ecole",
    en: "School notice",
    pt: "Aviso escolar"
};
function resolveLang(lang) {
    const raw = lang?.trim().toLowerCase();
    if (raw === "en" || raw === "pt" || raw === "fr") return raw;
    return "fr";
}
function formatCriticalNoticeSms(params) {
    const lang = resolveLang(params.lang);
    const title = params.title.trim().slice(0, 80) || PREFIX[lang];
    const intro = params.intro?.trim().slice(0, 60);
    const hint = CONFIRM_HINT[lang];
    let text = `${PREFIX[lang]}: ${title}`;
    if (intro) text += ` — ${intro}`;
    text += `. ${hint}`;
    if (text.length > 320) {
        text = `${PREFIX[lang]}: ${title.slice(0, 100)}. ${hint}`;
    }
    return text;
}
function getMessagingSmsClient() {
    const apiKey = process.env.MESSAGING_API_KEY?.trim();
    if (!apiKey) return null;
    const baseUrl = process.env.MESSAGING_API_BASE_URL?.trim() || "https://whatsapp-api.klambocore.com";
    return new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MessagingClient"]({
        apiKey,
        baseUrl
    });
}
async function enqueueOrSendCriticalNoticeSms(params) {
    const phone = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$phone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizePhoneE164"])(params.telephone) ?? params.telephone.trim();
    if (!phone) {
        return {
            sent: false,
            reason: "invalid_phone"
        };
    }
    const text = formatCriticalNoticeSms({
        title: params.title,
        intro: params.intro,
        lang: params.lang
    });
    const client = getMessagingSmsClient();
    if (!client) {
        console.info(`[critical-sms] skip (no MESSAGING_API_KEY) org=${params.organizationId} user=${params.userId} to=${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$phone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["maskPhone"])(phone)} text=${text.slice(0, 80)}…`);
        return {
            sent: false,
            reason: "messaging_not_configured"
        };
    }
    try {
        await client.send({
            to: phone,
            channel: "sms",
            type: "text",
            text,
            queue_kind: "absence"
        });
        console.info(`[critical-sms] sent org=${params.organizationId} user=${params.userId} to=${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$phone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["maskPhone"])(phone)}`);
        return {
            sent: true,
            channel: "sms"
        };
    } catch (error) {
        const detail = error instanceof Error ? error.message : String(error);
        console.error(`[critical-sms] send failed org=${params.organizationId} to=${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$phone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["maskPhone"])(phone)}: ${detail}`);
        return {
            sent: false,
            reason: detail.slice(0, 200)
        };
    }
}
function isCriticalSmsAckText(text) {
    return /^(ok|1|oui|yes|sim)\b/i.test(text.trim());
}
}),
"[project]/lib/notify/deliver-school-notify.ts [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

/**
 * Notification école — canal exclusif selon Paramètres org :
 * inbox Klambo | Zindua | KlamboWhatsapp | Meta.
 */ __turbopack_context__.s([
    "__resetSchoolNotifyCachesForTests",
    ()=>__resetSchoolNotifyCachesForTests,
    "deliverSchoolNotify",
    ()=>deliverSchoolNotify
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/mobile/session.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$phone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/mobile/phone.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging/messaging-policy.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging/messaging-service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$school$2d$notify$2d$queue$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notify/school-notify-queue.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/whatsapp-settings.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$document$2d$name$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-document-name.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$resolve$2d$school$2d$branding$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/reports/resolve-school-branding.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$school$2d$notify$2d$bot$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notify/school-notify-bot.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$notify$2d$message$2d$card$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notify/notify-message-card.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$critical$2d$sms$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notify/critical-sms.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
const BOT_CACHE_TTL_MS = 10 * 60_000;
const ORG_MSG_CACHE_TTL_MS = 60_000;
const botSenderCache = new Map();
const orgMessagingCache = new Map();
function resolveNotifyPhone(phone) {
    if (!phone?.trim()) return null;
    const e164 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$phone$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizePhoneE164"])(phone);
    if (!e164) return null;
    const digits = e164.replace(/\D/g, "");
    if (digits.length < 11) return null;
    if (/^2430+$/.test(digits) || /^0+$/.test(digits)) return null;
    return e164;
}
function buildNotifyBody(parts) {
    return parts.map((part)=>part?.trim()).filter((part)=>Boolean(part)).join("\n").trim().slice(0, 4000);
}
/** SMS critique si demandé explicitement ou carte tone rose. */ function shouldAttemptCriticalSms(options) {
    if (options.smsCritical === true) return true;
    const rich = options.richBody?.trim();
    if (!rich) return false;
    const card = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$notify$2d$message$2d$card$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseNotifyCard"])(rich);
    return card?.tone === "rose";
}
/**
 * Best-effort : n’altère pas le résultat du canal principal (inbox / WA).
 */ async function maybeSendCriticalSms(options) {
    if (!shouldAttemptCriticalSms(options)) return;
    const organizationId = options.organizationId?.trim() || null;
    const to = resolveNotifyPhone(options.to);
    if (!organizationId || !to) return;
    try {
        const user = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["findUserByTelephone"])(to);
        if (!user) {
            // eslint-disable-next-line no-console
            console.info(`[deliverSchoolNotify] critical-sms skipped: no user for ${to}`);
            return;
        }
        const card = options.richBody?.trim() ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$notify$2d$message$2d$card$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseNotifyCard"])(options.richBody) : null;
        const title = card?.title?.trim() || options.parts.map((p)=>p?.trim()).find(Boolean) || "Avis école";
        const intro = card?.intro ?? null;
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$critical$2d$sms$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["enqueueOrSendCriticalNoticeSms"])({
            organizationId,
            userId: user.id,
            telephone: to,
            title,
            intro,
            lang: options.locale ?? "fr"
        });
    } catch (error) {
        // eslint-disable-next-line no-console
        console.warn(`[deliverSchoolNotify] critical-sms error: ${error instanceof Error ? error.message : String(error)}`);
    }
}
;
function botCacheKey(organizationId, branchId) {
    return `${organizationId}:${branchId?.trim() || ""}`;
}
async function getMessagingEnabledCached(organizationId) {
    const hit = orgMessagingCache.get(organizationId);
    if (hit && hit.expiresAt > Date.now()) return hit.enabled;
    const enabled = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isOrganizationMessagingEnabled"])(organizationId);
    orgMessagingCache.set(organizationId, {
        enabled,
        expiresAt: Date.now() + ORG_MSG_CACHE_TTL_MS
    });
    return enabled;
}
/**
 * Expéditeur technique (bot org ou branche) — pas un humain, no-reply.
 * Cache court pour éviter N× find/create sur un lot d'absences.
 * Profil : logo rapport branche → logo org (même règle que les PDF).
 */ async function ensureSchoolNotifySender(organizationId, messagingEnabled, branchId) {
    const cacheKey = botCacheKey(organizationId, branchId);
    const cached = botSenderCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
        return {
            ...cached.actor,
            messagingEnabled
        };
    }
    const email = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$school$2d$notify$2d$bot$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["schoolNotifyBotEmail"])(organizationId, branchId);
    const trimmedBranchId = branchId?.trim() || null;
    const [org, branch, existingUser] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organization.findUnique({
            where: {
                id: organizationId
            },
            select: {
                name: true,
                logo: true
            }
        }),
        trimmedBranchId ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branch.findFirst({
            where: {
                id: trimmedBranchId,
                organizationId
            },
            select: {
                id: true,
                name: true,
                description: true,
                image: true
            }
        }) : Promise.resolve(null),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.findFirst({
            where: {
                email
            },
            select: {
                id: true,
                banned: true,
                role: true,
                statusUser: true,
                name: true,
                image: true
            }
        })
    ]);
    const schoolLabel = branch ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$document$2d$name$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["branchDocumentName"])(branch) || branch.name.trim() : org?.name?.trim() || "";
    const botName = schoolLabel ? `${schoolLabel} · Notifications` : "École · Notifications";
    const logoUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$resolve$2d$school$2d$branding$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveReportLogoUrl"])(branch?.image, org?.logo)?.trim() || null;
    let user = existingUser;
    if (!user) {
        user = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.create({
            data: {
                id: crypto.randomUUID(),
                name: botName,
                prenom: "Notifications",
                email,
                image: logoUrl,
                emailVerified: true,
                statusUser: true,
                role: "user"
            },
            select: {
                id: true,
                banned: true,
                role: true,
                statusUser: true,
                name: true,
                image: true
            }
        });
    } else {
        const needsUpdate = user.banned || user.statusUser === false || user.name !== botName || logoUrl && user.image !== logoUrl;
        if (needsUpdate) {
            user = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.update({
                where: {
                    id: user.id
                },
                data: {
                    banned: false,
                    statusUser: true,
                    name: botName,
                    prenom: "Notifications",
                    ...logoUrl ? {
                        image: logoUrl
                    } : {}
                },
                select: {
                    id: true,
                    banned: true,
                    role: true,
                    statusUser: true,
                    name: true,
                    image: true
                }
            });
        }
    }
    let memberId = null;
    const existingMember = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
        where: {
            organizationId,
            userId: user.id
        },
        select: {
            id: true,
            isArchived: true
        }
    });
    if (!existingMember) {
        const created = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.create({
            data: {
                id: crypto.randomUUID(),
                organizationId,
                userId: user.id,
                role: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
                createdAt: new Date()
            },
            select: {
                id: true
            }
        });
        memberId = created.id;
    } else {
        memberId = existingMember.id;
        if (existingMember.isArchived) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.update({
                where: {
                    id: existingMember.id
                },
                data: {
                    isArchived: false
                }
            });
        }
    }
    if (trimmedBranchId && memberId) {
        const existingBranchMember = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branchMember.findFirst({
            where: {
                branchId: trimmedBranchId,
                memberId
            },
            select: {
                id: true,
                isActive: true
            }
        });
        if (!existingBranchMember) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branchMember.create({
                data: {
                    branchId: trimmedBranchId,
                    memberId,
                    role: "ADMIN",
                    isActive: true
                }
            });
        } else if (!existingBranchMember.isActive) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].branchMember.update({
                where: {
                    id: existingBranchMember.id
                },
                data: {
                    isActive: true,
                    deactivatedAt: null
                }
            });
        }
    }
    const actor = {
        userId: user.id,
        appRole: user.role ?? "user",
        memberRole: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        memberArchived: false,
        userBanned: false,
        messagingEnabled,
        skipRateLimit: true
    };
    botSenderCache.set(cacheKey, {
        actor,
        expiresAt: Date.now() + BOT_CACHE_TTL_MS
    });
    return actor;
}
async function fallbackWhatsApp(options, reason) {
    // eslint-disable-next-line no-console
    console.info(`[deliverSchoolNotify] fallback→whatsapp reason=${reason} to=${options.to}`);
    const { sendTransactionalWhatsAppViaProvider } = await __turbopack_context__.A("[project]/lib/zindua.ts [app-route] (ecmascript, async loader)");
    const wa = await sendTransactionalWhatsAppViaProvider(options);
    return {
        ...wa,
        channel: wa.sent ? "whatsapp" : "none"
    };
}
/**
 * Corps synchrone (une tentative) — appelé uniquement depuis la file.
 * Canal exclusif selon Paramètres → Message WhatsApp :
 * - inbox → messagerie Klambo seulement (pas de WhatsApp)
 * - zindua | klambo | meta → gateway WhatsApp seulement
 */ async function deliverSchoolNotifyNow(options) {
    // P3 SMS bridge (tone rose / smsCritical) — best-effort, ne bloque pas.
    await maybeSendCriticalSms(options);
    const organizationId = options.organizationId?.trim() || null;
    const config = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getWhatsAppRuntimeConfig"])(organizationId);
    const inboxOnly = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isInboxProvider"])(config.provider);
    if (!inboxOnly) {
        return fallbackWhatsApp(options, `provider=${config.provider}`);
    }
    if (!organizationId) {
        return {
            sent: false,
            channel: "none",
            error: "Organisation manquante pour l’inbox Klambo."
        };
    }
    const to = resolveNotifyPhone(options.to);
    if (!to) {
        return {
            sent: false,
            channel: "none",
            error: "Numéro invalide."
        };
    }
    const body = options.richBody?.trim() || buildNotifyBody(options.parts);
    if (!body) {
        return {
            sent: false,
            channel: "none",
            error: "Message vide."
        };
    }
    if (options.attachments?.length) {
        // Inbox : pas de PJ — le lien PDF reste dans le corps / la carte.
        // eslint-disable-next-line no-console
        console.info(`[deliverSchoolNotify] inbox: PJ ignorées (${options.attachments.length}), lien dans le message to=${to}`);
    }
    try {
        const [user, messagingEnabled] = await Promise.all([
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["findUserByTelephone"])(to),
            getMessagingEnabledCached(organizationId)
        ]);
        if (!user || user.banned || user.statusUser === false) {
            return {
                sent: false,
                channel: "none",
                error: !user ? "Destinataire absent de Klambo (inbox)." : "Compte destinataire inactif."
            };
        }
        if (!messagingEnabled) {
            return {
                sent: false,
                channel: "none",
                error: "Messagerie organisation désactivée."
            };
        }
        const member = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
            where: {
                organizationId,
                userId: user.id,
                isArchived: false
            },
            select: {
                role: true,
                user: {
                    select: {
                        banned: true,
                        statusUser: true
                    }
                }
            }
        });
        if (!member || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isEligibleMessagingRecipient"])({
            memberRole: member.role,
            userBanned: member.user.banned,
            statusUser: member.user.statusUser
        })) {
            return {
                sent: false,
                channel: "none",
                error: !member ? "Destinataire hors organisation." : "Destinataire non éligible à l’inbox."
            };
        }
        const sender = await ensureSchoolNotifySender(organizationId, messagingEnabled, options.branchId);
        if (sender.userId === user.id) {
            return {
                sent: false,
                channel: "none",
                error: "Expéditeur et destinataire identiques."
            };
        }
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createConversation"])({
            organizationId,
            actor: sender,
            recipientIds: [
                user.id
            ],
            body
        });
        // eslint-disable-next-line no-console
        console.info(`[deliverSchoolNotify] channel=klambo to=${to} org=${organizationId}`);
        return {
            sent: true,
            channel: "klambo"
        };
    } catch (error) {
        const message = error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MessagingError"] ? error.message : error instanceof Error ? error.message : "Échec envoi Klambo";
        // eslint-disable-next-line no-console
        console.warn(`[deliverSchoolNotify] klambo fail (inbox-only): ${message}`);
        return {
            sent: false,
            channel: "none",
            error: message
        };
    }
}
async function deliverSchoolNotify(options) {
    const kind = options.queueKind ?? "other";
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$school$2d$notify$2d$queue$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["enqueueSchoolNotifyTask"])(()=>deliverSchoolNotifyNow(options), kind);
}
function __resetSchoolNotifyCachesForTests() {
    botSenderCache.clear();
    orgMessagingCache.clear();
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/notify/deliver-school-notify.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "__resetSchoolNotifyCachesForTests",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$deliver$2d$school$2d$notify$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["__resetSchoolNotifyCachesForTests"],
    "deliverSchoolNotify",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$deliver$2d$school$2d$notify$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["deliverSchoolNotify"],
    "isSchoolNotifyBotEmail",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$school$2d$notify$2d$bot$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isSchoolNotifyBotEmail"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$deliver$2d$school$2d$notify$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/notify/deliver-school-notify.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$school$2d$notify$2d$bot$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notify/school-notify-bot.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$deliver$2d$school$2d$notify$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$deliver$2d$school$2d$notify$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=lib_14e42ae6._.js.map