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
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0b103961._.js.map