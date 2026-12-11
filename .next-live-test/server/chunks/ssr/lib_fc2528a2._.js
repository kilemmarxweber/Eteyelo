module.exports = [
"[project]/lib/mobile/realtime.ts [app-rsc] (ecmascript, async loader)", ((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.all([
  "server/chunks/ssr/_24a3aa3c._.js",
  "server/chunks/ssr/[root-of-the-server]__74db729d._.js"
].map((chunk) => __turbopack_context__.l(chunk))).then(() => {
        return parentImport("[project]/lib/mobile/realtime.ts [app-rsc] (ecmascript)");
    });
});
}),
"[project]/lib/zindua.ts [app-rsc] (ecmascript, async loader)", ((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.resolve().then(() => {
        return parentImport("[project]/lib/zindua.ts [app-rsc] (ecmascript)");
    });
});
}),
];