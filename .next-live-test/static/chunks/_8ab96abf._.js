(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/theme-provider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeProvider",
    ()=>ThemeProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-themes/dist/index.mjs [app-client] (ecmascript)");
"use client";
;
;
function ThemeProvider(param) {
    let { children, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ThemeProvider"], {
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/theme-provider.tsx",
        lineNumber: 10,
        columnNumber: 10
    }, this);
}
_c = ThemeProvider;
var _c;
__turbopack_context__.k.register(_c, "ThemeProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/user-locale-sync.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "UserLocaleSync",
    ()=>UserLocaleSync
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$locale$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/user-locale.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function UserLocaleSync(param) {
    let { userId, preferredLocale } = param;
    _s();
    const lastUserRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(userId);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "UserLocaleSync.useEffect": ()=>{
            if (lastUserRef.current !== userId) {
                lastUserRef.current = userId;
            }
            const next = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$locale$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeUserLocale"])(preferredLocale);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$locale$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["writeUserLocalePreference"])(next, userId);
            document.documentElement.lang = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$locale$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["intlLocaleFromUserLocale"])(next);
        }
    }["UserLocaleSync.useEffect"], [
        userId,
        preferredLocale
    ]);
    return null;
}
_s(UserLocaleSync, "7oScNfCNt+YiW0T2D94Be3eA7Ps=");
_c = UserLocaleSync;
var _c;
__turbopack_context__.k.register(_c, "UserLocaleSync");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/data:0785ea [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"40599fa18b31b249efeda09871b0cc22dfd2fe0d80":"updateUserThemeAction"},"lib/user-theme.action.ts",""] */ __turbopack_context__.s([
    "updateUserThemeAction",
    ()=>updateUserThemeAction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var updateUserThemeAction = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("40599fa18b31b249efeda09871b0cc22dfd2fe0d80", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "updateUserThemeAction"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vdXNlci10aGVtZS5hY3Rpb24udHMiXSwic291cmNlc0NvbnRlbnQiOlsiXCJ1c2Ugc2VydmVyXCI7XG5cbmltcG9ydCB7IGhlYWRlcnMgfSBmcm9tIFwibmV4dC9oZWFkZXJzXCI7XG5cbmltcG9ydCB7IGF1dGggfSBmcm9tIFwiQC9saWIvYXV0aFwiO1xuaW1wb3J0IHsgcHJpc21hIH0gZnJvbSBcIkAvbGliL3ByaXNtYVwiO1xuaW1wb3J0IHsgaXNVc2VyVGhlbWUsIHR5cGUgVXNlclRoZW1lIH0gZnJvbSBcIkAvbGliL3VzZXItdGhlbWVcIjtcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHVwZGF0ZVVzZXJUaGVtZUFjdGlvbih0aGVtZTogVXNlclRoZW1lKSB7XG4gIGlmICghaXNVc2VyVGhlbWUodGhlbWUpKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFwiVGjDqG1lIGludmFsaWRlXCIpO1xuICB9XG5cbiAgY29uc3Qgc2Vzc2lvbiA9IGF3YWl0IGF1dGguYXBpLmdldFNlc3Npb24oe1xuICAgIGhlYWRlcnM6IGF3YWl0IGhlYWRlcnMoKSxcbiAgfSk7XG5cbiAgaWYgKCFzZXNzaW9uPy51c2VyPy5pZCkge1xuICAgIHRocm93IG5ldyBFcnJvcihcIk5vbiBhdXRoZW50aWZpw6lcIik7XG4gIH1cblxuICBhd2FpdCBwcmlzbWEudXNlci51cGRhdGUoe1xuICAgIHdoZXJlOiB7IGlkOiBzZXNzaW9uLnVzZXIuaWQgfSxcbiAgICBkYXRhOiB7IHRoZW1lIH0sXG4gIH0pO1xuXG4gIHJldHVybiB7IG9rOiB0cnVlIGFzIGNvbnN0LCB0aGVtZSB9O1xufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJ1U0FRc0IifQ==
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/user-theme.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "USER_THEME_VALUES",
    ()=>USER_THEME_VALUES,
    "isUserTheme",
    ()=>isUserTheme,
    "normalizeUserTheme",
    ()=>normalizeUserTheme,
    "userThemeStorageKey",
    ()=>userThemeStorageKey
]);
const USER_THEME_VALUES = [
    "light",
    "dark",
    "system"
];
function isUserTheme(value) {
    return typeof value === "string" && USER_THEME_VALUES.includes(value);
}
function normalizeUserTheme(value) {
    return isUserTheme(value) ? value : "light";
}
function userThemeStorageKey(userId) {
    return "eteyelo-theme-".concat(userId);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/user-theme-sync.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "UserThemeSync",
    ()=>UserThemeSync
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-themes/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$3a$0785ea__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/lib/data:0785ea [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/user-theme.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function UserThemeSync(param) {
    let { userId, preferredTheme } = param;
    _s();
    const { theme, setTheme } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"])();
    const lastSavedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeUserTheme"])(preferredTheme));
    const lastUserRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(userId);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "UserThemeSync.useEffect": ()=>{
            if (lastUserRef.current === userId) return;
            lastUserRef.current = userId;
            const next = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeUserTheme"])(preferredTheme);
            lastSavedRef.current = next;
            setTheme(next);
        }
    }["UserThemeSync.useEffect"], [
        userId,
        preferredTheme,
        setTheme
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "UserThemeSync.useEffect": ()=>{
            if (!theme || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isUserTheme"])(theme)) return;
            if (theme === lastSavedRef.current) return;
            const handle = window.setTimeout({
                "UserThemeSync.useEffect.handle": ()=>{
                    void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$3a$0785ea__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["updateUserThemeAction"])(theme).then({
                        "UserThemeSync.useEffect.handle": ()=>{
                            lastSavedRef.current = theme;
                        }
                    }["UserThemeSync.useEffect.handle"]).catch({
                        "UserThemeSync.useEffect.handle": (err)=>{
                            console.error("[UserThemeSync] échec sauvegarde thème:", err);
                        }
                    }["UserThemeSync.useEffect.handle"]);
                }
            }["UserThemeSync.useEffect.handle"], 250);
            return ({
                "UserThemeSync.useEffect": ()=>window.clearTimeout(handle)
            })["UserThemeSync.useEffect"];
        }
    }["UserThemeSync.useEffect"], [
        theme
    ]);
    return null;
}
_s(UserThemeSync, "Td8kDJcgvZgQpBXoJa/0dzzd42c=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"]
    ];
});
_c = UserThemeSync;
var _c;
__turbopack_context__.k.register(_c, "UserThemeSync");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/admin/session-lock/data:fefb2d [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"4041b0ef9ea44d2002a2a8df4b2d14f47ad55d3320":"restoreSessionLockContextAction"},"app/admin/session-lock/restore-context.action.ts",""] */ __turbopack_context__.s([
    "restoreSessionLockContextAction",
    ()=>restoreSessionLockContextAction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var restoreSessionLockContextAction = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("4041b0ef9ea44d2002a2a8df4b2d14f47ad55d3320", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "restoreSessionLockContextAction"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vcmVzdG9yZS1jb250ZXh0LmFjdGlvbi50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzZXJ2ZXJcIjtcblxuaW1wb3J0IHsgaGVhZGVycyB9IGZyb20gXCJuZXh0L2hlYWRlcnNcIjtcblxuaW1wb3J0IHsgYXV0aCB9IGZyb20gXCJAL2xpYi9hdXRoXCI7XG5pbXBvcnQgeyBzZXRBY3RpdmVPcmdhbml6YXRpb25BbmRCcmFuY2ggfSBmcm9tIFwiQC9saWIvYXV0aC9zZXQtYWN0aXZlLWNvbnRleHRcIjtcbmltcG9ydCB7IGd1YXJkT3JnYW5pemF0aW9uQWNjZXNzIH0gZnJvbSBcIkAvbGliL2F1dGgvcmVxdWlyZS1vcmdhbml6YXRpb24tcGVybWlzc2lvblwiO1xuXG4vKipcbiAqIFJlc3RhdXJlIGwnb3JnYW5pc2F0aW9uIC8gYnJhbmNoZSBhY3RpdmVzIGFwcsOocyB1biByZS1sb2dpblxuICogZGVwdWlzIGxlIHNvZnQtbG9jayBkZSBzZXNzaW9uIChub3V2ZWxsZSBzZXNzaW9uIEJldHRlciBBdXRoKS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHJlc3RvcmVTZXNzaW9uTG9ja0NvbnRleHRBY3Rpb24ocGFyYW1zOiB7XG4gIG9yZ2FuaXphdGlvbklkOiBzdHJpbmcgfCBudWxsO1xuICBicmFuY2hJZDogc3RyaW5nIHwgbnVsbDtcbn0pOiBQcm9taXNlPHsgb2s6IHRydWUgfSB8IHsgb2s6IGZhbHNlOyBtZXNzYWdlOiBzdHJpbmcgfT4ge1xuICBjb25zdCB7IG9yZ2FuaXphdGlvbklkLCBicmFuY2hJZCB9ID0gcGFyYW1zO1xuICBpZiAoIW9yZ2FuaXphdGlvbklkKSB7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUgfTtcbiAgfVxuXG4gIGNvbnN0IGd1YXJkID0gYXdhaXQgZ3VhcmRPcmdhbml6YXRpb25BY2Nlc3Mob3JnYW5pemF0aW9uSWQpO1xuICBpZiAoIWd1YXJkLm9rKSB7XG4gICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiBndWFyZC5tZXNzYWdlIH07XG4gIH1cblxuICBjb25zdCByZXF1ZXN0SGVhZGVycyA9IGF3YWl0IGhlYWRlcnMoKTtcbiAgY29uc3Qgc2Vzc2lvbiA9IGF3YWl0IGF1dGguYXBpLmdldFNlc3Npb24oeyBoZWFkZXJzOiByZXF1ZXN0SGVhZGVycyB9KTtcbiAgaWYgKCFzZXNzaW9uPy5zZXNzaW9uPy5pZCB8fCAhc2Vzc2lvbi51c2VyPy5pZCkge1xuICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogXCJTZXNzaW9uIGludHJvdXZhYmxlLlwiIH07XG4gIH1cblxuICB0cnkge1xuICAgIGF3YWl0IHNldEFjdGl2ZU9yZ2FuaXphdGlvbkFuZEJyYW5jaCh7XG4gICAgICBvcmdhbml6YXRpb25JZCxcbiAgICAgIGJyYW5jaElkLFxuICAgICAgdXNlcklkOiBzZXNzaW9uLnVzZXIuaWQsXG4gICAgICBhcHBSb2xlOiBndWFyZC5jb250ZXh0LmFwcFJvbGUsXG4gICAgICBzZXNzaW9uSWQ6IHNlc3Npb24uc2Vzc2lvbi5pZCxcbiAgICAgIHJlcXVlc3RIZWFkZXJzLFxuICAgIH0pO1xuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGNvbnN0IG1lc3NhZ2UgPVxuICAgICAgZXJyb3IgaW5zdGFuY2VvZiBFcnJvclxuICAgICAgICA/IGVycm9yLm1lc3NhZ2VcbiAgICAgICAgOiBcIkltcG9zc2libGUgZGUgcmVzdGF1cmVyIGxlIGNvbnRleHRlIGRlIHNlc3Npb24uXCI7XG4gICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlIH07XG4gIH1cblxuICByZXR1cm4geyBvazogdHJ1ZSB9O1xufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJ5VUFZc0IifQ==
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/button.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button,
    "buttonVariants",
    ()=>buttonVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-slot/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript) <locals>");
;
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])(// Style coccinelle : compact, bordure transparente, anneau de focus doux,
// léger enfoncement au clic. Icônes à 16 px par défaut.
"inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground hover:bg-primary/90",
            destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 focus-visible:border-destructive/40 focus-visible:ring-destructive/20",
            outline: "border-border bg-card shadow-xs hover:bg-muted hover:text-foreground aria-expanded:bg-muted dark:border-input dark:bg-input/30 dark:hover:bg-input/60",
            secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 aria-expanded:bg-secondary",
            ghost: "hover:bg-muted hover:text-foreground aria-expanded:bg-muted dark:hover:bg-muted/60",
            link: "text-primary underline-offset-4 hover:underline"
        },
        size: {
            default: "h-9 px-3.5",
            xs: "h-6 gap-1 rounded-[min(var(--radius-md),8px)] px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
            sm: "h-8 gap-1 rounded-[min(var(--radius-md),10px)] px-3",
            lg: "h-10 px-5",
            icon: "size-9",
            "icon-xs": "size-6 rounded-[min(var(--radius-md),8px)] [&_svg:not([class*='size-'])]:size-3",
            "icon-sm": "size-8 rounded-[min(var(--radius-md),10px)]",
            "icon-lg": "size-10"
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
});
const Button = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = (param, ref)=>{
    let { className, variant, size, asChild = false, ...props } = param;
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Slot"] : "button";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        ref: ref,
        "data-slot": "button",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])(buttonVariants({
            variant,
            size
        }), className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/button.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
});
_c1 = Button;
Button.displayName = "Button";
;
var _c, _c1;
__turbopack_context__.k.register(_c, "Button$React.forwardRef");
__turbopack_context__.k.register(_c1, "Button");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/input.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Input",
    ()=>Input,
    "inputVariants",
    ()=>inputVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript) <locals>");
;
;
;
;
const inputVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])(// Style coccinelle : champ compact, ombre xs, anneau de focus doux.
"flex w-full min-w-0 rounded-md border bg-card px-3 py-1 text-base shadow-xs transition-[color,box-shadow,border-color] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30", {
    variants: {
        variant: {
            default: "border-input",
            filled: "border-transparent bg-muted shadow-none focus-visible:bg-card focus-visible:border-ring",
            flushed: "rounded-none border-0 border-b border-input bg-transparent px-0 shadow-none focus-visible:ring-0 focus-visible:border-ring",
            success: "border-success hover:border-success/80 focus-visible:border-success focus-visible:ring-success/20",
            warning: "border-warning hover:border-warning/80 focus-visible:border-warning focus-visible:ring-warning/20",
            destructive: "border-destructive hover:border-destructive/80 focus-visible:border-destructive focus-visible:ring-destructive/20"
        },
        inputSize: {
            // 16 px sur mobile : en dessous, Safari iOS zoome la page au focus.
            sm: "h-8 px-2.5 text-base md:text-xs",
            default: "h-9",
            lg: "h-11 px-4 text-base md:text-base",
            xl: "h-12 px-5 text-lg md:text-lg"
        }
    },
    defaultVariants: {
        variant: "default",
        inputSize: "default"
    }
});
const Input = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = (param, ref)=>{
    let { className, type, variant, inputSize, startIcon, endIcon, error, helperText, ...props } = param;
    // Si error est true, on utilise la variante destructive
    const finalVariant = error ? "destructive" : variant;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative w-full",
        children: [
            startIcon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground",
                children: startIcon
            }, void 0, false, {
                fileName: "[project]/components/ui/input.tsx",
                lineNumber: 69,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                type: type,
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])(inputVariants({
                    variant: finalVariant,
                    inputSize
                }), startIcon && "pl-10", endIcon && "pr-10", className),
                ref: ref,
                ...props
            }, void 0, false, {
                fileName: "[project]/components/ui/input.tsx",
                lineNumber: 73,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            endIcon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground",
                children: endIcon
            }, void 0, false, {
                fileName: "[project]/components/ui/input.tsx",
                lineNumber: 85,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0)),
            helperText && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("mt-1.5 text-xs", error ? "text-destructive" : "text-muted-foreground"),
                children: helperText
            }, void 0, false, {
                fileName: "[project]/components/ui/input.tsx",
                lineNumber: 90,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui/input.tsx",
        lineNumber: 67,
        columnNumber: 7
    }, ("TURBOPACK compile-time value", void 0));
});
_c1 = Input;
Input.displayName = "Input";
;
var _c, _c1;
__turbopack_context__.k.register(_c, "Input$React.forwardRef");
__turbopack_context__.k.register(_c1, "Input");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/label.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Label",
    ()=>Label
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$label$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-label/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript) <locals>");
"use client";
;
;
;
;
;
const labelVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70");
const Label = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = (param, ref)=>{
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$label$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])(labelVariants(), className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/label.tsx",
        lineNumber: 18,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c1 = Label;
Label.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$label$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"].displayName;
;
var _c, _c1;
__turbopack_context__.k.register(_c, "Label$React.forwardRef");
__turbopack_context__.k.register(_c1, "Label");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/permissions.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Slugs de rôles, presets Better Auth (`adminAc`, `ownerAc`, …),
 * grilles métier pour les rôles d’organisation, et AC partagée pour `betterAuth`.
 */ __turbopack_context__.s([
    "ALL_ORG_ROLE_SLUGS",
    ()=>ALL_ORG_ROLE_SLUGS,
    "ALL_PERMISSIONS",
    ()=>ALL_PERMISSIONS,
    "APP_ROLE",
    ()=>APP_ROLE,
    "ATTENDANCE_KIOSK_ROLE_SLUGS",
    ()=>ATTENDANCE_KIOSK_ROLE_SLUGS,
    "ATTENDANCE_SCHOOL_REPORTS_ROLE_SLUGS",
    ()=>ATTENDANCE_SCHOOL_REPORTS_ROLE_SLUGS,
    "BRANCH_ROLE",
    ()=>BRANCH_ROLE,
    "ORGANIZATION_ROLE_GROUPS",
    ()=>ORGANIZATION_ROLE_GROUPS,
    "ORGANIZATION_ROLE_SLUGS",
    ()=>ORGANIZATION_ROLE_SLUGS,
    "ORG_ROLE",
    ()=>ORG_ROLE,
    "SCHOOL_HEAD_ORG_ROLES",
    ()=>SCHOOL_HEAD_ORG_ROLES,
    "STAFF_SELF_PAYROLL_ROLE_SLUGS",
    ()=>STAFF_SELF_PAYROLL_ROLE_SLUGS,
    "accessControlStatements",
    ()=>accessControlStatements,
    "applicationRoleStatements",
    ()=>applicationRoleStatements,
    "applicationRoles",
    ()=>applicationRoles,
    "authAccessControl",
    ()=>authAccessControl,
    "hasPlatformSupportPrivileges",
    ()=>hasPlatformSupportPrivileges,
    "isAppAdminRole",
    ()=>isAppAdminRole,
    "isOrganizationManagerAppRole",
    ()=>isOrganizationManagerAppRole,
    "isPlatformOwnerRole",
    ()=>isPlatformOwnerRole,
    "isPlatformSupportAppRole",
    ()=>isPlatformSupportAppRole,
    "organizationRoleStatements",
    ()=>organizationRoleStatements,
    "organizationRoles",
    ()=>organizationRoles
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$access$2f$access$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/better-auth/dist/plugins/access/access.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$admin$2f$access$2f$statement$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/better-auth/dist/plugins/admin/access/statement.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$access$2f$statement$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/better-auth/dist/plugins/organization/access/statement.mjs [app-client] (ecmascript)");
;
;
;
const APP_ROLE = {
    /** Propriétaire plateforme (root) : voit et gère toutes les organisations. */ OWNER: "owner",
    /** Gestionnaire d'organisation (compte applicatif) : CRU sur son organisation. */ ADMIN: "admin",
    USER: "user",
    PLATFORM_SUPPORT: "platform_support"
};
const BRANCH_ROLE = {
    DIRECTEUR: "directeur",
    RESPONSABLE: "responsable",
    MONITEUR: "moniteur",
    ACCUEIL: "accueil"
};
function isPlatformOwnerRole(role) {
    return role === APP_ROLE.OWNER;
}
function isAppAdminRole(role) {
    return role === APP_ROLE.ADMIN;
}
function isPlatformSupportAppRole(role) {
    return role === APP_ROLE.PLATFORM_SUPPORT;
}
function isOrganizationManagerAppRole(role) {
    return isPlatformOwnerRole(role) || isAppAdminRole(role);
}
function hasPlatformSupportPrivileges(role) {
    return isPlatformOwnerRole(role) || isAppAdminRole(role) || isPlatformSupportAppRole(role);
}
const ORG_ROLE = {
    OWNER: "owner",
    GESTIONNAIRE: "gestionnaire",
    /**
   * Agent / membre de bureau — pilotage large comme le gestionnaire,
   * **sans** finance ni notes.
   */ AGENT_BUREAU: "agent_bureau",
    /**
   * Chef d’établissement — alias secondaire/humanités de `directeur`.
   * Mêmes permissions (pédagogie + finance + RH).
   */ PREFET: "prefet",
    /**
   * Chef d’établissement — alias primaire de `prefet`.
   * Mêmes permissions (pédagogie + finance + RH).
   */ DIRECTEUR: "directeur",
    /**
   * Directeur des études : pilotage pédagogique (enseignants / enseignement),
   * sans finance ni CRUD RH personnel/parents.
   */ DIRECTEUR_ETUDES: "directeur_etudes",
    TEACHER: "teacher",
    SUPERVISEUR: "superviseur",
    CAISSIER: "caissier",
    STUDENT: "student",
    PARENT: "parent",
    SUPPORT: "support"
};
const SCHOOL_HEAD_ORG_ROLES = [
    ORG_ROLE.PREFET,
    ORG_ROLE.DIRECTEUR
];
const ALL_ORG_ROLE_SLUGS = [
    ORG_ROLE.OWNER,
    ORG_ROLE.GESTIONNAIRE,
    ORG_ROLE.AGENT_BUREAU,
    ORG_ROLE.PREFET,
    ORG_ROLE.DIRECTEUR,
    ORG_ROLE.DIRECTEUR_ETUDES,
    ORG_ROLE.TEACHER,
    ORG_ROLE.SUPERVISEUR,
    ORG_ROLE.CAISSIER,
    ORG_ROLE.STUDENT,
    ORG_ROLE.PARENT,
    ORG_ROLE.SUPPORT
];
const STAFF_SELF_PAYROLL_ROLE_SLUGS = [
    ORG_ROLE.AGENT_BUREAU,
    ORG_ROLE.PREFET,
    ORG_ROLE.DIRECTEUR,
    ORG_ROLE.DIRECTEUR_ETUDES,
    ORG_ROLE.TEACHER,
    ORG_ROLE.SUPERVISEUR,
    ORG_ROLE.CAISSIER,
    ORG_ROLE.SUPPORT
];
const ATTENDANCE_SCHOOL_REPORTS_ROLE_SLUGS = [
    ORG_ROLE.OWNER,
    ORG_ROLE.GESTIONNAIRE,
    ORG_ROLE.AGENT_BUREAU,
    ORG_ROLE.PREFET,
    ORG_ROLE.DIRECTEUR,
    ORG_ROLE.DIRECTEUR_ETUDES,
    ORG_ROLE.SUPERVISEUR
];
const ATTENDANCE_KIOSK_ROLE_SLUGS = [
    ORG_ROLE.OWNER,
    ORG_ROLE.PREFET,
    ORG_ROLE.DIRECTEUR,
    ORG_ROLE.DIRECTEUR_ETUDES
];
const accessControlStatements = {
    ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$admin$2f$access$2f$statement$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defaultStatements"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$access$2f$statement$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defaultStatements"],
    inscription: [
        "create",
        "read",
        "share",
        "update",
        "delete"
    ],
    member: [
        "create",
        "read",
        "update",
        "delete"
    ],
    branch: [
        "create",
        "read",
        "update",
        "delete"
    ],
    teacher: [
        "create",
        "read",
        "update",
        "delete"
    ],
    parent: [
        "create",
        "read",
        "update",
        "delete"
    ],
    personnel: [
        "create",
        "read",
        "update",
        "delete"
    ],
    schedule: [
        "create",
        "read",
        "update",
        "delete"
    ],
    /** Annuaire élèves (CRUD / lecture scoped). */ student: [
        "create",
        "read",
        "update",
        "delete"
    ],
    /** Paiement / caisse — `encaisser` = opération caisse. */ finance: [
        "create",
        "read",
        "update",
        "delete",
        "encaisser"
    ],
    /** Paie du personnel : consultation, calcul, validation et paiement. */ payroll: [
        "read",
        "compute",
        "validate",
        "pay"
    ],
    /** Journal des transactions (paiements / dépenses). */ transactions: [
        "create",
        "read",
        "update",
        "delete"
    ],
    /** Catalogue frais (affectation frais ↔ classe). */ fees: [
        "create",
        "read",
        "update",
        "delete"
    ],
    /** Affectations enseignant ↔ cours. */ teaching: [
        "create",
        "read",
        "update",
        "delete",
        "assign"
    ],
    attendance: [
        "create",
        "read",
        "update",
        "delete",
        "reports",
        "kiosk"
    ],
    notes: [
        "create",
        "read",
        "update",
        "delete"
    ],
    results: [
        "create",
        "read",
        "update",
        "delete"
    ],
    devoirs: [
        "create",
        "read",
        "update",
        "delete"
    ],
    library: [
        "create",
        "read",
        "update",
        "delete"
    ],
    fiches: [
        "create",
        "read",
        "update",
        "delete"
    ],
    ficheCentrale: [
        "create",
        "read",
        "update",
        "delete"
    ],
    /** Type « Fiche » (fiche de cotation) dans Notes — hors titulaire de classe. */ ficheCote: [
        "create",
        "read",
        "update",
        "delete"
    ],
    finalistes: [
        "create",
        "read",
        "update",
        "delete"
    ],
    documents: [
        "create",
        "read",
        "update",
        "delete"
    ],
    /** Catalogue cours. */ courses: [
        "create",
        "read",
        "update",
        "delete"
    ],
    /** Pondérations cours × option / niveau. */ ponderations: [
        "create",
        "read",
        "update",
        "delete"
    ],
    /** Vacations / créneaux horaires. */ vacation: [
        "create",
        "read",
        "update",
        "delete"
    ],
    sections: [
        "create",
        "read",
        "update",
        "delete"
    ],
    options: [
        "create",
        "read",
        "update",
        "delete"
    ],
    classe: [
        "create",
        "read",
        "update",
        "delete"
    ],
    /** Paramètres fins (sous-menus Settings). */ feeTypes: [
        "create",
        "read",
        "update",
        "delete"
    ],
    exchangeRates: [
        "create",
        "read",
        "update",
        "delete"
    ],
    publicCommunication: [
        "create",
        "read",
        "update",
        "delete"
    ],
    schoolCalendar: [
        "create",
        "read",
        "update",
        "delete"
    ],
    schoolYear: [
        "create",
        "read",
        "update",
        "delete"
    ],
    periods: [
        "create",
        "read",
        "update",
        "delete"
    ],
    structureCopy: [
        "create",
        "read",
        "update",
        "delete"
    ],
    settings: [
        "create",
        "read",
        "update",
        "delete"
    ],
    candidatures: [
        "create",
        "read",
        "update",
        "delete"
    ],
    platformSupport: [
        "create",
        "read",
        "update",
        "delete"
    ],
    organizationSupport: [
        "create",
        "read",
        "update",
        "delete"
    ],
    platformEscalation: [
        "create",
        "read",
        "update",
        "assign",
        "close"
    ],
    messaging: [
        "read",
        "send",
        "group",
        "manage"
    ]
};
const ORG_BUSINESS_RESOURCES = [
    "member",
    "branch",
    "teacher",
    "parent",
    "personnel",
    "schedule"
];
/** Modules scolaires hors RH « classique » (déclarés P1 — enforcement P6–P8). */ const SCHOOL_MODULE_RESOURCES = [
    "student",
    "teaching",
    "attendance",
    "notes",
    "results",
    "devoirs",
    "library",
    "fiches",
    "ficheCentrale",
    "ficheCote",
    "finalistes",
    "documents",
    "courses",
    "ponderations",
    "vacation",
    "sections",
    "options",
    "classe",
    "fees",
    "feeTypes",
    "exchangeRates",
    "publicCommunication",
    "schoolCalendar",
    "schoolYear",
    "periods",
    "structureCopy",
    "settings",
    "candidatures"
];
/**
 * Actions métier (membres, branches, pédagogie, inscription) sans droits
 * d’administration org Better Auth (organization / invitation / team / ac).
 */ function withBusinessActions(actions, options) {
    const actionSet = new Set(actions);
    const shape = {};
    for (const resource of ORG_BUSINESS_RESOURCES){
        shape[resource] = actions;
    }
    if (!(options === null || options === void 0 ? void 0 : options.omitInscription)) {
        const inscriptionActions = [];
        if (actionSet.has("create")) inscriptionActions.push("create");
        if (actionSet.has("read") || actionSet.has("create")) {
            inscriptionActions.push("read");
        }
        if (actionSet.has("read")) inscriptionActions.push("share");
        if (actionSet.has("update")) inscriptionActions.push("update");
        if (actionSet.has("delete")) inscriptionActions.push("delete");
        if (inscriptionActions.length > 0) {
            shape.inscription = [
                ...new Set(inscriptionActions)
            ];
        }
    }
    return shape;
}
/**
 * Pack modules scolaires (hors `finance`, gérée à part selon le rôle).
 */ function withSchoolModuleActions(actions, options) {
    var _options_omit;
    const omit = new Set((_options_omit = options === null || options === void 0 ? void 0 : options.omit) !== null && _options_omit !== void 0 ? _options_omit : []);
    const shape = {};
    for (const resource of SCHOOL_MODULE_RESOURCES){
        if (omit.has(resource)) continue;
        if (resource === "settings" && (options === null || options === void 0 ? void 0 : options.settingsActions)) {
            shape.settings = options.settingsActions;
            continue;
        }
        if (resource === "teaching" && (options === null || options === void 0 ? void 0 : options.includeTeachingAssign)) {
            shape.teaching = [
                ...actions,
                "assign"
            ];
            continue;
        }
        if (resource === "attendance" && actions.includes("read")) {
            const attendanceActions = [
                ...actions,
                "reports"
            ];
            if (options === null || options === void 0 ? void 0 : options.includeAttendanceKiosk) {
                attendanceActions.push("kiosk");
            }
            shape.attendance = [
                ...new Set(attendanceActions)
            ];
            continue;
        }
        shape[resource] = actions;
    }
    return shape;
}
/** Finance + paramètres établissement hors calendrier / communication / périodes. */ const LEADERSHIP_DEFAULT_OMIT = [
    "candidatures",
    "fees",
    "feeTypes",
    "exchangeRates",
    "schoolYear",
    "structureCopy",
    "settings"
];
function leadershipSchoolPreset(options) {
    return withSchoolModuleActions(CRU_ACTIONS, {
        includeTeachingAssign: true,
        includeAttendanceKiosk: true,
        omit: [
            ...LEADERSHIP_DEFAULT_OMIT
        ],
        ...options
    });
}
function leadershipBusinessPreset() {
    return withBusinessActions(CRU_ACTIONS, {
        omitInscription: true
    });
}
function withFinanceActions(actions, options) {
    const finance = (options === null || options === void 0 ? void 0 : options.encaisser) === false ? [
        ...actions
    ] : [
        ...actions,
        "encaisser"
    ];
    return {
        finance
    };
}
/**
 * Applique le même jeu d’actions CRUD sur les ressources métier org
 * et, quand applicable, sur les ressources Better Auth.
 */ function withActions(actions) {
    const actionSet = new Set(actions);
    const shape = {
        ...withBusinessActions(actions)
    };
    // Hard-delete d'organisation = APP_ROLE.OWNER uniquement (hors withActions).
    // Les rôles org peuvent update (ex. archiver via l'app) mais jamais organization:delete.
    const organizationActions = [];
    if (actionSet.has("update")) organizationActions.push("update");
    if (organizationActions.length > 0) {
        shape.organization = organizationActions;
    }
    if (actionSet.has("create") || actionSet.has("delete")) {
        const invitationActions = [];
        if (actionSet.has("create")) invitationActions.push("create");
        invitationActions.push("cancel");
        shape.invitation = invitationActions;
    }
    const teamActions = [];
    if (actionSet.has("create")) teamActions.push("create");
    if (actionSet.has("update")) teamActions.push("update");
    if (actionSet.has("delete")) teamActions.push("delete");
    if (teamActions.length > 0) {
        shape.team = teamActions;
    }
    const acActions = actions.filter((action)=>[
            "create",
            "read",
            "update",
            "delete"
        ].includes(action));
    if (acActions.length > 0) {
        shape.ac = acActions;
    }
    return shape;
}
const CRU_ACTIONS = [
    "create",
    "read",
    "update"
];
const CRUD_ACTIONS = [
    "create",
    "read",
    "update",
    "delete"
];
const READ_ACTIONS = [
    "read"
];
/** Personnel / enseignants : lire, envoyer, créer un groupe. */ const MESSAGING_STAFF = {
    messaging: [
        "read",
        "send",
        "group"
    ]
};
/** Propriétaire : + nettoyage / modération. */ const MESSAGING_OWNER = {
    messaging: [
        "read",
        "send",
        "group",
        "manage"
    ]
};
/** Paie complète : bulletin, détail, calcul, validation, paiement (matrice). */ const PAYROLL_FULL = {
    payroll: [
        "read",
        "compute",
        "validate",
        "pay"
    ]
};
const orgAdminWithoutDelete = {
    ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$access$2f$statement$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["adminAc"].statements,
    organization: [
        "update"
    ],
    member: [
        "create",
        "read",
        "update"
    ],
    invitation: [
        "create",
        "cancel"
    ],
    team: [
        "create",
        "update"
    ],
    ac: [
        "create",
        "read",
        "update"
    ]
};
const applicationRoleStatements = {
    [APP_ROLE.OWNER]: {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$admin$2f$access$2f$statement$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["adminAc"].statements,
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$access$2f$statement$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["adminAc"].statements,
        organization: [
            "update",
            "delete"
        ],
        schedule: [
            "create",
            "read",
            "update",
            "delete"
        ],
        platformSupport: [
            "create",
            "read",
            "update",
            "delete"
        ],
        organizationSupport: [
            "create",
            "read",
            "update",
            "delete"
        ],
        platformEscalation: [
            "create",
            "read",
            "update",
            "assign",
            "close"
        ],
        ...MESSAGING_OWNER
    },
    [APP_ROLE.ADMIN]: {
        ...orgAdminWithoutDelete,
        schedule: [
            "create",
            "read",
            "update"
        ],
        organizationSupport: [
            "create",
            "read",
            "update"
        ],
        platformEscalation: [
            "read"
        ],
        ...MESSAGING_STAFF
    },
    [APP_ROLE.PLATFORM_SUPPORT]: {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$access$2f$statement$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["adminAc"].statements,
        member: [
            "read"
        ],
        branch: [
            "read"
        ],
        platformSupport: [
            "read",
            "update"
        ],
        organizationSupport: [
            "read"
        ],
        platformEscalation: [
            "create",
            "read",
            "update",
            "assign",
            "close"
        ]
    },
    [APP_ROLE.USER]: {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$admin$2f$access$2f$statement$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["userAc"].statements
    }
};
const organizationRoleStatements = {
    [ORG_ROLE.OWNER]: {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$access$2f$statement$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ownerAc"].statements,
        ...withActions(CRUD_ACTIONS),
        ...withSchoolModuleActions(CRUD_ACTIONS, {
            includeTeachingAssign: true,
            includeAttendanceKiosk: true
        }),
        ...withFinanceActions(CRUD_ACTIONS),
        ...PAYROLL_FULL,
        transactions: [
            "create",
            "read",
            "update",
            "delete"
        ],
        // Propriétaire org : update/archive, pas de suppression physique (owner plateforme seul).
        organization: [
            "update"
        ],
        organizationSupport: [
            "create",
            "read",
            "update",
            "delete"
        ],
        platformEscalation: [
            "read"
        ],
        ...MESSAGING_OWNER
    },
    [ORG_ROLE.GESTIONNAIRE]: {
        // CRU : créer / lire / modifier / archiver. Jamais de suppression physique.
        ...withActions(CRU_ACTIONS),
        ...withSchoolModuleActions(CRU_ACTIONS, {
            includeTeachingAssign: true
        }),
        ...withFinanceActions(CRU_ACTIONS),
        ...PAYROLL_FULL,
        organizationSupport: [
            "create",
            "read",
            "update"
        ],
        platformEscalation: [
            "read"
        ],
        ...MESSAGING_STAFF
    },
    /**
   * Agent de bureau (membre de bureau) : comme le gestionnaire,
   * sans finance et sans notes.
   */ [ORG_ROLE.AGENT_BUREAU]: {
        ...withActions(CRU_ACTIONS),
        ...withSchoolModuleActions(CRU_ACTIONS, {
            includeTeachingAssign: true,
            omit: [
                "notes",
                "fees",
                "feeTypes",
                "exchangeRates"
            ]
        }),
        organizationSupport: [
            "create",
            "read",
            "update"
        ],
        platformEscalation: [
            "read"
        ],
        ...MESSAGING_STAFF
    },
    /**
   * Préfet / Directeur (chef d’établissement) : CRU pédagogie + RH.
   * Sans finance, inscription ni candidatures (octroi temporaire possible).
   * Paramètres par défaut : calendrier, communication publique, périodes.
   */ [ORG_ROLE.PREFET]: {
        ...leadershipBusinessPreset(),
        ...leadershipSchoolPreset(),
        ...MESSAGING_STAFF
    },
    [ORG_ROLE.DIRECTEUR]: {
        ...leadershipBusinessPreset(),
        ...leadershipSchoolPreset(),
        ...MESSAGING_STAFF
    },
    /**
   * Directeur des études : CRU pédagogique, RH lecture seule, enseignants lecture.
   * Sans finance, inscription ni candidatures (octroi temporaire possible).
   * Paramètres par défaut : calendrier, communication publique, périodes.
   */ [ORG_ROLE.DIRECTEUR_ETUDES]: {
        ...leadershipBusinessPreset(),
        ...leadershipSchoolPreset(),
        personnel: [
            "read"
        ],
        parent: [
            "read"
        ],
        teacher: [
            "read"
        ],
        ...MESSAGING_STAFF
    },
    [ORG_ROLE.TEACHER]: {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$access$2f$statement$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memberAc"].statements,
        ac: [],
        attendance: [
            "create",
            "read",
            "update"
        ],
        notes: [
            "create",
            "read",
            "update"
        ],
        results: [
            "create",
            "read",
            "update"
        ],
        devoirs: [
            "create",
            "read",
            "update"
        ],
        library: [
            "create",
            "read",
            "update"
        ],
        ...MESSAGING_STAFF
    },
    [ORG_ROLE.SUPERVISEUR]: {
        ...withActions(CRUD_ACTIONS),
        ...withSchoolModuleActions(CRUD_ACTIONS, {
            includeTeachingAssign: true
        }),
        ...withFinanceActions(CRUD_ACTIONS),
        ...MESSAGING_STAFF
    },
    /**
   * Caissier : finance + inscription élèves (member:create pour comptes
   * parent/élève) + lecture annuaire. Pas de CRU sur schedule / personnel /
   * teacher / parent / branch.
   *
   * `finance` déclaré en P1 ; l’enforcement menus/actions bascule en P6–P8
   * (aujourd’hui encore helpers session).
   */ [ORG_ROLE.CAISSIER]: {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$access$2f$statement$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memberAc"].statements,
        member: [
            "create",
            "read"
        ],
        inscription: [
            "create",
            "read",
            "share",
            "update"
        ],
        student: [
            "read"
        ],
        finance: [
            "create",
            "read",
            "update",
            "encaisser"
        ],
        fees: [
            "read"
        ],
        feeTypes: [
            "read"
        ],
        exchangeRates: [
            "read"
        ],
        ...MESSAGING_STAFF
    },
    [ORG_ROLE.STUDENT]: {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$access$2f$statement$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memberAc"].statements,
        ...withActions(READ_ACTIONS),
        student: [
            "read"
        ],
        results: [
            "read"
        ],
        devoirs: [
            "create",
            "read"
        ],
        library: [
            "read"
        ],
        schedule: [
            "read"
        ],
        messaging: [
            "read",
            "send"
        ]
    },
    /**
   * Parent : lecture scoped (enfants) — résultats.
   * Pas d’annuaire RH / enseignement / horaire admin / inscription
   * (`withActions` ouvrait Utilisateurs + Enseignement via DAC).
   * Messagerie Klambo : read + send (inbox).
   */ [ORG_ROLE.PARENT]: {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$access$2f$statement$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memberAc"].statements,
        ac: [],
        student: [
            "read"
        ],
        results: [
            "read"
        ],
        messaging: [
            "read",
            "send"
        ]
    },
    [ORG_ROLE.SUPPORT]: {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$access$2f$statement$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memberAc"].statements,
        member: [
            "read"
        ],
        branch: [
            "read"
        ],
        organizationSupport: [
            "read"
        ],
        platformEscalation: [
            "create",
            "read"
        ],
        ...MESSAGING_STAFF
    }
};
const authAccessControl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$access$2f$access$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createAccessControl"])(accessControlStatements);
function rolesFromStatements(defs) {
    return Object.fromEntries(Object.entries(defs).map((param)=>{
        let [role, statements] = param;
        return [
            role,
            authAccessControl.newRole(statements)
        ];
    }));
}
const applicationRoles = rolesFromStatements(applicationRoleStatements);
const organizationRoles = rolesFromStatements(organizationRoleStatements);
const PERMISSION_GROUPS = Object.entries(accessControlStatements).map(_c = (param)=>{
    let [resource, actions] = param;
    return [
        resource,
        actions.map(String)
    ];
});
_c1 = PERMISSION_GROUPS;
const ALL_PERMISSIONS = PERMISSION_GROUPS.flatMap(_c2 = (param)=>{
    let [resource, actions] = param;
    return actions.map((action)=>"".concat(resource, ":").concat(action));
});
_c3 = ALL_PERMISSIONS;
const ORGANIZATION_ROLE_SLUGS = Object.keys(organizationRoles);
const ORGANIZATION_ROLE_GROUPS = [
    {
        id: "management",
        label: "Gestion de l'organisation",
        description: "Gestion complete de l'organisation. Seul le owner plateforme peut supprimer une organisation ; le proprietaire peut l'archiver.",
        slugs: [
            ORG_ROLE.OWNER,
            ORG_ROLE.GESTIONNAIRE,
            ORG_ROLE.AGENT_BUREAU,
            ORG_ROLE.PREFET,
            ORG_ROLE.DIRECTEUR,
            ORG_ROLE.DIRECTEUR_ETUDES,
            ORG_ROLE.SUPERVISEUR
        ]
    },
    {
        id: "branch",
        label: "Acces branche",
        description: "Acces limite a la branche assignee. Lecture ou creation selon le role.",
        slugs: [
            ORG_ROLE.TEACHER,
            ORG_ROLE.CAISSIER,
            ORG_ROLE.PARENT,
            ORG_ROLE.STUDENT
        ]
    },
    {
        id: "support",
        label: "Support etablissement",
        description: "Lecture des membres et branches, gestion des tickets support.",
        slugs: [
            ORG_ROLE.SUPPORT
        ]
    }
];
;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "PERMISSION_GROUPS$Object.entries(\r\n  accessControlStatements as AccessStatements,\r\n).map");
__turbopack_context__.k.register(_c1, "PERMISSION_GROUPS");
__turbopack_context__.k.register(_c2, "ALL_PERMISSIONS$PERMISSION_GROUPS.flatMap");
__turbopack_context__.k.register(_c3, "ALL_PERMISSIONS");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/auth-client.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "authClient",
    ()=>authClient,
    "signIn",
    ()=>signIn,
    "signOut",
    ()=>signOut,
    "signUp",
    ()=>signUp,
    "updateSession",
    ()=>updateSession,
    "useSession",
    ()=>useSession
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$client$2f$react$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/better-auth/dist/client/react/index.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$admin$2f$client$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/better-auth/dist/plugins/admin/client.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$custom$2d$session$2f$client$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/better-auth/dist/plugins/custom-session/client.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$client$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/better-auth/dist/plugins/organization/client.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$additional$2d$fields$2f$client$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/better-auth/dist/plugins/additional-fields/client.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-client] (ecmascript)");
;
;
;
/** Aligné serveur : owner en static, autres rôles via DAC / DB. */ const organizationRolesForClient = {
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER]: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["organizationRoles"][__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER]
};
function resolveAuthBaseURL() {
    if ("TURBOPACK compile-time truthy", 1) {
        return window.location.origin;
    }
    //TURBOPACK unreachable
    ;
    var _process_env_NEXT_PUBLIC_BETTER_AUTH_URL, _ref;
}
const authClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$client$2f$react$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAuthClient"])({
    baseURL: resolveAuthBaseURL(),
    plugins: [
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$admin$2f$client$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["adminClient"])({
            ac: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authAccessControl"],
            roles: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["applicationRoles"]
        }),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$organization$2f$client$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["organizationClient"])({
            dynamicAccessControl: {
                enabled: true
            },
            ac: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authAccessControl"],
            roles: organizationRolesForClient
        }),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$custom$2d$session$2f$client$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["customSessionClient"])(),
        // Ajoute ce plugin pour inférer les champs additionnels
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$plugins$2f$additional$2d$fields$2f$client$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inferAdditionalFields"])()
    ]
});
const { signIn, signUp, signOut, useSession, updateSession } = authClient;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/session-lock-storage.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Soft-lock session (idle) — partagé client. Même logique que l’implémentation d’origine. */ __turbopack_context__.s([
    "SESSION_IDLE_MS",
    ()=>SESSION_IDLE_MS,
    "SESSION_LAST_IDENTITY_KEY",
    ()=>SESSION_LAST_IDENTITY_KEY,
    "SESSION_LOCK_OPEN_EVENT",
    ()=>SESSION_LOCK_OPEN_EVENT,
    "SESSION_LOCK_STORAGE_KEY",
    ()=>SESSION_LOCK_STORAGE_KEY,
    "clearSessionLockSnapshot",
    ()=>clearSessionLockSnapshot,
    "parseAdminContextFromPath",
    ()=>parseAdminContextFromPath,
    "readLastSessionIdentity",
    ()=>readLastSessionIdentity,
    "readSessionLockSnapshot",
    ()=>readSessionLockSnapshot,
    "rememberSessionIdentity",
    ()=>rememberSessionIdentity,
    "requestSessionLock",
    ()=>requestSessionLock,
    "writeSessionLockSnapshot",
    ()=>writeSessionLockSnapshot
]);
const SESSION_LOCK_STORAGE_KEY = "eteyelo:session-lock";
const SESSION_LAST_IDENTITY_KEY = "eteyelo:session-last-identity";
const SESSION_IDLE_MS = 15 * 60 * 1000;
const SESSION_LOCK_OPEN_EVENT = "eteyelo:session-lock-open";
function readSessionLockSnapshot() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        var _parsed_email;
        const raw = sessionStorage.getItem(SESSION_LOCK_STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!(parsed === null || parsed === void 0 ? void 0 : (_parsed_email = parsed.email) === null || _parsed_email === void 0 ? void 0 : _parsed_email.trim())) return null;
        var _parsed_organizationId, _parsed_branchId;
        return {
            email: parsed.email.trim(),
            organizationId: (_parsed_organizationId = parsed.organizationId) !== null && _parsed_organizationId !== void 0 ? _parsed_organizationId : null,
            branchId: (_parsed_branchId = parsed.branchId) !== null && _parsed_branchId !== void 0 ? _parsed_branchId : null
        };
    } catch (e) {
        return null;
    }
}
function readLastSessionIdentity() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        var _parsed_email;
        const raw = sessionStorage.getItem(SESSION_LAST_IDENTITY_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!(parsed === null || parsed === void 0 ? void 0 : (_parsed_email = parsed.email) === null || _parsed_email === void 0 ? void 0 : _parsed_email.trim())) return null;
        var _parsed_organizationId, _parsed_branchId;
        return {
            email: parsed.email.trim(),
            organizationId: (_parsed_organizationId = parsed.organizationId) !== null && _parsed_organizationId !== void 0 ? _parsed_organizationId : null,
            branchId: (_parsed_branchId = parsed.branchId) !== null && _parsed_branchId !== void 0 ? _parsed_branchId : null
        };
    } catch (e) {
        return null;
    }
}
function rememberSessionIdentity(snapshot) {
    var _snapshot_email;
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    if (!((_snapshot_email = snapshot.email) === null || _snapshot_email === void 0 ? void 0 : _snapshot_email.trim())) return;
    var _snapshot_organizationId, _snapshot_branchId;
    sessionStorage.setItem(SESSION_LAST_IDENTITY_KEY, JSON.stringify({
        email: snapshot.email.trim(),
        organizationId: (_snapshot_organizationId = snapshot.organizationId) !== null && _snapshot_organizationId !== void 0 ? _snapshot_organizationId : null,
        branchId: (_snapshot_branchId = snapshot.branchId) !== null && _snapshot_branchId !== void 0 ? _snapshot_branchId : null
    }));
}
function writeSessionLockSnapshot(snapshot) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    sessionStorage.setItem(SESSION_LOCK_STORAGE_KEY, JSON.stringify(snapshot));
    rememberSessionIdentity(snapshot);
}
function clearSessionLockSnapshot() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    sessionStorage.removeItem(SESSION_LOCK_STORAGE_KEY);
}
function parseAdminContextFromPath(pathname) {
    const orgMatch = pathname.match(/^\/admin\/organizations\/([^/]+)/);
    const branchMatch = pathname.match(/^\/admin\/organizations\/[^/]+\/branches\/([^/]+)/);
    var _branchMatch_;
    const rawBranchId = (_branchMatch_ = branchMatch === null || branchMatch === void 0 ? void 0 : branchMatch[1]) !== null && _branchMatch_ !== void 0 ? _branchMatch_ : null;
    const branchId = rawBranchId && ![
        "new",
        "edit",
        "enter"
    ].includes(rawBranchId) ? rawBranchId : null;
    var _orgMatch_;
    return {
        organizationId: (_orgMatch_ = orgMatch === null || orgMatch === void 0 ? void 0 : orgMatch[1]) !== null && _orgMatch_ !== void 0 ? _orgMatch_ : null,
        branchId
    };
}
function requestSessionLock(partial) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const existing = readSessionLockSnapshot();
    const last = readLastSessionIdentity();
    const fromPath = parseAdminContextFromPath(window.location.pathname);
    var _partial_email, _ref, _ref1;
    const email = ((_ref1 = (_ref = (_partial_email = partial === null || partial === void 0 ? void 0 : partial.email) !== null && _partial_email !== void 0 ? _partial_email : existing === null || existing === void 0 ? void 0 : existing.email) !== null && _ref !== void 0 ? _ref : last === null || last === void 0 ? void 0 : last.email) !== null && _ref1 !== void 0 ? _ref1 : "").trim();
    if (!email) return false;
    var _partial_organizationId, _ref2, _ref3, _partial_branchId, _ref4, _ref5;
    const snapshot = {
        email,
        organizationId: (_ref3 = (_ref2 = (_partial_organizationId = partial === null || partial === void 0 ? void 0 : partial.organizationId) !== null && _partial_organizationId !== void 0 ? _partial_organizationId : existing === null || existing === void 0 ? void 0 : existing.organizationId) !== null && _ref2 !== void 0 ? _ref2 : last === null || last === void 0 ? void 0 : last.organizationId) !== null && _ref3 !== void 0 ? _ref3 : fromPath.organizationId,
        branchId: (_ref5 = (_ref4 = (_partial_branchId = partial === null || partial === void 0 ? void 0 : partial.branchId) !== null && _partial_branchId !== void 0 ? _partial_branchId : existing === null || existing === void 0 ? void 0 : existing.branchId) !== null && _ref4 !== void 0 ? _ref4 : last === null || last === void 0 ? void 0 : last.branchId) !== null && _ref5 !== void 0 ? _ref5 : fromPath.branchId
    };
    writeSessionLockSnapshot(snapshot);
    window.dispatchEvent(new CustomEvent(SESSION_LOCK_OPEN_EVENT, {
        detail: snapshot
    }));
    return true;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/auth/session-lock.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SessionLock",
    ()=>SessionLock
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2d$keyhole$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LockKeyhole$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock-keyhole.js [app-client] (ecmascript) <export default as LockKeyhole>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$session$2d$lock$2f$data$3a$fefb2d__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/app/admin/session-lock/data:fefb2d [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/input.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/label.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth-client.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2d$lock$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/session-lock-storage.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
function isIdleSkipPath(pathname) {
    return pathname.startsWith("/kiosk") || pathname.startsWith("/tv") || pathname.startsWith("/attendance") || pathname.startsWith("/auth");
}
function SessionLock() {
    let { forceLocked = false } = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const skipIdle = isIdleSkipPath(pathname);
    const { data: session } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSession"])();
    const [ready, setReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [locked, setLocked] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [snapshot, setSnapshot] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [password, setPassword] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isPendingUnlock, startTransition] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransition"])();
    const timeoutRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const lockedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const lastIdentityRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SessionLock.useEffect": ()=>{
            lockedRef.current = locked;
        }
    }["SessionLock.useEffect"], [
        locked
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SessionLock.useEffect": ()=>{
            var _session_user_email, _session_user, _session_session, _session_organization, _session_session1, _session_branch;
            const email = session === null || session === void 0 ? void 0 : (_session_user = session.user) === null || _session_user === void 0 ? void 0 : (_session_user_email = _session_user.email) === null || _session_user_email === void 0 ? void 0 : _session_user_email.trim();
            if (!email || !session) return;
            const fromPath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2d$lock$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseAdminContextFromPath"])(pathname);
            var _fromPath_organizationId, _ref, _ref1, _fromPath_branchId, _ref2, _ref3;
            const identity = {
                email,
                organizationId: (_ref1 = (_ref = (_fromPath_organizationId = fromPath.organizationId) !== null && _fromPath_organizationId !== void 0 ? _fromPath_organizationId : (_session_session = session.session) === null || _session_session === void 0 ? void 0 : _session_session.activeOrganizationId) !== null && _ref !== void 0 ? _ref : (_session_organization = session.organization) === null || _session_organization === void 0 ? void 0 : _session_organization.id) !== null && _ref1 !== void 0 ? _ref1 : null,
                branchId: (_ref3 = (_ref2 = (_fromPath_branchId = fromPath.branchId) !== null && _fromPath_branchId !== void 0 ? _fromPath_branchId : (_session_session1 = session.session) === null || _session_session1 === void 0 ? void 0 : _session_session1.activeBranchId) !== null && _ref2 !== void 0 ? _ref2 : (_session_branch = session.branch) === null || _session_branch === void 0 ? void 0 : _session_branch.id) !== null && _ref3 !== void 0 ? _ref3 : null
            };
            lastIdentityRef.current = identity;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2d$lock$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rememberSessionIdentity"])(identity);
        }
    }["SessionLock.useEffect"], [
        session,
        pathname
    ]);
    function applyLock(next) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2d$lock$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["writeSessionLockSnapshot"])(next);
        lockedRef.current = true;
        setSnapshot(next);
        setPassword("");
        setError(null);
        setLocked(true);
    }
    // Au chargement : restaurer le verrou s’il était déjà actif (comportement d’origine).
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SessionLock.useEffect": ()=>{
            if (!skipIdle) {
                const existing = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2d$lock$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["readSessionLockSnapshot"])();
                if (existing === null || existing === void 0 ? void 0 : existing.email) {
                    applyLock(existing);
                } else if (forceLocked) {
                    var _lastIdentityRef_current;
                    const next = (_lastIdentityRef_current = lastIdentityRef.current) !== null && _lastIdentityRef_current !== void 0 ? _lastIdentityRef_current : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2d$lock$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["readLastSessionIdentity"])();
                    if (next === null || next === void 0 ? void 0 : next.email) applyLock(next);
                }
            }
            setReady(true);
        }
    }["SessionLock.useEffect"], [
        skipIdle,
        forceLocked
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SessionLock.useEffect": ()=>{
            const onOpen = {
                "SessionLock.useEffect.onOpen": (event)=>{
                    if (skipIdle) return;
                    const detail = event.detail;
                    const next = (detail === null || detail === void 0 ? void 0 : detail.email) ? detail : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2d$lock$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["readSessionLockSnapshot"])();
                    if (!(next === null || next === void 0 ? void 0 : next.email)) return;
                    applyLock(next);
                }
            }["SessionLock.useEffect.onOpen"];
            window.addEventListener(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2d$lock$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SESSION_LOCK_OPEN_EVENT"], onOpen);
            return ({
                "SessionLock.useEffect": ()=>window.removeEventListener(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2d$lock$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SESSION_LOCK_OPEN_EVENT"], onOpen)
            })["SessionLock.useEffect"];
        }
    }["SessionLock.useEffect"], [
        skipIdle
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SessionLock.useEffect": ()=>{
            if (!locked || skipIdle) return;
            const previousOverflow = document.body.style.overflow;
            document.body.style.overflow = "hidden";
            return ({
                "SessionLock.useEffect": ()=>{
                    document.body.style.overflow = previousOverflow;
                }
            })["SessionLock.useEffect"];
        }
    }["SessionLock.useEffect"], [
        locked,
        skipIdle
    ]);
    // Timer d’inactivité d’origine (mousemove / clavier / scroll…).
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SessionLock.useEffect": ()=>{
            var _session_user, _session_session, _session_organization, _session_session1, _session_branch;
            const email = session === null || session === void 0 ? void 0 : (_session_user = session.user) === null || _session_user === void 0 ? void 0 : _session_user.email;
            if (!ready || !email || !session || locked || skipIdle) return;
            var _session_session_activeOrganizationId, _ref;
            const activeOrganizationId = (_ref = (_session_session_activeOrganizationId = (_session_session = session.session) === null || _session_session === void 0 ? void 0 : _session_session.activeOrganizationId) !== null && _session_session_activeOrganizationId !== void 0 ? _session_session_activeOrganizationId : (_session_organization = session.organization) === null || _session_organization === void 0 ? void 0 : _session_organization.id) !== null && _ref !== void 0 ? _ref : null;
            var _session_session_activeBranchId, _ref1;
            const activeBranchId = (_ref1 = (_session_session_activeBranchId = (_session_session1 = session.session) === null || _session_session1 === void 0 ? void 0 : _session_session1.activeBranchId) !== null && _session_session_activeBranchId !== void 0 ? _session_session_activeBranchId : (_session_branch = session.branch) === null || _session_branch === void 0 ? void 0 : _session_branch.id) !== null && _ref1 !== void 0 ? _ref1 : null;
            const arm = {
                "SessionLock.useEffect.arm": ()=>{
                    if (lockedRef.current) return;
                    if (document.querySelector('[data-idle-logout="off"]')) return;
                    if (timeoutRef.current) clearTimeout(timeoutRef.current);
                    timeoutRef.current = setTimeout({
                        "SessionLock.useEffect.arm": ()=>{
                            if (document.querySelector('[data-idle-logout="off"]')) return;
                            const fromPath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2d$lock$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseAdminContextFromPath"])(window.location.pathname);
                            var _fromPath_organizationId, _fromPath_branchId;
                            applyLock({
                                email,
                                organizationId: (_fromPath_organizationId = fromPath.organizationId) !== null && _fromPath_organizationId !== void 0 ? _fromPath_organizationId : activeOrganizationId,
                                branchId: (_fromPath_branchId = fromPath.branchId) !== null && _fromPath_branchId !== void 0 ? _fromPath_branchId : activeBranchId
                            });
                        }
                    }["SessionLock.useEffect.arm"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2d$lock$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SESSION_IDLE_MS"]);
                }
            }["SessionLock.useEffect.arm"];
            // Debounce 1s : évite querySelector + clear/setTimeout à chaque mousemove.
            let lastArm = 0;
            const onActivity = {
                "SessionLock.useEffect.onActivity": ()=>{
                    if (lockedRef.current) return;
                    const now = Date.now();
                    if (now - lastArm < 1000) return;
                    lastArm = now;
                    arm();
                }
            }["SessionLock.useEffect.onActivity"];
            const events = [
                "mousemove",
                "keydown",
                "click",
                "scroll",
                "touchstart"
            ];
            for (const event of events){
                window.addEventListener(event, onActivity, {
                    passive: true
                });
            }
            arm();
            return ({
                "SessionLock.useEffect": ()=>{
                    if (timeoutRef.current) clearTimeout(timeoutRef.current);
                    for (const event of events){
                        window.removeEventListener(event, onActivity);
                    }
                }
            })["SessionLock.useEffect"];
        }
    }["SessionLock.useEffect"], [
        session,
        locked,
        ready,
        skipIdle
    ]);
    function unlock() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2d$lock$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearSessionLockSnapshot"])();
        lockedRef.current = false;
        setLocked(false);
        setSnapshot(null);
        setPassword("");
        setError(null);
    }
    function handleUnlockSubmit(event) {
        event.preventDefault();
        if (!(snapshot === null || snapshot === void 0 ? void 0 : snapshot.email) || !password.trim()) {
            setError("Saisissez votre mot de passe.");
            return;
        }
        setError(null);
        startTransition(async ()=>{
            const { error: signInError } = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authClient"].signIn.email({
                email: snapshot.email,
                password
            });
            if (signInError) {
                var _signInError_message;
                setError((_signInError_message = signInError.message) !== null && _signInError_message !== void 0 ? _signInError_message : "Mot de passe incorrect. Vérifiez et réessayez.");
                return;
            }
            const restored = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$session$2d$lock$2f$data$3a$fefb2d__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["restoreSessionLockContextAction"])({
                organizationId: snapshot.organizationId,
                branchId: snapshot.branchId
            });
            if (!restored.ok) {
                setError(restored.message);
                return;
            }
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authClient"].getSession();
            unlock();
            router.refresh();
        });
    }
    async function handleSignOut() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2d$lock$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearSessionLockSnapshot"])();
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authClient"].signOut();
        } catch (e) {
        // redirect anyway
        }
        window.location.href = "/auth/sign-in";
    }
    if (!ready || skipIdle || !locked) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-[200] flex items-center justify-center bg-black/40 p-3 backdrop-blur-[2px] sm:p-4",
        role: "presentation",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "session-lock-title",
            "aria-describedby": "session-lock-desc",
            className: "w-[min(calc(100vw-1.5rem),40rem)] overflow-hidden rounded-xl border border-border/70 bg-popover text-popover-foreground shadow-xl",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-3 border-b border-border/60 px-5 py-4 sm:px-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2d$keyhole$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LockKeyhole$3e$__["LockKeyhole"], {
                                className: "size-5",
                                "aria-hidden": true
                            }, void 0, false, {
                                fileName: "[project]/components/auth/session-lock.tsx",
                                lineNumber: 264,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/auth/session-lock.tsx",
                            lineNumber: 263,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "min-w-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    id: "session-lock-title",
                                    className: "text-base font-semibold tracking-tight sm:text-lg",
                                    children: "Session verrouillée"
                                }, void 0, false, {
                                    fileName: "[project]/components/auth/session-lock.tsx",
                                    lineNumber: 267,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    id: "session-lock-desc",
                                    className: "text-sm leading-snug text-muted-foreground",
                                    children: "Mot de passe pour continuer sur cette page."
                                }, void 0, false, {
                                    fileName: "[project]/components/auth/session-lock.tsx",
                                    lineNumber: 273,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/auth/session-lock.tsx",
                            lineNumber: 266,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/auth/session-lock.tsx",
                    lineNumber: 262,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    onSubmit: handleUnlockSubmit,
                    className: "space-y-4 px-5 py-5 sm:px-6",
                    children: [
                        (snapshot === null || snapshot === void 0 ? void 0 : snapshot.email) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "truncate text-xs font-medium text-muted-foreground",
                            children: snapshot.email
                        }, void 0, false, {
                            fileName: "[project]/components/auth/session-lock.tsx",
                            lineNumber: 287,
                            columnNumber: 13
                        }, this) : null,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-1.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                                    htmlFor: "session-lock-password",
                                    children: "Mot de passe"
                                }, void 0, false, {
                                    fileName: "[project]/components/auth/session-lock.tsx",
                                    lineNumber: 293,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                                    id: "session-lock-password",
                                    type: "password",
                                    autoComplete: "current-password",
                                    autoFocus: true,
                                    value: password,
                                    onChange: (event)=>setPassword(event.target.value),
                                    disabled: isPendingUnlock,
                                    className: "h-11",
                                    placeholder: "Votre mot de passe"
                                }, void 0, false, {
                                    fileName: "[project]/components/auth/session-lock.tsx",
                                    lineNumber: 294,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/auth/session-lock.tsx",
                            lineNumber: 292,
                            columnNumber: 11
                        }, this),
                        error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm text-destructive",
                            role: "alert",
                            children: error
                        }, void 0, false, {
                            fileName: "[project]/components/auth/session-lock.tsx",
                            lineNumber: 308,
                            columnNumber: 13
                        }, this) : null,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 gap-2 pt-1 min-[400px]:grid-cols-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    type: "button",
                                    className: "h-11 rounded-md bg-destructive text-white hover:bg-destructive/90",
                                    disabled: isPendingUnlock,
                                    onClick: ()=>void handleSignOut(),
                                    children: "Se déconnecter"
                                }, void 0, false, {
                                    fileName: "[project]/components/auth/session-lock.tsx",
                                    lineNumber: 314,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    type: "submit",
                                    className: "h-11 rounded-md bg-primary text-primary-foreground hover:bg-primary/90",
                                    disabled: isPendingUnlock || !password.trim(),
                                    children: isPendingUnlock ? "Vérification…" : "Continuer"
                                }, void 0, false, {
                                    fileName: "[project]/components/auth/session-lock.tsx",
                                    lineNumber: 322,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/auth/session-lock.tsx",
                            lineNumber: 313,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/auth/session-lock.tsx",
                    lineNumber: 282,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/auth/session-lock.tsx",
            lineNumber: 255,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/auth/session-lock.tsx",
        lineNumber: 251,
        columnNumber: 5
    }, this);
}
_s(SessionLock, "RTtb4EKmqyhsE6as1mf/b14VuAo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSession"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransition"]
    ];
});
_c = SessionLock;
var _c;
__turbopack_context__.k.register(_c, "SessionLock");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/auth/admin-session-expired-gate.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AdminSessionExpiredGate",
    ()=>AdminSessionExpiredGate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$auth$2f$session$2d$lock$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/auth/session-lock.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2d$lock$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/session-lock-storage.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function AdminSessionExpiredGate() {
    _s();
    const [canLock, setCanLock] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminSessionExpiredGate.useEffect": ()=>{
            var _readSessionLockSnapshot;
            const existing = (_readSessionLockSnapshot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2d$lock$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["readSessionLockSnapshot"])()) !== null && _readSessionLockSnapshot !== void 0 ? _readSessionLockSnapshot : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2d$lock$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["readLastSessionIdentity"])();
            if (existing === null || existing === void 0 ? void 0 : existing.email) {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2d$lock$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["requestSessionLock"])(existing);
                setCanLock(true);
                return;
            }
            // Pas d’identité connue → vraie déconnexion.
            setCanLock(false);
            window.location.assign("/auth/sign-in");
        }
    }["AdminSessionExpiredGate.useEffect"], []);
    if (canLock === false) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex min-h-dvh items-center justify-center bg-background text-sm text-muted-foreground",
            children: "Redirection vers la connexion…"
        }, void 0, false, {
            fileName: "[project]/components/auth/admin-session-expired-gate.tsx",
            lineNumber: 34,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative min-h-dvh bg-background",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$auth$2f$session$2d$lock$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SessionLock"], {
                forceLocked: true
            }, void 0, false, {
                fileName: "[project]/components/auth/admin-session-expired-gate.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex min-h-dvh items-center justify-center p-6 text-center text-sm text-muted-foreground",
                children: "Session expirée — saisissez votre mot de passe pour continuer."
            }, void 0, false, {
                fileName: "[project]/components/auth/admin-session-expired-gate.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/auth/admin-session-expired-gate.tsx",
        lineNumber: 41,
        columnNumber: 5
    }, this);
}
_s(AdminSessionExpiredGate, "IL6QaiicAYzCBGPXSZv374QyOIY=");
_c = AdminSessionExpiredGate;
var _c;
__turbopack_context__.k.register(_c, "AdminSessionExpiredGate");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/brand/klambocore-logo-mark.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "KlambocoreLogoMark",
    ()=>KlambocoreLogoMark
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2f$klambocore$2d$image$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/brand/klambocore-image.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript) <locals>");
;
;
;
;
function KlambocoreLogoMark(param) {
    let { className, priority = false } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("relative inline-block h-11 w-11 shrink-0 overflow-hidden sm:h-12 sm:w-12", className),
        "aria-hidden": true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            src: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2f$klambocore$2d$image$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KLAMBOCORE_LOGO_TRANSPARENT_PATH"],
            alt: "",
            width: 704,
            height: 527,
            priority: priority,
            className: "pointer-events-none absolute left-1/2 top-0 h-[165%] w-auto max-w-none -translate-x-1/2 select-none"
        }, void 0, false, {
            fileName: "[project]/components/brand/klambocore-logo-mark.tsx",
            lineNumber: 27,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/brand/klambocore-logo-mark.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
_c = KlambocoreLogoMark;
var _c;
__turbopack_context__.k.register(_c, "KlambocoreLogoMark");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/site-ui/button.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Copie pour le site public (design d'origine). Le design de l'espace
// organisation est dans components/ui.
__turbopack_context__.s([
    "Button",
    ()=>Button,
    "buttonVariants",
    ()=>buttonVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-slot/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript) <locals>");
;
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50", {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground hover:bg-primary/90",
            destructive: "bg-destructive text-white hover:bg-destructive/90",
            outline: "border bg-background hover:bg-accent",
            secondary: "bg-secondary text-secondary-foreground",
            ghost: "hover:bg-accent",
            link: "text-primary underline"
        },
        size: {
            default: "h-9 px-4 py-2",
            sm: "h-8 px-3",
            lg: "h-10 px-6",
            icon: "h-9 w-9"
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
});
const Button = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = (param, ref)=>{
    let { className, variant, size, asChild = false, ...props } = param;
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Slot"] : "button";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])(buttonVariants({
            variant,
            size
        }), className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/site-ui/button.tsx",
        lineNumber: 44,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
});
_c1 = Button;
Button.displayName = "Button";
;
var _c, _c1;
__turbopack_context__.k.register(_c, "Button$React.forwardRef");
__turbopack_context__.k.register(_c1, "Button");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/site-ui/input.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Copie pour le site public (design d'origine). Le design de l'espace
// organisation est dans components/ui.
__turbopack_context__.s([
    "Input",
    ()=>Input,
    "inputVariants",
    ()=>inputVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript) <locals>");
;
;
;
;
const inputVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("flex w-full rounded-lg border bg-background px-4 py-2.5 text-sm transition-all duration-200 file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50", {
    variants: {
        variant: {
            default: "border-input hover:border-ring/50 focus-visible:border-ring",
            filled: "border-transparent bg-muted hover:bg-muted/80 focus-visible:bg-background focus-visible:border-ring",
            flushed: "rounded-none border-0 border-b-2 border-input px-0 hover:border-ring/50 focus-visible:border-ring",
            success: "border-success hover:border-success/80 focus-visible:border-success focus-visible:ring-success/20",
            warning: "border-warning hover:border-warning/80 focus-visible:border-warning focus-visible:ring-warning/20",
            destructive: "border-destructive hover:border-destructive/80 focus-visible:border-destructive focus-visible:ring-destructive/20"
        },
        inputSize: {
            sm: "h-8 px-3 py-1.5 text-xs",
            default: "h-10 px-4 py-2.5",
            lg: "h-12 px-5 py-3 text-base",
            xl: "h-14 px-6 py-4 text-lg"
        }
    },
    defaultVariants: {
        variant: "default",
        inputSize: "default"
    }
});
const Input = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = (param, ref)=>{
    let { className, type, variant, inputSize, startIcon, endIcon, error, helperText, ...props } = param;
    // Si error est true, on utilise la variante destructive
    const finalVariant = error ? "destructive" : variant;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative w-full",
        children: [
            startIcon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground",
                children: startIcon
            }, void 0, false, {
                fileName: "[project]/components/site-ui/input.tsx",
                lineNumber: 69,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                type: type,
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])(inputVariants({
                    variant: finalVariant,
                    inputSize
                }), startIcon && "pl-10", endIcon && "pr-10", className),
                ref: ref,
                ...props
            }, void 0, false, {
                fileName: "[project]/components/site-ui/input.tsx",
                lineNumber: 73,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            endIcon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground",
                children: endIcon
            }, void 0, false, {
                fileName: "[project]/components/site-ui/input.tsx",
                lineNumber: 85,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0)),
            helperText && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("mt-1.5 text-xs", error ? "text-destructive" : "text-muted-foreground"),
                children: helperText
            }, void 0, false, {
                fileName: "[project]/components/site-ui/input.tsx",
                lineNumber: 90,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/site-ui/input.tsx",
        lineNumber: 67,
        columnNumber: 7
    }, ("TURBOPACK compile-time value", void 0));
});
_c1 = Input;
Input.displayName = "Input";
;
var _c, _c1;
__turbopack_context__.k.register(_c, "Input$React.forwardRef");
__turbopack_context__.k.register(_c1, "Input");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/avatar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Avatar",
    ()=>Avatar,
    "AvatarFallback",
    ()=>AvatarFallback,
    "AvatarImage",
    ()=>AvatarImage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-avatar/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript) <locals>");
"use client";
;
;
;
;
const Avatar = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = (param, ref)=>{
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/avatar.tsx",
        lineNumber: 12,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c1 = Avatar;
Avatar.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"].displayName;
const AvatarImage = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c2 = (param, ref)=>{
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Image"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("aspect-square h-full w-full", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/avatar.tsx",
        lineNumber: 27,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c3 = AvatarImage;
AvatarImage.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Image"].displayName;
const AvatarFallback = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c4 = (param, ref)=>{
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fallback"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("flex h-full w-full items-center justify-center rounded-full bg-muted", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/avatar.tsx",
        lineNumber: 39,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c5 = AvatarFallback;
AvatarFallback.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fallback"].displayName;
;
var _c, _c1, _c2, _c3, _c4, _c5;
__turbopack_context__.k.register(_c, "Avatar$React.forwardRef");
__turbopack_context__.k.register(_c1, "Avatar");
__turbopack_context__.k.register(_c2, "AvatarImage$React.forwardRef");
__turbopack_context__.k.register(_c3, "AvatarImage");
__turbopack_context__.k.register(_c4, "AvatarFallback$React.forwardRef");
__turbopack_context__.k.register(_c5, "AvatarFallback");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/custom/button.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button,
    "buttonVariants",
    ()=>buttonVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-slot/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconLoader2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconLoader2$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconLoader2.mjs [app-client] (ecmascript) <export default as IconLoader2>");
"use client";
;
;
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])(// Même langage visuel que components/ui/button (style coccinelle) :
// aplats sans grosses ombres colorées, bordures fines, focus doux.
"inline-flex items-center justify-center whitespace-nowrap rounded-md border border-transparent bg-clip-padding text-sm font-medium transition-all duration-150 outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 active:translate-y-px [&_svg]:shrink-0", {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground hover:bg-primary/90",
            destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 focus-visible:ring-destructive/20",
            success: "bg-success text-success-foreground hover:bg-success/90 focus-visible:ring-success/25",
            warning: "bg-warning text-warning-foreground hover:bg-warning/90 focus-visible:ring-warning/25",
            outline: "border-border bg-card text-foreground shadow-xs hover:bg-muted dark:border-input dark:bg-input/30 dark:hover:bg-input/60",
            "outline-destructive": "border-destructive/40 bg-card text-destructive shadow-xs hover:bg-destructive/10 dark:bg-input/30",
            secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
            ghost: "hover:bg-muted hover:text-foreground dark:hover:bg-muted/60",
            link: "text-primary underline-offset-4 hover:underline",
            gradient: "bg-linear-to-r from-primary to-primary/75 text-primary-foreground hover:brightness-105"
        },
        size: {
            xs: "h-6 gap-1 rounded-[min(var(--radius-md),8px)] px-2 text-xs",
            sm: "h-8 gap-1 rounded-[min(var(--radius-md),10px)] px-3 text-xs",
            default: "h-9 gap-1.5 px-3.5",
            lg: "h-10 gap-1.5 px-5",
            xl: "h-11 gap-2 px-6 text-base",
            icon: "size-9",
            "icon-sm": "size-8 rounded-[min(var(--radius-md),10px)]",
            "icon-lg": "size-10"
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
});
const Button = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = (param, ref)=>{
    let { className, variant, size, asChild = false, children, disabled, loading = false, leftSection, rightSection, ...props } = param;
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Slot"] : "button";
    // Quand asChild=true, Radix Slot ne tolère qu'un seul enfant React.
    // leftSection/rightSection/loading n'ont pas de sens sur un élément externe
    // (ex: <Link>), donc on transmet uniquement children au Slot.
    if (asChild) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])(buttonVariants({
                variant,
                size,
                className
            })),
            ref: ref,
            ...props,
            children: children
        }, void 0, false, {
            fileName: "[project]/components/custom/button.tsx",
            lineNumber: 86,
            columnNumber: 9
        }, ("TURBOPACK compile-time value", void 0));
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])(buttonVariants({
            variant,
            size,
            className
        })),
        disabled: loading || disabled,
        ref: ref,
        ...props,
        children: [
            (leftSection && loading || !leftSection && !rightSection && loading) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconLoader2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconLoader2$3e$__["IconLoader2"], {
                className: "mr-2 h-4 w-4 animate-spin"
            }, void 0, false, {
                fileName: "[project]/components/custom/button.tsx",
                lineNumber: 105,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0)),
            !loading && leftSection && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mr-2",
                children: leftSection
            }, void 0, false, {
                fileName: "[project]/components/custom/button.tsx",
                lineNumber: 107,
                columnNumber: 37
            }, ("TURBOPACK compile-time value", void 0)),
            children,
            !loading && rightSection && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ml-2",
                children: rightSection
            }, void 0, false, {
                fileName: "[project]/components/custom/button.tsx",
                lineNumber: 109,
                columnNumber: 38
            }, ("TURBOPACK compile-time value", void 0)),
            rightSection && loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconLoader2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconLoader2$3e$__["IconLoader2"], {
                className: "ml-2 h-4 w-4 animate-spin"
            }, void 0, false, {
                fileName: "[project]/components/custom/button.tsx",
                lineNumber: 111,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/custom/button.tsx",
        lineNumber: 97,
        columnNumber: 7
    }, ("TURBOPACK compile-time value", void 0));
});
_c1 = Button;
Button.displayName = "Button";
;
var _c, _c1;
__turbopack_context__.k.register(_c, "Button$React.forwardRef");
__turbopack_context__.k.register(_c1, "Button");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/radix-portal-dismiss.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Empêche Dialog/Sheet de se fermer quand on interagit avec un portal Radix
 * (Select, Popover, Dropdown, Command…).
 *
 * Cas critique : après un choix dans un Select, le portal est déjà démonté
 * quand `onInteractOutside` / `onFocusOutside` part — le target n’est plus
 * dans le Select. On garde donc une courte fenêtre d’ignorance du dismiss.
 *
 * Note : `@radix-ui/react-select` n’expose PAS `data-radix-select-content`.
 * Le viewport a `data-radix-select-viewport`, le popper a
 * `data-radix-popper-content-wrapper`, et les items ont `role="option"`.
 */ __turbopack_context__.s([
    "isRadixPortaledTarget",
    ()=>isRadixPortaledTarget,
    "markRadixPortalInteraction",
    ()=>markRadixPortalInteraction,
    "openOverlayAfterMenuDismiss",
    ()=>openOverlayAfterMenuDismiss,
    "shouldPreventDismissOutside",
    ()=>shouldPreventDismissOutside
]);
let ignoreDismissUntil = 0;
function markRadixPortalInteraction() {
    let ms = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 500;
    ignoreDismissUntil = Math.max(ignoreDismissUntil, Date.now() + ms);
}
function isRadixPortaledTarget(target) {
    if (typeof Element === "undefined" || !(target instanceof Element)) {
        return false;
    }
    return Boolean(target.closest("[data-eteyelo-portal]") || target.closest("[data-radix-select-viewport]") || target.closest("[data-radix-popper-content-wrapper]") || target.closest("[data-radix-dropdown-menu-content]") || target.closest("[data-radix-dropdown-menu-sub-content]") || target.closest("[data-radix-popover-content]") || target.closest("[data-radix-combobox-content]") || target.closest("[cmdk-root]") || target.closest("[cmdk-list]") || target.closest("[cmdk-item]") || target.closest("[cmdk-input-wrapper]") || target.closest("[role='listbox']") || target.closest("[role='option']"));
}
/** True s’il existe encore un overlay portail ouvert dans le document. */ function hasOpenRadixPortal() {
    if (typeof document === "undefined") return false;
    return Boolean(document.querySelector("[data-eteyelo-portal]") || document.querySelector("[data-radix-select-viewport]") || document.querySelector("[data-radix-popper-content-wrapper]") || document.querySelector("[data-radix-popover-content]") || document.querySelector("[data-radix-dropdown-menu-content]") || document.querySelector("[cmdk-root]"));
}
function shouldPreventDismissOutside(target) {
    if (Date.now() < ignoreDismissUntil) return true;
    if (isRadixPortaledTarget(target)) return true;
    if (hasOpenRadixPortal()) return true;
    return false;
}
function openOverlayAfterMenuDismiss(open) {
    let ms = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 400;
    markRadixPortalInteraction(ms);
    requestAnimationFrame(()=>{
        open();
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/dropdown-menu.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DropdownMenu",
    ()=>DropdownMenu,
    "DropdownMenuCheckboxItem",
    ()=>DropdownMenuCheckboxItem,
    "DropdownMenuContent",
    ()=>DropdownMenuContent,
    "DropdownMenuGroup",
    ()=>DropdownMenuGroup,
    "DropdownMenuItem",
    ()=>DropdownMenuItem,
    "DropdownMenuLabel",
    ()=>DropdownMenuLabel,
    "DropdownMenuPortal",
    ()=>DropdownMenuPortal,
    "DropdownMenuRadioGroup",
    ()=>DropdownMenuRadioGroup,
    "DropdownMenuRadioItem",
    ()=>DropdownMenuRadioItem,
    "DropdownMenuSeparator",
    ()=>DropdownMenuSeparator,
    "DropdownMenuShortcut",
    ()=>DropdownMenuShortcut,
    "DropdownMenuSub",
    ()=>DropdownMenuSub,
    "DropdownMenuSubContent",
    ()=>DropdownMenuSubContent,
    "DropdownMenuSubTrigger",
    ()=>DropdownMenuSubTrigger,
    "DropdownMenuTrigger",
    ()=>DropdownMenuTrigger
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-dropdown-menu/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle.js [app-client] (ecmascript) <export default as Circle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$radix$2d$portal$2d$dismiss$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/radix-portal-dismiss.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript) <locals>");
"use client";
;
;
;
;
;
;
const DropdownMenu = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"];
const DropdownMenuTrigger = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Trigger"];
const DropdownMenuGroup = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"];
const DropdownMenuPortal = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Portal"];
const DropdownMenuSub = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sub"];
const DropdownMenuRadioGroup = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RadioGroup"];
const DropdownMenuSubTrigger = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = (param, ref)=>{
    let { className, inset, children, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SubTrigger"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent", inset && "pl-8", className),
        ...props,
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                className: "ml-auto h-4 w-4"
            }, void 0, false, {
                fileName: "[project]/components/ui/dropdown-menu.tsx",
                lineNumber: 38,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui/dropdown-menu.tsx",
        lineNumber: 28,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c1 = DropdownMenuSubTrigger;
DropdownMenuSubTrigger.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SubTrigger"].displayName;
const DropdownMenuSubContent = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c2 = (param, ref)=>{
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SubContent"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("z-50 min-w-[8rem] overflow-hidden rounded-lg border bg-popover p-1 text-popover-foreground shadow-lg ring-1 ring-foreground/5 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dropdown-menu.tsx",
        lineNumber: 48,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c3 = DropdownMenuSubContent;
DropdownMenuSubContent.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SubContent"].displayName;
const DropdownMenuContent = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c4 = (param, ref)=>{
    let { className, sideOffset = 4, onPointerDown, onCloseAutoFocus, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Portal"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Content"], {
            ref: ref,
            "data-eteyelo-portal": "dropdown-menu",
            sideOffset: sideOffset,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("z-50 min-w-[8rem] overflow-hidden rounded-lg border bg-popover p-1 text-popover-foreground shadow-lg ring-1 ring-foreground/5 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", className),
            onPointerDown: (event)=>{
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$radix$2d$portal$2d$dismiss$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["markRadixPortalInteraction"])();
                onPointerDown === null || onPointerDown === void 0 ? void 0 : onPointerDown(event);
            },
            onCloseAutoFocus: (event)=>{
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$radix$2d$portal$2d$dismiss$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["markRadixPortalInteraction"])(400);
                // Évite le refocus sur le trigger qui peut provoquer un scroll / re-render gênant.
                event.preventDefault();
                onCloseAutoFocus === null || onCloseAutoFocus === void 0 ? void 0 : onCloseAutoFocus(event);
            },
            ...props
        }, void 0, false, {
            fileName: "[project]/components/ui/dropdown-menu.tsx",
            lineNumber: 65,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/components/ui/dropdown-menu.tsx",
        lineNumber: 64,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c5 = DropdownMenuContent;
DropdownMenuContent.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Content"].displayName;
const DropdownMenuItem = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c6 = (param, ref)=>{
    let { className, inset, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Item"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("relative flex cursor-default select-none items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", inset && "pl-8", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dropdown-menu.tsx",
        lineNumber: 95,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c7 = DropdownMenuItem;
DropdownMenuItem.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Item"].displayName;
const DropdownMenuCheckboxItem = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c8 = (param, ref)=>{
    let { className, children, checked, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CheckboxItem"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
        checked: checked,
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ItemIndicator"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                        className: "h-4 w-4"
                    }, void 0, false, {
                        fileName: "[project]/components/ui/dropdown-menu.tsx",
                        lineNumber: 122,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/components/ui/dropdown-menu.tsx",
                    lineNumber: 121,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/components/ui/dropdown-menu.tsx",
                lineNumber: 120,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui/dropdown-menu.tsx",
        lineNumber: 111,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c9 = DropdownMenuCheckboxItem;
DropdownMenuCheckboxItem.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CheckboxItem"].displayName;
const DropdownMenuRadioItem = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c10 = (param, ref)=>{
    let { className, children, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RadioItem"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ItemIndicator"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__["Circle"], {
                        className: "h-2 w-2 fill-current"
                    }, void 0, false, {
                        fileName: "[project]/components/ui/dropdown-menu.tsx",
                        lineNumber: 145,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/components/ui/dropdown-menu.tsx",
                    lineNumber: 144,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/components/ui/dropdown-menu.tsx",
                lineNumber: 143,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui/dropdown-menu.tsx",
        lineNumber: 135,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c11 = DropdownMenuRadioItem;
DropdownMenuRadioItem.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RadioItem"].displayName;
const DropdownMenuLabel = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c12 = (param, ref)=>{
    let { className, inset, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dropdown-menu.tsx",
        lineNumber: 159,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c13 = DropdownMenuLabel;
DropdownMenuLabel.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"].displayName;
const DropdownMenuSeparator = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c14 = (param, ref)=>{
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Separator"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("-mx-1 my-1 h-px bg-border", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dropdown-menu.tsx",
        lineNumber: 175,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c15 = DropdownMenuSeparator;
DropdownMenuSeparator.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Separator"].displayName;
const DropdownMenuShortcut = (param)=>{
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("ml-auto text-xs tracking-widest opacity-60", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dropdown-menu.tsx",
        lineNumber: 188,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c16 = DropdownMenuShortcut;
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11, _c12, _c13, _c14, _c15, _c16;
__turbopack_context__.k.register(_c, "DropdownMenuSubTrigger$React.forwardRef");
__turbopack_context__.k.register(_c1, "DropdownMenuSubTrigger");
__turbopack_context__.k.register(_c2, "DropdownMenuSubContent$React.forwardRef");
__turbopack_context__.k.register(_c3, "DropdownMenuSubContent");
__turbopack_context__.k.register(_c4, "DropdownMenuContent$React.forwardRef");
__turbopack_context__.k.register(_c5, "DropdownMenuContent");
__turbopack_context__.k.register(_c6, "DropdownMenuItem$React.forwardRef");
__turbopack_context__.k.register(_c7, "DropdownMenuItem");
__turbopack_context__.k.register(_c8, "DropdownMenuCheckboxItem$React.forwardRef");
__turbopack_context__.k.register(_c9, "DropdownMenuCheckboxItem");
__turbopack_context__.k.register(_c10, "DropdownMenuRadioItem$React.forwardRef");
__turbopack_context__.k.register(_c11, "DropdownMenuRadioItem");
__turbopack_context__.k.register(_c12, "DropdownMenuLabel$React.forwardRef");
__turbopack_context__.k.register(_c13, "DropdownMenuLabel");
__turbopack_context__.k.register(_c14, "DropdownMenuSeparator$React.forwardRef");
__turbopack_context__.k.register(_c15, "DropdownMenuSeparator");
__turbopack_context__.k.register(_c16, "DropdownMenuShortcut");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/route-loader.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ROUTE_LOADER_HIDE_EVENT",
    ()=>ROUTE_LOADER_HIDE_EVENT,
    "ROUTE_LOADER_START_EVENT",
    ()=>ROUTE_LOADER_START_EVENT,
    "hideRouteLoader",
    ()=>hideRouteLoader,
    "startRouteLoader",
    ()=>startRouteLoader
]);
const ROUTE_LOADER_START_EVENT = "eteyelo:route-loader:start";
const ROUTE_LOADER_HIDE_EVENT = "eteyelo:route-loader:hide";
function startRouteLoader() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    window.dispatchEvent(new CustomEvent(ROUTE_LOADER_START_EVENT));
}
function hideRouteLoader() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    window.dispatchEvent(new CustomEvent(ROUTE_LOADER_HIDE_EVENT));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/hooks/use-app-router.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAppRouter",
    ()=>useAppRouter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$route$2d$loader$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/route-loader.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function useAppRouter() {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const push = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useAppRouter.useCallback[push]": function() {
            for(var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++){
                args[_key] = arguments[_key];
            }
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$route$2d$loader$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["startRouteLoader"])();
            return router.push(...args);
        }
    }["useAppRouter.useCallback[push]"], [
        router
    ]);
    const replace = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useAppRouter.useCallback[replace]": function() {
            for(var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++){
                args[_key] = arguments[_key];
            }
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$route$2d$loader$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["startRouteLoader"])();
            return router.replace(...args);
        }
    }["useAppRouter.useCallback[replace]"], [
        router
    ]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useAppRouter.useMemo": ()=>({
                ...router,
                push,
                replace
            })
    }["useAppRouter.useMemo"], [
        router,
        push,
        replace
    ]);
}
_s(useAppRouter, "JofQwwIAhv0zcyANRNBXj1gOBT4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/university-lmd-labels.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Appellations officielles du calendrier LMD (ESU RDC) — reservees a UNIVERSITE.
 * Fichier sans dependance pour eviter les imports circulaires.
 */ __turbopack_context__.s([
    "UNIVERSITY_LMD_CALENDAR_OUTLINE",
    ()=>UNIVERSITY_LMD_CALENDAR_OUTLINE,
    "UNIVERSITY_LMD_LABELS",
    ()=>UNIVERSITY_LMD_LABELS,
    "UNIVERSITY_NOTES_LABELS",
    ()=>UNIVERSITY_NOTES_LABELS
]);
const UNIVERSITY_LMD_LABELS = {
    academicYear: "Année académique",
    academicYearPlural: "Années académiques",
    firstSemester: "Premier semestre",
    secondSemester: "Deuxième semestre",
    courses: "Cours",
    evaluations: "Évaluations",
    firstSession: "Première session",
    secondSession: "Deuxième session",
    /** Alias historiques — periodes retirees du calendrier actif. */ deliberations: "Délibérations",
    defense: "Défense de TFC ou de mémoire (pour les finalistes)"
};
const UNIVERSITY_NOTES_LABELS = {
    session: "Session",
    sessionPlaceholder: "Sélectionner une session",
    courseAuditoire: "Cours · Auditoire",
    coursesAndAuditoires: "Cours et auditoires",
    auditoire: "Auditoire",
    course: "Cours",
    auditoireUndefined: "Auditoire non défini"
};
const UNIVERSITY_LMD_CALENDAR_OUTLINE = [
    {
        semester: UNIVERSITY_LMD_LABELS.firstSemester,
        periods: [
            UNIVERSITY_LMD_LABELS.courses,
            UNIVERSITY_LMD_LABELS.evaluations,
            UNIVERSITY_LMD_LABELS.firstSession
        ]
    },
    {
        semester: UNIVERSITY_LMD_LABELS.secondSemester,
        periods: [
            UNIVERSITY_LMD_LABELS.courses,
            UNIVERSITY_LMD_LABELS.evaluations,
            UNIVERSITY_LMD_LABELS.secondSession
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/education-system.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEFAULT_EDUCATION_SYSTEM",
    ()=>DEFAULT_EDUCATION_SYSTEM,
    "EDUCATION_SYSTEMS",
    ()=>EDUCATION_SYSTEMS,
    "bulletinLocaleForEducationSystem",
    ()=>bulletinLocaleForEducationSystem,
    "educationSystemLabel",
    ()=>educationSystemLabel,
    "educationSystemShortLabel",
    ()=>educationSystemShortLabel,
    "effectiveEducationSystem",
    ()=>effectiveEducationSystem,
    "isCongoleseEducationSystem",
    ()=>isCongoleseEducationSystem,
    "isEducationSystem",
    ()=>isEducationSystem,
    "isSchoolBranchType",
    ()=>isSchoolBranchType,
    "normalizeEducationSystem",
    ()=>normalizeEducationSystem,
    "usesTermPeriodCalendar",
    ()=>usesTermPeriodCalendar
]);
const EDUCATION_SYSTEMS = [
    "CONGOLAIS",
    "ANGOLAIS",
    "ANGLAIS"
];
const DEFAULT_EDUCATION_SYSTEM = "CONGOLAIS";
function isEducationSystem(value) {
    return typeof value === "string" && EDUCATION_SYSTEMS.includes(value);
}
function normalizeEducationSystem(value) {
    return isEducationSystem(value) ? value : DEFAULT_EDUCATION_SYSTEM;
}
function isCongoleseEducationSystem(value) {
    return normalizeEducationSystem(value) === "CONGOLAIS";
}
function isSchoolBranchType(typebranch) {
    return typebranch === "PRIMAIRE" || typebranch === "SECONDAIRE" || typebranch === "MATERNELLE";
}
function usesTermPeriodCalendar(typebranch, educationSystem) {
    if (!isSchoolBranchType(typebranch)) return false;
    const system = normalizeEducationSystem(educationSystem);
    return system === "ANGOLAIS" || system === "ANGLAIS";
}
function effectiveEducationSystem(typebranch, educationSystem) {
    const system = normalizeEducationSystem(educationSystem);
    return usesTermPeriodCalendar(typebranch, system) ? system : DEFAULT_EDUCATION_SYSTEM;
}
function educationSystemLabel(system) {
    switch(system){
        case "ANGOLAIS":
            return "Enseignement angolais";
        case "ANGLAIS":
            return "Enseignement anglais";
        default:
            return "Enseignement congolais";
    }
}
function educationSystemShortLabel(value) {
    switch(normalizeEducationSystem(value)){
        case "ANGOLAIS":
            return "Angolais";
        case "ANGLAIS":
            return "Anglais";
        default:
            return "Congolais";
    }
}
function bulletinLocaleForEducationSystem(educationSystem) {
    switch(normalizeEducationSystem(educationSystem)){
        case "ANGOLAIS":
            return "pt";
        case "ANGLAIS":
            return "en";
        default:
            return "fr";
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/academic-structure.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ACADEMIC_STRUCTURES",
    ()=>ACADEMIC_STRUCTURES,
    "BRANCH_TYPES",
    ()=>BRANCH_TYPES,
    "areAllAcademicGroupsComplete",
    ()=>areAllAcademicGroupsComplete,
    "buildEmptySubjectGroupScores",
    ()=>buildEmptySubjectGroupScores,
    "buildPeriodFieldMap",
    ()=>buildPeriodFieldMap,
    "filterPeriodsForGroup",
    ()=>filterPeriodsForGroup,
    "getAcademicGroupByOrder",
    ()=>getAcademicGroupByOrder,
    "getAcademicGroupByPeriodKey",
    ()=>getAcademicGroupByPeriodKey,
    "getAcademicGroupExamLabel",
    ()=>getAcademicGroupExamLabel,
    "getAcademicGroupLabels",
    ()=>getAcademicGroupLabels,
    "getAcademicGroupPeriodKeys",
    ()=>getAcademicGroupPeriodKeys,
    "getAcademicGroupTotalKey",
    ()=>getAcademicGroupTotalKey,
    "getAcademicPeriodAliases",
    ()=>getAcademicPeriodAliases,
    "getAcademicPeriodKey",
    ()=>getAcademicPeriodKey,
    "getAcademicPeriodLabels",
    ()=>getAcademicPeriodLabels,
    "getAcademicPeriodOrder",
    ()=>getAcademicPeriodOrder,
    "getAcademicPeriodOrderForSemester",
    ()=>getAcademicPeriodOrderForSemester,
    "getAcademicStructure",
    ()=>getAcademicStructure,
    "getActivePeriodKeys",
    ()=>getActivePeriodKeys,
    "getGroupPeriodLabelAliases",
    ()=>getGroupPeriodLabelAliases,
    "getGroupPeriodLabels",
    ()=>getGroupPeriodLabels,
    "getGroupPeriodOrder",
    ()=>getGroupPeriodOrder,
    "getPeriodStorageGroupKey",
    ()=>getPeriodStorageGroupKey,
    "getStorageGroupKey",
    ()=>getStorageGroupKey,
    "isAcademicExamPeriodName",
    ()=>isAcademicExamPeriodName,
    "isAcademicGroupComplete",
    ()=>isAcademicGroupComplete,
    "isManagedBranchType",
    ()=>isManagedBranchType,
    "normalizeAcademicPeriodLabel",
    ()=>normalizeAcademicPeriodLabel,
    "normalizeBranchType",
    ()=>normalizeBranchType,
    "resolveAcademicPeriodConfig",
    ()=>resolveAcademicPeriodConfig
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/university-lmd-labels.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/education-system.ts [app-client] (ecmascript)");
;
;
const BRANCH_TYPES = [
    "PRIMAIRE",
    "SECONDAIRE",
    "ATELIER",
    "CENTRE_FORMATION",
    "UNIVERSITE"
];
const TERM_PERIOD_GROUPS_PT = [
    {
        key: "trim1",
        label: "1.º Trimestre",
        order: 1,
        periods: [
            {
                key: "p1",
                label: "1.ª Período",
                groupLabel: "1.º Trimestre",
                order: 1,
                kind: "PERIOD"
            }
        ]
    },
    {
        key: "trim2",
        label: "2.º Trimestre",
        order: 2,
        periods: [
            {
                key: "p2",
                label: "2.ª Período",
                groupLabel: "2.º Trimestre",
                order: 2,
                kind: "PERIOD"
            }
        ]
    },
    {
        key: "trim3",
        label: "3.º Trimestre",
        order: 3,
        periods: [
            {
                key: "p3",
                label: "3.ª Período",
                groupLabel: "3.º Trimestre",
                order: 3,
                kind: "PERIOD"
            }
        ]
    }
];
const TERM_PERIOD_GROUPS_EN = [
    {
        key: "trim1",
        label: "Term 1",
        order: 1,
        periods: [
            {
                key: "p1",
                label: "Period 1",
                groupLabel: "Term 1",
                order: 1,
                kind: "PERIOD"
            }
        ]
    },
    {
        key: "trim2",
        label: "Term 2",
        order: 2,
        periods: [
            {
                key: "p2",
                label: "Period 2",
                groupLabel: "Term 2",
                order: 2,
                kind: "PERIOD"
            }
        ]
    },
    {
        key: "trim3",
        label: "Term 3",
        order: 3,
        periods: [
            {
                key: "p3",
                label: "Period 3",
                groupLabel: "Term 3",
                order: 3,
                kind: "PERIOD"
            }
        ]
    }
];
function buildTermPeriodStructure(typebranch, educationSystem) {
    const groups = educationSystem === "ANGLAIS" ? TERM_PERIOD_GROUPS_EN : TERM_PERIOD_GROUPS_PT;
    return {
        typebranch,
        groups,
        periods: groups.flatMap((group)=>group.periods)
    };
}
const SECONDARY_GROUPS = [
    {
        key: "sem1",
        label: "Semestre 1",
        order: 1,
        periods: [
            {
                key: "p1",
                label: "1ere Periode",
                groupLabel: "Semestre 1",
                order: 1,
                kind: "PERIOD"
            },
            {
                key: "p2",
                label: "2e Periode",
                groupLabel: "Semestre 1",
                order: 2,
                kind: "PERIOD"
            },
            {
                key: "exam1",
                label: "Examen 1er semestre",
                groupLabel: "Semestre 1",
                order: 3,
                kind: "EXAM"
            }
        ]
    },
    {
        key: "sem2",
        label: "Semestre 2",
        order: 2,
        periods: [
            {
                key: "p3",
                label: "3e Periode",
                groupLabel: "Semestre 2",
                order: 4,
                kind: "PERIOD"
            },
            {
                key: "p4",
                label: "4e Periode",
                groupLabel: "Semestre 2",
                order: 5,
                kind: "PERIOD"
            },
            {
                key: "exam2",
                label: "Examen 2e semestre",
                groupLabel: "Semestre 2",
                order: 6,
                kind: "EXAM"
            }
        ]
    }
];
const PRIMARY_GROUPS = [
    {
        key: "trim1",
        label: "1er trimestre",
        order: 1,
        periods: [
            {
                key: "p1",
                label: "1ere Periode",
                groupLabel: "1er trimestre",
                order: 1,
                kind: "PERIOD"
            },
            {
                key: "p2",
                label: "2e Periode",
                groupLabel: "1er trimestre",
                order: 2,
                kind: "PERIOD"
            },
            {
                key: "exam1",
                label: "Examen 1er trimestre",
                groupLabel: "1er trimestre",
                order: 3,
                kind: "EXAM"
            }
        ]
    },
    {
        key: "trim2",
        label: "2e trimestre",
        order: 2,
        periods: [
            {
                key: "p3",
                label: "3e Periode",
                groupLabel: "2e trimestre",
                order: 4,
                kind: "PERIOD"
            },
            {
                key: "p4",
                label: "4e Periode",
                groupLabel: "2e trimestre",
                order: 5,
                kind: "PERIOD"
            },
            {
                key: "exam2",
                label: "Examen 2e trimestre",
                groupLabel: "2e trimestre",
                order: 6,
                kind: "EXAM"
            }
        ]
    },
    {
        key: "trim3",
        label: "3e trimestre",
        order: 3,
        periods: [
            {
                key: "p5",
                label: "5e Periode",
                groupLabel: "3e trimestre",
                order: 7,
                kind: "PERIOD"
            },
            {
                key: "p6",
                label: "6e Periode",
                groupLabel: "3e trimestre",
                order: 8,
                kind: "PERIOD"
            },
            {
                key: "exam3",
                label: "Examen 3e trimestre",
                groupLabel: "3e trimestre",
                order: 9,
                kind: "EXAM"
            }
        ]
    }
];
const WORKSHOP_GROUPS = [
    {
        key: "session",
        label: "Session",
        order: 1,
        periods: [
            {
                key: "p1",
                label: "Session pratique",
                groupLabel: "Session",
                order: 1,
                kind: "PERIOD"
            }
        ]
    }
];
const TRAINING_GROUPS = [
    {
        key: "mod1",
        label: "Module 1",
        order: 1,
        periods: [
            {
                key: "p1",
                label: "Periode 1",
                groupLabel: "Module 1",
                order: 1,
                kind: "PERIOD"
            },
            {
                key: "p2",
                label: "Periode 2",
                groupLabel: "Module 1",
                order: 2,
                kind: "PERIOD"
            },
            {
                key: "exam1",
                label: "Evaluation module 1",
                groupLabel: "Module 1",
                order: 3,
                kind: "EXAM"
            }
        ]
    },
    {
        key: "mod2",
        label: "Module 2",
        order: 2,
        periods: [
            {
                key: "p3",
                label: "Periode 3",
                groupLabel: "Module 2",
                order: 4,
                kind: "PERIOD"
            },
            {
                key: "exam2",
                label: "Evaluation finale",
                groupLabel: "Module 2",
                order: 5,
                kind: "EXAM"
            }
        ]
    }
];
/** Calendrier ESU / LMD (RDC) : 2 semestres par année académique. */ const UNIVERSITY_LMD_GROUPS = [
    {
        key: "sem1",
        label: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].firstSemester,
        order: 1,
        periods: [
            {
                key: "cours1",
                label: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].courses,
                groupLabel: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].firstSemester,
                order: 1,
                kind: "PERIOD"
            },
            {
                key: "eval1",
                label: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].evaluations,
                groupLabel: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].firstSemester,
                order: 2,
                kind: "PERIOD"
            },
            {
                key: "session1",
                label: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].firstSession,
                groupLabel: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].firstSemester,
                order: 3,
                kind: "EXAM"
            }
        ]
    },
    {
        key: "sem2",
        label: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].secondSemester,
        order: 2,
        periods: [
            {
                key: "cours2",
                label: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].courses,
                groupLabel: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].secondSemester,
                order: 5,
                kind: "PERIOD"
            },
            {
                key: "eval2",
                label: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].evaluations,
                groupLabel: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].secondSemester,
                order: 6,
                kind: "PERIOD"
            },
            {
                key: "session2",
                label: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].secondSession,
                groupLabel: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].secondSemester,
                order: 7,
                kind: "EXAM"
            }
        ]
    }
];
const ACADEMIC_STRUCTURES = {
    PRIMAIRE: {
        typebranch: "PRIMAIRE",
        groups: PRIMARY_GROUPS,
        periods: PRIMARY_GROUPS.flatMap((group)=>group.periods)
    },
    SECONDAIRE: {
        typebranch: "SECONDAIRE",
        groups: SECONDARY_GROUPS,
        periods: SECONDARY_GROUPS.flatMap((group)=>group.periods)
    },
    ATELIER: {
        typebranch: "ATELIER",
        groups: WORKSHOP_GROUPS,
        periods: WORKSHOP_GROUPS.flatMap((group)=>group.periods)
    },
    CENTRE_FORMATION: {
        typebranch: "CENTRE_FORMATION",
        groups: TRAINING_GROUPS,
        periods: TRAINING_GROUPS.flatMap((group)=>group.periods)
    },
    UNIVERSITE: {
        typebranch: "UNIVERSITE",
        groups: UNIVERSITY_LMD_GROUPS,
        periods: UNIVERSITY_LMD_GROUPS.flatMap((group)=>group.periods)
    }
};
function isManagedBranchType(value) {
    return typeof value === "string" && BRANCH_TYPES.includes(value);
}
function normalizeBranchType(value) {
    return isManagedBranchType(value) ? value : "SECONDAIRE";
}
function getAcademicStructure(typebranch, educationSystem) {
    const type = typebranch === "MATERNELLE" ? "PRIMAIRE" : normalizeBranchType(typebranch);
    const system = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeEducationSystem"])(educationSystem);
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usesTermPeriodCalendar"])(typebranch, system)) {
        return buildTermPeriodStructure(type, system === "ANGLAIS" ? "ANGLAIS" : "ANGOLAIS");
    }
    return ACADEMIC_STRUCTURES[type];
}
function structuresForLookup(typebranch, educationSystem) {
    if (typebranch !== undefined && typebranch !== null && typebranch !== "") {
        return [
            getAcademicStructure(typebranch, educationSystem)
        ];
    }
    return [
        ...Object.values(ACADEMIC_STRUCTURES),
        buildTermPeriodStructure("PRIMAIRE", "ANGOLAIS"),
        buildTermPeriodStructure("PRIMAIRE", "ANGLAIS")
    ];
}
function getAcademicPeriodLabels(typebranch, educationSystem) {
    return getAcademicStructure(typebranch, educationSystem).periods.map((period)=>period.label);
}
const ACADEMIC_PERIOD_ALIASES = {
    "1st Period": "1ere Periode",
    "2nd Period": "2e Periode",
    "3tr Period": "3e Periode",
    "4th Period": "4e Periode",
    "Exam 1st semester": "Examen 1er semestre",
    "Exam 2nd semester": "Examen 2e semestre",
    "1er Periode": "1ere Periode",
    "Exam 1er trimestre": "Examen 1er trimestre",
    "Exam 2e trimestre": "Examen 2e trimestre",
    "Exam 3e trimestre": "Examen 3e trimestre",
    // Anciens libelles universite LMD → appellations ESU actuelles
    "Évaluations (1er semestre)": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].evaluations,
    "Évaluations (2e semestre)": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].evaluations,
    "Examen (1re session — 1er semestre)": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].firstSession,
    "Examen (1re session — 2e semestre)": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].firstSession,
    "Délibérations (1er semestre)": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].deliberations,
    "Délibérations (2e semestre)": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].deliberations,
    "2e session (Rattrapage)": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].secondSession,
    "Défense TFC / Mémoire": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].defense,
    "1re session (examens ordinaires)": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].firstSession,
    "2e session (rattrapage)": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].secondSession,
    "Première session (examens ordinaires)": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].firstSession,
    "Deuxième session (rattrapage, si organisée)": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$university$2d$lmd$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UNIVERSITY_LMD_LABELS"].secondSession,
    "1ª Período": "1.ª Período",
    "1.a Período": "1.ª Período",
    "1º Período": "1.ª Período",
    "1.º Período": "1.ª Período",
    "1.ª Periodo": "1.ª Período",
    "2ª Período": "2.ª Período",
    "2.a Período": "2.ª Período",
    "2º Período": "2.ª Período",
    "2.º Período": "2.ª Período",
    "2.ª Periodo": "2.ª Período",
    "3ª Período": "3.ª Período",
    "3.a Período": "3.ª Período",
    "3º Período": "3.ª Período",
    "3.º Período": "3.ª Período",
    "3.ª Periodo": "3.ª Período"
};
function normalizeAcademicPeriodLabel(label) {
    var _ACADEMIC_PERIOD_ALIASES_label;
    return (_ACADEMIC_PERIOD_ALIASES_label = ACADEMIC_PERIOD_ALIASES[label]) !== null && _ACADEMIC_PERIOD_ALIASES_label !== void 0 ? _ACADEMIC_PERIOD_ALIASES_label : label;
}
function getAcademicPeriodAliases(label) {
    const normalized = normalizeAcademicPeriodLabel(label);
    return Object.entries(ACADEMIC_PERIOD_ALIASES).filter((param)=>{
        let [, target] = param;
        return target === normalized;
    }).map((param)=>{
        let [alias] = param;
        return alias;
    });
}
function getAcademicPeriodKey(label, typebranch, educationSystem) {
    const normalizedLabel = normalizeAcademicPeriodLabel(label);
    const structures = structuresForLookup(typebranch, educationSystem);
    for (const structure of structures){
        const match = structure.periods.find((period)=>period.label === normalizedLabel);
        if (match) return match.key;
    }
    return null;
}
function getAcademicPeriodOrder(label, typebranch, educationSystem) {
    const normalizedLabel = normalizeAcademicPeriodLabel(label);
    const structures = structuresForLookup(typebranch, educationSystem);
    for (const structure of structures){
        const match = structure.periods.find((period)=>period.label === normalizedLabel);
        if (match) return match.order;
    }
    return Number.MAX_SAFE_INTEGER;
}
function resolveAcademicPeriodConfig(label, typebranch, semesterLabel, educationSystem) {
    const normalizedLabel = normalizeAcademicPeriodLabel(label);
    const structure = getAcademicStructure(typebranch, educationSystem);
    if (semesterLabel) {
        const group = structure.groups.find((item)=>item.label === semesterLabel);
        const match = group === null || group === void 0 ? void 0 : group.periods.find((period)=>period.label === normalizedLabel);
        if (match) return match;
    }
    var _structure_periods_find;
    return (_structure_periods_find = structure.periods.find((period)=>period.label === normalizedLabel)) !== null && _structure_periods_find !== void 0 ? _structure_periods_find : null;
}
function getAcademicPeriodOrderForSemester(label, typebranch, semesterLabel, educationSystem) {
    var _resolveAcademicPeriodConfig;
    var _resolveAcademicPeriodConfig_order;
    return (_resolveAcademicPeriodConfig_order = (_resolveAcademicPeriodConfig = resolveAcademicPeriodConfig(label, typebranch, semesterLabel, educationSystem)) === null || _resolveAcademicPeriodConfig === void 0 ? void 0 : _resolveAcademicPeriodConfig.order) !== null && _resolveAcademicPeriodConfig_order !== void 0 ? _resolveAcademicPeriodConfig_order : Number.MAX_SAFE_INTEGER;
}
function getActivePeriodKeys(label, typebranch, educationSystem) {
    const structure = typebranch !== undefined && typebranch !== null && typebranch !== "" ? getAcademicStructure(typebranch, educationSystem) : undefined;
    const order = getAcademicPeriodOrder(label, typebranch, educationSystem);
    var _structure_periods;
    const periods = (_structure_periods = structure === null || structure === void 0 ? void 0 : structure.periods) !== null && _structure_periods !== void 0 ? _structure_periods : structuresForLookup(undefined, educationSystem).flatMap((item)=>item.periods);
    return periods.filter((period)=>period.order <= order).sort((a, b)=>a.order - b.order).map((period)=>period.key);
}
function getAcademicGroupLabels(label, typebranch, educationSystem) {
    const normalizedLabel = normalizeAcademicPeriodLabel(label);
    const structures = structuresForLookup(typebranch, educationSystem);
    for (const structure of structures){
        const group = structure.groups.find((item)=>item.periods.some((period)=>period.label === normalizedLabel));
        if (group) return group.periods.map((period)=>period.label);
    }
    return [
        label
    ];
}
function getStorageGroupKey(group) {
    return "sem".concat(group.order);
}
function getAcademicGroupTotalKey(groupOrder) {
    return "tt".concat(groupOrder);
}
function getAcademicGroupPeriodKeys(group) {
    return group.periods.map((period)=>period.key);
}
function getAcademicGroupByOrder(typebranch, groupOrder, educationSystem) {
    return getAcademicStructure(typebranch, educationSystem).groups.find((group)=>group.order === groupOrder);
}
function getAcademicGroupByPeriodKey(periodKey, typebranch, educationSystem) {
    const structures = structuresForLookup(typebranch, educationSystem);
    for (const structure of structures){
        const group = structure.groups.find((item)=>item.periods.some((period)=>period.key === periodKey));
        if (group) return group;
    }
    return undefined;
}
function getPeriodStorageGroupKey(periodKey, typebranch, educationSystem) {
    const group = getAcademicGroupByPeriodKey(periodKey, typebranch, educationSystem);
    return group ? getStorageGroupKey(group) : undefined;
}
function getGroupPeriodOrder(typebranch, groupOrder, educationSystem) {
    const group = getAcademicGroupByOrder(typebranch, groupOrder, educationSystem);
    if (!group) return [];
    return [
        ...group.periods.map((period)=>period.key),
        getAcademicGroupTotalKey(group.order)
    ];
}
function getGroupPeriodLabels(group) {
    return group.periods.map((period)=>period.label);
}
function getGroupPeriodLabelAliases(label) {
    const normalized = normalizeAcademicPeriodLabel(label);
    const aliases = getAcademicPeriodAliases(normalized);
    return [
        normalized,
        ...aliases
    ];
}
function buildPeriodFieldMap(typebranch, educationSystem) {
    const structure = getAcademicStructure(typebranch, educationSystem);
    const map = {};
    for (const group of structure.groups){
        const storageKey = getStorageGroupKey(group);
        for (const period of group.periods){
            const entry = {
                storageKey,
                field: period.key
            };
            map[period.label] = entry;
            for (const alias of getAcademicPeriodAliases(period.label)){
                map[alias] = entry;
            }
        }
    }
    return map;
}
function isAcademicGroupComplete(periods, group) {
    const periodNames = new Set(periods.map((period)=>period.periodName));
    return getGroupPeriodLabels(group).every((label)=>getGroupPeriodLabelAliases(label).some((alias)=>periodNames.has(alias)));
}
function areAllAcademicGroupsComplete(periods, typebranch, educationSystem) {
    return getAcademicStructure(typebranch, educationSystem).groups.every((group)=>isAcademicGroupComplete(periods, group));
}
function filterPeriodsForGroup(periods, group) {
    const aliases = new Set(getGroupPeriodLabels(group).flatMap((label)=>getGroupPeriodLabelAliases(label)));
    return periods.filter((period)=>aliases.has(period.periodName));
}
function getAcademicGroupExamLabel(group) {
    var _group_periods_find;
    var _group_periods_find_label;
    return (_group_periods_find_label = (_group_periods_find = group.periods.find((period)=>period.kind === "EXAM")) === null || _group_periods_find === void 0 ? void 0 : _group_periods_find.label) !== null && _group_periods_find_label !== void 0 ? _group_periods_find_label : "";
}
function isAcademicExamPeriodName(periodName, typebranch, educationSystem) {
    const periodKey = getAcademicPeriodKey(periodName, typebranch, educationSystem);
    if (!periodKey) return false;
    const group = getAcademicGroupByPeriodKey(periodKey, typebranch, educationSystem);
    if (!group) return false;
    return group.periods.some((period)=>period.key === periodKey && period.kind === "EXAM");
}
function buildEmptySubjectGroupScores(typebranch, educationSystem) {
    const structure = getAcademicStructure(typebranch, educationSystem);
    const groups = {};
    for (const group of structure.groups){
        const storageKey = getStorageGroupKey(group);
        groups[storageKey] = Object.fromEntries(group.periods.map((period)=>[
                period.key,
                0
            ]));
    }
    return groups;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/branch-capabilities.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EXTENDED_BRANCH_TYPES",
    ()=>EXTENDED_BRANCH_TYPES,
    "PUBLIC_REGISTRATION_BRANCH_TYPES",
    ()=>PUBLIC_REGISTRATION_BRANCH_TYPES,
    "SCHOOL_BRANCH_TYPES",
    ()=>SCHOOL_BRANCH_TYPES,
    "assertExtendedBranchFeatures",
    ()=>assertExtendedBranchFeatures,
    "assertSchoolBranchFeatures",
    ()=>assertSchoolBranchFeatures,
    "assertSectionOptionBranchFeatures",
    ()=>assertSectionOptionBranchFeatures,
    "canCreateStudentInBranch",
    ()=>canCreateStudentInBranch,
    "getBranchCapabilities",
    ()=>getBranchCapabilities,
    "getBranchTypeLabel",
    ()=>getBranchTypeLabel,
    "getBranchTypeShortLabel",
    ()=>getBranchTypeShortLabel,
    "getClassDisplayLabel",
    ()=>getClassDisplayLabel,
    "getClassDisplayLabelPlural",
    ()=>getClassDisplayLabelPlural,
    "hidesParentManagement",
    ()=>hidesParentManagement,
    "hidesProvenanceEcole",
    ()=>hidesProvenanceEcole,
    "isAtelierBranch",
    ()=>isAtelierBranch,
    "isBranchTypeCreatable",
    ()=>isBranchTypeCreatable,
    "isBranchTypePubliclyRegistrable",
    ()=>isBranchTypePubliclyRegistrable,
    "isCentreFormationBranch",
    ()=>isCentreFormationBranch,
    "isExtendedBranch",
    ()=>isExtendedBranch,
    "isPrimaryBranch",
    ()=>isPrimaryBranch,
    "isSchoolBranch",
    ()=>isSchoolBranch,
    "isSecondaryBranch",
    ()=>isSecondaryBranch,
    "isUniversiteBranch",
    ()=>isUniversiteBranch,
    "listBranchTypesForCreation",
    ()=>listBranchTypesForCreation,
    "listBranchTypesForPublicRegistration",
    ()=>listBranchTypesForPublicRegistration,
    "requiresStudentImport",
    ()=>requiresStudentImport,
    "usesAttestationForBranch",
    ()=>usesAttestationForBranch,
    "usesBrevetForBranch",
    ()=>usesBrevetForBranch,
    "usesBulletinForBranch",
    ()=>usesBulletinForBranch,
    "usesFinanceForBranch",
    ()=>usesFinanceForBranch,
    "usesPaymentDiscountsForBranch",
    ()=>usesPaymentDiscountsForBranch,
    "usesPonderationForBranch",
    ()=>usesPonderationForBranch,
    "usesReleveForBranch",
    ()=>usesReleveForBranch,
    "usesSectionOptionForBranch",
    ()=>usesSectionOptionForBranch,
    "usesUniversityLmdFeatures",
    ()=>usesUniversityLmdFeatures
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/academic-structure.ts [app-client] (ecmascript)");
;
const BRANCH_CAPABILITIES = {
    PRIMAIRE: {
        typebranch: "PRIMAIRE",
        label: "Primaire",
        shortLabel: "Primaire",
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
    },
    SECONDAIRE: {
        typebranch: "SECONDAIRE",
        label: "Secondaire",
        shortLabel: "Secondaire",
        studentPolicy: "CREATE_OR_LINK",
        usesSectionOption: true,
        classLabel: "Classe",
        classLabelPlural: "Classes",
        usesBulletin: true,
        usesReleve: false,
        usesBrevet: false,
        usesAttestation: false,
        usesPonderation: true,
        usesFinance: true,
        usesPaymentDiscounts: true,
        academicStructureKey: "secondary",
        isSchoolBranch: true
    },
    ATELIER: {
        typebranch: "ATELIER",
        label: "Atelier",
        shortLabel: "Atelier",
        studentPolicy: "LINK_ONLY",
        usesSectionOption: false,
        classLabel: "Groupe",
        classLabelPlural: "Groupes",
        usesBulletin: false,
        usesReleve: false,
        usesBrevet: false,
        usesAttestation: true,
        usesPonderation: false,
        usesFinance: true,
        usesPaymentDiscounts: false,
        academicStructureKey: "workshop",
        isSchoolBranch: false
    },
    CENTRE_FORMATION: {
        typebranch: "CENTRE_FORMATION",
        label: "Centre de formation",
        shortLabel: "Centre",
        studentPolicy: "CREATE_OR_LINK",
        usesSectionOption: true,
        classLabel: "Session",
        classLabelPlural: "Sessions",
        usesBulletin: false,
        usesReleve: false,
        usesBrevet: true,
        usesAttestation: false,
        usesPonderation: true,
        usesFinance: true,
        usesPaymentDiscounts: true,
        academicStructureKey: "training",
        isSchoolBranch: false
    },
    UNIVERSITE: {
        typebranch: "UNIVERSITE",
        label: "Université",
        shortLabel: "Université",
        studentPolicy: "CREATE_OR_LINK",
        usesSectionOption: true,
        classLabel: "Auditoire",
        classLabelPlural: "Auditoires",
        usesBulletin: false,
        usesReleve: true,
        usesBrevet: false,
        usesAttestation: true,
        usesPonderation: true,
        usesFinance: true,
        usesPaymentDiscounts: true,
        academicStructureKey: "university",
        isSchoolBranch: false
    }
};
const EXTENDED_BRANCH_TYPES = [
    "ATELIER",
    "CENTRE_FORMATION",
    "UNIVERSITE"
];
const SCHOOL_BRANCH_TYPES = [
    "PRIMAIRE",
    "SECONDAIRE"
];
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
function getBranchCapabilities(typebranch) {
    if (typebranch === "MATERNELLE") {
        return MATERNELLE_CAPABILITY;
    }
    const normalized = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch);
    return BRANCH_CAPABILITIES[normalized];
}
function getBranchTypeLabel(typebranch) {
    return getBranchCapabilities(typebranch).label;
}
function getBranchTypeShortLabel(typebranch) {
    return getBranchCapabilities(typebranch).shortLabel;
}
function canCreateStudentInBranch(typebranch) {
    return getBranchCapabilities(typebranch).studentPolicy === "CREATE_OR_LINK";
}
function requiresStudentImport(typebranch) {
    return getBranchCapabilities(typebranch).studentPolicy === "LINK_ONLY";
}
function getClassDisplayLabel(typebranch) {
    return getBranchCapabilities(typebranch).classLabel;
}
function getClassDisplayLabelPlural(typebranch) {
    return getBranchCapabilities(typebranch).classLabelPlural;
}
function usesSectionOptionForBranch(typebranch) {
    return getBranchCapabilities(typebranch).usesSectionOption;
}
function usesBulletinForBranch(typebranch) {
    return getBranchCapabilities(typebranch).usesBulletin;
}
function usesReleveForBranch(typebranch) {
    return getBranchCapabilities(typebranch).usesReleve;
}
function usesBrevetForBranch(typebranch) {
    return getBranchCapabilities(typebranch).usesBrevet;
}
function usesAttestationForBranch(typebranch) {
    return getBranchCapabilities(typebranch).usesAttestation;
}
function usesPonderationForBranch(typebranch) {
    return getBranchCapabilities(typebranch).usesPonderation;
}
function usesFinanceForBranch(typebranch) {
    return getBranchCapabilities(typebranch).usesFinance;
}
function usesPaymentDiscountsForBranch(typebranch) {
    return getBranchCapabilities(typebranch).usesPaymentDiscounts;
}
function isSchoolBranch(typebranch) {
    return getBranchCapabilities(typebranch).isSchoolBranch;
}
function isExtendedBranch(typebranch) {
    const normalized = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch);
    return EXTENDED_BRANCH_TYPES.includes(normalized);
}
function isAtelierBranch(typebranch) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch) === "ATELIER";
}
function isCentreFormationBranch(typebranch) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch) === "CENTRE_FORMATION";
}
function isUniversiteBranch(typebranch) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch) === "UNIVERSITE";
}
function usesUniversityLmdFeatures(typebranch) {
    return isUniversiteBranch(typebranch);
}
function hidesParentManagement(typebranch) {
    return isAtelierBranch(typebranch) || isUniversiteBranch(typebranch) || isCentreFormationBranch(typebranch);
}
function hidesProvenanceEcole(typebranch) {
    return isCentreFormationBranch(typebranch);
}
function isPrimaryBranch(typebranch) {
    return typebranch === "PRIMAIRE";
}
function isSecondaryBranch(typebranch) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch) === "SECONDAIRE";
}
function assertSchoolBranchFeatures(typebranch) {
    if (!isSchoolBranch(typebranch)) {
        throw new Error("Cette fonctionnalite n'est disponible que pour les branches scolaires (primaire/secondaire)");
    }
}
function assertSectionOptionBranchFeatures(typebranch) {
    if (!usesSectionOptionForBranch(typebranch)) {
        throw new Error("Cette fonctionnalite n'est pas disponible pour ce type de branche");
    }
}
function assertExtendedBranchFeatures(typebranch) {
    if (!isExtendedBranch(typebranch)) {
        throw new Error("Cette fonctionnalite n'est disponible que pour atelier, centre de formation ou universite");
    }
}
function listBranchTypesForCreation() {
    return Object.keys(BRANCH_CAPABILITIES);
}
const PUBLIC_REGISTRATION_BRANCH_TYPES = listBranchTypesForCreation().filter(_c = (type)=>type !== "ATELIER");
_c1 = PUBLIC_REGISTRATION_BRANCH_TYPES;
function listBranchTypesForPublicRegistration() {
    return PUBLIC_REGISTRATION_BRANCH_TYPES;
}
function isBranchTypePubliclyRegistrable(value) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isManagedBranchType"])(value) && value !== "ATELIER";
}
function isBranchTypeCreatable(value) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isManagedBranchType"])(value);
}
var _c, _c1;
__turbopack_context__.k.register(_c, "PUBLIC_REGISTRATION_BRANCH_TYPES$listBranchTypesForCreation().filter");
__turbopack_context__.k.register(_c1, "PUBLIC_REGISTRATION_BRANCH_TYPES");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/people-labels.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEFAULT_PEOPLE_LABELS",
    ()=>DEFAULT_PEOPLE_LABELS,
    "getPeopleLabels",
    ()=>getPeopleLabels,
    "getUniversityPeopleLabels",
    ()=>getUniversityPeopleLabels,
    "pluralizeLabel",
    ()=>pluralizeLabel,
    "pluralizeStudentLabel",
    ()=>pluralizeStudentLabel,
    "pluralizeStudentLabelLower",
    ()=>pluralizeStudentLabelLower
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-capabilities.ts [app-client] (ecmascript)");
;
function buildPeopleLabels(base) {
    const studentLower = base.student.toLowerCase();
    const studentPluralLower = base.studentPlural.toLowerCase();
    const teacherLower = base.teacher.toLowerCase();
    const teacherPluralLower = base.teacherPlural.toLowerCase();
    const studentDefinite = "l'".concat(studentLower);
    return {
        student: base.student,
        studentPlural: base.studentPlural,
        studentLower,
        studentPluralLower,
        teacher: base.teacher,
        teacherPlural: base.teacherPlural,
        teacherLower,
        teacherPluralLower,
        studentDefinite,
        studentIndefinite: "un ".concat(studentLower),
        studentNew: "Nouvel ".concat(studentLower),
        studentExisting: "Ancien ".concat(studentLower),
        matriculeLabel: "Matricule ".concat(studentLower),
        matriculeAutoLabel: "Matricule ".concat(studentLower, " (automatique)"),
        emailAutoLabel: "Email ".concat(studentLower, " (automatique)"),
        photoOptionalLabel: "Photo ".concat(studentLower, " (facultatif)"),
        photoPreviewAlt: "Aperçu photo ".concat(studentLower),
        editTitle: "Modifier ".concat(studentDefinite),
        editDescription: "Ajustez les informations de ".concat(studentDefinite, ", puis enregistrez."),
        saveLabel: "Enregistrer ".concat(studentDefinite),
        updateLabel: "Mettre à jour ".concat(studentDefinite),
        namePlaceholder: "Le nom de ".concat(studentDefinite),
        postnomPlaceholder: "Le postnom de ".concat(studentDefinite),
        prenomPlaceholder: "Le prénom de ".concat(studentDefinite),
        addressPlaceholder: "Adresse de ".concat(studentDefinite),
        searchPlaceholder: "chercher un ".concat(studentLower, "..."),
        searchLabel: "Rechercher un ".concat(studentLower),
        noneLabel: "Aucun ".concat(studentLower),
        noneEnrolledTitle: "Aucun ".concat(studentLower, " inscrit"),
        noneEnrolledDescription: "Aucun ".concat(studentLower, " n'est actuellement inscrit dans cette classe."),
        enrollmentsPageTitle: "Gérer les inscriptions des ".concat(studentPluralLower),
        detailsTitle: "Details de ".concat(studentDefinite),
        archiveTitle: "Archiver ".concat(studentDefinite, " ?"),
        archiveDescriptionSingular: "L'".concat(studentLower, " sera masqué des listes actives mais l'historique sera conservé."),
        archiveDescriptionPlural: "Ces ".concat(studentPluralLower, " seront masqués des listes actives mais l'historique sera conservé.")
    };
}
const SCHOOL_LABELS = buildPeopleLabels({
    student: "Élève",
    studentPlural: "Élèves",
    teacher: "Enseignant",
    teacherPlural: "Enseignants"
});
const DEFAULT_PEOPLE_LABELS = SCHOOL_LABELS;
const TRAINING_LABELS = buildPeopleLabels({
    student: "Apprenant",
    studentPlural: "Apprenants",
    teacher: "Enseignant",
    teacherPlural: "Enseignants"
});
const UNIVERSITY_LABELS = buildPeopleLabels({
    student: "Étudiant",
    studentPlural: "Étudiants",
    teacher: "Professeur",
    teacherPlural: "Professeurs"
});
function getPeopleLabels(typebranch) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isUniversiteBranch"])(typebranch)) {
        return UNIVERSITY_LABELS;
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isCentreFormationBranch"])(typebranch)) {
        return TRAINING_LABELS;
    }
    return SCHOOL_LABELS;
}
function getUniversityPeopleLabels() {
    return UNIVERSITY_LABELS;
}
function pluralizeLabel(singular, plural, count) {
    return count === 1 ? singular : plural;
}
function pluralizeStudentLabel(labels, count) {
    return pluralizeLabel(labels.student, labels.studentPlural, count);
}
function pluralizeStudentLabelLower(labels, count) {
    return pluralizeLabel(labels.studentLower, labels.studentPluralLower, count);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/org-role-labels.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ORG_ROLE_LABEL",
    ()=>ORG_ROLE_LABEL,
    "isSchoolHeadOrgRole",
    ()=>isSchoolHeadOrgRole,
    "orgRoleLabel",
    ()=>orgRoleLabel,
    "schoolHeadRoleLabel",
    ()=>schoolHeadRoleLabel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/academic-structure.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$people$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/people-labels.ts [app-client] (ecmascript)");
;
;
;
const ORG_ROLE_LABEL = {
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER]: "Propriétaire",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE]: "Gestionnaire",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU]: "Agent de bureau",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET]: "Préfet",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR]: "Directeur",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES]: "Directeur des études",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER]: "Enseignant",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR]: "Superviseur",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER]: "Caissier",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT]: "Élève",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].PARENT]: "Parent",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPPORT]: "Support établissement"
};
function schoolHeadRoleLabel(typebranch) {
    const type = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch);
    if (type === "SECONDAIRE") return "Préfet";
    return "Directeur";
}
function isSchoolHeadOrgRole(slug) {
    const normalized = (slug !== null && slug !== void 0 ? slug : "").trim().toLowerCase();
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SCHOOL_HEAD_ORG_ROLES"].includes(normalized);
}
function orgRoleLabel(slug, options) {
    const normalized = slug.trim().toLowerCase();
    if ((options === null || options === void 0 ? void 0 : options.typebranch) != null && isSchoolHeadOrgRole(normalized)) {
        return schoolHeadRoleLabel(options.typebranch);
    }
    if ((options === null || options === void 0 ? void 0 : options.typebranch) != null && normalized === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$people$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPeopleLabels"])(options.typebranch).student;
    }
    if ((options === null || options === void 0 ? void 0 : options.typebranch) != null && normalized === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$people$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPeopleLabels"])(options.typebranch).teacher;
    }
    var _ORG_ROLE_LABEL_normalized;
    return (_ORG_ROLE_LABEL_normalized = ORG_ROLE_LABEL[normalized]) !== null && _ORG_ROLE_LABEL_normalized !== void 0 ? _ORG_ROLE_LABEL_normalized : slug;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/auth/role-labels.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "canArchiveOrganizationAsMember",
    ()=>canArchiveOrganizationAsMember,
    "getApplicationRoleLabel",
    ()=>getApplicationRoleLabel,
    "getOrganizationAccessRoleLabel",
    ()=>getOrganizationAccessRoleLabel,
    "isOrganizationGestionnaireMember",
    ()=>isOrganizationGestionnaireMember,
    "isOrganizationManagerMember",
    ()=>isOrganizationManagerMember,
    "isOrganizationOwnerMember",
    ()=>isOrganizationOwnerMember,
    "isRestrictedGestionnaire",
    ()=>isRestrictedGestionnaire,
    "memberHasImplicitAllBranchAccess",
    ()=>memberHasImplicitAllBranchAccess,
    "memberShouldAppearAsPersonnelInAllBranches",
    ()=>memberShouldAppearAsPersonnelInAllBranches,
    "normalizeMemberRole",
    ()=>normalizeMemberRole,
    "preserveOrganizationOwnerRole",
    ()=>preserveOrganizationOwnerRole
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/org-role-labels.ts [app-client] (ecmascript)");
;
;
const APP_ROLE_LABEL = {
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER]: "Propriétaire",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN]: "Gestionnaire",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].USER]: "Utilisateur",
    [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].PLATFORM_SUPPORT]: "Support"
};
function getApplicationRoleLabel(appRole) {
    const normalized = (appRole !== null && appRole !== void 0 ? appRole : "").trim().toLowerCase();
    var _APP_ROLE_LABEL_normalized;
    return (_APP_ROLE_LABEL_normalized = APP_ROLE_LABEL[normalized]) !== null && _APP_ROLE_LABEL_normalized !== void 0 ? _APP_ROLE_LABEL_normalized : normalized || "Utilisateur";
}
function getOrganizationAccessRoleLabel(appRole, memberRole, typebranch) {
    const normalizedAppRole = (appRole !== null && appRole !== void 0 ? appRole : "").trim().toLowerCase();
    if (normalizedAppRole === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER) {
        return APP_ROLE_LABEL[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER];
    }
    if (isOrganizationOwnerMember(memberRole)) {
        return APP_ROLE_LABEL[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER];
    }
    if (normalizedAppRole === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN) {
        return APP_ROLE_LABEL[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN];
    }
    const primaryMemberRole = (memberRole !== null && memberRole !== void 0 ? memberRole : "").split(",").map((role)=>role.trim()).filter(Boolean)[0];
    if (primaryMemberRole) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["orgRoleLabel"])(primaryMemberRole, {
            typebranch
        });
    }
    return getApplicationRoleLabel(appRole);
}
function normalizeMemberRole(memberRole) {
    const role = (memberRole !== null && memberRole !== void 0 ? memberRole : "").split(",").map((value)=>value.trim().toLowerCase()).filter(Boolean)[0];
    return role !== null && role !== void 0 ? role : null;
}
function isOrganizationOwnerMember(memberRole) {
    return memberRolesInclude(memberRole, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER);
}
function preserveOrganizationOwnerRole(currentRole, nextRole) {
    const next = (nextRole !== null && nextRole !== void 0 ? nextRole : "").split(",").map((value)=>value.trim().toLowerCase()).filter(Boolean);
    const extras = next.filter((role)=>role !== __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER);
    if (isOrganizationOwnerMember(currentRole) || next.includes(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER)) {
        return [
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
            ...extras
        ].join(",");
    }
    return extras.join(",") || nextRole.trim();
}
function memberHasImplicitAllBranchAccess(memberRole) {
    return isOrganizationOwnerMember(memberRole);
}
function memberShouldAppearAsPersonnelInAllBranches(memberRole, appRole) {
    return isOrganizationOwnerMember(memberRole) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isAppAdminRole"])(appRole);
}
const ORG_MANAGER_MEMBER_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR
]);
function isOrganizationManagerMember(role) {
    return (role !== null && role !== void 0 ? role : "").split(",").map((memberRole)=>memberRole.trim().toLowerCase()).filter(Boolean).some((memberRole)=>ORG_MANAGER_MEMBER_ROLES.has(memberRole));
}
function memberRolesInclude(memberRole, expected) {
    return (memberRole !== null && memberRole !== void 0 ? memberRole : "").split(",").map((role)=>role.trim().toLowerCase()).includes(expected);
}
function isOrganizationGestionnaireMember(memberRole) {
    return memberRolesInclude(memberRole, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE);
}
function isRestrictedGestionnaire(appRole, memberRole) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isPlatformOwnerRole"])(appRole)) return false;
    if (isOrganizationOwnerMember(memberRole)) return false;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isAppAdminRole"])(appRole)) return true;
    return isOrganizationGestionnaireMember(memberRole) || memberRolesInclude(memberRole, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU);
}
function canArchiveOrganizationAsMember(memberRole) {
    return memberRolesInclude(memberRole, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER) || memberRolesInclude(memberRole, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/cycle.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-capabilities.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/academic-structure.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/education-system.ts [app-client] (ecmascript)");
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
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeBranchType"])(value);
}
function cycleToManagedType(cycle) {
    const normalized = normalizeCycle(cycle);
    if (normalized === "MATERNELLE") return "PRIMAIRE";
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeBranchType"])(normalized);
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
        var _classCounts_get;
        classCounts.set(cycle, ((_classCounts_get = classCounts.get(cycle)) !== null && _classCounts_get !== void 0 ? _classCounts_get : 0) + 1);
    }
    for (const row of input.enrollments){
        var _row_classe, _students_get;
        const cycle = bucket((_row_classe = row.classe) === null || _row_classe === void 0 ? void 0 : _row_classe.cycle);
        if (!cycle) continue;
        (_students_get = students.get(cycle)) === null || _students_get === void 0 ? void 0 : _students_get.add(row.studentId);
    }
    for (const row of input.teachings){
        var _row_classe1, _teachers_get;
        const cycle = bucket((_row_classe1 = row.classe) === null || _row_classe1 === void 0 ? void 0 : _row_classe1.cycle);
        if (!cycle) continue;
        (_teachers_get = teachers.get(cycle)) === null || _teachers_get === void 0 ? void 0 : _teachers_get.add(row.teacherId);
    }
    var _input_payments;
    for (const row of (_input_payments = input.payments) !== null && _input_payments !== void 0 ? _input_payments : []){
        const cycle = bucket(row.cycle);
        if (!cycle) continue;
        const amount = Number(row.amount);
        if (!Number.isFinite(amount)) continue;
        var _revenue_get;
        revenue.set(cycle, ((_revenue_get = revenue.get(cycle)) !== null && _revenue_get !== void 0 ? _revenue_get : 0) + amount);
    }
    return cycles.map((cycle)=>{
        var _students_get, _teachers_get;
        var _students_get_size, _teachers_get_size, _classCounts_get, _revenue_get;
        return {
            cycle,
            students: (_students_get_size = (_students_get = students.get(cycle)) === null || _students_get === void 0 ? void 0 : _students_get.size) !== null && _students_get_size !== void 0 ? _students_get_size : 0,
            teachers: (_teachers_get_size = (_teachers_get = teachers.get(cycle)) === null || _teachers_get === void 0 ? void 0 : _teachers_get.size) !== null && _teachers_get_size !== void 0 ? _teachers_get_size : 0,
            classes: (_classCounts_get = classCounts.get(cycle)) !== null && _classCounts_get !== void 0 ? _classCounts_get : 0,
            revenue: (_revenue_get = revenue.get(cycle)) !== null && _revenue_get !== void 0 ? _revenue_get : 0
        };
    });
}
function resolveCycle(classe, branch) {
    if ((classe === null || classe === void 0 ? void 0 : classe.cycle) != null && classe.cycle !== "") {
        return normalizeCycle(classe.cycle);
    }
    return normalizeCycle(branch === null || branch === void 0 ? void 0 : branch.typebranch);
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
    var _branch_cycles;
    const rows = ((_branch_cycles = branch.cycles) !== null && _branch_cycles !== void 0 ? _branch_cycles : []).map(coerceBranchCycleRecord).filter((row)=>branch.includeInactive || row.isActive !== false);
    if (rows.length > 0) {
        return [
            ...rows
        ].sort((a, b)=>{
            var _a_sortOrder, _b_sortOrder;
            return ((_a_sortOrder = a.sortOrder) !== null && _a_sortOrder !== void 0 ? _a_sortOrder : CYCLE_SORT_ORDER[normalizeCycle(a.cycle)]) - ((_b_sortOrder = b.sortOrder) !== null && _b_sortOrder !== void 0 ? _b_sortOrder : CYCLE_SORT_ORDER[normalizeCycle(b.cycle)]);
        }).map((row)=>normalizeCycle(row.cycle));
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
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isExtendedBranch"])(input.typebranch)) return [];
    const fromBranch = getBranchCycles({
        typebranch: input.typebranch,
        cycles: input.branchCycles,
        includeInactive: true
    }).filter(isSchoolCycle);
    var _input_classCycles;
    const fromClasses = [
        ...(_input_classCycles = input.classCycles) !== null && _input_classCycles !== void 0 ? _input_classCycles : []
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
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getBranchCapabilities"])(cycle);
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
        typebranch: options === null || options === void 0 ? void 0 : options.typebranch,
        cycles: (cycles !== null && cycles !== void 0 ? cycles : []).map((item)=>typeof item === "string" || typeof item === "number" ? {
                cycle: item,
                isActive: true
            } : item)
    });
    const labels = resolved.map((cycle)=>cycleCompactLabel(cycle));
    if (labels.length === 0) return "";
    var _options_locale;
    const joined = new Intl.ListFormat((_options_locale = options === null || options === void 0 ? void 0 : options.locale) !== null && _options_locale !== void 0 ? _options_locale : "fr", {
        style: "short",
        type: "conjunction"
    }).format(labels);
    return (options === null || options === void 0 ? void 0 : options.prefix) === false ? joined : "Cycle ".concat(joined);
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
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isExtendedBranch"])(input.typebranch)) {
        return [
            normalizeCycle(input.typebranch)
        ];
    }
    var _input_schoolCycles, _input_extraCycles;
    const school = sortSchoolCycles([
        ...(_input_schoolCycles = input.schoolCycles) !== null && _input_schoolCycles !== void 0 ? _input_schoolCycles : [],
        ...(_input_extraCycles = input.extraCycles) !== null && _input_extraCycles !== void 0 ? _input_extraCycles : []
    ].filter(isSchoolCycle));
    var _input_extraCycles1;
    const extra = [
        ...new Set([
            ...(_input_extraCycles1 = input.extraCycles) !== null && _input_extraCycles1 !== void 0 ? _input_extraCycles1 : []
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
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isSchoolBranchType"])(input.typebranch)) {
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/training-labels.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getTrainingLabelKey",
    ()=>getTrainingLabelKey,
    "getTrainingLabels",
    ()=>getTrainingLabels,
    "usesTrainingLabels",
    ()=>usesTrainingLabels
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/academic-structure.ts [app-client] (ecmascript)");
;
const DEFAULT_LABELS = {
    sectionTitle: "Liste des sections",
    sectionDescription: "Organisez les sections disponibles pour les classes secondaires.",
    sectionBadge: "Sections",
    sectionCreate: "Creer une section",
    optionTitle: "Liste des options",
    optionDescription: "Definissez les options rattachees aux sections.",
    optionBadge: "Options",
    optionCreate: "Creer une option",
    programmesMenu: "Sections",
    modulesMenu: "Options"
};
const CENTRE_LABELS = {
    sectionTitle: "Programmes de formation",
    sectionDescription: "Organisez les familles de programmes proposés par le centre.",
    sectionBadge: "Programmes",
    sectionCreate: "Creer un programme",
    optionTitle: "Modules de formation",
    optionDescription: "Definissez les modules rattaches a chaque programme.",
    optionBadge: "Modules",
    optionCreate: "Creer un module",
    programmesMenu: "Programmes",
    modulesMenu: "Modules"
};
const UNIVERSITY_LABELS = {
    sectionTitle: "Facultes",
    sectionDescription: "Organisez les facultes de l'etablissement.",
    sectionBadge: "Facultes",
    sectionCreate: "Creer une faculte",
    optionTitle: "Filieres",
    optionDescription: "Definissez les filieres rattachees aux facultes.",
    optionBadge: "Filieres",
    optionCreate: "Creer une filiere",
    programmesMenu: "Facultes",
    modulesMenu: "Filieres"
};
function getTrainingLabelKey(typebranch) {
    const normalized = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch);
    switch(normalized){
        case "CENTRE_FORMATION":
            return "centre";
        case "UNIVERSITE":
            return "university";
        default:
            return "school";
    }
}
function getTrainingLabels(typebranch) {
    switch(getTrainingLabelKey(typebranch)){
        case "centre":
            return CENTRE_LABELS;
        case "university":
            return UNIVERSITY_LABELS;
        default:
            return DEFAULT_LABELS;
    }
}
function usesTrainingLabels(typebranch) {
    const normalized = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch);
    return normalized === "CENTRE_FORMATION" || normalized === "UNIVERSITE";
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/branch-route-guard.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BRANCH_ROUTE_RULES",
    ()=>BRANCH_ROUTE_RULES,
    "findBranchRouteRule",
    ()=>findBranchRouteRule,
    "getBranchRouteRedirect",
    ()=>getBranchRouteRedirect,
    "getBranchTypeDescription",
    ()=>getBranchTypeDescription,
    "isBranchRouteAllowed",
    ()=>isBranchRouteAllowed,
    "isFinanceRouteAllowed",
    ()=>isFinanceRouteAllowed,
    "normalizeBranchRouteSuffix",
    ()=>normalizeBranchRouteSuffix,
    "shouldHideSidebarHref",
    ()=>shouldHideSidebarHref
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-capabilities.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cycle.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$training$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/training-labels.ts [app-client] (ecmascript)");
;
;
;
function usesFinalistesForBranch(typebranch) {
    return typebranch === "PRIMAIRE" || typebranch === "SECONDAIRE";
}
const BRANCH_ROUTE_RULES = [
    {
        suffix: "/paie-enseignants",
        isAllowed: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isSchoolBranch"],
        redirectTo: "/attendance"
    },
    {
        suffix: "/section",
        isAllowed: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usesSectionOptionForBranch"],
        redirectTo: "/classe"
    },
    {
        suffix: "/option",
        isAllowed: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usesSectionOptionForBranch"],
        redirectTo: "/classe"
    },
    {
        suffix: "/fiches",
        isAllowed: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usesBulletinForBranch"],
        redirectTo: "/results"
    },
    {
        suffix: "/coursPonderationOption",
        isAllowed: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usesPonderationForBranch"],
        redirectTo: "/cours"
    },
    {
        suffix: "/registration",
        isAllowed: (typebranch)=>!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["requiresStudentImport"])(typebranch),
        redirectTo: "/student"
    },
    {
        suffix: "/parent",
        isAllowed: (typebranch)=>!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hidesParentManagement"])(typebranch),
        redirectTo: "/student"
    },
    {
        suffix: "/attestations",
        isAllowed: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usesAttestationForBranch"],
        redirectTo: "/results"
    },
    {
        suffix: "/brevets",
        isAllowed: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usesBrevetForBranch"],
        redirectTo: "/results"
    },
    {
        suffix: "/programmes",
        isAllowed: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usesSectionOptionForBranch"],
        redirectTo: "/classe"
    },
    {
        suffix: "/modules",
        isAllowed: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usesSectionOptionForBranch"],
        redirectTo: "/classe"
    },
    {
        suffix: "/releves",
        isAllowed: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usesReleveForBranch"],
        redirectTo: "/results"
    },
    {
        suffix: "/finalistes",
        isAllowed: usesFinalistesForBranch,
        redirectTo: "/results"
    },
    {
        suffix: "/devoirs",
        isAllowed: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isSchoolBranch"],
        redirectTo: "/results"
    },
    {
        suffix: "/cours-en-ligne",
        isAllowed: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isSchoolBranch"],
        redirectTo: "/results"
    }
];
const FINANCE_ROUTE_SUFFIXES = [
    "/frais",
    "/paiement",
    "/transactions"
];
function normalizeBranchRouteSuffix(pathname) {
    const match = pathname.match(/\/admin\/organizations\/[^/]+\/branches\/[^/]+(\/[^?#]*)/);
    var _match_;
    return (_match_ = match === null || match === void 0 ? void 0 : match[1]) !== null && _match_ !== void 0 ? _match_ : null;
}
function findBranchRouteRule(pathnameOrSuffix) {
    var _normalizeBranchRouteSuffix;
    const suffix = pathnameOrSuffix.startsWith("/") ? (_normalizeBranchRouteSuffix = normalizeBranchRouteSuffix(pathnameOrSuffix)) !== null && _normalizeBranchRouteSuffix !== void 0 ? _normalizeBranchRouteSuffix : pathnameOrSuffix : pathnameOrSuffix;
    if (!suffix) return null;
    var _BRANCH_ROUTE_RULES_find;
    return (_BRANCH_ROUTE_RULES_find = BRANCH_ROUTE_RULES.find((rule)=>suffix === rule.suffix || suffix.startsWith("".concat(rule.suffix, "/")))) !== null && _BRANCH_ROUTE_RULES_find !== void 0 ? _BRANCH_ROUTE_RULES_find : null;
}
function isBranchRouteAllowed(pathnameOrSuffix, typebranchOrCycles) {
    const rule = findBranchRouteRule(pathnameOrSuffix);
    if (!rule) return true;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["anyCycle"])(typebranchOrCycles, (cycle)=>rule.isAllowed(cycle));
}
function getBranchRouteRedirect(pathnameOrSuffix, typebranchOrCycles, organizationId, branchId) {
    const rule = findBranchRouteRule(pathnameOrSuffix);
    if (!rule || isBranchRouteAllowed(pathnameOrSuffix, typebranchOrCycles)) {
        return null;
    }
    return "/admin/organizations/".concat(organizationId, "/branches/").concat(branchId).concat(rule.redirectTo);
}
function isFinanceRouteAllowed(typebranchOrCycles) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["anyCycle"])(typebranchOrCycles, (cycle)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usesFinanceForBranch"])(cycle));
}
function shouldHideSidebarHrefForCycle(href, typebranch) {
    const normalizedHref = href.replace(/^\/admin/, "");
    if ((normalizedHref === "/section" || normalizedHref === "/option") && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usesSectionOptionForBranch"])(typebranch)) {
        return true;
    }
    if (normalizedHref === "/fiches" && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usesBulletinForBranch"])(typebranch)) {
        return true;
    }
    if (normalizedHref === "/coursPonderationOption" && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usesPonderationForBranch"])(typebranch)) {
        return true;
    }
    if (FINANCE_ROUTE_SUFFIXES.includes(normalizedHref) && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usesFinanceForBranch"])(typebranch)) {
        return true;
    }
    if (normalizedHref === "/settings/primary-domains" && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isPrimaryBranch"])(typebranch)) {
        return true;
    }
    if (normalizedHref === "/registration" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["requiresStudentImport"])(typebranch)) {
        return true;
    }
    if (normalizedHref === "/parent" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hidesParentManagement"])(typebranch)) {
        return true;
    }
    if (normalizedHref === "/attestations" && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usesAttestationForBranch"])(typebranch)) {
        return true;
    }
    if (normalizedHref === "/brevets" && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usesBrevetForBranch"])(typebranch)) {
        return true;
    }
    if (normalizedHref === "/releves" && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usesReleveForBranch"])(typebranch)) {
        return true;
    }
    if (normalizedHref === "/finalistes" && !usesFinalistesForBranch(typebranch)) {
        return true;
    }
    if ((normalizedHref === "/devoirs" || normalizedHref === "/cours-en-ligne") && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isSchoolBranch"])(typebranch)) {
        return true;
    }
    if ((normalizedHref === "/programmes" || normalizedHref === "/modules") && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$training$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usesTrainingLabels"])(typebranch)) {
        return true;
    }
    if ((normalizedHref === "/section" || normalizedHref === "/option") && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$training$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usesTrainingLabels"])(typebranch)) {
        return true;
    }
    return false;
}
function shouldHideSidebarHref(href, typebranchOrCycles) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["everyCycle"])(typebranchOrCycles, (cycle)=>shouldHideSidebarHrefForCycle(href, cycle));
}
function getBranchTypeDescription(typebranch) {
    const caps = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getBranchCapabilities"])(typebranch);
    switch(caps.typebranch){
        case "PRIMAIRE":
            return "Ecole primaire avec bulletins trimestriels, domaines RDC et ponderations des cours.";
        case "SECONDAIRE":
            return "Ecole secondaire avec sections, options, classes et bulletins semestriels.";
        case "ATELIER":
            return "Formation pratique : importez eleves, enseignants et personnels depuis les autres branches. Les eleves paient les frais d'atelier. Affectez les enseignants aux groupes via les ponderations.";
        case "CENTRE_FORMATION":
            return "Formation certifiante avec programmes, sessions et emission de brevet. Les apprenants sont rattaches automatiquement a un parent systeme.";
        case "UNIVERSITE":
            return "Enseignement superieur : importez apprenants, cours, enseignants et personnels. Les parents sont renseignes uniquement a l'inscription.";
        default:
            return caps.label;
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/auth/branch-area-permissions.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Correspondance BranchArea → permission DAC (P6).
 * Enforcement progressif : `canAccessBranchArea` peut consulter ce map
 * quand `PERMISSIONS_FROM_DAC=true` (sinon helpers session-roles).
 */ __turbopack_context__.s([
    "BRANCH_AREA_PERMISSION",
    ()=>BRANCH_AREA_PERMISSION,
    "GRANT_BRANCH_AREA_PERMISSION",
    ()=>GRANT_BRANCH_AREA_PERMISSION,
    "OWNER_GATED_BRANCH_AREAS",
    ()=>OWNER_GATED_BRANCH_AREAS,
    "OWNER_GATED_SIDEBAR_HREFS",
    ()=>OWNER_GATED_SIDEBAR_HREFS,
    "SETTINGS_HREF_BRANCH_AREA",
    ()=>SETTINGS_HREF_BRANCH_AREA,
    "SIDEBAR_HREF_BRANCH_AREA",
    ()=>SIDEBAR_HREF_BRANCH_AREA,
    "grantResourceForArea",
    ()=>grantResourceForArea,
    "isOwnerGatedBranchArea",
    ()=>isOwnerGatedBranchArea,
    "isOwnerGatedSidebarHref",
    ()=>isOwnerGatedSidebarHref,
    "isPermissionsFromDacEnabled",
    ()=>isPermissionsFromDacEnabled
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const BRANCH_AREA_PERMISSION = {
    finance: {
        finance: [
            "read",
            "encaisser"
        ]
    },
    payroll: {
        payroll: [
            "read"
        ]
    },
    /** Catalogue frais (ex-oversight) : `fees:read`. */ fee_catalog: {
        fees: [
            "read"
        ]
    },
    notes: {
        notes: [
            "read"
        ]
    },
    schedule: {
        schedule: [
            "read"
        ]
    },
    teaching: {
        teaching: [
            "read"
        ]
    },
    pedagogy: {
        student: [
            "read"
        ]
    },
    results: {
        results: [
            "read"
        ]
    },
    devoirs: {
        devoirs: [
            "read"
        ]
    },
    library: {
        library: [
            "read"
        ]
    },
    school_admin: {
        student: [
            "read"
        ]
    },
    registration: {
        inscription: [
            "read"
        ]
    },
    students: {
        student: [
            "read"
        ]
    },
    hr_directory: {
        personnel: [
            "read"
        ]
    },
    hr_write: {
        personnel: [
            "update"
        ]
    },
    branch_org_settings: {
        settings: [
            "read"
        ]
    },
    school_ops_settings: {
        settings: [
            "read"
        ]
    },
    support_settings: {
        organizationSupport: [
            "read"
        ]
    },
    fiches: {
        fiches: [
            "read"
        ]
    },
    fiche_centrale: {
        ficheCentrale: [
            "read"
        ]
    },
    /** Type de fiche « Fiche » (cotation) dans Notes. */ fiche_cote: {
        ficheCote: [
            "read"
        ]
    },
    finalistes: {
        finalistes: [
            "read"
        ]
    },
    courses: {
        courses: [
            "read"
        ]
    },
    ponderations: {
        ponderations: [
            "read"
        ]
    },
    vacation: {
        vacation: [
            "read"
        ]
    },
    sections: {
        sections: [
            "read"
        ]
    },
    options: {
        options: [
            "read"
        ]
    },
    classe: {
        classe: [
            "read"
        ]
    },
    attendance: {
        attendance: [
            "read"
        ]
    },
    fee_types: {
        feeTypes: [
            "read"
        ]
    },
    exchange_rates: {
        exchangeRates: [
            "read"
        ]
    },
    public_communication: {
        publicCommunication: [
            "read"
        ]
    },
    school_calendar: {
        schoolCalendar: [
            "read"
        ]
    },
    school_year: {
        schoolYear: [
            "read"
        ]
    },
    periods: {
        periods: [
            "read"
        ]
    },
    structure_copy: {
        structureCopy: [
            "read"
        ]
    },
    roles_privileges: {
        ac: [
            "read"
        ]
    },
    candidatures: {
        candidatures: [
            "read"
        ]
    },
    /** Paie et transactions sont indépendants (matrice + octrois). */ transactions: {
        transactions: [
            "read"
        ]
    },
    /** DAC : même privilège RH. Octroi temporaire : ressource `parent`. */ parents: {
        personnel: [
            "read"
        ]
    },
    documents: {
        documents: [
            "read"
        ]
    }
};
const GRANT_BRANCH_AREA_PERMISSION = {
    ...BRANCH_AREA_PERMISSION,
    pedagogy: {
        teacher: [
            "read"
        ]
    },
    students: {
        student: [
            "read"
        ]
    },
    hr_directory: {
        personnel: [
            "read"
        ]
    },
    parents: {
        parent: [
            "read"
        ]
    },
    payroll: {
        payroll: [
            "read"
        ]
    },
    transactions: {
        transactions: [
            "read"
        ]
    },
    documents: {
        documents: [
            "read"
        ]
    }
};
function grantResourceForArea(area) {
    const required = GRANT_BRANCH_AREA_PERMISSION[area];
    var _Object_keys_;
    return (_Object_keys_ = Object.keys(required)[0]) !== null && _Object_keys_ !== void 0 ? _Object_keys_ : area;
}
const OWNER_GATED_BRANCH_AREAS = [
    "payroll",
    "transactions"
];
function isOwnerGatedBranchArea(area) {
    return OWNER_GATED_BRANCH_AREAS.includes(area);
}
const OWNER_GATED_SIDEBAR_HREFS = [
    "/admin/paie-enseignants",
    "/admin/paie-enseignants/credits",
    "/admin/transactions"
];
function isOwnerGatedSidebarHref(href) {
    return OWNER_GATED_SIDEBAR_HREFS.includes(href);
}
const SIDEBAR_HREF_BRANCH_AREA = {
    "/admin/registration": "registration",
    "/admin/candidatures": "candidatures",
    "/admin/attendance": "attendance",
    "/admin/cours": "courses",
    "/admin/coursPonderationOption": "ponderations",
    "/admin/teaching": "teaching",
    "/admin/creneau": "vacation",
    "/admin/schedule": "schedule",
    "/admin/section": "sections",
    "/admin/option": "options",
    "/admin/classe": "classe",
    "/admin/frais": "fee_catalog",
    "/admin/paiement": "finance",
    "/admin/paie-enseignants": "payroll",
    "/admin/paie-enseignants/credits": "payroll",
    "/admin/transactions": "transactions",
    "/admin/results": "results",
    "/admin/devoirs": "devoirs",
    "/admin/cours-en-ligne": "devoirs",
    "/admin/bibliotheque": "library",
    "/admin/notes": "notes",
    "/admin/ficheCentrales": "fiche_centrale",
    "/admin/fiches": "fiches",
    "/admin/finalistes": "finalistes",
    "/admin/student": "students",
    "/admin/personnel": "hr_directory",
    "/admin/teacher": "pedagogy",
    "/admin/teacher/horaire-global": "schedule",
    "/admin/parent": "parents",
    "/admin/attestations": "documents",
    "/admin/brevets": "documents",
    "/admin/releves": "documents"
};
const SETTINGS_HREF_BRANCH_AREA = {
    roles: "roles_privileges",
    typeFrais: "fee_types",
    "exchange-rates": "exchange_rates",
    whatsapp: "branch_org_settings",
    notifications: "branch_org_settings",
    messagerie: "branch_org_settings",
    bibliotheque: "branch_org_settings",
    "inscription-publique": "public_communication",
    calendar: "school_calendar",
    "annee-scolaire": "school_year",
    periodes: "periods",
    attendance: "branch_org_settings",
    "structure-merge": "structure_copy",
    "primary-domains": "school_year",
    "practical-domains": "school_year",
    support: "support_settings"
};
function isPermissionsFromDacEnabled() {
    var _process_env_PERMISSIONS_FROM_DAC;
    const raw = (_process_env_PERMISSIONS_FROM_DAC = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.PERMISSIONS_FROM_DAC) === null || _process_env_PERMISSIONS_FROM_DAC === void 0 ? void 0 : _process_env_PERMISSIONS_FROM_DAC.trim().toLowerCase();
    // Désactiver explicitement : false / 0. Sinon activé pour que la matrice
    // Rôles & privilèges (OrganizationRole) pilote les accès zone.
    if (raw === "false" || raw === "0" || raw === "off" || raw === "no") {
        return false;
    }
    return true;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/people-variant.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getNavClassKeys",
    ()=>getNavClassKeys,
    "getNavPeopleKeys",
    ()=>getNavPeopleKeys,
    "getPeopleVariant",
    ()=>getPeopleVariant
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-capabilities.ts [app-client] (ecmascript)");
;
function getPeopleVariant(typebranch) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isUniversiteBranch"])(typebranch)) return "university";
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isCentreFormationBranch"])(typebranch)) return "training";
    return "school";
}
function getNavPeopleKeys(typebranch) {
    const variant = getPeopleVariant(typebranch);
    if (variant === "university") {
        return {
            student: "universityStudent",
            teacher: "professor"
        };
    }
    if (variant === "training") {
        return {
            student: "learner",
            teacher: "teacher"
        };
    }
    return {
        student: "student",
        teacher: "teacher"
    };
}
function getNavClassKeys(classLabel) {
    switch(classLabel){
        case "Groupe":
            return {
                singular: "group",
                plural: "groups"
            };
        case "Session":
            return {
                singular: "session",
                plural: "sessions"
            };
        case "Auditoire":
            return {
                singular: "auditorium",
                plural: "auditoriums"
            };
        default:
            return {
                singular: "class",
                plural: "classes"
            };
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/auth/branch-role-access.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Accès complets propres à la branche active (menus + zones).
 *
 * Réservé au membre branche `ADMIN` **dont le rôle d'organisation autorise
 * l'administration de branche** (owner, gestionnaire, membre `user`, etc.).
 *
 * Un directeur / directeur des études / enseignant / caissier reste limité
 * à la matrice OrganizationRole même s'il est `ADMIN` sur la branche.
 */ __turbopack_context__.s([
    "isBranchOwnerSession",
    ()=>isBranchOwnerSession,
    "isFullBranchAccessRole",
    ()=>isFullBranchAccessRole
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-client] (ecmascript)");
;
const FULL_BRANCH_ACCESS_ROLES = new Set([
    "admin",
    "owner",
    "proprietaire",
    "branch_admin",
    "branch_owner"
]);
/** Rôles org : BranchMember ADMIN ne doit pas bypasser le DAC. */ const BRANCH_ADMIN_DAC_LIMITED_ORG_ROLES = new Set([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].PARENT,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPPORT
]);
function splitRoles(value) {
    if (typeof value !== "string") return [];
    return value.split(",").map((role)=>role.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[-\s]+/g, "_")).filter(Boolean);
}
function isFullBranchAccessRole(role) {
    return splitRoles(role).some((value)=>FULL_BRANCH_ACCESS_ROLES.has(value));
}
function getOrganizationRoleSlugs(session) {
    var _value_organization, _value_member, _value_activeMember;
    const value = session;
    return [
        ...splitRoles(value === null || value === void 0 ? void 0 : (_value_organization = value.organization) === null || _value_organization === void 0 ? void 0 : _value_organization.role),
        ...splitRoles(value === null || value === void 0 ? void 0 : (_value_member = value.member) === null || _value_member === void 0 ? void 0 : _value_member.role),
        ...splitRoles(value === null || value === void 0 ? void 0 : (_value_activeMember = value.activeMember) === null || _value_activeMember === void 0 ? void 0 : _value_activeMember.role)
    ];
}
function isOrgRoleLimitedToDacMatrix(session, extraRoles) {
    const orgRoles = [
        ...getOrganizationRoleSlugs(session),
        ...extraRoles.flatMap(splitRoles)
    ];
    return orgRoles.some((role)=>BRANCH_ADMIN_DAC_LIMITED_ORG_ROLES.has(role));
}
function isBranchOwnerSession(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    var _value_branchMember;
    const value = session;
    const hasBranchAdminRole = [
        value === null || value === void 0 ? void 0 : value.branchMemberRole,
        value === null || value === void 0 ? void 0 : (_value_branchMember = value.branchMember) === null || _value_branchMember === void 0 ? void 0 : _value_branchMember.role,
        ...extraRoles
    ].some(isFullBranchAccessRole);
    if (!hasBranchAdminRole) return false;
    if (isOrgRoleLimitedToDacMatrix(session, extraRoles)) return false;
    return true;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/auth/org-role-permission-shared.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "completePermissionMatrix",
    ()=>completePermissionMatrix,
    "getStatementsForRole",
    ()=>getStatementsForRole,
    "parseOrganizationRolePermission",
    ()=>parseOrganizationRolePermission,
    "roleStatementsMapToRecord",
    ()=>roleStatementsMapToRecord,
    "seedStatementsForRole",
    ()=>seedStatementsForRole,
    "statementsMapFromSession",
    ()=>statementsMapFromSession
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-client] (ecmascript)");
;
function parseOrganizationRolePermission(raw) {
    if (!(raw === null || raw === void 0 ? void 0 : raw.trim())) return {};
    try {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
            return {};
        }
        const out = {};
        for (const [key, value] of Object.entries(parsed)){
            if (Array.isArray(value)) {
                out[key] = value.map(String);
            }
        }
        return out;
    } catch (e) {
        return {};
    }
}
function completePermissionMatrix(input) {
    const catalog = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["accessControlStatements"];
    const out = {};
    for (const [resource, allowed] of Object.entries(catalog)){
        const allowSet = new Set(allowed.map(String));
        var _input_resource;
        out[resource] = [
            ...new Set(((_input_resource = input[resource]) !== null && _input_resource !== void 0 ? _input_resource : []).map(String))
        ].filter((action)=>allowSet.has(action));
    }
    return out;
}
function roleStatementsMapToRecord(map) {
    const out = {};
    for (const [slug, statements] of map){
        const rec = {};
        for (const [key, value] of Object.entries(statements)){
            rec[key] = value ? [
                ...value
            ].map(String) : [];
        }
        out[slug] = rec;
    }
    return out;
}
function seedStatementsForRole(slug) {
    const org = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["organizationRoleStatements"][slug];
    if (org) return org;
    return null;
}
function statementsMapFromSession(session) {
    var _this;
    const org = (_this = session) === null || _this === void 0 ? void 0 : _this.organization;
    const raw = org === null || org === void 0 ? void 0 : org.rolePermissions;
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    return new Map(Object.entries(raw));
}
function getStatementsForRole(slug, roleStatements) {
    const fromDb = roleStatements === null || roleStatements === void 0 ? void 0 : roleStatements.get(slug);
    if (roleStatements) {
        // Matrice dynamique (DB / session) : jamais de fusion avec le seed statique.
        return fromDb !== null && fromDb !== void 0 ? fromDb : null;
    }
    return seedStatementsForRole(slug);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/auth/session-roles.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PERMANENT_DELETE_DENIED_MESSAGE",
    ()=>PERMANENT_DELETE_DENIED_MESSAGE,
    "canAccessBranchOrgSettings",
    ()=>canAccessBranchOrgSettings,
    "canAccessCandidaturesArea",
    ()=>canAccessCandidaturesArea,
    "canAccessDevoirsArea",
    ()=>canAccessDevoirsArea,
    "canAccessFinanceArea",
    ()=>canAccessFinanceArea,
    "canAccessFinanceOversight",
    ()=>canAccessFinanceOversight,
    "canAccessLibraryArea",
    ()=>canAccessLibraryArea,
    "canAccessNotesReadArea",
    ()=>canAccessNotesReadArea,
    "canAccessPayrollArea",
    ()=>canAccessPayrollArea,
    "canAccessPedagogyAdminArea",
    ()=>canAccessPedagogyAdminArea,
    "canAccessPedagogyArea",
    ()=>canAccessPedagogyArea,
    "canAccessRegistrationArea",
    ()=>canAccessRegistrationArea,
    "canAccessResultsArea",
    ()=>canAccessResultsArea,
    "canAccessScheduleReadArea",
    ()=>canAccessScheduleReadArea,
    "canAccessSchoolOpsSettings",
    ()=>canAccessSchoolOpsSettings,
    "canAccessSchoolStructureSettings",
    ()=>canAccessSchoolStructureSettings,
    "canAccessStudentDirectory",
    ()=>canAccessStudentDirectory,
    "canAccessSupportSettings",
    ()=>canAccessSupportSettings,
    "canAccessTeachingArea",
    ()=>canAccessTeachingArea,
    "canAccessTitulaireFichesArea",
    ()=>canAccessTitulaireFichesArea,
    "canAccessTransactionsArea",
    ()=>canAccessTransactionsArea,
    "canComputePayroll",
    ()=>canComputePayroll,
    "canDeleteOrganizationResource",
    ()=>canDeleteOrganizationResource,
    "canManageHrDirectory",
    ()=>canManageHrDirectory,
    "canManageOrganization",
    ()=>canManageOrganization,
    "canManageParentRecords",
    ()=>canManageParentRecords,
    "canManagePersonnelRecords",
    ()=>canManagePersonnelRecords,
    "canManageTeachers",
    ()=>canManageTeachers,
    "canOpenAttendanceKiosk",
    ()=>canOpenAttendanceKiosk,
    "canPayPayroll",
    ()=>canPayPayroll,
    "canPermanentlyDeleteInformation",
    ()=>canPermanentlyDeleteInformation,
    "canReadScheduleArea",
    ()=>canReadScheduleArea,
    "canReviewAbsenceJustifications",
    ()=>canReviewAbsenceJustifications,
    "canSeeBranchNotifications",
    ()=>canSeeBranchNotifications,
    "canSeeCandidatureNotifications",
    ()=>canSeeCandidatureNotifications,
    "canSeeInscriptionNotifications",
    ()=>canSeeInscriptionNotifications,
    "canSeePayrollImpactNotifications",
    ()=>canSeePayrollImpactNotifications,
    "canValidatePayroll",
    ()=>canValidatePayroll,
    "canViewAttendanceSchoolReports",
    ()=>canViewAttendanceSchoolReports,
    "getSessionRoles",
    ()=>getSessionRoles,
    "hasSessionRole",
    ()=>hasSessionRole,
    "isCanonicalOrganizationOwnerSession",
    ()=>isCanonicalOrganizationOwnerSession,
    "isDirecteurEtudesRole",
    ()=>isDirecteurEtudesRole,
    "isOrganizationOwnerSession",
    ()=>isOrganizationOwnerSession,
    "isOrganizationSupportRole",
    ()=>isOrganizationSupportRole,
    "isPlatformOwnerSession",
    ()=>isPlatformOwnerSession,
    "isSchoolLeadershipRole",
    ()=>isSchoolLeadershipRole,
    "resolveCashierSelfScope",
    ()=>resolveCashierSelfScope,
    "splitSessionRoles",
    ()=>splitSessionRoles
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/branch-role-access.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/org-role-permission-shared.ts [app-client] (ecmascript)");
;
;
;
function splitSessionRoles(value) {
    if (Array.isArray(value)) {
        return value.flatMap(splitSessionRoles);
    }
    if (typeof value !== "string") return [];
    return value.split(",").map((role)=>role.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()).filter(Boolean);
}
function getSessionRoles(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    var _session_user, _session_organization, _session_member, _session_activeMember, _session_user1;
    const roles = new Set([
        ...splitSessionRoles(session === null || session === void 0 ? void 0 : (_session_user = session.user) === null || _session_user === void 0 ? void 0 : _session_user.role),
        ...splitSessionRoles(session === null || session === void 0 ? void 0 : (_session_organization = session.organization) === null || _session_organization === void 0 ? void 0 : _session_organization.role),
        ...splitSessionRoles(session === null || session === void 0 ? void 0 : (_session_member = session.member) === null || _session_member === void 0 ? void 0 : _session_member.role),
        ...splitSessionRoles(session === null || session === void 0 ? void 0 : (_session_activeMember = session.activeMember) === null || _session_activeMember === void 0 ? void 0 : _session_activeMember.role),
        ...extraRoles.flatMap(splitSessionRoles)
    ]);
    var _session_user_roles;
    for (const role of (_session_user_roles = session === null || session === void 0 ? void 0 : (_session_user1 = session.user) === null || _session_user1 === void 0 ? void 0 : _session_user1.roles) !== null && _session_user_roles !== void 0 ? _session_user_roles : []){
        if (typeof role === "string") {
            for (const value of splitSessionRoles(role)){
                roles.add(value);
            }
            continue;
        }
        for (const value of [
            role === null || role === void 0 ? void 0 : role.role,
            role === null || role === void 0 ? void 0 : role.codeRole,
            role === null || role === void 0 ? void 0 : role.name,
            role === null || role === void 0 ? void 0 : role.nameRole
        ]){
            for (const normalizedRole of splitSessionRoles(value)){
                roles.add(normalizedRole);
            }
        }
    }
    // Alias FR / legacy → slugs canoniques
    if (roles.has("proprietaire")) roles.add(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER);
    if (roles.has("gestionnaire") && !roles.has(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE)) {
        roles.add(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE);
    }
    return roles;
}
function hasSessionRole(session, expectedRoles) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++){
        extraRoles[_key - 2] = arguments[_key];
    }
    const roles = getSessionRoles(session, ...extraRoles);
    return expectedRoles.some((role)=>splitSessionRoles(role).some((normalizedRole)=>roles.has(normalizedRole)));
}
const APP_MANAGER_ROLES = [
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN
];
/** Rôles managers org/école — sans caissier (unit-00 §4 / unit-01). */ const ORG_MANAGER_ROLES = [
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR
];
function canManageOrganization(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles)) return true;
    return hasSessionRole(session, [
        ...APP_MANAGER_ROLES,
        ...ORG_MANAGER_ROLES
    ], ...extraRoles);
}
function canViewAttendanceSchoolReports(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    if (canManageOrganization(session, ...extraRoles) || isOrganizationOwnerSession(session, ...extraRoles)) {
        return true;
    }
    const map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["statementsMapFromSession"])(session);
    for (const slug of getSessionRoles(session, ...extraRoles)){
        const statements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getStatementsForRole"])(slug, map);
        var _statements_attendance;
        const have = new Set(((_statements_attendance = statements === null || statements === void 0 ? void 0 : statements.attendance) !== null && _statements_attendance !== void 0 ? _statements_attendance : []).map(String));
        if (have.has("reports")) return true;
    }
    return false;
}
function canOpenAttendanceKiosk(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    if (isOrganizationOwnerSession(session, ...extraRoles)) {
        return true;
    }
    if (hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN
    ], ...extraRoles)) {
        return true;
    }
    const map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["statementsMapFromSession"])(session);
    for (const slug of getSessionRoles(session, ...extraRoles)){
        const statements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getStatementsForRole"])(slug, map);
        var _statements_attendance;
        const have = new Set(((_statements_attendance = statements === null || statements === void 0 ? void 0 : statements.attendance) !== null && _statements_attendance !== void 0 ? _statements_attendance : []).map(String));
        if (have.has("kiosk")) return true;
    }
    return false;
}
function isSchoolLeadershipRole(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR
    ], ...extraRoles);
}
function isDirecteurEtudesRole(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES
    ], ...extraRoles);
}
function canManageTeachers(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles)) return true;
    if (isDirecteurEtudesRole(session, ...extraRoles)) return false;
    return canManageOrganization(session, ...extraRoles);
}
function canSeePayrollImpactNotifications(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    const roles = getSessionRoles(session, ...extraRoles);
    if (roles.has(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER) || roles.has(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER) || roles.has("proprietaire") || roles.has(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN)) {
        return true;
    }
    const isSchoolLead = roles.has(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET) || roles.has(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR) || roles.has(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES);
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles) && !isSchoolLead) {
        return true;
    }
    return false;
}
function canAccessFinanceArea(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles)) return true;
    return hasSessionRole(session, [
        ...APP_MANAGER_ROLES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER
    ], ...extraRoles);
}
function canAccessFinanceOversight(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles)) return true;
    return hasSessionRole(session, [
        ...APP_MANAGER_ROLES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE
    ], ...extraRoles);
}
function isCanonicalOrganizationOwnerSession(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        "proprietaire"
    ], ...extraRoles);
}
function sessionAllowsResourceAction(session, resource, action, extraRoles) {
    const roles = getSessionRoles(session, ...extraRoles);
    const map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["statementsMapFromSession"])(session);
    for (const slug of roles){
        const statements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$permission$2d$shared$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getStatementsForRole"])(slug, map);
        var _statements_resource;
        if (((_statements_resource = statements === null || statements === void 0 ? void 0 : statements[resource]) !== null && _statements_resource !== void 0 ? _statements_resource : []).map(String).includes(action)) {
            return true;
        }
    }
    return false;
}
function canAccessPayrollArea(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return isCanonicalOrganizationOwnerSession(session, ...extraRoles) || sessionAllowsResourceAction(session, "payroll", "read", extraRoles);
}
function canAccessTransactionsArea(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return isCanonicalOrganizationOwnerSession(session, ...extraRoles) || sessionAllowsResourceAction(session, "transactions", "read", extraRoles);
}
function canComputePayroll(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return isCanonicalOrganizationOwnerSession(session, ...extraRoles) || sessionAllowsResourceAction(session, "payroll", "compute", extraRoles);
}
function canValidatePayroll(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return isCanonicalOrganizationOwnerSession(session, ...extraRoles) || sessionAllowsResourceAction(session, "payroll", "validate", extraRoles);
}
function canPayPayroll(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return isCanonicalOrganizationOwnerSession(session, ...extraRoles) || sessionAllowsResourceAction(session, "payroll", "pay", extraRoles);
}
function resolveCashierSelfScope(session, userId) {
    if (hasSessionRole(session, [
        ...APP_MANAGER_ROLES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE
    ])) {
        return null;
    }
    return userId;
}
function canAccessPedagogyArea(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return hasSessionRole(session, [
        ...APP_MANAGER_ROLES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR
    ], ...extraRoles);
}
function canAccessRegistrationArea(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    if (isOrganizationOwnerSession(session, ...extraRoles)) return true;
    return hasSessionRole(session, [
        ...APP_MANAGER_ROLES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER,
        "CAISSIER",
        "ACCOUNTANT",
        "accountant"
    ], ...extraRoles);
}
function canAccessCandidaturesArea(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    if (isOrganizationOwnerSession(session, ...extraRoles)) return true;
    return hasSessionRole(session, [
        ...APP_MANAGER_ROLES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR
    ], ...extraRoles);
}
const canAccessPedagogyAdminArea = canAccessPedagogyArea;
function canAccessStudentDirectory(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return canAccessPedagogyArea(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER,
        "CAISSIER",
        "ACCOUNTANT",
        "accountant"
    ], ...extraRoles);
}
function canManageHrDirectory(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return hasSessionRole(session, [
        ...APP_MANAGER_ROLES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR
    ], ...extraRoles);
}
const canManagePersonnelRecords = canManageHrDirectory;
const canManageParentRecords = canManageHrDirectory;
function canDeleteOrganizationResource(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER
    ], ...extraRoles);
}
function isOrganizationOwnerSession(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles)) return true;
    return isCanonicalOrganizationOwnerSession(session, ...extraRoles);
}
const PERMANENT_DELETE_DENIED_MESSAGE = "Le gestionnaire ne peut pas supprimer une information. Archivez-la ou modifiez-la.";
function canPermanentlyDeleteInformation(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    if (isOrganizationOwnerSession(session, ...extraRoles)) {
        return true;
    }
    if (hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN
    ], ...extraRoles)) {
        return false;
    }
    return canManageOrganization(session, ...extraRoles);
}
function canAccessBranchOrgSettings(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles)) return true;
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        "proprietaire"
    ], ...extraRoles);
}
function canAccessSchoolOpsSettings(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return canAccessBranchOrgSettings(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        "proprietaire",
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES,
        "DIRECTOR",
        "director"
    ], ...extraRoles);
}
function canAccessSchoolStructureSettings(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return canAccessBranchOrgSettings(session, ...extraRoles);
}
function canAccessSupportSettings(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return canAccessBranchOrgSettings(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER,
        "CAISSIER",
        "ACCOUNTANT",
        "accountant",
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        "TEACHER",
        "teacher",
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPPORT,
        "support"
    ], ...extraRoles);
}
function canSeeCandidatureNotifications(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE
    ], ...extraRoles);
}
function canSeeInscriptionNotifications(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER
    ], ...extraRoles);
}
function canSeeBranchNotifications(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return canSeeCandidatureNotifications(session, ...extraRoles) || canSeeInscriptionNotifications(session, ...extraRoles) || canReviewAbsenceJustifications(session, ...extraRoles);
}
function canReviewAbsenceJustifications(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES
    ], ...extraRoles);
}
function isPlatformOwnerSession(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER
    ], ...extraRoles);
}
function isOrganizationSupportRole(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPPORT,
        "support"
    ], ...extraRoles);
}
function canAccessTeachingArea(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return canManageOrganization(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        "TEACHER"
    ], ...extraRoles);
}
function canAccessTitulaireFichesArea(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    var _session_teacherContext;
    if (canManageOrganization(session, ...extraRoles)) return true;
    return Boolean(session === null || session === void 0 ? void 0 : (_session_teacherContext = session.teacherContext) === null || _session_teacherContext === void 0 ? void 0 : _session_teacherContext.isTitulaire);
}
function canReadScheduleArea(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return canManageOrganization(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        "TEACHER"
    ], ...extraRoles);
}
const canAccessScheduleReadArea = canReadScheduleArea;
function canAccessNotesReadArea(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    if (hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].AGENT_BUREAU,
        "agent_bureau",
        "membre_bureau"
    ], ...extraRoles)) {
        return false;
    }
    return canManageOrganization(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        "TEACHER"
    ], ...extraRoles);
}
function canAccessResultsArea(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return canManageOrganization(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].PARENT,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT,
        "TEACHER",
        "PARENT",
        "STUDENT"
    ], ...extraRoles);
}
function canAccessDevoirsArea(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    return canManageOrganization(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT,
        "TEACHER",
        "STUDENT",
        "teacher",
        "student"
    ], ...extraRoles);
}
function canAccessLibraryArea(session) {
    for(var _len = arguments.length, extraRoles = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        extraRoles[_key - 1] = arguments[_key];
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$role$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isBranchOwnerSession"])(session, ...extraRoles)) return true;
    return isPlatformOwnerSession(session, ...extraRoles) || hasSessionRole(session, [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT,
        "ADMIN",
        "DIRECTOR",
        "TEACHER",
        "STUDENT",
        "teacher",
        "student"
    ], ...extraRoles);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/sidebar-menu.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "OWNER_ONLY_MENU_ROLES",
    ()=>OWNER_ONLY_MENU_ROLES,
    "buildStaticSideLinks",
    ()=>buildStaticSideLinks,
    "getBetterAuthMenuRoles",
    ()=>getBetterAuthMenuRoles,
    "getPrimaryRoleLabel",
    ()=>getPrimaryRoleLabel,
    "resolveBranchBasePath",
    ()=>resolveBranchBasePath,
    "resolveNavigationContext",
    ()=>resolveNavigationContext
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/role-labels.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/org-role-labels.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$route$2d$guard$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-route-guard.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/branch-area-permissions.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-capabilities.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$people$2d$variant$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/people-variant.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$training$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/training-labels.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/academic-structure.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-client] (ecmascript)");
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
const BRANCH_BASE_PATH_RE = /^\/admin\/organizations\/[^/]+\/branches\/[^/]+/;
function resolveBranchBasePath(pathname) {
    var _pathname_match;
    return (_pathname_match = pathname.match(BRANCH_BASE_PATH_RE)) === null || _pathname_match === void 0 ? void 0 : _pathname_match[0];
}
function resolveNavigationContext(pathname) {
    if (resolveBranchBasePath(pathname)) return "branch";
    if (pathname.match(/^\/admin\/organizations\/[^/]+/)) return "organization";
    return "platform";
}
const PLATFORM_MENU_ROLES = [
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].PLATFORM_SUPPORT
];
const OWNER_ONLY_MENU_ROLES = [
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].OWNER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER
];
/** owner, gestionnaire (+ app admin) — sans leadership ni caissier. */ const ORG_MANAGER_ROLES = [
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
    "ADMIN",
    "admin"
];
/** préfet/directeur (chef école), directeur des études, superviseur (+ legacy DIRECTOR…). */ const ORG_LEADERSHIP_ROLES = [
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].PREFET,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].DIRECTEUR_ETUDES,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].SUPERVISEUR,
    "DIRECTOR",
    "director"
];
/** Managers + leadership — **sans** caissier (unit-00 / unit-03). */ const SCHOOL_ADMIN_ROLES = [
    ...PLATFORM_MENU_ROLES,
    ...ORG_MANAGER_ROLES,
    ...ORG_LEADERSHIP_ROLES
];
/**
 * Finance (frais / paiement) : managers org + caissier.
 * Paie : propriétaire et gestionnaire par défaut ; autres rôles via matrice / octroi.
 */ const FINANCE_ROLES = [
    ...PLATFORM_MENU_ROLES,
    ...ORG_MANAGER_ROLES,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER,
    "CAISSIER",
    "ACCOUNTANT",
    "accountant"
];
/** Catalogue des frais + situation impayés — sans caissier. */ const FINANCE_OVERSIGHT_ROLES = [
    ...PLATFORM_MENU_ROLES,
    ...ORG_MANAGER_ROLES
];
const TEACHER_ROLES = [
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER,
    "TEACHER",
    "teacher"
];
const CAISSIER_ROLES = [
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].CAISSIER,
    "CAISSIER",
    "ACCOUNTANT",
    "accountant"
];
/** Paie admin (transactions) : propriétaire, ou matrice / octroi. */ const PAYROLL_ROLES = OWNER_ONLY_MENU_ROLES;
/**
 * Paie du personnel complète par défaut : propriétaire + gestionnaire.
 * Bulletin / détail pour les autres rôles : matrice ou octroi temporaire.
 */ const PAYROLL_MENU_ROLES = [
    ...OWNER_ONLY_MENU_ROLES,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
    "GESTIONNAIRE",
    "gestionnaire"
];
const FINANCE_MENU_ROLES = [
    ...new Set([
        ...FINANCE_ROLES,
        ...PAYROLL_MENU_ROLES
    ])
];
const TEACHER_TITULAIRE_ROLE = "TEACHER_TITULAIRE";
const STUDENT_ROLES = [
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT,
    "STUDENT",
    "student"
];
const PARENT_ROLES = [
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].PARENT,
    "PARENT",
    "parent"
];
/** Lecture annuaire élèves : school admin + caissier. */ const STUDENT_DIRECTORY_ROLES = [
    ...SCHOOL_ADMIN_ROLES,
    ...CAISSIER_ROLES
];
/** Élève + parent — résultats (parent : fiches enfants + résultats uniquement). */ const CURSUS_READ_ROLES = [
    ...STUDENT_ROLES,
    ...PARENT_ROLES
];
/** Bibliothèque : school admin + enseignant + élève (sans caissier ni parent). */ const LIBRARY_ROLES = [
    ...SCHOOL_ADMIN_ROLES,
    ...TEACHER_ROLES,
    ...STUDENT_ROLES
];
/** Setup cours / pondérations — school admin uniquement (enseignant = horaire dashboard). */ const COURSE_ROLES = [
    ...SCHOOL_ADMIN_ROLES
];
/** Présences (classes) : school admin uniquement — pas le menu enseignant. */ const PRESENCE_ROLES = [
    ...SCHOOL_ADMIN_ROLES
];
/** Pointage / rapport perso : staff école + enseignant + caissier (hors élève/parent/propriétaire). */ const MY_PRESENCE_ROLES = [
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].ADMIN,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].GESTIONNAIRE,
    ...ORG_LEADERSHIP_ROLES,
    ...TEACHER_ROLES,
    ...CAISSIER_ROLES,
    "ADMIN",
    "admin"
];
/** Notes : saisie admin/teacher (pas parent ni élève dans le menu Cursus). */ const NOTES_ROLES = [
    ...SCHOOL_ADMIN_ROLES,
    ...TEACHER_ROLES
];
const RESULTS_ROLES = [
    ...SCHOOL_ADMIN_ROLES,
    ...TEACHER_ROLES,
    ...CURSUS_READ_ROLES
];
/** Devoirs en ligne : admin école + enseignant + élève (pas parent). */ const DEVOIRS_ROLES = [
    ...SCHOOL_ADMIN_ROLES,
    ...TEACHER_ROLES,
    ...STUDENT_ROLES
];
/** Fiches classe : school admin + titulaire (pas élève). */ const FICHES_ROLES = [
    ...SCHOOL_ADMIN_ROLES,
    TEACHER_TITULAIRE_ROLE
];
const FICHE_CENTRALE_ROLES = [
    ...SCHOOL_ADMIN_ROLES,
    TEACHER_TITULAIRE_ROLE
];
const CURSUS_ROLES = Array.from(new Set([
    ...SCHOOL_ADMIN_ROLES,
    ...TEACHER_ROLES,
    ...CURSUS_READ_ROLES,
    TEACHER_TITULAIRE_ROLE
]));
const staticSidebarMenu = [
    {
        title: "dashboard",
        href: "/admin",
        icon: "dashboard",
        roles: [
            "*"
        ]
    },
    {
        title: "myPresence",
        href: "/admin/ma-presence",
        icon: "attendance",
        roles: MY_PRESENCE_ROLES
    },
    {
        title: "registration",
        href: "/admin/registration",
        icon: "inscriptions",
        // School admin + caissier (enregistrement élèves / encaissement lié).
        roles: [
            ...SCHOOL_ADMIN_ROLES,
            ...CAISSIER_ROLES
        ]
    },
    {
        title: "attendance",
        href: "/admin/attendance",
        icon: "attendance",
        roles: PRESENCE_ROLES
    },
    {
        title: "candidatures",
        href: "/admin/candidatures",
        icon: "candidatures",
        roles: SCHOOL_ADMIN_ROLES
    },
    {
        title: "users",
        href: "/admin/settings",
        icon: "users",
        // Enseignant : pas d’annuaire (accès via dashboard Horaire / Cursus).
        roles: [
            ...SCHOOL_ADMIN_ROLES,
            ...CAISSIER_ROLES
        ],
        sub: [
            {
                title: "student",
                href: "/admin/student",
                icon: "eleves",
                roles: STUDENT_DIRECTORY_ROLES
            },
            {
                title: "staff",
                href: "/admin/personnel",
                icon: "personnels",
                roles: SCHOOL_ADMIN_ROLES
            },
            {
                title: "teacher",
                href: "/admin/teacher",
                icon: "enseignants",
                roles: SCHOOL_ADMIN_ROLES
            },
            {
                title: "parent",
                href: "/admin/parent",
                icon: "parents",
                roles: SCHOOL_ADMIN_ROLES
            }
        ]
    },
    {
        // Setup enseignement (admin) — enseignant : Horaire via tableau de bord uniquement.
        title: "teaching",
        href: "#",
        icon: "enseignants",
        roles: SCHOOL_ADMIN_ROLES,
        sub: [
            {
                // Cours / réunions en direct (live) — enseignant & élève : sous Cursus.
                title: "onlineCourses",
                href: "/admin/cours-en-ligne",
                icon: "live",
                roles: SCHOOL_ADMIN_ROLES,
                strictRoles: true
            },
            {
                title: "courses",
                href: "/admin/cours",
                icon: "cours",
                roles: COURSE_ROLES
            },
            {
                title: "ponderations",
                href: "/admin/coursPonderationOption",
                icon: "options",
                roles: COURSE_ROLES
            },
            {
                title: "assignments",
                href: "/admin/teaching",
                icon: "affectations",
                roles: SCHOOL_ADMIN_ROLES
            },
            {
                title: "vacation",
                href: "/admin/creneau",
                icon: "vacation",
                roles: SCHOOL_ADMIN_ROLES
            },
            {
                // Gestion horaire admin — lecture élève/parent sous Cursus ; enseignant via dashboard.
                title: "schedule",
                href: "/admin/schedule",
                icon: "horaire",
                roles: SCHOOL_ADMIN_ROLES
            },
            {
                title: "globalSchedule",
                href: "/admin/teacher/horaire-global",
                icon: "horaire",
                roles: SCHOOL_ADMIN_ROLES
            }
        ]
    },
    {
        title: "classes",
        href: "#",
        icon: "classes",
        roles: SCHOOL_ADMIN_ROLES,
        sub: [
            {
                title: "sections",
                href: "/admin/section",
                icon: "sections",
                roles: SCHOOL_ADMIN_ROLES
            },
            {
                title: "options",
                href: "/admin/option",
                icon: "options",
                roles: SCHOOL_ADMIN_ROLES
            },
            {
                title: "programmes",
                href: "/admin/programmes",
                icon: "sections",
                roles: SCHOOL_ADMIN_ROLES
            },
            {
                title: "modules",
                href: "/admin/modules",
                icon: "options",
                roles: SCHOOL_ADMIN_ROLES
            },
            {
                title: "class",
                href: "/admin/classe",
                icon: "classe",
                roles: SCHOOL_ADMIN_ROLES
            }
        ]
    },
    {
        title: "finance",
        href: "#",
        icon: "finance",
        roles: FINANCE_MENU_ROLES,
        sub: [
            {
                title: "fees",
                href: "/admin/frais",
                icon: "frais",
                roles: FINANCE_OVERSIGHT_ROLES
            },
            {
                title: "payment",
                href: "/admin/paiement",
                icon: "paiement",
                roles: FINANCE_ROLES
            },
            {
                title: "teacherPayroll",
                href: "/admin/paie-enseignants",
                icon: "finance",
                roles: PAYROLL_MENU_ROLES
            },
            {
                title: "transactions",
                href: "/admin/transactions",
                icon: "paiement",
                roles: PAYROLL_ROLES
            }
        ]
    },
    {
        title: "cursus",
        href: "#",
        icon: "cursus",
        roles: CURSUS_ROLES,
        sub: [
            {
                title: "results",
                href: "/admin/results",
                icon: "results",
                roles: RESULTS_ROLES
            },
            {
                title: "homework",
                href: "/admin/devoirs",
                icon: "devoirs",
                roles: DEVOIRS_ROLES
            },
            {
                // Enseignant / élève : le groupe Enseignement leur est masqué.
                // Parent : pas d'accès, il est alerté par la messagerie.
                title: "onlineCourses",
                href: "/admin/cours-en-ligne",
                icon: "live",
                roles: [
                    ...TEACHER_ROLES,
                    ...STUDENT_ROLES
                ]
            },
            {
                title: "library",
                href: "/admin/bibliotheque",
                icon: "bibliotheque",
                roles: LIBRARY_ROLES
            },
            {
                title: "grades",
                href: "/admin/notes",
                icon: "notes",
                roles: NOTES_ROLES
            },
            {
                title: "centralSheet",
                href: "/admin/ficheCentrales",
                icon: "fiches",
                roles: FICHE_CENTRALE_ROLES
            },
            {
                title: "sheets",
                href: "/admin/fiches",
                icon: "fiches",
                roles: FICHES_ROLES
            },
            {
                title: "attestations",
                href: "/admin/attestations",
                icon: "results",
                roles: SCHOOL_ADMIN_ROLES
            },
            {
                title: "certificates",
                href: "/admin/brevets",
                icon: "results",
                roles: SCHOOL_ADMIN_ROLES
            },
            {
                title: "transcripts",
                href: "/admin/releves",
                icon: "results",
                roles: SCHOOL_ADMIN_ROLES
            },
            {
                title: "finalists",
                href: "/admin/finalistes",
                icon: "fiches",
                roles: SCHOOL_ADMIN_ROLES
            }
        ]
    },
    {
        title: "help",
        href: "/admin/help",
        icon: "cursus",
        roles: [
            "*"
        ]
    },
    {
        title: "settings",
        href: "/admin/settings",
        icon: "settings",
        // Profil sûr pour tous ; sous-routes avancées gated ailleurs (unit-09).
        roles: [
            "*"
        ]
    }
];
function splitRoleValues(value) {
    return (value !== null && value !== void 0 ? value : "").split(",").map((role)=>role.trim()).filter(Boolean);
}
function unique(values) {
    return Array.from(new Set(values.flatMap(splitRoleValues)));
}
const ALWAYS_VISIBLE_BRANCH_HREFS = new Set([
    "/admin",
    "/admin/help",
    "/admin/ma-presence",
    "/admin/settings"
]);
/** Menus admin inutiles au foyer (parent / élève) — même avec student:read DAC. */ const FAMILY_SELF_SCOPED_HIDDEN_HREFS = new Set([
    "/admin/ma-presence",
    "/admin/student",
    "/admin/personnel",
    "/admin/teacher",
    "/admin/parent",
    "/admin/cours",
    "/admin/coursPonderationOption",
    "/admin/teaching",
    "/admin/creneau",
    "/admin/schedule",
    "/admin/teacher/horaire-global"
]);
const FAMILY_SELF_SCOPED_HIDDEN_TITLES = new Set([
    "users",
    "teaching",
    "myPresence"
]);
function isFamilySelfScopedMenuRoles(roles) {
    const isFamily = PARENT_ROLES.some((role)=>roles.includes(role)) || STUDENT_ROLES.some((role)=>roles.includes(role));
    if (!isFamily) return false;
    if (roles.some((role)=>SCHOOL_ADMIN_ROLES.includes(role))) return false;
    if (roles.some((role)=>TEACHER_ROLES.includes(role))) return false;
    if (roles.some((role)=>CAISSIER_ROLES.includes(role))) return false;
    return true;
}
function canSeeMenu(menu, roles) {
    if (menu.roles.includes("*")) return true;
    return menu.roles.some((role)=>roles.includes(role));
}
function isDacMappedHref(href) {
    return Object.prototype.hasOwnProperty.call(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SIDEBAR_HREF_BRANCH_AREA"], href);
}
function filterRolesForContext(roles, context) {
    if (context !== "branch") return roles;
    const isBranchUser = roles.includes(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_ROLE"].USER) && !roles.some((role)=>SCHOOL_ADMIN_ROLES.includes(role));
    if (!isBranchUser) return roles;
    return roles.filter((role)=>!PLATFORM_MENU_ROLES.includes(role));
}
function resolveHref(href, branchBasePath) {
    if (href === "#") return href;
    if (!branchBasePath) return href;
    if (href === "/admin") return branchBasePath;
    if (href.startsWith("/admin/")) return "".concat(branchBasePath).concat(href.replace("/admin", ""));
    return href;
}
function mapMenuItem(item, roles, branchBasePath, typebranch, cycles, hideHrefs, /** true = hideHrefs vient de la matrice DAC (OrganizationRole). */ dacReady, /** Propriétaire org/branche : menus branche complets. */ fullBranchAccess, dacStrictMenu, session, /** true = hideHrefs a été fourni par les flags serveur (DAC / octrois). */ hideHrefsProvided) {
    var _item_sub, _item_sub1;
    const dacStrict = Boolean(dacReady && dacStrictMenu && branchBasePath && !fullBranchAccess);
    if (item.strictRoles && !fullBranchAccess && !canSeeMenu(item, roles)) {
        return null;
    }
    const sub = (_item_sub = item.sub) === null || _item_sub === void 0 ? void 0 : _item_sub.map((child)=>mapMenuItem(child, roles, branchBasePath, typebranch, cycles, hideHrefs, dacReady, fullBranchAccess, dacStrictMenu, session, hideHrefsProvided)).filter(Boolean);
    if (((_item_sub1 = item.sub) === null || _item_sub1 === void 0 ? void 0 : _item_sub1.length) && !(sub === null || sub === void 0 ? void 0 : sub.length)) return null;
    if (isFamilySelfScopedMenuRoles(roles) && (FAMILY_SELF_SCOPED_HIDDEN_TITLES.has(item.title) || FAMILY_SELF_SCOPED_HIDDEN_HREFS.has(item.href))) {
        return null;
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isOwnerGatedSidebarHref"])(item.href) && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isCanonicalOrganizationOwnerSession"])(session)) {
        if (hideHrefsProvided) {
            if (hideHrefs === null || hideHrefs === void 0 ? void 0 : hideHrefs.has(item.href)) return null;
        } else if (item.href === "/admin/paie-enseignants") {
            if (!canSeeMenu(item, roles)) return null;
        } else {
            return null;
        }
    }
    if (dacStrict) {
        var _item_sub2;
        if (item.href === "#") {
            if (!(sub === null || sub === void 0 ? void 0 : sub.length)) return null;
        } else if ((_item_sub2 = item.sub) === null || _item_sub2 === void 0 ? void 0 : _item_sub2.length) {
        // Groupe avec href réel (ex. /admin/settings) : visible si au moins un enfant l'est.
        } else if (ALWAYS_VISIBLE_BRANCH_HREFS.has(item.href)) {
            // Dashboard / aide / paramètres. Ma présence : staff seulement.
            if (item.href === "/admin/ma-presence" && !canSeeMenu(item, roles)) {
                return null;
            }
        } else if (!isDacMappedHref(item.href)) {
            return null;
        } else if (hideHrefs === null || hideHrefs === void 0 ? void 0 : hideHrefs.has(item.href)) {
            return null;
        }
    } else {
        const dacGated = isDacMappedHref(item.href);
        if (fullBranchAccess) {
            // Propriétaire org/plateforme : pas le pointage perso.
            if (item.href === "/admin/ma-presence" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isCanonicalOrganizationOwnerSession"])(session) && !canSeeMenu(item, roles)) {
                return null;
            }
        } else if (dacGated && dacReady && hideHrefs) {
            if (hideHrefs.has(item.href)) return null;
        } else {
            if (!canSeeMenu(item, roles)) return null;
            if (hideHrefs === null || hideHrefs === void 0 ? void 0 : hideHrefs.has(item.href)) return null;
        }
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$route$2d$guard$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shouldHideSidebarHref"])(item.href, cycles !== null && cycles !== void 0 ? cycles : typebranch)) {
        return null;
    }
    const resolvedTypebranch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch);
    let title = item.title;
    let href = item.href;
    if (item.title === "classes" && item.href === "#") {
        title = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$people$2d$variant$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getNavClassKeys"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getClassDisplayLabel"])(resolvedTypebranch)).plural;
    }
    if (item.href === "/admin/classe") {
        title = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$people$2d$variant$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getNavClassKeys"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getClassDisplayLabel"])(resolvedTypebranch)).singular;
    }
    if (item.href === "/admin/schoolYear") {
        title = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isUniversiteBranch"])(resolvedTypebranch) ? "academicYear" : "schoolYear";
    }
    const peopleKeys = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$people$2d$variant$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getNavPeopleKeys"])(resolvedTypebranch);
    if (item.href === "/admin/student") {
        title = peopleKeys.student;
    }
    if (item.href === "/admin/teacher") {
        title = peopleKeys.teacher;
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$training$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usesTrainingLabels"])(resolvedTypebranch)) {
        const variant = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$people$2d$variant$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPeopleVariant"])(resolvedTypebranch);
        if (item.href === "/admin/programmes") {
            title = variant === "university" ? "faculties" : "programmes";
        }
        if (item.href === "/admin/modules") {
            title = variant === "university" ? "tracks" : "modules";
        }
    }
    return {
        title,
        href: resolveHref(href, branchBasePath),
        icon: item.icon,
        sub
    };
}
function getBetterAuthMenuRoles(session) {
    var _session_user, _session_organization, _session_teacherContext, _session_user_roles, _session_user1, _session_user_roles1, _session_user2;
    var _session_user_roles_map, _session_user_roles_map1;
    return unique([
        session === null || session === void 0 ? void 0 : (_session_user = session.user) === null || _session_user === void 0 ? void 0 : _session_user.role,
        session === null || session === void 0 ? void 0 : (_session_organization = session.organization) === null || _session_organization === void 0 ? void 0 : _session_organization.role,
        (session === null || session === void 0 ? void 0 : (_session_teacherContext = session.teacherContext) === null || _session_teacherContext === void 0 ? void 0 : _session_teacherContext.isTitulaire) ? TEACHER_TITULAIRE_ROLE : undefined,
        ...(_session_user_roles_map = session === null || session === void 0 ? void 0 : (_session_user1 = session.user) === null || _session_user1 === void 0 ? void 0 : (_session_user_roles = _session_user1.roles) === null || _session_user_roles === void 0 ? void 0 : _session_user_roles.map((role)=>role === null || role === void 0 ? void 0 : role.codeRole)) !== null && _session_user_roles_map !== void 0 ? _session_user_roles_map : [],
        ...(_session_user_roles_map1 = session === null || session === void 0 ? void 0 : (_session_user2 = session.user) === null || _session_user2 === void 0 ? void 0 : (_session_user_roles1 = _session_user2.roles) === null || _session_user_roles1 === void 0 ? void 0 : _session_user_roles1.map((role)=>role === null || role === void 0 ? void 0 : role.nameRole)) !== null && _session_user_roles_map1 !== void 0 ? _session_user_roles_map1 : []
    ]);
}
function buildStaticSideLinks(session, pathname, typebranch, cycles, options) {
    var _session_branch;
    const context = resolveNavigationContext(pathname);
    const fullBranchAccess = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isOrganizationOwnerSession"])(session);
    const roles = filterRolesForContext(getBetterAuthMenuRoles(session), context);
    const branchBasePath = resolveBranchBasePath(pathname);
    const resolvedTypebranch = typebranch !== null && typebranch !== void 0 ? typebranch : session === null || session === void 0 ? void 0 : (_session_branch = session.branch) === null || _session_branch === void 0 ? void 0 : _session_branch.typebranch;
    const resolvedCycles = cycles !== null && cycles !== void 0 ? cycles : resolvedTypebranch;
    const hideHrefsProvided = (options === null || options === void 0 ? void 0 : options.hideHrefs) != null;
    var _options_hideHrefs;
    const hide = new Set((_options_hideHrefs = options === null || options === void 0 ? void 0 : options.hideHrefs) !== null && _options_hideHrefs !== void 0 ? _options_hideHrefs : []);
    const dacReady = Boolean(options === null || options === void 0 ? void 0 : options.dacReady);
    const dacStrictMenu = Boolean(options === null || options === void 0 ? void 0 : options.dacStrictMenu);
    const links = staticSidebarMenu.map((item)=>{
        const dacTop = isDacMappedHref(item.href);
        if (hide.has(item.href) && !fullBranchAccess && !(dacReady && branchBasePath && dacTop)) {
            return null;
        }
        return mapMenuItem(item, roles, branchBasePath, resolvedTypebranch, resolvedCycles, hide, dacReady, fullBranchAccess, dacStrictMenu, session, hideHrefsProvided);
    }).filter(Boolean);
    return dedupeSubHrefs(links);
}
/** Un même lien (ex. Cours en ligne) peut figurer dans deux groupes : garder le premier. */ function dedupeSubHrefs(links) {
    const seen = new Set();
    const out = [];
    for (const link of links){
        var _link_sub;
        if (!((_link_sub = link.sub) === null || _link_sub === void 0 ? void 0 : _link_sub.length)) {
            out.push(link);
            continue;
        }
        const sub = link.sub.filter((child)=>{
            if (!child.href || child.href === "#") return true;
            if (seen.has(child.href)) return false;
            seen.add(child.href);
            return true;
        });
        if (sub.length === 0) continue;
        out.push({
            ...link,
            sub
        });
    }
    return out;
}
function getPrimaryRoleLabel(session) {
    var _session_organization, _session_user, _session_user_roles_, _session_user_roles, _session_user1, _session_branch;
    const orgRole = session === null || session === void 0 ? void 0 : (_session_organization = session.organization) === null || _session_organization === void 0 ? void 0 : _session_organization.role;
    const appRole = session === null || session === void 0 ? void 0 : (_session_user = session.user) === null || _session_user === void 0 ? void 0 : _session_user.role;
    const legacyRole = session === null || session === void 0 ? void 0 : (_session_user1 = session.user) === null || _session_user1 === void 0 ? void 0 : (_session_user_roles = _session_user1.roles) === null || _session_user_roles === void 0 ? void 0 : (_session_user_roles_ = _session_user_roles[0]) === null || _session_user_roles_ === void 0 ? void 0 : _session_user_roles_.nameRole;
    const typebranch = session === null || session === void 0 ? void 0 : (_session_branch = session.branch) === null || _session_branch === void 0 ? void 0 : _session_branch.typebranch;
    // APP_ROLE.OWNER et ORG_ROLE.OWNER partagent le slug "owner" :
    // on délègue aux helpers plutôt qu'à un Record avec clés en double.
    if (appRole || orgRole) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getOrganizationAccessRoleLabel"])(appRole, orgRole, typebranch);
    }
    const legacyLabels = {
        ADMIN: "Administrateur",
        DIRECTOR: "Directeur",
        TEACHER: "Enseignant",
        ACCOUNTANT: "Comptable",
        STUDENT: "Élève",
        PARENT: "Parent"
    };
    if (legacyRole && legacyLabels[legacyRole]) {
        if (legacyRole === "STUDENT" && typebranch != null) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["orgRoleLabel"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].STUDENT, {
                typebranch
            });
        }
        if (legacyRole === "TEACHER" && typebranch != null) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["orgRoleLabel"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORG_ROLE"].TEACHER, {
                typebranch
            });
        }
        return legacyLabels[legacyRole];
    }
    if (typeof legacyRole === "string" && legacyRole.trim()) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["orgRoleLabel"])(legacyRole.trim().toLowerCase(), {
            typebranch
        });
    }
    return "Aucun rôle";
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/user-display.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getUserInitials",
    ()=>getUserInitials,
    "resolveUserDisplayName",
    ()=>resolveUserDisplayName
]);
const PLACEHOLDER_NAME = /^(defaultfirst|defaultlast|default|n\/a|null|undefined)$/i;
function cleanPart(value) {
    const trimmed = value === null || value === void 0 ? void 0 : value.trim();
    if (!trimmed) return null;
    if (PLACEHOLDER_NAME.test(trimmed)) return null;
    return trimmed;
}
function resolveUserDisplayName(user) {
    var _user_email;
    const prenom = cleanPart(user === null || user === void 0 ? void 0 : user.prenom);
    const name = cleanPart(user === null || user === void 0 ? void 0 : user.name);
    const display = [
        prenom,
        name
    ].filter(Boolean).join(" ").trim();
    if (display) return display;
    const email = user === null || user === void 0 ? void 0 : (_user_email = user.email) === null || _user_email === void 0 ? void 0 : _user_email.trim();
    var _email_split_;
    if (email === null || email === void 0 ? void 0 : email.includes("@")) return (_email_split_ = email.split("@")[0]) !== null && _email_split_ !== void 0 ? _email_split_ : "Utilisateur";
    return "Utilisateur";
}
function getUserInitials(displayName) {
    var _parts_;
    const parts = displayName.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
        return "".concat(parts[0][0]).concat(parts[parts.length - 1][0]).toUpperCase();
    }
    var _parts__;
    return ((_parts__ = (_parts_ = parts[0]) === null || _parts_ === void 0 ? void 0 : _parts_[0]) !== null && _parts__ !== void 0 ? _parts__ : "U").toUpperCase();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/user-nav.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "UserNav",
    ()=>UserNav
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/react-client/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/avatar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$custom$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/custom/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/dropdown-menu.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$app$2d$router$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hooks/use-app-router.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth-client.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$sidebar$2d$menu$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/sidebar-menu.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$display$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/user-display.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/log-out.js [app-client] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/settings.js [app-client] (ecmascript) <export default as Settings>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$round$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserRound$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user-round.js [app-client] (ecmascript) <export default as UserRound>");
;
var _s = __turbopack_context__.k.signature();
"use client";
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
function UserNav() {
    _s();
    const tNav = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])("nav");
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$app$2d$router$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppRouter"])();
    const { data: session } = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authClient"].useSession();
    const [mounted, setMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const user = session === null || session === void 0 ? void 0 : session.user;
    const displayName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$display$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveUserDisplayName"])(user);
    const roleLabel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$sidebar$2d$menu$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPrimaryRoleLabel"])(session);
    // Session client peut différer du SSR → initiales stables jusqu'au mount.
    const showSessionLabel = mounted && Boolean(session);
    const initials = showSessionLabel ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$display$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getUserInitials"])(displayName) : "U";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "UserNav.useEffect": ()=>{
            setMounted(true);
        }
    }["UserNav.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenu"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuTrigger"], {
                asChild: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$custom$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                    variant: "ghost",
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])(// eteyelo-ui : même design dans l’app et sur le site public.
                    "eteyelo-ui relative h-auto gap-2 rounded-full font-sans border border-transparent px-1.5 py-1", "hover:border-border hover:bg-muted/60", "data-[state=open]:border-border data-[state=open]:bg-muted/60"),
                    suppressHydrationWarning: true,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Avatar"], {
                            className: "size-8 ring-2 ring-background",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AvatarImage"], {
                                    src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["normalizeImageSrc"])(user === null || user === void 0 ? void 0 : user.image),
                                    alt: displayName
                                }, void 0, false, {
                                    fileName: "[project]/components/user-nav.tsx",
                                    lineNumber: 58,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AvatarFallback"], {
                                    className: "bg-primary/10 text-xs font-semibold text-primary",
                                    children: initials
                                }, void 0, false, {
                                    fileName: "[project]/components/user-nav.tsx",
                                    lineNumber: 62,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/user-nav.tsx",
                            lineNumber: 57,
                            columnNumber: 11
                        }, this),
                        showSessionLabel ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "hidden min-w-0 flex-col items-start text-left sm:flex",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "max-w-[9.5rem] truncate text-sm font-semibold leading-tight text-foreground",
                                    children: displayName
                                }, void 0, false, {
                                    fileName: "[project]/components/user-nav.tsx",
                                    lineNumber: 68,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "max-w-[9.5rem] truncate text-[11px] leading-tight text-muted-foreground capitalize",
                                    children: roleLabel
                                }, void 0, false, {
                                    fileName: "[project]/components/user-nav.tsx",
                                    lineNumber: 71,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/user-nav.tsx",
                            lineNumber: 67,
                            columnNumber: 13
                        }, this) : null,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                            className: "hidden size-3.5 text-muted-foreground sm:block"
                        }, void 0, false, {
                            fileName: "[project]/components/user-nav.tsx",
                            lineNumber: 76,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/user-nav.tsx",
                    lineNumber: 47,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/user-nav.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuContent"], {
                className: "eteyelo-ui w-64 p-0 font-sans",
                align: "end",
                forceMount: true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuLabel"], {
                        className: "p-0 font-normal",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-3 border-b border-border bg-muted/40 px-3 py-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Avatar"], {
                                    className: "size-10",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AvatarImage"], {
                                            src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["normalizeImageSrc"])(user === null || user === void 0 ? void 0 : user.image),
                                            alt: displayName
                                        }, void 0, false, {
                                            fileName: "[project]/components/user-nav.tsx",
                                            lineNumber: 84,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AvatarFallback"], {
                                            className: "bg-primary/10 text-sm font-semibold text-primary",
                                            children: initials
                                        }, void 0, false, {
                                            fileName: "[project]/components/user-nav.tsx",
                                            lineNumber: 88,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/user-nav.tsx",
                                    lineNumber: 83,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-w-0 flex-1 space-y-0.5",
                                    children: showSessionLabel ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "truncate text-sm font-semibold text-foreground",
                                                children: displayName
                                            }, void 0, false, {
                                                fileName: "[project]/components/user-nav.tsx",
                                                lineNumber: 95,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "truncate text-xs text-muted-foreground capitalize",
                                                children: roleLabel
                                            }, void 0, false, {
                                                fileName: "[project]/components/user-nav.tsx",
                                                lineNumber: 98,
                                                columnNumber: 19
                                            }, this),
                                            (user === null || user === void 0 ? void 0 : user.email) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "truncate text-[11px] text-muted-foreground",
                                                children: user.email
                                            }, void 0, false, {
                                                fileName: "[project]/components/user-nav.tsx",
                                                lineNumber: 102,
                                                columnNumber: 21
                                            }, this) : null
                                        ]
                                    }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-muted-foreground",
                                        children: tNav("loading")
                                    }, void 0, false, {
                                        fileName: "[project]/components/user-nav.tsx",
                                        lineNumber: 108,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/user-nav.tsx",
                                    lineNumber: 92,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/user-nav.tsx",
                            lineNumber: 82,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/user-nav.tsx",
                        lineNumber: 81,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuGroup"], {
                        className: "p-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuItem"], {
                                className: "gap-2 rounded-md",
                                onClick: ()=>router.push("/admin/settings"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$round$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserRound$3e$__["UserRound"], {
                                        className: "size-4 text-muted-foreground"
                                    }, void 0, false, {
                                        fileName: "[project]/components/user-nav.tsx",
                                        lineNumber: 119,
                                        columnNumber: 13
                                    }, this),
                                    tNav("profile"),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuShortcut"], {
                                        children: "⇧⌘P"
                                    }, void 0, false, {
                                        fileName: "[project]/components/user-nav.tsx",
                                        lineNumber: 121,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/user-nav.tsx",
                                lineNumber: 115,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuItem"], {
                                className: "gap-2 rounded-md",
                                onClick: ()=>router.push("/admin/settings"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__["Settings"], {
                                        className: "size-4 text-muted-foreground"
                                    }, void 0, false, {
                                        fileName: "[project]/components/user-nav.tsx",
                                        lineNumber: 127,
                                        columnNumber: 13
                                    }, this),
                                    tNav("settings"),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuShortcut"], {
                                        children: "⌘S"
                                    }, void 0, false, {
                                        fileName: "[project]/components/user-nav.tsx",
                                        lineNumber: 129,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/user-nav.tsx",
                                lineNumber: 123,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/user-nav.tsx",
                        lineNumber: 114,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuSeparator"], {
                        className: "my-0"
                    }, void 0, false, {
                        fileName: "[project]/components/user-nav.tsx",
                        lineNumber: 133,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-1",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuItem"], {
                            className: "gap-2 rounded-md text-destructive focus:bg-destructive/10 focus:text-destructive",
                            onClick: ()=>{
                                void (async ()=>{
                                    try {
                                        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authClient"].signOut();
                                        window.location.assign("/auth/sign-in");
                                    } catch (e) {
                                        window.location.assign("/auth/sign-in");
                                    }
                                })();
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                                    className: "size-4"
                                }, void 0, false, {
                                    fileName: "[project]/components/user-nav.tsx",
                                    lineNumber: 149,
                                    columnNumber: 13
                                }, this),
                                tNav("signOut"),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuShortcut"], {
                                    children: "⇧⌘Q"
                                }, void 0, false, {
                                    fileName: "[project]/components/user-nav.tsx",
                                    lineNumber: 151,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/user-nav.tsx",
                            lineNumber: 136,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/user-nav.tsx",
                        lineNumber: 135,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/user-nav.tsx",
                lineNumber: 80,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/user-nav.tsx",
        lineNumber: 45,
        columnNumber: 5
    }, this);
}
_s(UserNav, "ZxfgyHAWw0B10gR8Rox+QKEEFNM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"],
        __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$app$2d$router$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authClient"].useSession
    ];
});
_c = UserNav;
var _c;
__turbopack_context__.k.register(_c, "UserNav");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/home-navbar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HomeNavbar",
    ()=>HomeNavbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-column.js [app-client] (ecmascript) <export default as BarChart3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/graduation-cap.js [app-client] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$in$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogIn$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/log-in.js [app-client] (ecmascript) <export default as LogIn>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.js [app-client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$school$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__School$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/school.js [app-client] (ecmascript) <export default as School>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserPlus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user-plus.js [app-client] (ecmascript) <export default as UserPlus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$brand$2f$klambocore$2d$logo$2d$mark$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/brand/klambocore-logo-mark.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2d$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/site-ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2d$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/site-ui/input.tsx [app-client] (ecmascript)");
// Design Eteyelo pour les appels de connexion uniquement.
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$user$2d$nav$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/user-nav.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth-client.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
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
const SIGN_IN_HREF = "/auth/sign-in";
const serviceMenuItems = [
    {
        label: "Gestion scolaire",
        href: "/#services",
        description: "Classes, notes, présences et administration.",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$school$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__School$3e$__["School"]
    },
    {
        label: "Établissements",
        href: "/etablissements",
        description: "Écoles, instituts, universités et leurs filières.",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"]
    },
    {
        label: "Résultats",
        href: "/resultats",
        description: "Bulletins, classements et performances.",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"]
    },
    {
        label: "Inscription école",
        href: "/inscription-ecole",
        description: "Ajoutez votre établissement sur Klambocore.",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserPlus$3e$__["UserPlus"]
    }
];
const navLinks = [
    [
        "Établissements",
        "/etablissements"
    ],
    [
        "Résultats",
        "/resultats"
    ],
    [
        "Support",
        "/support"
    ],
    [
        "Contact",
        "/contact"
    ]
];
/** Recherche d'établissement : envoie vers /etablissements?q=… */ function SiteSearch(param) {
    let { className, compact } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        action: "/etablissements",
        method: "get",
        role: "search",
        className: className,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                htmlFor: compact ? "site-search-mobile" : "site-search",
                className: "sr-only",
                children: "Rechercher un établissement"
            }, void 0, false, {
                fileName: "[project]/components/home-navbar.tsx",
                lineNumber: 66,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                        "aria-hidden": true,
                        className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-950/60"
                    }, void 0, false, {
                        fileName: "[project]/components/home-navbar.tsx",
                        lineNumber: 70,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2d$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                        id: compact ? "site-search-mobile" : "site-search",
                        name: "q",
                        type: "search",
                        autoComplete: "off",
                        className: "rounded-full border-blue-100 bg-blue-50/70 pl-10 text-blue-950 placeholder:text-blue-950/45 focus-visible:ring-blue-950",
                        placeholder: compact ? "Rechercher une école…" : "Rechercher une école, une ville…"
                    }, void 0, false, {
                        fileName: "[project]/components/home-navbar.tsx",
                        lineNumber: 74,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/home-navbar.tsx",
                lineNumber: 69,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/home-navbar.tsx",
        lineNumber: 65,
        columnNumber: 5
    }, this);
}
_c = SiteSearch;
function HomeNavbar() {
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mobileServicesOpen, setMobileServicesOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const { data: session, isPending } = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authClient"].useSession();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const closeMobileMenu = ()=>{
        setOpen(false);
        setMobileServicesOpen(false);
    };
    // Ferme le menu mobile à chaque navigation et sur Échap.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HomeNavbar.useEffect": ()=>{
            setOpen(false);
            setMobileServicesOpen(false);
        }
    }["HomeNavbar.useEffect"], [
        pathname
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HomeNavbar.useEffect": ()=>{
            if (!open) return;
            const onKey = {
                "HomeNavbar.useEffect.onKey": (event)=>{
                    if (event.key !== "Escape") return;
                    setOpen(false);
                    setMobileServicesOpen(false);
                }
            }["HomeNavbar.useEffect.onKey"];
            window.addEventListener("keydown", onKey);
            return ({
                "HomeNavbar.useEffect": ()=>window.removeEventListener("keydown", onKey)
            })["HomeNavbar.useEffect"];
        }
    }["HomeNavbar.useEffect"], [
        open
    ]);
    const isActive = (href)=>!href.includes("#") && (pathname === null || pathname === void 0 ? void 0 : pathname.startsWith(href));
    const mobileLinkClass = "block rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "sticky top-0 z-50 border-b border-blue-100 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 sm:py-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        onClick: closeMobileMenu,
                        "aria-label": "Klambocore — accueil",
                        className: "flex min-w-0 flex-1 items-center gap-2.5 lg:flex-none",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$brand$2f$klambocore$2d$logo$2d$mark$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KlambocoreLogoMark"], {
                                priority: true
                            }, void 0, false, {
                                fileName: "[project]/components/home-navbar.tsx",
                                lineNumber: 132,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "truncate text-xl font-black text-blue-700",
                                children: "Klambocore"
                            }, void 0, false, {
                                fileName: "[project]/components/home-navbar.tsx",
                                lineNumber: 133,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/home-navbar.tsx",
                        lineNumber: 126,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SiteSearch, {
                        className: "hidden flex-1 xl:block"
                    }, void 0, false, {
                        fileName: "[project]/components/home-navbar.tsx",
                        lineNumber: 138,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": "Navigation principale",
                        className: "hidden flex-1 items-center justify-end gap-5 text-sm font-medium text-slate-600 lg:flex xl:flex-none",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "group relative -my-3 py-3 after:absolute after:left-0 after:top-full after:h-4 after:w-full after:content-['']",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        "aria-haspopup": "true",
                                        className: "flex items-center gap-1 rounded-full px-1 py-2 transition hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-950",
                                        children: [
                                            "Services",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                className: "h-4 w-4 transition duration-300 group-hover:rotate-180 group-focus-within:rotate-180"
                                            }, void 0, false, {
                                                fileName: "[project]/components/home-navbar.tsx",
                                                lineNumber: 151,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/home-navbar.tsx",
                                        lineNumber: 145,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "invisible absolute left-1/2 top-[calc(100%-0.25rem)] z-50 w-[26rem] -translate-x-1/2 translate-y-3 rounded-3xl border border-blue-100 bg-white p-3 opacity-0 shadow-2xl shadow-blue-950/10 transition duration-200 group-hover:visible group-hover:translate-y-1 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-1 group-focus-within:opacity-100",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid gap-2",
                                            children: serviceMenuItems.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: item.href,
                                                    className: "flex items-start gap-3 rounded-2xl p-3 transition hover:bg-blue-50 focus-visible:bg-blue-50 focus-visible:outline-none",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-blue-950 text-white",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(item.icon, {
                                                                className: "h-5 w-5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/home-navbar.tsx",
                                                                lineNumber: 163,
                                                                columnNumber: 23
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/home-navbar.tsx",
                                                            lineNumber: 162,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "block font-black text-blue-950",
                                                                    children: item.label
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/home-navbar.tsx",
                                                                    lineNumber: 166,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "mt-1 block text-xs leading-5 text-slate-500",
                                                                    children: item.description
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/home-navbar.tsx",
                                                                    lineNumber: 169,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/home-navbar.tsx",
                                                            lineNumber: 165,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, item.label, true, {
                                                    fileName: "[project]/components/home-navbar.tsx",
                                                    lineNumber: 157,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/components/home-navbar.tsx",
                                            lineNumber: 155,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/home-navbar.tsx",
                                        lineNumber: 154,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/home-navbar.tsx",
                                lineNumber: 144,
                                columnNumber: 11
                            }, this),
                            navLinks.map((param)=>{
                                let [label, href] = param;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: href,
                                    "aria-current": isActive(href) ? "page" : undefined,
                                    className: "relative transition hover:text-blue-600 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full aria-[current=page]:text-blue-700 aria-[current=page]:after:w-full",
                                    children: label
                                }, label, false, {
                                    fileName: "[project]/components/home-navbar.tsx",
                                    lineNumber: 180,
                                    columnNumber: 13
                                }, this);
                            })
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/home-navbar.tsx",
                        lineNumber: 140,
                        columnNumber: 9
                    }, this),
                    (session === null || session === void 0 ? void 0 : session.user) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$user$2d$nav$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UserNav"], {}, void 0, false, {
                        fileName: "[project]/components/home-navbar.tsx",
                        lineNumber: 192,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                        asChild: true,
                        className: "eteyelo-ui shrink-0 font-sans",
                        "aria-busy": isPending || undefined,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: SIGN_IN_HREF,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$in$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogIn$3e$__["LogIn"], {
                                    className: "size-4"
                                }, void 0, false, {
                                    fileName: "[project]/components/home-navbar.tsx",
                                    lineNumber: 200,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Se connecter"
                                }, void 0, false, {
                                    fileName: "[project]/components/home-navbar.tsx",
                                    lineNumber: 201,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/home-navbar.tsx",
                            lineNumber: 199,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/home-navbar.tsx",
                        lineNumber: 194,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>{
                            setOpen((value)=>!value);
                            setMobileServicesOpen(false);
                        },
                        className: "rounded-xl border border-blue-100 p-2 text-blue-950 transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-950 lg:hidden",
                        "aria-label": open ? "Fermer le menu" : "Ouvrir le menu",
                        "aria-expanded": open,
                        "aria-controls": "home-mobile-menu",
                        children: open ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                            className: "h-5 w-5"
                        }, void 0, false, {
                            fileName: "[project]/components/home-navbar.tsx",
                            lineNumber: 217,
                            columnNumber: 19
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                            className: "h-5 w-5"
                        }, void 0, false, {
                            fileName: "[project]/components/home-navbar.tsx",
                            lineNumber: 217,
                            columnNumber: 47
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/home-navbar.tsx",
                        lineNumber: 206,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/home-navbar.tsx",
                lineNumber: 125,
                columnNumber: 7
            }, this),
            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: "home-mobile-menu",
                className: "max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-blue-100 bg-white shadow-lg shadow-blue-950/5 lg:hidden",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-7xl space-y-2 px-4 py-4 sm:px-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SiteSearch, {
                            compact: true,
                            className: "pb-2 xl:hidden"
                        }, void 0, false, {
                            fileName: "[project]/components/home-navbar.tsx",
                            lineNumber: 227,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                            "aria-label": "Navigation mobile",
                            className: "grid gap-1",
                            children: navLinks.map((param)=>{
                                let [label, href] = param;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: href,
                                    onClick: closeMobileMenu,
                                    "aria-current": isActive(href) ? "page" : undefined,
                                    className: "".concat(mobileLinkClass, " aria-[current=page]:bg-blue-50 aria-[current=page]:text-blue-700"),
                                    children: label
                                }, label, false, {
                                    fileName: "[project]/components/home-navbar.tsx",
                                    lineNumber: 231,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/components/home-navbar.tsx",
                            lineNumber: 229,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-2xl bg-blue-50 p-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>setMobileServicesOpen((value)=>!value),
                                    "aria-expanded": mobileServicesOpen,
                                    className: "flex w-full items-center justify-between rounded-xl px-2 py-2 text-left text-sm font-black text-blue-950 transition hover:bg-white",
                                    children: [
                                        "Services",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                            className: "h-4 w-4 transition-transform duration-300 ".concat(mobileServicesOpen ? "rotate-180" : "")
                                        }, void 0, false, {
                                            fileName: "[project]/components/home-navbar.tsx",
                                            lineNumber: 251,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/home-navbar.tsx",
                                    lineNumber: 244,
                                    columnNumber: 15
                                }, this),
                                mobileServicesOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-2 grid gap-2",
                                    children: serviceMenuItems.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: item.href,
                                            onClick: closeMobileMenu,
                                            className: "flex items-center gap-3 rounded-xl bg-white p-3 text-sm transition hover:bg-blue-100",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "flex h-9 w-9 items-center justify-center rounded-xl bg-blue-950 text-white",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(item.icon, {
                                                        className: "h-4 w-4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/home-navbar.tsx",
                                                        lineNumber: 268,
                                                        columnNumber: 25
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/home-navbar.tsx",
                                                    lineNumber: 267,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-semibold text-blue-950",
                                                    children: item.label
                                                }, void 0, false, {
                                                    fileName: "[project]/components/home-navbar.tsx",
                                                    lineNumber: 270,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, item.label, true, {
                                            fileName: "[project]/components/home-navbar.tsx",
                                            lineNumber: 261,
                                            columnNumber: 21
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/components/home-navbar.tsx",
                                    lineNumber: 259,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/home-navbar.tsx",
                            lineNumber: 243,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2d$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            asChild: true,
                            className: "w-full rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700 font-semibold text-white shadow-[0_0_20px_rgba(59,130,246,.35)] hover:opacity-95",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/inscription-ecole",
                                onClick: closeMobileMenu,
                                children: "⚡ Inscrire une école"
                            }, void 0, false, {
                                fileName: "[project]/components/home-navbar.tsx",
                                lineNumber: 283,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/home-navbar.tsx",
                            lineNumber: 279,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/home-navbar.tsx",
                    lineNumber: 226,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/home-navbar.tsx",
                lineNumber: 222,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/home-navbar.tsx",
        lineNumber: 124,
        columnNumber: 5
    }, this);
}
_s(HomeNavbar, "RHNbJWspbC3yzRk3HDTM4haLnIs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authClient"].useSession,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c1 = HomeNavbar;
var _c, _c1;
__turbopack_context__.k.register(_c, "SiteSearch");
__turbopack_context__.k.register(_c1, "HomeNavbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/layout/admin-shell.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AdminShell",
    ()=>AdminShell
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$auth$2f$session$2d$lock$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/auth/session-lock.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$home$2d$navbar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/home-navbar.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
/** Routes métier d'une branche (hors new / edit / enter). */ const BRANCH_WORKSPACE_SEGMENT = /^\/admin\/organizations\/[^/]+\/branches\/(?!new(?:\/|$)|edit(?:\/|$)|enter(?:\/|$))[^/]+/;
function AdminShell(param) {
    let { children } = param;
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const isBranchWorkspaceRoute = BRANCH_WORKSPACE_SEGMENT.test(pathname);
    if (isBranchWorkspaceRoute) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-dvh overflow-hidden bg-background text-foreground",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$auth$2f$session$2d$lock$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SessionLock"], {}, void 0, false, {
                    fileName: "[project]/components/layout/admin-shell.tsx",
                    lineNumber: 20,
                    columnNumber: 9
                }, this),
                children
            ]
        }, void 0, true, {
            fileName: "[project]/components/layout/admin-shell.tsx",
            lineNumber: 19,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex min-h-screen flex-col bg-muted/60 text-foreground",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$auth$2f$session$2d$lock$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SessionLock"], {}, void 0, false, {
                fileName: "[project]/components/layout/admin-shell.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-primary text-white",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto grid max-w-7xl grid-cols-3 items-center gap-2 px-3 py-2 text-[10px] sm:px-6 sm:text-xs",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-left",
                            children: "🇨🇩 Marketing scolaire"
                        }, void 0, false, {
                            fileName: "[project]/components/layout/admin-shell.tsx",
                            lineNumber: 31,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-center",
                            children: "🏫 Écoles, instituts & universités"
                        }, void 0, false, {
                            fileName: "[project]/components/layout/admin-shell.tsx",
                            lineNumber: 32,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-right",
                            children: "📊 Résultats en ligne"
                        }, void 0, false, {
                            fileName: "[project]/components/layout/admin-shell.tsx",
                            lineNumber: 33,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/layout/admin-shell.tsx",
                    lineNumber: 30,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/layout/admin-shell.tsx",
                lineNumber: 29,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$home$2d$navbar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HomeNavbar"], {}, void 0, false, {
                fileName: "[project]/components/layout/admin-shell.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "flex-1 overflow-y-auto",
                children: children
            }, void 0, false, {
                fileName: "[project]/components/layout/admin-shell.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/layout/admin-shell.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
_s(AdminShell, "xbyQPtUVMO7MNj7WjJlpdWqRcTo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = AdminShell;
var _c;
__turbopack_context__.k.register(_c, "AdminShell");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/layout/eteyelo-ui-scope.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EteyeloUiScope",
    ()=>EteyeloUiScope
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function EteyeloUiScope(param) {
    let { children } = param;
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EteyeloUiScope.useEffect": ()=>{
            const html = document.documentElement;
            html.classList.add("eteyelo-ui");
            return ({
                "EteyeloUiScope.useEffect": ()=>html.classList.remove("eteyelo-ui")
            })["EteyeloUiScope.useEffect"];
        }
    }["EteyeloUiScope.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "eteyelo-ui contents font-sans",
        children: children
    }, void 0, false, {
        fileName: "[project]/components/layout/eteyelo-ui-scope.tsx",
        lineNumber: 21,
        columnNumber: 10
    }, this);
}
_s(EteyeloUiScope, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = EteyeloUiScope;
var _c;
__turbopack_context__.k.register(_c, "EteyeloUiScope");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/auth/data:d72ec9 [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"607bc9df5b174997fe9c3cd3e9b79868ea47f679ca":"getMyActiveTemporaryGrantsAction"},"lib/auth/temporary-grants.action.ts",""] */ __turbopack_context__.s([
    "getMyActiveTemporaryGrantsAction",
    ()=>getMyActiveTemporaryGrantsAction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var getMyActiveTemporaryGrantsAction = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("607bc9df5b174997fe9c3cd3e9b79868ea47f679ca", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "getMyActiveTemporaryGrantsAction"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vdGVtcG9yYXJ5LWdyYW50cy5hY3Rpb24udHMiXSwic291cmNlc0NvbnRlbnQiOlsiXCJ1c2Ugc2VydmVyXCI7XG5cbmltcG9ydCB7IGdldE9yZ2FuaXphdGlvbkF1dGhDb250ZXh0IH0gZnJvbSBcIkAvbGliL2F1dGgvcmVxdWlyZS1vcmdhbml6YXRpb24tcGVybWlzc2lvblwiO1xuaW1wb3J0IHsgZ2V0U2lkZWJhclBlcm1pc3Npb25GbGFnc0FjdGlvbiB9IGZyb20gXCJAL2xpYi9hdXRoL3NpZGViYXItcGVybWlzc2lvbi1mbGFncy5hY3Rpb25cIjtcbmltcG9ydCB7XG4gIGlzR3JhbnRlZFdvcmtzcGFjZVBhZ2UsXG4gIHBhZ2VTdGlsbEFsbG93ZWRBZnRlckdyYW50RXhwaXJ5LFxuICBwYXJzZUJyYW5jaFdvcmtzcGFjZVBhdGgsXG59IGZyb20gXCJAL2xpYi9hdXRoL3RlbXBvcmFyeS1wcml2aWxlZ2Utc2Vzc2lvblwiO1xuaW1wb3J0IHsgZ2V0VXNlckFjdGl2ZVRlbXBvcmFyeUdyYW50cyB9IGZyb20gXCJAL2xpYi9hdXRoL3RlbXBvcmFyeS1wcml2aWxlZ2VcIjtcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldE15QWN0aXZlVGVtcG9yYXJ5R3JhbnRzQWN0aW9uKFxuICBvcmdhbml6YXRpb25JZD86IHN0cmluZyxcbiAgYnJhbmNoSWQ/OiBzdHJpbmcgfCBudWxsLFxuKSB7XG4gIGNvbnN0IGNvbnRleHQgPSBhd2FpdCBnZXRPcmdhbml6YXRpb25BdXRoQ29udGV4dCgpO1xuICBpZiAoIWNvbnRleHQpIHtcbiAgICByZXR1cm4geyBvazogZmFsc2UgYXMgY29uc3QsIGdyYW50czogW10gfTtcbiAgfVxuXG4gIHRyeSB7XG4gICAgY29uc3QgZ3JhbnRzID0gYXdhaXQgZ2V0VXNlckFjdGl2ZVRlbXBvcmFyeUdyYW50cyhcbiAgICAgIGNvbnRleHQudXNlcklkLFxuICAgICAgb3JnYW5pemF0aW9uSWQsXG4gICAgICBicmFuY2hJZCA/P1xuICAgICAgICBjb250ZXh0LnNlc3Npb24/LmJyYW5jaD8uaWQgPz9cbiAgICAgICAgY29udGV4dC5zZXNzaW9uPy5zZXNzaW9uPy5hY3RpdmVCcmFuY2hJZCA/P1xuICAgICAgICBudWxsLFxuICAgICk7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUgYXMgY29uc3QsIGdyYW50cyB9O1xuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGNvbnNvbGUuZXJyb3IoXCJFcnJldXIgY2hhcmdlbWVudCBtZXMgcHJpdmlsw6hnZXMgdGVtcG9yYWlyZXM6XCIsIGVycm9yKTtcbiAgICByZXR1cm4geyBvazogZmFsc2UgYXMgY29uc3QsIGdyYW50czogW10gfTtcbiAgfVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2hvdWxkTGVhdmVQYWdlQWZ0ZXJHcmFudEV4cGlyeUFjdGlvbihwYXRobmFtZTogc3RyaW5nKSB7XG4gIGNvbnN0IHBhcnNlZCA9IHBhcnNlQnJhbmNoV29ya3NwYWNlUGF0aChwYXRobmFtZSk7XG4gIGlmICghcGFyc2VkKSB7XG4gICAgcmV0dXJuIHsgbGVhdmU6IGZhbHNlLCBkYXNoYm9hcmRIcmVmOiBudWxsIGFzIHN0cmluZyB8IG51bGwgfTtcbiAgfVxuXG4gIGlmIChwYXJzZWQuaXNEYXNoYm9hcmQpIHtcbiAgICByZXR1cm4geyBsZWF2ZTogZmFsc2UsIGRhc2hib2FyZEhyZWY6IHBhcnNlZC5kYXNoYm9hcmRIcmVmIH07XG4gIH1cblxuICB0cnkge1xuICAgIGNvbnN0IGZsYWdzID0gYXdhaXQgZ2V0U2lkZWJhclBlcm1pc3Npb25GbGFnc0FjdGlvbih7XG4gICAgICBvcmdhbml6YXRpb25JZDogcGFyc2VkLm9yZ2FuaXphdGlvbklkLFxuICAgICAgYnJhbmNoSWQ6IHBhcnNlZC5icmFuY2hJZCxcbiAgICB9KTtcbiAgICByZXR1cm4ge1xuICAgICAgbGVhdmU6ICFwYWdlU3RpbGxBbGxvd2VkQWZ0ZXJHcmFudEV4cGlyeShwYXJzZWQsIGZsYWdzKSxcbiAgICAgIGRhc2hib2FyZEhyZWY6IHBhcnNlZC5kYXNoYm9hcmRIcmVmLFxuICAgIH07XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB7XG4gICAgICBsZWF2ZTogaXNHcmFudGVkV29ya3NwYWNlUGFnZShwYXJzZWQpLFxuICAgICAgZGFzaGJvYXJkSHJlZjogcGFyc2VkLmRhc2hib2FyZEhyZWYsXG4gICAgfTtcbiAgfVxufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI2VEFXc0IifQ==
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/auth/data:5daac3 [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"40ad7a8f4a46963db695f7c3be6b6d44613e1c2146":"shouldLeavePageAfterGrantExpiryAction"},"lib/auth/temporary-grants.action.ts",""] */ __turbopack_context__.s([
    "shouldLeavePageAfterGrantExpiryAction",
    ()=>shouldLeavePageAfterGrantExpiryAction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var shouldLeavePageAfterGrantExpiryAction = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("40ad7a8f4a46963db695f7c3be6b6d44613e1c2146", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "shouldLeavePageAfterGrantExpiryAction"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vdGVtcG9yYXJ5LWdyYW50cy5hY3Rpb24udHMiXSwic291cmNlc0NvbnRlbnQiOlsiXCJ1c2Ugc2VydmVyXCI7XG5cbmltcG9ydCB7IGdldE9yZ2FuaXphdGlvbkF1dGhDb250ZXh0IH0gZnJvbSBcIkAvbGliL2F1dGgvcmVxdWlyZS1vcmdhbml6YXRpb24tcGVybWlzc2lvblwiO1xuaW1wb3J0IHsgZ2V0U2lkZWJhclBlcm1pc3Npb25GbGFnc0FjdGlvbiB9IGZyb20gXCJAL2xpYi9hdXRoL3NpZGViYXItcGVybWlzc2lvbi1mbGFncy5hY3Rpb25cIjtcbmltcG9ydCB7XG4gIGlzR3JhbnRlZFdvcmtzcGFjZVBhZ2UsXG4gIHBhZ2VTdGlsbEFsbG93ZWRBZnRlckdyYW50RXhwaXJ5LFxuICBwYXJzZUJyYW5jaFdvcmtzcGFjZVBhdGgsXG59IGZyb20gXCJAL2xpYi9hdXRoL3RlbXBvcmFyeS1wcml2aWxlZ2Utc2Vzc2lvblwiO1xuaW1wb3J0IHsgZ2V0VXNlckFjdGl2ZVRlbXBvcmFyeUdyYW50cyB9IGZyb20gXCJAL2xpYi9hdXRoL3RlbXBvcmFyeS1wcml2aWxlZ2VcIjtcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldE15QWN0aXZlVGVtcG9yYXJ5R3JhbnRzQWN0aW9uKFxuICBvcmdhbml6YXRpb25JZD86IHN0cmluZyxcbiAgYnJhbmNoSWQ/OiBzdHJpbmcgfCBudWxsLFxuKSB7XG4gIGNvbnN0IGNvbnRleHQgPSBhd2FpdCBnZXRPcmdhbml6YXRpb25BdXRoQ29udGV4dCgpO1xuICBpZiAoIWNvbnRleHQpIHtcbiAgICByZXR1cm4geyBvazogZmFsc2UgYXMgY29uc3QsIGdyYW50czogW10gfTtcbiAgfVxuXG4gIHRyeSB7XG4gICAgY29uc3QgZ3JhbnRzID0gYXdhaXQgZ2V0VXNlckFjdGl2ZVRlbXBvcmFyeUdyYW50cyhcbiAgICAgIGNvbnRleHQudXNlcklkLFxuICAgICAgb3JnYW5pemF0aW9uSWQsXG4gICAgICBicmFuY2hJZCA/P1xuICAgICAgICBjb250ZXh0LnNlc3Npb24/LmJyYW5jaD8uaWQgPz9cbiAgICAgICAgY29udGV4dC5zZXNzaW9uPy5zZXNzaW9uPy5hY3RpdmVCcmFuY2hJZCA/P1xuICAgICAgICBudWxsLFxuICAgICk7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUgYXMgY29uc3QsIGdyYW50cyB9O1xuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGNvbnNvbGUuZXJyb3IoXCJFcnJldXIgY2hhcmdlbWVudCBtZXMgcHJpdmlsw6hnZXMgdGVtcG9yYWlyZXM6XCIsIGVycm9yKTtcbiAgICByZXR1cm4geyBvazogZmFsc2UgYXMgY29uc3QsIGdyYW50czogW10gfTtcbiAgfVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2hvdWxkTGVhdmVQYWdlQWZ0ZXJHcmFudEV4cGlyeUFjdGlvbihwYXRobmFtZTogc3RyaW5nKSB7XG4gIGNvbnN0IHBhcnNlZCA9IHBhcnNlQnJhbmNoV29ya3NwYWNlUGF0aChwYXRobmFtZSk7XG4gIGlmICghcGFyc2VkKSB7XG4gICAgcmV0dXJuIHsgbGVhdmU6IGZhbHNlLCBkYXNoYm9hcmRIcmVmOiBudWxsIGFzIHN0cmluZyB8IG51bGwgfTtcbiAgfVxuXG4gIGlmIChwYXJzZWQuaXNEYXNoYm9hcmQpIHtcbiAgICByZXR1cm4geyBsZWF2ZTogZmFsc2UsIGRhc2hib2FyZEhyZWY6IHBhcnNlZC5kYXNoYm9hcmRIcmVmIH07XG4gIH1cblxuICB0cnkge1xuICAgIGNvbnN0IGZsYWdzID0gYXdhaXQgZ2V0U2lkZWJhclBlcm1pc3Npb25GbGFnc0FjdGlvbih7XG4gICAgICBvcmdhbml6YXRpb25JZDogcGFyc2VkLm9yZ2FuaXphdGlvbklkLFxuICAgICAgYnJhbmNoSWQ6IHBhcnNlZC5icmFuY2hJZCxcbiAgICB9KTtcbiAgICByZXR1cm4ge1xuICAgICAgbGVhdmU6ICFwYWdlU3RpbGxBbGxvd2VkQWZ0ZXJHcmFudEV4cGlyeShwYXJzZWQsIGZsYWdzKSxcbiAgICAgIGRhc2hib2FyZEhyZWY6IHBhcnNlZC5kYXNoYm9hcmRIcmVmLFxuICAgIH07XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB7XG4gICAgICBsZWF2ZTogaXNHcmFudGVkV29ya3NwYWNlUGFnZShwYXJzZWQpLFxuICAgICAgZGFzaGJvYXJkSHJlZjogcGFyc2VkLmRhc2hib2FyZEhyZWYsXG4gICAgfTtcbiAgfVxufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJrVUFvQ3NCIn0=
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/auth/temporary-grant-actions.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WRITE_ACTIONS_THAT_INCLUDE_READ",
    ()=>WRITE_ACTIONS_THAT_INCLUDE_READ,
    "expandTemporaryGrantActions",
    ()=>expandTemporaryGrantActions,
    "formatGrantPair",
    ()=>formatGrantPair,
    "grantActionIncludesRead",
    ()=>grantActionIncludesRead,
    "grantBranchScopesOverlap",
    ()=>grantBranchScopesOverlap,
    "grantMatchesPermission",
    ()=>grantMatchesPermission,
    "grantsAllowWrite",
    ()=>grantsAllowWrite,
    "grantsCoverBranchArea",
    ()=>grantsCoverBranchArea,
    "isSameGrantPair",
    ()=>isSameGrantPair,
    "normalizeSelectedGrantActions",
    ()=>normalizeSelectedGrantActions,
    "splitGrantPairsByActiveDuplicates",
    ()=>splitGrantPairsByActiveDuplicates,
    "writeActionIncludesRead",
    ()=>writeActionIncludesRead
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/branch-area-permissions.ts [app-client] (ecmascript)");
;
const WRITE_ACTIONS_THAT_INCLUDE_READ = [
    "create",
    "update",
    "delete"
];
function writeActionIncludesRead(action) {
    return WRITE_ACTIONS_THAT_INCLUDE_READ.includes(action.toLowerCase());
}
const PAYROLL_ACTIONS_THAT_INCLUDE_READ = [
    "compute",
    "validate",
    "pay"
];
function grantActionIncludesRead(action) {
    const normalized = action.toLowerCase();
    return writeActionIncludesRead(normalized) || PAYROLL_ACTIONS_THAT_INCLUDE_READ.includes(normalized);
}
function expandTemporaryGrantActions(action) {
    const normalized = action.trim().toLowerCase() || "read";
    if (grantActionIncludesRead(normalized) && normalized !== "read") {
        return [
            normalized,
            "read"
        ];
    }
    return [
        normalized
    ];
}
function normalizeSelectedGrantActions(actions) {
    const unique = [
        ...new Set(actions.map((action)=>action.trim().toLowerCase()).filter(Boolean))
    ];
    if (unique.some((action)=>action === "*")) return [];
    const hasImpliedRead = unique.some((action)=>action !== "read" && grantActionIncludesRead(action));
    const next = hasImpliedRead ? unique.filter((action)=>action !== "read") : unique;
    return next.length ? next : [
        "read"
    ];
}
function grantMatchesPermission(grant, resource, action) {
    const matchResource = grant.resource === "*" || grant.resource.toLowerCase() === resource.toLowerCase();
    if (!matchResource) return false;
    if (grant.action === "*") return true;
    const grantAction = grant.action.toLowerCase();
    const requestedAction = action.toLowerCase();
    if (grantAction === requestedAction) return true;
    if (requestedAction === "read" && grantActionIncludesRead(grantAction)) {
        return true;
    }
    // Paiement / caisse : create / update / delete autorisent l'encaissement.
    if (requestedAction === "encaisser" && writeActionIncludesRead(grantAction) && (grant.resource === "*" || grant.resource.toLowerCase() === "finance")) {
        return true;
    }
    // Paie : un octroi d'écriture couvre calcul, validation et paiement.
    return (requestedAction === "compute" || requestedAction === "validate" || requestedAction === "pay") && writeActionIncludesRead(grantAction) && (grant.resource === "*" || grant.resource.toLowerCase() === "payroll");
}
function grantsAllowWrite(grants, resource) {
    return WRITE_ACTIONS_THAT_INCLUDE_READ.some((action)=>grants.some((grant)=>grantMatchesPermission(grant, resource, action)));
}
function grantsCoverBranchArea(grants, area) {
    const required = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GRANT_BRANCH_AREA_PERMISSION"][area];
    if (!required) return false;
    for (const [resource, actions] of Object.entries(required)){
        if (resource === "finance" && area === "finance") {
            const ok = actions.some((action)=>grants.some((grant)=>grantMatchesPermission(grant, resource, action)));
            if (!ok) return false;
            continue;
        }
        const ok = actions.every((action)=>grants.some((grant)=>grantMatchesPermission(grant, resource, action)));
        if (!ok) return false;
    }
    return true;
}
function formatGrantPair(pair) {
    return "".concat(pair.resource.trim().toLowerCase(), ":").concat(pair.action.trim().toLowerCase());
}
function isSameGrantPair(left, right) {
    return formatGrantPair(left) === formatGrantPair(right);
}
function grantBranchScopesOverlap(leftBranchId, rightBranchId) {
    const left = leftBranchId !== null && leftBranchId !== void 0 ? leftBranchId : null;
    const right = rightBranchId !== null && rightBranchId !== void 0 ? rightBranchId : null;
    if (left === right) return true;
    return left == null || right == null;
}
function splitGrantPairsByActiveDuplicates(requested, active, branchId) {
    const next = [];
    const duplicates = [];
    const seenRequested = new Set();
    for (const pair of requested){
        const key = formatGrantPair(pair);
        if (seenRequested.has(key)) {
            duplicates.push(pair);
            continue;
        }
        seenRequested.add(key);
        const alreadyActive = active.some((grant)=>isSameGrantPair(grant, pair) && grantBranchScopesOverlap(grant.branchId, branchId));
        if (alreadyActive) {
            duplicates.push(pair);
        } else {
            next.push(pair);
        }
    }
    return {
        next,
        duplicates
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/auth/temporary-privilege-session.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isGrantedWorkspacePage",
    ()=>isGrantedWorkspacePage,
    "pageStillAllowedAfterGrantExpiry",
    ()=>pageStillAllowedAfterGrantExpiry,
    "parseBranchWorkspacePath",
    ()=>parseBranchWorkspacePath
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/branch-area-permissions.ts [app-client] (ecmascript)");
;
function longestSidebarHref(segments) {
    if (segments.length === 0) return "/admin";
    const candidate = "/admin/".concat(segments.join("/"));
    const keys = Object.keys(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SIDEBAR_HREF_BRANCH_AREA"]).sort((a, b)=>b.length - a.length);
    for (const key of keys){
        if (candidate === key || candidate.startsWith("".concat(key, "/"))) {
            return key;
        }
    }
    return "/admin/".concat(segments[0]);
}
function parseBranchWorkspacePath(pathname) {
    const match = pathname.match(/^\/admin\/organizations\/([^/]+)\/branches\/([^/]+)(?:\/(.*))?$/);
    if (!match) return null;
    const organizationId = match[1];
    const branchId = match[2];
    if ([
        "new",
        "edit",
        "enter"
    ].includes(branchId)) return null;
    var _match_;
    const segments = ((_match_ = match[3]) !== null && _match_ !== void 0 ? _match_ : "").split("/").filter(Boolean);
    var _segments_;
    const first = (_segments_ = segments[0]) !== null && _segments_ !== void 0 ? _segments_ : "";
    var _segments_1;
    const settingsSegment = first === "settings" ? (_segments_1 = segments[1]) !== null && _segments_1 !== void 0 ? _segments_1 : null : null;
    return {
        organizationId,
        branchId,
        dashboardHref: "/admin/organizations/".concat(organizationId, "/branches/").concat(branchId),
        logicalHref: settingsSegment ? "/admin/settings" : first ? longestSidebarHref(segments) : "/admin",
        settingsSegment,
        isDashboard: segments.length === 0
    };
}
function isGrantedWorkspacePage(parsed) {
    if (parsed.isDashboard) return false;
    if (parsed.settingsSegment) {
        return Object.prototype.hasOwnProperty.call(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SETTINGS_HREF_BRANCH_AREA"], parsed.settingsSegment);
    }
    return Object.prototype.hasOwnProperty.call(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SIDEBAR_HREF_BRANCH_AREA"], parsed.logicalHref);
}
function pageStillAllowedAfterGrantExpiry(parsed, flags) {
    if (parsed.isDashboard) return true;
    if (parsed.settingsSegment) {
        if (Object.prototype.hasOwnProperty.call(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SETTINGS_HREF_BRANCH_AREA"], parsed.settingsSegment)) {
            return Boolean(flags.settingsReads[parsed.settingsSegment]);
        }
        return true;
    }
    if (Object.prototype.hasOwnProperty.call(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$branch$2d$area$2d$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SIDEBAR_HREF_BRANCH_AREA"], parsed.logicalHref)) {
        return !flags.hideHrefs.includes(parsed.logicalHref);
    }
    return true;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/layout/temporary-privilege-banner.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TemporaryPrivilegeBanner",
    ()=>TemporaryPrivilegeBanner
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.js [app-client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$key$2d$round$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__KeyRound$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/key-round.js [app-client] (ecmascript) <export default as KeyRound>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/sonner/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$app$2d$router$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hooks/use-app-router.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$3a$d72ec9__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/lib/auth/data:d72ec9 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$3a$5daac3__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/lib/auth/data:5daac3 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$grant$2d$actions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/temporary-grant-actions.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2d$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/temporary-privilege-session.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
const SESSION_ENDED_MESSAGE = "Votre session a pris fin.";
const POLL_MS_WITH_GRANTS = 3000;
const POLL_MS_IDLE = 10000;
function dropExpiredGrants(items) {
    const now = Date.now();
    return items.filter((grant)=>new Date(grant.expiresAt).getTime() > now);
}
function sameGrantList(current, next) {
    if (current.length !== next.length) return false;
    return current.every((grant, index)=>{
        var _next_index;
        return grant.id === ((_next_index = next[index]) === null || _next_index === void 0 ? void 0 : _next_index.id);
    });
}
function TemporaryPrivilegeBanner(param) {
    let { organizationId } = param;
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$app$2d$router$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppRouter"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const parsedPath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2d$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseBranchWorkspacePath"])(pathname);
    var _parsedPath_branchId;
    const branchId = (_parsedPath_branchId = parsedPath === null || parsedPath === void 0 ? void 0 : parsedPath.branchId) !== null && _parsedPath_branchId !== void 0 ? _parsedPath_branchId : null;
    const [grants, setGrants] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [dismissed, setDismissed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [timeLeft, setTimeLeft] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const previousGrantIdsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Set());
    const grantsHydratedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const redirectingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const pathnameRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(pathname);
    pathnameRef.current = pathname;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TemporaryPrivilegeBanner.useEffect": ()=>{
            let isMounted = true;
            grantsHydratedRef.current = false;
            redirectingRef.current = false;
            previousGrantIdsRef.current = new Set();
            setGrants([]);
            setDismissed(false);
            async function loadActiveGrants() {
                const res = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$3a$d72ec9__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["getMyActiveTemporaryGrantsAction"])(organizationId, branchId);
                if (!isMounted) return;
                if (res.ok) {
                    grantsHydratedRef.current = true;
                    const next = dropExpiredGrants(res.grants);
                    setGrants({
                        "TemporaryPrivilegeBanner.useEffect.loadActiveGrants": (current)=>sameGrantList(current, next) ? current : next
                    }["TemporaryPrivilegeBanner.useEffect.loadActiveGrants"]);
                }
            }
            void loadActiveGrants();
            const interval = setInterval(loadActiveGrants, POLL_MS_IDLE);
            const onFocus = {
                "TemporaryPrivilegeBanner.useEffect.onFocus": ()=>{
                    void loadActiveGrants();
                }
            }["TemporaryPrivilegeBanner.useEffect.onFocus"];
            const onVisibility = {
                "TemporaryPrivilegeBanner.useEffect.onVisibility": ()=>{
                    if (document.visibilityState === "visible") {
                        void loadActiveGrants();
                    }
                }
            }["TemporaryPrivilegeBanner.useEffect.onVisibility"];
            window.addEventListener("focus", onFocus);
            document.addEventListener("visibilitychange", onVisibility);
            return ({
                "TemporaryPrivilegeBanner.useEffect": ()=>{
                    isMounted = false;
                    clearInterval(interval);
                    window.removeEventListener("focus", onFocus);
                    document.removeEventListener("visibilitychange", onVisibility);
                }
            })["TemporaryPrivilegeBanner.useEffect"];
        }
    }["TemporaryPrivilegeBanner.useEffect"], [
        organizationId,
        branchId
    ]);
    const hasActiveGrants = grants.length > 0;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TemporaryPrivilegeBanner.useEffect": ()=>{
            if (!hasActiveGrants) return;
            const interval = setInterval({
                "TemporaryPrivilegeBanner.useEffect.interval": ()=>{
                    void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$3a$d72ec9__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["getMyActiveTemporaryGrantsAction"])(organizationId, branchId).then({
                        "TemporaryPrivilegeBanner.useEffect.interval": (res)=>{
                            if (!res.ok) return;
                            const next = dropExpiredGrants(res.grants);
                            setGrants({
                                "TemporaryPrivilegeBanner.useEffect.interval": (current)=>sameGrantList(current, next) ? current : next
                            }["TemporaryPrivilegeBanner.useEffect.interval"]);
                        }
                    }["TemporaryPrivilegeBanner.useEffect.interval"]);
                }
            }["TemporaryPrivilegeBanner.useEffect.interval"], POLL_MS_WITH_GRANTS);
            return ({
                "TemporaryPrivilegeBanner.useEffect": ()=>clearInterval(interval)
            })["TemporaryPrivilegeBanner.useEffect"];
        }
    }["TemporaryPrivilegeBanner.useEffect"], [
        hasActiveGrants,
        organizationId,
        branchId
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TemporaryPrivilegeBanner.useEffect": ()=>{
            if (grants.length === 0) return;
            const earliestExpire = Math.min(...grants.map({
                "TemporaryPrivilegeBanner.useEffect.earliestExpire": (grant)=>new Date(grant.expiresAt).getTime()
            }["TemporaryPrivilegeBanner.useEffect.earliestExpire"]));
            const updateTimer = {
                "TemporaryPrivilegeBanner.useEffect.updateTimer": ()=>{
                    const now = Date.now();
                    const diff = earliestExpire - now;
                    if (diff <= 0) {
                        setTimeLeft("Expiré");
                        setGrants({
                            "TemporaryPrivilegeBanner.useEffect.updateTimer": (current)=>dropExpiredGrants(current)
                        }["TemporaryPrivilegeBanner.useEffect.updateTimer"]);
                        return;
                    }
                    const minutes = Math.floor(diff / (1000 * 60));
                    const seconds = Math.floor(diff % (1000 * 60) / 1000);
                    const hours = Math.floor(minutes / 60);
                    const remMinutes = minutes % 60;
                    if (hours > 0) {
                        setTimeLeft("".concat(hours, "h ").concat(remMinutes, "m"));
                    } else {
                        setTimeLeft("".concat(remMinutes, "m ").concat(seconds, "s"));
                    }
                }
            }["TemporaryPrivilegeBanner.useEffect.updateTimer"];
            updateTimer();
            const timerInterval = setInterval(updateTimer, 1000);
            const expireTimeout = window.setTimeout({
                "TemporaryPrivilegeBanner.useEffect.expireTimeout": ()=>{
                    setGrants({
                        "TemporaryPrivilegeBanner.useEffect.expireTimeout": (current)=>dropExpiredGrants(current)
                    }["TemporaryPrivilegeBanner.useEffect.expireTimeout"]);
                }
            }["TemporaryPrivilegeBanner.useEffect.expireTimeout"], Math.max(0, earliestExpire - Date.now()) + 50);
            return ({
                "TemporaryPrivilegeBanner.useEffect": ()=>{
                    clearInterval(timerInterval);
                    window.clearTimeout(expireTimeout);
                }
            })["TemporaryPrivilegeBanner.useEffect"];
        }
    }["TemporaryPrivilegeBanner.useEffect"], [
        grants
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TemporaryPrivilegeBanner.useEffect": ()=>{
            const currentIds = new Set(grants.map({
                "TemporaryPrivilegeBanner.useEffect": (grant)=>grant.id
            }["TemporaryPrivilegeBanner.useEffect"]));
            if (!grantsHydratedRef.current) {
                previousGrantIdsRef.current = currentIds;
                return;
            }
            const previousIds = previousGrantIdsRef.current;
            previousGrantIdsRef.current = currentIds;
            const lostGrant = [
                ...previousIds
            ].some({
                "TemporaryPrivilegeBanner.useEffect.lostGrant": (id)=>!currentIds.has(id)
            }["TemporaryPrivilegeBanner.useEffect.lostGrant"]);
            if (!lostGrant || redirectingRef.current) return;
            const allGrantsGone = currentIds.size === 0;
            const currentPath = pathnameRef.current;
            const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2d$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseBranchWorkspacePath"])(currentPath);
            const notifyAndMaybeRedirect = {
                "TemporaryPrivilegeBanner.useEffect.notifyAndMaybeRedirect": async ()=>{
                    const goToDashboard = {
                        "TemporaryPrivilegeBanner.useEffect.notifyAndMaybeRedirect.goToDashboard": (dashboardHref)=>{
                            redirectingRef.current = true;
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].warning(SESSION_ENDED_MESSAGE);
                            router.replace(dashboardHref);
                            router.refresh();
                        }
                    }["TemporaryPrivilegeBanner.useEffect.notifyAndMaybeRedirect.goToDashboard"];
                    try {
                        const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$3a$5daac3__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["shouldLeavePageAfterGrantExpiryAction"])(currentPath);
                        if (result.leave && result.dashboardHref) {
                            goToDashboard(result.dashboardHref);
                            return;
                        }
                        if (!result.leave) {
                            if (allGrantsGone) __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].warning(SESSION_ENDED_MESSAGE);
                            router.refresh();
                            return;
                        }
                    } catch (e) {
                        if ((parsed === null || parsed === void 0 ? void 0 : parsed.dashboardHref) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$privilege$2d$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isGrantedWorkspacePage"])(parsed)) {
                            goToDashboard(parsed.dashboardHref);
                            return;
                        }
                        if (allGrantsGone) __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].warning(SESSION_ENDED_MESSAGE);
                    }
                }
            }["TemporaryPrivilegeBanner.useEffect.notifyAndMaybeRedirect"];
            void notifyAndMaybeRedirect();
        }
    }["TemporaryPrivilegeBanner.useEffect"], [
        grants,
        router
    ]);
    if (grants.length === 0 || dismissed) {
        return null;
    }
    const primaryGrant = grants[0];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full bg-warning/15 border-b border-warning/30 text-warning-ink px-4 py-2 text-xs sm:text-sm flex items-center justify-between shadow-xs transition-all",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2 flex-wrap",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "inline-flex items-center gap-1 font-semibold bg-warning/20 text-warning-ink px-2 py-0.5 rounded-md border border-warning/30",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$key$2d$round$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__KeyRound$3e$__["KeyRound"], {
                                className: "h-3.5 w-3.5"
                            }, void 0, false, {
                                fileName: "[project]/components/layout/temporary-privilege-banner.tsx",
                                lineNumber: 218,
                                columnNumber: 11
                            }, this),
                            " Privilège Temporaire Actif"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/layout/temporary-privilege-banner.tsx",
                        lineNumber: 217,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            "Accès accordé à",
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                className: "font-mono",
                                children: [
                                    primaryGrant.resource,
                                    ":",
                                    primaryGrant.action,
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$temporary$2d$grant$2d$actions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["writeActionIncludesRead"])(primaryGrant.action) ? " + lecture" : ""
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/layout/temporary-privilege-banner.tsx",
                                lineNumber: 222,
                                columnNumber: 11
                            }, this),
                            " ",
                            "(",
                            primaryGrant.reason,
                            ")"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/layout/temporary-privilege-banner.tsx",
                        lineNumber: 220,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/layout/temporary-privilege-banner.tsx",
                lineNumber: 216,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-3 shrink-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1 font-mono font-medium text-warning-ink bg-warning/20 px-2 py-0.5 rounded",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                className: "h-3.5 w-3.5 animate-pulse"
                            }, void 0, false, {
                                fileName: "[project]/components/layout/temporary-privilege-banner.tsx",
                                lineNumber: 234,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: timeLeft
                            }, void 0, false, {
                                fileName: "[project]/components/layout/temporary-privilege-banner.tsx",
                                lineNumber: 235,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/layout/temporary-privilege-banner.tsx",
                        lineNumber: 233,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setDismissed(true),
                        className: "text-warning-ink hover:text-warning-ink dark:hover:text-white p-0.5 rounded transition-colors",
                        title: "Masquer le bandeau",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/components/layout/temporary-privilege-banner.tsx",
                            lineNumber: 243,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/layout/temporary-privilege-banner.tsx",
                        lineNumber: 238,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/layout/temporary-privilege-banner.tsx",
                lineNumber: 232,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/layout/temporary-privilege-banner.tsx",
        lineNumber: 215,
        columnNumber: 5
    }, this);
}
_s(TemporaryPrivilegeBanner, "6qi8IuSHJh07AgwbVnRBYkCQEjA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$app$2d$router$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = TemporaryPrivilegeBanner;
var _c;
__turbopack_context__.k.register(_c, "TemporaryPrivilegeBanner");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_8ab96abf._.js.map