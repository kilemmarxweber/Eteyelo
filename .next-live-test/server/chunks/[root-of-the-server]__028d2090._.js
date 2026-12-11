module.exports = [
"[externals]/bullmq [external] (bullmq, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("bullmq", () => require("bullmq"));

module.exports = mod;
}),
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
"[project]/src/redis/queues/email.queue.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EMAIL_QUEUE_NAME",
    ()=>EMAIL_QUEUE_NAME,
    "emailQueue",
    ()=>emailQueue,
    "getEmailQueue",
    ()=>getEmailQueue
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/server-only/empty.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$bullmq__$5b$external$5d$__$28$bullmq$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/bullmq [external] (bullmq, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redis$2f$redis$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/redis/redis.ts [app-route] (ecmascript)");
;
;
;
const EMAIL_QUEUE_NAME = "email-queue";
let _emailQueue = null;
let _resetBound = false;
function bindReset() {
    if (_resetBound) return;
    _resetBound = true;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redis$2f$redis$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["onRedisConnectionReset"])(()=>{
        if (_emailQueue) {
            void _emailQueue.close().catch(()=>undefined);
            _emailQueue = null;
        }
    });
}
function getEmailQueue() {
    bindReset();
    if (!_emailQueue) {
        _emailQueue = new __TURBOPACK__imported__module__$5b$externals$5d2f$bullmq__$5b$external$5d$__$28$bullmq$2c$__cjs$29$__["Queue"](EMAIL_QUEUE_NAME, {
            connection: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redis$2f$redis$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getRedisConnection"])(),
            defaultJobOptions: {
                attempts: 1,
                removeOnComplete: 100,
                removeOnFail: 200
            }
        });
    }
    return _emailQueue;
}
const emailQueue = new Proxy({}, {
    get (_target, prop, receiver) {
        const queue = getEmailQueue();
        const value = Reflect.get(queue, prop, receiver);
        return typeof value === "function" ? value.bind(queue) : value;
    }
});
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__028d2090._.js.map