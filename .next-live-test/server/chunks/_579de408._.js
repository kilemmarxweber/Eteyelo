module.exports = [
"[project]/src/redis/redis.ts [app-route] (ecmascript, async loader)", ((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.resolve().then(() => {
        return parentImport("[project]/src/redis/redis.ts [app-route] (ecmascript)");
    });
});
}),
"[project]/lib/mobile/call-push.ts [app-route] (ecmascript, async loader)", ((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.all([
  "server/chunks/lib_mobile_call-push_ts_470966a5._.js"
].map((chunk) => __turbopack_context__.l(chunk))).then(() => {
        return parentImport("[project]/lib/mobile/call-push.ts [app-route] (ecmascript)");
    });
});
}),
];