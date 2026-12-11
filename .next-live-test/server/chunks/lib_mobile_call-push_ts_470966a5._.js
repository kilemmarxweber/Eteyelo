module.exports = [
"[project]/lib/mobile/call-push.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "buildFcmCallMessage",
    ()=>buildFcmCallMessage,
    "buildFcmMessagePush",
    ()=>buildFcmMessagePush,
    "dispatchCallPush",
    ()=>dispatchCallPush,
    "dispatchMessagePush",
    ()=>dispatchMessagePush,
    "readCallPushToken",
    ()=>readCallPushToken,
    "saveCallPushToken",
    ()=>saveCallPushToken,
    "shouldSendCallPush",
    ()=>shouldSendCallPush
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
const memory = new Map();
let tableReady = false;
function shouldSendCallPush(serverKey) {
    return Boolean(serverKey && serverKey.trim());
}
function buildFcmCallMessage(params) {
    return {
        to: params.token,
        priority: "high",
        content_available: true,
        data: {
            type: "call.offer",
            callId: params.callId,
            callerName: params.callerName,
            kind: params.kind
        }
    };
}
async function ensureTable() {
    if (tableReady) return;
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS call_push_token (
      user_id TEXT PRIMARY KEY,
      token TEXT NOT NULL,
      platform TEXT NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
    tableReady = true;
}
async function saveCallPushToken(params) {
    memory.set(params.userId, {
        token: params.token,
        platform: params.platform
    });
    try {
        await ensureTable();
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$executeRaw`
      INSERT INTO call_push_token (user_id, token, platform, updated_at)
      VALUES (${params.userId}, ${params.token}, ${params.platform}, NOW())
      ON CONFLICT (user_id) DO UPDATE
      SET token = ${params.token},
          platform = ${params.platform},
          updated_at = NOW()
    `;
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        console.warn(`[call-push] postgres write failed: ${message}`);
    }
}
async function readCallPushToken(userId) {
    try {
        await ensureTable();
        const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$queryRaw`
      SELECT token, platform FROM call_push_token WHERE user_id = ${userId} LIMIT 1
    `;
        if (rows[0]) {
            memory.set(userId, rows[0]);
            return rows[0];
        }
    } catch  {
    // repli mémoire
    }
    return memory.get(userId) ?? null;
}
async function dispatchCallPush(params) {
    const serverKey = process.env.FCM_SERVER_KEY;
    if (!shouldSendCallPush(serverKey)) {
        return {
            sent: 0,
            skipped: "no-fcm-key"
        };
    }
    const row = await readCallPushToken(params.userId);
    if (!row?.token) return {
        sent: 0,
        skipped: "no-token"
    };
    const body = buildFcmCallMessage({
        token: row.token,
        callId: params.callId,
        callerName: params.callerName,
        kind: params.kind
    });
    const send = params.fetchImpl ?? fetch;
    const response = await send("https://fcm.googleapis.com/fcm/send", {
        method: "POST",
        headers: {
            Authorization: `key=${serverKey}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
    });
    return {
        sent: response.ok ? 1 : 0,
        skipped: null
    };
}
async function buildFcmMessagePush(params) {
    return {
        to: params.token,
        priority: "high",
        notification: {
            title: params.title,
            body: params.body
        },
        data: {
            type: "message.created",
            conversationId: params.conversationId
        }
    };
}
async function dispatchMessagePush(params) {
    const serverKey = process.env.FCM_SERVER_KEY;
    if (!shouldSendCallPush(serverKey)) {
        return {
            sent: 0,
            skipped: "no-fcm-key"
        };
    }
    let sent = 0;
    const send = params.fetchImpl ?? fetch;
    for (const userId of params.userIds){
        const row = await readCallPushToken(userId);
        if (!row?.token) continue;
        const payload = await buildFcmMessagePush({
            token: row.token,
            conversationId: params.conversationId,
            title: params.title,
            body: params.body
        });
        try {
            const response = await send("https://fcm.googleapis.com/fcm/send", {
                method: "POST",
                headers: {
                    Authorization: `key=${serverKey}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });
            if (response.ok) sent += 1;
        } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            console.warn(`[call-push] message fcm failed: ${message}`);
        }
    }
    return {
        sent,
        skipped: null
    };
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=lib_mobile_call-push_ts_470966a5._.js.map