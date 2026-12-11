module.exports = [
"[externals]/ioredis [external] (ioredis, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("ioredis", () => require("ioredis"));

module.exports = mod;
}),
"[project]/src/redis/redis.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// src/redis/redis.ts
__turbopack_context__.s([
    "connection",
    ()=>connection,
    "ensureRedisReady",
    ()=>ensureRedisReady,
    "getRedisConnection",
    ()=>getRedisConnection,
    "onRedisConnectionReset",
    ()=>onRedisConnectionReset,
    "resetRedisConnection",
    ()=>resetRedisConnection
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$ioredis__$5b$external$5d$__$28$ioredis$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/ioredis [external] (ioredis, cjs)");
;
/**
 * Connexion Redis lazy + tolérante : sans Redis local (Docker arrêté),
 * l'app ne spam plus ECONNREFUSED et les pages hors files BullMQ restent utilisables.
 */ let _connection = null;
const resetListeners = new Set();
function createConnection() {
    const url = process.env.REDIS_URL?.trim() || "redis://127.0.0.1:6379";
    const client = new __TURBOPACK__imported__module__$5b$externals$5d2f$ioredis__$5b$external$5d$__$28$ioredis$2c$__cjs$29$__["default"](url, {
        maxRetriesPerRequest: null,
        enableOfflineQueue: false,
        lazyConnect: true,
        connectTimeout: 1500,
        retryStrategy (times) {
            if (times > 3) return null;
            return Math.min(times * 200, 1000);
        }
    });
    client.on("error", (error)=>{
        // Évite le flood console (ioredis réémet à chaque tentative).
        if (error?.code === "ECONNREFUSED" || error?.code === "ECONNRESET" || error?.code === "ETIMEDOUT" || error?.message === "Connection is closed." || error?.message === "aborted") {
            return;
        }
        console.error("[redis]", error.message);
    });
    return client;
}
function getRedisConnection() {
    if (!_connection) {
        _connection = createConnection();
    }
    return _connection;
}
function onRedisConnectionReset(listener) {
    resetListeners.add(listener);
    return ()=>resetListeners.delete(listener);
}
function resetRedisConnection() {
    if (_connection) {
        const old = _connection;
        _connection = null;
        try {
            // Garder un handler d'erreur pendant la coupure pour éviter uncaughtException.
            old.on("error", ()=>undefined);
            old.disconnect();
            old.removeAllListeners();
        } catch  {
        // ignore
        }
    }
    for (const listener of resetListeners){
        try {
            listener();
        } catch  {
        // ignore
        }
    }
}
async function ensureRedisReady(timeoutMs = 1500) {
    let redis = getRedisConnection();
    if (redis.status === "ready") return redis;
    if (redis.status === "end" || redis.status === "close" || redis.status === "wait") {
        if (redis.status === "end" || redis.status === "close") {
            resetRedisConnection();
            redis = getRedisConnection();
        }
        if (redis.status !== "ready") {
            try {
                await Promise.race([
                    redis.connect(),
                    new Promise((_, reject)=>setTimeout(()=>reject(new Error("Redis connect timeout")), timeoutMs))
                ]);
            } catch (error) {
                resetRedisConnection();
                throw error;
            }
        }
        return redis;
    }
    if (redis.status === "connecting" || redis.status === "connect" || redis.status === "reconnecting") {
        try {
            await new Promise((resolve, reject)=>{
                const timeout = setTimeout(()=>{
                    cleanup();
                    reject(new Error("Redis connect timeout"));
                }, timeoutMs);
                const onReady = ()=>{
                    cleanup();
                    resolve();
                };
                const onEnd = ()=>{
                    cleanup();
                    reject(new Error("Redis connection ended"));
                };
                const cleanup = ()=>{
                    clearTimeout(timeout);
                    redis.off("ready", onReady);
                    redis.off("end", onEnd);
                };
                if (redis.status === "ready") {
                    cleanup();
                    resolve();
                    return;
                }
                redis.once("ready", onReady);
                redis.once("end", onEnd);
            });
        } catch (error) {
            resetRedisConnection();
            throw error;
        }
    }
    return redis;
}
const connection = new Proxy({}, {
    get (_target, prop, receiver) {
        const client = getRedisConnection();
        const value = Reflect.get(client, prop, receiver);
        return typeof value === "function" ? value.bind(client) : value;
    }
});
}),
"[project]/lib/mobile/realtime.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MOBILE_WS_CHANNEL",
    ()=>MOBILE_WS_CHANNEL,
    "publishMobileEvent",
    ()=>publishMobileEvent,
    "realtimeAudience",
    ()=>realtimeAudience
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redis$2f$redis$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/redis/redis.ts [app-route] (ecmascript)");
;
const MOBILE_WS_CHANNEL = "klambo:mobile:events";
function realtimeAudience(event) {
    if (!("recipientUserIds" in event)) {
        if ("toUserId" in event && event.toUserId) return [
            event.toUserId
        ];
        return [];
    }
    const ids = [
        ...event.recipientUserIds
    ];
    if ((event.type === "message.created" || event.type === "message.updated" || event.type === "message.deleted") && event.senderId && !ids.includes(event.senderId)) {
        ids.push(event.senderId);
    }
    return ids;
}
async function publishMobileEvent(event) {
    const attempt = async ()=>{
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redis$2f$redis$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ensureRedisReady"])(2000);
        const redis = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redis$2f$redis$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getRedisConnection"])();
        if (redis.status !== "ready") {
            throw new Error(`Redis not ready (${redis.status})`);
        }
        // ping : détecte un socket « ready » mais déjà mort
        await Promise.race([
            redis.ping(),
            new Promise((_, reject)=>setTimeout(()=>reject(new Error("Redis ping timeout")), 1500))
        ]);
        await redis.publish(MOBILE_WS_CHANNEL, JSON.stringify(event));
    };
    try {
        await attempt();
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error ?? "unknown");
        const recoverable = /ECONNRESET|ECONNREFUSED|aborted|timeout|not ready|connection (is )?closed|connection ended|Redis connect|Redis ping/i.test(message);
        if (recoverable) {
            try {
                const { resetRedisConnection } = await __turbopack_context__.A("[project]/src/redis/redis.ts [app-route] (ecmascript, async loader)");
                resetRedisConnection();
                await attempt();
            } catch (retryError) {
                const retryMsg = retryError instanceof Error ? retryError.message : String(retryError ?? "unknown");
                // Redis absent : message déjà en DB, inbox au prochain fetch HTTP.
                console.warn(`[mobile-realtime] push WS indisponible (Redis): ${retryMsg}`);
            }
        } else {
            console.warn(`[mobile-realtime] publish failed: ${message}`);
        }
    }
    // FCM (app tuée) — indépendant de Redis.
    if (event.type === "message.created" && event.recipientUserIds.length > 0) {
        void __turbopack_context__.A("[project]/lib/mobile/call-push.ts [app-route] (ecmascript, async loader)").then(({ dispatchMessagePush })=>dispatchMessagePush({
                userIds: event.recipientUserIds,
                conversationId: event.conversationId,
                title: event.senderName?.trim() || "Klambo",
                body: (event.bodyPreview ?? "Nouveau message").slice(0, 160)
            }));
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__e33f5b5e._.js.map