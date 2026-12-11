module.exports = [
"[project]/prisma/generated/prisma/internal/prismaNamespace.ts [app-route] (ecmascript) <export * as Prisma>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Prisma",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$internal$2f$prismaNamespace$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$internal$2f$prismaNamespace$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/internal/prismaNamespace.ts [app-route] (ecmascript)");
}),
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

//# sourceMappingURL=_15a1575c._.js.map