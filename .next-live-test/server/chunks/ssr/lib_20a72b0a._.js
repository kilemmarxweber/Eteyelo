module.exports = [
"[project]/lib/user-theme.action.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

/* __next_internal_action_entry_do_not_use__ [{"40599fa18b31b249efeda09871b0cc22dfd2fe0d80":"updateUserThemeAction"},"",""] */ __turbopack_context__.s([
    "updateUserThemeAction",
    ()=>updateUserThemeAction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$theme$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/user-theme.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
async function updateUserThemeAction(theme) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$theme$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isUserTheme"])(theme)) {
        throw new Error("Thème invalide");
    }
    const session = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["auth"].api.getSession({
        headers: await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["headers"])()
    });
    if (!session?.user?.id) {
        throw new Error("Non authentifié");
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.update({
        where: {
            id: session.user.id
        },
        data: {
            theme
        }
    });
    return {
        ok: true,
        theme
    };
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    updateUserThemeAction
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(updateUserThemeAction, "40599fa18b31b249efeda09871b0cc22dfd2fe0d80", null);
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
"[project]/lib/notify/mobile-channel-label.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "emailAndMobileToast",
    ()=>emailAndMobileToast,
    "mobileChannelLabel",
    ()=>mobileChannelLabel
]);
function mobileChannelLabel(channel) {
    if (channel === "klambo") return "Klambo Inbox";
    if (channel === "whatsapp") return "WhatsApp";
    return "Klambo Inbox / WhatsApp";
}
function emailAndMobileToast(channel) {
    return `email et ${mobileChannelLabel(channel)}`;
}
}),
"[project]/lib/notify/school-notify-queue.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/lib/notify/critical-sms.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging-client.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$phone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/mobile/phone.ts [app-rsc] (ecmascript)");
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
    return new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MessagingClient"]({
        apiKey,
        baseUrl
    });
}
async function enqueueOrSendCriticalNoticeSms(params) {
    const phone = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$phone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizePhoneE164"])(params.telephone) ?? params.telephone.trim();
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
        console.info(`[critical-sms] skip (no MESSAGING_API_KEY) org=${params.organizationId} user=${params.userId} to=${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$phone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["maskPhone"])(phone)} text=${text.slice(0, 80)}…`);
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
        console.info(`[critical-sms] sent org=${params.organizationId} user=${params.userId} to=${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$phone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["maskPhone"])(phone)}`);
        return {
            sent: true,
            channel: "sms"
        };
    } catch (error) {
        const detail = error instanceof Error ? error.message : String(error);
        console.error(`[critical-sms] send failed org=${params.organizationId} to=${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$phone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["maskPhone"])(phone)}: ${detail}`);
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
"[project]/lib/notify/deliver-school-notify.ts [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/mobile/session.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$phone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/mobile/phone.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging/messaging-policy.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging/messaging-service.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$school$2d$notify$2d$queue$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notify/school-notify-queue.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/whatsapp-settings.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$document$2d$name$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-document-name.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$resolve$2d$school$2d$branding$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/reports/resolve-school-branding.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$school$2d$notify$2d$bot$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notify/school-notify-bot.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$notify$2d$message$2d$card$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notify/notify-message-card.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$critical$2d$sms$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notify/critical-sms.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
    const e164 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$phone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizePhoneE164"])(phone);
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
    const card = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$notify$2d$message$2d$card$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parseNotifyCard"])(rich);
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
        const user = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["findUserByTelephone"])(to);
        if (!user) {
            // eslint-disable-next-line no-console
            console.info(`[deliverSchoolNotify] critical-sms skipped: no user for ${to}`);
            return;
        }
        const card = options.richBody?.trim() ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$notify$2d$message$2d$card$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parseNotifyCard"])(options.richBody) : null;
        const title = card?.title?.trim() || options.parts.map((p)=>p?.trim()).find(Boolean) || "Avis école";
        const intro = card?.intro ?? null;
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$critical$2d$sms$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["enqueueOrSendCriticalNoticeSms"])({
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
    const enabled = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isOrganizationMessagingEnabled"])(organizationId);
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
    const email = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$school$2d$notify$2d$bot$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["schoolNotifyBotEmail"])(organizationId, branchId);
    const trimmedBranchId = branchId?.trim() || null;
    const [org, branch, existingUser] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].organization.findUnique({
            where: {
                id: organizationId
            },
            select: {
                name: true,
                logo: true
            }
        }),
        trimmedBranchId ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findFirst({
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
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.findFirst({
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
    const schoolLabel = branch ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$document$2d$name$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["branchDocumentName"])(branch) || branch.name.trim() : org?.name?.trim() || "";
    const botName = schoolLabel ? `${schoolLabel} · Notifications` : "École · Notifications";
    const logoUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$resolve$2d$school$2d$branding$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveReportLogoUrl"])(branch?.image, org?.logo)?.trim() || null;
    let user = existingUser;
    if (!user) {
        user = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.create({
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
            user = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.update({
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
    const existingMember = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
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
        const created = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.create({
            data: {
                id: crypto.randomUUID(),
                organizationId,
                userId: user.id,
                role: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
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
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.update({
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
        const existingBranchMember = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.findFirst({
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
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.create({
                data: {
                    branchId: trimmedBranchId,
                    memberId,
                    role: "ADMIN",
                    isActive: true
                }
            });
        } else if (!existingBranchMember.isActive) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.update({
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
        memberRole: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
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
    const { sendTransactionalWhatsAppViaProvider } = await __turbopack_context__.A("[project]/lib/zindua.ts [app-rsc] (ecmascript, async loader)");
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
    const config = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getWhatsAppRuntimeConfig"])(organizationId);
    const inboxOnly = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isInboxProvider"])(config.provider);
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
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["findUserByTelephone"])(to),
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
        const member = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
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
        if (!member || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$policy$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isEligibleMessagingRecipient"])({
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
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createConversation"])({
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
        const message = error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MessagingError"] ? error.message : error instanceof Error ? error.message : "Échec envoi Klambo";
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
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$school$2d$notify$2d$queue$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["enqueueSchoolNotifyTask"])(()=>deliverSchoolNotifyNow(options), kind);
}
function __resetSchoolNotifyCachesForTests() {
    botSenderCache.clear();
    orgMessagingCache.clear();
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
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
"[project]/lib/zsa.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "action",
    ()=>action
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zsa$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zsa/dist/index.mjs [app-rsc] (ecmascript)");
;
const action = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zsa$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createServerAction"])();
}),
"[project]/lib/timezone.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/lib/attendance-schedule-label.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/lib/schedule-auto-generate.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/lib/creneau-saturday.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/schedule-auto-generate.ts [app-rsc] (ecmascript)");
;
const SATURDAY_SESSION_START = "07:30";
const SATURDAY_SESSION_END = "12:30";
const NOON_MINUTES = 12 * 60;
const SATURDAY_END_LIMIT_MINUTES = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(SATURDAY_SESSION_END);
function isAfternoonVacation(startTime) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(startTime) >= NOON_MINUTES;
}
function saturdayUsesShiftedMorningHours(startTime) {
    return isAfternoonVacation(startTime);
}
function resolveVacationHoursForDay(hours, day) {
    if (day !== "Samedi") return hours;
    if (!isAfternoonVacation(hours.startTime)) {
        const start = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(hours.startTime);
        const end = Math.min((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(hours.endTime), SATURDAY_END_LIMIT_MINUTES);
        return {
            ...hours,
            endTime: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatMinutesToHm"])(Math.max(start, end))
        };
    }
    const weekdayStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(hours.startTime);
    const weekdayEnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(hours.endTime);
    const satStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(SATURDAY_SESSION_START);
    const span = Math.max(0, weekdayEnd - weekdayStart);
    const satEnd = Math.min(SATURDAY_END_LIMIT_MINUTES, satStart + span);
    const offset = satStart - weekdayStart;
    const recre = hours.recreationHour ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(hours.recreationHour) + offset : null;
    return {
        ...hours,
        startTime: SATURDAY_SESSION_START,
        endTime: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatMinutesToHm"])(satEnd),
        recreationHour: recre != null && recre > satStart && recre < satEnd ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatMinutesToHm"])(recre) : hours.recreationHour
    };
}
function generateCourseStartSlotsForDay(hours, day) {
    const resolved = resolveVacationHoursForDay(hours, day);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["generateCourseStartSlots"])({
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
    ].sort((a, b)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(a) - (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(b));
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
    const minutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(hm);
    if (!hm || !Number.isFinite(minutes)) return null;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return new Date(Date.UTC(2000, 1, 1, hours, mins));
}
}),
"[project]/lib/attendance-exit.ts [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/timezone.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$creneau$2d$saturday$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/creneau-saturday.ts [app-rsc] (ecmascript)");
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
function resolveCreneauClockHours(creneau, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const day = DAY_BY_WEEKDAY[(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getParisWeekday"])(now)];
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$creneau$2d$saturday$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveVacationHoursForDay"])({
        startTime: dateToHm(creneau.startTime),
        endTime: dateToHm(creneau.endTime),
        durationCourse: 45
    }, day);
}
function isAtOrAfterCreneauEnd(creneau, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const resolved = resolveCreneauClockHours(creneau, now);
    const end = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$creneau$2d$saturday$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hmToUtcTimeDate"])(resolved.endTime);
    if (!end) return true;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toMinutes"])(now) >= (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(end);
}
function creneauStartTimeDate(creneau, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const resolved = resolveCreneauClockHours(creneau, now);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$creneau$2d$saturday$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hmToUtcTimeDate"])(resolved.startTime) ?? creneau.startTime;
}
function creneauEndTimeDate(creneau, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const resolved = resolveCreneauClockHours(creneau, now);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$creneau$2d$saturday$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hmToUtcTimeDate"])(resolved.endTime) ?? creneau.endTime;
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
    const diff = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["clockMinutesOf"])(end) - (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["clockMinutesOf"])(start);
    return diff >= 0 ? diff : null;
}
function combineDateWithCreneauTime(day, time) {
    const result = new Date(day);
    result.setHours(time.getUTCHours(), time.getUTCMinutes(), time.getUTCSeconds(), 0);
    return result;
}
}),
"[project]/lib/branch-closed-days.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/attendance-exit.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/schedule-auto-generate.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/timezone.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
async function isBranchClosedOn(branchId, date = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])(), audience) {
    const dayStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["startOfTodayInTimezone"])(date);
    const nextDay = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000);
    const closed = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].calendarEvent.findFirst({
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
    const events = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].calendarEvent.findMany({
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
        const from = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["startOfTodayInTimezone"])(event.dateStart);
        const to = event.dateEnd ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["startOfTodayInTimezone"])(event.dateEnd) : from;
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
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].creneau.findMany({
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
async function getBranchPointageWindowMinutes(branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const creneaux = await listActiveBranchCreneaux(branchId);
    if (creneaux.length === 0) {
        return {
            startMinutes: 8 * 60,
            endMinutes: 16 * 60
        };
    }
    const windows = creneaux.map((row)=>{
        const resolved = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveCreneauClockHours"])(row, now);
        return {
            startMinutes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(resolved.startTime),
            endMinutes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schedule$2d$auto$2d$generate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parseHmToMinutes"])(resolved.endTime)
        };
    });
    return {
        startMinutes: Math.min(...windows.map((row)=>row.startMinutes)),
        endMinutes: Math.max(...windows.map((row)=>row.endMinutes))
    };
}
async function getBranchEarliestStartMinutes(branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const { startMinutes } = await getBranchPointageWindowMinutes(branchId, now);
    return startMinutes;
}
async function getBranchLatestEndMinutes(branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const { endMinutes } = await getBranchPointageWindowMinutes(branchId, now);
    return endMinutes;
}
function minutesToLocalDate(minutes, day = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const result = new Date(day);
    result.setHours(Math.floor(minutes / 60), minutes % 60, 0, 0);
    return result;
}
async function getBranchDayEndDate(branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const endMinutes = await getBranchLatestEndMinutes(branchId, now);
    return minutesToLocalDate(endMinutes, now);
}
async function isPersonnelNormalCheckoutAllowed(branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const endMinutes = await getBranchLatestEndMinutes(branchId, now);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toMinutes"])(now) >= endMinutes;
}
async function resolvePersonnelStatusFromSchedule(branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const startMinutes = await getBranchEarliestStartMinutes(branchId, now);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveCheckInStatus"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["minutesToUtcWallClock"])(startMinutes), now);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/attendance-teacher-session.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/client.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/enums.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$schedule$2d$label$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/attendance-schedule-label.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-closed-days.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/attendance-exit.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cycle.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/timezone.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
const DAY_BY_WEEKDAY = {
    0: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Dimanche,
    1: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Lundi,
    2: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Mardi,
    3: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Mercredi,
    4: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Jeudi,
    5: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Vendredi,
    6: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Samedi
};
async function getBranchCourseDurationMinutes(branchId) {
    const creneau = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].creneau.findFirst({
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
    return creneau?.durationCourse ?? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TEACHER_COURSE_DURATION_MINUTES"];
}
function getTodayDay(date = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    return DAY_BY_WEEKDAY[(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getParisWeekday"])(date)];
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
        const leftEndsAt = left.startMinutes + (left.durationMinutes ?? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TEACHER_COURSE_DURATION_MINUTES"]);
        const rightEndsAt = right.startMinutes + (right.durationMinutes ?? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TEACHER_COURSE_DURATION_MINUTES"]);
        if (leftEndsAt !== rightEndsAt) {
            return leftEndsAt - rightEndsAt;
        }
        return left.startMinutes - right.startMinutes;
    });
}
async function resolveTeachingDayBlockForSchedule(teachingId, scheduleId, courseDurationMinutes, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const daySchedules = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].schedule.findMany({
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
            startMinutes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(row.hour)
        });
    }
    const blocks = groupConsecutiveScheduleBlocks(slots, courseDurationMinutes);
    return blocks.find((block)=>block.scheduleIds.includes(scheduleId)) ?? null;
}
async function listTeacherDaySchedules(teacherId, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    if (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isBranchClosedOn"])(branchId, now, "teachers")) return [];
    const today = getTodayDay(now);
    const teacher = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacher.findFirst({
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
                startMinutes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(schedule.hour)
            });
        }
    }
    return candidates.sort((left, right)=>left.startMinutes - right.startMinutes);
}
async function teacherIdsWithScheduledCourseToday(teacherIds, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    if (teacherIds.length === 0) return new Set();
    if (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isBranchClosedOn"])(branchId, now, "teachers")) return new Set();
    const today = getTodayDay(now);
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teaching.findMany({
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
async function listTeacherScheduleCandidates(teacherId, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const currentMinutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toMinutes"])(now);
    const courseDurationMinutes = await getBranchCourseDurationMinutes(branchId);
    const daySchedules = await listTeacherDaySchedules(teacherId, branchId, now);
    const blocks = groupConsecutiveScheduleBlocks(daySchedules, courseDurationMinutes);
    const candidates = blocks.filter((block)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isTeacherCheckInWindow"])(currentMinutes, block.startMinutes, block.durationMinutes)).map((block)=>({
            teachingId: block.teachingId,
            scheduleId: block.firstScheduleId,
            startMinutes: block.startMinutes,
            durationMinutes: block.durationMinutes
        }));
    return rankTeacherScheduleCandidates(candidates, currentMinutes);
}
async function getOrCreateTeacherAttendanceSession(teachingId, scheduleId, branchId, courseDurationMinutes = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TEACHER_COURSE_DURATION_MINUTES"]) {
    return ensureAttendanceSessionForSchedule(teachingId, scheduleId, branchId, courseDurationMinutes, {
        requireCheckInWindow: true
    });
}
async function ensureAttendanceSessionForSchedule(teachingId, scheduleId, branchId, courseDurationMinutes = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TEACHER_COURSE_DURATION_MINUTES"], options) {
    const now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])();
    const schedule = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].schedule.findFirst({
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
        startMinutes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(schedule.hour),
        endMinutes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(schedule.hour) + courseDurationMinutes,
        durationMinutes: courseDurationMinutes,
        firstScheduleId: scheduleId
    };
    const firstSchedule = block.firstScheduleId === scheduleId ? schedule : await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].schedule.findFirst({
        where: {
            id: block.firstScheduleId,
            teachingId,
            isArchived: false
        }
    });
    if (!firstSchedule?.hour) return null;
    const today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["startOfTodayParis"])(now);
    const sessionStart = firstSchedule.hour;
    const sessionEnd = new Date(new Date(sessionStart).getTime() + block.durationMinutes * 60 * 1000);
    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findFirst({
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
            return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.update({
                where: {
                    id: existing.id
                },
                data: patch
            });
        }
        return existing;
    }
    if (options?.requireCheckInWindow !== false) {
        const currentMinutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toMinutes"])(now);
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isTeacherCheckInWindow"])(currentMinutes, block.startMinutes, block.durationMinutes)) {
            return null;
        }
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.create({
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
async function getExpectedTeacherSessionLabel(teacherId, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const context = await getTeacherDayPunchContext(teacherId, branchId, now);
    if (context.usesDayLevel) {
        return getTeacherDayPointageLabelFromContext(context, "arrival", now);
    }
    const candidates = await listTeacherScheduleCandidates(teacherId, branchId, now);
    if (!candidates.length) return null;
    const schedule = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].schedule.findFirst({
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
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$schedule$2d$label$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatExpectedSessionLabel"])(schedule.hour, schedule.teaching, endHour);
}
async function findTeacherCheckInSession(teacherId, branchId, include) {
    const courseDurationMinutes = await getBranchCourseDurationMinutes(branchId);
    const candidates = await listTeacherScheduleCandidates(teacherId, branchId);
    for (const candidate of candidates){
        const session = await getOrCreateTeacherAttendanceSession(candidate.teachingId, candidate.scheduleId, branchId, courseDurationMinutes);
        if (!session) continue;
        return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findFirst({
            where: {
                id: session.id
            },
            include
        });
    }
    return null;
}
async function loadTeacherDayTeachings(teacherId, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacher.findFirst({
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
async function getTeacherDayPunchContext(teacherId, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const empty = {
        usesDayLevel: false,
        creneau: null,
        firstSchedule: null,
        firstTeachingId: null
    };
    if (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isBranchClosedOn"])(branchId, now, "teachers")) return empty;
    const teacher = await loadTeacherDayTeachings(teacherId, branchId, now);
    if (!teacher) return empty;
    const primaryTeachings = [];
    const secondaryToday = [];
    for (const teaching of teacher.teaching){
        const cycle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveCycle"])(teaching.classe, teaching.classe?.branch);
        const todaySchedules = teaching.Schedule.filter((row)=>row.hour);
        if (cycle === "SECONDAIRE" && todaySchedules.length > 0) {
            secondaryToday.push(teaching);
        }
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPrimaryLikeCycle"])(cycle)) {
            primaryTeachings.push(teaching);
        }
    }
    if (secondaryToday.length > 0 || primaryTeachings.length === 0) {
        return empty;
    }
    const schedules = primaryTeachings.flatMap((teaching)=>teaching.Schedule.filter((row)=>Boolean(row.hour)).map((row)=>({
                teachingId: teaching.id,
                scheduleId: row.id,
                startMinutes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(row.hour),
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
async function teacherUsesDayLevelPunch(teacherId, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const context = await getTeacherDayPunchContext(teacherId, branchId, now);
    return context.usesDayLevel;
}
function getTeacherDayPointageLabelFromContext(context, phase, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    if (context.creneau) {
        const resolved = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveCreneauClockHours"])(context.creneau, now);
        return phase === "arrival" ? `Arrivée · ${resolved.startTime}` : `Sortie · ${resolved.endTime}`;
    }
    return phase === "arrival" ? "Arrivée" : "Sortie";
}
async function getTeacherDayPointageLabel(teacherId, branchId, phase, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const context = await getTeacherDayPunchContext(teacherId, branchId, now);
    if (!context.usesDayLevel) return null;
    return getTeacherDayPointageLabelFromContext(context, phase, now);
}
async function getTeacherPointageStart(teacherId, branchId, fallback, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const context = await getTeacherDayPunchContext(teacherId, branchId, now);
    if (context.usesDayLevel && context.creneau) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["creneauStartTimeDate"])(context.creneau, now);
    }
    return fallback;
}
async function getTeacherDayPeriodEnd(teacherId, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const context = await getTeacherDayPunchContext(teacherId, branchId, now);
    if (context.usesDayLevel) {
        if (context.creneau) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["combineDateWithCreneauTime"])(now, (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["creneauEndTimeDate"])(context.creneau, now));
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
async function isTeacherNormalCheckoutAllowed(teacherId, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const context = await getTeacherDayPunchContext(teacherId, branchId, now);
    if (context.usesDayLevel) {
        if (context.creneau) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isAtOrAfterCreneauEnd"])(context.creneau, now);
        if (!context.firstSchedule) return true;
        const duration = await getBranchCourseDurationMinutes(branchId);
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toMinutes"])(now) >= context.firstSchedule.startMinutes + duration;
    }
    const schedules = await listTeacherDaySchedules(teacherId, branchId, now);
    const last = schedules[schedules.length - 1];
    if (!last) return true;
    const duration = await getBranchCourseDurationMinutes(branchId);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toMinutes"])(now) >= last.startMinutes + duration;
}
async function isTeacherDayArrivalOpen(teacherId, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const context = await getTeacherDayPunchContext(teacherId, branchId, now);
    if (!context.usesDayLevel) return false;
    if (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isBranchClosedOn"])(branchId, now, "teachers")) return false;
    const currentMinutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toMinutes"])(now);
    if (context.creneau) {
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isAtOrAfterCreneauEnd"])(context.creneau, now)) return false;
        const startMinutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["creneauStartTimeDate"])(context.creneau, now));
        return currentMinutes >= startMinutes - __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TEACHER_CHECK_IN_MINUTES_BEFORE"];
    }
    if (!context.firstSchedule) return false;
    const duration = await getBranchCourseDurationMinutes(branchId);
    const startMinutes = context.firstSchedule.startMinutes;
    if (currentMinutes >= startMinutes + duration) return false;
    return currentMinutes >= startMinutes - __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TEACHER_CHECK_IN_MINUTES_BEFORE"];
}
async function isTeacherArrivalPending(teacherId, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    if (await isTeacherNormalCheckoutAllowed(teacherId, branchId, now)) {
        return false;
    }
    const context = await getTeacherDayPunchContext(teacherId, branchId, now);
    if (context.usesDayLevel) {
        if (await isTeacherDayArrivalOpen(teacherId, branchId, now)) return false;
        if (context.creneau) {
            const startMinutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["creneauStartTimeDate"])(context.creneau, now));
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toMinutes"])(now) < startMinutes - __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TEACHER_CHECK_IN_MINUTES_BEFORE"];
        }
        if (context.firstSchedule) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toMinutes"])(now) < context.firstSchedule.startMinutes - __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TEACHER_CHECK_IN_MINUTES_BEFORE"];
        }
        return false;
    }
    const courseDurationMinutes = await getBranchCourseDurationMinutes(branchId);
    const daySchedules = await listTeacherDaySchedules(teacherId, branchId, now);
    const blocks = groupConsecutiveScheduleBlocks(daySchedules, courseDurationMinutes);
    if (!blocks.length) return false;
    const currentMinutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toMinutes"])(now);
    const openNow = blocks.some((block)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isTeacherCheckInWindow"])(currentMinutes, block.startMinutes, block.durationMinutes));
    if (openNow) return false;
    return blocks.some((block)=>currentMinutes < block.startMinutes - __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TEACHER_CHECK_IN_MINUTES_BEFORE"]);
}
async function getTeacherDayCreneauEnd(teacherId, branchId, now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()) {
    const context = await getTeacherDayPunchContext(teacherId, branchId, now);
    if (!context.creneau) return null;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["creneauEndTimeDate"])(context.creneau, now);
}
async function ensureTeacherDaySessionFromCreneau(teachingId, schoolYearId, branchId, creneau) {
    const sessionStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["creneauStartTimeDate"])(creneau);
    const sessionEnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["creneauEndTimeDate"])(creneau);
    const today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["startOfTodayParis"])();
    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findFirst({
        where: {
            teachingId,
            date: today,
            startTime: sessionStart
        }
    });
    if (existing) {
        if (existing.branchId !== branchId) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.update({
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
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.create({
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
                const expectedEnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$exit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["creneauEndTimeDate"])(context.creneau);
                if (session.endTime.getTime() !== expectedEnd.getTime()) {
                    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.update({
                        where: {
                            id: session.id
                        },
                        data: {
                            endTime: expectedEnd
                        }
                    });
                }
            }
            return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findFirst({
                where: {
                    id: session.id
                },
                include
            });
        }
    }
    if (context.firstTeachingId && context.creneau) {
        const teaching = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teaching.findFirst({
            where: {
                id: context.firstTeachingId
            },
            select: {
                schoolYearId: true
            }
        });
        if (!teaching?.schoolYearId) return null;
        const fallback = await ensureTeacherDaySessionFromCreneau(context.firstTeachingId, teaching.schoolYearId, branchId, context.creneau);
        return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findFirst({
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
"[project]/lib/attendance-geo.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MAX_GPS_UNCERTAINTY_METERS",
    ()=>MAX_GPS_UNCERTAINTY_METERS,
    "MIN_GPS_UNCERTAINTY_METERS",
    ()=>MIN_GPS_UNCERTAINTY_METERS,
    "PRECISE_GPS_ACCURACY_METERS",
    ()=>PRECISE_GPS_ACCURACY_METERS,
    "clampGpsAccuracy",
    ()=>clampGpsAccuracy,
    "getDistanceInMeters",
    ()=>getDistanceInMeters,
    "isPreciseGpsFix",
    ()=>isPreciseGpsFix,
    "shouldSkipAttendanceGeofence",
    ()=>shouldSkipAttendanceGeofence,
    "verifyRadius",
    ()=>verifyRadius
]);
const MIN_GPS_UNCERTAINTY_METERS = 40;
const MAX_GPS_UNCERTAINTY_METERS = 80;
const PRECISE_GPS_ACCURACY_METERS = 25;
function isPreciseGpsFix(accuracy) {
    return accuracy != null && Number.isFinite(accuracy) && accuracy > 0 && accuracy <= PRECISE_GPS_ACCURACY_METERS;
}
function shouldSkipAttendanceGeofence(accuracy) {
    return !isPreciseGpsFix(accuracy);
}
function getDistanceInMeters(lat1, lon1, lat2, lon2) {
    const R = 6371000;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}
function clampGpsAccuracy(accuracy) {
    if (accuracy == null || !Number.isFinite(accuracy) || accuracy < 0) {
        return MIN_GPS_UNCERTAINTY_METERS;
    }
    return Math.min(MAX_GPS_UNCERTAINTY_METERS, Math.max(MIN_GPS_UNCERTAINTY_METERS, accuracy));
}
function verifyRadius(userLat, userLng, schoolLat, schoolLng, radius, accuracy) {
    const distance = getDistanceInMeters(userLat, userLng, schoolLat, schoolLng);
    const uncertainty = clampGpsAccuracy(accuracy);
    const allowed = distance - uncertainty <= radius;
    return {
        allowed,
        distance,
        uncertainty,
        effectiveRadius: radius + uncertainty
    };
}
}),
"[project]/lib/attendance-geo.server.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "assertWithinBranchAttendanceRadius",
    ()=>assertWithinBranchAttendanceRadius
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$geo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/attendance-geo.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
async function assertWithinBranchAttendanceRadius(params) {
    const branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findUnique({
        where: {
            id: params.branchId
        },
        select: {
            latitude: true,
            longitude: true,
            attendanceRadius: true
        }
    });
    if (!branch) {
        throw new Error("Etablissement introuvable.");
    }
    if (branch.latitude == null || branch.longitude == null || !Number.isFinite(branch.latitude) || !Number.isFinite(branch.longitude)) {
        throw new Error("L'etablissement n'est pas geolocalise. Configurez les coordonnees de la branche.");
    }
    const radius = branch.attendanceRadius ?? 50;
    const relaxCoarseGps = params.relaxCoarseGps !== false;
    if (relaxCoarseGps && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$geo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["shouldSkipAttendanceGeofence"])(params.accuracy)) {
        return {
            distance: 0,
            radius,
            uncertainty: params.accuracy ?? 0
        };
    }
    const { allowed, distance, uncertainty, effectiveRadius } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$geo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["verifyRadius"])(params.latitude, params.longitude, branch.latitude, branch.longitude, radius, params.accuracy);
    if (!allowed) {
        const deviceAccuracy = params.accuracy != null && Number.isFinite(params.accuracy) ? Math.round(params.accuracy) : null;
        const devicePart = deviceAccuracy == null ? "" : `, appareil ${deviceAccuracy} m`;
        throw new Error(`Hors zone de pointage (${Math.round(distance)} m). Zone : ${radius} m autour du site, precision GPS prise en compte (${Math.round(effectiveRadius)} m${devicePart}). Recalez le point GPS de l'etablissement si besoin.`);
    }
    return {
        distance,
        radius,
        uncertainty
    };
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/email/get-branch-manager-emails.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/branch-role-access.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
const INSCRIPTION_NOTIFY_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR
]);
const CANDIDATURE_NOTIFY_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES
]);
const ORG_WIDE_NOTIFY_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE
]);
const ABSENCE_NOTIFY_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES
]);
/** Impacts paie : propriétaires seulement — pas préfet, directeur ni études. */ const PAYROLL_NOTIFY_ORG_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
    "proprietaire"
]);
/** Chef d’établissement / études : jamais destinataires paie, même avec ADMIN branche. */ const PAYROLL_EXCLUDED_ORG_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER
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
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.findMany({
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
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findMany({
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
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.findMany({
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
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findMany({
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
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.findMany({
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
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findMany({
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
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isFullBranchAccessRole"])(row.role) && !isSchoolLeadershipOrgMember(row.member.role)) {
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
"[project]/lib/email/send-absence-notification-email.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "sendAbsenceLifecycleEmail",
    ()=>sendAbsenceLifecycleEmail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/notification-channels.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging-locale.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/mailer.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/email-layout.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/zindua.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$notify$2d$message$2d$card$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notify/notify-message-card.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
const APP_NAME = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DEFAULT_APP_NAME"];
function absenceTone(kind) {
    if (kind === "accepted" || kind === "return") return "emerald";
    if (kind === "rejected") return "amber";
    return "rose";
}
async function sendAbsenceMail(input) {
    const email = input.to?.trim();
    if (!email && !input.phone) return;
    const allow = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveNotificationChannels"])(input.organizationId, "attendance");
    if (!allow.email && !allow.whatsapp) return;
    const t = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMessagingTranslator"])(input.locale);
    const hello = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatMessagingHello"])(t, input.recipientName);
    const intro = `${hello} ${input.introBody}`.trim();
    const loginUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSignInUrl"])();
    const text = [
        intro,
        "",
        ...input.rows.map((row)=>`${row.label} : ${row.value}`),
        input.note ? `\n${input.note}` : "",
        "",
        `klambocore.com`
    ].filter((line)=>line !== undefined).join("\n");
    const bodyHtml = `
    ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["emailInfoCard"])(input.rows.map((row)=>({
            label: row.label,
            valueHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(row.value)
        })))}
    ${input.note ? `<p style="margin:0;font-size:14px;line-height:1.7;color:#64748b;">${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(input.note)}</p>` : ""}
  `;
    const html = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["emailLayoutHtml"])({
        appName: APP_NAME,
        title: input.title,
        intro: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(intro),
        bodyHtml,
        cta: input.ctaLabel ? {
            href: loginUrl,
            label: input.ctaLabel
        } : undefined
    });
    if (allow.email) {
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendMail"])({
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
        const { parts, richBody } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$notify$2d$message$2d$card$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prepareNotifyDelivery"])({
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
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendTransactionalWhatsApp"])({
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
    const locale = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveSenderMessagingLocale"])({
        locale: input.locale,
        branchId: input.branchId
    });
    const t = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMessagingTranslator"])(locale);
    const dateLabel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatMessagingDate"])(input.occurredOn, locale);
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
"[project]/lib/email/send-payroll-notification-email.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "sendPayrollDeductionEmail",
    ()=>sendPayrollDeductionEmail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging-locale.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/user-locale.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/email-layout.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/mailer.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/exchange-rate.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$notify$2d$message$2d$card$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notify/notify-message-card.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/zindua.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
    const locale = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveSenderMessagingLocale"])({
        locale: input.locale,
        branchId: input.branchId
    });
    const t = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMessagingTranslator"])(locale);
    const statusLabel = t(payrollStatusKey(input.status));
    const rule = t(payrollRuleKey(input.status, input.cycle ?? "SECONDAIRE"), {
        grace: input.graceMinutes ?? 5
    });
    const amount = `${input.deduction.toLocaleString((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["intlLocaleFromUserLocale"])(locale))} ${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CURRENCY_LABELS"][input.currency]}`;
    const date = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatMessagingDate"])(input.occurredOn, locale);
    const hello = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatMessagingHello"])(t, input.recipientName);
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
    const html = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["emailLayoutHtml"])({
        appName: APP_NAME,
        title: t("payroll.title"),
        intro: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(intro),
        bodyHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["emailInfoCard"])(rows.map((row)=>({
                label: row.label,
                valueHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(row.value)
            }))),
        footerNote: t("payroll.footer")
    });
    if (email) {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendMail"])({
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
        const { parts, richBody } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$notify$2d$message$2d$card$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prepareNotifyDelivery"])({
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
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendTransactionalWhatsApp"])({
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
"[project]/lib/email/send-job-application-confirmation-email.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "sendJobApplicationConfirmationEmail",
    ()=>sendJobApplicationConfirmationEmail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging-locale.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/mailer.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/email-layout.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
const APP_NAME = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DEFAULT_APP_NAME"];
async function sendJobApplicationConfirmationEmail(input) {
    const locale = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveSenderMessagingLocale"])({
        locale: input.locale,
        branchId: input.branchId
    });
    const t = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMessagingTranslator"])(locale);
    const roleLabel = input.applicationType === "TEACHER" ? t("common.teacher") : t("common.staff");
    const hello = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatMessagingHello"])(t, input.candidateName);
    const subject = t("jobApplication.subject", {
        app: APP_NAME,
        reference: input.reference
    });
    const introText = `${hello} ${t("jobApplication.intro", {
        role: roleLabel.toLowerCase(),
        school: input.branchName,
        reference: input.reference
    })}`.trim();
    const text = [
        hello,
        "",
        t("jobApplication.bodyLead"),
        "",
        `${t("common.reference")} : ${input.reference}`,
        `${t("jobApplication.jobType")} : ${roleLabel}`,
        `${t("common.school")} : ${input.branchName}`,
        "",
        t("jobApplication.note"),
        "",
        `klambocore.com`
    ].join("\n");
    const bodyHtml = `
    ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["emailInfoCard"])([
        {
            label: t("common.reference"),
            valueHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(input.reference)
        },
        {
            label: t("jobApplication.jobType"),
            valueHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(roleLabel)
        },
        {
            label: t("common.school"),
            valueHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(input.branchName)
        }
    ])}
    <p style="margin:0;font-size:14px;line-height:1.7;color:#64748b;">
      ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(t("jobApplication.note"))}
    </p>
  `;
    const html = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["emailLayoutHtml"])({
        appName: APP_NAME,
        title: t("jobApplication.title"),
        intro: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(introText),
        bodyHtml
    });
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isSmtpConfigured"])()) {
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendMail"])({
                to: input.to,
                subject,
                text,
                html,
                organizationId: input.organizationId,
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
        console.info(`[sendJobApplicationConfirmationEmail] to=${input.to} ref=${input.reference}`);
        return;
    }
    //TURBOPACK unreachable
    ;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/email/send-branch-submission-notification-email.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "sendBranchSubmissionNotificationEmail",
    ()=>sendBranchSubmissionNotificationEmail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging-locale.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/mailer.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/email-layout.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
const APP_NAME = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DEFAULT_APP_NAME"];
async function sendBranchSubmissionNotificationEmail(input) {
    const recipients = (Array.isArray(input.to) ? input.to : [
        input.to
    ]).map((email)=>email.trim().toLowerCase()).filter(Boolean);
    if (recipients.length === 0) return;
    const locale = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveSenderMessagingLocale"])({
        locale: input.locale,
        branchId: input.branchId
    });
    const t = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMessagingTranslator"])(locale);
    const isInscription = input.kind === "inscription";
    const title = isInscription ? t("branchSubmission.inscriptionTitle") : t("branchSubmission.candidatureTitle");
    const subject = t("branchSubmission.subject", {
        app: APP_NAME,
        title,
        reference: input.reference
    });
    const greeting = t((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["dayGreetingMessageKey"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveDayGreetingPeriod"])()));
    const hello = t("common.helloBare", {
        greeting
    });
    const introBody = isInscription ? t("branchSubmission.inscriptionIntro", {
        school: input.branchName,
        reference: input.reference
    }) : t("branchSubmission.candidatureIntro", {
        school: input.branchName,
        reference: input.reference
    });
    const introText = `${hello} ${introBody}`.trim();
    const bodyLead = isInscription ? t("branchSubmission.inscriptionBody", {
        school: input.branchName
    }) : t("branchSubmission.candidatureBody", {
        school: input.branchName
    });
    const submitterLabel = isInscription ? t("branchSubmission.submitterInscription") : t("branchSubmission.submitterCandidature");
    const subjectLabel = isInscription ? t("branchSubmission.subjectInscription") : t("branchSubmission.subjectCandidature");
    const detailLabel = input.detailKind === "candidateEmail" ? t("branchSubmission.candidateEmail") : input.detailKind === "desiredLevels" ? t("branchSubmission.desiredLevels") : input.detailKind === "desiredLevel" ? t("branchSubmission.desiredLevel") : null;
    const detailRows = [
        {
            label: t("common.reference"),
            valueHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(input.reference)
        },
        {
            label: t("common.school"),
            valueHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(input.branchName)
        },
        {
            label: submitterLabel,
            valueHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(input.submitterName)
        }
    ];
    if (input.subjectName) {
        detailRows.push({
            label: subjectLabel,
            valueHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(input.subjectName)
        });
    }
    if (detailLabel && input.detailValue) {
        detailRows.push({
            label: detailLabel,
            valueHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(input.detailValue)
        });
    }
    const textLines = [
        hello,
        "",
        bodyLead,
        "",
        `${t("common.reference")} : ${input.reference}`,
        `${submitterLabel} : ${input.submitterName}`
    ];
    if (input.subjectName) {
        textLines.push(`${subjectLabel} : ${input.subjectName}`);
    }
    if (detailLabel && input.detailValue) {
        textLines.push(`${detailLabel} : ${input.detailValue}`);
    }
    textLines.push("", t("branchSubmission.adminHint"), "", t("common.signatureApp", {
        app: APP_NAME
    }));
    const text = textLines.join("\n");
    const adminUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSignInUrl"])("/admin");
    const bodyHtml = `
    ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["emailInfoCard"])(detailRows)}
    <p style="margin:0;font-size:14px;line-height:1.7;color:#64748b;">
      ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(t("branchSubmission.adminHintHtml"))}
    </p>
  `;
    const html = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["emailLayoutHtml"])({
        appName: APP_NAME,
        title,
        intro: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(introText),
        bodyHtml,
        cta: {
            href: adminUrl,
            label: t("common.openAdmin")
        }
    });
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isSmtpConfigured"])()) {
        try {
            await Promise.all(recipients.map((to)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendMail"])({
                    to,
                    subject,
                    text,
                    html,
                    organizationId: input.organizationId,
                    locale
                })));
            return;
        } catch (err) {
            const message = err instanceof Error ? err.message : String(err);
            throw new Error(`Nodemailer: ${message}`);
        }
    }
    if ("TURBOPACK compile-time truthy", 1) {
        // eslint-disable-next-line no-console
        console.info(`[sendBranchSubmissionNotificationEmail] kind=${input.kind} to=${recipients.join(",")} ref=${input.reference}`);
        return;
    }
    //TURBOPACK unreachable
    ;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/email/send-reset-password-email.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "sendResetPasswordEmail",
    ()=>sendResetPasswordEmail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/mailer.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/email-layout.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/zindua.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/notification-channels.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/whatsapp-settings.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging-locale.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
const APP_NAME = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DEFAULT_APP_NAME"];
async function sendResetPasswordEmail(input) {
    const { to, name, temporaryPassword } = input;
    const allow = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$channels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveNotificationChannels"])(input.organizationId, "passwordReset");
    if (!allow.email && !allow.whatsapp) {
        return {
            emailSent: false,
            whatsappSent: false,
            mobileChannel: "none"
        };
    }
    const locale = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveSenderMessagingLocale"])({
        locale: input.locale,
        branchId: input.branchId
    });
    const t = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMessagingTranslator"])(locale);
    const loginUrl = input.loginUrl ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSignInUrl"])();
    const subject = t("passwordReset.subject", {
        app: APP_NAME
    });
    const helloPlain = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatMessagingHelloPlain"])(t, name);
    const introText = `${helloPlain}, ${t("passwordReset.intro", {
        app: APP_NAME
    })}`;
    const text = [
        helloPlain,
        "",
        t("passwordReset.bodyLead"),
        "",
        `${t("common.email")} : ${to}`,
        `${t("common.newPassword")} : ${temporaryPassword}`,
        "",
        t("common.connectHere", {
            url: loginUrl
        }),
        "",
        t("passwordReset.securityNote"),
        "",
        t("common.signatureTeam", {
            app: APP_NAME
        })
    ].join("\n");
    const bodyHtml = `
    ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["emailInfoCard"])([
        {
            label: t("common.email"),
            valueHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(to)
        },
        {
            label: t("common.newPassword"),
            valueHtml: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["emailSecretValue"])(temporaryPassword)
        },
        {
            label: t("common.login"),
            valueHtml: `<a href="${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(loginUrl)}" style="color:#1d4ed8;text-decoration:none;">klambocore.com</a>`
        }
    ])}
    <p style="margin:0;font-size:14px;line-height:1.7;color:#64748b;">
      ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(t("passwordReset.securityNoteHtml"))}
    </p>
  `;
    const html = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["emailLayoutHtml"])({
        appName: APP_NAME,
        title: t("passwordReset.title"),
        intro: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$email$2d$layout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(introText),
        bodyHtml,
        cta: {
            href: loginUrl,
            label: t("common.signInKlambo")
        }
    });
    const phone = input.phone?.trim();
    const emailTask = allow.email ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$mailer$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendMail"])({
        to,
        organizationId: input.organizationId,
        notificationEvent: "passwordReset",
        subject,
        text,
        html
    }).then(()=>true) : Promise.resolve(false);
    const waTask = allow.whatsapp && phone ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zindua$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendResetPasswordWhatsApp"])({
        to: phone,
        name,
        temporaryPassword,
        email: to,
        loginUrl,
        branchName: input.branchName,
        organizationId: input.organizationId,
        branchId: input.branchId,
        locale
    }) : Promise.resolve(null);
    const [emailOk, wa] = await Promise.all([
        emailTask,
        waTask
    ]);
    let whatsappSent = false;
    let whatsappError;
    let mobileChannel;
    if (wa) {
        whatsappSent = wa.sent;
        whatsappError = wa.error;
        mobileChannel = wa.channel ?? (wa.sent ? "whatsapp" : "none");
    } else if (phone && !allow.whatsapp) {
        const sending = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2d$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isMessagingNotifyEnabled"])(input.organizationId);
        whatsappError = sending ? "Canal mobile désactivé pour la réinitialisation (Notifications)." : "Canal mobile désactivé (Klambo Inbox ou WhatsApp). Activez-le dans Paramètres → Message WhatsApp / Notifications.";
        mobileChannel = "none";
    }
    return {
        emailSent: allow.email && emailOk,
        whatsappSent,
        whatsappError,
        mobileChannel
    };
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/reports/types.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEFAULT_EXCHANGE_RATE_USD_CDF",
    ()=>DEFAULT_EXCHANGE_RATE_USD_CDF
]);
const DEFAULT_EXCHANGE_RATE_USD_CDF = 2800;
}),
"[project]/lib/reports/pdf-font-scale.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/lib/reports/resolve-school-branding.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/bulletin-context.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$document$2d$name$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-document-name.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-locale.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$pdf$2d$font$2d$scale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/reports/pdf-font-scale.ts [app-rsc] (ecmascript)");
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
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["extractBulletinBranchLogo"])(branchImage) || normalizeOptionalImageUrl(organizationLogo) || "";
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
    const documentName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$document$2d$name$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["branchDocumentName"])(branch) || "Établissement";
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
        pdfFontSize: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$pdf$2d$font$2d$scale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parsePdfFontSize"])(options.pdfFontSize ?? branch.organization.pdfFontSize)
    };
}
async function buildLocalizedSchoolReportContext(branch, options = {}) {
    const locale = options.locale ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveBranchUiLocale"])({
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
"[project]/lib/exchange-rate.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/enums.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/reports/types.ts [app-rsc] (ecmascript)");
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
        fromCurrency: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CurrencyCode"].USD,
        toCurrency: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CurrencyCode"].CDF,
        rate: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DEFAULT_EXCHANGE_RATE_USD_CDF"],
        isSelected: true
    },
    {
        fromCurrency: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CurrencyCode"].CDF,
        toCurrency: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CurrencyCode"].USD,
        rate: 1 / __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DEFAULT_EXCHANGE_RATE_USD_CDF"]
    },
    {
        fromCurrency: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CurrencyCode"].USD,
        toCurrency: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CurrencyCode"].AOA,
        rate: DEFAULT_EXCHANGE_RATE_USD_AOA
    },
    {
        fromCurrency: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CurrencyCode"].AOA,
        toCurrency: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CurrencyCode"].USD,
        rate: 1 / DEFAULT_EXCHANGE_RATE_USD_AOA
    }
];
function roundCurrency(amount, currency) {
    if (currency === __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CurrencyCode"].USD) {
        return Math.round(amount * 100) / 100;
    }
    return Math.round(amount);
}
function getBaseCurrency(rates, fallback = __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CurrencyCode"].USD) {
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
        minimumFractionDigits: currency === __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CurrencyCode"].USD ? 2 : 0,
        maximumFractionDigits: currency === __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CurrencyCode"].USD ? 2 : 0
    })} ${currency}`;
}
}),
"[project]/lib/payroll/primary-volume.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/exchange-rate.ts [app-rsc] (ecmascript)");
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
        ratePerSession: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["roundCurrency"])(ratePerMinute * Math.max(0, sessionMinutes), currency)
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
        ratePerSession: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["roundCurrency"])(Math.max(0, sessionRate), currency)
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
        ratePerSession: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["roundCurrency"])(sessionGross, currency)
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
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["roundCurrency"])(Math.max(0, sessionRate) * Math.max(0, monthlySessions), currency);
}
function sessionGrossFromRate(ratePerMinute, durationMinutes, currency) {
    if (ratePerMinute <= 0 || durationMinutes <= 0) return 0;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["roundCurrency"])(ratePerMinute * durationMinutes, currency);
}
function personnelUnitRates(total, weekdayCount, dayMinutes, currency) {
    const ratePerDay = weekdayCount > 0 && total > 0 ? total / weekdayCount : 0;
    const ratePerMinute = dayMinutes > 0 && ratePerDay > 0 ? ratePerDay / dayMinutes : 0;
    return {
        ratePerDay: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["roundCurrency"])(ratePerDay, currency),
        ratePerMinute
    };
}
}),
"[project]/lib/payroll/session-rate.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "allocateSessionGross",
    ()=>allocateSessionGross,
    "sessionLossAmount",
    ()=>sessionLossAmount,
    "settlePayrollTotals",
    ()=>settlePayrollTotals
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/enums.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/exchange-rate.ts [app-rsc] (ecmascript)");
;
;
function currencyUnit(currency) {
    return currency === __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CurrencyCode"].USD ? 0.01 : 1;
}
function allocateSessionGross(totalGross, durations, currency) {
    const n = durations.length;
    if (n === 0) return [];
    const roundedTotal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["roundCurrency"])(Math.max(0, totalGross), currency);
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
    return allocated.map((value)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["roundCurrency"])(value, currency));
}
function sessionLossAmount(sessionGross, lostMinutes, durationMinutes, currency) {
    if (sessionGross <= 0 || durationMinutes <= 0 || lostMinutes <= 0) return 0;
    if (lostMinutes >= durationMinutes) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["roundCurrency"])(sessionGross, currency);
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["roundCurrency"])(sessionGross * (lostMinutes / durationMinutes), currency);
}
function settlePayrollTotals(gross, rawDeductions, currency) {
    const roundedGross = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["roundCurrency"])(Math.max(0, gross), currency);
    const deductions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["roundCurrency"])(Math.min(roundedGross, Math.max(0, rawDeductions)), currency);
    return {
        gross: roundedGross,
        deductions,
        net: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["roundCurrency"])(Math.max(0, roundedGross - deductions), currency)
    };
}
}),
"[project]/lib/payroll/teacher-payslip-line-detail.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/lib/payroll/teacher-payroll.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/exchange-rate.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/payroll/primary-volume.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/payroll/session-rate.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payslip$2d$line$2d$detail$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/payroll/teacher-payslip-line-detail.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$teacher$2d$schedule$2d$load$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/teacher-schedule-load.ts [app-rsc] (ecmascript)");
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
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["contractualSessionMinutes"])(creneauDuration, policyMinutes, fallback);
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
    const monthlyFromSchedule = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["monthlyMinutesFromWeeklyVolume"])(weekly, year, month);
    const plannedMinutes = details.reduce((sum, detail)=>sum + detail.durationMinutes, 0);
    const monthlyMinutes = monthlyFromSchedule > 0 ? monthlyFromSchedule : plannedMinutes;
    const rates = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["primaryUnitRates"])(forfait, monthlyMinutes, sessionMinutes, currency);
    let deductions = 0;
    if (monthlyFromSchedule > 0) {
        for (const detail of details){
            const sessionGross = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sessionGrossFromRate"])(rates.ratePerMinute, detail.durationMinutes, currency);
            detail.gross = sessionGross;
            detail.deduction = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sessionLossAmount"])(sessionGross, detail.lostMinutes, detail.durationMinutes, currency);
            deductions += detail.deduction;
        }
    } else {
        const allocated = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["allocateSessionGross"])(forfait, details.map((detail)=>detail.durationMinutes), currency);
        details.forEach((detail, index)=>{
            const sessionGross = allocated[index] ?? 0;
            detail.gross = sessionGross;
            detail.deduction = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sessionLossAmount"])(sessionGross, detail.lostMinutes, detail.durationMinutes, currency);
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
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchPayrollPolicy.upsert({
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
    const slots = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].schedule.findMany({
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
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["weeklyVolumeFromScheduleSlots"])(slots.map((slot)=>({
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
    const rates = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].exchangeRate.findMany({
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
        currency: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBaseCurrency"])(rates),
        quoteCurrency: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getQuoteCurrency"])(rates),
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
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacher.findFirst({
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
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findMany({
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
    const sessionAmount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["payrollSessionAmount"])(policy);
    for (const session of sessions){
        const cycle = session.teaching.classe?.cycle;
        if (!cycle || !SCHOOL_CYCLES.has(cycle)) continue;
        const payrollCycle = cycle;
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPayrollWeekendDate"])(session.date)) continue;
        const creneauDuration = session.teaching.classe?.creneau?.durationCourse;
        const duration = plannedSessionMinutes(creneauDuration, forfaitCycleMinutes(payrollCycle, policy), forfaitCycleFallback(payrollCycle));
        const attendance = session.teacherAttendance[0];
        const status = attendance?.status ?? "ABSENT";
        const justified = status === "EXCUSED" || attendance?.absenceCase?.status === "ACCEPTED";
        const rawLate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rawLateMinutes"])(attendance?.checkIn, session.startTime);
        const lateMinutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["billableLateMinutes"])(rawLate, policy.lateGraceMinutes);
        const earlyExitMinutes = attendance?.earlyExit && attendance.checkOut ? Math.max(0, (session.endTime.getTime() - attendance.checkOut.getTime()) / 60000) : 0;
        const lost = justified ? 0 : status === "ABSENT" ? duration : Math.min(duration, Math.max(0, lateMinutes) + Math.max(0, earlyExitMinutes));
        const payrollStatus = status === "ABSENT" || status === "EXCUSED" ? status : rawLate > 0 || status === "LATE" ? "LATE" : status;
        const lateWithinGrace = !justified && payrollStatus === "LATE" && lost <= 0 && rawLate > 0;
        const reason = lost > 0 ? status === "ABSENT" ? "ABSENCE" : earlyExitMinutes > 0 ? "EARLY_EXIT" : "LATE" : lateWithinGrace ? "LATE" : null;
        const isHeld = status !== "ABSENT" || justified;
        const secondarySessionGross = payrollCycle === "SECONDAIRE" ? teacher.employmentKind === "MATRICULE" ? sessionAmount * (policy.secondaryMatriculePrimePercent / 100) : sessionAmount : 0;
        const roundedSecondaryGross = payrollCycle === "SECONDAIRE" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["roundCurrency"])(secondarySessionGross, currencySnapshot.currency) : 0;
        const secondaryDeduction = payrollCycle === "SECONDAIRE" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sessionLossAmount"])(roundedSecondaryGross, lost, duration, currencySnapshot.currency) : 0;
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
    const secondaryMonthlySessions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["monthlySessionsFromWeeklyVolume"])(secondaryWeekly, input.period.year, input.period.month);
    const secondaryRates = teacher.employmentKind === "MATRICULE" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["secondaryMatriculeRates"])(sessionAmount, policy.secondaryMatriculePrimePercent, policy.secondarySessionMinutes, currencySnapshot.currency) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["secondaryNonMatriculeRates"])(sessionAmount, policy.secondarySessionMinutes, currencySnapshot.currency);
    if (secondaryMonthlySessions > 0) {
        secondaryGross = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["monthlySessionGross"])(secondaryRates.ratePerSession, secondaryMonthlySessions, currencySnapshot.currency);
        secondaryDeductions = 0;
        for (const detail of secondaryDetails){
            const sessionGross = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sessionGrossFromRate"])(secondaryRates.ratePerMinute, detail.durationMinutes, currencySnapshot.currency);
            detail.gross = sessionGross;
            detail.deduction = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sessionLossAmount"])(sessionGross, detail.lostMinutes, detail.durationMinutes, currencySnapshot.currency);
            secondaryDeductions += detail.deduction;
        }
    }
    const displayWeeklyMinutes = weeklyPlannedMinutes > 0 ? weeklyPlannedMinutes : maternelleWeeklyMinutes > 0 ? maternelleWeeklyMinutes : secondaryWeekly.minutes > 0 ? secondaryWeekly.minutes : secondaryPlanned > 0 ? secondaryPlanned / weeksInCalendarMonth(input.period.year, input.period.month) : 0;
    const displayWeeklySessions = primaryWeekly.sessions > 0 ? primaryWeekly.sessions : maternelleWeekly.sessions > 0 ? maternelleWeekly.sessions : secondaryWeekly.sessions;
    const displayRatePerMinute = primarySessions > 0 ? primaryRates.ratePerMinute : maternelleSessions > 0 ? maternelleRates.ratePerMinute : secondaryRates.ratePerMinute;
    const displayRatePerSession = primarySessions > 0 ? primaryRates.ratePerSession : maternelleSessions > 0 ? maternelleRates.ratePerSession : secondaryRates.ratePerSession;
    const settled = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["settlePayrollTotals"])(primaryGross + maternelleGross + secondaryGross, primaryDeductions + maternelleDeductions + secondaryDeductions, currencySnapshot.currency);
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
    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacherPayslip.findUnique({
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
        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payslip$2d$line$2d$detail$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["waivedSessionIdsFromLines"])(existing?.lines ?? [])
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
            const settled = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["settlePayrollTotals"])(result.gross, result.deductions - teacherWaived, result.currency);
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
            const personnelSettled = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["settlePayrollTotals"])(personnelGross, personnelPayroll.days.reduce((sum, day)=>sum + day.deduction, 0), result.currency);
            personnelPayroll.deductions = personnelSettled.deductions;
            personnelPayroll.net = personnelSettled.net;
        }
    }
    const combined = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["settlePayrollTotals"])(result.gross + personnelGross, result.deductions + (personnelPayroll?.deductions ?? 0), result.currency);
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
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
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
            const primaryGrossAmount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["roundCurrency"])(forfaitMonthlyAmount("PRIMAIRE", result.employmentKind, result.policy), result.currency);
            const rateLabel = result.ratePerSession > 0 ? ` · ${result.weeklySessions > 0 ? `${result.weeklySessions} séances/sem · ` : ""}${roundInternal(result.weeklyPlannedMinutes)} min/sem · ${result.policy.primarySessionMinutes} min/séance · ${result.ratePerSession} /séance · ${result.ratePerMinute.toFixed(3)} /min` : result.ratePerMinute > 0 ? ` · ${roundInternal(result.weeklyPlannedMinutes)} min/sem · ${roundInternal(primaryMinutes)} min/mois · ${result.ratePerMinute.toFixed(3)} /min` : "";
            const primaryWeeklyHours = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$teacher$2d$schedule$2d$load$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["teachingHoursFromMinutes"])(result.weeklyPlannedMinutes, result.policy.primarySessionMinutes);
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
            const maternelleGrossAmount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["roundCurrency"])(forfaitMonthlyAmount("MATERNELLE", result.employmentKind, result.policy), result.currency);
            const sample = result.details.find((detail)=>detail.cycle === "MATERNELLE");
            const ratePerMinute = sample && sample.durationMinutes > 0 ? sample.gross / sample.durationMinutes : 0;
            const ratePerSession = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["roundCurrency"])(ratePerMinute * result.policy.maternelleSessionMinutes, result.currency);
            const rateLabel = ratePerSession > 0 ? ` · ${result.maternelleWeeklySessions > 0 ? `${result.maternelleWeeklySessions} séances/sem · ` : ""}${roundInternal(result.maternelleWeeklyPlannedMinutes)} min/sem · ${result.policy.maternelleSessionMinutes} min/séance · ${ratePerSession} /séance · ${ratePerMinute.toFixed(3)} /min` : "";
            const maternelleWeeklyHours = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$teacher$2d$schedule$2d$load$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["teachingHoursFromMinutes"])(result.maternelleWeeklyPlannedMinutes, result.policy.maternelleSessionMinutes);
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
            const secondaryRatesForLabel = result.employmentKind === "MATRICULE" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["secondaryMatriculeRates"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["payrollSessionAmount"])(result.policy), result.policy.secondaryMatriculePrimePercent, result.policy.secondarySessionMinutes, result.currency) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["secondaryNonMatriculeRates"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["payrollSessionAmount"])(result.policy), result.policy.secondarySessionMinutes, result.currency);
            const billedSessions = result.secondaryMonthlySessions > 0 ? result.secondaryMonthlySessions : result.details.filter((detail)=>detail.cycle === "SECONDAIRE").length;
            const secondaryLabel = ` · ${billedSessions} séances du mois × ${secondaryRatesForLabel.ratePerSession}${result.secondaryWeeklySessions > 0 ? ` · ${result.secondaryWeeklySessions} séances/sem` : ""} · ${roundInternal(result.secondaryWeeklyPlannedMinutes)} min/sem · ${result.policy.secondarySessionMinutes} min/séance · ${result.employmentKind === "MATRICULE" ? `${result.policy.secondaryMatriculePrimePercent} % · ` : ""}${secondaryRatesForLabel.ratePerMinute.toFixed(3)} /min`;
            const secondaryWeeklyHours = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$teacher$2d$schedule$2d$load$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["teachingHoursFromMinutes"])(result.secondaryWeeklyPlannedMinutes, result.policy.secondarySessionMinutes);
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
            remainingNet = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["roundCurrency"])(remainingNet - row.amount, result.currency);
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
        const settled = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["settlePayrollTotals"])(combined.gross, combined.deductions + advanceDeductions, result.currency);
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
"[project]/lib/payroll/teacher-payroll-notifications.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "isPayrollManagerAppNotification",
    ()=>isPayrollManagerAppNotification,
    "notifyTeacherPayrollImpact",
    ()=>notifyTeacherPayrollImpact
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/get-branch-manager-emails.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$payroll$2d$notification$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/send-payroll-notification-email.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/exchange-rate.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/payroll/primary-volume.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/payroll/session-rate.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payroll$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/payroll/teacher-payroll.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/timezone.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$payroll$2d$notification$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payroll$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$payroll$2d$notification$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payroll$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findUnique({
            where: {
                id: input.branchId
            },
            select: {
                name: true
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacherAttendance.findUnique({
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
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchPayrollPolicy.findUnique({
            where: {
                branchId: input.branchId
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].exchangeRate.findMany({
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
    const session = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findFirst({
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
    const duration = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["contractualSessionMinutes"])(creneauDuration, cycle === "PRIMAIRE" ? policy?.primarySessionMinutes ?? 30 : cycle === "MATERNELLE" ? policy?.maternelleSessionMinutes ?? 30 : policy?.secondarySessionMinutes ?? 45, cycle === "SECONDAIRE" ? 45 : 30);
    const grace = policy?.lateGraceMinutes ?? 5;
    const rawLate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rawLateMinutes"])(attendance.checkIn, session.startTime);
    const lost = input.status === "ABSENT" ? duration : Math.min(duration, (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["billableLateMinutes"])(attendance.checkIn ? rawLate : input.status === "LATE" ? duration : 0, grace) + (attendance.earlyExit && attendance.checkOut ? Math.max(0, (session.endTime.getTime() - attendance.checkOut.getTime()) / 60000) : 0));
    const lateWithinGrace = input.status === "LATE" && lost <= 0;
    if (lost <= 0 && !lateWithinGrace) return;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPayrollWeekendDate"])(session.date)) return;
    const currency = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBaseCurrency"])(rates);
    const teacher = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacher.findUnique({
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
        const sessionAmount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["payrollSessionAmount"])({
            secondaryNonMatriculeSessionRate: policy?.secondaryNonMatriculeSessionRate,
            secondaryHourlyRate: policy?.secondaryHourlyRate
        });
        const sessionGross = teacher.employmentKind === "MATRICULE" ? sessionAmount * ((policy?.secondaryMatriculePrimePercent ?? 30) / 100) : sessionAmount;
        estimate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sessionLossAmount"])(sessionGross, lost, duration, currency);
    } else {
        const isMaternelle = cycle === "MATERNELLE";
        const forfait = isMaternelle ? teacher.employmentKind === "MATRICULE" ? policy?.maternelleMatriculeMonthly ?? 100000 : policy?.maternelleNonMatriculeMonthly ?? 100000 : teacher.employmentKind === "MATRICULE" ? policy?.primaryMatriculeMonthly ?? 15000 : policy?.primaryNonMatriculeMonthly ?? 70000;
        const fallbackMinutes = isMaternelle ? policy?.maternelleSessionMinutes ?? 30 : policy?.primarySessionMinutes ?? 30;
        const weekly = isMaternelle ? await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payroll$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["loadTeacherWeeklyVolume"])({
            branchId: input.branchId,
            teacherId: input.teacherId,
            cycle: "MATERNELLE",
            fallbackMinutes
        }) : await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payroll$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["loadPrimaryWeeklyVolume"])({
            branchId: input.branchId,
            teacherId: input.teacherId,
            fallbackMinutes
        });
        const monthlyMinutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["monthlyMinutesFromWeeklyVolume"])(weekly, session.date.getUTCFullYear(), session.date.getUTCMonth() + 1);
        const sessionGross = monthlyMinutes > 0 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$primary$2d$volume$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sessionGrossFromRate"])(forfait / monthlyMinutes, duration, currency) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["roundCurrency"])(forfait, currency);
        estimate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$session$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sessionLossAmount"])(sessionGross, lost, duration, currency);
    }
    estimate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["roundCurrency"])(estimate, currency);
    const contextLabel = `${session.teaching.classe?.nameClasse ?? "Classe"} · ${session.teaching.cours.nameCours}`;
    const year = session.date.getUTCFullYear();
    const month = session.date.getUTCMonth() + 1;
    const payslip = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacherPayslip.findFirst({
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
    const alreadyNotified = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].appNotification.findFirst({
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
    const body = lateWithinGrace ? `${contextLabel} · retard de ${Math.round(rawLate * 10) / 10} min (franchise ${grace} min, retenue 0) · signalé au bulletin.` : `${contextLabel} · retenue estimée : ${estimate} ${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CURRENCY_LABELS"][currency]} · le montant définitif figure sur le bulletin du mois.`;
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].appNotification.create({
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
    const owners = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBranchPayrollOwners"])({
        branchId: input.branchId,
        organizationId: input.organizationId
    });
    const todayStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["startOfTodayParis"])();
    for (const owner of owners.filter((r)=>r.userId !== user.id)){
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].appNotification.findFirst({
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
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].appNotification.update({
                where: {
                    id: existing.id
                },
                data: {
                    title: "Impacts paie enseignants",
                    body: `${currentCount + 1} impacts paie détectés aujourd'hui`
                }
            });
        } else {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].appNotification.create({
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
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$payroll$2d$notification$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendPayrollDeductionEmail"])({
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
"[project]/lib/teacher-schedule-load.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/academic-structure.ts [app-rsc] (ecmascript)");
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
    const structure = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAcademicStructure"])(cycle, educationSystem);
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
"[project]/lib/absence-justification-shared.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Nombre max d'images de preuve pour une justification d'absence. */ __turbopack_context__.s([
    "MAX_ABSENCE_JUSTIFICATION_IMAGES",
    ()=>MAX_ABSENCE_JUSTIFICATION_IMAGES
]);
const MAX_ABSENCE_JUSTIFICATION_IMAGES = 5;
}),
"[project]/lib/attendance-absence.ts [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$deliverable$2d$mailbox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/deliverable-mailbox.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/get-branch-manager-emails.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$absence$2d$notification$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/send-absence-notification-email.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/attendance-teacher-session.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$schedule$2d$label$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/attendance-schedule-label.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-closed-days.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payroll$2d$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/payroll/teacher-payroll-notifications.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/timezone.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/client.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/enums.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$absence$2d$justification$2d$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/absence-justification-shared.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$absence$2d$notification$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payroll$2d$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$absence$2d$notification$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payroll$2d$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
    0: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Dimanche,
    1: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Lundi,
    2: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Mardi,
    3: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Mercredi,
    4: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Jeudi,
    5: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Vendredi,
    6: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Samedi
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
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$deliverable$2d$mailbox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isDeliverableMailbox"])(email);
}
async function getParentContactForStudent(studentId) {
    if (!studentId) return null;
    const student = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].student.findUnique({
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
    const parents = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].parent.findMany({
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
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findUnique({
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
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].appNotification.create({
        data: input
    });
}
async function markRelatedNotificationsRead(params) {
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].appNotification.updateMany({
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
            readAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()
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
    void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$absence$2d$notification$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendAbsenceLifecycleEmail"])({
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
    const reviewers = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBranchAbsenceReviewers"])({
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
        void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$absence$2d$notification$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendAbsenceLifecycleEmail"])({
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
    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].absenceCase.findUnique({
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
                return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].absenceCase.update({
                    where: {
                        id: existing.id
                    },
                    data: {
                        absenceNotifiedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()
                    }
                });
            }
        }
        return existing;
    }
    try {
        const created = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].absenceCase.create({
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
                absenceNotifiedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()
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
            return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].absenceCase.findUnique({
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
    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].absenceCase.findUnique({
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
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].absenceCase.update({
        where: {
            id: existing.id
        },
        data: {
            status: "CLEARED",
            reviewedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()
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
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payroll$2d$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notifyTeacherPayrollImpact"])({
        branchId: params.branchId,
        organizationId: params.organizationId,
        teacherId: params.teacherId,
        sessionId: params.sessionId,
        status: "ABSENT"
    });
    return result;
}
async function syncPersonnelAttendanceAbsence(params) {
    const dayKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["startOfTodayParis"])(params.date).toISOString().slice(0, 10);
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
        occurredOn: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["startOfTodayParis"])(params.date),
        contextLabel: "Présence journalière",
        personnelId: params.personnelId,
        personnelAttendanceId: params.attendanceId
    });
}
async function loadStudentUser(studentId, branchId) {
    const student = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].student.findFirst({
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
    const teacher = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacher.findFirst({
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
    const personnel = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].personnel.findFirst({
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
    const now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])();
    const today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["startOfTodayParis"])(now);
    const currentMinutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toMinutes"])(now);
    const weekday = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getParisWeekday"])(now);
    const day = DAY_BY_WEEKDAY[weekday];
    const courseDurationMinutes = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBranchCourseDurationMinutes"])(branchId);
    const branch = await getBranchContact(branchId);
    if (!branch) return 0;
    const schedules = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].schedule.findMany({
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
        const startMinutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(schedule.hour);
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
                startMinutes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(row.hour)
            }));
        for (const block of (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["groupConsecutiveScheduleBlocks"])(slots, courseDurationMinutes)){
            for (const scheduleId of block.scheduleIds){
                blockByScheduleId.set(scheduleId, block);
            }
        }
    }
    const studentsPresentToday = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].studentAttendance.findMany({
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
            startMinutes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(schedule.hour),
            endMinutes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(schedule.hour) + courseDurationMinutes,
            durationMinutes: courseDurationMinutes,
            firstScheduleId: schedule.id
        };
        const isBlockHead = block.firstScheduleId === schedule.id;
        const blockEnded = currentMinutes > block.endMinutes + ABSENCE_GRACE_MINUTES;
        const contextLabel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$schedule$2d$label$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatExpectedSessionLabel"])(schedule.hour, schedule.teaching, block.durationMinutes > courseDurationMinutes ? new Date(new Date(schedule.hour).getTime() + block.durationMinutes * 60 * 1000) : null);
        const teacherId = schedule.teaching.teacherId;
        if (teacherId && !skipTeachers && isBlockHead && blockEnded) {
            const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureAttendanceSessionForSchedule"])(schedule.teachingId, schedule.id, branchId, courseDurationMinutes, {
                requireCheckInWindow: false
            });
            if (session) {
                if (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["teacherUsesDayLevelPunch"])(teacherId, branchId, now)) {
                    dayLevelTeacherIds.add(teacherId);
                } else {
                    const existingTeacher = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacherAttendance.findUnique({
                        where: {
                            teacherId_sessionId_branchId: {
                                teacherId,
                                sessionId: session.id,
                                branchId
                            }
                        }
                    });
                    if (!existingTeacher || existingTeacher.status === "ABSENT" && !existingTeacher.checkIn) {
                        const attendance = existingTeacher ?? await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacherAttendance.create({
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
            const vacationEnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(creneauEnd);
            if (currentMinutes <= vacationEnd + ABSENCE_GRACE_MINUTES) continue;
        } else if (!blockEnded) {
            continue;
        }
        const studentSession = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureAttendanceSessionForSchedule"])(schedule.teachingId, schedule.id, branchId, courseDurationMinutes, {
            requireCheckInWindow: false
        });
        if (!studentSession) continue;
        const enrollments = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].classEnrollment.findMany({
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
        const existingStudentRows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].studentAttendance.findMany({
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
            const attendance = existing ?? await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].studentAttendance.create({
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
        const punchedTeacherIds = new Set(teacherIdsToCheck.length > 0 ? (await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacherAttendance.findMany({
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
            const creneauEnd = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getTeacherDayCreneauEnd"])(teacherId, branchId, now);
            if (creneauEnd) {
                if (currentMinutes <= (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(creneauEnd) + ABSENCE_GRACE_MINUTES) {
                    continue;
                }
            }
            const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["findTeacherDayArrivalSession"])(teacherId, branchId);
            if (!session) continue;
            const existingTeacher = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacherAttendance.findUnique({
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
            const attendance = existingTeacher ?? await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacherAttendance.create({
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
    const now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])();
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getParisWeekday"])(now) === 0) return 0;
    const currentMinutes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toMinutes"])(now);
    const creneaux = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].creneau.findMany({
        where: {
            branchId,
            isArchived: false
        },
        select: {
            endTime: true
        }
    });
    const lastEnd = creneaux.length > 0 ? Math.max(...creneaux.map((row)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(row.endTime))) : 16 * 60;
    if (currentMinutes <= lastEnd + ABSENCE_GRACE_MINUTES) return 0;
    const branch = await getBranchContact(branchId);
    if (!branch) return 0;
    const today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["startOfTodayParis"])(now);
    const personnelRows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].personnel.findMany({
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
    const existingPersonnelRows = personnelRows.length > 0 ? await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].personnelAttendance.findMany({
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
        const attendance = existing ?? await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].personnelAttendance.create({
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
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isBranchClosedOn"])(branchId, undefined, "students"),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isBranchClosedOn"])(branchId, undefined, "teachers"),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isBranchClosedOn"])(branchId, undefined, "personnel")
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
    const branches = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findMany({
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
    const attendance = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacherAttendance.findFirst({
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
        contextLabel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$schedule$2d$label$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatExpectedSessionLabel"])(attendance.session.startTime, attendance.session.teaching),
        occurredOn: attendance.date,
        user
    });
    const opened = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].absenceCase.findFirst({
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
    const caseRow = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].absenceCase.findFirst({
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
    const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].absenceCase.update({
        where: {
            id: caseRow.id
        },
        data: {
            status: "PENDING_REVIEW",
            justification: text,
            justificationImageUrls: imageUrls,
            justifiedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()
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
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].studentAttendance.update({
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
    void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$absence$2d$notification$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendAbsenceLifecycleEmail"])({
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
    const caseRow = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].absenceCase.findFirst({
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
    const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].absenceCase.update({
        where: {
            id: caseRow.id
        },
        data: {
            status: params.decision,
            reviewComment: comment,
            reviewedById: params.reviewerId,
            reviewedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])(),
            returnNotifiedAt: params.decision === "ACCEPTED" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])() : caseRow.returnNotifiedAt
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
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].studentAttendance.update({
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
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacherAttendance.update({
                where: {
                    id: updated.teacherAttendanceId
                },
                data: {
                    status: "EXCUSED"
                }
            });
        }
        if (updated.personnelAttendanceId) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].personnelAttendance.update({
                where: {
                    id: updated.personnelAttendanceId
                },
                data: {
                    status: "EXCUSED"
                }
            });
        }
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].appNotification.updateMany({
        where: {
            absenceCaseId: updated.id,
            type: "JUSTIFICATION_SUBMITTED",
            readAt: null
        },
        data: {
            readAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()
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
    void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$absence$2d$notification$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendAbsenceLifecycleEmail"])({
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
        void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$absence$2d$notification$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendAbsenceLifecycleEmail"])({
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
    if (unique.length > __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$absence$2d$justification$2d$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MAX_ABSENCE_JUSTIFICATION_IMAGES"]) {
        throw new Error(`Cinq images maximum (${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$absence$2d$justification$2d$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MAX_ABSENCE_JUSTIFICATION_IMAGES"]}).`);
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
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].absenceCase.findMany({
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
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].absenceCase.findMany({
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
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].absenceCase.findMany({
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
    const row = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].absenceCase.findFirst({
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
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].appNotification.findMany({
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
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].appNotification.findMany({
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
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].appNotification.count({
        where: {
            userId: params.userId,
            organizationId: params.organizationId,
            type: "MESSAGE",
            readAt: null
        }
    });
}
async function markAppNotificationRead(params) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].appNotification.updateMany({
        where: {
            id: params.notificationId,
            userId: params.userId
        },
        data: {
            readAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()
        }
    });
}
async function sessionContextLabel(sessionId, branchId) {
    const session = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findFirst({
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
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$schedule$2d$label$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatExpectedSessionLabel"])(session.startTime, session.teaching);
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
        occurredOn: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["startOfTodayParis"])(),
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
        occurredOn: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["startOfTodayParis"])(),
        user
    });
    if (params.status === "LATE") {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payroll$2f$teacher$2d$payroll$2d$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notifyTeacherPayrollImpact"])({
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
"[project]/lib/branch-document-name.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/lib/bulletin-context.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/academic-structure.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-capabilities.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2f$klambocore$2d$image$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/brand/klambocore-image.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$document$2d$name$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-document-name.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/education-system.ts [app-rsc] (ecmascript)");
;
;
;
;
;
function resolveBulletinLayoutKind(branchType, educationSystem) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["usesTermPeriodCalendar"])(branchType, educationSystem)) {
        // Angola (1ª–6ª et 7ª–13ª) : Declaração de Estudo. Anglais : boletim trimestre.
        return "term-period";
    }
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["usesBulletinForBranch"])(branchType)) {
        return "secondary";
    }
    if (branchType === "MATERNELLE" || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeBranchType"])(branchType) === "PRIMAIRE") {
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
    return extractBulletinBranchLogo(branchImage) || normalizeOptionalImageUrl(organizationLogo) || __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2f$klambocore$2d$image$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["KLAMBOCORE_DEFAULT_IMAGE_PATH"];
}
function buildBulletinBranchContext(branch) {
    return {
        organizationName: branch.organization.name.trim(),
        branchName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$document$2d$name$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["branchDocumentName"])(branch),
        branchCode: branch.code?.trim() ?? "",
        address: branch.adresse?.trim() ?? "",
        phone: branch.tel?.trim() ?? "",
        province: branch.province?.trim() ?? "",
        city: branch.ville?.trim() ?? "",
        commune: branch.commune?.trim() ?? "",
        country: branch.pays?.trim() ?? "",
        logoUrl: resolveBulletinLogoUrl(branch.image, branch.organization.logo),
        branchType: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeBranchType"])(branch.typebranch),
        educationSystem: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeEducationSystem"])(branch.educationSystem)
    };
}
}),
"[project]/lib/attendance-geo-schema.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "attendanceGeoCoordsSchema",
    ()=>attendanceGeoCoordsSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-rsc] (ecmascript) <export * as z>");
;
const attendanceGeoCoordsSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    latitude: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(-90).max(90),
    longitude: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(-180).max(180),
    accuracy: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().optional().transform((value)=>{
        if (value == null || !Number.isFinite(value) || value < 0) {
            return undefined;
        }
        return value;
    })
});
}),
"[project]/lib/document-types.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DOCUMENT_TYPE_LABELS",
    ()=>DOCUMENT_TYPE_LABELS,
    "ISSUED_DOCUMENT_TYPES",
    ()=>ISSUED_DOCUMENT_TYPES,
    "getDocumentTypeLabel",
    ()=>getDocumentTypeLabel,
    "isManagedDocumentType",
    ()=>isManagedDocumentType
]);
const ISSUED_DOCUMENT_TYPES = [
    "BULLETIN",
    "BREVET",
    "RELEVE_NOTES",
    "ATTESTATION",
    "ATTESTATION_PARTICIPATION"
];
const DOCUMENT_TYPE_LABELS = {
    BULLETIN: "Bulletin scolaire",
    BREVET: "Brevet de formation",
    RELEVE_NOTES: "Relevé de notes",
    ATTESTATION: "Attestation",
    ATTESTATION_PARTICIPATION: "Attestation de participation"
};
function isManagedDocumentType(value) {
    return typeof value === "string" && ISSUED_DOCUMENT_TYPES.includes(value);
}
function getDocumentTypeLabel(documentType) {
    return DOCUMENT_TYPE_LABELS[documentType];
}
}),
"[project]/lib/schemas/extended-branch.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "branchTypeSchema",
    ()=>branchTypeSchema,
    "importStudentSchema",
    ()=>importStudentSchema,
    "issueDocumentSchema",
    ()=>issueDocumentSchema,
    "searchOrganizationStudentsSchema",
    ()=>searchOrganizationStudentsSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-rsc] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/academic-structure.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$document$2d$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/document-types.ts [app-rsc] (ecmascript)");
;
;
;
const branchTypeSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRANCH_TYPES"], {
    required_error: "Le type de branche est requis.",
    invalid_type_error: "Le type de branche est invalide."
});
const importStudentSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    studentId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().min(1, "L'identifiant de l'eleve est requis."),
    targetBranchId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().min(1, "La branche cible est requise."),
    sourceBranchId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().min(1, "La branche source est requise.")
});
const issueDocumentSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    studentId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().min(1, "L'identifiant de l'eleve est requis."),
    branchId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().min(1, "La branche est requise."),
    documentType: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$document$2d$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ISSUED_DOCUMENT_TYPES"], {
        required_error: "Le type de document est requis.",
        invalid_type_error: "Le type de document est invalide."
    }),
    title: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().min(3, "Le titre doit contenir au moins 3 caracteres.").max(200, "Le titre est trop long."),
    schoolYearId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().optional(),
    metadata: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].record(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].unknown()).optional(),
    pdfUrl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().url("URL PDF invalide.").optional().or(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].literal(""))
});
const searchOrganizationStudentsSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    organizationId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().min(1, "L'organisation est requise."),
    query: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().max(120).optional(),
    excludeBranchId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().optional(),
    schoolBranchOnly: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].boolean().default(true)
});
}),
"[project]/lib/academic-periods.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "ensureAcademicPeriodsForBranch",
    ()=>ensureAcademicPeriodsForBranch,
    "listActivatedBranchCycles",
    ()=>listActivatedBranchCycles,
    "listBranchPeriodOptions",
    ()=>listBranchPeriodOptions,
    "uniquePeriodOptions",
    ()=>uniquePeriodOptions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-capabilities.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/academic-structure.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/university-lmd-labels.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/education-system.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cycle.ts [app-rsc] (ecmascript)");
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
function addDays(date, days) {
    const next = new Date(date);
    next.setDate(next.getDate() + days);
    return next;
}
function getDefaultAcademicYearRange() {
    const today = new Date();
    const startYear = today.getMonth() >= 6 ? today.getFullYear() : today.getFullYear() - 1;
    return {
        startDate: new Date(startYear, 8, 1),
        endDate: new Date(startYear + 1, 5, 30)
    };
}
async function ensureAcademicPeriodsForCycle(params) {
    const typebranch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cycleToManagedType"])(params.cycle);
    const structure = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAcademicStructure"])(params.cycle, params.educationSystem);
    const range = {
        startDate: params.startDate,
        endDate: params.endDate
    };
    const totalDays = Math.max(1, Math.ceil((range.endDate.getTime() - range.startDate.getTime()) / 86400000));
    const groupLength = Math.max(1, Math.floor(totalDays / structure.groups.length));
    for (const group of structure.groups){
        const groupStart = addDays(range.startDate, groupLength * (group.order - 1));
        const groupEnd = group.order === structure.groups.length ? range.endDate : addDays(range.startDate, groupLength * group.order - 1);
        const semester = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].semester.upsert({
            where: {
                branchId_cycle_label: {
                    branchId: params.branchId,
                    cycle: params.cycle,
                    label: group.label
                }
            },
            update: {
                startDate: groupStart,
                endDate: groupEnd
            },
            create: {
                label: group.label,
                startDate: groupStart,
                endDate: groupEnd,
                branchId: params.branchId,
                cycle: params.cycle
            }
        });
        const periodLength = Math.max(1, Math.floor(Math.ceil((groupEnd.getTime() - groupStart.getTime()) / 86400000) / group.periods.length));
        for (const period of group.periods){
            const periodIndex = period.order - group.periods[0].order;
            const periodStart = addDays(groupStart, periodLength * periodIndex);
            const periodEnd = periodIndex === group.periods.length - 1 ? groupEnd : addDays(groupStart, periodLength * (periodIndex + 1) - 1);
            const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].period.findFirst({
                where: {
                    branchId: params.branchId,
                    cycle: params.cycle,
                    semesterId: semester.id,
                    label: {
                        in: [
                            period.label,
                            ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAcademicPeriodAliases"])(period.label)
                        ]
                    }
                }
            });
            if (existing) {
                await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].period.update({
                    where: {
                        id: existing.id
                    },
                    data: {
                        label: period.label,
                        startDate: periodStart,
                        endDate: periodEnd,
                        cycle: params.cycle
                    }
                });
                continue;
            }
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isUniversiteBranch"])(typebranch) && group.label === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].secondSemester && period.label === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].secondSession) {
                const staleFirstSession = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].period.findFirst({
                    where: {
                        branchId: params.branchId,
                        cycle: params.cycle,
                        semesterId: semester.id,
                        label: {
                            in: [
                                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].firstSession,
                                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAcademicPeriodAliases"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].firstSession)
                            ]
                        }
                    }
                });
                if (staleFirstSession) {
                    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].period.update({
                        where: {
                            id: staleFirstSession.id
                        },
                        data: {
                            label: period.label,
                            startDate: periodStart,
                            endDate: periodEnd,
                            cycle: params.cycle
                        }
                    });
                    continue;
                }
            }
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].period.create({
                data: {
                    label: period.label,
                    startDate: periodStart,
                    endDate: periodEnd,
                    semesterId: semester.id,
                    branchId: params.branchId,
                    cycle: params.cycle
                }
            });
        }
    }
}
async function ensureAcademicPeriodsForBranch(params) {
    const defaults = getDefaultAcademicYearRange();
    const startDate = params.startDate ?? defaults.startDate;
    const endDate = params.endDate ?? defaults.endDate;
    const cycles = params.cycles?.length ? params.cycles.map((cycle)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(cycle)) : [
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(params.typebranch)
    ];
    for (const cycle of cycles){
        await ensureAcademicPeriodsForCycle({
            branchId: params.branchId,
            cycle,
            educationSystem: params.educationSystem,
            startDate,
            endDate
        });
    }
}
function isKnownAcademicPeriod(label, typebranch, semesterLabel, educationSystem) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveAcademicPeriodConfig"])(label, typebranch, semesterLabel, educationSystem) !== null;
}
function dedupeUniversitySessions(periods) {
    const seen = new Set();
    return periods.filter((period)=>{
        if (seen.has(period.rawLabel)) return false;
        seen.add(period.rawLabel);
        return true;
    });
}
function periodDisplayKey(period) {
    return `${period.rawLabel ?? period.label}::${period.kind ?? ""}`;
}
function uniquePeriodOptions(periods) {
    const seen = new Set();
    return periods.filter((period)=>{
        const key = periodDisplayKey(period);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    });
}
async function listBranchPeriodOptions(params) {
    const cycle = params.cycle ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(params.cycle) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(params.typebranch);
    const typebranch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cycleToManagedType"])(cycle);
    if (params.ensure !== false && ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isUniversiteBranch"])(typebranch) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["usesTermPeriodCalendar"])(cycle, params.educationSystem))) {
        await ensureAcademicPeriodsForBranch({
            branchId: params.branchId,
            typebranch,
            educationSystem: params.educationSystem,
            cycles: [
                cycle
            ]
        });
    }
    const periods = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].period.findMany({
        where: {
            branchId: params.branchId,
            ...params.cycle ? {
                cycle
            } : {}
        },
        include: {
            semester: {
                select: {
                    label: true,
                    cycle: true
                }
            }
        }
    });
    const mapped = periods.map((period)=>{
        const periodCycle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(period.cycle ?? period.semester?.cycle ?? cycle);
        const rawLabel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeAcademicPeriodLabel"])(period.label);
        const semesterLabel = period.semester?.label ?? null;
        const config = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveAcademicPeriodConfig"])(rawLabel, periodCycle, semesterLabel, params.educationSystem);
        const kind = config?.kind ?? null;
        const isUniversitySession = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isUniversiteBranch"])(periodCycle) && kind === "EXAM";
        const label = isUniversitySession ? rawLabel : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isUniversiteBranch"])(periodCycle) && semesterLabel ? `${rawLabel} · ${semesterLabel}` : rawLabel;
        return {
            id: period.id,
            label,
            rawLabel,
            semesterLabel,
            kind,
            cycle: periodCycle
        };
    }).filter((period)=>isKnownAcademicPeriod(period.rawLabel, period.cycle, period.semesterLabel, params.educationSystem)).filter((period)=>{
        if (!params.sessionsOnly || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isUniversiteBranch"])(typebranch)) {
            return true;
        }
        return period.kind === "EXAM";
    }).filter((period)=>{
        if (!params.defaultsOnly || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isUniversiteBranch"])(typebranch)) {
            return true;
        }
        return period.kind !== "EXAM";
    }).sort((left, right)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAcademicPeriodOrderForSemester"])(left.rawLabel, left.cycle, left.semesterLabel, params.educationSystem) - (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAcademicPeriodOrderForSemester"])(right.rawLabel, right.cycle, right.semesterLabel, params.educationSystem));
    if (params.sessionsOnly && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isUniversiteBranch"])(typebranch)) {
        return dedupeUniversitySessions(mapped);
    }
    return mapped;
}
async function listActivatedBranchCycles(branchId, typebranch) {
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
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/academic-year.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "canPrepareNextAcademicYear",
    ()=>canPrepareNextAcademicYear,
    "getAcademicYearForDate",
    ()=>getAcademicYearForDate,
    "getNextAcademicYearForDate",
    ()=>getNextAcademicYearForDate
]);
function startOfDay(year, month, day) {
    return new Date(year, month, day, 0, 0, 0, 0);
}
function getAcademicYearForDate(date = new Date()) {
    const calendarYear = date.getFullYear();
    const startsThisCalendarYear = date.getMonth() >= 8;
    const startCalendarYear = startsThisCalendarYear ? calendarYear : calendarYear - 1;
    const endCalendarYear = startCalendarYear + 1;
    return {
        nameYear: `${startCalendarYear}-${endCalendarYear}`,
        startYear: startOfDay(startCalendarYear, 8, 1),
        endYear: startOfDay(endCalendarYear, 6, 2),
        startCalendarYear,
        endCalendarYear
    };
}
function getNextAcademicYearForDate(date = new Date()) {
    const current = getAcademicYearForDate(date);
    const nextDate = startOfDay(current.startCalendarYear + 1, 8, 1);
    return getAcademicYearForDate(nextDate);
}
function canPrepareNextAcademicYear(date = new Date()) {
    return date.getMonth() >= 7;
}
}),
"[project]/lib/generated-identifiers.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ensureUniqueIdentifier",
    ()=>ensureUniqueIdentifier,
    "generateClassCode",
    ()=>generateClassCode,
    "generateCode",
    ()=>generateCode,
    "generateCourseCode",
    ()=>generateCourseCode,
    "generateSlug",
    ()=>generateSlug,
    "resolveAvailableUsername",
    ()=>resolveAvailableUsername
]);
function stripAccents(value) {
    return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function generateSlug(value, fallback = "item") {
    const slug = stripAccents(value).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    return slug || fallback;
}
function generateCode(value, fallback = "CODE", maxLength = 16) {
    const words = stripAccents(value).toUpperCase().trim().split(/[^A-Z0-9]+/).filter(Boolean);
    const initials = words.map((word)=>word[0]).join("");
    const compact = words.join("-");
    const code = (initials.length >= 2 ? initials : compact).slice(0, maxLength);
    return code || fallback;
}
function getIdentifierWords(value) {
    return stripAccents(value).toUpperCase().trim().split(/[^A-Z0-9]+/).filter(Boolean);
}
function generateCourseCode(value, fallback = "COU") {
    const compact = stripAccents(value).toUpperCase().replace(/[^A-Z0-9]+/g, "");
    return compact.slice(0, 3) || fallback;
}
function generateClassCode(value, fallback = "CLS") {
    const words = getIdentifierWords(value);
    const firstPart = words[0]?.[0] ? `${words[0][0]}E` : "";
    const middlePart = (words[1] ?? words[0] ?? "").slice(0, 3);
    const lastPart = words.length > 2 ? words[words.length - 1]?.[0] ?? "" : "";
    const code = `${firstPart}-${middlePart}${lastPart}`;
    return code.replace(/-$/, "") || fallback;
}
async function ensureUniqueIdentifier(params) {
    const maxLength = params.maxLength ?? 32;
    const separator = params.separator ?? "-";
    const base = params.base.slice(0, maxLength);
    if (!await params.exists(base)) return base;
    for(let index = 2; index < 10_000; index += 1){
        const suffix = `${separator}${index}`;
        const candidate = `${base.slice(0, maxLength - suffix.length)}${suffix}`;
        if (!await params.exists(candidate)) return candidate;
    }
    throw new Error("Impossible de generer un identifiant unique.");
}
async function resolveAvailableUsername(params) {
    const base = params.username.trim();
    if (!base) {
        throw new Error("Identifiant (matricule) requis.");
    }
    return ensureUniqueIdentifier({
        base,
        separator: "-",
        exists: async (candidate)=>{
            const row = await params.isTaken(candidate);
            if (!row) return false;
            if (params.excludeUserId && row.id === params.excludeUserId) return false;
            return true;
        }
    });
}
}),
"[project]/lib/angola-secondary-structure.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ANGOLA_CICLO1_SECTION_CODE",
    ()=>ANGOLA_CICLO1_SECTION_CODE,
    "ANGOLA_CICLO1_SECTION_NAME",
    ()=>ANGOLA_CICLO1_SECTION_NAME,
    "ANGOLA_CICLO2_SECTION_CODE",
    ()=>ANGOLA_CICLO2_SECTION_CODE,
    "ANGOLA_CICLO2_SECTION_NAME",
    ()=>ANGOLA_CICLO2_SECTION_NAME,
    "ANGOLA_CICLO_OPTION_CODE",
    ()=>ANGOLA_CICLO_OPTION_CODE,
    "ANGOLA_CICLO_OPTION_CODE_LEGACY",
    ()=>ANGOLA_CICLO_OPTION_CODE_LEGACY,
    "ANGOLA_CICLO_OPTION_NAME",
    ()=>ANGOLA_CICLO_OPTION_NAME,
    "ANGOLA_ELECT_OPTION_ABBREV",
    ()=>ANGOLA_ELECT_OPTION_ABBREV,
    "ANGOLA_ELECT_OPTION_CODE",
    ()=>ANGOLA_ELECT_OPTION_CODE,
    "ANGOLA_ELECT_OPTION_NAME",
    ()=>ANGOLA_ELECT_OPTION_NAME,
    "ANGOLA_FIRST_CYCLE_LEVELS",
    ()=>ANGOLA_FIRST_CYCLE_LEVELS,
    "ANGOLA_REDUCED_LEVEL",
    ()=>ANGOLA_REDUCED_LEVEL,
    "ANGOLA_SECONDARY_CYCLE_LABEL",
    ()=>ANGOLA_SECONDARY_CYCLE_LABEL,
    "ANGOLA_SECONDARY_LEVELS",
    ()=>ANGOLA_SECONDARY_LEVELS,
    "ANGOLA_SECOND_CYCLE_LEVELS",
    ()=>ANGOLA_SECOND_CYCLE_LEVELS,
    "ANGOLA_TECNICA_SECTION_CODE",
    ()=>ANGOLA_TECNICA_SECTION_CODE,
    "ANGOLA_TECNICA_SECTION_NAME",
    ()=>ANGOLA_TECNICA_SECTION_NAME,
    "angolaHoraireHelp",
    ()=>angolaHoraireHelp,
    "angolaRequiresArea",
    ()=>angolaRequiresArea,
    "angolaSecondaryLevelLabel",
    ()=>angolaSecondaryLevelLabel,
    "angolaStudyDeclarationClassPhrase",
    ()=>angolaStudyDeclarationClassPhrase,
    "extractAngolaSecondaryLevelFromLabel",
    ()=>extractAngolaSecondaryLevelFromLabel,
    "getAngolaHoraireType",
    ()=>getAngolaHoraireType,
    "getAngolaSecondaryCycle",
    ()=>getAngolaSecondaryCycle,
    "isAngolaElectOption",
    ()=>isAngolaElectOption,
    "isAngolaFirstCycleLevel",
    ()=>isAngolaFirstCycleLevel,
    "isAngolaNucleoComumOption",
    ()=>isAngolaNucleoComumOption,
    "isAngolaNucleoComumSection",
    ()=>isAngolaNucleoComumSection,
    "isAngolaReducedHoursLevel",
    ()=>isAngolaReducedHoursLevel,
    "isAngolaSecondCycleLevel",
    ()=>isAngolaSecondCycleLevel,
    "isAngolaSecondaryLevel",
    ()=>isAngolaSecondaryLevel,
    "isAngolaSecondarySystem",
    ()=>isAngolaSecondarySystem,
    "isAngolaTecnicaSection",
    ()=>isAngolaTecnicaSection,
    "normalizeAngolaSecondaryLevel",
    ()=>normalizeAngolaSecondaryLevel,
    "shouldUseAngolaStudyDeclaration",
    ()=>shouldUseAngolaStudyDeclaration
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/education-system.ts [app-rsc] (ecmascript)");
;
const ANGOLA_FIRST_CYCLE_LEVELS = [
    "7ª",
    "8ª"
];
const ANGOLA_SECOND_CYCLE_LEVELS = [
    "9ª",
    "10ª",
    "11ª",
    "12ª"
];
const ANGOLA_REDUCED_LEVEL = "13ª";
const ANGOLA_SECONDARY_LEVELS = [
    ...ANGOLA_FIRST_CYCLE_LEVELS,
    ...ANGOLA_SECOND_CYCLE_LEVELS,
    ANGOLA_REDUCED_LEVEL
];
const ANGOLA_LEVEL_ALIASES = {
    "7ª": "7ª",
    "7a": "7ª",
    "7è": "7ª",
    "7e": "7ª",
    "8ª": "8ª",
    "8a": "8ª",
    "8è": "8ª",
    "8e": "8ª",
    "9ª": "9ª",
    "9a": "9ª",
    "9è": "9ª",
    "9e": "9ª",
    "10ª": "10ª",
    "10a": "10ª",
    "10è": "10ª",
    "10e": "10ª",
    "11ª": "11ª",
    "11a": "11ª",
    "11è": "11ª",
    "11e": "11ª",
    "12ª": "12ª",
    "12a": "12ª",
    "12è": "12ª",
    "12e": "12ª",
    "13ª": "13ª",
    "13a": "13ª",
    "13è": "13ª",
    "13e": "13ª"
};
function normalizeAngolaSecondaryLevel(level) {
    if (!level) return null;
    return ANGOLA_LEVEL_ALIASES[level.trim()] ?? null;
}
const ANGOLA_CICLO1_SECTION_CODE = "CICLO1";
const ANGOLA_CICLO1_SECTION_NAME = "Núcleo comum";
const ANGOLA_SECONDARY_CYCLE_LABEL = "Ensino secundário";
const ANGOLA_CICLO_OPTION_CODE = "NUCLEO";
const ANGOLA_CICLO_OPTION_NAME = "Núcleo comum";
const ANGOLA_CICLO_OPTION_CODE_LEGACY = "CICLO";
const ANGOLA_CICLO2_SECTION_CODE = "CICLO2";
const ANGOLA_CICLO2_SECTION_NAME = "2.º Ciclo";
const ANGOLA_TECNICA_SECTION_CODE = "TECNICA";
const ANGOLA_TECNICA_SECTION_NAME = "Técnica";
const ANGOLA_ELECT_OPTION_CODE = "ELECT";
const ANGOLA_ELECT_OPTION_NAME = "Electricidade";
const ANGOLA_ELECT_OPTION_ABBREV = "EL";
function isAngolaNucleoComumOption(option) {
    const code = option.codeOption?.toUpperCase();
    const name = option.nameOption?.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return code === ANGOLA_CICLO_OPTION_CODE || code === ANGOLA_CICLO_OPTION_CODE_LEGACY || name === "nucleo comum" || name === "ciclo";
}
function isAngolaNucleoComumSection(section) {
    const code = section.codeSection?.toUpperCase();
    const name = section.nameSection?.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return code === ANGOLA_CICLO1_SECTION_CODE || name === "nucleo comum" || name === "1.o ciclo" || name === "ensino secundario";
}
function isAngolaSecondarySystem(typebranch, educationSystem) {
    return typebranch === "SECONDAIRE" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeEducationSystem"])(educationSystem) === "ANGOLAIS";
}
function isAngolaSecondaryLevel(level) {
    return normalizeAngolaSecondaryLevel(level) !== null;
}
function isAngolaFirstCycleLevel(level) {
    const normalized = normalizeAngolaSecondaryLevel(level);
    return !!normalized && ANGOLA_FIRST_CYCLE_LEVELS.includes(normalized);
}
function isAngolaSecondCycleLevel(level) {
    const normalized = normalizeAngolaSecondaryLevel(level);
    return !!normalized && ANGOLA_SECOND_CYCLE_LEVELS.includes(normalized);
}
function isAngolaReducedHoursLevel(level) {
    return normalizeAngolaSecondaryLevel(level) === ANGOLA_REDUCED_LEVEL;
}
function getAngolaSecondaryCycle(level) {
    if (isAngolaFirstCycleLevel(level)) return "CICLO1";
    if (isAngolaSecondCycleLevel(level) || isAngolaReducedHoursLevel(level)) {
        return "CICLO2";
    }
    return null;
}
function getAngolaHoraireType(level) {
    return isAngolaReducedHoursLevel(level) ? "REDUIT" : "COMPLET";
}
function angolaSecondaryLevelLabel(level) {
    const normalized = normalizeAngolaSecondaryLevel(level) ?? level;
    const labels = {
        "7ª": "7ª (Sétima Classe)",
        "8ª": "8ª (Oitava Classe)",
        "9ª": "9ª (Nona Classe)",
        "10ª": "10ª (Décima Classe)",
        "11ª": "11ª (Décima Primeira Classe)",
        "12ª": "12ª (Décima Segunda Classe)",
        "13ª": "13ª (Décima Terceira Classe)"
    };
    return labels[normalized] ?? level;
}
function angolaStudyDeclarationClassPhrase(level) {
    const normalized = normalizeAngolaSecondaryLevel(level) ?? extractAngolaSecondaryLevelFromLabel(level);
    const phrases = {
        "7ª": "7ª (Sétima Classe)",
        "8ª": "8ª (Oitava Classe)",
        "9ª": "9ª (Nona Classe)",
        "10ª": "10ª (Décima Classe)",
        "11ª": "11ª (Décima Primeira Classe)",
        "12ª": "12ª (Décima Segunda Classe)",
        "13ª": "13ª (Décima Terceira Classe)"
    };
    if (normalized && phrases[normalized]) return phrases[normalized];
    return level?.trim() || "_______ Classe";
}
function extractAngolaSecondaryLevelFromLabel(value) {
    if (!value) return null;
    const direct = normalizeAngolaSecondaryLevel(value);
    if (direct) return direct;
    const match = value.match(/\b(13|12|11|10|7|8|9)\s*[ªaàèe]/i);
    if (!match) return null;
    return normalizeAngolaSecondaryLevel(`${match[1]}ª`);
}
function shouldUseAngolaStudyDeclaration(educationSystem, classLevel, classLabel, branchType) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeEducationSystem"])(educationSystem) !== "ANGOLAIS") return false;
    const extracted = extractAngolaSecondaryLevelFromLabel(classLevel) ?? extractAngolaSecondaryLevelFromLabel(classLabel);
    if (extracted) return true;
    if (branchType === "PRIMAIRE" || branchType === "MATERNELLE") return false;
    return branchType === "SECONDAIRE";
}
function isAngolaTecnicaSection(section) {
    const code = section.codeSection?.toUpperCase();
    const name = section.nameSection?.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return code === ANGOLA_TECNICA_SECTION_CODE || name === "tecnica";
}
function isAngolaElectOption(option) {
    const code = option.codeOption?.toUpperCase();
    const name = option.nameOption?.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return code === ANGOLA_ELECT_OPTION_CODE || name === "electricidade" || name === "electrotecnia";
}
function angolaHoraireHelp(level) {
    if (isAngolaFirstCycleLevel(level)) {
        return "7ª–8ª : núcleo comum (comme le tronc commun). Pas d'option ni de filière à choisir.";
    }
    if (isAngolaSecondCycleLevel(level)) {
        return "9ª–12ª : 2.º Ciclo, section et option obligatoires (défaut Técnica / Electricidade). Horaire complet.";
    }
    if (isAngolaReducedHoursLevel(level)) {
        return "13ª : 2.º Ciclo (longo), section et option obligatoires. Horaire réduit, cours pas tous les jours.";
    }
    return "";
}
function angolaRequiresArea(level) {
    return isAngolaSecondCycleLevel(level) || isAngolaReducedHoursLevel(level);
}
}),
"[project]/lib/angola-primary-structure.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ANGOLA_PRIMARY_CYCLE_LABEL",
    ()=>ANGOLA_PRIMARY_CYCLE_LABEL,
    "ANGOLA_PRIMARY_FIRST_CYCLE_LEVELS",
    ()=>ANGOLA_PRIMARY_FIRST_CYCLE_LEVELS,
    "ANGOLA_PRIMARY_LEVELS",
    ()=>ANGOLA_PRIMARY_LEVELS,
    "ANGOLA_PRIMARY_OPTION_CODE",
    ()=>ANGOLA_PRIMARY_OPTION_CODE,
    "ANGOLA_PRIMARY_OPTION_NAME",
    ()=>ANGOLA_PRIMARY_OPTION_NAME,
    "ANGOLA_PRIMARY_SECTION_CODE",
    ()=>ANGOLA_PRIMARY_SECTION_CODE,
    "ANGOLA_PRIMARY_SECTION_NAME",
    ()=>ANGOLA_PRIMARY_SECTION_NAME,
    "angolaPrimaryLevelLabel",
    ()=>angolaPrimaryLevelLabel,
    "angolaPrimaryToDrcLevel",
    ()=>angolaPrimaryToDrcLevel,
    "extractAngolaPrimaryLevelFromLabel",
    ()=>extractAngolaPrimaryLevelFromLabel,
    "isAngolaPrimaryFirstCycleLevel",
    ()=>isAngolaPrimaryFirstCycleLevel,
    "isAngolaPrimaryLevel",
    ()=>isAngolaPrimaryLevel,
    "isAngolaPrimaryOption",
    ()=>isAngolaPrimaryOption,
    "isAngolaPrimarySystem",
    ()=>isAngolaPrimarySystem,
    "normalizeAngolaPrimaryLevel",
    ()=>normalizeAngolaPrimaryLevel,
    "shouldUseAngolaPrimaryStudyDeclaration",
    ()=>shouldUseAngolaPrimaryStudyDeclaration
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/education-system.ts [app-rsc] (ecmascript)");
;
const ANGOLA_PRIMARY_SECTION_CODE = "PRIMARIO";
const ANGOLA_PRIMARY_SECTION_NAME = "Ensino primário / 1.º ciclo do ensino básico";
const ANGOLA_PRIMARY_CYCLE_LABEL = "Ensino primário / 1.º ciclo do ensino básico";
const ANGOLA_PRIMARY_OPTION_CODE = "GERAL";
const ANGOLA_PRIMARY_OPTION_NAME = "Geral";
const ANGOLA_PRIMARY_LEVELS = [
    "1ª",
    "2ª",
    "3ª",
    "4ª",
    "5ª",
    "6ª"
];
const ANGOLA_PRIMARY_FIRST_CYCLE_LEVELS = ANGOLA_PRIMARY_LEVELS;
const ANGOLA_PRIMARY_LABELS = {
    "1ª": "1ª (Primeira Classe)",
    "2ª": "2ª (Segunda Classe)",
    "3ª": "3ª (Terceira Classe)",
    "4ª": "4ª (Quarta Classe)",
    "5ª": "5ª (Quinta Classe)",
    "6ª": "6ª (Sexta Classe)"
};
const ANGOLA_PRIMARY_ALIASES = {
    "1ª": "1ª",
    "1a": "1ª",
    "1è": "1ª",
    "1e": "1ª",
    "2ª": "2ª",
    "2a": "2ª",
    "2è": "2ª",
    "2e": "2ª",
    "3ª": "3ª",
    "3a": "3ª",
    "3è": "3ª",
    "3e": "3ª",
    "4ª": "4ª",
    "4a": "4ª",
    "4è": "4ª",
    "4e": "4ª",
    "5ª": "5ª",
    "5a": "5ª",
    "5è": "5ª",
    "5e": "5ª",
    "6ª": "6ª",
    "6a": "6ª",
    "6è": "6ª",
    "6e": "6ª"
};
function isAngolaPrimarySystem(typebranch, educationSystem) {
    return typebranch === "PRIMAIRE" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeEducationSystem"])(educationSystem) === "ANGOLAIS";
}
function normalizeAngolaPrimaryLevel(level) {
    if (!level) return null;
    return ANGOLA_PRIMARY_ALIASES[level.trim()] ?? null;
}
function isAngolaPrimaryLevel(level) {
    return normalizeAngolaPrimaryLevel(level) !== null;
}
function angolaPrimaryLevelLabel(level) {
    const normalized = normalizeAngolaPrimaryLevel(level);
    if (!normalized) return level;
    return ANGOLA_PRIMARY_LABELS[normalized];
}
function extractAngolaPrimaryLevelFromLabel(value) {
    if (!value) return null;
    const direct = normalizeAngolaPrimaryLevel(value);
    if (direct) return direct;
    const match = value.match(/\b([1-6])\s*[ªaàèe]/i);
    if (!match) return null;
    return normalizeAngolaPrimaryLevel(`${match[1]}ª`);
}
function isAngolaPrimaryFirstCycleLevel(level) {
    const normalized = extractAngolaPrimaryLevelFromLabel(level) ?? normalizeAngolaPrimaryLevel(level);
    return !!normalized && ANGOLA_PRIMARY_FIRST_CYCLE_LEVELS.includes(normalized);
}
function shouldUseAngolaPrimaryStudyDeclaration(educationSystem, branchType, classLevel, classLabel) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeEducationSystem"])(educationSystem) !== "ANGOLAIS") return false;
    if (isAngolaPrimaryFirstCycleLevel(classLevel) || isAngolaPrimaryFirstCycleLevel(classLabel)) {
        return true;
    }
    const extracted = extractAngolaPrimaryLevelFromLabel(classLevel) ?? extractAngolaPrimaryLevelFromLabel(classLabel);
    if (extracted) return isAngolaPrimaryFirstCycleLevel(extracted);
    return branchType === "PRIMAIRE";
}
function isAngolaPrimaryOption(option) {
    const code = option.codeOption?.toUpperCase();
    const name = option.nameOption?.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return code === ANGOLA_PRIMARY_OPTION_CODE || name === "geral";
}
function angolaPrimaryToDrcLevel(level) {
    const normalized = normalizeAngolaPrimaryLevel(level);
    if (!normalized) return null;
    const mapped = `${normalized.replace("ª", "")}è`;
    return mapped;
}
}),
"[project]/lib/class-catalog.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Catalogue RDC des classes / sections / options.
 * Source de vérité pour import, formulaires publics et admin.
 */ __turbopack_context__.s([
    "CLASS_CATALOG_OPTIONS",
    ()=>CLASS_CATALOG_OPTIONS,
    "CLASS_CATALOG_SECTIONS",
    ()=>CLASS_CATALOG_SECTIONS,
    "CTEB_OPTION_CODE",
    ()=>CTEB_OPTION_CODE,
    "CTEB_SECTION_CODE",
    ()=>CTEB_SECTION_CODE,
    "findCtebOption",
    ()=>findCtebOption,
    "findCtebSection",
    ()=>findCtebSection,
    "getCatalogAbbrevForOptionName",
    ()=>getCatalogAbbrevForOptionName,
    "getCatalogOptionByCode",
    ()=>getCatalogOptionByCode,
    "getCatalogOptionByName",
    ()=>getCatalogOptionByName,
    "getCtebLockDefaults",
    ()=>getCtebLockDefaults,
    "getCtebSection",
    ()=>getCtebSection,
    "getFiliereSections",
    ()=>getFiliereSections,
    "getHumanitesOptions",
    ()=>getHumanitesOptions,
    "getOptionsForSectionCode",
    ()=>getOptionsForSectionCode,
    "getOrganizedSectionOptionTree",
    ()=>getOrganizedSectionOptionTree,
    "isCtebOption",
    ()=>isCtebOption,
    "isCtebSection",
    ()=>isCtebSection
]);
const CLASS_CATALOG_SECTIONS = [
    {
        codeSection: "CTEB",
        nameSection: "Éducation de Base (CTEB)",
        kind: "CTEB"
    },
    {
        codeSection: "SCIE",
        nameSection: "Scientifique",
        kind: "FILIERE"
    },
    {
        codeSection: "LITT",
        nameSection: "Littéraire",
        kind: "FILIERE"
    },
    {
        codeSection: "COMM-AD",
        nameSection: "Commerciale et administrative",
        kind: "FILIERE"
    },
    {
        codeSection: "TECH",
        nameSection: "Techniques",
        kind: "FILIERE"
    },
    {
        codeSection: "PEDA",
        nameSection: "Pédagogiques",
        kind: "FILIERE"
    }
];
const CLASS_CATALOG_OPTIONS = [
    {
        codeOption: "TRONC-COM",
        nameOption: "Tronc commun",
        sectionCode: "CTEB",
        abbrev: "TC"
    },
    {
        codeOption: "BIO-CHI",
        nameOption: "Biologie-Chimie",
        sectionCode: "SCIE",
        abbrev: "BIO"
    },
    {
        codeOption: "MATH-PHYS",
        nameOption: "Mathématiques - Physique",
        sectionCode: "SCIE",
        abbrev: "MAT"
    },
    {
        codeOption: "LATIN-PHILO",
        nameOption: "Latin - Philosophie",
        sectionCode: "LITT",
        abbrev: "LAT"
    },
    {
        codeOption: "LETT-PHIL",
        nameOption: "Philosophie - Lettres",
        sectionCode: "LITT",
        abbrev: "LET"
    },
    {
        codeOption: "COMM-GEST",
        nameOption: "Commerciale et gestion",
        sectionCode: "COMM-AD",
        abbrev: "COM"
    },
    {
        codeOption: "COMM-SEC-ADM",
        nameOption: "Secrétariat administratif",
        sectionCode: "COMM-AD",
        abbrev: "SEC"
    },
    {
        codeOption: "COMM-COMPTE",
        nameOption: "Comptabilité",
        sectionCode: "COMM-AD",
        abbrev: "CPT"
    },
    {
        codeOption: "TECH-ELEC-GEN",
        nameOption: "Électricité générale",
        sectionCode: "TECH",
        abbrev: "ELE"
    },
    {
        codeOption: "TECH-MECA",
        nameOption: "Mécanique générale",
        sectionCode: "TECH",
        abbrev: "MEC"
    },
    {
        codeOption: "TECH-CONSTR",
        nameOption: "Technique construction",
        sectionCode: "TECH",
        abbrev: "CST"
    },
    {
        codeOption: "TECH-ELEC",
        nameOption: "Électronique",
        sectionCode: "TECH",
        abbrev: "ELN"
    },
    {
        codeOption: "INFO-GEST",
        nameOption: "Informatique de gestion",
        sectionCode: "TECH",
        abbrev: "INF"
    },
    {
        codeOption: "PED-GEN",
        nameOption: "Pédagogie générale",
        sectionCode: "PEDA",
        abbrev: "PDG"
    },
    {
        codeOption: "PED-SCIE",
        nameOption: "Pédagogie des sciences",
        sectionCode: "PEDA",
        abbrev: "PDS"
    },
    {
        codeOption: "PED-LAN",
        nameOption: "Pédagogie des langues",
        sectionCode: "PEDA",
        abbrev: "PDL"
    }
];
const CTEB_OPTION_CODE = "TRONC-COM";
const CTEB_SECTION_CODE = "CTEB";
function foldLatin(value) {
    return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}
function isCtebSection(section) {
    const code = (section.codeSection ?? "").trim().toUpperCase();
    if (code === CTEB_SECTION_CODE || code === "EB" || code === "EDB") {
        return true;
    }
    const name = foldLatin(section.nameSection ?? "");
    return name.includes("cteb") || name.includes("education de base") || name.includes("educacao de base");
}
function isCtebOption(option) {
    const code = (option.codeOption ?? "").trim().toUpperCase();
    if (code === CTEB_OPTION_CODE || code === "TC" || code === "TRONC" || code === "TRONC_COM" || code === "TRONCCOM") {
        return true;
    }
    const name = foldLatin(option.nameOption ?? "");
    return name.includes("tronc commun") || name.includes("tronco comum");
}
function findCtebSection(sections, cycle) {
    return sections.find((section)=>(!cycle || !section.cycle || section.cycle === cycle) && isCtebSection(section));
}
function findCtebOption(options, cycle) {
    return options.find((option)=>(!cycle || !option.cycle || option.cycle === cycle) && isCtebOption(option));
}
function getCtebLockDefaults() {
    const section = getCtebSection();
    const option = getCatalogOptionByCode(CTEB_OPTION_CODE);
    return {
        sectionName: section.nameSection,
        optionName: option?.nameOption ?? "Tronc commun"
    };
}
function getCatalogOptionByCode(code) {
    return CLASS_CATALOG_OPTIONS.find((o)=>o.codeOption === code);
}
function getCatalogOptionByName(name) {
    const n = name.trim().toLowerCase();
    return CLASS_CATALOG_OPTIONS.find((o)=>o.nameOption.toLowerCase() === n);
}
function getCatalogAbbrevForOptionName(name) {
    if (!name?.trim()) return "";
    return getCatalogOptionByName(name)?.abbrev ?? "";
}
function getFiliereSections() {
    return CLASS_CATALOG_SECTIONS.filter((s)=>s.kind === "FILIERE");
}
function getCtebSection() {
    return CLASS_CATALOG_SECTIONS.find((s)=>s.kind === "CTEB");
}
function getOptionsForSectionCode(sectionCode) {
    return CLASS_CATALOG_OPTIONS.filter((o)=>o.sectionCode === sectionCode);
}
function getHumanitesOptions() {
    return CLASS_CATALOG_OPTIONS.filter((o)=>o.codeOption !== CTEB_OPTION_CODE);
}
function getOrganizedSectionOptionTree(params) {
    const includeCteb = params?.includeCteb ?? true;
    const includeFilieres = params?.includeFilieres ?? true;
    return CLASS_CATALOG_SECTIONS.filter((s)=>{
        if (s.kind === "CTEB") return includeCteb;
        return includeFilieres;
    }).map((section)=>({
            ...section,
            options: getOptionsForSectionCode(section.codeSection)
        }));
}
}),
"[project]/lib/class-structure.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MATERNELLE_CLASS_LEVELS",
    ()=>MATERNELLE_CLASS_LEVELS,
    "PRIMARY_CLASS_LEVELS",
    ()=>PRIMARY_CLASS_LEVELS,
    "SECONDARY_CLASS_LEVELS",
    ()=>SECONDARY_CLASS_LEVELS,
    "SECONDARY_CLASS_LEVELS_WITHOUT_OPTION",
    ()=>SECONDARY_CLASS_LEVELS_WITHOUT_OPTION,
    "SECONDARY_CLASS_LEVELS_WITH_OPTION",
    ()=>SECONDARY_CLASS_LEVELS_WITH_OPTION,
    "SECONDARY_CTEB_LEVELS",
    ()=>SECONDARY_CTEB_LEVELS,
    "SECONDARY_HUMANITES_LEVELS",
    ()=>SECONDARY_HUMANITES_LEVELS,
    "TRAINING_CLASS_LEVELS",
    ()=>TRAINING_CLASS_LEVELS,
    "UNIVERSITY_CLASS_LEVELS",
    ()=>UNIVERSITY_CLASS_LEVELS,
    "WORKSHOP_CLASS_LEVELS",
    ()=>WORKSHOP_CLASS_LEVELS,
    "allowsOptionForBranch",
    ()=>allowsOptionForBranch,
    "assertSecondaryBranchFeatures",
    ()=>assertSecondaryBranchFeatures,
    "buildClassCode",
    ()=>buildClassCode,
    "buildClassName",
    ()=>buildClassName,
    "compareClassesByLevel",
    ()=>compareClassesByLevel,
    "getBranchTypeLabel",
    ()=>getBranchTypeLabel,
    "getClassLevelLabel",
    ()=>getClassLevelLabel,
    "getClassLevelsForBranch",
    ()=>getClassLevelsForBranch,
    "getSecondaryPonderationLevels",
    ()=>getSecondaryPonderationLevels,
    "isCtebLevel",
    ()=>isCtebLevel,
    "isHumanitesLevel",
    ()=>isHumanitesLevel,
    "isPrimaryBranch",
    ()=>isPrimaryBranch,
    "isValidClassLevel",
    ()=>isValidClassLevel,
    "normalizeParallel",
    ()=>normalizeParallel,
    "requiresOptionForClass",
    ()=>requiresOptionForClass,
    "requiresSectionForClass",
    ()=>requiresSectionForClass,
    "sortClassesByLevel",
    ()=>sortClassesByLevel,
    "validateClassInput",
    ()=>validateClassInput
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/academic-structure.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/angola-secondary-structure.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/angola-primary-structure.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-capabilities.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/class-catalog.ts [app-rsc] (ecmascript)");
;
;
;
;
;
const PRIMARY_CLASS_LEVELS = [
    "1è",
    "2è",
    "3è",
    "4è",
    "5è",
    "6è"
];
const MATERNELLE_CLASS_LEVELS = [
    "Crèche",
    "1è",
    "2è",
    "3è"
];
const SECONDARY_CTEB_LEVELS = [
    "7è",
    "8è"
];
const SECONDARY_HUMANITES_LEVELS = [
    "1è",
    "2è",
    "3è",
    "4è"
];
const UNIVERSITY_CLASS_LEVELS = [
    "L1",
    "L2",
    "L3",
    "M1",
    "M2",
    "Doctorat"
];
const TRAINING_CLASS_LEVELS = [
    "Session"
];
const WORKSHOP_CLASS_LEVELS = [
    "Groupe"
];
const SECONDARY_CLASS_LEVELS_WITHOUT_OPTION = [];
const SECONDARY_CLASS_LEVELS_WITH_OPTION = [
    ...SECONDARY_CTEB_LEVELS,
    ...SECONDARY_HUMANITES_LEVELS
];
const SECONDARY_CLASS_LEVELS = [
    ...SECONDARY_CTEB_LEVELS,
    ...SECONDARY_HUMANITES_LEVELS
];
function isCtebLevel(level) {
    return SECONDARY_CTEB_LEVELS.includes(level);
}
function isHumanitesLevel(level) {
    return SECONDARY_HUMANITES_LEVELS.includes(level);
}
function getClassLevelsForBranch(typebranch, educationSystem) {
    if (typebranch === "MATERNELLE") {
        return MATERNELLE_CLASS_LEVELS;
    }
    const branchType = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch);
    switch(branchType){
        case "PRIMAIRE":
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAngolaPrimarySystem"])(branchType, educationSystem)) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_PRIMARY_LEVELS"];
            }
            return PRIMARY_CLASS_LEVELS;
        case "SECONDAIRE":
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAngolaSecondarySystem"])(branchType, educationSystem)) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_SECONDARY_LEVELS"];
            }
            return SECONDARY_CLASS_LEVELS;
        case "UNIVERSITE":
            return UNIVERSITY_CLASS_LEVELS;
        case "CENTRE_FORMATION":
            return TRAINING_CLASS_LEVELS;
        case "ATELIER":
            return WORKSHOP_CLASS_LEVELS;
        default:
            return SECONDARY_CLASS_LEVELS;
    }
}
function getSecondaryPonderationLevels(params) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAngolaSecondarySystem"])("SECONDAIRE", params.educationSystem)) {
        if (params.option && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAngolaNucleoComumOption"])(params.option)) {
            return [
                ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_FIRST_CYCLE_LEVELS"]
            ];
        }
        return [
            ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_SECOND_CYCLE_LEVELS"],
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_REDUCED_LEVEL"]
        ];
    }
    if (params.option && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isCtebOption"])(params.option)) {
        return [
            ...SECONDARY_CTEB_LEVELS
        ];
    }
    return [
        ...SECONDARY_HUMANITES_LEVELS
    ];
}
function getClassLevelLabel(typebranch, level, educationSystem) {
    if (typebranch === "MATERNELLE") {
        return level === "Crèche" ? "Crèche" : `${level}-MATE`;
    }
    const branchType = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch);
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAngolaSecondarySystem"])(branchType, educationSystem)) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["angolaSecondaryLevelLabel"])(level);
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAngolaPrimarySystem"])(branchType, educationSystem)) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["angolaPrimaryLevelLabel"])(level);
    }
    if (branchType === "PRIMAIRE") {
        return `${level}-PR`;
    }
    if (branchType === "UNIVERSITE") {
        if (level === "Doctorat") return "Doctorat";
        return level;
    }
    if (branchType === "CENTRE_FORMATION") {
        return "Session de formation";
    }
    if (branchType === "ATELIER") {
        return "Groupe atelier";
    }
    if (isCtebLevel(level)) {
        return `${level} année (Éducation de Base)`;
    }
    const legacy = {
        "1è": "3ᵉ secondaire",
        "2è": "4ᵉ secondaire",
        "3è": "5ᵉ secondaire",
        "4è": "6ᵉ secondaire"
    };
    return `${level} Humanités (anc. ${legacy[level] ?? "—"})`;
}
function requiresOptionForClass(typebranch, level, educationSystem) {
    if (typebranch === "MATERNELLE") return false;
    const branchType = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch);
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAngolaSecondarySystem"])(branchType, educationSystem)) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["angolaRequiresArea"])(level);
    }
    if (branchType === "SECONDAIRE") {
        return SECONDARY_CLASS_LEVELS_WITH_OPTION.includes(level);
    }
    if (branchType === "UNIVERSITE" || branchType === "CENTRE_FORMATION") {
        return true;
    }
    return false;
}
function requiresSectionForClass(typebranch, level, educationSystem) {
    if (typebranch === "MATERNELLE") {
        return false;
    }
    const branchType = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch);
    if (branchType === "CENTRE_FORMATION" || branchType === "UNIVERSITE") {
        return Boolean(level?.trim());
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAngolaSecondarySystem"])(branchType, educationSystem)) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["angolaRequiresArea"])(level);
    }
    return branchType === "SECONDAIRE" && isHumanitesLevel(level);
}
function allowsOptionForBranch(typebranch) {
    if (!typebranch || typebranch === "MATERNELLE") return false;
    const branchType = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch);
    return branchType === "SECONDAIRE" || branchType === "UNIVERSITE" || branchType === "CENTRE_FORMATION";
}
function isValidClassLevel(typebranch, level, educationSystem) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAngolaSecondarySystem"])(typebranch, educationSystem)) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeAngolaSecondaryLevel"])(level) !== null;
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAngolaPrimarySystem"])(typebranch, educationSystem)) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeAngolaPrimaryLevel"])(level) !== null;
    }
    return getClassLevelsForBranch(typebranch, educationSystem).includes(level);
}
function normalizeParallel(value) {
    const parallel = value?.trim().toUpperCase();
    return parallel || undefined;
}
function buildClassName(input) {
    const branchType = input.typebranch === "MATERNELLE" ? "MATERNELLE" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeBranchType"])(input.typebranch);
    const parallel = normalizeParallel(input.parallel);
    const level = input.level.trim();
    if (branchType === "MATERNELLE") {
        const base = level === "Crèche" ? "Crèche" : `${level}-MATE`;
        return parallel ? `${base} ${parallel}` : base;
    }
    if (branchType === "PRIMAIRE") {
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAngolaPrimarySystem"])(branchType, input.educationSystem)) {
            const angolaLevel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeAngolaPrimaryLevel"])(level) ?? level;
            return parallel ? `${angolaLevel} ${parallel}` : angolaLevel;
        }
        const base = `${level}-PR`;
        return parallel ? `${base} ${parallel}` : base;
    }
    if (branchType === "ATELIER") {
        const base = "Groupe atelier";
        return parallel ? `${base} ${parallel}` : base;
    }
    if (branchType === "CENTRE_FORMATION") {
        const parts = [
            "Session"
        ];
        if (input.optionName?.trim()) parts.push(input.optionName.trim());
        if (parallel) parts.push(parallel);
        return parts.join(" ");
    }
    const parts = [
        level
    ];
    if (parallel) parts.push(parallel);
    if (requiresOptionForClass(branchType, level, input.educationSystem) && input.optionName?.trim()) {
        parts.push(input.optionName.trim());
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAngolaSecondarySystem"])(branchType, input.educationSystem) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAngolaReducedHoursLevel"])(level)) {
        parts.push("HR");
    }
    return parts.join(" ");
}
function buildClassCode(input) {
    const branchType = input.typebranch === "MATERNELLE" ? "MATERNELLE" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeBranchType"])(input.typebranch);
    const parallel = normalizeParallel(input.parallel);
    const level = input.level.trim();
    if (branchType === "MATERNELLE") {
        const parts = [
            level === "Crèche" ? "CRECHE" : `${level}-MATE`
        ];
        if (parallel) parts.push(parallel);
        return parts.join("-");
    }
    if (branchType === "PRIMAIRE") {
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAngolaPrimarySystem"])(branchType, input.educationSystem)) {
            const angolaLevel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeAngolaPrimaryLevel"])(level) ?? level;
            const parts = [
                angolaLevel
            ];
            if (parallel) parts.push(parallel);
            return parts.join("-");
        }
        const parts = [
            `${level}-PR`
        ];
        if (parallel) parts.push(parallel);
        return parts.join("-");
    }
    if (branchType === "ATELIER") {
        const parts = [
            "ATEL",
            parallel
        ].filter(Boolean);
        return parts.join("-") || "ATEL";
    }
    if (branchType === "CENTRE_FORMATION") {
        const abbrev = input.optionAbbrev?.trim().toUpperCase() || (input.optionName ? input.optionName.replace(/[^a-zA-Z0-9]/g, "").toUpperCase().slice(0, 4) : "SESSION");
        const parts = [
            "CF",
            abbrev,
            parallel
        ].filter(Boolean);
        return parts.join("-") || "CF-SESSION";
    }
    const abbrev = input.optionAbbrev?.trim().toUpperCase() || (input.optionName ? input.optionName.replace(/[^a-zA-Z0-9]/g, "").toUpperCase().slice(0, 3) : "");
    const parts = [
        level,
        parallel,
        abbrev
    ].filter(Boolean);
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAngolaSecondarySystem"])(branchType, input.educationSystem) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAngolaReducedHoursLevel"])(level)) {
        parts.push("HR");
    }
    return parts.join("-") || "CLS";
}
function validateClassInput(params) {
    const branchType = params.typebranch === "MATERNELLE" ? "MATERNELLE" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeBranchType"])(params.typebranch);
    if (params.isLegacy) {
        const nameClasse = params.nameClasse?.trim();
        if (!nameClasse || nameClasse.length < 5) {
            throw new Error("Le nom de la classe doit avoir au moins 5 caracteres");
        }
        return {
            nameClasse,
            optionId: branchType === "ATELIER" ? undefined : params.optionId ?? undefined
        };
    }
    const rawLevel = params.level?.trim();
    if (!rawLevel) {
        throw new Error("Veuillez selectionner un niveau");
    }
    const level = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAngolaSecondarySystem"])(branchType, params.educationSystem) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeAngolaSecondaryLevel"])(rawLevel) ?? rawLevel : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAngolaPrimarySystem"])(branchType, params.educationSystem) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeAngolaPrimaryLevel"])(rawLevel) ?? rawLevel : rawLevel;
    if (!isValidClassLevel(params.typebranch, level, params.educationSystem)) {
        throw new Error("Niveau de classe invalide pour cette branche");
    }
    if (requiresOptionForClass(params.typebranch, level, params.educationSystem) && !params.optionId) {
        throw new Error("Une option est requise pour ce niveau");
    }
    const parallel = normalizeParallel(params.parallel);
    if (parallel && !/^[A-Z0-9]{1,3}$/.test(parallel)) {
        throw new Error("Le parallele doit contenir 1 a 3 caracteres alphanumeriques");
    }
    return {
        level,
        parallel,
        optionId: branchType === "ATELIER" ? undefined : params.optionId ?? undefined
    };
}
function isPrimaryBranch(typebranch) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPrimaryBranch"])(typebranch);
}
function assertSecondaryBranchFeatures(typebranch) {
    if (isPrimaryBranch(typebranch)) {
        throw new Error("Cette fonctionnalite n'est pas disponible pour une branche primaire");
    }
}
function getBranchTypeLabel(typebranch) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBranchTypeLabel"])(typebranch);
}
const CLASS_CYCLE_ORDER = [
    "MATERNELLE",
    "PRIMAIRE",
    "SECONDAIRE",
    "UNIVERSITE",
    "CENTRE_FORMATION",
    "ATELIER"
];
const CLASS_LEVEL_ORDER = [
    "Crèche",
    ...MATERNELLE_CLASS_LEVELS,
    ...PRIMARY_CLASS_LEVELS,
    ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_PRIMARY_LEVELS"],
    ...SECONDARY_CTEB_LEVELS,
    ...SECONDARY_HUMANITES_LEVELS,
    ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_SECONDARY_LEVELS"],
    ...UNIVERSITY_CLASS_LEVELS,
    ...TRAINING_CLASS_LEVELS,
    ...WORKSHOP_CLASS_LEVELS
];
function cycleRank(cycle) {
    const index = CLASS_CYCLE_ORDER.indexOf((cycle ?? "").toUpperCase());
    return index >= 0 ? index : CLASS_CYCLE_ORDER.length;
}
function levelListForCycle(cycle) {
    const key = (cycle ?? "").toUpperCase();
    if (key === "MATERNELLE") return MATERNELLE_CLASS_LEVELS;
    if (key === "PRIMAIRE") {
        return [
            ...PRIMARY_CLASS_LEVELS,
            ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_PRIMARY_LEVELS"]
        ];
    }
    if (key === "SECONDAIRE") {
        return [
            ...SECONDARY_CLASS_LEVELS,
            ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_SECONDARY_LEVELS"]
        ];
    }
    if (key === "UNIVERSITE") return UNIVERSITY_CLASS_LEVELS;
    if (key === "CENTRE_FORMATION") return TRAINING_CLASS_LEVELS;
    if (key === "ATELIER") return WORKSHOP_CLASS_LEVELS;
    return CLASS_LEVEL_ORDER;
}
function levelTokenRank(value, cycle) {
    const raw = value?.trim() ?? "";
    if (!raw) return Number.POSITIVE_INFINITY;
    const ordered = levelListForCycle(cycle);
    const exact = ordered.indexOf(raw);
    if (exact >= 0) return exact;
    let prefixRank = Number.POSITIVE_INFINITY;
    for(let i = 0; i < ordered.length; i++){
        const token = ordered[i];
        if (raw === token || raw.startsWith(`${token}-`) || raw.startsWith(`${token} `)) {
            prefixRank = Math.min(prefixRank, i);
        }
    }
    if (prefixRank !== Number.POSITIVE_INFINITY) return prefixRank;
    const digits = raw.match(/(\d+)/);
    if (digits) return 1_000 + Number(digits[1]);
    return 9_000;
}
function compareClassesByLevel(a, b) {
    const cycle = cycleRank(a.cycle) - cycleRank(b.cycle);
    if (cycle !== 0) return cycle;
    const level = levelTokenRank(a.level || a.nameClasse, a.cycle) - levelTokenRank(b.level || b.nameClasse, b.cycle);
    if (level !== 0) return level;
    const parallel = (a.parallel ?? "").localeCompare(b.parallel ?? "", "fr");
    if (parallel !== 0) return parallel;
    return (a.nameClasse || a.codeClasse || "").localeCompare(b.nameClasse || b.codeClasse || "", "fr", {
        numeric: true
    });
}
function sortClassesByLevel(items) {
    return [
        ...items
    ].sort(compareClassesByLevel);
}
}),
"[project]/lib/primary-academic-structure.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ensurePrimaryAcademicStructure",
    ()=>ensurePrimaryAcademicStructure,
    "getPrimaryOptionForLevel",
    ()=>getPrimaryOptionForLevel,
    "isPrimaryClassLevel",
    ()=>isPrimaryClassLevel,
    "primaryLevelOptionCode",
    ()=>primaryLevelOptionCode,
    "primaryLevelOptionName",
    ()=>primaryLevelOptionName,
    "resolvePrimaryClassLevel",
    ()=>resolvePrimaryClassLevel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/class-structure.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/angola-primary-structure.ts [app-rsc] (ecmascript)");
;
;
function primaryLevelOptionCode(level) {
    const digit = level.replace(/[ªaèe]/gi, "").trim();
    return `PRI-${digit}`;
}
function primaryLevelOptionName(level) {
    return level;
}
function isPrimaryClassLevel(value) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PRIMARY_CLASS_LEVELS"].includes(value ?? "");
}
function resolvePrimaryClassLevel(params) {
    if (isPrimaryClassLevel(params.level)) return params.level;
    const mapped = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["angolaPrimaryToDrcLevel"])(params.level);
    if (mapped) return mapped;
    const fromName = params.nameClasse?.match(/^(1è|2è|3è|4è|5è|6è|1ª|2ª|3ª|4ª|5ª|6ª)/)?.[1];
    if (isPrimaryClassLevel(fromName)) return fromName;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["angolaPrimaryToDrcLevel"])(fromName);
}
async function ensurePrimaryAcademicStructure(db, branchId) {
    let section = await db.section.findFirst({
        where: {
            branchId,
            nameSection: {
                equals: "PRIMAIRE",
                mode: "insensitive"
            }
        },
        select: {
            id: true,
            nameSection: true,
            cycle: true
        }
    });
    if (!section) {
        section = await db.section.create({
            data: {
                branchId,
                codeSection: "PRIMAIRE",
                nameSection: "PRIMAIRE",
                statusSection: true,
                cycle: "PRIMAIRE"
            },
            select: {
                id: true,
                nameSection: true,
                cycle: true
            }
        });
    } else if (section.cycle !== "PRIMAIRE") {
        section = await db.section.update({
            where: {
                id: section.id
            },
            data: {
                cycle: "PRIMAIRE"
            },
            select: {
                id: true,
                nameSection: true,
                cycle: true
            }
        });
    }
    const optionsByLevel = {};
    const options = [];
    // Options des 6 niveaux en une requête (au lieu d'un findFirst par niveau).
    const levelCodes = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PRIMARY_CLASS_LEVELS"].map((level)=>primaryLevelOptionCode(level));
    const levelNames = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PRIMARY_CLASS_LEVELS"].map((level)=>primaryLevelOptionName(level));
    const existingLevelOptions = await db.option.findMany({
        where: {
            branchId,
            OR: [
                {
                    codeOption: {
                        in: levelCodes
                    }
                },
                {
                    nameOption: {
                        in: levelNames,
                        mode: "insensitive"
                    }
                }
            ]
        },
        select: {
            id: true,
            nameOption: true,
            codeOption: true,
            statusOption: true
        }
    });
    for (const level of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PRIMARY_CLASS_LEVELS"]){
        const codeOption = primaryLevelOptionCode(level);
        const nameOption = primaryLevelOptionName(level);
        const nameKey = nameOption.toLowerCase();
        let option = existingLevelOptions.find((row)=>row.codeOption === codeOption || row.nameOption.toLowerCase() === nameKey) ?? null;
        if (!option) {
            option = await db.option.create({
                data: {
                    branchId,
                    sectionId: section.id,
                    codeOption,
                    nameOption,
                    statusOption: true,
                    cycle: "PRIMAIRE"
                },
                select: {
                    id: true,
                    nameOption: true,
                    codeOption: true,
                    statusOption: true
                }
            });
        } else if (option.codeOption !== codeOption || option.nameOption !== nameOption || option.statusOption === false) {
            option = await db.option.update({
                where: {
                    id: option.id
                },
                data: {
                    sectionId: section.id,
                    codeOption,
                    nameOption,
                    statusOption: true,
                    cycle: "PRIMAIRE"
                },
                select: {
                    id: true,
                    nameOption: true,
                    codeOption: true,
                    statusOption: true
                }
            });
        }
        const mapped = {
            id: option.id,
            nameOption: option.nameOption,
            codeOption: option.codeOption,
            level
        };
        optionsByLevel[level] = mapped;
        options.push(mapped);
    }
    // Désactive l'ancienne option unique "PRIMAIRE" (plus utilisée pour les classes).
    const legacy = await db.option.findFirst({
        where: {
            branchId,
            OR: [
                {
                    codeOption: "PRIMAIRE"
                },
                {
                    nameOption: {
                        equals: "PRIMAIRE",
                        mode: "insensitive"
                    }
                }
            ],
            NOT: {
                id: {
                    in: options.map((o)=>o.id)
                }
            }
        },
        select: {
            id: true,
            nameOption: true,
            statusOption: true
        }
    });
    // Déjà désactivée : rien à écrire (évite une écriture à chaque ouverture).
    if (legacy && legacy.statusOption !== false) {
        await db.option.update({
            where: {
                id: legacy.id
            },
            data: {
                statusOption: false
            }
        });
    }
    // Réassigne chaque classe au niveau correspondant.
    const classes = await db.classe.findMany({
        where: {
            branchId,
            OR: [
                {
                    cycle: "PRIMAIRE"
                },
                {
                    cycle: null,
                    nameClasse: {
                        contains: "-PR"
                    }
                }
            ]
        },
        select: {
            id: true,
            level: true,
            nameClasse: true,
            optionId: true,
            cycle: true
        }
    });
    for (const classe of classes){
        if (classe.cycle === "SECONDAIRE" || classe.cycle === "MATERNELLE") continue;
        const level = resolvePrimaryClassLevel({
            level: classe.level,
            nameClasse: classe.nameClasse
        });
        if (!level) continue;
        const optionId = optionsByLevel[level].id;
        if (classe.optionId === optionId) continue;
        await db.classe.update({
            where: {
                id: classe.id
            },
            data: {
                optionId,
                ...classe.level !== level ? {
                    level
                } : {}
            }
        });
    }
    // Recopie les pondérations de l'ancienne option unique vers chaque niveau (si vide).
    if (legacy) {
        const legacyWeights = await db.coursOptionPonderation.findMany({
            where: {
                branchId,
                optionId: legacy.id
            },
            select: {
                coursId: true,
                ponderation: true
            }
        });
        if (legacyWeights.length > 0) {
            // Pondérations déjà présentes : une lecture au lieu d'une par (cours × niveau).
            const existingWeights = await db.coursOptionPonderation.findMany({
                where: {
                    branchId,
                    optionId: {
                        in: options.map((o)=>o.id)
                    },
                    coursId: {
                        in: legacyWeights.map((w)=>w.coursId)
                    }
                },
                select: {
                    coursId: true,
                    optionId: true
                }
            });
            const existingKeys = new Set(existingWeights.map((w)=>`${w.optionId}:${w.coursId}`));
            const missing = options.flatMap((levelOption)=>legacyWeights.filter((w)=>!existingKeys.has(`${levelOption.id}:${w.coursId}`)).map((w)=>({
                        branchId,
                        coursId: w.coursId,
                        optionId: levelOption.id,
                        ponderation: w.ponderation
                    })));
            if (missing.length > 0) {
                await db.coursOptionPonderation.createMany({
                    data: missing
                });
            }
        }
    }
    return {
        section,
        optionsByLevel,
        options,
        legacyOption: legacy
    };
}
function getPrimaryOptionForLevel(structure, level) {
    if (isPrimaryClassLevel(level)) {
        return structure.optionsByLevel[level] ?? null;
    }
    const mapped = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["angolaPrimaryToDrcLevel"])(level);
    if (!mapped) return null;
    return structure.optionsByLevel[mapped] ?? null;
}
}),
"[project]/lib/maternelle-academic-structure.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ensureMaternelleAcademicStructure",
    ()=>ensureMaternelleAcademicStructure,
    "getMaternelleOptionForLevel",
    ()=>getMaternelleOptionForLevel,
    "isMaternelleClassLevel",
    ()=>isMaternelleClassLevel,
    "maternelleLevelOptionCode",
    ()=>maternelleLevelOptionCode,
    "maternelleLevelOptionName",
    ()=>maternelleLevelOptionName,
    "maternelleOptionDisplayName",
    ()=>maternelleOptionDisplayName,
    "resolveMaternelleClassLevel",
    ()=>resolveMaternelleClassLevel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/class-structure.ts [app-rsc] (ecmascript)");
;
function maternelleLevelOptionCode(level) {
    const folded = level.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
    if (folded === "creche") return "MAT-CRECHE";
    const digit = level.replace(/[ªaèe]/gi, "").trim();
    return `MAT-${digit}`;
}
function maternelleLevelOptionName(level) {
    return level === "Crèche" ? "Crèche" : `${level}-MATE`;
}
function isMaternelleClassLevel(value) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MATERNELLE_CLASS_LEVELS"].includes(value ?? "");
}
function resolveMaternelleClassLevel(params) {
    const blob = `${params.level ?? ""} ${params.nameClasse ?? ""}`;
    if (/-PR\b/i.test(blob) || /\bPRI-/i.test(blob)) return null;
    if (isMaternelleClassLevel(params.level) && !/-PR\b/i.test(params.nameClasse ?? "")) {
        return params.level;
    }
    if (/cr[eè]che/i.test(blob)) return "Crèche";
    if (/\b1è(?:-MATE)?\b/i.test(blob)) return "1è";
    if (/\b2è(?:-MATE)?\b/i.test(blob)) return "2è";
    if (/\b3è(?:-MATE)?\b/i.test(blob)) return "3è";
    return null;
}
function maternelleOptionDisplayName(level) {
    return level === "Crèche" ? "Crèche" : `${level} année`;
}
async function ensureMaternelleAcademicStructure(db, branchId) {
    let section = await db.section.findFirst({
        where: {
            branchId,
            OR: [
                {
                    codeSection: "MATERNELLE"
                },
                {
                    nameSection: {
                        equals: "MATERNELLE",
                        mode: "insensitive"
                    }
                }
            ]
        },
        select: {
            id: true,
            nameSection: true,
            cycle: true
        }
    });
    if (!section) {
        section = await db.section.create({
            data: {
                branchId,
                codeSection: "MATERNELLE",
                nameSection: "MATERNELLE",
                statusSection: true,
                cycle: "MATERNELLE"
            },
            select: {
                id: true,
                nameSection: true,
                cycle: true
            }
        });
    } else if (section.cycle !== "MATERNELLE") {
        section = await db.section.update({
            where: {
                id: section.id
            },
            data: {
                cycle: "MATERNELLE",
                statusSection: true
            },
            select: {
                id: true,
                nameSection: true,
                cycle: true
            }
        });
    }
    const optionsByLevel = {};
    const options = [];
    // Options de tous les niveaux en une requête (au lieu d'un findFirst par niveau).
    const existingLevelOptions = await db.option.findMany({
        where: {
            branchId,
            codeOption: {
                in: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MATERNELLE_CLASS_LEVELS"].map((level)=>maternelleLevelOptionCode(level))
            }
        },
        select: {
            id: true,
            nameOption: true,
            codeOption: true,
            statusOption: true
        }
    });
    for (const level of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MATERNELLE_CLASS_LEVELS"]){
        const codeOption = maternelleLevelOptionCode(level);
        const nameOption = maternelleLevelOptionName(level);
        let option = existingLevelOptions.find((row)=>row.codeOption === codeOption) ?? null;
        if (!option) {
            option = await db.option.create({
                data: {
                    branchId,
                    sectionId: section.id,
                    codeOption,
                    nameOption,
                    statusOption: true,
                    cycle: "MATERNELLE"
                },
                select: {
                    id: true,
                    nameOption: true,
                    codeOption: true,
                    statusOption: true
                }
            });
        } else if (option.nameOption !== nameOption || option.statusOption === false) {
            option = await db.option.update({
                where: {
                    id: option.id
                },
                data: {
                    sectionId: section.id,
                    nameOption,
                    statusOption: true,
                    cycle: "MATERNELLE"
                },
                select: {
                    id: true,
                    nameOption: true,
                    codeOption: true,
                    statusOption: true
                }
            });
        }
        const mapped = {
            id: option.id,
            nameOption: option.nameOption,
            codeOption: option.codeOption,
            level
        };
        optionsByLevel[level] = mapped;
        options.push(mapped);
    }
    const classes = await db.classe.findMany({
        where: {
            branchId,
            OR: [
                {
                    cycle: "MATERNELLE"
                },
                {
                    nameClasse: {
                        contains: "Crèche"
                    }
                },
                {
                    nameClasse: {
                        contains: "-MATE"
                    }
                },
                {
                    nameClasse: {
                        contains: "-MAT"
                    }
                }
            ]
        },
        select: {
            id: true,
            level: true,
            nameClasse: true,
            optionId: true,
            cycle: true
        }
    });
    for (const classe of classes){
        if (classe.cycle && classe.cycle !== "MATERNELLE") continue;
        const level = resolveMaternelleClassLevel({
            level: classe.level,
            nameClasse: classe.nameClasse
        });
        if (!level) continue;
        const optionId = optionsByLevel[level].id;
        if (classe.optionId === optionId && classe.level === level) continue;
        await db.classe.update({
            where: {
                id: classe.id
            },
            data: {
                optionId,
                cycle: "MATERNELLE",
                ...classe.level !== level ? {
                    level
                } : {}
            }
        });
    }
    return {
        section,
        optionsByLevel,
        options
    };
}
function getMaternelleOptionForLevel(structure, level) {
    const resolved = resolveMaternelleClassLevel({
        level
    });
    if (!resolved) return null;
    return structure.optionsByLevel[resolved] ?? null;
}
}),
"[project]/lib/secondary-cteb-structure.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ensureSecondaryCtebStructure",
    ()=>ensureSecondaryCtebStructure
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/class-catalog.ts [app-rsc] (ecmascript)");
;
async function ensureSecondaryCtebStructure(db, branchId) {
    const sectionMeta = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CLASS_CATALOG_SECTIONS"].find((s)=>s.codeSection === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CTEB_SECTION_CODE"]);
    const optionMeta = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCatalogOptionByCode"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CTEB_OPTION_CODE"]);
    let section = await db.section.findFirst({
        where: {
            branchId,
            OR: [
                {
                    codeSection: sectionMeta.codeSection
                },
                {
                    nameSection: sectionMeta.nameSection
                }
            ]
        },
        select: {
            id: true,
            codeSection: true,
            nameSection: true
        }
    });
    let sectionCreated = false;
    if (!section) {
        section = await db.section.create({
            data: {
                branchId,
                codeSection: sectionMeta.codeSection,
                nameSection: sectionMeta.nameSection,
                statusSection: true,
                cycle: "SECONDAIRE"
            },
            select: {
                id: true,
                codeSection: true,
                nameSection: true
            }
        });
        sectionCreated = true;
    } else {
        await db.section.update({
            where: {
                id: section.id
            },
            data: {
                statusSection: true,
                cycle: "SECONDAIRE"
            }
        });
    }
    let option = await db.option.findFirst({
        where: {
            branchId,
            OR: [
                {
                    codeOption: optionMeta.codeOption
                },
                {
                    nameOption: optionMeta.nameOption
                }
            ]
        },
        select: {
            id: true,
            codeOption: true,
            nameOption: true
        }
    });
    let optionCreated = false;
    if (!option) {
        option = await db.option.create({
            data: {
                branchId,
                sectionId: section.id,
                codeOption: optionMeta.codeOption,
                nameOption: optionMeta.nameOption,
                statusOption: true,
                cycle: "SECONDAIRE"
            },
            select: {
                id: true,
                codeOption: true,
                nameOption: true
            }
        });
        optionCreated = true;
    } else {
        await db.option.update({
            where: {
                id: option.id
            },
            data: {
                sectionId: section.id,
                statusOption: true,
                cycle: "SECONDAIRE"
            }
        });
    }
    return {
        section,
        option,
        sectionCreated,
        optionCreated
    };
}
}),
"[project]/lib/angola-secondary-bootstrap.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ensureAngolaSecondaryStructure",
    ()=>ensureAngolaSecondaryStructure
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/angola-secondary-structure.ts [app-rsc] (ecmascript)");
;
async function ensureSection(db, branchId, codeSection, nameSection, extraNames = []) {
    let section = await db.section.findFirst({
        where: {
            branchId,
            OR: [
                {
                    codeSection
                },
                {
                    nameSection
                },
                ...extraNames.map((name)=>({
                        nameSection: name
                    }))
            ]
        },
        select: {
            id: true,
            codeSection: true,
            nameSection: true
        }
    });
    if (!section) {
        section = await db.section.create({
            data: {
                branchId,
                codeSection,
                nameSection,
                statusSection: true,
                cycle: "SECONDAIRE"
            },
            select: {
                id: true,
                codeSection: true,
                nameSection: true
            }
        });
    } else if (section.nameSection !== nameSection || section.codeSection !== codeSection) {
        section = await db.section.update({
            where: {
                id: section.id
            },
            data: {
                codeSection,
                nameSection,
                statusSection: true,
                cycle: "SECONDAIRE"
            },
            select: {
                id: true,
                codeSection: true,
                nameSection: true
            }
        });
    }
    return section;
}
async function ensureOption(db, branchId, sectionId, codeOption, nameOption, extraCodes = [], extraNames = []) {
    let option = await db.option.findFirst({
        where: {
            branchId,
            OR: [
                {
                    codeOption
                },
                {
                    nameOption
                },
                ...extraCodes.map((code)=>({
                        codeOption: code
                    })),
                ...extraNames.map((name)=>({
                        nameOption: name
                    }))
            ]
        },
        select: {
            id: true,
            codeOption: true,
            nameOption: true
        }
    });
    if (!option) {
        option = await db.option.create({
            data: {
                branchId,
                sectionId,
                codeOption,
                nameOption,
                statusOption: true,
                cycle: "SECONDAIRE"
            },
            select: {
                id: true,
                codeOption: true,
                nameOption: true
            }
        });
    } else {
        await db.option.update({
            where: {
                id: option.id
            },
            data: {
                sectionId,
                codeOption,
                nameOption,
                statusOption: true,
                cycle: "SECONDAIRE"
            }
        });
    }
    return option;
}
async function ensureAngolaSecondaryStructure(db, branchId) {
    const ciclo1 = await ensureSection(db, branchId, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_CICLO1_SECTION_CODE"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_CICLO1_SECTION_NAME"], [
        "1.º Ciclo",
        "Núcleo comum"
    ]);
    const tecnica = await ensureSection(db, branchId, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_TECNICA_SECTION_CODE"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_TECNICA_SECTION_NAME"]);
    const ciclo2 = await ensureSection(db, branchId, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_CICLO2_SECTION_CODE"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_CICLO2_SECTION_NAME"]);
    const option = await ensureOption(db, branchId, ciclo1.id, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_CICLO_OPTION_CODE"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_CICLO_OPTION_NAME"], [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_CICLO_OPTION_CODE_LEGACY"]
    ], [
        "Ciclo"
    ]);
    const elect = await ensureOption(db, branchId, tecnica.id, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_ELECT_OPTION_CODE"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_ELECT_OPTION_NAME"], [], [
        "Electrotecnia"
    ]);
    return {
        ciclo1,
        ciclo2,
        tecnica,
        option,
        elect
    };
}
}),
"[project]/lib/angola-primary-bootstrap.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ensureAngolaPrimaryStructure",
    ()=>ensureAngolaPrimaryStructure
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/angola-primary-structure.ts [app-rsc] (ecmascript)");
;
async function ensureAngolaPrimaryStructure(db, branchId) {
    let section = await db.section.findFirst({
        where: {
            branchId,
            OR: [
                {
                    codeSection: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_PRIMARY_SECTION_CODE"]
                },
                {
                    nameSection: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_PRIMARY_SECTION_NAME"]
                },
                {
                    nameSection: "Ensino Primário"
                },
                {
                    nameSection: {
                        equals: "PRIMAIRE",
                        mode: "insensitive"
                    }
                }
            ]
        },
        select: {
            id: true,
            nameSection: true,
            codeSection: true,
            cycle: true
        }
    });
    if (!section) {
        section = await db.section.create({
            data: {
                branchId,
                codeSection: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_PRIMARY_SECTION_CODE"],
                nameSection: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_PRIMARY_SECTION_NAME"],
                statusSection: true,
                cycle: "PRIMAIRE"
            },
            select: {
                id: true,
                nameSection: true,
                codeSection: true,
                cycle: true
            }
        });
    } else if (section.codeSection !== __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_PRIMARY_SECTION_CODE"] || section.nameSection !== __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_PRIMARY_SECTION_NAME"] || section.cycle !== "PRIMAIRE") {
        section = await db.section.update({
            where: {
                id: section.id
            },
            data: {
                codeSection: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_PRIMARY_SECTION_CODE"],
                nameSection: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_PRIMARY_SECTION_NAME"],
                statusSection: true,
                cycle: "PRIMAIRE"
            },
            select: {
                id: true,
                nameSection: true,
                codeSection: true,
                cycle: true
            }
        });
    }
    let option = await db.option.findFirst({
        where: {
            branchId,
            OR: [
                {
                    codeOption: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_PRIMARY_OPTION_CODE"]
                },
                {
                    nameOption: {
                        equals: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_PRIMARY_OPTION_NAME"],
                        mode: "insensitive"
                    }
                }
            ]
        },
        select: {
            id: true,
            nameOption: true,
            codeOption: true,
            statusOption: true
        }
    });
    if (!option) {
        option = await db.option.create({
            data: {
                branchId,
                sectionId: section.id,
                codeOption: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_PRIMARY_OPTION_CODE"],
                nameOption: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_PRIMARY_OPTION_NAME"],
                statusOption: true,
                cycle: "PRIMAIRE"
            },
            select: {
                id: true,
                nameOption: true,
                codeOption: true,
                statusOption: true
            }
        });
    } else {
        await db.option.update({
            where: {
                id: option.id
            },
            data: {
                sectionId: section.id,
                codeOption: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_PRIMARY_OPTION_CODE"],
                nameOption: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_PRIMARY_OPTION_NAME"],
                statusOption: true,
                cycle: "PRIMAIRE"
            }
        });
    }
    return {
        section: {
            id: section.id,
            nameSection: section.nameSection,
            codeSection: section.codeSection
        },
        option: {
            id: option.id,
            nameOption: option.nameOption,
            codeOption: option.codeOption
        }
    };
}
}),
"[project]/lib/bulletin-subjects.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "dedupeBulletinSubjectsByName",
    ()=>dedupeBulletinSubjectsByName,
    "getBulletinNoteDisplayName",
    ()=>getBulletinNoteDisplayName,
    "getBulletinNoteSubjectKey",
    ()=>getBulletinNoteSubjectKey,
    "mergeSubjectWithMaxima",
    ()=>mergeSubjectWithMaxima,
    "normalizeBulletinSubjectKey",
    ()=>normalizeBulletinSubjectKey
]);
function normalizeBulletinSubjectKey(value) {
    return value.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ");
}
function mergeSubjectWithMaxima(existing, incoming) {
    return {
        ...existing,
        sem1: {
            ...existing.sem1,
            ...incoming.sem1
        },
        sem2: {
            ...existing.sem2,
            ...incoming.sem2
        },
        ...existing.sem3 || incoming.sem3 ? {
            sem3: {
                ...existing.sem3 ?? {},
                ...incoming.sem3 ?? {}
            }
        } : {},
        maxima: {
            ...existing.maxima,
            ...incoming.maxima
        },
        baseMaxScore: existing.baseMaxScore || incoming.baseMaxScore
    };
}
function dedupeBulletinSubjectsByName(subjects, resolveKey = normalizeBulletinSubjectKey, resolveDisplayName = (name)=>name.trim()) {
    const byKey = new Map();
    for (const subject of subjects){
        const key = resolveKey(subject.name);
        const existing = byKey.get(key);
        if (!existing) {
            byKey.set(key, {
                ...subject,
                name: resolveDisplayName(subject.name),
                maxima: {
                    ...subject.maxima
                },
                sem1: {
                    ...subject.sem1 ?? {}
                },
                sem2: {
                    ...subject.sem2 ?? {}
                },
                ...subject.sem3 ? {
                    sem3: {
                        ...subject.sem3
                    }
                } : {}
            });
            continue;
        }
        byKey.set(key, mergeSubjectWithMaxima(existing, subject));
    }
    return [
        ...byKey.values()
    ];
}
function getBulletinNoteSubjectKey(params) {
    const coursId = params.coursId?.trim();
    if (coursId) return `id:${coursId}`;
    return `name:${normalizeBulletinSubjectKey(params.subjectName)}`;
}
function getBulletinNoteDisplayName(params) {
    return (params.existingName ?? params.subjectName).trim();
}
}),
"[project]/lib/angola-secondary-course-catalog.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Catalogue de l'Ensino secundário (7ª–13ª) — disciplinas da Declaração de Estudo.
 * 1.º Ciclo (7ª–8ª) : núcleo comum. 2.º Ciclo (9ª–13ª) : options spécialisées.
 */ __turbopack_context__.s([
    "ANGOLA_SECONDARY_COURSE_CATALOG",
    ()=>ANGOLA_SECONDARY_COURSE_CATALOG,
    "matchAngolaSecondaryCourse",
    ()=>matchAngolaSecondaryCourse,
    "normalizeAngolaCourseKey",
    ()=>normalizeAngolaCourseKey
]);
const ANGOLA_SECONDARY_COURSE_CATALOG = [
    {
        codeCours: "LPORT",
        nameCours: "Língua Portuguesa",
        declarationLabel: "L. PORTUGUESA",
        description: "Língua Portuguesa",
        sortOrder: 10,
        aliases: [
            "l. portuguesa",
            "lingua portuguesa",
            "portugues",
            "portugais",
            "portuguesa"
        ],
        ponderation: 2
    },
    {
        codeCours: "MAT",
        nameCours: "Matemática",
        declarationLabel: "MATEMÁTICA",
        description: "Matemática",
        sortOrder: 20,
        aliases: [
            "matematica",
            "mathematique",
            "mathematiques",
            "math"
        ],
        ponderation: 2
    },
    {
        codeCours: "BIO",
        nameCours: "Biologia",
        declarationLabel: "BIOLOGIA",
        description: "Biologia",
        sortOrder: 30,
        aliases: [
            "biologie",
            "sciences de la vie"
        ],
        ponderation: 2
    },
    {
        codeCours: "GEO",
        nameCours: "Geografia",
        declarationLabel: "GEOGRAFIA",
        description: "Geografia",
        sortOrder: 40,
        aliases: [
            "geographie",
            "geografia"
        ],
        ponderation: 2
    },
    {
        codeCours: "HIST",
        nameCours: "História",
        declarationLabel: "HISTÓRIA",
        description: "História",
        sortOrder: 50,
        aliases: [
            "histoire",
            "historia"
        ],
        ponderation: 2
    },
    {
        codeCours: "QUIM",
        nameCours: "Química",
        declarationLabel: "QUÍMICA",
        description: "Química",
        sortOrder: 60,
        aliases: [
            "chimie",
            "quimica"
        ],
        ponderation: 2
    },
    {
        codeCours: "FIS",
        nameCours: "Física",
        declarationLabel: "FÍSICA",
        description: "Física",
        sortOrder: 70,
        aliases: [
            "physique",
            "fisica"
        ],
        ponderation: 2
    },
    {
        codeCours: "EMC",
        nameCours: "E.M.C",
        declarationLabel: "E.M.C",
        description: "Educação Moral e Cívica",
        sortOrder: 80,
        aliases: [
            "educacao moral e civica",
            "e.m.c",
            "emc",
            "education civique",
            "education civique et morale"
        ],
        ponderation: 2
    },
    {
        codeCours: "ING",
        nameCours: "Inglês",
        declarationLabel: "INGLÊS",
        description: "Inglês",
        sortOrder: 90,
        aliases: [
            "ingles",
            "anglais",
            "english"
        ],
        ponderation: 2
    },
    {
        codeCours: "EVP",
        nameCours: "E.V.P",
        declarationLabel: "E.V.P",
        description: "Educação Visual e Plástica",
        sortOrder: 100,
        aliases: [
            "educacao visual e plastica",
            "e.v.p",
            "evp",
            "arts plastiques",
            "education artistique"
        ],
        ponderation: 2
    },
    {
        codeCours: "EDLAB",
        nameCours: "Ed. Laboral",
        declarationLabel: "ED. LABORAL",
        description: "Educação Laboral",
        sortOrder: 110,
        aliases: [
            "educacao laboral",
            "ed. laboral",
            "travaux pratiques",
            "education au travail"
        ],
        ponderation: 2
    },
    {
        codeCours: "FRAN",
        nameCours: "Francês",
        declarationLabel: "FRANCÊS",
        description: "Francês",
        sortOrder: 120,
        aliases: [
            "frances",
            "francais",
            "français"
        ],
        ponderation: 2
    },
    {
        codeCours: "EDFIS",
        nameCours: "Ed. Física",
        declarationLabel: "ED. FÍSICA",
        description: "Educação Física",
        sortOrder: 130,
        aliases: [
            "educacao fisica",
            "ed. fisica",
            "education physique",
            "eps"
        ],
        ponderation: 2
    },
    {
        codeCours: "REL",
        nameCours: "Religião",
        declarationLabel: "RELIGIÃO",
        description: "Religião",
        sortOrder: 140,
        aliases: [
            "religiao",
            "religion",
            "education religieuse"
        ],
        ponderation: 2
    }
];
function normalizeAngolaCourseKey(value) {
    return value.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\./g, "").replace(/\s+/g, " ");
}
function matchAngolaSecondaryCourse(name) {
    const key = normalizeAngolaCourseKey(name);
    return ANGOLA_SECONDARY_COURSE_CATALOG.find((entry)=>{
        if (normalizeAngolaCourseKey(entry.nameCours) === key) return true;
        if (normalizeAngolaCourseKey(entry.declarationLabel) === key) return true;
        return entry.aliases.some((alias)=>normalizeAngolaCourseKey(alias) === key);
    });
}
}),
"[project]/lib/angola-secondary-catalog-sync.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "upsertAngolaSecondaryCoursesForAllAngolaBranches",
    ()=>upsertAngolaSecondaryCoursesForAllAngolaBranches,
    "upsertAngolaSecondaryCoursesForBranch",
    ()=>upsertAngolaSecondaryCoursesForBranch
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$subjects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/bulletin-subjects.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$course$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/angola-secondary-course-catalog.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
async function upsertAngolaSecondaryCoursesForBranch(branchId) {
    const [existingCourses, branchOptions, existingPonderations] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].cours.findMany({
            where: {
                branchId
            },
            select: {
                id: true,
                nameCours: true,
                codeCours: true,
                description: true,
                statusCours: true
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].option.findMany({
            where: {
                branchId,
                statusOption: {
                    not: false
                }
            },
            select: {
                id: true
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].coursOptionPonderation.findMany({
            where: {
                branchId
            },
            select: {
                id: true,
                coursId: true,
                optionId: true,
                ponderation: true,
                level: true
            }
        })
    ]);
    const ponderationByPair = new Map(existingPonderations.filter((row)=>!row.level).map((row)=>[
            `${row.coursId}:${row.optionId}`,
            row
        ]));
    const byNormalizedName = new Map(existingCourses.map((row)=>[
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$subjects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeBulletinSubjectKey"])(row.nameCours),
            row
        ]));
    const byCode = new Map(existingCourses.map((row)=>[
            row.codeCours,
            row
        ]));
    let coursesCreated = 0;
    let coursesUpdated = 0;
    let coursesSkipped = 0;
    let ponderationsCreated = 0;
    let ponderationsUpdated = 0;
    let ponderationsSkipped = 0;
    for (const entry of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$course$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_SECONDARY_COURSE_CATALOG"]){
        const normalized = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$subjects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeBulletinSubjectKey"])(entry.nameCours);
        const aliasMatch = existingCourses.find((row)=>{
            const match = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$course$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["matchAngolaSecondaryCourse"])(row.nameCours);
            return match?.codeCours === entry.codeCours;
        });
        const found = byCode.get(entry.codeCours) ?? byNormalizedName.get(normalized) ?? aliasMatch;
        let coursId;
        if (found) {
            coursId = found.id;
            const needsUpdate = found.description !== entry.description || found.statusCours === false;
            if (needsUpdate) {
                await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].cours.update({
                    where: {
                        id: found.id
                    },
                    data: {
                        description: entry.description,
                        statusCours: true
                    }
                });
                coursesUpdated += 1;
            } else {
                coursesSkipped += 1;
            }
        } else {
            const created = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].cours.create({
                data: {
                    branchId,
                    codeCours: entry.codeCours,
                    nameCours: entry.nameCours,
                    description: entry.description,
                    statusCours: true,
                    sortOrder: entry.sortOrder
                },
                select: {
                    id: true,
                    nameCours: true,
                    codeCours: true
                }
            });
            coursId = created.id;
            byCode.set(entry.codeCours, {
                ...created,
                description: entry.description,
                statusCours: true
            });
            byNormalizedName.set(normalized, {
                ...created,
                description: entry.description,
                statusCours: true
            });
            coursesCreated += 1;
        }
        for (const option of branchOptions){
            const pairKey = `${coursId}:${option.id}`;
            const existing = ponderationByPair.get(pairKey);
            if (existing) {
                if (existing.ponderation !== entry.ponderation) {
                    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].coursOptionPonderation.update({
                        where: {
                            id: existing.id
                        },
                        data: {
                            ponderation: entry.ponderation
                        }
                    });
                    existing.ponderation = entry.ponderation;
                    ponderationsUpdated += 1;
                } else {
                    ponderationsSkipped += 1;
                }
            } else {
                const created = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].coursOptionPonderation.create({
                    data: {
                        branchId,
                        coursId,
                        optionId: option.id,
                        ponderation: entry.ponderation,
                        level: ""
                    },
                    select: {
                        id: true,
                        coursId: true,
                        optionId: true,
                        ponderation: true,
                        level: true
                    }
                });
                ponderationByPair.set(pairKey, created);
                ponderationsCreated += 1;
            }
        }
    }
    return {
        branchId,
        coursesCreated,
        coursesUpdated,
        coursesSkipped,
        ponderationsCreated,
        ponderationsUpdated,
        ponderationsSkipped
    };
}
async function upsertAngolaSecondaryCoursesForAllAngolaBranches() {
    const branches = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findMany({
        where: {
            educationSystem: "ANGOLAIS",
            isActive: true,
            OR: [
                {
                    typebranch: "SECONDAIRE"
                },
                {
                    cycles: {
                        some: {
                            cycle: "SECONDAIRE",
                            isActive: true
                        }
                    }
                }
            ]
        },
        select: {
            id: true,
            name: true,
            code: true
        }
    });
    const results = [];
    for (const branch of branches){
        const result = await upsertAngolaSecondaryCoursesForBranch(branch.id);
        results.push({
            ...result,
            name: branch.name,
            code: branch.code
        });
    }
    return results;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/angola-primary-course-catalog.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ANGOLA_PRIMARY_COURSE_CATALOG",
    ()=>ANGOLA_PRIMARY_COURSE_CATALOG,
    "matchAngolaPrimaryCourse",
    ()=>matchAngolaPrimaryCourse
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$course$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/angola-secondary-course-catalog.ts [app-rsc] (ecmascript)");
;
const ANGOLA_PRIMARY_COURSE_CATALOG = [
    {
        codeCours: "LPORT-PRI",
        nameCours: "Língua Portuguesa",
        declarationLabel: "L. Port",
        description: "Língua Portuguesa",
        sortOrder: 10,
        aliases: [
            "l. port",
            "l.port",
            "lingua portuguesa",
            "portugues",
            "portugais",
            "francais",
            "langue francaise"
        ],
        ponderation: 1,
        primaryDomain: "LANGUES"
    },
    {
        codeCours: "MAT-PRI",
        nameCours: "Matemática",
        declarationLabel: "Mat.",
        description: "Matemática",
        sortOrder: 20,
        aliases: [
            "mat",
            "mat.",
            "matematica",
            "mathematique",
            "mathematiques",
            "math"
        ],
        ponderation: 1,
        primaryDomain: "MATH_SCIENCES_TECH"
    },
    {
        codeCours: "EMEIO",
        nameCours: "Estudo do Meio",
        declarationLabel: "E. Meio",
        description: "Estudo do Meio",
        sortOrder: 30,
        aliases: [
            "e. meio",
            "e.meio",
            "estudo do meio",
            "estudos do meio",
            "environnement",
            "sciences"
        ],
        ponderation: 1,
        primaryDomain: "UNIVERS_SOCIAUX"
    },
    {
        codeCours: "EMP",
        nameCours: "E.M.P",
        declarationLabel: "E.M.P",
        description: "Educação Manual e Plástica",
        sortOrder: 40,
        aliases: [
            "emp",
            "e.m.p",
            "educacao manual",
            "educacao plastica",
            "educacao manual e plastica",
            "educacao visual",
            "arts plastiques",
            "education artistique"
        ],
        ponderation: 1,
        primaryDomain: "ARTS"
    },
    {
        codeCours: "EMUS",
        nameCours: "Educação Musical",
        declarationLabel: "E. Mus",
        description: "Educação Musical",
        sortOrder: 50,
        aliases: [
            "e. mus",
            "e.mus",
            "educacao musical",
            "musica",
            "musique"
        ],
        ponderation: 1,
        primaryDomain: "ARTS"
    },
    {
        codeCours: "EFIS-PRI",
        nameCours: "Educação Física",
        declarationLabel: "E. Fis",
        description: "Educação Física",
        sortOrder: 60,
        aliases: [
            "e. fis",
            "e.fis",
            "educacao fisica",
            "education physique",
            "eps",
            "sport"
        ],
        ponderation: 1,
        primaryDomain: "DEVELOPPEMENT"
    }
];
function matchAngolaPrimaryCourse(name) {
    const key = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$course$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeAngolaCourseKey"])(name);
    return ANGOLA_PRIMARY_COURSE_CATALOG.find((entry)=>{
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$course$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeAngolaCourseKey"])(entry.nameCours) === key) return true;
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$course$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeAngolaCourseKey"])(entry.declarationLabel) === key) return true;
        return entry.aliases.some((alias)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$course$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeAngolaCourseKey"])(alias) === key);
    });
}
}),
"[project]/lib/bulletin-maxima.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Pure helpers used to calculate bulletin maxima.
 *
 * Historical note.maxScore values always take precedence over the current
 * course configuration. This prevents a ponderation change from rewriting an
 * already created bulletin.
 */ __turbopack_context__.s([
    "BULLETIN_EXAM_FACTOR",
    ()=>BULLETIN_EXAM_FACTOR,
    "BULLETIN_PONDERATION_FACTOR",
    ()=>BULLETIN_PONDERATION_FACTOR,
    "DEFAULT_COURSE_PONDERATION",
    ()=>DEFAULT_COURSE_PONDERATION,
    "aggregateBulletinPeriodMaxima",
    ()=>aggregateBulletinPeriodMaxima,
    "calculateBulletinGroupMaxima",
    ()=>calculateBulletinGroupMaxima,
    "calculateBulletinPercentage",
    ()=>calculateBulletinPercentage,
    "calculateBulletinSemesterMaxima",
    ()=>calculateBulletinSemesterMaxima,
    "calculateBulletinYearMaxima",
    ()=>calculateBulletinYearMaxima,
    "compareBulletinRepresentativePeriodMaxima",
    ()=>compareBulletinRepresentativePeriodMaxima,
    "computeTrimesterMaxima",
    ()=>computeTrimesterMaxima,
    "computeYearMaxima",
    ()=>computeYearMaxima,
    "getBulletinGroupMaxima",
    ()=>getBulletinGroupMaxima,
    "getBulletinRepresentativePeriodMax",
    ()=>getBulletinRepresentativePeriodMax,
    "isBulletinPeriodKey",
    ()=>isBulletinPeriodKey,
    "isValidBulletinMaxScore",
    ()=>isValidBulletinMaxScore,
    "isValidCoursePonderation",
    ()=>isValidCoursePonderation,
    "resolveBulletinMaxScore",
    ()=>resolveBulletinMaxScore,
    "sumBulletinMaxima",
    ()=>sumBulletinMaxima,
    "sumBulletinPeriodMaxima",
    ()=>sumBulletinPeriodMaxima
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/academic-structure.ts [app-rsc] (ecmascript)");
;
const BULLETIN_PONDERATION_FACTOR = 10;
const BULLETIN_EXAM_FACTOR = 2;
const DEFAULT_COURSE_PONDERATION = 1;
function computeTrimesterMaxima(maxima, trimesterIndex) {
    const year = calculateBulletinYearMaxima(maxima, "PRIMAIRE");
    return getBulletinGroupMaxima(year, trimesterIndex)?.total ?? 0;
}
function computeYearMaxima(maxima) {
    return calculateBulletinYearMaxima(maxima, "PRIMAIRE").annualTotal;
}
function isValidBulletinMaxScore(value) {
    return typeof value === "number" && Number.isFinite(value) && value > 0;
}
function isValidCoursePonderation(value) {
    return typeof value === "number" && Number.isFinite(value) && value > 0;
}
function resolveBulletinMaxScore({ recordedMaxScore, ponderation, isExam = false, fallbackPonderation = DEFAULT_COURSE_PONDERATION }) {
    if (isValidBulletinMaxScore(recordedMaxScore)) {
        return {
            value: recordedMaxScore,
            source: "recorded"
        };
    }
    const hasConfiguredPonderation = isValidCoursePonderation(ponderation);
    const safeFallback = isValidCoursePonderation(fallbackPonderation) ? fallbackPonderation : DEFAULT_COURSE_PONDERATION;
    const resolvedPonderation = hasConfiguredPonderation ? ponderation : safeFallback;
    return {
        value: resolvedPonderation * BULLETIN_PONDERATION_FACTOR * (isExam ? BULLETIN_EXAM_FACTOR : 1),
        source: hasConfiguredPonderation ? "ponderation" : "fallback"
    };
}
function sumBulletinMaxima(values) {
    let total = 0;
    for (const value of values){
        if (typeof value === "number" && Number.isFinite(value) && value >= 0) {
            total += value;
        }
    }
    return total;
}
function sumBulletinPeriodMaxima(maxima, periodKeys) {
    return sumBulletinMaxima(periodKeys.map((key)=>maxima[key]));
}
function calculateBulletinGroupMaxima(maxima, periodKeys) {
    const periods = Object.fromEntries(periodKeys.map((key)=>[
            key,
            typeof maxima[key] === "number" && Number.isFinite(maxima[key]) && maxima[key] >= 0 ? maxima[key] : 0
        ]));
    return {
        periods,
        total: sumBulletinPeriodMaxima(periods, periodKeys)
    };
}
function calculateBulletinSemesterMaxima(maxima, periodKeys) {
    return calculateBulletinGroupMaxima(maxima, periodKeys);
}
function calculateBulletinYearMaxima(maxima, typebranch, educationSystem) {
    const groups = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAcademicStructure"])(typebranch, educationSystem).groups.map((group)=>{
        const periodKeys = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAcademicGroupPeriodKeys"])(group);
        const groupMaxima = calculateBulletinGroupMaxima(maxima, periodKeys);
        return {
            key: group.key,
            label: group.label,
            order: group.order,
            periods: groupMaxima.periods,
            total: groupMaxima.total
        };
    });
    return {
        groups,
        annualTotal: sumBulletinMaxima(groups.map((group)=>group.total))
    };
}
function getBulletinGroupMaxima(yearMaxima, groupOrder) {
    return yearMaxima.groups.find((group)=>group.order === groupOrder);
}
function aggregateBulletinPeriodMaxima(subjects) {
    const result = {};
    for (const subject of subjects){
        for (const [key, value] of Object.entries(subject)){
            if (!isBulletinPeriodKey(key)) continue;
            if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
                continue;
            }
            result[key] = (result[key] ?? 0) + value;
        }
    }
    return result;
}
function calculateBulletinPercentage(score, maximum) {
    if (typeof score !== "number" || !Number.isFinite(score) || !isValidBulletinMaxScore(maximum)) {
        return 0;
    }
    return score / maximum * 100;
}
function isBulletinPeriodKey(value) {
    return value === "p1" || value === "p2" || value === "exam1" || value === "p3" || value === "p4" || value === "exam2" || value === "p5" || value === "p6" || value === "exam3";
}
const BULLETIN_REPRESENTATIVE_PERIOD_KEYS = [
    "p1",
    "p2",
    "p3",
    "p4",
    "p5",
    "p6"
];
function getBulletinRepresentativePeriodMax(maxima, baseMaxScore = 0) {
    for (const key of BULLETIN_REPRESENTATIVE_PERIOD_KEYS){
        const value = maxima[key];
        if (isValidBulletinMaxScore(value)) {
            return value;
        }
    }
    return isValidBulletinMaxScore(baseMaxScore) ? baseMaxScore : 0;
}
function compareBulletinRepresentativePeriodMaxima(left, right, leftBase = 0, rightBase = 0) {
    return getBulletinRepresentativePeriodMax(left, leftBase) - getBulletinRepresentativePeriodMax(right, rightBase);
}
}),
"[project]/lib/primary-domains.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PRIMARY_COURSE_CATALOG",
    ()=>PRIMARY_COURSE_CATALOG,
    "PRIMARY_DOMAIN_LABELS",
    ()=>PRIMARY_DOMAIN_LABELS,
    "PRIMARY_DOMAIN_ORDER",
    ()=>PRIMARY_DOMAIN_ORDER,
    "PRIMARY_DOMAIN_SHORT_LABELS",
    ()=>PRIMARY_DOMAIN_SHORT_LABELS,
    "SYSTEM_PRIMARY_DOMAIN_DEFS",
    ()=>SYSTEM_PRIMARY_DOMAIN_DEFS,
    "buildPrimaryBulletinRows",
    ()=>buildPrimaryBulletinRows,
    "buildPrimaryCatalogCourseCode",
    ()=>buildPrimaryCatalogCourseCode,
    "buildPrimaryDomainCode",
    ()=>buildPrimaryDomainCode,
    "dedupePrimarySubjectsByCanonicalName",
    ()=>dedupePrimarySubjectsByCanonicalName,
    "getCatalogPrimaryPlacement",
    ()=>getCatalogPrimaryPlacement,
    "getPrimaryCatalogSection",
    ()=>getPrimaryCatalogSection,
    "getPrimarySubjectCanonicalKey",
    ()=>getPrimarySubjectCanonicalKey,
    "getPrimarySubjectDisplayName",
    ()=>getPrimarySubjectDisplayName,
    "resolvePrimaryDomainLabel",
    ()=>resolvePrimaryDomainLabel,
    "resolvePrimaryDomainOrder",
    ()=>resolvePrimaryDomainOrder,
    "resolvePrimaryDomainShortLabel",
    ()=>resolvePrimaryDomainShortLabel,
    "resolveSubjectPlacement",
    ()=>resolveSubjectPlacement,
    "shouldShowPrimarySectionHeader",
    ()=>shouldShowPrimarySectionHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$maxima$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/bulletin-maxima.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$subjects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/bulletin-subjects.ts [app-rsc] (ecmascript)");
;
;
const PRIMARY_DOMAIN_LABELS = {
    LANGUES: "DOMAINE DES LANGUES",
    MATH_SCIENCES_TECH: "DOMAINES DES MATHEMATIQUES, SCIENCES ET TECHNOLOGIE",
    UNIVERS_SOCIAUX: "DOMAINE DE L'UNIVERS SOCIAL ET ENVIRONNEMENT",
    ARTS: "DOMAINE DES ARTS ET CULTURE",
    DEVELOPPEMENT: "DOMAINE DE DEVELOPPEMENT PERSONNEL"
};
const PRIMARY_DOMAIN_SHORT_LABELS = {
    LANGUES: "Langues",
    MATH_SCIENCES_TECH: "Math / Sciences / Tech",
    UNIVERS_SOCIAUX: "Univers social & environnement",
    ARTS: "Arts & culture",
    DEVELOPPEMENT: "Développement personnel"
};
const PRIMARY_DOMAIN_ORDER = [
    "LANGUES",
    "MATH_SCIENCES_TECH",
    "UNIVERS_SOCIAUX",
    "ARTS",
    "DEVELOPPEMENT"
];
const SYSTEM_PRIMARY_DOMAIN_DEFS = PRIMARY_DOMAIN_ORDER.map((code, index)=>({
        code,
        label: PRIMARY_DOMAIN_LABELS[code],
        shortLabel: PRIMARY_DOMAIN_SHORT_LABELS[code],
        sortOrder: (index + 1) * 10
    }));
function resolvePrimaryDomainLabel(code, domains) {
    const fromBranch = domains?.find((d)=>d.code === code);
    if (fromBranch?.label) return fromBranch.label;
    return PRIMARY_DOMAIN_LABELS[code] ?? code;
}
function resolvePrimaryDomainShortLabel(code, domains) {
    const fromBranch = domains?.find((d)=>d.code === code);
    if (fromBranch?.shortLabel) return fromBranch.shortLabel;
    return PRIMARY_DOMAIN_SHORT_LABELS[code] ?? code;
}
function resolvePrimaryDomainOrder(domains) {
    if (domains && domains.length > 0) {
        return [
            ...domains
        ].sort((a, b)=>a.sortOrder - b.sortOrder || a.shortLabel.localeCompare(b.shortLabel, "fr")).map((d)=>d.code);
    }
    return [
        ...PRIMARY_DOMAIN_ORDER
    ];
}
function buildPrimaryDomainCode(name) {
    const base = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/[^A-Z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 40);
    return base || "DOMAINE";
}
function shouldShowPrimarySectionHeader(_section) {
    return false;
}
const PRIMARY_COURSE_CATALOG = [
    // —— 1. DOMAINE DES LANGUES ——
    {
        name: "Exp. Orale & V",
        domain: "LANGUES",
        section: "LANGUES CONGOLAISES",
        sortOrder: 10,
        maxPer: 10,
        maxExam: 20,
        aliases: [
            "Expression orale et vocabulaire",
            "Exp Orale & V"
        ]
    },
    {
        name: "Grammaire & C",
        domain: "LANGUES",
        section: "LANGUES CONGOLAISES",
        sortOrder: 11,
        maxPer: 10,
        maxExam: 20,
        aliases: [
            "Grammaire et conjugaison",
            "Grammaire & Conjugaison"
        ]
    },
    {
        name: "Orth. & Redact",
        domain: "LANGUES",
        section: "LANGUES CONGOLAISES",
        sortOrder: 12,
        maxPer: 5,
        maxExam: 10,
        aliases: [
            "Orthographe et rédaction",
            "Orthographe & Redaction"
        ]
    },
    {
        name: "Langues nationales",
        domain: "LANGUES",
        section: "LANGUES CONGOLAISES",
        sortOrder: 13,
        maxPer: 10,
        maxExam: 20
    },
    {
        name: "Exp. Orale-Reci",
        domain: "LANGUES",
        section: "FRANÇAIS",
        sortOrder: 20,
        maxPer: 10,
        maxExam: 20,
        aliases: [
            "Expression orale et récitation",
            "Exp Orale Reci"
        ]
    },
    {
        name: "Orth. Phra. Ecrit",
        domain: "LANGUES",
        section: "FRANÇAIS",
        sortOrder: 21,
        maxPer: 10,
        maxExam: 20,
        aliases: [
            "Orthographe phrase écrite",
            "Orthographe Phrases Ecrites"
        ]
    },
    {
        name: "Gram-Conj-Ana",
        domain: "LANGUES",
        section: "FRANÇAIS",
        sortOrder: 22,
        maxPer: 15,
        maxExam: 30,
        aliases: [
            "Grammaire conjugaison analyse",
            "Grammaire-Conjugaison-Analyse"
        ]
    },
    {
        name: "Français",
        domain: "LANGUES",
        section: "FRANÇAIS",
        aliases: [
            "Francais",
            "FRANCAIS"
        ],
        sortOrder: 25,
        maxPer: 10,
        maxExam: 20
    },
    {
        name: "LECT.-ECRITURE EN LANGUES CONG",
        domain: "LANGUES",
        sortOrder: 30,
        maxPer: 30,
        maxExam: 60,
        aliases: [
            "Lecture-ecriture en langues congolaises",
            "Lecture écriture langues congolaises"
        ]
    },
    {
        name: "LECT.-ECRITURE EN LANGUES FRAN",
        domain: "LANGUES",
        sortOrder: 31,
        maxPer: 30,
        maxExam: 60,
        aliases: [
            "Lecture-ecriture en langue française",
            "Lecture écriture français"
        ]
    },
    // —— 2. MATH / SCIENCES / TECH ——
    {
        name: "Numération",
        domain: "MATH_SCIENCES_TECH",
        section: "MATHEMATIQUES",
        sortOrder: 40,
        maxPer: 10,
        maxExam: 20,
        aliases: [
            "Numeration"
        ]
    },
    {
        name: "Opérations",
        domain: "MATH_SCIENCES_TECH",
        section: "MATHEMATIQUES",
        sortOrder: 41,
        maxPer: 10,
        maxExam: 20,
        aliases: [
            "Operations"
        ]
    },
    {
        name: "Mésures des G",
        domain: "MATH_SCIENCES_TECH",
        section: "MATHEMATIQUES",
        sortOrder: 42,
        maxPer: 10,
        maxExam: 20,
        aliases: [
            "Mesures des grandeurs",
            "Mesures des G",
            "Mésures des grandeurs"
        ]
    },
    {
        name: "Formes Géomé",
        domain: "MATH_SCIENCES_TECH",
        section: "MATHEMATIQUES",
        sortOrder: 43,
        maxPer: 10,
        maxExam: 20,
        aliases: [
            "Formes géométriques",
            "Formes Geometriques"
        ]
    },
    {
        name: "Problèmes",
        domain: "MATH_SCIENCES_TECH",
        section: "MATHEMATIQUES",
        sortOrder: 44,
        maxPer: 20,
        maxExam: 40,
        aliases: [
            "Problemes"
        ]
    },
    {
        name: "Mathématiques",
        domain: "MATH_SCIENCES_TECH",
        section: "MATHEMATIQUES",
        aliases: [
            "Mathematiques",
            "MATH"
        ],
        sortOrder: 45,
        maxPer: 10,
        maxExam: 20
    },
    {
        name: "Sciences",
        domain: "MATH_SCIENCES_TECH",
        section: "SCIENCES",
        sortOrder: 50,
        maxPer: 10,
        maxExam: 20,
        aliases: [
            "Sciences naturelles",
            "Initiation scientifique"
        ]
    },
    {
        name: "Technologie",
        domain: "MATH_SCIENCES_TECH",
        section: "TECHNOLOGIE",
        sortOrder: 51,
        maxPer: 10,
        maxExam: 20,
        aliases: [
            "Education technologique",
            "Initiation technologique"
        ]
    },
    // —— 3. UNIVERS SOCIAL & ENVIRONNEMENT ——
    {
        name: "Éveil",
        domain: "UNIVERS_SOCIAUX",
        section: "UNIVERS SOCIAL",
        sortOrder: 60,
        maxPer: 10,
        maxExam: 20,
        aliases: [
            "Eveil",
            "Éveil scientifique"
        ]
    },
    {
        name: "Histoire",
        domain: "UNIVERS_SOCIAUX",
        section: "UNIVERS SOCIAL",
        sortOrder: 61,
        maxPer: 10,
        maxExam: 20
    },
    {
        name: "Géographie",
        domain: "UNIVERS_SOCIAUX",
        section: "UNIVERS SOCIAL",
        sortOrder: 62,
        maxPer: 10,
        maxExam: 20,
        aliases: [
            "Geographie"
        ]
    },
    {
        name: "Environnement",
        domain: "UNIVERS_SOCIAUX",
        section: "UNIVERS SOCIAL",
        sortOrder: 63,
        maxPer: 10,
        maxExam: 20,
        aliases: [
            "Education à l'environnement",
            "Étude du milieu"
        ]
    },
    {
        name: "Éducation civique et morale",
        domain: "UNIVERS_SOCIAUX",
        section: "UNIVERS SOCIAL",
        sortOrder: 64,
        maxPer: 10,
        maxExam: 20,
        aliases: [
            "ECM",
            "Education civique et morale",
            "Civisme"
        ]
    },
    // —— 4. ARTS & CULTURE ——
    {
        name: "Éducation artistique",
        domain: "ARTS",
        section: "ARTS",
        sortOrder: 70,
        maxPer: 10,
        maxExam: 20,
        aliases: [
            "Education artistique",
            "Arts plastiques",
            "Dessin"
        ]
    },
    {
        name: "Éducation musicale",
        domain: "ARTS",
        section: "ARTS",
        sortOrder: 71,
        maxPer: 10,
        maxExam: 20,
        aliases: [
            "Education musicale",
            "Musique",
            "Chant"
        ]
    },
    {
        name: "Arts plastiques",
        domain: "ARTS",
        section: "ARTS",
        sortOrder: 72,
        maxPer: 10,
        maxExam: 20
    },
    // —— 5. DÉVELOPPEMENT PERSONNEL ——
    {
        name: "Éducation physique",
        domain: "DEVELOPPEMENT",
        section: "DEVELOPPEMENT",
        sortOrder: 80,
        maxPer: 10,
        maxExam: 20,
        aliases: [
            "Education physique",
            "EPS",
            "Sport"
        ]
    },
    {
        name: "Éducation à la vie",
        domain: "DEVELOPPEMENT",
        section: "DEVELOPPEMENT",
        sortOrder: 81,
        maxPer: 10,
        maxExam: 20,
        aliases: [
            "Education a la vie",
            "EVB",
            "Education à la vie familiale"
        ]
    },
    {
        name: "Religion",
        domain: "DEVELOPPEMENT",
        section: "DEVELOPPEMENT",
        sortOrder: 82,
        maxPer: 10,
        maxExam: 20,
        aliases: [
            "Education religieuse",
            "Religion / Morale"
        ]
    }
];
function buildPrimaryCatalogCourseCode(entry) {
    const compact = entry.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/[^A-Z0-9]+/g, "").slice(0, 6);
    return `PRI${String(entry.sortOrder).padStart(2, "0")}${compact || "COU"}`.slice(0, 16);
}
function getPrimaryCatalogSection(entry) {
    if (!entry.section) return null;
    if (entry.section === "AUTRES" || entry.section === "AUTRES COURS") return null;
    return entry.section;
}
function resolveCatalogEntry(subjectName) {
    const normalized = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$subjects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeBulletinSubjectKey"])(subjectName);
    return PRIMARY_COURSE_CATALOG.find((entry)=>{
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$subjects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeBulletinSubjectKey"])(entry.name) === normalized) return true;
        return entry.aliases?.some((alias)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$subjects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeBulletinSubjectKey"])(alias) === normalized);
    });
}
function getCatalogPrimaryPlacement(subjectName) {
    const catalog = resolveCatalogEntry(subjectName);
    if (catalog) {
        const section = catalog.section ?? "AUTRES";
        return {
            domain: catalog.domain,
            section,
            sortOrder: catalog.sortOrder,
            showSectionHeader: shouldShowPrimarySectionHeader(section)
        };
    }
    return {
        domain: "DEVELOPPEMENT",
        section: "AUTRES COURS",
        sortOrder: 999,
        showSectionHeader: false
    };
}
function getPrimarySubjectCanonicalKey(subjectName) {
    const catalog = resolveCatalogEntry(subjectName);
    return catalog ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$subjects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeBulletinSubjectKey"])(catalog.name) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$subjects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeBulletinSubjectKey"])(subjectName);
}
function getPrimarySubjectDisplayName(subjectName) {
    return resolveCatalogEntry(subjectName)?.name ?? subjectName.trim();
}
function dedupePrimarySubjectsByCanonicalName(subjects) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$subjects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["dedupeBulletinSubjectsByName"])(subjects, getPrimarySubjectCanonicalKey, getPrimarySubjectDisplayName);
}
function resolveSubjectPlacement(subject) {
    if (typeof subject === "string") {
        return getCatalogPrimaryPlacement(subject);
    }
    if (subject.primaryDomain) {
        const section = subject.primarySection?.trim() || "AUTRES";
        return {
            domain: subject.primaryDomain,
            section,
            sortOrder: subject.domainOrder ?? 500,
            showSectionHeader: shouldShowPrimarySectionHeader(section)
        };
    }
    return getCatalogPrimaryPlacement(subject.name);
}
/** Max période utilisé pour le tri ASC dans un domaine (pas l'ordre catalogue). */ function getSubjectPeriodMax(subject) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$maxima$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isValidBulletinMaxScore"])(subject.baseMaxScore)) {
        return subject.baseMaxScore;
    }
    const periodMax = subject.maxima?.p1 ?? subject.maxima?.p2 ?? subject.maxima?.p3 ?? subject.maxima?.p4 ?? subject.maxima?.p5 ?? subject.maxima?.p6;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$maxima$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isValidBulletinMaxScore"])(periodMax)) {
        return periodMax;
    }
    const examMax = subject.maxima?.exam1 ?? subject.maxima?.exam2 ?? subject.maxima?.exam3;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$maxima$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isValidBulletinMaxScore"])(examMax)) {
        return examMax / 2;
    }
    const catalogMax = resolveCatalogEntry(subject.name)?.maxPer;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$maxima$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isValidBulletinMaxScore"])(catalogMax)) {
        return catalogMax;
    }
    return Number.POSITIVE_INFINITY;
}
function buildPrimaryBulletinRows(subjects, options) {
    const rows = [];
    const uniqueSubjects = dedupePrimarySubjectsByCanonicalName(subjects);
    const domainOrder = options?.domainOrder?.length ? options.domainOrder : PRIMARY_DOMAIN_ORDER;
    const domainLabels = options?.domainLabels ?? {};
    const domainRank = (code)=>{
        const idx = domainOrder.indexOf(code);
        return idx === -1 ? 1000 : idx;
    };
    // Preserve DB placement fields after dedupe by name key
    const placementByKey = new Map();
    for (const subject of subjects){
        const key = getPrimarySubjectCanonicalKey(subject.name);
        const prev = placementByKey.get(key);
        if (!prev || subject.primaryDomain) {
            placementByKey.set(key, subject);
        }
    }
    const placed = uniqueSubjects.map((subject)=>{
        const meta = placementByKey.get(getPrimarySubjectCanonicalKey(subject.name));
        const withMeta = {
            ...subject,
            primaryDomain: meta?.primaryDomain ?? subject.primaryDomain,
            primarySection: meta?.primarySection ?? subject.primarySection,
            domainOrder: meta?.domainOrder ?? subject.domainOrder
        };
        return {
            subject: withMeta,
            ...resolveSubjectPlacement(withMeta)
        };
    });
    // Dans chaque domaine : tri uniquement par maxima ASC (10, 20, 40…), pas par ordre matière.
    placed.sort((a, b)=>{
        const domainDiff = domainRank(a.domain) - domainRank(b.domain);
        if (domainDiff !== 0) return domainDiff;
        const maxDiff = getSubjectPeriodMax(a.subject) - getSubjectPeriodMax(b.subject);
        if (maxDiff !== 0) return maxDiff;
        return a.subject.name.localeCompare(b.subject.name, "fr");
    });
    let currentDomain = null;
    let currentSection = null;
    let domainSubjects = [];
    const flushDomainSousTotal = ()=>{
        if (!currentDomain || domainSubjects.length === 0) return;
        rows.push({
            type: "sous-total",
            domain: currentDomain,
            section: currentDomain,
            maxima: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$maxima$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["aggregateBulletinPeriodMaxima"])(domainSubjects.map((s)=>s.maxima)),
            subjects: [
                ...domainSubjects
            ]
        });
        domainSubjects = [];
    };
    for (const item of placed){
        if (item.domain !== currentDomain) {
            flushDomainSousTotal();
            currentDomain = item.domain;
            currentSection = null;
            rows.push({
                type: "domain-header",
                domain: item.domain,
                label: domainLabels[item.domain] ?? PRIMARY_DOMAIN_LABELS[item.domain] ?? item.domain
            });
        }
        if (item.section !== currentSection) {
            currentSection = item.section;
        // Pas de ligne section (LANGUES CONGOLAISES, MATHEMATIQUES, …) :
        // le titre de domaine suffit pour le regroupement, et ces lignes n'ont pas de maxima.
        }
        rows.push({
            type: "course",
            domain: item.domain,
            subject: item.subject
        });
        domainSubjects.push(item.subject);
    }
    flushDomainSousTotal();
    rows.push({
        type: "maxima-general",
        maxima: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$maxima$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["aggregateBulletinPeriodMaxima"])(uniqueSubjects.map((s)=>s.maxima))
    });
    return rows;
}
}),
"[project]/lib/angola-primary-catalog-sync.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "upsertAngolaPrimaryCoursesForAllAngolaBranches",
    ()=>upsertAngolaPrimaryCoursesForAllAngolaBranches,
    "upsertAngolaPrimaryCoursesForBranch",
    ()=>upsertAngolaPrimaryCoursesForBranch
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$course$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/angola-primary-course-catalog.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$bootstrap$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/angola-primary-bootstrap.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$subjects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/bulletin-subjects.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$primary$2d$domains$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/primary-domains.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
async function upsertAngolaPrimaryCoursesForBranch(branchId) {
    const { option } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$bootstrap$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureAngolaPrimaryStructure"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"], branchId);
    const firstCycleOptions = [
        option
    ];
    const [existingCourses, existingPonderations] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].cours.findMany({
            where: {
                branchId
            },
            select: {
                id: true,
                nameCours: true,
                codeCours: true,
                description: true,
                statusCours: true,
                primaryDomain: true,
                domainOrder: true
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].coursOptionPonderation.findMany({
            where: {
                branchId
            },
            select: {
                id: true,
                coursId: true,
                optionId: true,
                ponderation: true
            }
        })
    ]);
    const ponderationByPair = new Map(existingPonderations.map((row)=>[
            `${row.coursId}:${row.optionId}`,
            row
        ]));
    const byNormalizedName = new Map(existingCourses.map((row)=>[
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$subjects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeBulletinSubjectKey"])(row.nameCours),
            row
        ]));
    const byCode = new Map(existingCourses.map((row)=>[
            row.codeCours,
            row
        ]));
    let coursesCreated = 0;
    let coursesUpdated = 0;
    let coursesSkipped = 0;
    let ponderationsCreated = 0;
    let ponderationsUpdated = 0;
    let ponderationsSkipped = 0;
    for (const entry of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$course$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_PRIMARY_COURSE_CATALOG"]){
        const normalized = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$subjects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeBulletinSubjectKey"])(entry.nameCours);
        const aliasMatch = existingCourses.find((row)=>{
            const match = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$course$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["matchAngolaPrimaryCourse"])(row.nameCours);
            return match?.codeCours === entry.codeCours;
        });
        const found = byCode.get(entry.codeCours) ?? byNormalizedName.get(normalized) ?? aliasMatch;
        let coursId;
        if (found) {
            coursId = found.id;
            const needsUpdate = found.description !== entry.description || found.statusCours === false || found.primaryDomain !== entry.primaryDomain || found.domainOrder !== entry.sortOrder;
            if (needsUpdate) {
                await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].cours.update({
                    where: {
                        id: found.id
                    },
                    data: {
                        description: entry.description,
                        statusCours: true,
                        primaryDomain: entry.primaryDomain,
                        primarySection: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$primary$2d$domains$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PRIMARY_DOMAIN_LABELS"][entry.primaryDomain],
                        domainOrder: entry.sortOrder
                    }
                });
                coursesUpdated += 1;
            } else {
                coursesSkipped += 1;
            }
        } else {
            const created = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].cours.create({
                data: {
                    branchId,
                    codeCours: entry.codeCours,
                    nameCours: entry.nameCours,
                    description: entry.description,
                    statusCours: true,
                    sortOrder: entry.sortOrder,
                    primaryDomain: entry.primaryDomain,
                    primarySection: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$primary$2d$domains$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PRIMARY_DOMAIN_LABELS"][entry.primaryDomain],
                    domainOrder: entry.sortOrder
                },
                select: {
                    id: true,
                    nameCours: true,
                    codeCours: true
                }
            });
            coursId = created.id;
            const stored = {
                ...created,
                description: entry.description,
                statusCours: true,
                primaryDomain: entry.primaryDomain,
                domainOrder: entry.sortOrder
            };
            byCode.set(entry.codeCours, stored);
            byNormalizedName.set(normalized, stored);
            coursesCreated += 1;
        }
        for (const option of firstCycleOptions){
            const pairKey = `${coursId}:${option.id}`;
            const existing = ponderationByPair.get(pairKey);
            if (existing) {
                if (existing.ponderation !== entry.ponderation) {
                    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].coursOptionPonderation.update({
                        where: {
                            id: existing.id
                        },
                        data: {
                            ponderation: entry.ponderation
                        }
                    });
                    existing.ponderation = entry.ponderation;
                    ponderationsUpdated += 1;
                } else {
                    ponderationsSkipped += 1;
                }
            } else {
                const created = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].coursOptionPonderation.create({
                    data: {
                        branchId,
                        coursId,
                        optionId: option.id,
                        ponderation: entry.ponderation,
                        level: ""
                    },
                    select: {
                        id: true,
                        coursId: true,
                        optionId: true,
                        ponderation: true
                    }
                });
                ponderationByPair.set(pairKey, created);
                ponderationsCreated += 1;
            }
        }
    }
    return {
        branchId,
        coursesCreated,
        coursesUpdated,
        coursesSkipped,
        ponderationsCreated,
        ponderationsUpdated,
        ponderationsSkipped
    };
}
async function upsertAngolaPrimaryCoursesForAllAngolaBranches() {
    const branches = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findMany({
        where: {
            educationSystem: "ANGOLAIS",
            isActive: true,
            OR: [
                {
                    typebranch: "PRIMAIRE"
                },
                {
                    cycles: {
                        some: {
                            cycle: "PRIMAIRE",
                            isActive: true
                        }
                    }
                }
            ]
        },
        select: {
            id: true,
            name: true,
            code: true
        }
    });
    const results = [];
    for (const branch of branches){
        const result = await upsertAngolaPrimaryCoursesForBranch(branch.id);
        results.push({
            ...result,
            name: branch.name,
            code: branch.code
        });
    }
    return results;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/creneau-working-days.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ATTENDANCE_WEEKEND_DAYS",
    ()=>ATTENDANCE_WEEKEND_DAYS,
    "CRENEAU_WEEKDAY_OPTIONS",
    ()=>CRENEAU_WEEKDAY_OPTIONS,
    "DEFAULT_CRENEAU_WORKING_DAYS",
    ()=>DEFAULT_CRENEAU_WORKING_DAYS,
    "PRIMARY_CRENEAU_WORKING_DAYS",
    ()=>PRIMARY_CRENEAU_WORKING_DAYS,
    "formatCreneauWorkingDaysLabel",
    ()=>formatCreneauWorkingDaysLabel,
    "normalizeCreneauWorkingDays",
    ()=>normalizeCreneauWorkingDays,
    "unionCreneauWorkingDays",
    ()=>unionCreneauWorkingDays
]);
const DEFAULT_CRENEAU_WORKING_DAYS = [
    "Lundi",
    "Mardi",
    "Mercredi",
    "Jeudi",
    "Vendredi",
    "Samedi"
];
const PRIMARY_CRENEAU_WORKING_DAYS = [
    "Lundi",
    "Mardi",
    "Mercredi",
    "Jeudi",
    "Vendredi"
];
const ATTENDANCE_WEEKEND_DAYS = new Set([
    "Samedi",
    "Dimanche"
]);
const CRENEAU_WEEKDAY_OPTIONS = [
    {
        value: "Lundi",
        label: "Lundi",
        short: "Lun"
    },
    {
        value: "Mardi",
        label: "Mardi",
        short: "Mar"
    },
    {
        value: "Mercredi",
        label: "Mercredi",
        short: "Mer"
    },
    {
        value: "Jeudi",
        label: "Jeudi",
        short: "Jeu"
    },
    {
        value: "Vendredi",
        label: "Vendredi",
        short: "Ven"
    },
    {
        value: "Samedi",
        label: "Samedi",
        short: "Sam"
    }
];
const DAY_ORDER = new Map(CRENEAU_WEEKDAY_OPTIONS.map((d, index)=>[
        d.value,
        index
    ]));
function normalizeCreneauWorkingDays(days) {
    if (!Array.isArray(days) || days.length === 0) {
        return [
            ...DEFAULT_CRENEAU_WORKING_DAYS
        ];
    }
    const allowed = new Set(CRENEAU_WEEKDAY_OPTIONS.map((d)=>d.value));
    const unique = [
        ...new Set(days.filter((day)=>typeof day === "string" && allowed.has(day)))
    ];
    if (unique.length === 0) return [
        ...DEFAULT_CRENEAU_WORKING_DAYS
    ];
    return unique.sort((a, b)=>(DAY_ORDER.get(a) ?? 99) - (DAY_ORDER.get(b) ?? 99));
}
function formatCreneauWorkingDaysLabel(days) {
    const normalized = normalizeCreneauWorkingDays(days);
    if (normalized.length === DEFAULT_CRENEAU_WORKING_DAYS.length && DEFAULT_CRENEAU_WORKING_DAYS.every((d, i)=>d === normalized[i])) {
        return "Lun–Sam";
    }
    if (normalized.length === PRIMARY_CRENEAU_WORKING_DAYS.length && PRIMARY_CRENEAU_WORKING_DAYS.every((d, i)=>d === normalized[i])) {
        return "Lun–Ven";
    }
    const shorts = new Map(CRENEAU_WEEKDAY_OPTIONS.map((d)=>[
            d.value,
            d.short
        ]));
    return normalized.map((d)=>shorts.get(d) ?? d).join(", ");
}
const WEEKDAY_INDEX_TO_DAY = {
    0: "Dimanche",
    1: "Lundi",
    2: "Mardi",
    3: "Mercredi",
    4: "Jeudi",
    5: "Vendredi",
    6: "Samedi"
};
function unionCreneauWorkingDays(lists, fallback = DEFAULT_CRENEAU_WORKING_DAYS) {
    const unique = new Set();
    let found = false;
    for (const list of lists){
        if (!Array.isArray(list) || list.length === 0) continue;
        found = true;
        for (const day of normalizeCreneauWorkingDays(list)){
            unique.add(day);
        }
    }
    if (!found) return [
        ...fallback
    ];
    return normalizeCreneauWorkingDays([
        ...unique
    ]);
}
}),
"[project]/lib/default-creneaux.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ensureDefaultCreneaux",
    ()=>ensureDefaultCreneaux
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$creneau$2d$working$2d$days$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/creneau-working-days.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/education-system.ts [app-rsc] (ecmascript)");
;
;
function timeAt(hours, minutes) {
    return new Date(Date.UTC(1970, 0, 1, hours, minutes, 0));
}
async function ensureDefaultCreneaux(db, branchId, educationSystem, typebranch) {
    const isAngola = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeEducationSystem"])(educationSystem) === "ANGOLAIS";
    const isPrimary = typebranch === "PRIMAIRE" || typebranch === "MATERNELLE";
    const workingDays = isPrimary ? [
        ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$creneau$2d$working$2d$days$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PRIMARY_CRENEAU_WORKING_DAYS"]
    ] : [
        ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$creneau$2d$working$2d$days$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DEFAULT_CRENEAU_WORKING_DAYS"]
    ];
    const defaults = isAngola ? [
        {
            nameCreneau: "Manhã",
            startTime: timeAt(7, 30),
            endTime: timeAt(12, 15),
            recreationHour: timeAt(9, 45)
        },
        {
            nameCreneau: "Tarde",
            startTime: timeAt(12, 30),
            endTime: timeAt(17, 15),
            recreationHour: timeAt(14, 45)
        }
    ] : [
        {
            nameCreneau: "Horaire standard matin",
            startTime: timeAt(7, 30),
            endTime: timeAt(12, 15),
            recreationHour: timeAt(9, 45)
        },
        {
            nameCreneau: "Horaire standard après-midi",
            startTime: timeAt(12, 30),
            endTime: timeAt(17, 15),
            recreationHour: timeAt(14, 45)
        }
    ];
    for (const item of defaults){
        const existing = await db.creneau.findFirst({
            where: {
                branchId,
                nameCreneau: item.nameCreneau
            },
            select: {
                id: true
            }
        });
        if (!existing) {
            await db.creneau.create({
                data: {
                    ...item,
                    branchId,
                    durationCourse: 45,
                    recreationDuration: 15,
                    workingDays,
                    isArchived: false
                }
            });
        }
    }
}
}),
"[project]/lib/extended-branch-bootstrap.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ensureExtendedBranchStructure",
    ()=>ensureExtendedBranchStructure
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/academic-structure.ts [app-rsc] (ecmascript)");
;
async function ensureSectionAndOption(db, branchId, params) {
    let section = await db.section.findFirst({
        where: {
            branchId,
            OR: [
                {
                    codeSection: params.codeSection
                },
                {
                    nameSection: params.nameSection
                }
            ]
        },
        select: {
            id: true
        }
    });
    if (!section) {
        section = await db.section.create({
            data: {
                branchId,
                codeSection: params.codeSection,
                nameSection: params.nameSection,
                statusSection: true
            },
            select: {
                id: true
            }
        });
    }
    let option = await db.option.findFirst({
        where: {
            branchId,
            OR: [
                {
                    codeOption: params.codeOption
                },
                {
                    nameOption: params.nameOption
                }
            ]
        },
        select: {
            id: true
        }
    });
    if (!option) {
        option = await db.option.create({
            data: {
                branchId,
                sectionId: section.id,
                codeOption: params.codeOption,
                nameOption: params.nameOption,
                statusOption: true
            },
            select: {
                id: true
            }
        });
    } else if (option) {
        await db.option.update({
            where: {
                id: option.id
            },
            data: {
                sectionId: section.id,
                statusOption: true
            }
        });
    }
    return {
        sectionId: section.id,
        optionId: option.id
    };
}
async function ensureCentreFormationStructure(db, branchId) {
    return ensureSectionAndOption(db, branchId, {
        codeSection: "PROGRAMMES",
        nameSection: "Programmes de formation",
        codeOption: "GENERAL",
        nameOption: "Programme general"
    });
}
async function ensureUniversityStructure(db, branchId) {
    const faculties = [
        {
            codeSection: "SCIENCES",
            nameSection: "Faculte des Sciences",
            codeOption: "SCI-GEN",
            nameOption: "Sciences generales"
        },
        {
            codeSection: "LETTRES",
            nameSection: "Faculte des Lettres",
            codeOption: "LET-GEN",
            nameOption: "Lettres generales"
        }
    ];
    let lastResult = {};
    for (const faculty of faculties){
        lastResult = await ensureSectionAndOption(db, branchId, faculty);
    }
    return lastResult;
}
async function ensureExtendedBranchStructure(db, branchId, typebranch) {
    const normalized = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch);
    switch(normalized){
        case "CENTRE_FORMATION":
            return ensureCentreFormationStructure(db, branchId);
        case "UNIVERSITE":
            return ensureUniversityStructure(db, branchId);
        case "ATELIER":
        case "PRIMAIRE":
        case "SECONDAIRE":
        default:
            return null;
    }
}
}),
"[project]/lib/persist-branch-cycles.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "persistActivatedBranchCycles",
    ()=>persistActivatedBranchCycles
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cycle.ts [app-rsc] (ecmascript)");
;
async function persistActivatedBranchCycles(db, branchId, cycles) {
    let unique = [
        ...new Set(cycles.map((cycle)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(cycle)))
    ].sort((a, b)=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CYCLE_SORT_ORDER"][a] - __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CYCLE_SORT_ORDER"][b]);
    const toRemove = await db.branchCycle.findMany({
        where: {
            branchId,
            cycle: {
                notIn: unique
            }
        },
        select: {
            cycle: true
        }
    });
    if (toRemove.length > 0) {
        const blocked = await db.classe.findMany({
            where: {
                branchId,
                cycle: {
                    in: toRemove.map((row)=>row.cycle)
                }
            },
            select: {
                cycle: true
            },
            distinct: [
                "cycle"
            ]
        });
        const blockedCycles = blocked.map((row)=>row.cycle).filter((cycle)=>cycle != null).map((cycle)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(cycle));
        if (blockedCycles.length > 0) {
            unique = [
                ...new Set([
                    ...unique,
                    ...blockedCycles
                ])
            ].sort((a, b)=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CYCLE_SORT_ORDER"][a] - __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CYCLE_SORT_ORDER"][b]);
        }
    }
    await db.branchCycle.deleteMany({
        where: {
            branchId,
            cycle: {
                notIn: unique
            }
        }
    });
    for (const [index, cycle] of unique.entries()){
        await db.branchCycle.upsert({
            where: {
                branchId_cycle: {
                    branchId,
                    cycle
                }
            },
            update: {
                isActive: true,
                sortOrder: index
            },
            create: {
                branchId,
                cycle,
                sortOrder: index,
                isActive: true
            }
        });
    }
    return unique;
}
}),
"[project]/lib/class-catalog-sync.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "upsertClassCatalogForBranch",
    ()=>upsertClassCatalogForBranch
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/class-catalog.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/class-structure.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cycle.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$primary$2d$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/primary-academic-structure.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$maternelle$2d$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/maternelle-academic-structure.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$secondary$2d$cteb$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/secondary-cteb-structure.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$generated$2d$identifiers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/generated-identifiers.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$bootstrap$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/angola-primary-bootstrap.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$bootstrap$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/angola-secondary-bootstrap.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/angola-primary-structure.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/angola-secondary-structure.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/education-system.ts [app-rsc] (ecmascript)");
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
;
;
;
;
async function ensureSection(branchId, codeSection, nameSection) {
    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].section.findFirst({
        where: {
            branchId,
            OR: [
                {
                    codeSection
                },
                {
                    nameSection
                }
            ]
        },
        select: {
            id: true
        }
    });
    if (existing) return {
        id: existing.id,
        created: false
    };
    const created = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].section.create({
        data: {
            branchId,
            codeSection,
            nameSection,
            statusSection: true,
            cycle: "SECONDAIRE"
        },
        select: {
            id: true
        }
    });
    return {
        id: created.id,
        created: true
    };
}
async function ensureOption(branchId, sectionId, codeOption, nameOption) {
    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].option.findFirst({
        where: {
            branchId,
            OR: [
                {
                    codeOption
                },
                {
                    nameOption
                }
            ]
        },
        select: {
            id: true
        }
    });
    if (existing) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].option.update({
            where: {
                id: existing.id
            },
            data: {
                sectionId,
                statusOption: true,
                cycle: "SECONDAIRE"
            }
        });
        return {
            id: existing.id,
            created: false
        };
    }
    const created = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].option.create({
        data: {
            branchId,
            sectionId,
            codeOption,
            nameOption,
            statusOption: true,
            cycle: "SECONDAIRE"
        },
        select: {
            id: true
        }
    });
    return {
        id: created.id,
        created: true
    };
}
async function upsertClasseRow(params) {
    const nameClasse = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buildClassName"])({
        typebranch: params.typebranch,
        educationSystem: params.educationSystem,
        level: params.level,
        optionName: params.optionName
    });
    const codeBase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buildClassCode"])({
        typebranch: params.typebranch,
        educationSystem: params.educationSystem,
        level: params.level,
        optionName: params.optionName,
        optionAbbrev: params.optionAbbrev
    });
    const byName = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].classe.findFirst({
        where: {
            branchId: params.branchId,
            nameClasse
        },
        select: {
            id: true,
            cycle: true
        }
    });
    if (byName) {
        const sameCycle = !byName.cycle || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(byName.cycle) === params.cycle;
        if (sameCycle) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].classe.update({
                where: {
                    id: byName.id
                },
                data: {
                    cycle: params.cycle,
                    ...params.optionId ? {
                        optionId: params.optionId
                    } : {}
                }
            });
            return "skipped";
        }
    }
    const byCode = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].classe.findFirst({
        where: {
            branchId: params.branchId,
            codeClasse: codeBase
        },
        select: {
            id: true,
            cycle: true
        }
    });
    if (byCode) {
        const sameCycle = !byCode.cycle || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(byCode.cycle) === params.cycle;
        if (sameCycle) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].classe.update({
                where: {
                    id: byCode.id
                },
                data: {
                    cycle: params.cycle,
                    ...params.optionId ? {
                        optionId: params.optionId
                    } : {}
                }
            });
            return "skipped";
        }
    }
    const uniqueName = byName ? await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$generated$2d$identifiers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureUniqueIdentifier"])({
        base: nameClasse,
        separator: " ",
        exists: async (value)=>Boolean(await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].classe.findFirst({
                where: {
                    branchId: params.branchId,
                    nameClasse: value
                },
                select: {
                    id: true
                }
            }))
    }) : nameClasse;
    const codeClasse = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$generated$2d$identifiers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureUniqueIdentifier"])({
        base: codeBase,
        separator: "",
        exists: async (value)=>Boolean(await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].classe.findFirst({
                where: {
                    branchId: params.branchId,
                    codeClasse: value
                },
                select: {
                    id: true
                }
            }))
    });
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].classe.create({
        data: {
            branchId: params.branchId,
            nameClasse: uniqueName,
            codeClasse,
            level: params.level,
            parallel: null,
            optionId: params.optionId,
            capacity: 30,
            statusClasse: true,
            cycle: params.cycle
        }
    });
    return "created";
}
/**
 * Importe le catalogue de classes pour les cycles activés (maternelle, primaire, secondaire).
 */ async function upsertMaternelleClasses(branchId) {
    const { optionsByLevel } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$maternelle$2d$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureMaternelleAcademicStructure"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"], branchId);
    let created = 0;
    let skipped = 0;
    for (const level of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MATERNELLE_CLASS_LEVELS"]){
        const option = optionsByLevel[level];
        const result = await upsertClasseRow({
            branchId,
            typebranch: "MATERNELLE",
            level,
            optionId: option.id,
            optionName: null,
            cycle: "MATERNELLE"
        });
        if (result === "created") created += 1;
        else skipped += 1;
    }
    return {
        created,
        skipped
    };
}
async function upsertAngolaClassCatalog(branchId, cycles) {
    let created = 0;
    let skipped = 0;
    let sectionsCreated = 0;
    let optionsCreated = 0;
    const educationSystem = "ANGOLAIS";
    if (cycles.includes("MATERNELLE")) {
        const maternelle = await upsertMaternelleClasses(branchId);
        created += maternelle.created;
        skipped += maternelle.skipped;
    }
    if (cycles.includes("PRIMAIRE")) {
        const beforeSections = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].section.count({
            where: {
                branchId
            }
        });
        const beforeOptions = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].option.count({
            where: {
                branchId
            }
        });
        const { option } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$bootstrap$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureAngolaPrimaryStructure"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"], branchId);
        const afterSections = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].section.count({
            where: {
                branchId
            }
        });
        const afterOptions = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].option.count({
            where: {
                branchId
            }
        });
        sectionsCreated += Math.max(0, afterSections - beforeSections);
        optionsCreated += Math.max(0, afterOptions - beforeOptions);
        for (const level of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_PRIMARY_FIRST_CYCLE_LEVELS"]){
            const result = await upsertClasseRow({
                branchId,
                typebranch: "PRIMAIRE",
                educationSystem,
                level,
                optionId: option.id,
                optionName: null,
                cycle: "PRIMAIRE"
            });
            if (result === "created") created += 1;
            else skipped += 1;
        }
    }
    if (!cycles.includes("SECONDAIRE")) {
        return {
            branchId,
            created,
            skipped,
            sectionsCreated,
            optionsCreated
        };
    }
    const beforeSections = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].section.count({
        where: {
            branchId
        }
    });
    const beforeOptions = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].option.count({
        where: {
            branchId
        }
    });
    const angola = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$bootstrap$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureAngolaSecondaryStructure"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"], branchId);
    const afterSections = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].section.count({
        where: {
            branchId
        }
    });
    const afterOptions = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].option.count({
        where: {
            branchId
        }
    });
    sectionsCreated += Math.max(0, afterSections - beforeSections);
    optionsCreated += Math.max(0, afterOptions - beforeOptions);
    for (const level of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_FIRST_CYCLE_LEVELS"]){
        const result = await upsertClasseRow({
            branchId,
            typebranch: "SECONDAIRE",
            educationSystem,
            level,
            optionId: angola.option.id,
            optionName: null,
            cycle: "SECONDAIRE"
        });
        if (result === "created") created += 1;
        else skipped += 1;
    }
    const secondCycleLevels = [
        ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_SECOND_CYCLE_LEVELS"],
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_REDUCED_LEVEL"]
    ];
    for (const level of secondCycleLevels){
        const result = await upsertClasseRow({
            branchId,
            typebranch: "SECONDAIRE",
            educationSystem,
            level,
            optionId: angola.elect.id,
            optionName: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_ELECT_OPTION_NAME"],
            optionAbbrev: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ANGOLA_ELECT_OPTION_ABBREV"],
            cycle: "SECONDAIRE"
        });
        if (result === "created") created += 1;
        else skipped += 1;
    }
    return {
        branchId,
        created,
        skipped,
        sectionsCreated,
        optionsCreated
    };
}
async function upsertClassCatalogForBranch(branchId, options = {}) {
    const branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findUnique({
        where: {
            id: branchId
        },
        select: {
            id: true,
            typebranch: true,
            educationSystem: true,
            cycles: {
                where: {
                    isActive: true
                },
                select: {
                    cycle: true,
                    isActive: true,
                    sortOrder: true
                }
            }
        }
    });
    if (!branch) {
        throw new Error("Branche introuvable");
    }
    const cycles = (options.cycles?.length ? options.cycles : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBranchCycles"])(branch)).filter((cycle)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isSchoolCycle"])(cycle) || cycle === branch.typebranch);
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeEducationSystem"])(branch.educationSystem) === "ANGOLAIS") {
        return upsertAngolaClassCatalog(branchId, cycles);
    }
    const importAll = options.importSectionsAndOptions ?? cycles.includes("SECONDAIRE");
    let created = 0;
    let skipped = 0;
    let sectionsCreated = 0;
    let optionsCreated = 0;
    if (cycles.includes("MATERNELLE")) {
        const maternelle = await upsertMaternelleClasses(branchId);
        created += maternelle.created;
        skipped += maternelle.skipped;
    }
    if (cycles.includes("PRIMAIRE")) {
        const { optionsByLevel } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$primary$2d$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensurePrimaryAcademicStructure"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"], branchId);
        for (const level of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PRIMARY_CLASS_LEVELS"]){
            const option = optionsByLevel[level];
            const result = await upsertClasseRow({
                branchId,
                typebranch: "PRIMAIRE",
                level,
                optionId: option.id,
                optionName: null,
                cycle: "PRIMAIRE"
            });
            if (result === "created") created += 1;
            else skipped += 1;
        }
    }
    if (!cycles.includes("SECONDAIRE")) {
        return {
            branchId,
            created,
            skipped,
            sectionsCreated,
            optionsCreated
        };
    }
    if (importAll) {
        for (const section of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CLASS_CATALOG_SECTIONS"]){
            const s = await ensureSection(branchId, section.codeSection, section.nameSection);
            if (s.created) sectionsCreated += 1;
            for (const opt of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CLASS_CATALOG_OPTIONS"].filter((o)=>o.sectionCode === section.codeSection)){
                const o = await ensureOption(branchId, s.id, opt.codeOption, opt.nameOption);
                if (o.created) optionsCreated += 1;
            }
        }
    }
    const cteb = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$secondary$2d$cteb$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureSecondaryCtebStructure"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"], branchId);
    if (cteb.sectionCreated) sectionsCreated += 1;
    if (cteb.optionCreated) optionsCreated += 1;
    const ctebOptMeta = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCatalogOptionByCode"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CTEB_OPTION_CODE"]);
    for (const level of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SECONDARY_CTEB_LEVELS"]){
        const result = await upsertClasseRow({
            branchId,
            typebranch: "SECONDAIRE",
            level,
            optionId: cteb.option.id,
            optionName: ctebOptMeta.nameOption,
            optionAbbrev: ctebOptMeta.abbrev,
            cycle: "SECONDAIRE"
        });
        if (result === "created") created += 1;
        else skipped += 1;
    }
    const activeOptions = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].option.findMany({
        where: {
            branchId,
            statusOption: {
                not: false
            },
            cycle: "SECONDAIRE",
            codeOption: {
                not: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CTEB_OPTION_CODE"]
            },
            NOT: {
                nameOption: ctebOptMeta.nameOption
            }
        },
        select: {
            id: true,
            nameOption: true,
            codeOption: true,
            section: {
                select: {
                    codeSection: true
                }
            }
        }
    });
    for (const opt of activeOptions){
        if (opt.section?.codeSection === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CTEB_SECTION_CODE"]) continue;
        const abbrev = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCatalogOptionByCode"])(opt.codeOption)?.abbrev || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCatalogAbbrevForOptionName"])(opt.nameOption) || undefined;
        for (const level of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SECONDARY_HUMANITES_LEVELS"]){
            const result = await upsertClasseRow({
                branchId,
                typebranch: "SECONDAIRE",
                level,
                optionId: opt.id,
                optionName: opt.nameOption,
                optionAbbrev: abbrev,
                cycle: "SECONDAIRE"
            });
            if (result === "created") created += 1;
            else skipped += 1;
        }
    }
    return {
        branchId,
        created,
        skipped,
        sectionsCreated,
        optionsCreated
    };
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/purge-branch-person.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "archiveUserEmailIfNoBranch",
    ()=>archiveUserEmailIfNoBranch,
    "deleteBranchMemberAndOrphanUser",
    ()=>deleteBranchMemberAndOrphanUser,
    "purgeOrganizationMemberProfiles",
    ()=>purgeOrganizationMemberProfiles,
    "purgeParentPermanently",
    ()=>purgeParentPermanently,
    "purgePersonnelPermanently",
    ()=>purgePersonnelPermanently,
    "purgeStudentPermanently",
    ()=>purgeStudentPermanently,
    "purgeTeacherPermanently",
    ()=>purgeTeacherPermanently,
    "removeBranchMemberKeepOrg",
    ()=>removeBranchMemberKeepOrg,
    "restoreUserEmailIfArchived",
    ()=>restoreUserEmailIfArchived
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
async function deleteEnrollmentFinancials(tx, enrollmentIds) {
    if (enrollmentIds.length === 0) return;
    const payments = await tx.familyPayment.findMany({
        where: {
            classEnrollmentId: {
                in: enrollmentIds
            }
        },
        select: {
            id: true,
            batchId: true
        }
    });
    const paymentIds = payments.map((payment)=>payment.id);
    const batchIds = [
        ...new Set(payments.map((payment)=>payment.batchId).filter((id)=>id != null))
    ];
    if (paymentIds.length > 0) {
        await tx.paymentAllocation.deleteMany({
            where: {
                familyPaymentId: {
                    in: paymentIds
                }
            }
        });
        await tx.mobileMoneyTransaction.deleteMany({
            where: {
                paymentId: {
                    in: paymentIds
                }
            }
        });
        await tx.paymentEvent.deleteMany({
            where: {
                paymentId: {
                    in: paymentIds
                }
            }
        });
        await tx.familyPayment.deleteMany({
            where: {
                id: {
                    in: paymentIds
                }
            }
        });
    }
    if (batchIds.length > 0) {
        await tx.paymentBatch.deleteMany({
            where: {
                id: {
                    in: batchIds
                },
                payments: {
                    none: {}
                }
            }
        });
    }
    const invoices = await tx.invoice.findMany({
        where: {
            enrollmentId: {
                in: enrollmentIds
            }
        },
        select: {
            id: true
        }
    });
    const invoiceIds = invoices.map((invoice)=>invoice.id);
    if (invoiceIds.length > 0) {
        await tx.paymentAllocation.deleteMany({
            where: {
                invoiceId: {
                    in: invoiceIds
                }
            }
        });
        await tx.invoice.deleteMany({
            where: {
                id: {
                    in: invoiceIds
                }
            }
        });
    }
    await tx.classEnrollment.deleteMany({
        where: {
            id: {
                in: enrollmentIds
            }
        }
    });
}
async function deleteTeachingTree(tx, teachingIds) {
    if (teachingIds.length === 0) return;
    const sessions = await tx.attendanceSession.findMany({
        where: {
            teachingId: {
                in: teachingIds
            }
        },
        select: {
            id: true
        }
    });
    const sessionIds = sessions.map((session)=>session.id);
    if (sessionIds.length > 0) {
        await tx.absenceCase.deleteMany({
            where: {
                sessionId: {
                    in: sessionIds
                }
            }
        });
        await tx.studentAttendance.deleteMany({
            where: {
                sessionId: {
                    in: sessionIds
                }
            }
        });
        await tx.teacherAttendance.deleteMany({
            where: {
                sessionId: {
                    in: sessionIds
                }
            }
        });
        await tx.attendanceSession.deleteMany({
            where: {
                id: {
                    in: sessionIds
                }
            }
        });
    }
    await tx.schedule.deleteMany({
        where: {
            teachingId: {
                in: teachingIds
            }
        }
    });
    await tx.calendarEvent.deleteMany({
        where: {
            teachingId: {
                in: teachingIds
            }
        }
    });
    await tx.fiche.deleteMany({
        where: {
            lessonId: {
                in: teachingIds
            }
        }
    });
    await tx.teaching.deleteMany({
        where: {
            id: {
                in: teachingIds
            }
        }
    });
}
async function finishProfileRemoval(tx, branchMemberId) {
    const remaining = await tx.branchMember.findUnique({
        where: {
            id: branchMemberId
        },
        select: {
            _count: {
                select: {
                    student: true,
                    teacher: true,
                    personel: true,
                    parent: true
                }
            }
        }
    });
    if (!remaining) return;
    const leftover = remaining._count.student + remaining._count.teacher + remaining._count.personel + remaining._count.parent;
    if (leftover > 0) return;
    await removeBranchMemberKeepOrg(tx, branchMemberId);
}
async function archiveUserEmailIfNoBranch(tx, userId) {
    const remainingCount = await tx.branchMember.count({
        where: {
            member: {
                userId
            }
        }
    });
    if (remainingCount > 0) return;
    const user = await tx.user.findUnique({
        where: {
            id: userId
        },
        select: {
            id: true,
            email: true,
            archivedEmail: true
        }
    });
    if (!user || !user.email) return;
    if (!user.email.startsWith("archived.")) {
        const originalEmail = user.archivedEmail || user.email;
        const defaultArchivedAddress = `archived.${originalEmail}`;
        const collision = await tx.user.findFirst({
            where: {
                email: defaultArchivedAddress,
                id: {
                    not: user.id
                }
            },
            select: {
                id: true
            }
        });
        // The first archived address follows the documented format. A suffix keeps
        // it unique if the same email has since been assigned and archived again.
        const archivedAddress = collision ? `archived.${user.id}.${originalEmail}` : defaultArchivedAddress;
        await tx.user.update({
            where: {
                id: user.id
            },
            data: {
                email: archivedAddress,
                archivedEmail: originalEmail
            }
        });
        await tx.account.updateMany({
            where: {
                userId: user.id,
                providerId: "credential",
                accountId: user.email
            },
            data: {
                accountId: archivedAddress
            }
        });
    }
}
async function restoreUserEmailIfArchived(tx, userId, newEmailInput) {
    const user = await tx.user.findUnique({
        where: {
            id: userId
        },
        select: {
            id: true,
            email: true,
            archivedEmail: true
        }
    });
    if (!user) return;
    let targetEmail = newEmailInput?.trim().toLowerCase();
    if (!targetEmail) {
        if (user.archivedEmail) {
            targetEmail = user.archivedEmail.trim().toLowerCase();
        } else if (user.email && user.email.startsWith("archived.")) {
            targetEmail = user.email.replace(/^archived\./, "").trim().toLowerCase();
        }
    }
    if (targetEmail) {
        const previousEmail = user.email;
        await tx.user.update({
            where: {
                id: userId
            },
            data: {
                email: targetEmail,
                archivedEmail: null
            }
        });
        if (previousEmail && previousEmail !== targetEmail) {
            await tx.account.updateMany({
                where: {
                    userId,
                    providerId: "credential",
                    accountId: previousEmail
                },
                data: {
                    accountId: targetEmail
                }
            });
        }
    }
}
async function removeBranchMemberKeepOrg(tx, branchMemberId) {
    const branchMember = await tx.branchMember.findUnique({
        where: {
            id: branchMemberId
        },
        select: {
            id: true,
            member: {
                select: {
                    userId: true
                }
            }
        }
    });
    if (!branchMember) return;
    await tx.schedule.updateMany({
        where: {
            createdBy: branchMember.id
        },
        data: {
            createdBy: null
        }
    });
    const userId = branchMember.member?.userId;
    await tx.branchMember.delete({
        where: {
            id: branchMember.id
        }
    });
    if (userId) {
        await archiveUserEmailIfNoBranch(tx, userId);
    }
}
async function deleteBranchMemberAndOrphanUser(tx, branchMemberId) {
    const branchMember = await tx.branchMember.findUnique({
        where: {
            id: branchMemberId
        },
        select: {
            id: true,
            memberId: true,
            member: {
                select: {
                    userId: true
                }
            }
        }
    });
    if (!branchMember) return;
    await removeBranchMemberKeepOrg(tx, branchMember.id);
    const remainingBranchMembers = await tx.branchMember.count({
        where: {
            memberId: branchMember.memberId
        }
    });
    if (remainingBranchMembers > 0) return;
    await tx.member.delete({
        where: {
            id: branchMember.memberId
        }
    });
    const remainingMembers = await tx.member.count({
        where: {
            userId: branchMember.member.userId
        }
    });
    if (remainingMembers > 0) return;
    await tx.user.delete({
        where: {
            id: branchMember.member.userId
        }
    });
}
async function purgeStudentPermanently(params) {
    const student = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].student.findUnique({
        where: {
            id: params.studentId
        },
        include: {
            branchMember: {
                include: {
                    member: {
                        include: {
                            user: {
                                select: {
                                    id: true
                                }
                            }
                        }
                    }
                }
            }
        }
    });
    if (!student) {
        return {
            ok: false,
            message: "Élève introuvable"
        };
    }
    const linkedInBranch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].studentBranchLink.findFirst({
        where: {
            studentId: student.id,
            targetBranchId: params.branchId,
            isActive: true
        },
        select: {
            id: true
        }
    });
    if (linkedInBranch && !params.force) {
        return {
            ok: false,
            message: "Élève importé : désactivez le lien depuis cette branche (archivage), la suppression définitive se fait dans la branche d'origine."
        };
    }
    if (student.branchMember.branchId !== params.branchId && !params.force) {
        return {
            ok: false,
            message: "Élève introuvable dans cette branche"
        };
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
        const enrollments = await tx.classEnrollment.findMany({
            where: {
                studentId: student.id
            },
            select: {
                id: true
            }
        });
        await deleteEnrollmentFinancials(tx, enrollments.map((enrollment)=>enrollment.id));
        await tx.absenceCase.deleteMany({
            where: {
                studentId: student.id
            }
        });
        await tx.studentAttendance.deleteMany({
            where: {
                studentId: student.id
            }
        });
        await tx.studentGrade.deleteMany({
            where: {
                studentId: student.id
            }
        });
        await tx.onlineSubmission.deleteMany({
            where: {
                studentId: student.id
            }
        });
        await tx.issuedDocument.deleteMany({
            where: {
                studentId: student.id
            }
        });
        await tx.studentBranchLink.deleteMany({
            where: {
                studentId: student.id
            }
        });
        await tx.registrationRequest.updateMany({
            where: {
                studentId: student.id
            },
            data: {
                studentId: null
            }
        });
        const branchMemberId = student.branchMemberId;
        await tx.student.delete({
            where: {
                id: student.id
            }
        });
        await finishProfileRemoval(tx, branchMemberId);
    });
    return {
        ok: true,
        message: "Élève supprimé définitivement, avec les inscriptions, paiements, présences et notes liés."
    };
}
async function purgeTeacherPermanently(params) {
    const teacher = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacher.findFirst({
        where: {
            id: params.teacherId,
            branchMember: {
                branchId: params.branchId
            }
        },
        include: {
            branchMember: {
                include: {
                    member: {
                        include: {
                            user: {
                                select: {
                                    id: true
                                }
                            }
                        }
                    }
                }
            },
            teaching: {
                select: {
                    id: true
                }
            }
        }
    });
    if (!teacher?.branchMember) {
        return {
            ok: false,
            message: "Enseignant introuvable"
        };
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
        await tx.attendanceSession.updateMany({
            where: {
                validatedByTeacherId: teacher.id
            },
            data: {
                validatedByTeacherId: null
            }
        });
        await tx.absenceCase.deleteMany({
            where: {
                teacherId: teacher.id
            }
        });
        await tx.teacherAttendance.deleteMany({
            where: {
                teacherId: teacher.id
            }
        });
        await deleteTeachingTree(tx, teacher.teaching.map((teaching)=>teaching.id));
        await tx.fiche.deleteMany({
            where: {
                teacherId: teacher.id
            }
        });
        await tx.onlineAssignment.deleteMany({
            where: {
                teacherId: teacher.id
            }
        });
        await tx.jobApplication.updateMany({
            where: {
                teacherId: teacher.id
            },
            data: {
                teacherId: null
            }
        });
        const branchMemberId = teacher.branchMemberId;
        await tx.teacher.delete({
            where: {
                id: teacher.id
            }
        });
        await finishProfileRemoval(tx, branchMemberId);
    });
    return {
        ok: true,
        message: "Enseignant supprimé définitivement, avec les cours, pointages, fiches et affectations liés."
    };
}
async function purgePersonnelPermanently(params) {
    const personnel = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].personnel.findFirst({
        where: {
            id: params.personnelId,
            branchMember: {
                branchId: params.branchId
            }
        },
        include: {
            branchMember: {
                include: {
                    member: {
                        include: {
                            user: {
                                select: {
                                    id: true
                                }
                            }
                        }
                    }
                }
            }
        }
    });
    if (!personnel?.branchMember) {
        return {
            ok: false,
            message: "Personnel introuvable"
        };
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
        await tx.absenceCase.deleteMany({
            where: {
                personnelId: personnel.id
            }
        });
        await tx.personnelAttendance.deleteMany({
            where: {
                personnelId: personnel.id
            }
        });
        await tx.jobApplication.updateMany({
            where: {
                personnelId: personnel.id
            },
            data: {
                personnelId: null
            }
        });
        const branchMemberId = personnel.branchMemberId;
        await tx.personnel.delete({
            where: {
                id: personnel.id
            }
        });
        await finishProfileRemoval(tx, branchMemberId);
    });
    return {
        ok: true,
        message: "Personnel supprimé définitivement, avec les présences et pointages liés."
    };
}
async function purgeParentPermanently(params) {
    const parent = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].parent.findFirst({
        where: {
            id: params.parentId,
            branchMember: {
                branchId: params.branchId
            }
        },
        include: {
            branchMember: {
                include: {
                    member: {
                        include: {
                            user: {
                                select: {
                                    id: true
                                }
                            }
                        }
                    }
                }
            },
            _count: {
                select: {
                    students: true
                }
            }
        }
    });
    if (!parent?.branchMember) {
        return {
            ok: false,
            message: "Parent introuvable"
        };
    }
    const children = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].student.findMany({
        where: {
            parentId: parent.id
        },
        select: {
            id: true,
            branchMember: {
                select: {
                    branchId: true
                }
            }
        }
    });
    for (const child of children){
        const childResult = await purgeStudentPermanently({
            studentId: child.id,
            branchId: child.branchMember.branchId,
            force: true
        });
        if (!childResult.ok) return childResult;
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
        const payments = await tx.familyPayment.findMany({
            where: {
                parentId: parent.id
            },
            select: {
                id: true
            }
        });
        const paymentIds = payments.map((payment)=>payment.id);
        if (paymentIds.length > 0) {
            await tx.paymentAllocation.deleteMany({
                where: {
                    familyPaymentId: {
                        in: paymentIds
                    }
                }
            });
            await tx.mobileMoneyTransaction.deleteMany({
                where: {
                    paymentId: {
                        in: paymentIds
                    }
                }
            });
            await tx.paymentEvent.deleteMany({
                where: {
                    paymentId: {
                        in: paymentIds
                    }
                }
            });
            await tx.familyPayment.deleteMany({
                where: {
                    id: {
                        in: paymentIds
                    }
                }
            });
        }
        await tx.paymentBatch.deleteMany({
            where: {
                parentId: parent.id
            }
        });
        await tx.discountRule.deleteMany({
            where: {
                parentId: parent.id
            }
        });
        await tx.parentFeedback.deleteMany({
            where: {
                parentId: parent.id
            }
        });
        const branchMemberId = parent.branchMemberId;
        await tx.parent.delete({
            where: {
                id: parent.id
            }
        });
        await finishProfileRemoval(tx, branchMemberId);
    });
    return {
        ok: true,
        message: "Tuteur supprimé définitivement, avec les enfants liés et toutes les données (paiements, inscriptions…)."
    };
}
async function purgeOrganizationMemberProfiles(params) {
    const branchMembers = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.findMany({
        where: {
            memberId: params.memberId,
            branch: {
                organizationId: params.organizationId
            }
        },
        select: {
            branchId: true,
            student: {
                select: {
                    id: true
                }
            },
            teacher: {
                select: {
                    id: true
                }
            },
            personel: {
                select: {
                    id: true
                }
            },
            parent: {
                select: {
                    id: true
                }
            }
        }
    });
    for (const row of branchMembers){
        for (const student of row.student){
            const result = await purgeStudentPermanently({
                studentId: student.id,
                branchId: row.branchId,
                force: true
            });
            if (!result.ok) return result;
        }
    }
    for (const row of branchMembers){
        for (const parent of row.parent){
            const result = await purgeParentPermanently({
                parentId: parent.id,
                branchId: row.branchId
            });
            if (!result.ok) return result;
        }
    }
    for (const row of branchMembers){
        for (const teacher of row.teacher){
            const result = await purgeTeacherPermanently({
                teacherId: teacher.id,
                branchId: row.branchId
            });
            if (!result.ok) return result;
        }
    }
    for (const row of branchMembers){
        for (const personnel of row.personel){
            const result = await purgePersonnelPermanently({
                personnelId: personnel.id,
                branchId: row.branchId
            });
            if (!result.ok) return result;
        }
    }
    return {
        ok: true
    };
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/purge-branch.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "purgeBranchCompletely",
    ()=>purgeBranchCompletely
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$purge$2d$branch$2d$person$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/purge-branch-person.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$purge$2d$branch$2d$person$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$purge$2d$branch$2d$person$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
async function purgeBranchCompletely(tx, branchId) {
    await tx.session.updateMany({
        where: {
            activeBranchId: branchId
        },
        data: {
            activeBranchId: null
        }
    });
    await tx.platformSupportEscalation.updateMany({
        where: {
            branchId
        },
        data: {
            branchId: null
        }
    });
    const payments = await tx.familyPayment.findMany({
        where: {
            branchId
        },
        select: {
            id: true
        }
    });
    const paymentIds = payments.map((payment)=>payment.id);
    await tx.paymentAllocation.deleteMany({
        where: {
            branchId
        }
    });
    if (paymentIds.length > 0) {
        await tx.mobileMoneyTransaction.deleteMany({
            where: {
                paymentId: {
                    in: paymentIds
                }
            }
        });
        await tx.paymentEvent.deleteMany({
            where: {
                paymentId: {
                    in: paymentIds
                }
            }
        });
        await tx.familyPayment.deleteMany({
            where: {
                id: {
                    in: paymentIds
                }
            }
        });
    }
    await tx.mobileMoneyTransaction.deleteMany({
        where: {
            branchId
        }
    });
    await tx.paymentEvent.deleteMany({
        where: {
            branchId
        }
    });
    await tx.invoice.deleteMany({
        where: {
            branchId
        }
    });
    await tx.paymentBatch.deleteMany({
        where: {
            branchId
        }
    });
    await tx.cashierExpense.deleteMany({
        where: {
            branchId
        }
    });
    await tx.cashierOpeningBalance.deleteMany({
        where: {
            branchId
        }
    });
    await tx.discountRule.deleteMany({
        where: {
            branchId
        }
    });
    await tx.transaction.deleteMany({
        where: {
            branchId
        }
    });
    await tx.appNotification.deleteMany({
        where: {
            branchId
        }
    });
    await tx.absenceCase.deleteMany({
        where: {
            branchId
        }
    });
    await tx.fiche.updateMany({
        where: {
            branchId,
            onlineAssignmentId: {
                not: null
            }
        },
        data: {
            onlineAssignmentId: null
        }
    });
    await tx.onlineAssignment.deleteMany({
        where: {
            branchId
        }
    });
    await tx.studentGrade.deleteMany({
        where: {
            branchId
        }
    });
    await tx.issuedDocument.deleteMany({
        where: {
            branchId
        }
    });
    await tx.studentAttendance.deleteMany({
        where: {
            branchId
        }
    });
    await tx.teacherAttendance.deleteMany({
        where: {
            branchId
        }
    });
    await tx.personnelAttendance.deleteMany({
        where: {
            branchId
        }
    });
    await tx.attendanceSession.deleteMany({
        where: {
            branchId
        }
    });
    await tx.parentFeedback.deleteMany({
        where: {
            branchId
        }
    });
    const teachings = await tx.teaching.findMany({
        where: {
            branchId
        },
        select: {
            id: true
        }
    });
    const teachingIds = teachings.map((teaching)=>teaching.id);
    if (teachingIds.length > 0) {
        await tx.schedule.deleteMany({
            where: {
                teachingId: {
                    in: teachingIds
                }
            }
        });
    }
    await tx.calendarEvent.deleteMany({
        where: {
            branchId
        }
    });
    await tx.fiche.deleteMany({
        where: {
            branchId
        }
    });
    await tx.teaching.deleteMany({
        where: {
            branchId
        }
    });
    await tx.periodResultLock.deleteMany({
        where: {
            branchId
        }
    });
    await tx.classEnrollment.deleteMany({
        where: {
            branchId
        }
    });
    await tx.registrationRequest.deleteMany({
        where: {
            branchId
        }
    });
    await tx.branchRegistrationInfo.deleteMany({
        where: {
            branchId
        }
    });
    await tx.jobApplication.deleteMany({
        where: {
            branchId
        }
    });
    await tx.studentBranchLink.deleteMany({
        where: {
            OR: [
                {
                    targetBranchId: branchId
                },
                {
                    sourceBranchId: branchId
                }
            ]
        }
    });
    await tx.coursOptionPonderation.deleteMany({
        where: {
            branchId
        }
    });
    await tx.frais.deleteMany({
        where: {
            branchId
        }
    });
    await tx.classe.deleteMany({
        where: {
            branchId
        }
    });
    await tx.option.deleteMany({
        where: {
            branchId
        }
    });
    await tx.section.deleteMany({
        where: {
            branchId
        }
    });
    await tx.period.deleteMany({
        where: {
            branchId
        }
    });
    await tx.semester.deleteMany({
        where: {
            branchId
        }
    });
    await tx.cours.deleteMany({
        where: {
            branchId
        }
    });
    await tx.schoolYear.deleteMany({
        where: {
            branchId
        }
    });
    await tx.typeFrais.deleteMany({
        where: {
            branchId
        }
    });
    await tx.creneau.deleteMany({
        where: {
            branchId
        }
    });
    await tx.eventType.deleteMany({
        where: {
            branchId
        }
    });
    await tx.branchPrimaryDomain.deleteMany({
        where: {
            branchId
        }
    });
    await tx.branchCycle.deleteMany({
        where: {
            branchId
        }
    });
    await tx.branchInvitation.deleteMany({
        where: {
            branchId
        }
    });
    await tx.libraryBook.deleteMany({
        where: {
            branchId
        }
    });
    await tx.partnaire.deleteMany({
        where: {
            branchId
        }
    });
    await tx.organizationSupportBranchScope.deleteMany({
        where: {
            branchId
        }
    });
    const branchMembers = await tx.branchMember.findMany({
        where: {
            branchId
        },
        select: {
            id: true
        }
    });
    const memberIds = branchMembers.map((member)=>member.id);
    if (memberIds.length > 0) {
        await tx.schedule.deleteMany({
            where: {
                createdBy: {
                    in: memberIds
                }
            }
        });
    }
    await tx.student.deleteMany({
        where: {
            branchMember: {
                branchId
            }
        }
    });
    await tx.teacher.deleteMany({
        where: {
            branchMember: {
                branchId
            }
        }
    });
    await tx.personnel.deleteMany({
        where: {
            branchMember: {
                branchId
            }
        }
    });
    await tx.parent.deleteMany({
        where: {
            branchMember: {
                branchId
            }
        }
    });
    for (const member of branchMembers){
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$purge$2d$branch$2d$person$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["deleteBranchMemberAndOrphanUser"])(tx, member.id);
    }
    await tx.branch.delete({
        where: {
            id: branchId
        }
    });
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/branch-form-values.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEFAULT_BRANCH_ATTENDANCE_RADIUS",
    ()=>DEFAULT_BRANCH_ATTENDANCE_RADIUS,
    "DEFAULT_BRANCH_LATITUDE",
    ()=>DEFAULT_BRANCH_LATITUDE,
    "DEFAULT_BRANCH_LONGITUDE",
    ()=>DEFAULT_BRANCH_LONGITUDE,
    "isPinnedBranchGeo",
    ()=>isPinnedBranchGeo,
    "normalizeBranchImages",
    ()=>normalizeBranchImages,
    "toBranchFormValues",
    ()=>toBranchFormValues
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-capabilities.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cycle.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/education-system.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schemas$2f$extended$2d$branch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/schemas/extended-branch.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upload$2d$paths$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/upload-paths.ts [app-rsc] (ecmascript)");
;
;
;
;
;
const DEFAULT_BRANCH_LATITUDE = -4.4419;
const DEFAULT_BRANCH_LONGITUDE = 15.2663;
const DEFAULT_BRANCH_ATTENDANCE_RADIUS = 50;
function isPinnedBranchGeo(latitude, longitude) {
    return typeof latitude === "number" && typeof longitude === "number" && Number.isFinite(latitude) && Number.isFinite(longitude);
}
function normalizeStoredImageName(value) {
    if (typeof value !== "string") return "";
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upload$2d$paths$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["storedUploadFileName"])(value);
}
function normalizeStoredImageList(value) {
    if (!Array.isArray(value)) return [];
    const seen = new Set();
    const result = [];
    for (const item of value){
        const name = normalizeStoredImageName(item);
        if (!name || seen.has(name)) continue;
        seen.add(name);
        result.push(name);
    }
    return result;
}
function normalizeBranchImages(value) {
    if (typeof value === "object" && value !== null && !Array.isArray(value)) {
        const image = value;
        return {
            logo: normalizeStoredImageName(image.logo),
            event: normalizeStoredImageList(image.event),
            gallery: normalizeStoredImageList(image.gallery),
            ecole: normalizeStoredImageList(image.ecole),
            video: normalizeStoredImageList(image.video)
        };
    }
    return {
        logo: "",
        event: [],
        gallery: [],
        ecole: [],
        video: []
    };
}
function clampNumber(value, fallback, min, max) {
    if (value == null || value === "") return fallback;
    const parsed = typeof value === "number" ? value : Number(value);
    if (!Number.isFinite(parsed)) return fallback;
    return Math.min(max, Math.max(min, parsed));
}
function toBranchFormValues(branch) {
    const parsedType = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schemas$2f$extended$2d$branch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["branchTypeSchema"].safeParse(branch.typebranch);
    const typebranch = parsedType.success ? parsedType.data : "SECONDAIRE";
    const schoolCycles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["schoolCyclesForBranchForm"])({
        typebranch,
        branchCycles: branch.cycles,
        classCycles: (branch.classes ?? []).map((row)=>row.cycle)
    });
    return {
        name: branch.name,
        description: branch.description ?? "",
        code: branch.code ?? "",
        image: normalizeBranchImages(branch.image),
        adresse: branch.adresse ?? "",
        note: branch.note ?? "",
        province: branch.province ?? "",
        ville: branch.ville ?? "",
        commune: branch.commune ?? "",
        pays: branch.pays?.trim() || "RDC",
        idnat: branch.idnat ?? "",
        tel: branch.tel ?? "",
        latitude: clampNumber(branch.latitude, DEFAULT_BRANCH_LATITUDE, -90, 90),
        longitude: clampNumber(branch.longitude, DEFAULT_BRANCH_LONGITUDE, -180, 180),
        attendanceRadius: Math.round(clampNumber(branch.attendanceRadius, DEFAULT_BRANCH_ATTENDANCE_RADIUS, 10, 10000)),
        typebranch,
        schoolCycles: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isExtendedBranch"])(typebranch) ? [] : schoolCycles,
        educationSystem: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isEducationSystem"])(branch.educationSystem) ? branch.educationSystem : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeEducationSystem"])(branch.educationSystem)
    };
}
}),
"[project]/lib/upload-file.server.ts [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ALLOWED_AUDIO_TYPES",
    ()=>ALLOWED_AUDIO_TYPES,
    "ALLOWED_DOCUMENT_TYPES",
    ()=>ALLOWED_DOCUMENT_TYPES,
    "ALLOWED_IMAGE_TYPES",
    ()=>ALLOWED_IMAGE_TYPES,
    "ALLOWED_VIDEO_TYPES",
    ()=>ALLOWED_VIDEO_TYPES,
    "LINUX_UPLOAD_DIRECTORY",
    ()=>LINUX_UPLOAD_DIRECTORY,
    "MAX_AUDIO_UPLOAD_BYTES",
    ()=>MAX_AUDIO_UPLOAD_BYTES,
    "MAX_DOCUMENT_UPLOAD_BYTES",
    ()=>MAX_DOCUMENT_UPLOAD_BYTES,
    "MAX_UPLOAD_BYTES",
    ()=>MAX_UPLOAD_BYTES,
    "MAX_VIDEO_UPLOAD_BYTES",
    ()=>MAX_VIDEO_UPLOAD_BYTES,
    "WINDOWS_UPLOAD_DIRECTORY",
    ()=>WINDOWS_UPLOAD_DIRECTORY,
    "ensureUploadInSharedDirectory",
    ()=>ensureUploadInSharedDirectory,
    "getUploadDirectory",
    ()=>getUploadDirectory,
    "listUploadDirectories",
    ()=>listUploadDirectories,
    "persistFileInUploadDirectory",
    ()=>persistFileInUploadDirectory,
    "platformUploadDirectory",
    ()=>platformUploadDirectory,
    "readUploadedFileBuffer",
    ()=>readUploadedFileBuffer,
    "safeUploadRelativePath",
    ()=>safeUploadRelativePath,
    "saveMessagingUpload",
    ()=>saveMessagingUpload,
    "saveUploadedAudio",
    ()=>saveUploadedAudio,
    "saveUploadedDocument",
    ()=>saveUploadedDocument,
    "saveUploadedFile",
    ()=>saveUploadedFile,
    "saveUploadedVideo",
    ()=>saveUploadedVideo,
    "uploadedFileExists",
    ()=>uploadedFileExists,
    "writeUploadBuffer",
    ()=>writeUploadBuffer
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs/promises [external] (fs/promises, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upload$2d$paths$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/upload-paths.ts [app-rsc] (ecmascript)");
;
;
;
;
;
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const MAX_DOCUMENT_UPLOAD_BYTES = 10 * 1024 * 1024;
const MAX_VIDEO_UPLOAD_BYTES = 50 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set([
    "image/png",
    "image/jpeg",
    "image/jpg",
    "image/webp"
]);
const ALLOWED_DOCUMENT_TYPES = new Set([
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
]);
const ALLOWED_VIDEO_TYPES = new Set([
    "video/mp4",
    "video/webm"
]);
const ALLOWED_AUDIO_TYPES = new Set([
    "audio/mpeg",
    "audio/mp3",
    "audio/mp4",
    "audio/m4a",
    "audio/aac",
    "audio/wav",
    "audio/webm",
    "audio/ogg",
    "audio/x-m4a",
    "audio/x-wav"
]);
const MAX_AUDIO_UPLOAD_BYTES = 15 * 1024 * 1024;
const EXTENSION_BY_MIME_TYPE = {
    "image/png": ".png",
    "image/jpeg": ".jpg",
    "image/jpg": ".jpg",
    "image/webp": ".webp",
    "application/pdf": ".pdf",
    "application/msword": ".doc",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
    "video/mp4": ".mp4",
    "video/webm": ".webm",
    "audio/mpeg": ".mp3",
    "audio/mp3": ".mp3",
    "audio/mp4": ".m4a",
    "audio/m4a": ".m4a",
    "audio/aac": ".aac",
    "audio/wav": ".wav",
    "audio/x-wav": ".wav",
    "audio/webm": ".webm",
    "audio/ogg": ".ogg",
    "audio/x-m4a": ".m4a"
};
const WINDOWS_UPLOAD_DIRECTORY = "C:\\eteyelo-uploads";
const LINUX_UPLOAD_DIRECTORY = "/var/www/eteyelo-uploads";
/** Lecture runtime (évite que Next inline UPLOAD_DIR au `next build`). */ function runtimeEnv(name) {
    const bag = process.env;
    return (bag[name] ?? "").trim();
}
function isWindowsDrivePath(value) {
    return /^[A-Za-z]:[\\/]/.test(value);
}
function publicUploadsDirectory() {
    return __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), "public", "uploads");
}
function addUniqueDir(dirs, value) {
    const trimmed = value?.trim();
    if (!trimmed) return;
    // Sur Linux, un chemin Windows (C:\…) n’est pas absolu → path.resolve le
    // colle sous cwd (/var/www/Eteyelo/C:\…). On ignore ces chemins hors win32.
    if (process.platform !== "win32" && isWindowsDrivePath(trimmed)) //TURBOPACK unreachable
    ;
    const resolved = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].resolve(trimmed);
    if (!dirs.includes(resolved)) dirs.push(resolved);
}
function platformUploadDirectory() {
    return ("TURBOPACK compile-time truthy", 1) ? WINDOWS_UPLOAD_DIRECTORY : "TURBOPACK unreachable";
}
function getUploadDirectory() {
    const configured = runtimeEnv("UPLOAD_DIR");
    if (configured) {
        if (process.platform === "win32" || !isWindowsDrivePath(configured)) {
            return __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].resolve(configured);
        }
    }
    return __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].resolve(platformUploadDirectory());
}
function listUploadDirectories() {
    const dirs = [];
    addUniqueDir(dirs, getUploadDirectory());
    if ("TURBOPACK compile-time truthy", 1) {
        addUniqueDir(dirs, WINDOWS_UPLOAD_DIRECTORY);
        addUniqueDir(dirs, "C:/eteyelo-uploads");
    } else //TURBOPACK unreachable
    ;
    addUniqueDir(dirs, runtimeEnv("UPLOAD_DIR"));
    addUniqueDir(dirs, publicUploadsDirectory());
    addUniqueDir(dirs, __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), "..", "public", "uploads"));
    addUniqueDir(dirs, __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), "..", "..", "public", "uploads"));
    addUniqueDir(dirs, __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), "eteyelo-uploads"));
    return dirs;
}
function isPathInsideDirectory(directory, filePath) {
    const relative = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].relative(__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].resolve(directory), __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].resolve(filePath));
    return relative !== "" && !relative.startsWith("..") && !__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].isAbsolute(relative);
}
function safeUploadRelativePath(fileName) {
    let decoded = fileName.trim();
    try {
        decoded = decodeURIComponent(decoded);
    } catch  {
    // déjà décodé
    }
    decoded = decoded.replace(/\\/g, "/");
    const parts = decoded.split("/").filter((part)=>part && part !== ".");
    if (parts.length === 0 || parts.some((part)=>part === ".." || part.includes("\0"))) {
        throw Object.assign(new Error("Nom de fichier invalide."), {
            code: "EINVAL"
        });
    }
    return __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(...parts);
}
async function readUploadedFileBuffer(fileName) {
    const relative = safeUploadRelativePath(fileName);
    let lastError;
    for (const directory of listUploadDirectories()){
        const fullPath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(directory, relative);
        if (!isPathInsideDirectory(directory, fullPath)) continue;
        try {
            return await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].readFile(fullPath);
        } catch (error) {
            const nodeError = error;
            if (nodeError.code !== "ENOENT") throw nodeError;
            lastError = nodeError;
        }
    }
    throw lastError ?? Object.assign(new Error("Fichier introuvable sur le disque."), {
        code: "ENOENT"
    });
}
async function mirrorUploadToPublicDirectory(relative, sourcePath) {
    const destination = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(publicUploadsDirectory(), relative);
    if (__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].resolve(destination) === __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].resolve(sourcePath)) return;
    try {
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].mkdir(__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].dirname(destination), {
            recursive: true
        });
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].copyFile(sourcePath, destination);
    } catch  {
    // repli facultatif — le fichier canonique reste dans eteyelo-uploads
    }
}
async function writeUploadBuffer(fileName, buffer) {
    const relative = safeUploadRelativePath(fileName);
    const uploadDirectory = getUploadDirectory();
    const filePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(uploadDirectory, relative);
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].mkdir(__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].dirname(filePath), {
        recursive: true
    });
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].writeFile(filePath, buffer);
    await mirrorUploadToPublicDirectory(relative, filePath);
    const storedName = relative.replace(/\\/g, "/");
    return {
        fileName: storedName,
        url: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upload$2d$paths$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["publicUploadPath"])(storedName)
    };
}
async function uploadedFileExists(storedName) {
    const fileName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upload$2d$paths$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["storedUploadFileName"])(storedName);
    if (!fileName) return false;
    let relative;
    try {
        relative = safeUploadRelativePath(fileName);
    } catch  {
        return false;
    }
    for (const directory of listUploadDirectories()){
        const fullPath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(directory, relative);
        if (!isPathInsideDirectory(directory, fullPath)) continue;
        try {
            await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].access(fullPath);
            return true;
        } catch  {
        // essayer le dossier suivant
        }
    }
    return false;
}
async function ensureUploadInSharedDirectory(storedName) {
    const fileName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upload$2d$paths$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["storedUploadFileName"])(storedName);
    if (!fileName) return;
    const destDir = getUploadDirectory();
    const destPath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(destDir, fileName);
    try {
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].access(destPath);
        return;
    } catch  {
    // pas encore dans le dossier partagé
    }
    const publicPath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(publicUploadsDirectory(), fileName);
    try {
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].access(publicPath);
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].mkdir(destDir, {
            recursive: true
        });
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].copyFile(publicPath, destPath);
    } catch  {
    // source absente — rien à copier
    }
}
/**
 * Nettoie le nom original du fichier.
 */ function sanitizeFileName(fileName) {
    const extension = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].extname(fileName);
    const nameWithoutExtension = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].basename(fileName, extension);
    const safeName = nameWithoutExtension.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    return safeName || "file";
}
function getFileExtension(file, kind = "image") {
    const extensionFromMimeType = EXTENSION_BY_MIME_TYPE[file.type];
    if (extensionFromMimeType) {
        return extensionFromMimeType;
    }
    const originalExtension = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].extname(file.name).toLowerCase();
    if (kind === "document") {
        return originalExtension || ".pdf";
    }
    if (kind === "video") {
        return originalExtension || ".mp4";
    }
    if (kind === "audio") {
        return originalExtension || ".m4a";
    }
    return originalExtension || ".jpg";
}
/**
 * Valide le fichier avant son enregistrement.
 */ function validateUploadedFile(file, options) {
    if (file.size === 0) {
        throw new Error("Le fichier est vide.");
    }
    const maxBytes = options.kind === "document" ? MAX_DOCUMENT_UPLOAD_BYTES : options.kind === "video" ? MAX_VIDEO_UPLOAD_BYTES : options.kind === "audio" ? MAX_AUDIO_UPLOAD_BYTES : MAX_UPLOAD_BYTES;
    if (file.size > maxBytes) {
        throw new Error(options.kind === "document" ? "Le fichier dépasse la taille maximale autorisée de 10 Mo." : options.kind === "video" ? "La vidéo dépasse la taille maximale autorisée de 50 Mo." : options.kind === "audio" ? "L'audio dépasse la taille maximale autorisée de 15 Mo." : "Le fichier dépasse la taille maximale autorisée de 5 Mo.");
    }
    const allowedTypes = options.kind === "document" ? ALLOWED_DOCUMENT_TYPES : options.kind === "video" ? ALLOWED_VIDEO_TYPES : options.kind === "audio" ? ALLOWED_AUDIO_TYPES : ALLOWED_IMAGE_TYPES;
    const mimeOk = allowedTypes.has(file.type);
    const ext = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].extname(file.name).toLowerCase();
    const videoExtOk = options.kind === "video" && (ext === ".mp4" || ext === ".webm");
    const audioExtOk = options.kind === "audio" && [
        ".mp3",
        ".m4a",
        ".aac",
        ".wav",
        ".webm",
        ".ogg",
        ".mp4"
    ].includes(ext);
    const imageExtOk = options.kind === "image" && (ext === ".png" || ext === ".jpg" || ext === ".jpeg" || ext === ".webp" || ext === ".gif");
    const documentExtOk = options.kind === "document" && (ext === ".pdf" || ext === ".doc" || ext === ".docx");
    // Windows / Flutter web : MIME parfois vide — accepter l’extension.
    if (!mimeOk && !(options.kind === "video" && !file.type && videoExtOk) && !(options.kind === "audio" && (!file.type || audioExtOk) && audioExtOk) && !(options.kind === "document" && !file.type && documentExtOk) && !(options.kind === "image" && !file.type && imageExtOk)) {
        throw new Error(options.kind === "document" ? "Format non autorisé. Utilisez PDF, DOC ou DOCX." : options.kind === "video" ? "Format vidéo non autorisé. Utilisez MP4 ou WEBM." : options.kind === "audio" ? "Format audio non autorisé. Utilisez MP3, M4A, WAV, OGG ou WEBM." : "Format d'image non autorisé. Utilisez PNG, JPG, JPEG ou WEBP.");
    }
}
async function saveUploadedFile(file) {
    return saveUploadedFileByKind(file, "image");
}
async function saveUploadedDocument(file) {
    return saveUploadedFileByKind(file, "document");
}
async function saveUploadedVideo(file) {
    return saveUploadedFileByKind(file, "video");
}
async function saveUploadedAudio(file) {
    return saveUploadedFileByKind(file, "audio");
}
async function saveUploadedFileByKind(file, kind) {
    validateUploadedFile(file, {
        kind
    });
    return writeUploadedFileToSharedDirectory(file, kind);
}
async function writeUploadedFileToSharedDirectory(file, kind) {
    const safeName = sanitizeFileName(file.name);
    const extension = getFileExtension(file, kind);
    const fileName = `${Date.now()}-${__TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].randomUUID()}-${safeName}${extension}`;
    const buffer = Buffer.from(await file.arrayBuffer());
    return writeUploadBuffer(fileName, buffer);
}
function extensionLooksLikeAudio(fileName) {
    const ext = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].extname(fileName).toLowerCase();
    return [
        ".mp3",
        ".m4a",
        ".aac",
        ".wav",
        ".webm",
        ".ogg",
        ".mp4"
    ].includes(ext);
}
function extensionLooksLikeDocument(fileName) {
    const ext = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].extname(fileName).toLowerCase();
    return [
        ".pdf",
        ".doc",
        ".docx"
    ].includes(ext);
}
async function saveMessagingUpload(file) {
    const mime = (file.type || "").toLowerCase();
    // Ne pas accepter image/* générique (ex. SVG) hors whitelist.
    if (ALLOWED_IMAGE_TYPES.has(mime)) {
        return saveUploadedFile(file);
    }
    if (ALLOWED_AUDIO_TYPES.has(mime) || mime.startsWith("audio/") && extensionLooksLikeAudio(file.name) || !mime && extensionLooksLikeAudio(file.name)) {
        return saveUploadedAudio(file);
    }
    if (ALLOWED_VIDEO_TYPES.has(mime) || mime.startsWith("video/") && (__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].extname(file.name).toLowerCase() === ".mp4" || __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].extname(file.name).toLowerCase() === ".webm")) {
        return saveUploadedVideo(file);
    }
    if (ALLOWED_DOCUMENT_TYPES.has(mime) || extensionLooksLikeDocument(file.name)) {
        return saveUploadedDocument(file);
    }
    // MIME vide + extension image (Flutter / Windows)
    const ext = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].extname(file.name).toLowerCase();
    if (!mime && [
        ".png",
        ".jpg",
        ".jpeg",
        ".webp",
        ".gif"
    ].includes(ext)) {
        return saveUploadedFile(file);
    }
    throw new Error("Format non autorisé. Utilisez une image, un PDF ou un audio.");
}
async function persistFileInUploadDirectory(file, kind = "image") {
    if (kind === "image" || ALLOWED_IMAGE_TYPES.has(file.type)) {
        return saveUploadedFile(file);
    }
    if (ALLOWED_DOCUMENT_TYPES.has(file.type)) {
        return saveUploadedDocument(file);
    }
    if (file.size === 0) {
        throw new Error("Le fichier est vide.");
    }
    if (file.size > MAX_DOCUMENT_UPLOAD_BYTES) {
        throw new Error("Le fichier dépasse la taille maximale autorisée de 10 Mo.");
    }
    return writeUploadedFileToSharedDirectory(file, "document");
}
}),
"[project]/lib/notifications/badge-counts.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "getNotificationBadgeCounts",
    ()=>getNotificationBadgeCounts,
    "requireNotificationContext",
    ()=>requireNotificationContext
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/client.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$internal$2f$prismaNamespace$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Prisma$3e$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/internal/prismaNamespace.ts [app-rsc] (ecmascript) <export * as Prisma>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/attendance-absence.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/require-branch-context.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
async function requireNotificationContext() {
    const context = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    const branchMember = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.findFirst({
        where: {
            branchId: context.branchId,
            member: {
                userId: context.userId,
                organizationId: context.organizationId
            }
        },
        select: {
            role: true
        }
    });
    const memberRole = branchMember?.role;
    return {
        ...context,
        memberRole,
        canSeeInscriptions: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canSeeInscriptionNotifications"])(context.session, memberRole),
        canSeeCandidatures: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canSeeCandidatureNotifications"])(context.session, memberRole)
    };
}
async function getNotificationBadgeCounts() {
    const { branchId, organizationId, userId, canSeeInscriptions, canSeeCandidatures } = await requireNotificationContext();
    const [registrationCount, jobCount, absenceCount, messagingCount, latestRows] = await Promise.all([
        canSeeInscriptions ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].$queryRaw(__TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$internal$2f$prismaNamespace$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Prisma$3e$__["Prisma"].sql`
            SELECT COUNT(*) AS count
            FROM "RegistrationRequest"
            WHERE "branchId" = ${branchId} AND "organizationId" = ${organizationId}
              AND "status" = 'PENDING'::"RegistrationRequestStatus"
          `) : Promise.resolve([
            {
                count: BigInt(0)
            }
        ]),
        canSeeCandidatures ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].jobApplication.count({
            where: {
                branchId,
                organizationId,
                status: {
                    in: [
                        "PENDING",
                        "REVIEWED"
                    ]
                }
            }
        }) : Promise.resolve(0),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["countUnreadAppNotifications"])({
            branchId,
            userId,
            organizationId
        }),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["countUnreadMessageNotifications"])({
            userId,
            organizationId
        }),
        // Dernières notifications non lues (messages de l'organisation + alertes
        // de la branche) : alimente les alertes navigateur / barre des tâches.
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].appNotification.findMany({
            where: {
                userId,
                readAt: null,
                createdAt: {
                    gte: new Date(Date.now() - 24 * 60 * 60 * 1000)
                },
                OR: [
                    {
                        type: "MESSAGE",
                        organizationId
                    },
                    {
                        type: {
                            not: "MESSAGE"
                        },
                        branchId
                    }
                ]
            },
            select: {
                id: true,
                type: true,
                title: true,
                body: true,
                href: true,
                conversationId: true,
                createdAt: true,
                gradeModificationRequest: {
                    select: {
                        requestedById: true
                    }
                }
            },
            orderBy: {
                createdAt: "desc"
            },
            take: 15
        })
    ]);
    const requestCount = Number(registrationCount[0]?.count ?? 0) + jobCount;
    const latest = latestRows.filter((row)=>row.type !== "GRADE_MODIFICATION_SUBMITTED" || row.gradeModificationRequest?.requestedById !== userId).map((row)=>({
            id: row.id,
            type: row.type,
            title: row.title,
            body: row.body,
            href: row.href,
            conversationId: row.conversationId,
            createdAt: row.createdAt.toISOString()
        }));
    return {
        count: requestCount + absenceCount,
        messagingCount,
        requestCount,
        latest
    };
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/actions/notification.actions.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

/* __next_internal_action_entry_do_not_use__ [{"7f14c79d8a940134b21115e170a9fe41126361d956":"deleteMyPayrollNotificationsAction","7f280df304ed50d791c1c8bb1bcb720bfdc9974bbf":"getNotificationCountAction","7f4b7d0e73d3f817e6aa95245f3ac6e5f4dc66776f":"getNotificationInboxAction","7f57b32fc617ee3ed9a78976a8bc461458082566db":"getNotificationRequestsAction","7f5ac3a9dbeb96cd8a6b5cfbe1e90ea5b5839fc406":"confirmNotificationRequestAction","7f5d13a868231936c9ee93cbaf1e1a147feb576c3a":"rejectNotificationRequestAction"},"",""] */ __turbopack_context__.s([
    "confirmNotificationRequestAction",
    ()=>confirmNotificationRequestAction,
    "deleteMyPayrollNotificationsAction",
    ()=>deleteMyPayrollNotificationsAction,
    "getNotificationCountAction",
    ()=>getNotificationCountAction,
    "getNotificationInboxAction",
    ()=>getNotificationInboxAction,
    "getNotificationRequestsAction",
    ()=>getNotificationRequestsAction,
    "rejectNotificationRequestAction",
    ()=>rejectNotificationRequestAction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-rsc] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/zsa.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notifications$2f$badge$2d$counts$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notifications/badge-counts.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/attendance-absence.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/client.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$internal$2f$prismaNamespace$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Prisma$3e$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/internal/prismaNamespace.ts [app-rsc] (ecmascript) <export * as Prisma>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notifications$2f$badge$2d$counts$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notifications$2f$badge$2d$counts$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
function toIso(value) {
    if (!value) return null;
    try {
        const date = value instanceof Date ? value : new Date(value);
        if (Number.isNaN(date.getTime())) return null;
        return date.toISOString();
    } catch  {
        return null;
    }
}
function personName(user) {
    if (!user) return "Utilisateur";
    return [
        user.prenom,
        user.name,
        user.postnom
    ].filter(Boolean).join(" ").trim() || user.name || "Utilisateur";
}
async function fetchLegacyNotificationItems(params) {
    const [registrations, jobApplications] = await Promise.all([
        params.canSeeInscriptions ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].$queryRaw(__TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$internal$2f$prismaNamespace$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Prisma$3e$__["Prisma"].sql`
          SELECT "id", "reference", "status"::text, "studentData", "guardiansData",
            "requestedLevel", "requestedOption", "photoUrl", "schoolYearId", "createdAt"
          FROM "RegistrationRequest"
          WHERE "branchId" = ${params.branchId} AND "organizationId" = ${params.organizationId}
            AND "status" IN ('PENDING'::"RegistrationRequestStatus", 'CONFIRMED'::"RegistrationRequestStatus")
          ORDER BY "createdAt" DESC LIMIT 20
        `) : Promise.resolve([]),
        params.canSeeCandidatures ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].jobApplication.findMany({
            where: {
                branchId: params.branchId,
                organizationId: params.organizationId,
                status: {
                    in: [
                        "PENDING",
                        "REVIEWED"
                    ]
                }
            },
            orderBy: {
                createdAt: "desc"
            },
            take: 20,
            select: {
                id: true,
                reference: true,
                status: true,
                applicationType: true,
                nom: true,
                postnom: true,
                prenom: true,
                photoUrl: true,
                desiredOrgRole: true,
                desiredSubjects: true,
                createdAt: true
            }
        }) : Promise.resolve([])
    ]);
    return {
        registrations,
        jobApplications: jobApplications
    };
}
const getNotificationRequestsAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].handler(async ()=>{
    const { branchId, organizationId, canSeeInscriptions, canSeeCandidatures } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notifications$2f$badge$2d$counts$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireNotificationContext"])();
    const legacy = await fetchLegacyNotificationItems({
        branchId,
        organizationId,
        canSeeInscriptions,
        canSeeCandidatures
    });
    return {
        ...legacy,
        canSeeInscriptions,
        canSeeCandidatures
    };
});
const getNotificationInboxAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].handler(async ()=>{
    const { branchId, organizationId, userId, canSeeInscriptions, canSeeCandidatures } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notifications$2f$badge$2d$counts$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireNotificationContext"])();
    const [legacy, unread] = await Promise.all([
        fetchLegacyNotificationItems({
            branchId,
            organizationId,
            canSeeInscriptions,
            canSeeCandidatures
        }),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["listUnreadAppNotifications"])({
            branchId,
            userId,
            organizationId
        })
    ]);
    const { registrations, jobApplications } = legacy;
    const notifications = unread.map((row)=>{
        const occurredOn = toIso(row.absenceCase?.occurredOn);
        return {
            id: row.id,
            type: row.type,
            title: row.title,
            body: row.body,
            createdAt: toIso(row.createdAt) ?? new Date(0).toISOString(),
            absenceCaseId: row.absenceCaseId,
            gradeModificationRequestId: row.gradeModificationRequestId,
            conversationId: row.conversationId,
            href: row.href,
            case: row.absenceCase && occurredOn ? {
                id: row.absenceCase.id,
                status: row.absenceCase.status,
                subjectType: row.absenceCase.subjectType,
                contextLabel: row.absenceCase.contextLabel,
                occurredOn,
                personName: personName(row.absenceCase.user),
                justification: row.absenceCase.justification,
                reviewComment: row.absenceCase.reviewComment,
                justifiedAt: toIso(row.absenceCase.justifiedAt),
                reviewedAt: toIso(row.absenceCase.reviewedAt)
            } : null
        };
    });
    return {
        registrations,
        jobApplications: jobApplications,
        notifications
    };
});
const getNotificationCountAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].handler(async ()=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notifications$2f$badge$2d$counts$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getNotificationBadgeCounts"])();
});
const confirmNotificationRequestAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    requestId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1)
})).handler(async ({ input })=>{
    const { branchId, organizationId, userId, canSeeInscriptions } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notifications$2f$badge$2d$counts$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireNotificationContext"])();
    if (!canSeeInscriptions) {
        throw new Error("Accès non autorisé aux demandes d'inscription.");
    }
    const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].$executeRaw(__TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$internal$2f$prismaNamespace$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Prisma$3e$__["Prisma"].sql`
      UPDATE "RegistrationRequest"
      SET "status" = 'CONFIRMED'::"RegistrationRequestStatus",
          "confirmedAt" = NOW(), "confirmedById" = ${userId}, "updatedAt" = NOW()
      WHERE "id" = ${input.requestId} AND "branchId" = ${branchId}
        AND "organizationId" = ${organizationId}
        AND "status" = 'PENDING'::"RegistrationRequestStatus"
    `);
    if (updated !== 1) {
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].$queryRaw(__TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$internal$2f$prismaNamespace$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Prisma$3e$__["Prisma"].sql`
        SELECT "id" FROM "RegistrationRequest"
        WHERE "id" = ${input.requestId} AND "branchId" = ${branchId}
          AND "organizationId" = ${organizationId}
          AND "status" = 'CONFIRMED'::"RegistrationRequestStatus" LIMIT 1
      `);
        if (!existing[0]) throw new Error("Cette demande n'est plus disponible.");
    }
    return {
        requestId: input.requestId
    };
});
const rejectNotificationRequestAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    requestId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1),
    reason: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().optional()
})).handler(async ({ input })=>{
    const { branchId, organizationId, canSeeInscriptions } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notifications$2f$badge$2d$counts$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireNotificationContext"])();
    if (!canSeeInscriptions) {
        throw new Error("Accès non autorisé aux demandes d'inscription.");
    }
    const reason = input.reason?.trim() || null;
    const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].$executeRaw(__TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$internal$2f$prismaNamespace$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Prisma$3e$__["Prisma"].sql`
      UPDATE "RegistrationRequest"
      SET "status" = 'REJECTED'::"RegistrationRequestStatus",
          "rejectedReason" = ${reason},
          "updatedAt" = NOW()
      WHERE "id" = ${input.requestId} AND "branchId" = ${branchId}
        AND "organizationId" = ${organizationId}
        AND "status" IN (
          'PENDING'::"RegistrationRequestStatus",
          'CONFIRMED'::"RegistrationRequestStatus"
        )
    `);
    if (updated !== 1) {
        throw new Error("Cette demande n'est plus disponible.");
    }
    return {
        requestId: input.requestId
    };
});
const PAYROLL_APP_NOTIFICATION_TYPES = [
    "PAYROLL",
    "PAYROLL_DEDUCTION"
];
const deleteMyPayrollNotificationsAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    notificationIds: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1)).max(200).optional(),
    all: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].boolean().optional()
})).handler(async ({ input })=>{
    const { branchId, userId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notifications$2f$badge$2d$counts$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireNotificationContext"])();
    const ids = input.notificationIds ?? [];
    if (!input.all && ids.length === 0) return {
        count: 0
    };
    const result = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].appNotification.deleteMany({
        where: {
            userId,
            branchId,
            type: {
                in: [
                    ...PAYROLL_APP_NOTIFICATION_TYPES
                ]
            },
            ...input.all ? {} : {
                id: {
                    in: ids
                }
            }
        }
    });
    return {
        count: result.count
    };
});
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getNotificationRequestsAction,
    getNotificationInboxAction,
    getNotificationCountAction,
    confirmNotificationRequestAction,
    rejectNotificationRequestAction,
    deleteMyPayrollNotificationsAction
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getNotificationRequestsAction, "7f57b32fc617ee3ed9a78976a8bc461458082566db", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getNotificationInboxAction, "7f4b7d0e73d3f817e6aa95245f3ac6e5f4dc66776f", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getNotificationCountAction, "7f280df304ed50d791c1c8bb1bcb720bfdc9974bbf", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(confirmNotificationRequestAction, "7f5ac3a9dbeb96cd8a6b5cfbe1e90ea5b5839fc406", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(rejectNotificationRequestAction, "7f5d13a868231936c9ee93cbaf1e1a147feb576c3a", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteMyPayrollNotificationsAction, "7f14c79d8a940134b21115e170a9fe41126361d956", null);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/actions/absence.actions.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

/* __next_internal_action_entry_do_not_use__ [{"7f5129997d06b488d2a9141c3f15435cef64a2017b":"ensureTeacherAttendanceAbsenceCaseAction","7f6ceef5388dce8596c52d3fca010002c316cd9825":"reviewAbsenceJustificationAction","7f6d1e57038eeb7342da100787c0d07055a64da837":"submitAbsenceJustificationAction","7f8467edcc8aca35c788b65659ae1402b4585731c4":"getAbsenceDashboardAction","7f957b1d7d1d0b2f5e5a5c781f0cbfbffe45d0e446":"getAbsenceCaseAction","7fe642b691ba3ba2ab339078e51e4c7230fd86c88a":"getAbsenceInboxAction","7ff810883b46032a0bbe202602e2abeb8270222a37":"markAbsenceNotificationReadAction","7ffc52bbb25dc74ef7fda6ce22dde5226db51dcdd1":"getStudentAbsenceCasesAction"},"",""] */ __turbopack_context__.s([
    "ensureTeacherAttendanceAbsenceCaseAction",
    ()=>ensureTeacherAttendanceAbsenceCaseAction,
    "getAbsenceCaseAction",
    ()=>getAbsenceCaseAction,
    "getAbsenceDashboardAction",
    ()=>getAbsenceDashboardAction,
    "getAbsenceInboxAction",
    ()=>getAbsenceInboxAction,
    "getStudentAbsenceCasesAction",
    ()=>getStudentAbsenceCasesAction,
    "markAbsenceNotificationReadAction",
    ()=>markAbsenceNotificationReadAction,
    "reviewAbsenceJustificationAction",
    ()=>reviewAbsenceJustificationAction,
    "submitAbsenceJustificationAction",
    ()=>submitAbsenceJustificationAction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-rsc] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/zsa.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/require-branch-context.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/assert-branch-area-access.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/attendance-absence.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$absence$2d$justification$2d$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/absence-justification-shared.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
;
function formatPersonName(user) {
    if (!user) return "Utilisateur";
    return [
        user.prenom,
        user.name,
        user.postnom
    ].filter(Boolean).join(" ").trim() || user.name || "Utilisateur";
}
function toIso(value) {
    if (!value) return null;
    try {
        const date = value instanceof Date ? value : new Date(value);
        if (Number.isNaN(date.getTime())) return null;
        return date.toISOString();
    } catch  {
        return null;
    }
}
const getAbsenceInboxAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].handler(async ()=>{
    const { branchId, userId, session, organizationId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["signalEndedAbsencesForBranchDebounced"])(branchId).catch((error)=>{
        console.error("[getAbsenceInboxAction] signal", error);
    });
    const canReview = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canReviewAbsenceJustifications"])(session);
    const [mine, pending, notifications] = await Promise.all([
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["listMyAbsenceCases"])({
            branchId,
            userId
        }).catch((error)=>{
            console.error("[getAbsenceInboxAction] mine", error);
            return [];
        }),
        canReview ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["listPendingAbsenceReviews"])({
            branchId
        }).catch((error)=>{
            console.error("[getAbsenceInboxAction] pending", error);
            return [];
        }) : Promise.resolve([]),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["listUnreadAppNotifications"])({
            branchId,
            userId,
            organizationId
        })
    ]);
    return {
        canReview,
        mine,
        pending,
        notifications: notifications.map((row)=>{
            const occurredOn = toIso(row.absenceCase?.occurredOn);
            return {
                id: row.id,
                type: row.type,
                title: row.title,
                body: row.body,
                createdAt: row.createdAt,
                absenceCaseId: row.absenceCaseId,
                gradeModificationRequestId: row.gradeModificationRequestId,
                conversationId: row.conversationId,
                href: row.href,
                case: row.absenceCase && occurredOn ? {
                    id: row.absenceCase.id,
                    status: row.absenceCase.status,
                    subjectType: row.absenceCase.subjectType,
                    contextLabel: row.absenceCase.contextLabel,
                    occurredOn,
                    personName: formatPersonName(row.absenceCase.user),
                    justification: row.absenceCase.justification,
                    justificationImageUrls: row.absenceCase.justificationImageUrls ?? [],
                    reviewComment: row.absenceCase.reviewComment,
                    reviewerName: row.absenceCase.reviewedBy ? formatPersonName(row.absenceCase.reviewedBy) : null,
                    justifiedAt: toIso(row.absenceCase.justifiedAt),
                    reviewedAt: toIso(row.absenceCase.reviewedAt)
                } : null
            };
        })
    };
});
const getAbsenceDashboardAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].handler(async ()=>{
    const { branchId, userId, session } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["signalEndedAbsencesForBranchDebounced"])(branchId).catch((error)=>{
        console.error("[getAbsenceDashboardAction] signal", error);
    });
    const canReview = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canReviewAbsenceJustifications"])(session);
    const [mine, pending] = await Promise.all([
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["listMyAbsenceCases"])({
            branchId,
            userId
        }),
        canReview ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["listPendingAbsenceReviews"])({
            branchId
        }) : Promise.resolve([])
    ]);
    return {
        canReview,
        mine,
        pending
    };
});
const getAbsenceCaseAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    caseId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1)
})).handler(async ({ input })=>{
    const { branchId, userId, session } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    const asReviewer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canReviewAbsenceJustifications"])(session);
    const row = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getAbsenceCaseForUser"])({
        caseId: input.caseId,
        branchId,
        userId,
        asReviewer
    });
    if (!row) throw new Error("Dossier d'absence introuvable.");
    return {
        canReview: asReviewer,
        case: row
    };
});
const ensureTeacherAttendanceAbsenceCaseAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    attendanceId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1)
})).handler(async ({ input })=>{
    const { branchId, userId, session, organizationId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    const pedagogyFlags = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getBranchAreaMutationFlags"])("pedagogy", session, organizationId, branchId);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ensureTeacherAttendanceAbsenceCase"])({
        attendanceId: input.attendanceId,
        branchId,
        organizationId,
        userId,
        canManageTeachers: pedagogyFlags.canWrite
    });
});
const getStudentAbsenceCasesAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    studentId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1)
})).handler(async ({ input })=>{
    const { branchId, userId, session, organizationId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    const { assertStudentReadableInBranch } = await __turbopack_context__.A("[project]/lib/auth/data-scope.ts [app-rsc] (ecmascript, async loader)");
    await assertStudentReadableInBranch({
        session,
        userId,
        branchId,
        studentId: input.studentId
    });
    const member = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.findFirst({
        where: {
            branchId,
            member: {
                userId,
                organizationId
            }
        },
        select: {
            role: true
        }
    });
    const canReview = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canReviewAbsenceJustifications"])(session, member?.role);
    const parentStudentIds = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].parent.findMany({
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
    const childIds = new Set(parentStudentIds.flatMap((parent)=>parent.students.map((student)=>student.id)));
    const student = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].student.findFirst({
        where: {
            id: input.studentId,
            branchMember: {
                branchId
            }
        },
        select: {
            branchMember: {
                select: {
                    member: {
                        select: {
                            userId: true
                        }
                    }
                }
            }
        }
    });
    const isSelf = student?.branchMember?.member?.userId === userId;
    const isParent = childIds.has(input.studentId);
    const cases = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["listStudentAbsenceCases"])({
        branchId,
        studentId: input.studentId
    });
    return {
        canJustify: isParent || isSelf,
        canReview,
        cases
    };
});
const submitAbsenceJustificationAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    caseId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1),
    justification: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().min(8).max(2000),
    imageUrls: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().min(1).max(500)).max(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$absence$2d$justification$2d$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MAX_ABSENCE_JUSTIFICATION_IMAGES"]).optional()
})).handler(async ({ input })=>{
    const { branchId, userId, session, organizationId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    const pedagogyFlags = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getBranchAreaMutationFlags"])("pedagogy", session, organizationId, branchId);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["submitAbsenceJustification"])({
        caseId: input.caseId,
        userId,
        branchId,
        justification: input.justification,
        imageUrls: input.imageUrls,
        canManageTeachers: pedagogyFlags.canWrite
    });
    return {
        ok: true
    };
});
const reviewAbsenceJustificationAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    caseId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1),
    decision: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        "ACCEPTED",
        "REJECTED"
    ]),
    comment: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().max(1000).optional()
})).handler(async ({ input })=>{
    const { branchId, userId, session } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    const member = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.findFirst({
        where: {
            branchId,
            member: {
                userId
            }
        },
        select: {
            role: true
        }
    });
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canReviewAbsenceJustifications"])(session, member?.role)) {
        throw new Error("Vous n'êtes pas habilité à traiter les justifications.");
    }
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["reviewAbsenceJustification"])({
        caseId: input.caseId,
        branchId,
        reviewerId: userId,
        decision: input.decision,
        comment: input.comment
    });
    return {
        ok: true
    };
});
const markAbsenceNotificationReadAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    notificationId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1)
})).handler(async ({ input })=>{
    const { branchId, userId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["markAppNotificationRead"])({
        notificationId: input.notificationId,
        userId,
        branchId
    });
    return {
        ok: true
    };
});
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getAbsenceInboxAction,
    getAbsenceDashboardAction,
    getAbsenceCaseAction,
    ensureTeacherAttendanceAbsenceCaseAction,
    getStudentAbsenceCasesAction,
    submitAbsenceJustificationAction,
    reviewAbsenceJustificationAction,
    markAbsenceNotificationReadAction
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getAbsenceInboxAction, "7fe642b691ba3ba2ab339078e51e4c7230fd86c88a", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getAbsenceDashboardAction, "7f8467edcc8aca35c788b65659ae1402b4585731c4", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getAbsenceCaseAction, "7f957b1d7d1d0b2f5e5a5c781f0cbfbffe45d0e446", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(ensureTeacherAttendanceAbsenceCaseAction, "7f5129997d06b488d2a9141c3f15435cef64a2017b", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getStudentAbsenceCasesAction, "7ffc52bbb25dc74ef7fda6ce22dde5226db51dcdd1", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(submitAbsenceJustificationAction, "7f6d1e57038eeb7342da100787c0d07055a64da837", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(reviewAbsenceJustificationAction, "7f6ceef5388dce8596c52d3fca010002c316cd9825", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(markAbsenceNotificationReadAction, "7ff810883b46032a0bbe202602e2abeb8270222a37", null);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/actions/grade-modification.actions.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

/* __next_internal_action_entry_do_not_use__ [{"7f1fc381488913cf8bd01fbc421b109146ccecf0df":"submitGradeModificationAction","7f49ca1f4430b005fbefe0c386319f72640fbbf3d7":"reviewGradeModificationAction","7f7b2a4053ee8b108ac75a0e43bc575588a4181efe":"listPendingGradeModificationsAction","7f7bcf9b5d69fa1765136197e958e166c002284439":"getGradeModificationAction","7fb752f927c59e1ba7e988c9f8887dd4204a819da0":"getFicheScoresAction"},"",""] */ __turbopack_context__.s([
    "getFicheScoresAction",
    ()=>getFicheScoresAction,
    "getGradeModificationAction",
    ()=>getGradeModificationAction,
    "listPendingGradeModificationsAction",
    ()=>listPendingGradeModificationsAction,
    "reviewGradeModificationAction",
    ()=>reviewGradeModificationAction,
    "submitGradeModificationAction",
    ()=>submitGradeModificationAction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-rsc] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/zsa.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/require-branch-context.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$grade$2d$modification$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/grade-modification.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$grade$2d$modification$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$grade$2d$modification$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
;
const submitSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    ficheId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1),
    justification: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().min(8),
    evidenceUrl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().min(1),
    proposedNotes: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].record(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].unknown()))
});
const reviewSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    requestId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1),
    decision: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        "ACCEPTED",
        "REJECTED"
    ]),
    comment: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().optional()
});
const submitGradeModificationAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(submitSchema).handler(async ({ input })=>{
    const { session, userId, branchId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    const canTeacher = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasSessionRole"])(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        "TEACHER"
    ]);
    const canManage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canManageOrganization"])(session);
    if (!canTeacher && !canManage) {
        throw new Error("Accès refusé.");
    }
    const created = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$grade$2d$modification$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["submitGradeModificationRequest"])({
        ficheId: input.ficheId,
        branchId,
        userId,
        justification: input.justification,
        evidenceUrl: input.evidenceUrl,
        proposedNotes: input.proposedNotes
    });
    return {
        ok: true,
        requestId: created.id
    };
});
const reviewGradeModificationAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(reviewSchema).handler(async ({ input })=>{
    const { session, userId, branchId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    const member = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.findFirst({
        where: {
            branchId,
            member: {
                userId
            }
        },
        select: {
            role: true
        }
    });
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canReviewAbsenceJustifications"])(session, member?.role)) {
        throw new Error("Vous n'êtes pas habilité à valider cette demande.");
    }
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$grade$2d$modification$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["reviewGradeModificationRequest"])({
        requestId: input.requestId,
        branchId,
        reviewerId: userId,
        decision: input.decision,
        comment: input.comment
    });
    return {
        ok: true
    };
});
const getGradeModificationAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    requestId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1)
})).handler(async ({ input })=>{
    const { branchId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    const view = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$grade$2d$modification$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getGradeModificationRequestView"])({
        requestId: input.requestId,
        branchId
    });
    if (!view) throw new Error("Demande introuvable.");
    return view;
});
const listPendingGradeModificationsAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].handler(async ()=>{
    const { session, userId, branchId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canReviewAbsenceJustifications"])(session)) {
        return [];
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$grade$2d$modification$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["listPendingGradeModificationsForReviewer"])({
        branchId,
        userId
    });
});
const getFicheScoresAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    ficheId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1)
})).handler(async ({ input })=>{
    const { session, userId, branchId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    const canTeacher = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasSessionRole"])(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        "TEACHER"
    ]);
    const canManage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canManageOrganization"])(session);
    if (!canTeacher && !canManage && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canReviewAbsenceJustifications"])(session)) {
        throw new Error("Accès refusé.");
    }
    const fiche = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].fiche.findFirst({
        where: {
            id: input.ficheId,
            branchId
        },
        select: {
            id: true,
            status: true,
            notes: true,
            typeFiche: true,
            coursName: true,
            classeName: true,
            periodeName: true,
            dateCreated: true,
            teacherId: true,
            teacher: {
                select: {
                    branchMember: {
                        select: {
                            member: {
                                select: {
                                    userId: true
                                }
                            }
                        }
                    }
                }
            }
        }
    });
    if (!fiche) throw new Error("Fiche introuvable.");
    if (!canManage && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canReviewAbsenceJustifications"])(session) && fiche.teacher.branchMember?.member?.userId !== userId) {
        throw new Error("Accès refusé à cette fiche.");
    }
    let notes = [];
    try {
        notes = JSON.parse(fiche.notes);
    } catch  {
        notes = [];
    }
    const pending = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].gradeModificationRequest.findFirst({
        where: {
            ficheId: fiche.id,
            status: "PENDING_REVIEW"
        },
        select: {
            id: true
        }
    });
    return {
        id: fiche.id,
        status: fiche.status,
        typeFiche: fiche.typeFiche,
        coursName: fiche.coursName,
        classeName: fiche.classeName,
        periodeName: fiche.periodeName,
        dateCreated: fiche.dateCreated && !Number.isNaN(new Date(fiche.dateCreated).getTime()) ? new Date(fiche.dateCreated).toISOString() : "",
        notes,
        pendingRequestId: pending?.id ?? null,
        isOpen: !fiche.status
    };
});
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    submitGradeModificationAction,
    reviewGradeModificationAction,
    getGradeModificationAction,
    listPendingGradeModificationsAction,
    getFicheScoresAction
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(submitGradeModificationAction, "7f1fc381488913cf8bd01fbc421b109146ccecf0df", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(reviewGradeModificationAction, "7f49ca1f4430b005fbefe0c386319f72640fbbf3d7", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getGradeModificationAction, "7f7bcf9b5d69fa1765136197e958e166c002284439", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(listPendingGradeModificationsAction, "7f7b2a4053ee8b108ac75a0e43bc575588a4181efe", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getFicheScoresAction, "7fb752f927c59e1ba7e988c9f8887dd4204a819da0", null);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/actions/messaging.actions.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

/* __next_internal_action_entry_do_not_use__ [{"7f28a0cd29b2759a665d201f98ef382e7e39db0dbb":"searchMessagingRecipientsAction","7f335a920a36ae0c46d73eced8e84d2f3ad33f819f":"createConversationAction","7f37c78c8e1df19088889242c8a802a3c5eb855035":"createGroupAction","7f43336979ab8d9c12bcee914b0c6cbd17e1871c38":"listMyConversationsAction","7f4cb02d7e73d9b9fe54466701ee05d5cf69b7150d":"getConversationMessagesAction","7f56d8abf422589da3866a0472bfe8b663fa65a9c5":"archiveMessageAction","7f5ab38217ad1ac29fde0bce46030f0f9fac3da740":"purgeOrganizationMessagingAction","7f834b9f910337ce032abbde8d413a7f5cde22d40f":"archiveConversationAction","7f85032721eb063db5d210c8106512517419b88a9c":"markConversationReadAction","7f9a2ade2ad93ccb5f42ac9fc31e3cce9a21aeb6b5":"sendMessageAction","7fac242c8f14b300a7300bf1ce59ee7365687aac28":"getMessagingUnreadCountAction","7ff8307f6be6bb88fb14a01fdaaddc13cbe95f05fd":"toggleConversationMuteAction"},"",""] */ __turbopack_context__.s([
    "archiveConversationAction",
    ()=>archiveConversationAction,
    "archiveMessageAction",
    ()=>archiveMessageAction,
    "createConversationAction",
    ()=>createConversationAction,
    "createGroupAction",
    ()=>createGroupAction,
    "getConversationMessagesAction",
    ()=>getConversationMessagesAction,
    "getMessagingUnreadCountAction",
    ()=>getMessagingUnreadCountAction,
    "listMyConversationsAction",
    ()=>listMyConversationsAction,
    "markConversationReadAction",
    ()=>markConversationReadAction,
    "purgeOrganizationMessagingAction",
    ()=>purgeOrganizationMessagingAction,
    "searchMessagingRecipientsAction",
    ()=>searchMessagingRecipientsAction,
    "sendMessageAction",
    ()=>sendMessageAction,
    "toggleConversationMuteAction",
    ()=>toggleConversationMuteAction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-rsc] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/zsa.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/get-session-cached.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/require-organization-permission.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging/messaging-service.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging/messaging-types.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$messaging$2d$schemas$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/mobile/messaging-schemas.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
async function getMessagingActor(organizationId) {
    const guard = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["guardOrganizationAccess"])(organizationId);
    if (!guard.ok) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MessagingError"](guard.message);
    }
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCachedSession"])();
    const userId = guard.context.userId;
    const member = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findUnique({
        where: {
            organizationId_userId: {
                organizationId,
                userId
            }
        },
        select: {
            role: true,
            isArchived: true,
            user: {
                select: {
                    banned: true
                }
            }
        }
    });
    const sourceBranchId = session?.session?.activeBranchId ?? session?.branch?.id ?? null;
    const org = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].organization.findUnique({
        where: {
            id: organizationId
        },
        select: {
            messagingEnabled: true
        }
    });
    return {
        userId,
        appRole: guard.context.appRole ?? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["APP_ROLE"].USER,
        memberRole: member?.role ?? null,
        memberArchived: member?.isArchived ?? false,
        userBanned: member?.user.banned ?? false,
        sourceBranchId,
        messagingEnabled: org?.messagingEnabled !== false
    };
}
function wrap(fn) {
    return fn().catch((error)=>{
        if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MessagingError"]) throw error;
        throw error;
    });
}
const organizationIdSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1);
const conversationIdSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1);
const searchMessagingRecipientsAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    organizationId: organizationIdSchema,
    query: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().max(80).default(""),
    cursor: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional().nullable()
})).handler(async ({ input })=>{
    const actor = await getMessagingActor(input.organizationId);
    return wrap(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["searchMessagingRecipients"])({
            organizationId: input.organizationId,
            actor,
            query: input.query,
            cursor: input.cursor
        }));
});
const createConversationAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    organizationId: organizationIdSchema,
    recipientIds: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1)).max(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MESSAGING_MAX_RECIPIENTS"]).default([]),
    body: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$messaging$2d$schemas$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["messagingBodySchema"],
    subject: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().max(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MESSAGING_MAX_SUBJECT_LENGTH"]).optional().nullable(),
    clientMessageId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().max(80).optional().nullable(),
    contextType: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        "ABSENCE_CASE",
        "GRADE_MODIFICATION",
        "REGISTRATION_REQUEST",
        "SUPPORT_TICKET"
    ]).optional().nullable(),
    contextId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1).optional().nullable()
})).handler(async ({ input })=>{
    const actor = await getMessagingActor(input.organizationId);
    return wrap(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createConversation"])({
            organizationId: input.organizationId,
            actor,
            recipientIds: input.recipientIds,
            body: input.body,
            subject: input.subject,
            clientMessageId: input.clientMessageId,
            contextType: input.contextType,
            contextId: input.contextId
        }));
});
const createGroupAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    organizationId: organizationIdSchema,
    recipientIds: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1)).min(1).max(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MESSAGING_MAX_RECIPIENTS"]),
    subject: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1).max(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MESSAGING_MAX_SUBJECT_LENGTH"]),
    body: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$messaging$2d$schemas$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["messagingOptionalBodySchema"],
    clientMessageId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().max(80).optional().nullable()
})).handler(async ({ input })=>{
    const actor = await getMessagingActor(input.organizationId);
    return wrap(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createGroup"])({
            organizationId: input.organizationId,
            actor,
            recipientIds: input.recipientIds,
            subject: input.subject,
            body: input.body,
            clientMessageId: input.clientMessageId
        }));
});
const listMyConversationsAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    organizationId: organizationIdSchema,
    filter: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        "all",
        "unread",
        "groups",
        "direct",
        "archived"
    ]).default("all"),
    query: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().max(80).optional(),
    cursor: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional().nullable()
})).handler(async ({ input })=>{
    const actor = await getMessagingActor(input.organizationId);
    return wrap(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["listMyConversations"])({
            organizationId: input.organizationId,
            actor,
            filter: input.filter,
            query: input.query,
            cursor: input.cursor
        }));
});
const getConversationMessagesAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    organizationId: organizationIdSchema,
    conversationId: conversationIdSchema,
    cursor: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional().nullable()
})).handler(async ({ input })=>{
    const actor = await getMessagingActor(input.organizationId);
    return wrap(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getConversationMessages"])({
            organizationId: input.organizationId,
            actor,
            conversationId: input.conversationId,
            cursor: input.cursor
        }));
});
const sendMessageAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    organizationId: organizationIdSchema,
    conversationId: conversationIdSchema,
    body: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$messaging$2d$schemas$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["messagingBodySchema"],
    replyToId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1).optional().nullable(),
    clientMessageId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().max(80).optional().nullable()
})).handler(async ({ input })=>{
    const actor = await getMessagingActor(input.organizationId);
    return wrap(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendMessage"])({
            organizationId: input.organizationId,
            actor,
            conversationId: input.conversationId,
            body: input.body,
            replyToId: input.replyToId,
            clientMessageId: input.clientMessageId
        }));
});
const markConversationReadAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    organizationId: organizationIdSchema,
    conversationId: conversationIdSchema
})).handler(async ({ input })=>{
    const actor = await getMessagingActor(input.organizationId);
    await wrap(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["markConversationRead"])({
            organizationId: input.organizationId,
            actor,
            conversationId: input.conversationId
        }));
    return {
        ok: true
    };
});
const archiveConversationAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    organizationId: organizationIdSchema,
    conversationId: conversationIdSchema,
    archived: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].boolean()
})).handler(async ({ input })=>{
    const actor = await getMessagingActor(input.organizationId);
    await wrap(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["setConversationArchived"])({
            organizationId: input.organizationId,
            actor,
            conversationId: input.conversationId,
            archived: input.archived
        }));
    return {
        ok: true
    };
});
const archiveMessageAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    organizationId: organizationIdSchema,
    messageId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1),
    archived: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].boolean()
})).handler(async ({ input })=>{
    const actor = await getMessagingActor(input.organizationId);
    await wrap(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["setMessageArchived"])({
            organizationId: input.organizationId,
            actor,
            messageId: input.messageId,
            archived: input.archived
        }));
    return {
        ok: true
    };
});
const toggleConversationMuteAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    organizationId: organizationIdSchema,
    conversationId: conversationIdSchema,
    muted: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].boolean()
})).handler(async ({ input })=>{
    const actor = await getMessagingActor(input.organizationId);
    await wrap(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["setConversationMuted"])({
            organizationId: input.organizationId,
            actor,
            conversationId: input.conversationId,
            muted: input.muted
        }));
    return {
        ok: true
    };
});
const getMessagingUnreadCountAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    organizationId: organizationIdSchema
})).handler(async ({ input })=>{
    const enabled = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isOrganizationMessagingEnabled"])(input.organizationId);
    if (!enabled) return {
        count: 0
    };
    const actor = await getMessagingActor(input.organizationId);
    const count = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["countUnreadConversations"])({
        organizationId: input.organizationId,
        actor
    });
    return {
        count
    };
});
const purgeOrganizationMessagingAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    organizationId: organizationIdSchema,
    confirmation: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1),
    conversationId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1).optional().nullable(),
    before: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional().nullable()
})).handler(async ({ input })=>{
    const actor = await getMessagingActor(input.organizationId);
    return wrap(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["purgeOrganizationMessaging"])({
            organizationId: input.organizationId,
            actor,
            confirmation: input.confirmation,
            conversationId: input.conversationId,
            before: input.before
        }));
});
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    searchMessagingRecipientsAction,
    createConversationAction,
    createGroupAction,
    listMyConversationsAction,
    getConversationMessagesAction,
    sendMessageAction,
    markConversationReadAction,
    archiveConversationAction,
    archiveMessageAction,
    toggleConversationMuteAction,
    getMessagingUnreadCountAction,
    purgeOrganizationMessagingAction
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(searchMessagingRecipientsAction, "7f28a0cd29b2759a665d201f98ef382e7e39db0dbb", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createConversationAction, "7f335a920a36ae0c46d73eced8e84d2f3ad33f819f", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createGroupAction, "7f37c78c8e1df19088889242c8a802a3c5eb855035", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(listMyConversationsAction, "7f43336979ab8d9c12bcee914b0c6cbd17e1871c38", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getConversationMessagesAction, "7f4cb02d7e73d9b9fe54466701ee05d5cf69b7150d", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(sendMessageAction, "7f9a2ade2ad93ccb5f42ac9fc31e3cce9a21aeb6b5", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(markConversationReadAction, "7f85032721eb063db5d210c8106512517419b88a9c", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(archiveConversationAction, "7f834b9f910337ce032abbde8d413a7f5cde22d40f", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(archiveMessageAction, "7f56d8abf422589da3866a0472bfe8b663fa65a9c5", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(toggleConversationMuteAction, "7ff8307f6be6bb88fb14a01fdaaddc13cbe95f05fd", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getMessagingUnreadCountAction, "7fac242c8f14b300a7300bf1ce59ee7365687aac28", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(purgeOrganizationMessagingAction, "7f5ab38217ad1ac29fde0bce46030f0f9fac3da740", null);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/generate-password.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "generateSecurePassword",
    ()=>generateSecurePassword
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$auth$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/auth/schema.ts [app-rsc] (ecmascript)");
;
;
const LOWER = "abcdefghijkmnopqrstuvwxyz";
const UPPER = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const DIGITS = "23456789";
const SYMBOLS = "@#$%&*-_=+";
const ALPHABET = LOWER + UPPER + DIGITS + SYMBOLS;
function pick(pool, byte) {
    return pool[byte % pool.length] ?? pool[0];
}
function generateSecurePassword(length = 16) {
    const target = Math.min(Math.max(length, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$auth$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MIN_PASSWORD_LENGTH"]), __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$auth$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MAX_PASSWORD_LENGTH"]);
    const buf = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomBytes"])(target);
    const chars = [];
    for(let i = 0; i < target; i++){
        chars.push(pick(ALPHABET, buf[i]));
    }
    chars[0] = pick(LOWER, buf[0]);
    chars[1] = pick(UPPER, buf[1]);
    chars[2] = pick(DIGITS, buf[2]);
    chars[3] = pick(SYMBOLS, buf[3]);
    for(let i = target - 1; i > 0; i--){
        const j = buf[i % buf.length] % (i + 1);
        const a = chars[i];
        const b = chars[j];
        chars[i] = b;
        chars[j] = a;
    }
    return chars.join("");
}
}),
"[project]/lib/archive.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildArchiveAudit",
    ()=>buildArchiveAudit,
    "buildIsArchivedUpdate",
    ()=>buildIsArchivedUpdate,
    "matchesBooleanStatusFilter",
    ()=>matchesBooleanStatusFilter,
    "matchesIsArchivedFilter",
    ()=>matchesIsArchivedFilter,
    "sortActiveStatusUserFirst",
    ()=>sortActiveStatusUserFirst
]);
function buildArchiveAudit(userId) {
    return {
        archivedAt: new Date(),
        archivedById: userId ?? null
    };
}
function buildIsArchivedUpdate(userId) {
    return {
        isArchived: true,
        ...buildArchiveAudit(userId)
    };
}
function matchesBooleanStatusFilter(value, filter, activeWhenTrue = true) {
    if (filter === "all") return true;
    const isActive = value === activeWhenTrue || activeWhenTrue && value == null;
    return filter === "active" ? isActive : !isActive;
}
function matchesIsArchivedFilter(isArchived, filter) {
    if (filter === "all") return true;
    const archived = Boolean(isArchived);
    return filter === "archived" ? archived : !archived;
}
function sortActiveStatusUserFirst(items) {
    return [
        ...items
    ].sort((a, b)=>{
        const aArchived = a.statusUser === false ? 1 : 0;
        const bArchived = b.statusUser === false ? 1 : 0;
        return aArchived - bArchived;
    });
}
}),
"[project]/lib/org/assignable-org-roles.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "listAssignableOrganizationRoles",
    ()=>listAssignableOrganizationRoles,
    "organizationRoleExists",
    ()=>organizationRoleExists
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$seed$2d$organization$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/seed-organization-roles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/org-role-permission-shared.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/org-role-labels.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$seed$2d$organization$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$seed$2d$organization$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
function permissionKeysFromRaw(raw) {
    const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parseOrganizationRolePermission"])(raw);
    return Object.entries(parsed).flatMap(([resource, actions])=>actions.map((action)=>`${resource}:${action}`));
}
async function listAssignableOrganizationRoles(organizationId) {
    const count = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].organizationRole.count({
        where: {
            organizationId
        }
    });
    if (count === 0) {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$seed$2d$organization$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["seedOrganizationRolePresets"])({
            organizationId,
            resetPermissions: false
        });
    }
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].organizationRole.findMany({
        where: {
            organizationId
        },
        orderBy: [
            {
                sortOrder: "asc"
            },
            {
                role: "asc"
            }
        ],
        select: {
            role: true,
            label: true,
            permission: true
        }
    });
    if (rows.length === 0) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ALL_ORG_ROLE_SLUGS"].map((slug)=>({
                slug,
                label: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["orgRoleLabel"])(slug),
                permissionKeys: []
            }));
    }
    return rows.map((row)=>({
            slug: row.role,
            label: row.label?.trim() || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["orgRoleLabel"])(row.role),
            permissionKeys: permissionKeysFromRaw(row.permission)
        }));
}
async function organizationRoleExists(organizationId, slug) {
    const role = slug.trim().toLowerCase();
    if (!role) return false;
    const row = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].organizationRole.findUnique({
        where: {
            organizationId_role: {
                organizationId,
                role
            }
        },
        select: {
            id: true
        }
    });
    return Boolean(row);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/class-enrollment/match-class-for-level.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "classMatchesLevel",
    ()=>classMatchesLevel,
    "matchesClassForLevel",
    ()=>matchesClassForLevel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/class-structure.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/angola-secondary-structure.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cycle.ts [app-rsc] (ecmascript)");
;
;
;
function escapeRegex(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function classMatchesLevel(classe, level) {
    const classLevel = classe.level?.trim();
    if (classLevel) {
        if (classLevel === level) return true;
        const angolaClass = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeAngolaSecondaryLevel"])(classLevel);
        const angolaLevel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeAngolaSecondaryLevel"])(level);
        return Boolean(angolaClass && angolaLevel && angolaClass === angolaLevel);
    }
    return new RegExp(`^${escapeRegex(level)}\\b`, "i").test(classe.nameClasse.trim());
}
function classMatchesOption(classe, optionId, optionName) {
    if (optionId) {
        if (classe.optionId) return classe.optionId === optionId;
        if (classe.option?.id) return classe.option.id === optionId;
    }
    const resolvedOptionName = optionName ?? classe.option?.nameOption;
    if (!resolvedOptionName) return false;
    if (classe.option?.nameOption) {
        return classe.option.nameOption.toLowerCase() === resolvedOptionName.toLowerCase() || classe.nameClasse.toLowerCase().includes(resolvedOptionName.toLowerCase());
    }
    return classe.nameClasse.toLowerCase().includes(resolvedOptionName.toLowerCase());
}
function classMatchesCycle(classe, cycle) {
    if (!cycle) return true;
    if (classe.cycle) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(classe.cycle) === cycle;
    const name = classe.nameClasse ?? "";
    if (cycle === "MATERNELLE") {
        return /(-MATE\b|Crèche|Creche)/i.test(name);
    }
    if (cycle === "PRIMAIRE") {
        return /-PR\b/i.test(name);
    }
    if (cycle === "SECONDAIRE") {
        return !/(-MATE\b|-PR\b|Crèche|Creche)/i.test(name);
    }
    return true;
}
function matchesClassForLevel(classe, params) {
    const level = params.level.trim();
    if (!level) return false;
    const cycle = params.cycle != null && params.cycle !== "" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(params.cycle) : undefined;
    if (!classMatchesCycle(classe, cycle ?? null)) return false;
    if (!classMatchesLevel(classe, level)) return false;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isCtebLevel"])(level)) return true;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAngolaFirstCycleLevel"])(level)) return true;
    const structureType = cycle ?? params.typebranch;
    const optionRequired = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requiresOptionForClass"])(structureType, level, params.educationSystem);
    const optionId = params.optionId?.trim() || null;
    const optionName = params.optionName?.trim() || null;
    if (!optionRequired) {
        return true;
    }
    if (!optionId && !optionName) return false;
    return classMatchesOption(classe, optionId, optionName);
}
}),
"[project]/lib/teacher-assignment-years.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "countTeacherClassAssignmentYears",
    ()=>countTeacherClassAssignmentYears,
    "getTeacherAssignmentSnapshot",
    ()=>getTeacherAssignmentSnapshot,
    "resolveDossierAvailability",
    ()=>resolveDossierAvailability,
    "resolveDossierLevels",
    ()=>resolveDossierLevels,
    "resolveDossierSubjects",
    ()=>resolveDossierSubjects,
    "syncTeacherDossierExperienceYears",
    ()=>syncTeacherDossierExperienceYears
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
function teachingScope(teacherId, branchId) {
    return {
        teacherId,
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
            },
            {
                OR: [
                    {
                        statusTeaching: true
                    },
                    {
                        statusTeaching: null
                    }
                ]
            }
        ]
    };
}
async function getTeacherAssignmentSnapshot(params) {
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teaching.findMany({
        where: teachingScope(params.teacherId, params.branchId),
        select: {
            titulaire: true,
            schoolYear: {
                select: {
                    id: true,
                    nameYear: true,
                    startYear: true,
                    isCurrentYear: true
                }
            },
            cours: {
                select: {
                    nameCours: true
                }
            },
            classe: {
                select: {
                    nameClasse: true,
                    codeClasse: true,
                    level: true
                }
            }
        },
        orderBy: [
            {
                schoolYear: {
                    startYear: "asc"
                }
            }
        ]
    });
    const byYear = new Map();
    for (const row of rows){
        const year = row.schoolYear;
        if (!year) continue;
        const courseName = row.cours?.nameCours?.trim();
        if (!courseName) continue;
        let bucket = byYear.get(year.id);
        if (!bucket) {
            bucket = {
                yearLabel: year.nameYear,
                startYear: year.startYear,
                isCurrent: Boolean(year.isCurrentYear),
                items: []
            };
            byYear.set(year.id, bucket);
        }
        bucket.items.push({
            courseName,
            className: row.classe?.nameClasse?.trim() || "Classe",
            classCode: row.classe?.codeClasse?.trim() || "",
            level: row.classe?.level?.trim() || null,
            titulaire: Boolean(row.titulaire)
        });
    }
    const parcours = [
        ...byYear.entries()
    ].map(([yearId, bucket])=>{
        const subjects = uniqueSorted(bucket.items.map((item)=>item.courseName));
        const levels = uniqueSorted(bucket.items.map((item)=>item.level || item.className).filter(Boolean));
        return {
            yearId,
            yearLabel: bucket.yearLabel,
            startYear: bucket.startYear.toISOString(),
            isCurrent: bucket.isCurrent,
            items: bucket.items.sort((a, b)=>a.courseName.localeCompare(b.courseName, "fr")),
            subjects,
            levels
        };
    }).sort((a, b)=>new Date(a.startYear).getTime() - new Date(b.startYear).getTime());
    const currentYear = parcours.find((year)=>year.isCurrent);
    const assignedToCurrentYear = Boolean(currentYear && currentYear.subjects.length > 0);
    const currentSubjects = assignedToCurrentYear ? currentYear.subjects : [];
    const currentLevels = assignedToCurrentYear ? currentYear.levels : [];
    return {
        count: parcours.length,
        yearLabels: parcours.map((year)=>year.yearLabel),
        currentSubjects,
        currentLevels,
        assignedToCurrentYear,
        hasCurrentAssignment: assignedToCurrentYear,
        parcours
    };
}
function resolveDossierSubjects(depositSubjects, assignedSubjects) {
    if (assignedSubjects.length > 0) {
        return {
            value: assignedSubjects.join(", "),
            source: "assignment"
        };
    }
    const deposit = depositSubjects?.trim() || null;
    if (deposit) return {
        value: deposit,
        source: "deposit"
    };
    return {
        value: null,
        source: "none"
    };
}
function resolveDossierLevels(depositLevels, assignedLevels) {
    if (assignedLevels.length > 0) {
        return {
            value: assignedLevels.join(", "),
            source: "assignment"
        };
    }
    const deposit = depositLevels?.trim() || null;
    if (deposit) return {
        value: deposit,
        source: "deposit"
    };
    return {
        value: null,
        source: "none"
    };
}
function resolveDossierAvailability(params) {
    if (!params.isUserActive) {
        return {
            value: "Renvoyé",
            source: "auto"
        };
    }
    if (params.assignedToCurrentYear) {
        return {
            value: "Actif",
            source: "auto"
        };
    }
    return {
        value: "N'est plus actif",
        source: "auto"
    };
}
async function countTeacherClassAssignmentYears(params) {
    const snapshot = await getTeacherAssignmentSnapshot(params);
    return {
        count: snapshot.count,
        yearLabels: snapshot.yearLabels
    };
}
async function syncTeacherDossierExperienceYears(params) {
    if (!params.teacherId) return 0;
    const [snapshot, teacher] = await Promise.all([
        getTeacherAssignmentSnapshot({
            teacherId: params.teacherId,
            branchId: params.branchId
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacher.findUnique({
            where: {
                id: params.teacherId
            },
            select: {
                branchMember: {
                    select: {
                        member: {
                            select: {
                                user: {
                                    select: {
                                        statusUser: true
                                    }
                                }
                            }
                        }
                    }
                }
            }
        })
    ]);
    const availability = resolveDossierAvailability({
        isUserActive: teacher?.branchMember?.member?.user?.statusUser !== false,
        assignedToCurrentYear: snapshot.assignedToCurrentYear
    }).value;
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].$transaction([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].jobApplication.updateMany({
            where: {
                teacherId: params.teacherId,
                branchId: params.branchId,
                applicationType: "TEACHER",
                OR: [
                    {
                        yearsOfExperience: null
                    },
                    {
                        yearsOfExperience: {
                            lt: snapshot.count
                        }
                    }
                ]
            },
            data: {
                yearsOfExperience: snapshot.count
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].jobApplication.updateMany({
            where: {
                teacherId: params.teacherId,
                branchId: params.branchId,
                applicationType: "TEACHER"
            },
            data: {
                availability
            }
        })
    ]);
    return snapshot.count;
}
function uniqueSorted(values) {
    return Array.from(new Set(values.map((value)=>value.trim()).filter(Boolean))).sort((a, b)=>a.localeCompare(b, "fr"));
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/grade-modification.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "getGradeModificationRequestView",
    ()=>getGradeModificationRequestView,
    "listPendingGradeModificationsForReviewer",
    ()=>listPendingGradeModificationsForReviewer,
    "reviewGradeModificationRequest",
    ()=>reviewGradeModificationRequest,
    "submitGradeModificationRequest",
    ()=>submitGradeModificationRequest
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/get-branch-manager-emails.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/timezone.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
const userContactSelect = {
    id: true,
    email: true,
    telephone: true,
    name: true,
    prenom: true,
    postnom: true
};
function formatPersonName(user) {
    if (!user) return "Utilisateur";
    return [
        user.prenom,
        user.name,
        user.postnom
    ].filter(Boolean).join(" ").trim() || user.name || "Utilisateur";
}
async function createAppNotification(input) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].appNotification.create({
        data: input
    });
}
async function submitGradeModificationRequest(params) {
    const text = params.justification.trim();
    if (text.length < 8) {
        throw new Error("Expliquez le motif de la modification (au moins 8 caractères).");
    }
    const evidenceUrl = params.evidenceUrl.trim();
    if (!evidenceUrl) {
        throw new Error("Ajoutez une photo ou une capture pour justifier la modification.");
    }
    const fiche = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].fiche.findFirst({
        where: {
            id: params.ficheId,
            branchId: params.branchId
        },
        select: {
            id: true,
            status: true,
            notes: true,
            typeFiche: true,
            coursName: true,
            classeName: true,
            periodeName: true,
            teacherId: true,
            branch: {
                select: {
                    name: true,
                    organizationId: true
                }
            },
            teacher: {
                select: {
                    branchMember: {
                        select: {
                            member: {
                                select: {
                                    userId: true
                                }
                            }
                        }
                    }
                }
            }
        }
    });
    if (!fiche) throw new Error("Fiche introuvable.");
    if (fiche.status) {
        throw new Error("Cette fiche est validée : modification impossible.");
    }
    const teacherUserId = fiche.teacher.branchMember?.member?.userId;
    if (teacherUserId && teacherUserId !== params.userId) {
    // Les admins / reviewers peuvent aussi soumettre pour un enseignant ;
    // on autorise si l'utilisateur est le titulaire OU si on laisse passer
    // (contrôle accès fait côté action).
    }
    const pending = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].gradeModificationRequest.findFirst({
        where: {
            ficheId: fiche.id,
            status: "PENDING_REVIEW"
        },
        select: {
            id: true
        }
    });
    if (pending) {
        throw new Error("Une demande de modification est déjà en attente pour cette fiche.");
    }
    const proposedNotes = JSON.stringify(params.proposedNotes);
    const contextLabel = `${fiche.typeFiche} · ${fiche.coursName} · ${fiche.classeName} · ${fiche.periodeName}`;
    const created = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].gradeModificationRequest.create({
        data: {
            branchId: params.branchId,
            organizationId: fiche.branch.organizationId,
            ficheId: fiche.id,
            requestedById: params.userId,
            status: "PENDING_REVIEW",
            justification: text,
            evidenceUrl,
            previousNotes: fiche.notes,
            proposedNotes,
            contextLabel
        },
        include: {
            requestedBy: {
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
    const requesterName = formatPersonName(created.requestedBy);
    const href = `/admin/organizations/${fiche.branch.organizationId}/branches/${params.branchId}/notes`;
    // L'enseignant ne reçoit pas de notif à l'envoi — seulement le retour (accepté/refusé).
    const reviewers = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBranchAbsenceReviewers"])({
        branchId: params.branchId,
        organizationId: fiche.branch.organizationId
    });
    await Promise.all(reviewers.filter((r)=>r.userId !== params.userId).map((reviewer)=>createAppNotification({
            branchId: params.branchId,
            userId: reviewer.userId,
            type: "GRADE_MODIFICATION_SUBMITTED",
            title: "Modification de notes à valider",
            body: `${requesterName} · ${contextLabel}`,
            href,
            gradeModificationRequestId: created.id
        })));
    return created;
}
async function reviewGradeModificationRequest(params) {
    const request = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].gradeModificationRequest.findFirst({
        where: {
            id: params.requestId,
            branchId: params.branchId
        },
        include: {
            requestedBy: {
                select: userContactSelect
            },
            fiche: {
                select: {
                    id: true,
                    status: true
                }
            },
            branch: {
                select: {
                    name: true,
                    organizationId: true
                }
            }
        }
    });
    if (!request) throw new Error("Demande introuvable.");
    if (request.status !== "PENDING_REVIEW") {
        throw new Error("Cette demande a déjà été traitée.");
    }
    if (params.decision === "ACCEPTED") {
        if (request.fiche.status) {
            throw new Error("La fiche a été validée entre-temps : impossible d'appliquer la modification.");
        }
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].fiche.update({
            where: {
                id: request.ficheId
            },
            data: {
                notes: request.proposedNotes,
                dateUpdated: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()
            }
        });
    }
    const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].gradeModificationRequest.update({
        where: {
            id: request.id
        },
        data: {
            status: params.decision,
            reviewComment: params.comment?.trim() || null,
            reviewedById: params.reviewerId,
            reviewedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()
        }
    });
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].appNotification.updateMany({
        where: {
            gradeModificationRequestId: request.id,
            userId: params.reviewerId,
            readAt: null
        },
        data: {
            readAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()
        }
    });
    const accepted = params.decision === "ACCEPTED";
    const href = `/admin/organizations/${request.branch.organizationId}/branches/${params.branchId}/notes`;
    await createAppNotification({
        branchId: params.branchId,
        userId: request.requestedById,
        type: "GRADE_MODIFICATION_DECISION",
        title: accepted ? "Modification de notes acceptée" : "Modification de notes refusée",
        body: accepted ? `${request.contextLabel} — les notes ont été mises à jour.` : `${request.contextLabel} — aucun changement appliqué.`,
        href,
        gradeModificationRequestId: request.id
    });
    return updated;
}
async function getGradeModificationRequestView(params) {
    const row = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].gradeModificationRequest.findFirst({
        where: {
            id: params.requestId,
            branchId: params.branchId
        },
        include: {
            requestedBy: {
                select: userContactSelect
            }
        }
    });
    if (!row) return null;
    return {
        id: row.id,
        status: row.status,
        contextLabel: row.contextLabel,
        justification: row.justification,
        evidenceUrl: row.evidenceUrl,
        previousNotes: row.previousNotes,
        proposedNotes: row.proposedNotes,
        reviewComment: row.reviewComment,
        createdAt: row.createdAt.toISOString(),
        reviewedAt: row.reviewedAt?.toISOString() ?? null,
        requesterName: formatPersonName(row.requestedBy),
        ficheId: row.ficheId
    };
}
async function listPendingGradeModificationsForReviewer(params) {
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].gradeModificationRequest.findMany({
        where: {
            branchId: params.branchId,
            status: "PENDING_REVIEW"
        },
        include: {
            requestedBy: {
                select: userContactSelect
            }
        },
        orderBy: {
            createdAt: "desc"
        },
        take: 30
    });
    return rows.map((row)=>({
            id: row.id,
            status: row.status,
            contextLabel: row.contextLabel,
            justification: row.justification,
            evidenceUrl: row.evidenceUrl,
            previousNotes: row.previousNotes,
            proposedNotes: row.proposedNotes,
            reviewComment: row.reviewComment,
            createdAt: row.createdAt.toISOString(),
            reviewedAt: row.reviewedAt?.toISOString() ?? null,
            requesterName: formatPersonName(row.requestedBy),
            ficheId: row.ficheId
        }));
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/mobile/phone.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/lib/mobile/messaging-schemas.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "messagingBodySchema",
    ()=>messagingBodySchema,
    "messagingOptionalBodySchema",
    ()=>messagingOptionalBodySchema,
    "mobileClientMessageIdSchema",
    ()=>mobileClientMessageIdSchema,
    "mobileConversationActionSchema",
    ()=>mobileConversationActionSchema,
    "mobileCreateConversationSchema",
    ()=>mobileCreateConversationSchema,
    "mobileEditMessageSchema",
    ()=>mobileEditMessageSchema,
    "mobileIdSchema",
    ()=>mobileIdSchema,
    "mobileLocalUploadUrlSchema",
    ()=>mobileLocalUploadUrlSchema,
    "mobileMePatchJsonSchema",
    ()=>mobileMePatchJsonSchema,
    "mobileMessageBodySchema",
    ()=>mobileMessageBodySchema,
    "mobileProfileNameSchema",
    ()=>mobileProfileNameSchema,
    "mobileSendMessageSchema",
    ()=>mobileSendMessageSchema,
    "zodErrorMessage",
    ()=>zodErrorMessage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-rsc] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging/messaging-types.ts [app-rsc] (ecmascript)");
;
;
const noSystemPrefix = (value)=>!/^(?:__CALL__:|__NOTIFY__:|__SATISFACTION__:)/i.test(value.trim());
function bodyFits(value) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isEncryptedMessageBody"])(value)) {
        return value.trim().length <= __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MESSAGING_MAX_CIPHER_LENGTH"];
    }
    return value.length <= __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MESSAGING_MAX_BODY_LENGTH"];
}
const messagingBodySchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1).max(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MESSAGING_MAX_CIPHER_LENGTH"]).refine(noSystemPrefix, "Préfixe système non autorisé.").refine(bodyFits, "Message trop long.");
const messagingOptionalBodySchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().max(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MESSAGING_MAX_CIPHER_LENGTH"]).optional().nullable().refine((value)=>value == null || value === "" || noSystemPrefix(value), "Préfixe système non autorisé.").refine((value)=>value == null || value === "" || bodyFits(value), "Message trop long.");
const mobileIdSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().min(1).max(64).regex(/^[a-zA-Z0-9_-]+$/, "Identifiant invalide.");
const mobileClientMessageIdSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().max(80).regex(/^[a-zA-Z0-9:_.-]+$/, "clientMessageId invalide.").optional().nullable();
const mobileMessageBodySchema = messagingBodySchema;
const mobileSendMessageSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    body: mobileMessageBodySchema,
    replyToId: mobileIdSchema.optional().nullable(),
    clientMessageId: mobileClientMessageIdSchema
});
const mobileCreateConversationSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    recipientIds: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(mobileIdSchema).max(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MESSAGING_MAX_RECIPIENTS"]).default([]),
    body: messagingOptionalBodySchema,
    subject: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().max(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MESSAGING_MAX_SUBJECT_LENGTH"]).optional().nullable(),
    clientMessageId: mobileClientMessageIdSchema,
    asGroup: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].boolean().optional()
});
const mobileEditMessageSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    body: messagingBodySchema
});
const mobileConversationActionSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].discriminatedUnion("action", [
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
        action: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].literal("read")
    }),
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
        action: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].literal("delivered"),
        messageIds: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(mobileIdSchema).min(1).max(100)
    }),
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
        action: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].literal("unread")
    }),
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
        action: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].literal("archive")
    }),
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
        action: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].literal("unarchive")
    }),
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
        action: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].literal("delete")
    }),
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
        action: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].literal("mute")
    }),
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
        action: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].literal("unmute")
    }),
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
        action: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].literal("lock_replies")
    }),
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
        action: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].literal("unlock_replies")
    }),
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
        action: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].literal("set_role"),
        userId: mobileIdSchema,
        role: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
            "ADMIN",
            "MEMBER"
        ])
    })
]);
const mobileProfileNameSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().min(1).max(80).regex(/^[\p{L}\p{M}\s'.-]+$/u, "Caractères non autorisés dans le nom.");
const mobileLocalUploadUrlSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().max(500).regex(/^\/(?:api\/)?uploads\/[a-zA-Z0-9._%+-]+$/, "URL image non autorisée.");
const mobileMePatchJsonSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    name: mobileProfileNameSchema.optional(),
    prenom: mobileProfileNameSchema.optional().nullable(),
    postnom: mobileProfileNameSchema.optional().nullable(),
    image: mobileLocalUploadUrlSchema.optional(),
    activeOrganizationId: mobileIdSchema.optional()
}).strict();
function zodErrorMessage(error) {
    return error.issues[0]?.message ?? "Données invalides.";
}
}),
"[project]/lib/mobile/session.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/client.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$internal$2f$prismaNamespace$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Prisma$3e$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/internal/prismaNamespace.ts [app-rsc] (ecmascript) <export * as Prisma>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$phone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/mobile/phone.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
    const members = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findMany({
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
    const variants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$phone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["phoneLookupVariants"])(phoneE164);
    const digitKeys = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$phone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["phoneDigitKeys"])(phoneE164);
    const exact = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.findMany({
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
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].$queryRaw(__TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$internal$2f$prismaNamespace$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Prisma$3e$__["Prisma"].sql`
    SELECT id
    FROM "user"
    WHERE telephone IS NOT NULL
      AND btrim(telephone) <> ''
      AND regexp_replace(telephone, '\D', '', 'g') IN (${__TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$internal$2f$prismaNamespace$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Prisma$3e$__["Prisma"].join(digitKeys)})
    LIMIT 30
  `);
    if (rows.length === 0) return null;
    const digitMatched = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.findMany({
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
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.update({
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
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.create({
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
        const membership = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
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
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].session.create({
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
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].session.deleteMany({
        where: {
            token
        }
    });
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/satisfaction/parent-satisfaction.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "dispatchMonthlyParentSatisfaction",
    ()=>dispatchMonthlyParentSatisfaction,
    "ensureMonthlySatisfactionDispatchForUser",
    ()=>ensureMonthlySatisfactionDispatchForUser,
    "listPendingBranchesForUser",
    ()=>listPendingBranchesForUser,
    "submitParentSatisfaction",
    ()=>submitParentSatisfaction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$document$2d$name$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-document-name.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/mobile/session.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$deliver$2d$school$2d$notify$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/notify/deliver-school-notify.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$school$2d$notify$2d$bot$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notify/school-notify-bot.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$deliver$2d$school$2d$notify$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$deliver$2d$school$2d$notify$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
const SATISFACTION_PREFIX = "__SATISFACTION__:";
const MIN_COMMENT_LENGTH = 5;
function monthLabel(month, year) {
    const labels = [
        "",
        "Janvier",
        "Février",
        "Mars",
        "Avril",
        "Mai",
        "Juin",
        "Juillet",
        "Août",
        "Septembre",
        "Octobre",
        "Novembre",
        "Décembre"
    ];
    return `${labels[month] ?? month} ${year}`;
}
function serializePayload(payload) {
    return `${SATISFACTION_PREFIX}${JSON.stringify(payload)}`;
}
function parsePayload(body) {
    const raw = body.trimStart();
    if (!raw.startsWith(SATISFACTION_PREFIX)) return null;
    try {
        const data = JSON.parse(raw.slice(SATISFACTION_PREFIX.length));
        if (!Array.isArray(data.items) || !data.month || !data.year) return null;
        return data;
    } catch  {
        return null;
    }
}
function pickChildName(row) {
    return [
        row.prenom,
        row.name,
        row.postnom
    ].filter(Boolean).join(" ").trim();
}
/** Nom affichable ; `null` si la chaîne Student → User est cassée (pas de fallback silencieux). */ function resolveStudentDisplayName(student) {
    const user = student.branchMember?.member?.user;
    if (!user) return null;
    return pickChildName(user) || "Élève";
}
async function listPendingBranchesForUser(params) {
    const now = new Date();
    const month = params.month ?? now.getMonth() + 1;
    const calendarYear = params.calendarYear ?? now.getFullYear();
    const parents = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].parent.findMany({
        where: {
            branchMember: {
                role: "PARENT",
                isActive: true,
                branch: {
                    organizationId: params.organizationId,
                    isActive: true
                },
                member: {
                    userId: params.userId,
                    isArchived: false
                }
            }
        },
        select: {
            id: true,
            branchMember: {
                select: {
                    branchId: true,
                    branch: {
                        select: {
                            id: true,
                            name: true,
                            description: true
                        }
                    }
                }
            },
            students: {
                select: {
                    branchMember: {
                        select: {
                            member: {
                                select: {
                                    user: {
                                        select: {
                                            prenom: true,
                                            name: true,
                                            postnom: true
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
    const results = [];
    for (const parent of parents){
        const branchMember = parent.branchMember;
        const branchId = branchMember?.branchId;
        if (!branchMember || !branchId) continue;
        const year = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].schoolYear.findFirst({
            where: {
                branchId,
                isCurrentYear: true
            },
            select: {
                id: true
            }
        });
        if (!year) continue;
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].parentFeedback.findFirst({
            where: {
                parentId: parent.id,
                branchId,
                schoolYearId: year.id,
                month
            },
            select: {
                id: true,
                rating: true,
                source: true
            }
        });
        results.push({
            parentId: parent.id,
            branchId,
            branchName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$document$2d$name$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["branchDocumentName"])(branchMember.branch) || branchMember.branch.name,
            schoolYearId: year.id,
            children: parent.students.map((student)=>resolveStudentDisplayName(student)).filter((name)=>Boolean(name)),
            status: existing ? "done" : "pending",
            ...existing ? {
                rating: existing.rating
            } : {},
            hasFeedback: Boolean(existing),
            feedbackSource: existing?.source,
            feedbackId: existing?.id
        });
    }
    return {
        month,
        calendarYear,
        label: monthLabel(month, calendarYear),
        items: results,
        pendingItems: results.filter((row)=>!row.hasFeedback)
    };
}
async function submitParentSatisfaction(params) {
    if (!Number.isFinite(params.rating) || params.rating < 1 || params.rating > 5) {
        return {
            error: "INVALID_RATING"
        };
    }
    const trimmedComment = params.comment?.trim() ?? "";
    if (params.rating <= 2 && trimmedComment.length < MIN_COMMENT_LENGTH) {
        return {
            error: "COMMENT_REQUIRED"
        };
    }
    const month = new Date().getMonth() + 1;
    const calendarYear = new Date().getFullYear();
    const parent = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].parent.findFirst({
        where: {
            branchMember: {
                branchId: params.branchId,
                role: "PARENT",
                isActive: true,
                member: {
                    userId: params.userId,
                    organizationId: params.organizationId,
                    isArchived: false
                }
            }
        },
        select: {
            id: true
        }
    });
    if (!parent) return {
        error: "PARENT_NOT_FOUND"
    };
    const currentYear = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].schoolYear.findFirst({
        where: {
            branchId: params.branchId,
            isCurrentYear: true
        },
        select: {
            id: true
        }
    });
    if (!currentYear) return {
        error: "NO_ACTIVE_SCHOOL_YEAR"
    };
    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].parentFeedback.findFirst({
        where: {
            parentId: parent.id,
            branchId: params.branchId,
            schoolYearId: currentYear.id,
            month
        },
        select: {
            id: true
        }
    });
    if (existing) return {
        error: "ALREADY_SUBMITTED"
    };
    const feedback = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].parentFeedback.create({
        data: {
            parentId: parent.id,
            branchId: params.branchId,
            schoolYearId: currentYear.id,
            rating: params.rating,
            comment: trimmedComment || null,
            month,
            source: params.source ?? "WEB"
        }
    });
    await updateDispatchMessageAfterSubmit({
        userId: params.userId,
        organizationId: params.organizationId,
        branchId: params.branchId,
        month,
        calendarYear,
        rating: params.rating
    });
    return {
        data: feedback
    };
}
async function updateDispatchMessageAfterSubmit(params) {
    const dispatch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].parentSatisfactionDispatch.findUnique({
        where: {
            userId_organizationId_month_calendarYear: {
                userId: params.userId,
                organizationId: params.organizationId,
                month: params.month,
                calendarYear: params.calendarYear
            }
        },
        select: {
            messageId: true,
            conversationId: true
        }
    });
    if (!dispatch?.messageId || !dispatch.conversationId) return;
    const message = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].message.findUnique({
        where: {
            id: dispatch.messageId
        },
        select: {
            id: true,
            body: true,
            conversationId: true
        }
    });
    if (!message) return;
    const payload = parsePayload(message.body);
    if (!payload) return;
    let touched = false;
    payload.items = payload.items.map((item)=>{
        if (item.branchId !== params.branchId || item.status === "done") return item;
        touched = true;
        return {
            ...item,
            status: "done",
            rating: params.rating
        };
    });
    if (!touched) return;
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].message.update({
        where: {
            id: message.id
        },
        data: {
            body: serializePayload(payload),
            editedAt: new Date()
        }
    });
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].conversation.update({
        where: {
            id: message.conversationId
        },
        data: {
            updatedAt: new Date()
        }
    });
    const participants = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].conversationParticipant.findMany({
        where: {
            conversationId: message.conversationId,
            leftAt: null
        },
        select: {
            userId: true
        }
    });
    const recipientUserIds = participants.map((row)=>row.userId).filter((id)=>id !== params.userId);
    void __turbopack_context__.A("[project]/lib/mobile/realtime.ts [app-rsc] (ecmascript, async loader)").then(({ publishMobileEvent })=>publishMobileEvent({
            type: "message.updated",
            organizationId: params.organizationId,
            conversationId: message.conversationId,
            messageId: message.id,
            senderId: params.userId,
            recipientUserIds
        }));
}
async function ensureMonthlySatisfactionDispatchForUser(params) {
    const now = new Date();
    const month = now.getMonth() + 1;
    const calendarYear = now.getFullYear();
    const already = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].parentSatisfactionDispatch.findUnique({
        where: {
            userId_organizationId_month_calendarYear: {
                userId: params.userId,
                organizationId: params.organizationId,
                month,
                calendarYear
            }
        },
        select: {
            id: true
        }
    });
    if (already) return {
        dispatched: false,
        reason: "already_dispatched"
    };
    const pending = await listPendingBranchesForUser({
        userId: params.userId,
        organizationId: params.organizationId,
        month,
        calendarYear
    });
    if (pending.pendingItems.length === 0) {
        return {
            dispatched: false,
            reason: "nothing_pending"
        };
    }
    const member = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findUnique({
        where: {
            organizationId_userId: {
                organizationId: params.organizationId,
                userId: params.userId
            }
        },
        select: {
            user: {
                select: {
                    id: true,
                    telephone: true,
                    banned: true,
                    statusUser: true
                }
            }
        }
    });
    const phone = member?.user?.telephone?.trim();
    const user = member?.user;
    if (!phone || !user || user.banned || user.statusUser === false) {
        return {
            dispatched: false,
            reason: "no_phone_or_inactive"
        };
    }
    const target = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mobile$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["findUserByTelephone"])(phone);
    if (!target || target.id !== params.userId) {
        return {
            dispatched: false,
            reason: "user_not_resolved"
        };
    }
    const richBody = serializePayload({
        v: 1,
        month,
        year: calendarYear,
        label: pending.label,
        items: pending.pendingItems.map((item)=>({
                parentId: item.parentId,
                branchId: item.branchId,
                branchName: item.branchName,
                schoolYearId: item.schoolYearId,
                children: item.children,
                status: "pending"
            }))
    });
    const sent = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$deliver$2d$school$2d$notify$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["deliverSchoolNotify"])({
        to: phone,
        organizationId: params.organizationId,
        parts: [
            "Votre avis mensuel est disponible sur Klambo."
        ],
        richBody
    });
    if (!sent.sent || sent.channel !== "klambo") {
        return {
            dispatched: false,
            reason: "delivery_failed"
        };
    }
    const bot = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.findFirst({
        where: {
            email: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$school$2d$notify$2d$bot$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["schoolNotifyBotEmail"])(params.organizationId, null)
        },
        select: {
            id: true
        }
    });
    if (!bot) return {
        dispatched: false,
        reason: "bot_missing_after_send"
    };
    const conversation = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].conversation.findFirst({
        where: {
            organizationId: params.organizationId,
            participants: {
                some: {
                    userId: params.userId,
                    leftAt: null
                }
            },
            AND: [
                {
                    participants: {
                        some: {
                            userId: bot.id,
                            leftAt: null
                        }
                    }
                }
            ]
        },
        orderBy: {
            updatedAt: "desc"
        },
        select: {
            id: true
        }
    });
    if (!conversation) {
        return {
            dispatched: false,
            reason: "conversation_not_found"
        };
    }
    const convo = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].conversation.findUnique({
        where: {
            id: conversation.id
        },
        select: {
            id: true,
            messages: {
                orderBy: {
                    createdAt: "desc"
                },
                take: 1,
                select: {
                    id: true
                }
            }
        }
    });
    const messageId = convo?.messages[0]?.id ?? null;
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].parentSatisfactionDispatch.create({
        data: {
            userId: params.userId,
            organizationId: params.organizationId,
            month,
            calendarYear,
            conversationId: conversation.id,
            messageId
        }
    });
    return {
        dispatched: true,
        conversationId: conversation.id,
        messageId
    };
}
async function dispatchMonthlyParentSatisfaction(params) {
    const memberships = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findMany({
        where: {
            ...params?.organizationId ? {
                organizationId: params.organizationId
            } : {},
            isArchived: false,
            branchMember: {
                some: {
                    role: "PARENT",
                    isActive: true,
                    branch: {
                        isActive: true
                    }
                }
            }
        },
        select: {
            userId: true,
            organizationId: true
        },
        distinct: [
            "userId",
            "organizationId"
        ]
    });
    let dispatched = 0;
    for (const item of memberships){
        const result = await ensureMonthlySatisfactionDispatchForUser({
            userId: item.userId,
            organizationId: item.organizationId
        });
        if (result.dispatched) dispatched += 1;
    }
    return {
        targets: memberships.length,
        dispatched
    };
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/payment-discount.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EMPTY_DISCOUNT",
    ()=>EMPTY_DISCOUNT,
    "computeScopedDiscountAmount",
    ()=>computeScopedDiscountAmount,
    "getBestDiscountInfo",
    ()=>getBestDiscountInfo,
    "getBestDiscountInfoByParentIds",
    ()=>getBestDiscountInfoByParentIds,
    "parentAccessibleInBranchWhere",
    ()=>parentAccessibleInBranchWhere,
    "studentAccessibleInBranchWhere",
    ()=>studentAccessibleInBranchWhere
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-capabilities.ts [app-rsc] (ecmascript)");
;
const EMPTY_DISCOUNT = {
    percentage: 0,
    typeFraisId: null,
    typeFraisName: null
};
function studentAccessibleInBranchWhere(branchId) {
    return {
        OR: [
            {
                branchMember: {
                    branchId
                }
            },
            {
                branchLinks: {
                    some: {
                        targetBranchId: branchId,
                        isActive: true
                    }
                }
            },
            {
                classEnrollment: {
                    some: {
                        branchId,
                        statusEnrollment: true
                    }
                }
            }
        ]
    };
}
function parentAccessibleInBranchWhere(parentId, branchId) {
    return {
        id: parentId,
        OR: [
            {
                branchMember: {
                    branchId
                }
            },
            {
                students: {
                    some: studentAccessibleInBranchWhere(branchId)
                }
            }
        ]
    };
}
function computeScopedDiscountAmount(items, discount) {
    const percentage = Math.max(0, Number(discount.percentage) || 0);
    if (percentage <= 0) return 0;
    const eligibleBase = items.reduce((sum, item)=>{
        const base = Math.max(Number(item.base) || 0, 0);
        if (!base) return sum;
        if (discount.typeFraisId) {
            return item.typeFraisId === discount.typeFraisId ? sum + base : sum;
        }
        return sum + base;
    }, 0);
    return eligibleBase * percentage / 100;
}
/** Taille max d'une liste `IN (...)` envoyée à Postgres en une requête. */ const PARENT_ID_CHUNK = 1000;
function pickBestRule(parentId, studentCount, hasOrphan, rules) {
    const parentRule = rules.find((rule)=>rule.scope === "PARENT" && rule.parentId === parentId) ?? null;
    // Équivalent de `minChildren <= studentCount ORDER BY minChildren DESC`.
    const groupRule = rules.filter((rule)=>rule.scope === "GROUP" && rule.minChildren != null && rule.minChildren <= studentCount).sort((a, b)=>(b.minChildren ?? 0) - (a.minChildren ?? 0))[0] ?? null;
    const categoryRule = hasOrphan ? rules.find((rule)=>rule.scope === "ORPHAN") ?? null : null;
    const candidates = [
        parentRule,
        groupRule,
        categoryRule
    ].filter((rule)=>Boolean(rule && (rule.percentage ?? 0) > 0));
    if (candidates.length === 0) return EMPTY_DISCOUNT;
    const best = candidates.reduce((current, rule)=>rule.percentage > current.percentage ? rule : current);
    return {
        percentage: best.percentage,
        typeFraisId: best.typeFraisId ?? null,
        typeFraisName: best.typeFrais?.nameType ?? null
    };
}
async function getBestDiscountInfoByParentIds(tx, parentIds, branchId) {
    const ids = Array.from(new Set(parentIds)).filter(Boolean);
    const result = new Map();
    for (const id of ids)result.set(id, EMPTY_DISCOUNT);
    if (ids.length === 0) return result;
    const branch = await tx.branch.findFirst({
        where: {
            id: branchId
        },
        select: {
            typebranch: true
        }
    });
    // Atelier : aucun mélange avec les remises scolaires ; frais isolés, 0 remise.
    if (!branch || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAtelierBranch"])(branch.typebranch) || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["usesPaymentDiscountsForBranch"])(branch.typebranch)) {
        return result;
    }
    const rules = await tx.discountRule.findMany({
        where: {
            branchId,
            scope: {
                in: [
                    "PARENT",
                    "GROUP",
                    "ORPHAN"
                ]
            }
        },
        select: {
            id: true,
            scope: true,
            parentId: true,
            minChildren: true,
            percentage: true,
            typeFraisId: true,
            typeFrais: {
                select: {
                    id: true,
                    nameType: true
                }
            }
        },
        orderBy: {
            id: "asc"
        }
    });
    // Aucune règle positive : inutile de charger les parents.
    if (!rules.some((rule)=>(rule.percentage ?? 0) > 0)) return result;
    for(let start = 0; start < ids.length; start += PARENT_ID_CHUNK){
        const chunk = ids.slice(start, start + PARENT_ID_CHUNK);
        const parents = await tx.parent.findMany({
            where: {
                id: {
                    in: chunk
                },
                OR: [
                    {
                        branchMember: {
                            branchId
                        }
                    },
                    {
                        students: {
                            some: studentAccessibleInBranchWhere(branchId)
                        }
                    }
                ]
            },
            select: {
                id: true,
                students: {
                    where: studentAccessibleInBranchWhere(branchId),
                    select: {
                        category: true
                    }
                }
            }
        });
        for (const parent of parents){
            result.set(parent.id, pickBestRule(parent.id, parent.students.length, parent.students.some((student)=>student.category === "ORPHAN"), rules));
        }
    }
    return result;
}
async function getBestDiscountInfo(tx, parentId, branchId) {
    const map = await getBestDiscountInfoByParentIds(tx, [
        parentId
    ], branchId);
    return map.get(parentId) ?? EMPTY_DISCOUNT;
}
}),
"[project]/lib/optional-frais.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Frais non obligatoire (ex. uniforme).
 *
 * Tant qu'aucun paiement n'a été alloué à ce frais pour l'inscription,
 * il n'entre pas au compte de l'élève. Dès qu'il est accepté (coché au
 * paiement et payé, même partiellement), il devient dû — priorité 0.
 */ __turbopack_context__.s([
    "isFraisChargedOnAccount",
    ()=>isFraisChargedOnAccount,
    "resolveFraisPriority",
    ()=>resolveFraisPriority
]);
function isFraisChargedOnAccount(isOptional, alreadyPaid) {
    if (!isOptional) return true;
    return alreadyPaid > 0;
}
function resolveFraisPriority(isOptional, priority) {
    if (isOptional) return 0;
    return priority ?? 99;
}
}),
"[project]/lib/student-announcements.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "buildStudentAnnouncementsData",
    ()=>buildStudentAnnouncementsData
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-rsc] (ecmascript) <locals>");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
function formatAnnouncementDate(value) {
    if (!value) return null;
    return new Intl.DateTimeFormat("fr-FR", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    }).format(value);
}
async function buildStudentAnnouncementsData(branchId, organizationId, classIds, schoolYearId) {
    const uniqueClassIds = Array.from(new Set(classIds.filter(Boolean)));
    const events = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].calendarEvent.findMany({
        where: {
            branchId,
            isArchived: false,
            ...schoolYearId ? {
                schoolYearId
            } : {},
            OR: [
                {
                    classeId: null,
                    classeIds: {
                        isEmpty: true
                    }
                },
                ...uniqueClassIds.length > 0 ? [
                    {
                        classeId: {
                            in: uniqueClassIds
                        }
                    },
                    {
                        classeIds: {
                            hasSome: uniqueClassIds
                        }
                    }
                ] : []
            ]
        },
        include: {
            classe: {
                select: {
                    nameClasse: true,
                    codeClasse: true
                }
            },
            eventType: {
                select: {
                    name: true
                }
            }
        },
        orderBy: {
            dateStart: "desc"
        },
        take: 50
    });
    const items = events.map((event)=>{
        const isForAll = !event.classeId && (!event.classeIds || event.classeIds.length === 0);
        const classLabel = event.classe?.nameClasse || event.classe?.codeClasse || "Classe cible";
        return {
            id: event.id,
            title: event.title?.trim() || "Annonce",
            description: event.description?.trim() || null,
            dateStartLabel: formatAnnouncementDate(event.dateStart) ?? "-",
            dateEndLabel: formatAnnouncementDate(event.dateEnd),
            location: event.location?.trim() || null,
            audienceLabel: isForAll ? "Toute l'ecole" : classLabel,
            audienceScope: isForAll ? "all" : "class",
            eventTypeName: event.eventType?.name?.trim() || null,
            image: event.image ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["normalizeImageSrc"])(event.image) : null
        };
    });
    return {
        items
    };
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/active-status.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Filtres « actif » pour les compteurs (dashboard, listings).
 * Aligné sur le personnel : `isActive` + `branchMember.isActive`.
 * `null` = actif pour les statuts historiques (classes, comme les cours).
 */ __turbopack_context__.s([
    "activeClasseStatusFilter",
    ()=>activeClasseStatusFilter,
    "activeClasseWhere",
    ()=>activeClasseWhere,
    "activePersonnelProfileFilter",
    ()=>activePersonnelProfileFilter,
    "activeStudentFilter",
    ()=>activeStudentFilter,
    "activeTeacherProfileFilter",
    ()=>activeTeacherProfileFilter,
    "isClasseActive",
    ()=>isClasseActive
]);
const activeClasseStatusFilter = {
    OR: [
        {
            statusClasse: true
        },
        {
            statusClasse: null
        }
    ]
};
function isClasseActive(statusClasse) {
    return statusClasse !== false;
}
function activeClasseWhere(classScope = {}) {
    return {
        AND: [
            classScope,
            activeClasseStatusFilter
        ]
    };
}
function activeStudentFilter(branchId) {
    return {
        OR: [
            {
                branchMember: {
                    isActive: true
                }
            },
            {
                branchLinks: {
                    some: {
                        targetBranchId: branchId,
                        isActive: true
                    }
                }
            }
        ]
    };
}
const activeTeacherProfileFilter = {
    isActive: true,
    branchMember: {
        isActive: true
    }
};
const activePersonnelProfileFilter = {
    isActive: true,
    branchMember: {
        isActive: true
    }
};
}),
];

//# sourceMappingURL=lib_20a72b0a._.js.map