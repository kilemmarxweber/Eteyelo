(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/user-locale.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LOCALE_OPTIONS",
    ()=>LOCALE_OPTIONS,
    "USER_LOCALE_COOKIE",
    ()=>USER_LOCALE_COOKIE,
    "USER_LOCALE_VALUES",
    ()=>USER_LOCALE_VALUES,
    "intlLocaleFromUserLocale",
    ()=>intlLocaleFromUserLocale,
    "isUserLocale",
    ()=>isUserLocale,
    "normalizeUserLocale",
    ()=>normalizeUserLocale,
    "readLocaleFromDocumentCookie",
    ()=>readLocaleFromDocumentCookie,
    "readUserLocalePreference",
    ()=>readUserLocalePreference,
    "userLocaleStorageKey",
    ()=>userLocaleStorageKey,
    "writeLocaleCookie",
    ()=>writeLocaleCookie,
    "writeUserLocalePreference",
    ()=>writeUserLocalePreference
]);
const USER_LOCALE_VALUES = [
    "fr",
    "en",
    "pt"
];
const USER_LOCALE_COOKIE = "eteyelo-locale";
const LOCALE_OPTIONS = [
    {
        value: "fr",
        label: "Français",
        nativeLabel: "Français"
    },
    {
        value: "en",
        label: "English",
        nativeLabel: "English"
    },
    {
        value: "pt",
        label: "Português (Portugal)",
        nativeLabel: "Português (Portugal)"
    }
];
function isUserLocale(value) {
    return typeof value === "string" && USER_LOCALE_VALUES.includes(value);
}
function normalizeUserLocale(value) {
    if (typeof value !== "string") return "fr";
    const base = value.trim().toLowerCase().split("-")[0];
    if (base === "pt") return "pt";
    if (base === "en") return "en";
    if (base === "fr") return "fr";
    return "fr";
}
function intlLocaleFromUserLocale(locale) {
    if (locale === "en") return "en-GB";
    if (locale === "pt") return "pt-PT";
    return "fr-FR";
}
function userLocaleStorageKey(userId) {
    return "eteyelo-locale-".concat(userId);
}
function readLocaleFromDocumentCookie() {
    if (typeof document === "undefined") return null;
    const match = document.cookie.split("; ").find((row)=>row.startsWith("".concat(USER_LOCALE_COOKIE, "=")));
    if (!match) return null;
    var _match_split_;
    return normalizeUserLocale(decodeURIComponent((_match_split_ = match.split("=")[1]) !== null && _match_split_ !== void 0 ? _match_split_ : ""));
}
function writeLocaleCookie(locale) {
    if (typeof document === "undefined") return;
    const maxAge = 60 * 60 * 24 * 365;
    document.cookie = "".concat(USER_LOCALE_COOKIE, "=").concat(encodeURIComponent(locale), "; path=/; max-age=").concat(maxAge, "; samesite=lax");
}
function readUserLocalePreference(userId) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    if (userId) {
        const scoped = localStorage.getItem(userLocaleStorageKey(userId));
        if (isUserLocale(scoped)) return scoped;
    }
    const cookie = readLocaleFromDocumentCookie();
    if (cookie) return cookie;
    // Compat ancienne clé globale
    const legacy = localStorage.getItem("Kalasa-locale");
    return normalizeUserLocale(legacy);
}
function writeUserLocalePreference(locale, userId) {
    writeLocaleCookie(locale);
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    if (userId) {
        localStorage.setItem(userLocaleStorageKey(userId), locale);
    }
    // Compat ancienne clé
    localStorage.setItem("Kalasa-locale", locale);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/app-intl-provider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AppIntlProvider",
    ()=>AppIntlProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$shared$2f$NextIntlClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__NextIntlClientProvider$3e$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/shared/NextIntlClientProvider.js [app-client] (ecmascript) <export default as NextIntlClientProvider>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$locale$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/user-locale.ts [app-client] (ecmascript)");
"use client";
;
;
;
function AppIntlProvider(param) {
    let { locale, messages, children } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$shared$2f$NextIntlClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__NextIntlClientProvider$3e$__["NextIntlClientProvider"], {
        locale: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$user$2d$locale$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["intlLocaleFromUserLocale"])(locale),
        messages: messages,
        timeZone: "Africa/Kinshasa",
        onError: (error)=>{
            if (error.code === "MISSING_MESSAGE") return;
            console.error(error);
        },
        getMessageFallback: (param)=>{
            let { key } = param;
            var _key_split_pop;
            return (_key_split_pop = key.split(".").pop()) !== null && _key_split_pop !== void 0 ? _key_split_pop : key;
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/components/app-intl-provider.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
_c = AppIntlProvider;
var _c;
__turbopack_context__.k.register(_c, "AppIntlProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/app-loading-provider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AppLoadingProvider",
    ()=>AppLoadingProvider,
    "useAppLoading",
    ()=>useAppLoading
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const noop = ()=>{};
const FALLBACK_APP_LOADING = {
    isLoading: false,
    startLoading: noop,
    stopLoading: noop,
    startNavigationLoading: noop,
    resetLoading: noop,
    withLoading: async (fn)=>fn()
};
const AppLoadingContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(FALLBACK_APP_LOADING);
_c = AppLoadingContext;
const MAX_LOADER_MS = 12_000;
const MUTATING_METHODS = new Set([
    "POST",
    "PUT",
    "PATCH",
    "DELETE"
]);
function resolveRequestUrl(input) {
    if (typeof input === "string") return input;
    if (input instanceof URL) return input.href;
    return input.url;
}
function resolveRequestMethod(init, input) {
    if (init === null || init === void 0 ? void 0 : init.method) return init.method.toUpperCase();
    if (input instanceof Request) return input.method.toUpperCase();
    return "GET";
}
function resolveRequestPathname(input) {
    try {
        return new URL(resolveRequestUrl(input), window.location.origin).pathname;
    } catch (e) {
        return null;
    }
}
function readHeaders(init, input) {
    const headers = new Headers(init === null || init === void 0 ? void 0 : init.headers);
    if (input instanceof Request) {
        input.headers.forEach((value, key)=>{
            headers.set(key, value);
        });
    }
    return headers;
}
function shouldTrackFetch(input, init) {
    const headers = readHeaders(init, input);
    if (headers.has("Next-Action") || headers.has("next-action")) {
        return true;
    }
    const method = resolveRequestMethod(init, input);
    if (!MUTATING_METHODS.has(method)) return false;
    const pathname = resolveRequestPathname(input);
    if (!pathname) return false;
    return pathname.startsWith("/api/") || pathname.startsWith("/apis/");
}
function AppLoadingProvider(param) {
    let { children } = param;
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const [pendingCount, setPendingCount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const pendingCountRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const navigationCountRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const flushScheduledRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const safetyTimerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const flushPendingCount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppLoadingProvider.useCallback[flushPendingCount]": ()=>{
            if (flushScheduledRef.current) return;
            flushScheduledRef.current = true;
            queueMicrotask({
                "AppLoadingProvider.useCallback[flushPendingCount]": ()=>{
                    flushScheduledRef.current = false;
                    const next = pendingCountRef.current;
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["startTransition"])({
                        "AppLoadingProvider.useCallback[flushPendingCount]": ()=>{
                            setPendingCount(next);
                        }
                    }["AppLoadingProvider.useCallback[flushPendingCount]"]);
                }
            }["AppLoadingProvider.useCallback[flushPendingCount]"]);
        }
    }["AppLoadingProvider.useCallback[flushPendingCount]"], []);
    const clearSafetyTimer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppLoadingProvider.useCallback[clearSafetyTimer]": ()=>{
            if (safetyTimerRef.current !== null) {
                window.clearTimeout(safetyTimerRef.current);
                safetyTimerRef.current = null;
            }
        }
    }["AppLoadingProvider.useCallback[clearSafetyTimer]"], []);
    const scheduleSafetyReset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppLoadingProvider.useCallback[scheduleSafetyReset]": ()=>{
            clearSafetyTimer();
            if (pendingCountRef.current <= 0) return;
            safetyTimerRef.current = window.setTimeout({
                "AppLoadingProvider.useCallback[scheduleSafetyReset]": ()=>{
                    pendingCountRef.current = 0;
                    navigationCountRef.current = 0;
                    flushPendingCount();
                    safetyTimerRef.current = null;
                }
            }["AppLoadingProvider.useCallback[scheduleSafetyReset]"], MAX_LOADER_MS);
        }
    }["AppLoadingProvider.useCallback[scheduleSafetyReset]"], [
        clearSafetyTimer,
        flushPendingCount
    ]);
    const resetLoading = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppLoadingProvider.useCallback[resetLoading]": ()=>{
            pendingCountRef.current = 0;
            navigationCountRef.current = 0;
            clearSafetyTimer();
            flushPendingCount();
        }
    }["AppLoadingProvider.useCallback[resetLoading]"], [
        clearSafetyTimer,
        flushPendingCount
    ]);
    const startLoading = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppLoadingProvider.useCallback[startLoading]": ()=>{
            pendingCountRef.current += 1;
            flushPendingCount();
            scheduleSafetyReset();
        // Pas de RouteChangeLoader ici : réservé à la navigation réelle.
        // Sinon chaque server action fait « recharger » la page.
        }
    }["AppLoadingProvider.useCallback[startLoading]"], [
        flushPendingCount,
        scheduleSafetyReset
    ]);
    const stopLoading = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppLoadingProvider.useCallback[stopLoading]": ()=>{
            pendingCountRef.current = Math.max(0, pendingCountRef.current - 1);
            flushPendingCount();
            if (pendingCountRef.current <= 0) {
                clearSafetyTimer();
            }
        }
    }["AppLoadingProvider.useCallback[stopLoading]"], [
        clearSafetyTimer,
        flushPendingCount
    ]);
    const startNavigationLoading = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppLoadingProvider.useCallback[startNavigationLoading]": ()=>{
            navigationCountRef.current += 1;
            pendingCountRef.current += 1;
            flushPendingCount();
            scheduleSafetyReset();
        }
    }["AppLoadingProvider.useCallback[startNavigationLoading]"], [
        flushPendingCount,
        scheduleSafetyReset
    ]);
    const finishNavigation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppLoadingProvider.useCallback[finishNavigation]": ()=>{
            if (navigationCountRef.current <= 0) return;
            pendingCountRef.current = Math.max(0, pendingCountRef.current - navigationCountRef.current);
            navigationCountRef.current = 0;
            flushPendingCount();
            if (pendingCountRef.current <= 0) {
                clearSafetyTimer();
            }
        }
    }["AppLoadingProvider.useCallback[finishNavigation]"], [
        clearSafetyTimer,
        flushPendingCount
    ]);
    const withLoading = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppLoadingProvider.useCallback[withLoading]": async (fn)=>{
            startLoading();
            try {
                return await fn();
            } finally{
                stopLoading();
            }
        }
    }["AppLoadingProvider.useCallback[withLoading]"], [
        startLoading,
        stopLoading
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AppLoadingProvider.useEffect": ()=>{
            finishNavigation();
        }
    }["AppLoadingProvider.useEffect"], [
        pathname,
        finishNavigation
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AppLoadingProvider.useEffect": ()=>{
            const resetOnLeave = {
                "AppLoadingProvider.useEffect.resetOnLeave": ()=>resetLoading()
            }["AppLoadingProvider.useEffect.resetOnLeave"];
            window.addEventListener("pagehide", resetOnLeave);
            return ({
                "AppLoadingProvider.useEffect": ()=>window.removeEventListener("pagehide", resetOnLeave)
            })["AppLoadingProvider.useEffect"];
        }
    }["AppLoadingProvider.useEffect"], [
        resetLoading
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AppLoadingProvider.useEffect": ()=>{
            const originalFetch = window.fetch.bind(window);
            window.fetch = ({
                "AppLoadingProvider.useEffect": async (input, init)=>{
                    const shouldTrack = shouldTrackFetch(input, init);
                    if (shouldTrack) startLoading();
                    try {
                        return await originalFetch(input, init);
                    } finally{
                        if (shouldTrack) stopLoading();
                    }
                }
            })["AppLoadingProvider.useEffect"];
            return ({
                "AppLoadingProvider.useEffect": ()=>{
                    window.fetch = originalFetch;
                    clearSafetyTimer();
                }
            })["AppLoadingProvider.useEffect"];
        }
    }["AppLoadingProvider.useEffect"], [
        startLoading,
        stopLoading,
        clearSafetyTimer
    ]);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AppLoadingProvider.useMemo[value]": ()=>({
                isLoading: pendingCount > 0,
                startLoading,
                stopLoading,
                startNavigationLoading,
                resetLoading,
                withLoading
            })
    }["AppLoadingProvider.useMemo[value]"], [
        pendingCount,
        startLoading,
        stopLoading,
        startNavigationLoading,
        resetLoading,
        withLoading
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AppLoadingContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/app-loading-provider.tsx",
        lineNumber: 244,
        columnNumber: 5
    }, this);
}
_s(AppLoadingProvider, "bcH91ds4kygr6VsVHZlISGxxUWg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c1 = AppLoadingProvider;
function useAppLoading() {
    _s1();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(AppLoadingContext);
}
_s1(useAppLoading, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
var _c, _c1;
__turbopack_context__.k.register(_c, "AppLoadingContext");
__turbopack_context__.k.register(_c1, "AppLoadingProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/brand/klambocore-image.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Logo / image par défaut Klambocore (fichier dans public/uploads). */ __turbopack_context__.s([
    "KLAMBOCORE_DEFAULT_IMAGE_PATH",
    ()=>KLAMBOCORE_DEFAULT_IMAGE_PATH,
    "KLAMBOCORE_DEFAULT_IMAGE_URL",
    ()=>KLAMBOCORE_DEFAULT_IMAGE_URL,
    "KLAMBOCORE_LOGO_PATH",
    ()=>KLAMBOCORE_LOGO_PATH,
    "KLAMBOCORE_LOGO_TRANSPARENT_PATH",
    ()=>KLAMBOCORE_LOGO_TRANSPARENT_PATH,
    "KLAMBOCORE_PUBLIC_ORIGIN",
    ()=>KLAMBOCORE_PUBLIC_ORIGIN,
    "getKlambocoreEmailLogoUrl",
    ()=>getKlambocoreEmailLogoUrl,
    "resolveImageSrc",
    ()=>resolveImageSrc
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var _process_env_NEXT_PUBLIC_APP_URL, _process_env_BETTER_AUTH_URL, _process_env_NEXT_PUBLIC_BETTER_AUTH_URL;
const KLAMBOCORE_DEFAULT_IMAGE_PATH = "/uploads/klambocore.png";
const KLAMBOCORE_LOGO_PATH = "/klambocore-logo.png";
const KLAMBOCORE_LOGO_TRANSPARENT_PATH = "/klambocore-logo-transparent.png";
const KLAMBOCORE_PUBLIC_ORIGIN = ((_process_env_NEXT_PUBLIC_APP_URL = ("TURBOPACK compile-time value", "http://localhost:3017")) === null || _process_env_NEXT_PUBLIC_APP_URL === void 0 ? void 0 : _process_env_NEXT_PUBLIC_APP_URL.replace(/\/$/, "")) || ((_process_env_BETTER_AUTH_URL = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.BETTER_AUTH_URL) === null || _process_env_BETTER_AUTH_URL === void 0 ? void 0 : _process_env_BETTER_AUTH_URL.replace(/\/$/, "")) || ((_process_env_NEXT_PUBLIC_BETTER_AUTH_URL = ("TURBOPACK compile-time value", "http://localhost:3017")) === null || _process_env_NEXT_PUBLIC_BETTER_AUTH_URL === void 0 ? void 0 : _process_env_NEXT_PUBLIC_BETTER_AUTH_URL.replace(/\/$/, "")) || "https://klambocore.com";
const KLAMBOCORE_DEFAULT_IMAGE_URL = "".concat(KLAMBOCORE_PUBLIC_ORIGIN.replace(/\/$/, "")).concat(KLAMBOCORE_DEFAULT_IMAGE_PATH);
function resolveImageSrc(src) {
    let fallback = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : KLAMBOCORE_DEFAULT_IMAGE_PATH;
    if (src == null) return fallback;
    if (typeof src === "string") {
        const trimmed = src.trim();
        if (!trimmed) return fallback;
        if (trimmed.startsWith("http://") || trimmed.startsWith("https://") || trimmed.startsWith("data:") || trimmed.startsWith("/")) {
            return trimmed;
        }
        return "/uploads/".concat(trimmed);
    }
    if (Array.isArray(src) && src.length > 0) {
        return resolveImageSrc(src[0], fallback);
    }
    if (typeof src === "object" && src !== null) {
        const data = src;
        if (typeof data.logo === "string" && data.logo.trim()) {
            return resolveImageSrc(data.logo, fallback);
        }
        for (const key of [
            "ecole",
            "event",
            "gallery"
        ]){
            const list = data[key];
            if (Array.isArray(list) && list.length > 0) {
                return resolveImageSrc(String(list[0]), fallback);
            }
        }
    }
    return fallback;
}
function getKlambocoreEmailLogoUrl() {
    var _process_env_APP_LOGO_URL;
    const fromEnv = (_process_env_APP_LOGO_URL = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.APP_LOGO_URL) === null || _process_env_APP_LOGO_URL === void 0 ? void 0 : _process_env_APP_LOGO_URL.trim();
    if (!fromEnv) return KLAMBOCORE_DEFAULT_IMAGE_URL;
    if (fromEnv.startsWith("http://") || fromEnv.startsWith("https://")) {
        return fromEnv;
    }
    const path = fromEnv.startsWith("/") ? fromEnv : "/".concat(fromEnv);
    return "".concat(KLAMBOCORE_PUBLIC_ORIGIN.replace(/\/$/, "")).concat(path);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/upload-paths.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Helpers chemins/URLs uploads — utilisables client + serveur
 * (sans dépendance fs).
 */ __turbopack_context__.s([
    "cssBackgroundImage",
    ()=>cssBackgroundImage,
    "publicUploadPath",
    ()=>publicUploadPath,
    "storedUploadFileName",
    ()=>storedUploadFileName
]);
function storedUploadFileName(storedName) {
    var _storedName_trim;
    const raw = (_storedName_trim = storedName === null || storedName === void 0 ? void 0 : storedName.trim()) !== null && _storedName_trim !== void 0 ? _storedName_trim : "";
    if (!raw) return "";
    var _raw_split_;
    const withoutQuery = (_raw_split_ = raw.split("?")[0]) !== null && _raw_split_ !== void 0 ? _raw_split_ : raw;
    const normalized = withoutQuery.replace(/\\/g, "/").replace(/^https?:\/\/[^/]+/i, "");
    const stripped = normalized.replace(/^\/+/, "").replace(/^api\/uploads\//, "").replace(/^uploads\//, "");
    const parts = stripped.split("/").filter((part)=>part && part !== ".");
    if (parts.length === 0 || parts.some((part)=>part === ".." || part.includes("\0"))) {
        return "";
    }
    // Conservateur : un seul segment (basename) pour éviter les chemins douteux.
    try {
        var _parts_;
        return decodeURIComponent((_parts_ = parts[parts.length - 1]) !== null && _parts_ !== void 0 ? _parts_ : "");
    } catch (e) {
        var _parts_1;
        return (_parts_1 = parts[parts.length - 1]) !== null && _parts_1 !== void 0 ? _parts_1 : "";
    }
}
function publicUploadPath(fileName) {
    const stored = storedUploadFileName(fileName) || fileName.trim();
    if (!stored) return "";
    const urlPath = stored.replace(/\\/g, "/").replace(/^\/+/, "");
    return "/uploads/".concat(urlPath.split("/").filter(Boolean).map((part)=>{
        try {
            return encodeURIComponent(decodeURIComponent(part));
        } catch (e) {
            return encodeURIComponent(part);
        }
    }).join("/"));
}
function cssBackgroundImage(src) {
    const safe = src.replace(/\\/g, "/").replace(/'/g, "%27").replace(/"/g, "%22");
    return "url('".concat(safe, "')");
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/utils.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "adjustScheduleToCurrentWeek",
    ()=>adjustScheduleToCurrentWeek,
    "average",
    ()=>average,
    "branchImageBackgroundStyle",
    ()=>branchImageBackgroundStyle,
    "cn",
    ()=>cn,
    "firstPublicBranchPhoto",
    ()=>firstPublicBranchPhoto,
    "firstPublicSchoolPhoto",
    ()=>firstPublicSchoolPhoto,
    "getBranchImage",
    ()=>getBranchImage,
    "getPublicBranchPhotos",
    ()=>getPublicBranchPhotos,
    "normalizeError",
    ()=>normalizeError,
    "normalizeImageSrc",
    ()=>normalizeImageSrc,
    "resolveBranchCoverSrc",
    ()=>resolveBranchCoverSrc
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2f$klambocore$2d$image$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/brand/klambocore-image.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upload$2d$paths$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/upload-paths.ts [app-client] (ecmascript)");
;
;
;
;
;
function cn() {
    for(var _len = arguments.length, inputs = new Array(_len), _key = 0; _key < _len; _key++){
        inputs[_key] = arguments[_key];
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
// IT APPEARS THAT BIG CALENDAR SHOWS THE LAST WEEK WHEN THE CURRENT DAY IS A WEEKEND.
// FOR THIS REASON WE'LL GET THE LAST WEEK AS THE REFERENCE WEEK.
// IN THE TUTORIAL WE'RE TAKING THE NEXT WEEK AS THE REFERENCE WEEK.
const getLatestMonday = ()=>{
    const today = new Date();
    const dayOfWeek = today.getDay();
    const daysSinceMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
    const latestMonday = today;
    latestMonday.setDate(today.getDate() - daysSinceMonday);
    return latestMonday;
};
const adjustScheduleToCurrentWeek = (lessons)=>{
    const latestMonday = getLatestMonday();
    return lessons.map((lesson)=>{
        const lessonDayOfWeek = lesson.start.getDay();
        const daysFromMonday = lessonDayOfWeek === 0 ? 6 : lessonDayOfWeek - 1;
        const adjustedStartDate = new Date(latestMonday);
        adjustedStartDate.setDate(latestMonday.getDate() + daysFromMonday);
        adjustedStartDate.setHours(lesson.start.getHours(), lesson.start.getMinutes(), lesson.start.getSeconds());
        const adjustedEndDate = new Date(adjustedStartDate);
        adjustedEndDate.setHours(lesson.end.getHours(), lesson.end.getMinutes(), lesson.end.getSeconds());
        return {
            title: lesson.title,
            start: adjustedStartDate,
            end: adjustedEndDate
        };
    });
};
function normalizeImageSrc(src) {
    const fallback = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2f$klambocore$2d$image$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KLAMBOCORE_DEFAULT_IMAGE_PATH"];
    if (!src) return fallback;
    // Cas normal
    if (typeof src === "string") {
        const trimmed = src.trim();
        if (!trimmed) return fallback;
        if (trimmed.startsWith("http://") || trimmed.startsWith("https://") || trimmed.startsWith("data:")) {
            return trimmed;
        }
        // Déjà une URL publique /uploads/... (éventuellement encodée)
        if (trimmed.startsWith("/uploads/") || trimmed.startsWith("/api/uploads/")) {
            const fileName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upload$2d$paths$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["storedUploadFileName"])(trimmed);
            return fileName ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upload$2d$paths$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["publicUploadPath"])(fileName) : fallback;
        }
        if (trimmed.startsWith("/")) {
            return trimmed;
        }
        const fileName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upload$2d$paths$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["storedUploadFileName"])(trimmed);
        return fileName ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upload$2d$paths$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["publicUploadPath"])(fileName) : fallback;
    }
    // Si on reçoit un tableau
    if (Array.isArray(src)) {
        return normalizeImageSrc(src[0]);
    }
    // Si on reçoit un objet { logo: ... }
    if (typeof src === "object") {
        const data = src;
        if (typeof data.logo === "string") {
            return normalizeImageSrc(data.logo);
        }
        // éventuellement prendre la première image disponible
        if (Array.isArray(data.ecole) && data.ecole.length) {
            return normalizeImageSrc(data.ecole[0]);
        }
        if (Array.isArray(data.event) && data.event.length) {
            return normalizeImageSrc(data.event[0]);
        }
        if (Array.isArray(data.gallery) && data.gallery.length) {
            return normalizeImageSrc(data.gallery[0]);
        }
    }
    return fallback;
}
function normalizeError(error) {
    if (Array.isArray(error)) return undefined;
    return error;
}
function average(nums) {
    return nums.length ? +(nums.reduce((a, b)=>a + b, 0) / nums.length).toFixed(2) : 0;
}
function normalizeStoredImageList(value) {
    if (!Array.isArray(value)) return [];
    return value.flatMap((item)=>{
        if (typeof item !== "string") return [];
        const trimmed = item.trim();
        if (!trimmed) return [];
        return [
            normalizeImageSrc(trimmed)
        ];
    });
}
function getBranchImage(value) {
    const empty = {
        logo: undefined,
        ecole: [],
        event: [],
        gallery: [],
        video: []
    };
    if (!value) return empty;
    let images = value;
    if (typeof value === "string") {
        try {
            images = JSON.parse(value);
        } catch (e) {
            return empty;
        }
    }
    if (!images || typeof images !== "object") {
        return empty;
    }
    const data = images;
    const logo = typeof data.logo === "string" && data.logo.trim() ? normalizeImageSrc(data.logo) : undefined;
    return {
        logo,
        ecole: normalizeStoredImageList(data.ecole),
        event: normalizeStoredImageList(data.event),
        gallery: normalizeStoredImageList(data.gallery),
        video: normalizeStoredImageList(data.video)
    };
}
function getPublicBranchPhotos(images) {
    const seen = new Set();
    const photos = [];
    for (const src of [
        ...images.ecole,
        ...images.gallery,
        ...images.event
    ]){
        const url = src === null || src === void 0 ? void 0 : src.trim();
        if (!url) continue;
        if (images.logo && url === images.logo) continue;
        if (url === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2f$klambocore$2d$image$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KLAMBOCORE_DEFAULT_IMAGE_PATH"]) continue;
        if (seen.has(url)) continue;
        seen.add(url);
        photos.push(url);
    }
    return photos;
}
function firstPublicBranchPhoto(images) {
    return getPublicBranchPhotos(images)[0];
}
function resolveBranchCoverSrc(images) {
    return images.ecole.find((src)=>Boolean(src === null || src === void 0 ? void 0 : src.trim()) && src !== __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$brand$2f$klambocore$2d$image$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KLAMBOCORE_DEFAULT_IMAGE_PATH"]);
}
function firstPublicSchoolPhoto(school) {
    return school.ecole.find(Boolean);
}
function branchImageBackgroundStyle(src) {
    const url = src === null || src === void 0 ? void 0 : src.trim();
    if (!url) return undefined;
    return {
        backgroundImage: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upload$2d$paths$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cssBackgroundImage"])(url)
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/node/node-sync-badge.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NodeSyncBadge",
    ()=>NodeSyncBadge
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const AGENT_SILENT_MS = 3 * 60_000;
function NodeSyncBadge() {
    _s();
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NodeSyncBadge.useEffect": ()=>{
            let alive = true;
            const load = {
                "NodeSyncBadge.useEffect.load": async ()=>{
                    try {
                        const res = await fetch("/api/node/status", {
                            cache: "no-store"
                        });
                        if (res.ok && alive) setStatus(await res.json());
                    } catch (e) {
                    // serveur local redémarré : prochain essai
                    }
                }
            }["NodeSyncBadge.useEffect.load"];
            void load();
            const id = window.setInterval(load, 5_000);
            return ({
                "NodeSyncBadge.useEffect": ()=>{
                    alive = false;
                    window.clearInterval(id);
                }
            })["NodeSyncBadge.useEffect"];
        }
    }["NodeSyncBadge.useEffect"], []);
    if (!status || status.phase !== "ready") return null;
    const s = status.sync;
    const agentDown = !s || Date.now() - new Date(s.updatedAt).getTime() > AGENT_SILENT_MS;
    let text;
    let tone;
    if (agentDown) {
        text = "Synchronisation arrêtée";
        tone = "error";
    } else if (!s.connected) {
        text = s.pending > 0 ? "Hors ligne · ".concat(s.pending, " en attente") : "Hors ligne";
        tone = "warn";
    } else if (s.syncing || s.pending > 0) {
        text = s.pending > 0 ? "Synchronisation · ".concat(s.pending) : "Synchronisation";
        tone = "info";
    } else {
        text = s.realtime ? "Connecté · en direct" : "Connecté";
        tone = "ok";
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed bottom-3 left-3 z-50 print:hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: ()=>setOpen((v)=>!v),
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium shadow-sm backdrop-blur", tone === "ok" && "border-success/30 bg-success/10 text-success-ink", tone === "info" && "border-info/30 bg-info/10 text-info-ink", tone === "warn" && "border-warning/40 bg-warning/10 text-warning-ink", tone === "error" && "border-destructive/40 bg-destructive/10 text-destructive"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "size-2 rounded-full bg-current"
                    }, void 0, false, {
                        fileName: "[project]/components/node/node-sync-badge.tsx",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this),
                    text,
                    s && s.conflicts > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "opacity-80",
                        children: [
                            "· ",
                            s.conflicts,
                            " à revoir"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/node/node-sync-badge.tsx",
                        lineNumber: 84,
                        columnNumber: 33
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/components/node/node-sync-badge.tsx",
                lineNumber: 71,
                columnNumber: 7
            }, this),
            open && s ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2 w-72 rounded-lg border bg-popover p-3 text-xs text-popover-foreground shadow-md",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "font-medium",
                        children: "Serveur local"
                    }, void 0, false, {
                        fileName: "[project]/components/node/node-sync-badge.tsx",
                        lineNumber: 88,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-1 text-muted-foreground",
                        children: [
                            "Dernière synchronisation :",
                            " ",
                            s.lastSyncAt ? new Date(s.lastSyncAt).toLocaleString() : "jamais"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/node/node-sync-badge.tsx",
                        lineNumber: 89,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-muted-foreground",
                        children: [
                            "Changements en attente d'envoi : ",
                            s.pending
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/node/node-sync-badge.tsx",
                        lineNumber: 93,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-muted-foreground",
                        children: [
                            "Conflits à revoir : ",
                            s.conflicts
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/node/node-sync-badge.tsx",
                        lineNumber: 94,
                        columnNumber: 11
                    }, this),
                    s.lastError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-1 text-destructive",
                        children: s.lastError
                    }, void 0, false, {
                        fileName: "[project]/components/node/node-sync-badge.tsx",
                        lineNumber: 95,
                        columnNumber: 26
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-muted-foreground",
                        children: "Sans connexion, tout continue de fonctionner : les changements partent dès le retour du réseau."
                    }, void 0, false, {
                        fileName: "[project]/components/node/node-sync-badge.tsx",
                        lineNumber: 96,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/node/node-sync-badge.tsx",
                lineNumber: 87,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/components/node/node-sync-badge.tsx",
        lineNumber: 70,
        columnNumber: 5
    }, this);
}
_s(NodeSyncBadge, "WZoMElTCmQMCW6z2GaO+SxzmRCM=");
_c = NodeSyncBadge;
var _c;
__turbopack_context__.k.register(_c, "NodeSyncBadge");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/sonner.tsx [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Toaster",
    ()=>Toaster
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-themes/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/sonner/dist/index.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const Toaster = (param)=>{
    let { ...props } = param;
    _s();
    const { theme = "system" } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Toaster"], {
        theme: theme,
        className: "toaster group",
        toastOptions: {
            classNames: {
                toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
                description: "group-[.toast]:text-muted-foreground",
                actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
                cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
            }
        },
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/sonner.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Toaster, "EriOrahfenYKDCErPq+L6926Dw4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"]
    ];
});
_c = Toaster;
;
;
var _c;
__turbopack_context__.k.register(_c, "Toaster");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/sonner.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Toaster",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$sonner$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Toaster"],
    "toast",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$sonner$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/components/ui/sonner.tsx [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/sonner/dist/index.mjs [app-client] (ecmascript)");
}),
]);

//# sourceMappingURL=_b9fe6d49._.js.map