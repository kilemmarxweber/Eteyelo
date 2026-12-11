module.exports = [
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
];

//# sourceMappingURL=lib_notify_notify-message-card_ts_4f2ad41e._.js.map