module.exports = [
"[project]/src/redis/redis.ts [app-rsc] (ecmascript, async loader)", ((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.resolve().then(() => {
        return parentImport("[project]/src/redis/redis.ts [app-rsc] (ecmascript)");
    });
});
}),
"[project]/lib/mobile/call-push.ts [app-rsc] (ecmascript, async loader)", ((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.all([
  "server/chunks/ssr/lib_mobile_call-push_ts_8a47d781._.js"
].map((chunk) => __turbopack_context__.l(chunk))).then(() => {
        return parentImport("[project]/lib/mobile/call-push.ts [app-rsc] (ecmascript)");
    });
});
}),
];