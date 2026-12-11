(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/layout/branch-sticky-header.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BranchStickyHeader",
    ()=>BranchStickyHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript) <locals>");
;
;
;
;
;
function BranchStickyHeader(param) {
    let { title, description, badge, actions, backHref, backLabel = "Retour", className } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("z-20 -mx-4 bg-background/95 backdrop-blur", "supports-[backdrop-filter]:bg-background/80", "md:-mx-8", // Sticky seulement desktop — mobile/tablette scrollent l’en-tête.
        "lg:sticky lg:top-0", className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "px-4 pb-2 pt-3 md:px-8 md:py-2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex min-w-0 flex-1 items-center gap-2",
                            children: [
                                backHref ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    asChild: true,
                                    size: "icon",
                                    variant: "outline",
                                    className: "size-7 shrink-0",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: backHref,
                                        "aria-label": backLabel,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                            className: "size-3.5"
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout/branch-sticky-header.tsx",
                                            lineNumber: 55,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/layout/branch-sticky-header.tsx",
                                        lineNumber: 54,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/layout/branch-sticky-header.tsx",
                                    lineNumber: 48,
                                    columnNumber: 15
                                }, this) : null,
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-w-0 flex-1 space-y-0.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex min-w-0 flex-wrap items-center gap-1.5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                    className: "truncate text-base font-bold tracking-tight text-foreground md:text-lg",
                                                    children: title
                                                }, void 0, false, {
                                                    fileName: "[project]/components/layout/branch-sticky-header.tsx",
                                                    lineNumber: 61,
                                                    columnNumber: 17
                                                }, this),
                                                badge
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/layout/branch-sticky-header.tsx",
                                            lineNumber: 60,
                                            columnNumber: 15
                                        }, this),
                                        description ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "line-clamp-2 text-xs leading-snug text-muted-foreground md:text-sm",
                                            children: description
                                        }, void 0, false, {
                                            fileName: "[project]/components/layout/branch-sticky-header.tsx",
                                            lineNumber: 67,
                                            columnNumber: 17
                                        }, this) : null
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/layout/branch-sticky-header.tsx",
                                    lineNumber: 59,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/layout/branch-sticky-header.tsx",
                            lineNumber: 46,
                            columnNumber: 11
                        }, this),
                        actions ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex shrink-0 flex-wrap items-center gap-1.5 sm:pl-2",
                            children: actions
                        }, void 0, false, {
                            fileName: "[project]/components/layout/branch-sticky-header.tsx",
                            lineNumber: 74,
                            columnNumber: 13
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/layout/branch-sticky-header.tsx",
                    lineNumber: 45,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/layout/branch-sticky-header.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-3 bg-background",
                "aria-hidden": true
            }, void 0, false, {
                fileName: "[project]/components/layout/branch-sticky-header.tsx",
                lineNumber: 80,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/layout/branch-sticky-header.tsx",
        lineNumber: 34,
        columnNumber: 5
    }, this);
}
_c = BranchStickyHeader;
var _c;
__turbopack_context__.k.register(_c, "BranchStickyHeader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/layout/branch-page-shell.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BranchPageShell",
    ()=>BranchPageShell
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$custom$2f$layout$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/custom/layout.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$branch$2d$sticky$2d$header$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout/branch-sticky-header.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript) <locals>");
;
;
;
;
function BranchPageShell(param) {
    let { title, description, badge, actions, backHref, backLabel, variant: _variant, breadcrumbs, children, className, contentClassName, fixedHeight = false, fadedBelow = false, hideHeader = false } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$custom$2f$layout$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Layout"], {
        fadedBelow: fadedBelow,
        fixedHeight: fixedHeight,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$custom$2f$layout$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LayoutBody"], {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("flex flex-col gap-0 pt-0 md:pt-0", className),
            fixedHeight: fixedHeight,
            children: [
                breadcrumbs ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "-mx-4 bg-background/95 px-4 pt-2 text-sm backdrop-blur md:-mx-8 md:px-8",
                    children: breadcrumbs
                }, void 0, false, {
                    fileName: "[project]/components/layout/branch-page-shell.tsx",
                    lineNumber: 54,
                    columnNumber: 11
                }, this) : null,
                !hideHeader && title != null ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$branch$2d$sticky$2d$header$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BranchStickyHeader"], {
                    title: title,
                    description: description,
                    badge: badge,
                    actions: actions,
                    backHref: backHref,
                    backLabel: backLabel
                }, void 0, false, {
                    fileName: "[project]/components/layout/branch-page-shell.tsx",
                    lineNumber: 59,
                    columnNumber: 11
                }, this) : null,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("min-w-0 flex-1 pb-4", hideHeader ? "pt-0" : "pt-1", fixedHeight ? "flex min-h-0 flex-col" : "space-y-6", contentClassName),
                    children: children
                }, void 0, false, {
                    fileName: "[project]/components/layout/branch-page-shell.tsx",
                    lineNumber: 68,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/layout/branch-page-shell.tsx",
            lineNumber: 49,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/layout/branch-page-shell.tsx",
        lineNumber: 48,
        columnNumber: 5
    }, this);
}
_c = BranchPageShell;
var _c;
__turbopack_context__.k.register(_c, "BranchPageShell");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/branch/branch-type-badge.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BranchTypeBadge",
    ()=>BranchTypeBadge,
    "CYCLE_BADGE_CLASS",
    ()=>CYCLE_BADGE_CLASS,
    "CycleStatChips",
    ()=>CycleStatChips,
    "EducationSystemBadge",
    ()=>EducationSystemBadge
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/academic-structure.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cycle.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/education-system.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript) <locals>");
;
;
;
;
;
;
const CYCLE_BADGE_CLASS = {
    MATERNELLE: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200",
    PRIMAIRE: "bg-info/14 text-info-ink",
    SECONDAIRE: "bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200",
    ATELIER: "bg-warning/14 text-warning-ink",
    CENTRE_FORMATION: "bg-success/14 text-success-ink",
    UNIVERSITE: "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200"
};
const EDUCATION_SYSTEM_BADGE_CLASS = {
    CONGOLAIS: "bg-info/14 text-info-ink",
    ANGOLAIS: "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-200",
    ANGLAIS: "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200"
};
function EducationSystemBadge(param) {
    let { educationSystem, className } = param;
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isEducationSystem"])(educationSystem)) return null;
    const system = educationSystem;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
        variant: "secondary",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["educationSystemLabel"])(system),
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("shrink-0 rounded-full border-0 font-semibold", EDUCATION_SYSTEM_BADGE_CLASS[system], className),
        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["educationSystemShortLabel"])(system)
    }, void 0, false, {
        fileName: "[project]/components/branch/branch-type-badge.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
_c = EducationSystemBadge;
function badgeClass(cycle, className) {
    var _CYCLE_BADGE_CLASS_cycle;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("rounded-full border-0 font-semibold", (_CYCLE_BADGE_CLASS_cycle = CYCLE_BADGE_CLASS[cycle]) !== null && _CYCLE_BADGE_CLASS_cycle !== void 0 ? _CYCLE_BADGE_CLASS_cycle : CYCLE_BADGE_CLASS[(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeBranchType"])(cycle)], className);
}
function BranchTypeBadge(param) {
    let { typebranch, cycles, className, fullLabel = false } = param;
    const resolved = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getBranchCycles"])({
        typebranch,
        cycles: Array.isArray(cycles) ? cycles.map((item)=>typeof item === "string" ? {
                cycle: item,
                isActive: true
            } : item) : undefined
    });
    if (resolved.length > 1) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "inline-flex max-w-full flex-wrap items-center gap-1",
            children: resolved.map((cycle)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                    variant: "secondary",
                    title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cycleLabel"])(cycle),
                    className: badgeClass(cycle, (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("shrink-0 whitespace-nowrap", className)),
                    children: fullLabel ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cycleLabel"])(cycle) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cycleCompactLabel"])(cycle)
                }, cycle, false, {
                    fileName: "[project]/components/branch/branch-type-badge.tsx",
                    lineNumber: 91,
                    columnNumber: 11
                }, this))
        }, void 0, false, {
            fileName: "[project]/components/branch/branch-type-badge.tsx",
            lineNumber: 89,
            columnNumber: 7
        }, this);
    }
    var _resolved_;
    const cycle = (_resolved_ = resolved[0]) !== null && _resolved_ !== void 0 ? _resolved_ : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeBranchType"])(typebranch);
    const singleLabel = fullLabel ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cycleLabel"])(cycle) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cycleCompactLabel"])(cycle);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
        variant: "secondary",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cycleLabel"])(cycle),
        className: badgeClass(cycle, (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("whitespace-nowrap", className)),
        children: singleLabel
    }, void 0, false, {
        fileName: "[project]/components/branch/branch-type-badge.tsx",
        lineNumber: 109,
        columnNumber: 5
    }, this);
}
_c1 = BranchTypeBadge;
function cycleStatShortLabel(cycle) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cycleCompactLabel"])(cycle);
}
function CycleStatChips(param) {
    let { items, compact = false, formatCount } = param;
    if (items.length < 2) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mt-2 flex flex-wrap gap-1",
        children: items.map((param)=>{
            let { cycle, count } = param;
            var _CYCLE_BADGE_CLASS_cycle;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cycleLabel"])(cycle),
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-semibold", (_CYCLE_BADGE_CLASS_cycle = CYCLE_BADGE_CLASS[cycle]) !== null && _CYCLE_BADGE_CLASS_cycle !== void 0 ? _CYCLE_BADGE_CLASS_cycle : CYCLE_BADGE_CLASS[(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$structure$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeBranchType"])(cycle)]),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: compact ? cycleStatShortLabel(cycle) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cycleLabel"])(cycle)
                    }, void 0, false, {
                        fileName: "[project]/components/branch/branch-type-badge.tsx",
                        lineNumber: 146,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "tabular-nums",
                        children: formatCount ? formatCount(count) : count
                    }, void 0, false, {
                        fileName: "[project]/components/branch/branch-type-badge.tsx",
                        lineNumber: 149,
                        columnNumber: 11
                    }, this)
                ]
            }, cycle, true, {
                fileName: "[project]/components/branch/branch-type-badge.tsx",
                lineNumber: 137,
                columnNumber: 9
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/components/branch/branch-type-badge.tsx",
        lineNumber: 135,
        columnNumber: 5
    }, this);
}
_c2 = CycleStatChips;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "EducationSystemBadge");
__turbopack_context__.k.register(_c1, "BranchTypeBadge");
__turbopack_context__.k.register(_c2, "CycleStatChips");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/branch-loading-fallback.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BranchLoadingFallback",
    ()=>BranchLoadingFallback,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/skeleton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript) <locals>");
;
;
;
function BranchLoadingFallback(param) {
    let { className, label = "Chargement" } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("flex flex-col gap-4 p-4 md:p-6", className),
        role: "status",
        "aria-live": "polite",
        "aria-label": label,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
                        className: "h-7 w-48"
                    }, void 0, false, {
                        fileName: "[project]/components/branch-loading-fallback.tsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
                        className: "h-4 w-72 max-w-full"
                    }, void 0, false, {
                        fileName: "[project]/components/branch-loading-fallback.tsx",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/branch-loading-fallback.tsx",
                lineNumber: 25,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-3 sm:grid-cols-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
                        className: "h-20 rounded-xl"
                    }, void 0, false, {
                        fileName: "[project]/components/branch-loading-fallback.tsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
                        className: "h-20 rounded-xl"
                    }, void 0, false, {
                        fileName: "[project]/components/branch-loading-fallback.tsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
                        className: "h-20 rounded-xl"
                    }, void 0, false, {
                        fileName: "[project]/components/branch-loading-fallback.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/branch-loading-fallback.tsx",
                lineNumber: 29,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
                className: "h-64 rounded-xl"
            }, void 0, false, {
                fileName: "[project]/components/branch-loading-fallback.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/branch-loading-fallback.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
_c = BranchLoadingFallback;
const __TURBOPACK__default__export__ = BranchLoadingFallback;
var _c;
__turbopack_context__.k.register(_c, "BranchLoadingFallback");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/data:99fdd9 [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"60dbfcfa0da091d5a88831869ec4ad1ae231728133":"createParentFeedback"},"app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/admin-stats.ts",""] */ __turbopack_context__.s([
    "createParentFeedback",
    ()=>createParentFeedback
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var createParentFeedback = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("60dbfcfa0da091d5a88831869ec4ad1ae231728133", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "createParentFeedback"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vYWRtaW4tc3RhdHMudHMiXSwic291cmNlc0NvbnRlbnQiOlsiXCJ1c2Ugc2VydmVyXCI7XHJcblxyXG5pbXBvcnQgeyBhdXRoIH0gZnJvbSBcIkAvbGliL2F1dGhcIjtcclxuaW1wb3J0IHtcclxuICBjYWxjdWxhdGVCdWxsZXRpblBlcmNlbnRhZ2UsXHJcbiAgc3VtQnVsbGV0aW5NYXhpbWEsXHJcbn0gZnJvbSBcIkAvbGliL2J1bGxldGluLW1heGltYVwiO1xyXG5pbXBvcnQge1xyXG4gIGdldERhc2hib2FyZERhdGFCbG9ja3MsXHJcbiAgcmVzb2x2ZURhc2hib2FyZFZhcmlhbnQsXHJcbiAgdHlwZSBEYXNoYm9hcmRWYXJpYW50LFxyXG59IGZyb20gXCJAL2xpYi9hdXRoL2Rhc2hib2FyZC12YXJpYW50XCI7XHJcbmltcG9ydCB7IGdldEJhc2VDdXJyZW5jeSB9IGZyb20gXCJAL2xpYi9leGNoYW5nZS1yYXRlXCI7XHJcbmltcG9ydCB7IHByaXNtYSB9IGZyb20gXCJAL2xpYi9wcmlzbWFcIjtcclxuaW1wb3J0IHsgc3VibWl0UGFyZW50U2F0aXNmYWN0aW9uIH0gZnJvbSBcIkAvbGliL3NhdGlzZmFjdGlvbi9wYXJlbnQtc2F0aXNmYWN0aW9uXCI7XHJcbmltcG9ydCB7IGdldENhY2hlZFNlc3Npb24gfSBmcm9tIFwiQC9saWIvYXV0aC9nZXQtc2Vzc2lvbi1jYWNoZWRcIjtcclxuaW1wb3J0IHsgY2FuQWNjZXNzQnJhbmNoQXJlYUFzeW5jIH0gZnJvbSBcIkAvbGliL2F1dGgvYXNzZXJ0LWJyYW5jaC1hcmVhLWFjY2Vzc1wiO1xyXG5pbXBvcnQgeyByZXF1aXJlQnJhbmNoQ29udGV4dCB9IGZyb20gXCJAL2xpYi9hdXRoL3JlcXVpcmUtYnJhbmNoLWNvbnRleHRcIjtcclxuaW1wb3J0IHsgaXNPcmdhbml6YXRpb25Pd25lclNlc3Npb24sIHJlc29sdmVDYXNoaWVyU2VsZlNjb3BlIH0gZnJvbSBcIkAvbGliL2F1dGgvc2Vzc2lvbi1yb2xlc1wiO1xyXG5pbXBvcnQgeyBzd2l0Y2hBY3RpdmVCcmFuY2ggfSBmcm9tIFwiQC9saWIvYXV0aC9zd2l0Y2gtYnJhbmNoXCI7XHJcbmltcG9ydCB7IGFjdGlvbiB9IGZyb20gXCJAL2xpYi96c2FcIjtcclxuaW1wb3J0IHsgRGF5IH0gZnJvbSBcIkAvcHJpc21hL2dlbmVyYXRlZC9wcmlzbWEvY2xpZW50XCI7XHJcbmltcG9ydCB7IGhlYWRlcnMgfSBmcm9tIFwibmV4dC9oZWFkZXJzXCI7XHJcbmltcG9ydCB7IHogfSBmcm9tIFwiem9kXCI7XHJcbmltcG9ydCB7XHJcbiAgY29tcHV0ZVNjb3BlZERpc2NvdW50QW1vdW50LFxyXG4gIEVNUFRZX0RJU0NPVU5ULFxyXG4gIGdldEJlc3REaXNjb3VudEluZm8sXHJcbiAgZ2V0QmVzdERpc2NvdW50SW5mb0J5UGFyZW50SWRzLFxyXG4gIHR5cGUgRGlzY291bnRJbmZvLFxyXG59IGZyb20gXCJAL2xpYi9wYXltZW50LWRpc2NvdW50XCI7XHJcbmltcG9ydCB7IGlzRnJhaXNDaGFyZ2VkT25BY2NvdW50IH0gZnJvbSBcIkAvbGliL29wdGlvbmFsLWZyYWlzXCI7XHJcbmltcG9ydCB7IGJ1aWxkU3R1ZGVudEFubm91bmNlbWVudHNEYXRhIH0gZnJvbSBcIkAvbGliL3N0dWRlbnQtYW5ub3VuY2VtZW50c1wiO1xyXG5pbXBvcnQgeyBnZXRCcmFuY2hDeWNsZXMsIGJ1aWxkRGFzaGJvYXJkQ3ljbGVTdGF0cywgbm9ybWFsaXplQ3ljbGUgfSBmcm9tIFwiQC9saWIvY3ljbGVcIjtcclxuaW1wb3J0IHtcclxuICBjYW5WaWV3QWxsRGlyZWN0b3J5VXNlcnMsXHJcbiAgY2xhc3NlQ3ljbGVXaGVyZSxcclxuICBnZXRCcmFuY2hNZW1iZXJDeWNsZXMsXHJcbiAgaXNDeWNsZUdsb2JhbFJvbGUsXHJcbiAgcmVzb2x2ZUFjY2Vzc2libGVDeWNsZXMsXHJcbn0gZnJvbSBcIkAvbGliL2F1dGgvY3ljbGUtc2NvcGVcIjtcclxuaW1wb3J0IHtcclxuICBhY3RpdmVDbGFzc2VXaGVyZSxcclxuICBhY3RpdmVTdHVkZW50RmlsdGVyLFxyXG4gIGFjdGl2ZVRlYWNoZXJQcm9maWxlRmlsdGVyLFxyXG59IGZyb20gXCJAL2xpYi9hY3RpdmUtc3RhdHVzXCI7XHJcblxyXG5jb25zdCBCUkFOQ0hfQ1lDTEVfU0VMRUNUID0ge1xyXG4gIHdoZXJlOiB7IGlzQWN0aXZlOiB0cnVlIH0sXHJcbiAgb3JkZXJCeTogeyBzb3J0T3JkZXI6IFwiYXNjXCIgYXMgY29uc3QgfSxcclxuICBzZWxlY3Q6IHsgY3ljbGU6IHRydWUsIGlzQWN0aXZlOiB0cnVlLCBzb3J0T3JkZXI6IHRydWUgfSxcclxufTtcclxuXHJcbmNvbnN0IEVNUFRZX01FVFJJQ1MgPSB7XHJcbiAgYXR0ZW5kYW5jZTogMCxcclxuICBhdHRlbmRhbmNlQ291bnQ6IDAsXHJcbiAgc3VjY2Vzc1JhdGU6IDAsXHJcbiAgYXZlcmFnZVNjb3JlOiAwLFxyXG4gIHN0dWRlbnRzQ291bnQ6IDAsXHJcbiAgcGFzc2VkQ291bnQ6IDAsXHJcbiAgc2F0aXNmYWN0aW9uOiAwLFxyXG4gIGZlZWRiYWNrQ291bnQ6IDAsXHJcbiAgcGFyZW50c0NvdW50OiAwLFxyXG4gIHJlc3BvbnNlUmF0ZTogMCxcclxufTtcclxuXHJcbmNvbnN0IEpTX0RBWV9UT19QUklTTUE6IERheVtdID0gW1xyXG4gIERheS5EaW1hbmNoZSxcclxuICBEYXkuTHVuZGksXHJcbiAgRGF5Lk1hcmRpLFxyXG4gIERheS5NZXJjcmVkaSxcclxuICBEYXkuSmV1ZGksXHJcbiAgRGF5LlZlbmRyZWRpLFxyXG4gIERheS5TYW1lZGksXHJcbl07XHJcblxyXG5mdW5jdGlvbiBmb3JtYXRQZXJzb25OYW1lKHVzZXI6IHtcclxuICBwcmVub20/OiBzdHJpbmcgfCBudWxsO1xyXG4gIG5hbWU/OiBzdHJpbmcgfCBudWxsO1xyXG4gIHBvc3Rub20/OiBzdHJpbmcgfCBudWxsO1xyXG59IHwgbnVsbCB8IHVuZGVmaW5lZCkge1xyXG4gIGlmICghdXNlcikgcmV0dXJuIFwiXCI7XHJcbiAgcmV0dXJuIFt1c2VyLnByZW5vbSwgdXNlci5uYW1lLCB1c2VyLnBvc3Rub21dXHJcbiAgICAuZmlsdGVyKEJvb2xlYW4pXHJcbiAgICAuam9pbihcIiBcIilcclxuICAgIC50cmltKCk7XHJcbn1cclxuXHJcbmNvbnN0IFNVQ0NFU1NfVEhSRVNIT0xEX1BFUkNFTlQgPSA1MDtcclxuXHJcbnR5cGUgRmljaGVOb3RlUm93ID0ge1xyXG4gIHN0dWRlbnRJZD86IHN0cmluZztcclxuICBzY29yZT86IG51bWJlciB8IG51bGw7XHJcbiAgbWF4U2NvcmU/OiBudW1iZXIgfCBudWxsO1xyXG59O1xyXG5cclxuZnVuY3Rpb24gcGFyc2VGaWNoZU5vdGVzKHJhdzogdW5rbm93bik6IEZpY2hlTm90ZVJvd1tdIHtcclxuICB0cnkge1xyXG4gICAgY29uc3Qgbm90ZXMgPVxyXG4gICAgICB0eXBlb2YgcmF3ID09PSBcInN0cmluZ1wiXHJcbiAgICAgICAgPyBKU09OLnBhcnNlKHJhdylcclxuICAgICAgICA6IEFycmF5LmlzQXJyYXkocmF3KVxyXG4gICAgICAgICAgPyByYXdcclxuICAgICAgICAgIDogW107XHJcbiAgICByZXR1cm4gQXJyYXkuaXNBcnJheShub3RlcykgPyBub3RlcyA6IFtdO1xyXG4gIH0gY2F0Y2gge1xyXG4gICAgcmV0dXJuIFtdO1xyXG4gIH1cclxufVxyXG5cclxuLyoqIE1veWVubmVzIMOpbMOodmVzID0gcG9pbnRzIC8gc29tbWUgZGVzIG1heGltYSBkZSBww6lyaW9kZSBkZSB0b3VzIGxlcyBjb3Vycy4gKi9cclxuYXN5bmMgZnVuY3Rpb24gZ2V0QnJhbmNoU3R1ZGVudEF2ZXJhZ2VzKHBhcmFtczoge1xyXG4gIGJyYW5jaElkOiBzdHJpbmc7XHJcbiAgeWVhcklkPzogc3RyaW5nO1xyXG59KTogUHJvbWlzZTxudW1iZXJbXT4ge1xyXG4gIGNvbnN0IGZpY2hlcyA9IGF3YWl0IHByaXNtYS5maWNoZS5maW5kTWFueSh7XHJcbiAgICB3aGVyZToge1xyXG4gICAgICBicmFuY2hJZDogcGFyYW1zLmJyYW5jaElkLFxyXG4gICAgICB0eXBlRmljaGU6IFwiZmljaGVDb3RlXCIsXHJcbiAgICAgIC4uLihwYXJhbXMueWVhcklkID8geyBhbm5lZUlkOiBwYXJhbXMueWVhcklkIH0gOiB7fSksXHJcbiAgICB9LFxyXG4gICAgc2VsZWN0OiB7XHJcbiAgICAgIG5vdGVzOiB0cnVlLFxyXG4gICAgICBwZXJpb2RlTmFtZTogdHJ1ZSxcclxuICAgIH0sXHJcbiAgfSk7XHJcblxyXG4gIGNvbnN0IGJ5U3R1ZGVudCA9IG5ldyBNYXA8c3RyaW5nLCB7IHNjb3JlOiBudW1iZXI7IG1heFNjb3JlczogbnVtYmVyW10gfT4oKTtcclxuXHJcbiAgZm9yIChjb25zdCBmaWNoZSBvZiBmaWNoZXMpIHtcclxuICAgIGNvbnN0IG5vdGVzID0gcGFyc2VGaWNoZU5vdGVzKGZpY2hlLm5vdGVzKTtcclxuICAgIGlmIChub3Rlcy5sZW5ndGggPT09IDApIGNvbnRpbnVlO1xyXG5cclxuICAgIGNvbnN0IGNvdXJzZVBlcmlvZE1heCA9IE1hdGgubWF4KFxyXG4gICAgICAwLFxyXG4gICAgICAuLi5ub3Rlcy5tYXAoKG5vdGUpID0+IHtcclxuICAgICAgICBjb25zdCBtYXggPSBOdW1iZXIobm90ZS5tYXhTY29yZSA/PyAwKTtcclxuICAgICAgICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKG1heCkgJiYgbWF4ID4gMCA/IG1heCA6IDA7XHJcbiAgICAgIH0pLFxyXG4gICAgKTtcclxuICAgIGlmICghKGNvdXJzZVBlcmlvZE1heCA+IDApKSBjb250aW51ZTtcclxuXHJcbiAgICBmb3IgKGNvbnN0IG5vdGUgb2Ygbm90ZXMpIHtcclxuICAgICAgaWYgKCFub3RlPy5zdHVkZW50SWQpIGNvbnRpbnVlO1xyXG4gICAgICBjb25zdCBzY29yZSA9IE51bWJlcihub3RlLnNjb3JlID8/IDApO1xyXG4gICAgICBjb25zdCBub3RlTWF4ID0gTnVtYmVyKG5vdGUubWF4U2NvcmUgPz8gMCk7XHJcbiAgICAgIGNvbnN0IG1heEZvclN0dWRlbnQgPVxyXG4gICAgICAgIE51bWJlci5pc0Zpbml0ZShub3RlTWF4KSAmJiBub3RlTWF4ID4gMCA/IG5vdGVNYXggOiBjb3Vyc2VQZXJpb2RNYXg7XHJcblxyXG4gICAgICBjb25zdCBjdXJyZW50ID0gYnlTdHVkZW50LmdldChub3RlLnN0dWRlbnRJZCkgPz8ge1xyXG4gICAgICAgIHNjb3JlOiAwLFxyXG4gICAgICAgIG1heFNjb3JlczogW10sXHJcbiAgICAgIH07XHJcbiAgICAgIGN1cnJlbnQuc2NvcmUgKz0gTnVtYmVyLmlzRmluaXRlKHNjb3JlKSA/IHNjb3JlIDogMDtcclxuICAgICAgY3VycmVudC5tYXhTY29yZXMucHVzaChtYXhGb3JTdHVkZW50KTtcclxuICAgICAgYnlTdHVkZW50LnNldChub3RlLnN0dWRlbnRJZCwgY3VycmVudCk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICBjb25zdCBhdmVyYWdlczogbnVtYmVyW10gPSBbXTtcclxuICBjb25zdCBzdHVkZW50SWRzID0gWy4uLmJ5U3R1ZGVudC5rZXlzKCldO1xyXG4gIGNvbnN0IGFjdGl2ZVN0dWRlbnRzID1cclxuICAgIHN0dWRlbnRJZHMubGVuZ3RoID09PSAwXHJcbiAgICAgID8gW11cclxuICAgICAgOiBhd2FpdCBwcmlzbWEuc3R1ZGVudC5maW5kTWFueSh7XHJcbiAgICAgICAgICB3aGVyZToge1xyXG4gICAgICAgICAgICBpZDogeyBpbjogc3R1ZGVudElkcyB9LFxyXG4gICAgICAgICAgICAuLi5hY3RpdmVTdHVkZW50RmlsdGVyKHBhcmFtcy5icmFuY2hJZCksXHJcbiAgICAgICAgICB9LFxyXG4gICAgICAgICAgc2VsZWN0OiB7IGlkOiB0cnVlIH0sXHJcbiAgICAgICAgfSk7XHJcbiAgY29uc3QgYWN0aXZlU3R1ZGVudElkcyA9IG5ldyBTZXQoYWN0aXZlU3R1ZGVudHMubWFwKChyb3cpID0+IHJvdy5pZCkpO1xyXG5cclxuICBmb3IgKGNvbnN0IFtzdHVkZW50SWQsIHRvdGFsc10gb2YgYnlTdHVkZW50KSB7XHJcbiAgICBpZiAoIWFjdGl2ZVN0dWRlbnRJZHMuaGFzKHN0dWRlbnRJZCkpIGNvbnRpbnVlO1xyXG4gICAgY29uc3QgdG90YWxNYXggPSBzdW1CdWxsZXRpbk1heGltYSh0b3RhbHMubWF4U2NvcmVzKTtcclxuICAgIGlmICghKHRvdGFsTWF4ID4gMCkpIGNvbnRpbnVlO1xyXG4gICAgYXZlcmFnZXMucHVzaChjYWxjdWxhdGVCdWxsZXRpblBlcmNlbnRhZ2UodG90YWxzLnNjb3JlLCB0b3RhbE1heCkpO1xyXG4gIH1cclxuICByZXR1cm4gYXZlcmFnZXM7XHJcbn1cclxuLy8g8J+ThSBIZWxwZXJzXHJcbmZ1bmN0aW9uIGdldE1vbnRoUmFuZ2UoZGF0ZTogRGF0ZSkge1xyXG4gIGNvbnN0IHN0YXJ0ID0gbmV3IERhdGUoRGF0ZS5VVEMoZGF0ZS5nZXRGdWxsWWVhcigpLCBkYXRlLmdldE1vbnRoKCksIDEpKTtcclxuICBjb25zdCBlbmQgPSBuZXcgRGF0ZShcclxuICAgIERhdGUuVVRDKGRhdGUuZ2V0RnVsbFllYXIoKSwgZGF0ZS5nZXRNb250aCgpICsgMSwgMCwgMjMsIDU5LCA1OSksXHJcbiAgKTtcclxuICByZXR1cm4geyBzdGFydCwgZW5kIH07XHJcbn1cclxuXHJcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBnZXRTZXNzaW9uVXNlcigpIHtcclxuICBjb25zdCByZXF1ZXN0SGVhZGVycyA9IGF3YWl0IGhlYWRlcnMoKTtcclxuICBjb25zdCBzZXNzaW9uID0gYXdhaXQgZ2V0Q2FjaGVkU2Vzc2lvbigpO1xyXG5cclxuICBpZiAoIXNlc3Npb24/LnVzZXIpIHJldHVybiBudWxsO1xyXG5cclxuICByZXR1cm4gc2Vzc2lvbi51c2VyO1xyXG59XHJcblxyXG5mdW5jdGlvbiBjYWxjUGVyY2VudGFnZShjdXJyZW50OiBudW1iZXIsIHByZXZpb3VzOiBudW1iZXIpIHtcclxuICBpZiAocHJldmlvdXMgPiAwKSB7XHJcbiAgICByZXR1cm4gTnVtYmVyKCgoKGN1cnJlbnQgLSBwcmV2aW91cykgLyBwcmV2aW91cykgKiAxMDApLnRvRml4ZWQoMCkpO1xyXG4gIH0gZWxzZSBpZiAoY3VycmVudCA+IDApIHtcclxuICAgIHJldHVybiAxMDA7XHJcbiAgfVxyXG4gIHJldHVybiAwO1xyXG59XHJcblxyXG5mdW5jdGlvbiBjYWxjUmF0ZShwYXJ0OiBudW1iZXIsIHRvdGFsOiBudW1iZXIpIHtcclxuICByZXR1cm4gdG90YWwgPiAwID8gTnVtYmVyKCgocGFydCAvIHRvdGFsKSAqIDEwMCkudG9GaXhlZCgwKSkgOiAwO1xyXG59XHJcblxyXG5mdW5jdGlvbiBhY3RpdmVFbnJvbGxtZW50V2hlcmUob3B0czoge1xyXG4gIGJyYW5jaElkOiBzdHJpbmc7XHJcbiAgY2xhc3NTY29wZTogb2JqZWN0O1xyXG4gIGNyZWF0ZWRBdEx0ZTogRGF0ZTtcclxuICBzY2hvb2xZZWFySWQ/OiBzdHJpbmc7XHJcbn0pIHtcclxuICByZXR1cm4ge1xyXG4gICAgYnJhbmNoSWQ6IG9wdHMuYnJhbmNoSWQsXHJcbiAgICBzdGF0dXNFbnJvbGxtZW50OiB0cnVlLFxyXG4gICAgY3JlYXRlZEF0OiB7IGx0ZTogb3B0cy5jcmVhdGVkQXRMdGUgfSxcclxuICAgIC4uLihvcHRzLnNjaG9vbFllYXJJZFxyXG4gICAgICA/IHsgc2Nob29sWWVhcklkOiBvcHRzLnNjaG9vbFllYXJJZCB9XHJcbiAgICAgIDogeyBzY2hvb2xZZWFyOiB7IGlzQ3VycmVudFllYXI6IHRydWUgfSB9KSxcclxuICAgIGNsYXNzZTogYWN0aXZlQ2xhc3NlV2hlcmUob3B0cy5jbGFzc1Njb3BlKSxcclxuICAgIHN0dWRlbnQ6IGFjdGl2ZVN0dWRlbnRGaWx0ZXIob3B0cy5icmFuY2hJZCksXHJcbiAgfTtcclxufVxyXG5cclxuZnVuY3Rpb24gYWN0aXZlVGVhY2hpbmdXaGVyZShvcHRzOiB7XHJcbiAgYnJhbmNoSWQ6IHN0cmluZztcclxuICBjbGFzc1Njb3BlOiBvYmplY3Q7XHJcbiAgY3JlYXRlZEF0THRlPzogRGF0ZTtcclxuICBzY2hvb2xZZWFySWQ6IHN0cmluZztcclxuICBzdGF0dXNUZWFjaGluZz86IGJvb2xlYW47XHJcbn0pIHtcclxuICByZXR1cm4ge1xyXG4gICAgc2Nob29sWWVhcklkOiBvcHRzLnNjaG9vbFllYXJJZCxcclxuICAgIGJyYW5jaElkOiBvcHRzLmJyYW5jaElkLFxyXG4gICAgLi4uKG9wdHMuc3RhdHVzVGVhY2hpbmcgIT0gbnVsbFxyXG4gICAgICA/IHsgc3RhdHVzVGVhY2hpbmc6IG9wdHMuc3RhdHVzVGVhY2hpbmcgfVxyXG4gICAgICA6IHt9KSxcclxuICAgIC4uLihvcHRzLmNyZWF0ZWRBdEx0ZSA/IHsgY3JlYXRlZEF0OiB7IGx0ZTogb3B0cy5jcmVhdGVkQXRMdGUgfSB9IDoge30pLFxyXG4gICAgY2xhc3NlOiBhY3RpdmVDbGFzc2VXaGVyZShvcHRzLmNsYXNzU2NvcGUpLFxyXG4gICAgdGVhY2hlcjogYWN0aXZlVGVhY2hlclByb2ZpbGVGaWx0ZXIsXHJcbiAgfTtcclxufVxyXG5cclxuY29uc3QgYWRtaW5TdGF0c1NjaGVtYSA9IHoub2JqZWN0KHtcclxuICBicmFuY2hJZDogei5zdHJpbmcoKSxcclxuICBvcmdhbml6YXRpb25JZDogei5zdHJpbmcoKSxcclxufSk7XHJcblxyXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZ2V0QWRtaW5TdGF0cyh7XHJcbiAgYnJhbmNoSWQsXHJcbiAgb3JnYW5pemF0aW9uSWQsXHJcbn06IHouaW5mZXI8dHlwZW9mIGFkbWluU3RhdHNTY2hlbWE+KSB7XHJcbiAgdHJ5IHtcclxuICAgIGNvbnN0IHsgc2Vzc2lvbiwgYnJhbmNoSWQ6IGFjdGl2ZUJyYW5jaElkLCB1c2VySWQgfSA9XHJcbiAgICAgIGF3YWl0IHJlcXVpcmVCcmFuY2hDb250ZXh0KCk7XHJcbiAgICBjb25zdCBibG9ja3MgPSBnZXREYXNoYm9hcmREYXRhQmxvY2tzKHJlc29sdmVEYXNoYm9hcmRWYXJpYW50KHNlc3Npb24pKTtcclxuXHJcbiAgICBpZiAoIWJsb2Nrcy5zY2hvb2xTdGF0cyB8fCBhY3RpdmVCcmFuY2hJZCAhPT0gYnJhbmNoSWQpIHtcclxuICAgICAgcmV0dXJuIHsgZXJyb3I6IFwiVU5BVVRIT1JJWkVEXCIgYXMgY29uc3QgfTtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBbb3JnTWVtYmVyLCB2aWV3ZXJCbV0gPSBhd2FpdCBQcm9taXNlLmFsbChbXHJcbiAgICAgIHByaXNtYS5tZW1iZXIuZmluZEZpcnN0KHtcclxuICAgICAgICB3aGVyZTogeyB1c2VySWQsIG9yZ2FuaXphdGlvbklkIH0sXHJcbiAgICAgICAgc2VsZWN0OiB7IHJvbGU6IHRydWUgfSxcclxuICAgICAgfSksXHJcbiAgICAgIHByaXNtYS5icmFuY2hNZW1iZXIuZmluZEZpcnN0KHtcclxuICAgICAgICB3aGVyZTogeyBicmFuY2hJZCwgbWVtYmVyOiB7IHVzZXJJZCwgb3JnYW5pemF0aW9uSWQgfSB9LFxyXG4gICAgICAgIHNlbGVjdDogeyBpZDogdHJ1ZSB9LFxyXG4gICAgICB9KSxcclxuICAgIF0pO1xyXG5cclxuICAgIC8vIENoZWYgw6ljb2xlIChwcsOpZmV0L2RpcmVjdGV1cikgOiBzdGF0cyBzYW5zIHJldmVudXMgOyBnZXN0aW9ubmFpcmUgY29uc2VydmUgbGEgZmluYW5jZS5cclxuICAgIGNvbnN0IGluY2x1ZGVSZXZlbnVlID1cclxuICAgICAgYmxvY2tzLnJldmVudWUgJiZcclxuICAgICAgKGF3YWl0IGNhbkFjY2Vzc0JyYW5jaEFyZWFBc3luYyhcclxuICAgICAgICBcImZpbmFuY2VcIixcclxuICAgICAgICBzZXNzaW9uLFxyXG4gICAgICAgIG9yZ2FuaXphdGlvbklkLFxyXG4gICAgICAgIGJyYW5jaElkLFxyXG4gICAgICApKTtcclxuICAgIGNvbnN0IG5vdyA9IG5ldyBEYXRlKCk7XHJcblxyXG4gICAgY29uc3QgeyBlbmQ6IGVuZEN1cnJlbnQgfSA9IGdldE1vbnRoUmFuZ2Uobm93KTtcclxuICAgIGNvbnN0IHsgZW5kOiBlbmRQcmV2IH0gPSBnZXRNb250aFJhbmdlKFxyXG4gICAgICBuZXcgRGF0ZShub3cuZ2V0RnVsbFllYXIoKSwgbm93LmdldE1vbnRoKCkgLSAxKSxcclxuICAgICk7XHJcblxyXG4gICAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PVxyXG4gICAgLy8gQlJBTkNIXHJcbiAgICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09XHJcbiAgICBjb25zdCBicmFuY2ggPSBhd2FpdCBwcmlzbWEuYnJhbmNoLmZpbmRGaXJzdCh7XHJcbiAgICAgIHdoZXJlOiB7XHJcbiAgICAgICAgaWQ6IGJyYW5jaElkLFxyXG4gICAgICAgIG9yZ2FuaXphdGlvbklkLFxyXG4gICAgICB9LFxyXG4gICAgICBzZWxlY3Q6IHtcclxuICAgICAgICBpZDogdHJ1ZSxcclxuICAgICAgICB0eXBlYnJhbmNoOiB0cnVlLFxyXG4gICAgICAgIGVkdWNhdGlvblN5c3RlbTogdHJ1ZSxcclxuICAgICAgICBjeWNsZXM6IEJSQU5DSF9DWUNMRV9TRUxFQ1QsXHJcbiAgICAgIH0sXHJcbiAgICB9KTtcclxuXHJcbiAgICBpZiAoIWJyYW5jaCkge1xyXG4gICAgICByZXR1cm4ge1xyXG4gICAgICAgIGVycm9yOiBcIkJyYW5jaCBub3QgZm91bmRcIixcclxuICAgICAgfTtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBicmFuY2hDeWNsZXNGb3JTY29wZSA9IGdldEJyYW5jaEN5Y2xlcyhicmFuY2gpO1xyXG4gICAgbGV0IGFjY2Vzc2libGVDeWNsZXMgPSBhd2FpdCByZXNvbHZlQWNjZXNzaWJsZUN5Y2xlcyh7XHJcbiAgICAgIGJyYW5jaElkLFxyXG4gICAgICBicmFuY2hNZW1iZXJJZDogdmlld2VyQm0/LmlkID8/IG51bGwsXHJcbiAgICAgIG9yZ1JvbGU6IG9yZ01lbWJlcj8ucm9sZSxcclxuICAgIH0pO1xyXG4gICAgaWYgKFxyXG4gICAgICAhY2FuVmlld0FsbERpcmVjdG9yeVVzZXJzKG9yZ01lbWJlcj8ucm9sZSkgJiZcclxuICAgICAgIWlzQ3ljbGVHbG9iYWxSb2xlKG9yZ01lbWJlcj8ucm9sZSlcclxuICAgICkge1xyXG4gICAgICBjb25zdCBhc3NpZ25lZCA9IHZpZXdlckJtPy5pZFxyXG4gICAgICAgID8gYXdhaXQgZ2V0QnJhbmNoTWVtYmVyQ3ljbGVzKHZpZXdlckJtLmlkKVxyXG4gICAgICAgIDogW107XHJcbiAgICAgIGFjY2Vzc2libGVDeWNsZXMgPVxyXG4gICAgICAgIGFzc2lnbmVkLmxlbmd0aCA+IDBcclxuICAgICAgICAgID8gYXNzaWduZWQuZmlsdGVyKChjeWNsZSkgPT4gYnJhbmNoQ3ljbGVzRm9yU2NvcGUuaW5jbHVkZXMoY3ljbGUpKVxyXG4gICAgICAgICAgOiBbbm9ybWFsaXplQ3ljbGUoYnJhbmNoLnR5cGVicmFuY2gpXTtcclxuICAgIH1cclxuICAgIGlmIChhY2Nlc3NpYmxlQ3ljbGVzLmxlbmd0aCA9PT0gMCkge1xyXG4gICAgICBhY2Nlc3NpYmxlQ3ljbGVzID0gW25vcm1hbGl6ZUN5Y2xlKGJyYW5jaC50eXBlYnJhbmNoKV07XHJcbiAgICB9XHJcbiAgICBjb25zdCBjbGFzc1Njb3BlID0gY2xhc3NlQ3ljbGVXaGVyZShhY2Nlc3NpYmxlQ3ljbGVzKTtcclxuICAgIC8vID09PT09PT09PT09PT09PT09PT09PT09PT1cclxuICAgIC8vIFNDSE9PTCBZRUFSXHJcbiAgICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09XHJcbiAgICBjb25zdCBjdXJyZW50WWVhciA9IGF3YWl0IHByaXNtYS5zY2hvb2xZZWFyLmZpbmRGaXJzdCh7XHJcbiAgICAgIHdoZXJlOiB7XHJcbiAgICAgICAgaXNDdXJyZW50WWVhcjogdHJ1ZSxcclxuICAgICAgICBicmFuY2hJZDogYnJhbmNoLmlkLFxyXG4gICAgICB9LFxyXG4gICAgfSk7XHJcblxyXG4gICAgaWYgKCFjdXJyZW50WWVhcikge1xyXG4gICAgICBjb25zdCBzZWxlY3RlZEV4Y2hhbmdlUmF0ZSA9IGF3YWl0IHByaXNtYS5leGNoYW5nZVJhdGUuZmluZEZpcnN0KHtcclxuICAgICAgICB3aGVyZTogeyBvcmdhbml6YXRpb25JZCwgaXNTZWxlY3RlZDogdHJ1ZSB9LFxyXG4gICAgICAgIHNlbGVjdDoge1xyXG4gICAgICAgICAgZnJvbUN1cnJlbmN5OiB0cnVlLFxyXG4gICAgICAgICAgdG9DdXJyZW5jeTogdHJ1ZSxcclxuICAgICAgICAgIGlzQWN0aXZlOiB0cnVlLFxyXG4gICAgICAgICAgaXNTZWxlY3RlZDogdHJ1ZSxcclxuICAgICAgICB9LFxyXG4gICAgICB9KTtcclxuICAgICAgY29uc3QgZXhjaGFuZ2VSYXRlcyA9IGF3YWl0IHByaXNtYS5leGNoYW5nZVJhdGUuZmluZE1hbnkoe1xyXG4gICAgICAgIHdoZXJlOiB7IG9yZ2FuaXphdGlvbklkLCBpc0FjdGl2ZTogdHJ1ZSB9LFxyXG4gICAgICAgIHNlbGVjdDoge1xyXG4gICAgICAgICAgZnJvbUN1cnJlbmN5OiB0cnVlLFxyXG4gICAgICAgICAgdG9DdXJyZW5jeTogdHJ1ZSxcclxuICAgICAgICAgIHJhdGU6IHRydWUsXHJcbiAgICAgICAgICBpc0FjdGl2ZTogdHJ1ZSxcclxuICAgICAgICAgIGlzU2VsZWN0ZWQ6IHRydWUsXHJcbiAgICAgICAgfSxcclxuICAgICAgfSk7XHJcbiAgICAgIGNvbnN0IGFjdGl2YXRlZEN5Y2xlcyA9IGFjY2Vzc2libGVDeWNsZXM7XHJcbiAgICAgIGNvbnN0IGNsYXNzUm93cyA9XHJcbiAgICAgICAgYWN0aXZhdGVkQ3ljbGVzLmxlbmd0aCA+IDFcclxuICAgICAgICAgID8gYXdhaXQgcHJpc21hLmNsYXNzZS5maW5kTWFueSh7XHJcbiAgICAgICAgICAgICAgd2hlcmU6IHtcclxuICAgICAgICAgICAgICAgIGJyYW5jaElkOiBicmFuY2guaWQsXHJcbiAgICAgICAgICAgICAgICAuLi5hY3RpdmVDbGFzc2VXaGVyZShjbGFzc1Njb3BlKSxcclxuICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAgIHNlbGVjdDogeyBjeWNsZTogdHJ1ZSB9LFxyXG4gICAgICAgICAgICB9KVxyXG4gICAgICAgICAgOiBbXTtcclxuXHJcbiAgICAgIHJldHVybiB7XHJcbiAgICAgICAgdHlwZWJyYW5jaDogYnJhbmNoLnR5cGVicmFuY2gsXHJcbiAgICAgICAgY3ljbGVzOiBhY3RpdmF0ZWRDeWNsZXMsXHJcbiAgICAgICAgYnlDeWNsZTogYnVpbGREYXNoYm9hcmRDeWNsZVN0YXRzKHtcclxuICAgICAgICAgIGN5Y2xlczogYWN0aXZhdGVkQ3ljbGVzLFxyXG4gICAgICAgICAgdHlwZWJyYW5jaDogYnJhbmNoLnR5cGVicmFuY2gsXHJcbiAgICAgICAgICBjbGFzc2VzOiBjbGFzc1Jvd3MsXHJcbiAgICAgICAgICBlbnJvbGxtZW50czogW10sXHJcbiAgICAgICAgICB0ZWFjaGluZ3M6IFtdLFxyXG4gICAgICAgIH0pLFxyXG4gICAgICAgIGJhc2VDdXJyZW5jeTpcclxuICAgICAgICAgIHNlbGVjdGVkRXhjaGFuZ2VSYXRlPy5mcm9tQ3VycmVuY3kgPz8gZ2V0QmFzZUN1cnJlbmN5KGV4Y2hhbmdlUmF0ZXMpLFxyXG4gICAgICAgIHF1b3RlQ3VycmVuY3k6IHNlbGVjdGVkRXhjaGFuZ2VSYXRlPy50b0N1cnJlbmN5ID8/IG51bGwsXHJcbiAgICAgICAgc2VsZWN0ZWRSYXRlUGFpcjogc2VsZWN0ZWRFeGNoYW5nZVJhdGVcclxuICAgICAgICAgID8gYCR7c2VsZWN0ZWRFeGNoYW5nZVJhdGUuZnJvbUN1cnJlbmN5feKGkiR7c2VsZWN0ZWRFeGNoYW5nZVJhdGUudG9DdXJyZW5jeX1gXHJcbiAgICAgICAgICA6IG51bGwsXHJcbiAgICAgICAgZXJyb3I6IFwiTk9fQ1VSUkVOVF9TQ0hPT0xfWUVBUlwiLFxyXG4gICAgICB9O1xyXG4gICAgfVxyXG5cclxuICAgIC8vID09PT09PT09PT09PT09PT09PT09PT09PT1cclxuICAgIC8vIENPVU5UUyArIEdST1VQQllTICsgREVWSVNFIChwYXJhbGzDqGxlKVxyXG4gICAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PVxyXG4gICAgY29uc3QgW1xyXG4gICAgICB1bmlxdWVTdHVkZW50c0N1cnJlbnQsXHJcbiAgICAgIHVuaXF1ZVN0dWRlbnRzUHJldixcclxuICAgICAgdW5pcXVlQ2xhc3Nlc0N1cnJlbnQsXHJcbiAgICAgIHVuaXF1ZUNsYXNzZXNQcmV2LFxyXG4gICAgICB1bmlxdWVUZWFjaGVyc0N1cnJlbnQsXHJcbiAgICAgIHVuaXF1ZVRlYWNoZXJzUHJldixcclxuICAgICAgdG90YWxTdHVkZW50c0N1cnJlbnQsXHJcbiAgICAgIHRvdGFsU3R1ZGVudHNQcmV2LFxyXG4gICAgICBjbGFzc2VzVG90YWwsXHJcbiAgICAgIHRlYWNoZXJzVG90YWwsXHJcbiAgICAgIGNvdXJzZXNUb3RhbCxcclxuICAgICAgcmV2ZW51ZUN1cnJlbnRBZ2csXHJcbiAgICAgIHJldmVudWVQcmV2QWdnLFxyXG4gICAgICBzZWxlY3RlZEV4Y2hhbmdlUmF0ZSxcclxuICAgICAgZXhjaGFuZ2VSYXRlcyxcclxuICAgIF0gPSBhd2FpdCBQcm9taXNlLmFsbChbXHJcbiAgICAgIHByaXNtYS5jbGFzc0Vucm9sbG1lbnQuZ3JvdXBCeSh7XHJcbiAgICAgICAgYnk6IFtcInN0dWRlbnRJZFwiXSxcclxuICAgICAgICB3aGVyZTogYWN0aXZlRW5yb2xsbWVudFdoZXJlKHtcclxuICAgICAgICAgIGJyYW5jaElkOiBicmFuY2guaWQsXHJcbiAgICAgICAgICBjbGFzc1Njb3BlLFxyXG4gICAgICAgICAgY3JlYXRlZEF0THRlOiBlbmRDdXJyZW50LFxyXG4gICAgICAgICAgc2Nob29sWWVhcklkOiBjdXJyZW50WWVhci5pZCxcclxuICAgICAgICB9KSxcclxuICAgICAgfSksXHJcbiAgICAgIHByaXNtYS5jbGFzc0Vucm9sbG1lbnQuZ3JvdXBCeSh7XHJcbiAgICAgICAgYnk6IFtcInN0dWRlbnRJZFwiXSxcclxuICAgICAgICB3aGVyZTogYWN0aXZlRW5yb2xsbWVudFdoZXJlKHtcclxuICAgICAgICAgIGJyYW5jaElkOiBicmFuY2guaWQsXHJcbiAgICAgICAgICBjbGFzc1Njb3BlLFxyXG4gICAgICAgICAgY3JlYXRlZEF0THRlOiBlbmRQcmV2LFxyXG4gICAgICAgICAgc2Nob29sWWVhcklkOiBjdXJyZW50WWVhci5pZCxcclxuICAgICAgICB9KSxcclxuICAgICAgfSksXHJcbiAgICAgIHByaXNtYS5jbGFzc0Vucm9sbG1lbnQuZ3JvdXBCeSh7XHJcbiAgICAgICAgYnk6IFtcImNsYXNzZUlkXCJdLFxyXG4gICAgICAgIHdoZXJlOiBhY3RpdmVFbnJvbGxtZW50V2hlcmUoe1xyXG4gICAgICAgICAgYnJhbmNoSWQ6IGJyYW5jaC5pZCxcclxuICAgICAgICAgIGNsYXNzU2NvcGUsXHJcbiAgICAgICAgICBjcmVhdGVkQXRMdGU6IGVuZEN1cnJlbnQsXHJcbiAgICAgICAgICBzY2hvb2xZZWFySWQ6IGN1cnJlbnRZZWFyLmlkLFxyXG4gICAgICAgIH0pLFxyXG4gICAgICB9KSxcclxuICAgICAgcHJpc21hLmNsYXNzRW5yb2xsbWVudC5ncm91cEJ5KHtcclxuICAgICAgICBieTogW1wiY2xhc3NlSWRcIl0sXHJcbiAgICAgICAgd2hlcmU6IGFjdGl2ZUVucm9sbG1lbnRXaGVyZSh7XHJcbiAgICAgICAgICBicmFuY2hJZDogYnJhbmNoLmlkLFxyXG4gICAgICAgICAgY2xhc3NTY29wZSxcclxuICAgICAgICAgIGNyZWF0ZWRBdEx0ZTogZW5kUHJldixcclxuICAgICAgICAgIHNjaG9vbFllYXJJZDogY3VycmVudFllYXIuaWQsXHJcbiAgICAgICAgfSksXHJcbiAgICAgIH0pLFxyXG4gICAgICBwcmlzbWEudGVhY2hpbmcuZ3JvdXBCeSh7XHJcbiAgICAgICAgYnk6IFtcInRlYWNoZXJJZFwiXSxcclxuICAgICAgICB3aGVyZTogYWN0aXZlVGVhY2hpbmdXaGVyZSh7XHJcbiAgICAgICAgICBicmFuY2hJZDogYnJhbmNoLmlkLFxyXG4gICAgICAgICAgY2xhc3NTY29wZSxcclxuICAgICAgICAgIGNyZWF0ZWRBdEx0ZTogZW5kQ3VycmVudCxcclxuICAgICAgICAgIHNjaG9vbFllYXJJZDogY3VycmVudFllYXIuaWQsXHJcbiAgICAgICAgICBzdGF0dXNUZWFjaGluZzogdHJ1ZSxcclxuICAgICAgICB9KSxcclxuICAgICAgfSksXHJcbiAgICAgIHByaXNtYS50ZWFjaGluZy5ncm91cEJ5KHtcclxuICAgICAgICBieTogW1widGVhY2hlcklkXCJdLFxyXG4gICAgICAgIHdoZXJlOiBhY3RpdmVUZWFjaGluZ1doZXJlKHtcclxuICAgICAgICAgIGJyYW5jaElkOiBicmFuY2guaWQsXHJcbiAgICAgICAgICBjbGFzc1Njb3BlLFxyXG4gICAgICAgICAgY3JlYXRlZEF0THRlOiBlbmRQcmV2LFxyXG4gICAgICAgICAgc2Nob29sWWVhcklkOiBjdXJyZW50WWVhci5pZCxcclxuICAgICAgICAgIHN0YXR1c1RlYWNoaW5nOiB0cnVlLFxyXG4gICAgICAgIH0pLFxyXG4gICAgICB9KSxcclxuICAgICAgcHJpc21hLmNsYXNzRW5yb2xsbWVudFxyXG4gICAgICAgIC5ncm91cEJ5KHtcclxuICAgICAgICAgIGJ5OiBbXCJzdHVkZW50SWRcIl0sXHJcbiAgICAgICAgICB3aGVyZTogYWN0aXZlRW5yb2xsbWVudFdoZXJlKHtcclxuICAgICAgICAgICAgYnJhbmNoSWQ6IGJyYW5jaC5pZCxcclxuICAgICAgICAgICAgY2xhc3NTY29wZSxcclxuICAgICAgICAgICAgY3JlYXRlZEF0THRlOiBlbmRDdXJyZW50LFxyXG4gICAgICAgICAgfSksXHJcbiAgICAgICAgfSlcclxuICAgICAgICAudGhlbigocm93cykgPT4gcm93cy5sZW5ndGgpLFxyXG4gICAgICBwcmlzbWEuY2xhc3NFbnJvbGxtZW50XHJcbiAgICAgICAgLmdyb3VwQnkoe1xyXG4gICAgICAgICAgYnk6IFtcInN0dWRlbnRJZFwiXSxcclxuICAgICAgICAgIHdoZXJlOiBhY3RpdmVFbnJvbGxtZW50V2hlcmUoe1xyXG4gICAgICAgICAgICBicmFuY2hJZDogYnJhbmNoLmlkLFxyXG4gICAgICAgICAgICBjbGFzc1Njb3BlLFxyXG4gICAgICAgICAgICBjcmVhdGVkQXRMdGU6IGVuZFByZXYsXHJcbiAgICAgICAgICB9KSxcclxuICAgICAgICB9KVxyXG4gICAgICAgIC50aGVuKChyb3dzKSA9PiByb3dzLmxlbmd0aCksXHJcbiAgICAgIHByaXNtYS5jbGFzc2UuY291bnQoe1xyXG4gICAgICAgIHdoZXJlOiB7XHJcbiAgICAgICAgICBicmFuY2hJZDogYnJhbmNoLmlkLFxyXG4gICAgICAgICAgLi4uYWN0aXZlQ2xhc3NlV2hlcmUoY2xhc3NTY29wZSksXHJcbiAgICAgICAgfSxcclxuICAgICAgfSksXHJcbiAgICAgIHByaXNtYS50ZWFjaGVyLmNvdW50KHtcclxuICAgICAgICB3aGVyZToge1xyXG4gICAgICAgICAgaXNBY3RpdmU6IHRydWUsXHJcbiAgICAgICAgICBicmFuY2hNZW1iZXI6IHsgYnJhbmNoSWQ6IGJyYW5jaC5pZCwgaXNBY3RpdmU6IHRydWUgfSxcclxuICAgICAgICAgIE9SOiBbXHJcbiAgICAgICAgICAgIHtcclxuICAgICAgICAgICAgICBicmFuY2hNZW1iZXI6IHtcclxuICAgICAgICAgICAgICAgIG1lbWJlckN5Y2xlczoge1xyXG4gICAgICAgICAgICAgICAgICBzb21lOiB7IGN5Y2xlOiB7IGluOiBhY2Nlc3NpYmxlQ3ljbGVzIH0gfSxcclxuICAgICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgIHRlYWNoaW5nOiB7XHJcbiAgICAgICAgICAgICAgICBzb21lOiB7XHJcbiAgICAgICAgICAgICAgICAgIHNjaG9vbFllYXJJZDogY3VycmVudFllYXIuaWQsXHJcbiAgICAgICAgICAgICAgICAgIHN0YXR1c1RlYWNoaW5nOiB0cnVlLFxyXG4gICAgICAgICAgICAgICAgICBjbGFzc2U6IGFjdGl2ZUNsYXNzZVdoZXJlKGNsYXNzU2NvcGUpLFxyXG4gICAgICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICB9LFxyXG4gICAgICAgICAgXSxcclxuICAgICAgICB9LFxyXG4gICAgICB9KSxcclxuICAgICAgcHJpc21hLmNvdXJzLmNvdW50KHtcclxuICAgICAgICB3aGVyZToge1xyXG4gICAgICAgICAgYnJhbmNoSWQ6IGJyYW5jaC5pZCxcclxuICAgICAgICAgIHRlYWNoaW5nOiB7XHJcbiAgICAgICAgICAgIHNvbWU6IHtcclxuICAgICAgICAgICAgICBzY2hvb2xZZWFySWQ6IGN1cnJlbnRZZWFyLmlkLFxyXG4gICAgICAgICAgICAgIHN0YXR1c1RlYWNoaW5nOiB0cnVlLFxyXG4gICAgICAgICAgICAgIGNsYXNzZTogYWN0aXZlQ2xhc3NlV2hlcmUoY2xhc3NTY29wZSksXHJcbiAgICAgICAgICAgICAgdGVhY2hlcjogYWN0aXZlVGVhY2hlclByb2ZpbGVGaWx0ZXIsXHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICB9LFxyXG4gICAgICAgIH0sXHJcbiAgICAgIH0pLFxyXG4gICAgICBpbmNsdWRlUmV2ZW51ZVxyXG4gICAgICAgID8gcHJpc21hLmZhbWlseVBheW1lbnQuYWdncmVnYXRlKHtcclxuICAgICAgICAgICAgX3N1bTogeyBhbW91bnQ6IHRydWUgfSxcclxuICAgICAgICAgICAgd2hlcmU6IHtcclxuICAgICAgICAgICAgICBicmFuY2hJZDogYnJhbmNoLmlkLFxyXG4gICAgICAgICAgICAgIHN0YXR1czogXCJWQUxJREVcIixcclxuICAgICAgICAgICAgICBjcmVhdGVkQXQ6IHsgbHRlOiBlbmRDdXJyZW50IH0sXHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICB9KVxyXG4gICAgICAgIDogUHJvbWlzZS5yZXNvbHZlKHsgX3N1bTogeyBhbW91bnQ6IG51bGwgfSB9KSxcclxuICAgICAgaW5jbHVkZVJldmVudWVcclxuICAgICAgICA/IHByaXNtYS5mYW1pbHlQYXltZW50LmFnZ3JlZ2F0ZSh7XHJcbiAgICAgICAgICAgIF9zdW06IHsgYW1vdW50OiB0cnVlIH0sXHJcbiAgICAgICAgICAgIHdoZXJlOiB7XHJcbiAgICAgICAgICAgICAgYnJhbmNoSWQ6IGJyYW5jaC5pZCxcclxuICAgICAgICAgICAgICBzdGF0dXM6IFwiVkFMSURFXCIsXHJcbiAgICAgICAgICAgICAgY3JlYXRlZEF0OiB7IGx0ZTogZW5kUHJldiB9LFxyXG4gICAgICAgICAgICB9LFxyXG4gICAgICAgICAgfSlcclxuICAgICAgICA6IFByb21pc2UucmVzb2x2ZSh7IF9zdW06IHsgYW1vdW50OiBudWxsIH0gfSksXHJcbiAgICAgIHByaXNtYS5leGNoYW5nZVJhdGUuZmluZEZpcnN0KHtcclxuICAgICAgICB3aGVyZTogeyBvcmdhbml6YXRpb25JZCwgaXNTZWxlY3RlZDogdHJ1ZSB9LFxyXG4gICAgICAgIHNlbGVjdDoge1xyXG4gICAgICAgICAgZnJvbUN1cnJlbmN5OiB0cnVlLFxyXG4gICAgICAgICAgdG9DdXJyZW5jeTogdHJ1ZSxcclxuICAgICAgICAgIGlzQWN0aXZlOiB0cnVlLFxyXG4gICAgICAgICAgaXNTZWxlY3RlZDogdHJ1ZSxcclxuICAgICAgICB9LFxyXG4gICAgICB9KSxcclxuICAgICAgcHJpc21hLmV4Y2hhbmdlUmF0ZS5maW5kTWFueSh7XHJcbiAgICAgICAgd2hlcmU6IHsgb3JnYW5pemF0aW9uSWQsIGlzQWN0aXZlOiB0cnVlIH0sXHJcbiAgICAgICAgc2VsZWN0OiB7XHJcbiAgICAgICAgICBmcm9tQ3VycmVuY3k6IHRydWUsXHJcbiAgICAgICAgICB0b0N1cnJlbmN5OiB0cnVlLFxyXG4gICAgICAgICAgcmF0ZTogdHJ1ZSxcclxuICAgICAgICAgIGlzQWN0aXZlOiB0cnVlLFxyXG4gICAgICAgICAgaXNTZWxlY3RlZDogdHJ1ZSxcclxuICAgICAgICB9LFxyXG4gICAgICB9KSxcclxuICAgIF0pO1xyXG5cclxuICAgIGNvbnN0IGFjdGl2YXRlZEN5Y2xlcyA9IGFjY2Vzc2libGVDeWNsZXM7XHJcbiAgICBjb25zdCBbY2xhc3NDeWNsZVJvd3MsIGVucm9sbG1lbnRDeWNsZVJvd3MsIHRlYWNoaW5nQ3ljbGVSb3dzLCBwYXltZW50Q3ljbGVSb3dzXSA9XHJcbiAgICAgIGFjdGl2YXRlZEN5Y2xlcy5sZW5ndGggPiAxXHJcbiAgICAgICAgPyBhd2FpdCBQcm9taXNlLmFsbChbXHJcbiAgICAgICAgICAgIHByaXNtYS5jbGFzc2UuZmluZE1hbnkoe1xyXG4gICAgICAgICAgICAgIHdoZXJlOiB7XHJcbiAgICAgICAgICAgICAgICBicmFuY2hJZDogYnJhbmNoLmlkLFxyXG4gICAgICAgICAgICAgICAgLi4uYWN0aXZlQ2xhc3NlV2hlcmUoY2xhc3NTY29wZSksXHJcbiAgICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgICBzZWxlY3Q6IHsgY3ljbGU6IHRydWUgfSxcclxuICAgICAgICAgICAgfSksXHJcbiAgICAgICAgICAgIHByaXNtYS5jbGFzc0Vucm9sbG1lbnQuZmluZE1hbnkoe1xyXG4gICAgICAgICAgICAgIHdoZXJlOiBhY3RpdmVFbnJvbGxtZW50V2hlcmUoe1xyXG4gICAgICAgICAgICAgICAgYnJhbmNoSWQ6IGJyYW5jaC5pZCxcclxuICAgICAgICAgICAgICAgIGNsYXNzU2NvcGUsXHJcbiAgICAgICAgICAgICAgICBjcmVhdGVkQXRMdGU6IGVuZEN1cnJlbnQsXHJcbiAgICAgICAgICAgICAgICBzY2hvb2xZZWFySWQ6IGN1cnJlbnRZZWFyLmlkLFxyXG4gICAgICAgICAgICAgIH0pLFxyXG4gICAgICAgICAgICAgIHNlbGVjdDoge1xyXG4gICAgICAgICAgICAgICAgc3R1ZGVudElkOiB0cnVlLFxyXG4gICAgICAgICAgICAgICAgY2xhc3NlOiB7IHNlbGVjdDogeyBjeWNsZTogdHJ1ZSB9IH0sXHJcbiAgICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgfSksXHJcbiAgICAgICAgICAgIHByaXNtYS50ZWFjaGluZy5maW5kTWFueSh7XHJcbiAgICAgICAgICAgICAgd2hlcmU6IGFjdGl2ZVRlYWNoaW5nV2hlcmUoe1xyXG4gICAgICAgICAgICAgICAgYnJhbmNoSWQ6IGJyYW5jaC5pZCxcclxuICAgICAgICAgICAgICAgIGNsYXNzU2NvcGUsXHJcbiAgICAgICAgICAgICAgICBzY2hvb2xZZWFySWQ6IGN1cnJlbnRZZWFyLmlkLFxyXG4gICAgICAgICAgICAgIH0pLFxyXG4gICAgICAgICAgICAgIHNlbGVjdDoge1xyXG4gICAgICAgICAgICAgICAgdGVhY2hlcklkOiB0cnVlLFxyXG4gICAgICAgICAgICAgICAgY2xhc3NlOiB7IHNlbGVjdDogeyBjeWNsZTogdHJ1ZSB9IH0sXHJcbiAgICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgfSksXHJcbiAgICAgICAgICAgIGluY2x1ZGVSZXZlbnVlXHJcbiAgICAgICAgICAgICAgPyBwcmlzbWEuZmFtaWx5UGF5bWVudC5maW5kTWFueSh7XHJcbiAgICAgICAgICAgICAgICAgIHdoZXJlOiB7XHJcbiAgICAgICAgICAgICAgICAgICAgYnJhbmNoSWQ6IGJyYW5jaC5pZCxcclxuICAgICAgICAgICAgICAgICAgICBzdGF0dXM6IFwiVkFMSURFXCIsXHJcbiAgICAgICAgICAgICAgICAgICAgY3JlYXRlZEF0OiB7IGx0ZTogZW5kQ3VycmVudCB9LFxyXG4gICAgICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAgICAgICBzZWxlY3Q6IHtcclxuICAgICAgICAgICAgICAgICAgICBhbW91bnQ6IHRydWUsXHJcbiAgICAgICAgICAgICAgICAgICAgY2xhc3NFbnJvbGxtZW50OiB7XHJcbiAgICAgICAgICAgICAgICAgICAgICBzZWxlY3Q6IHsgY2xhc3NlOiB7IHNlbGVjdDogeyBjeWNsZTogdHJ1ZSB9IH0gfSxcclxuICAgICAgICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAgICAgICAgIGZyYWlzOiB7XHJcbiAgICAgICAgICAgICAgICAgICAgICBzZWxlY3Q6IHsgY2xhc3NlOiB7IHNlbGVjdDogeyBjeWNsZTogdHJ1ZSB9IH0gfSxcclxuICAgICAgICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAgICAgfSlcclxuICAgICAgICAgICAgICA6IFByb21pc2UucmVzb2x2ZShbXSksXHJcbiAgICAgICAgICBdKVxyXG4gICAgICAgIDogW1tdLCBbXSwgW10sIFtdXTtcclxuXHJcbiAgICBjb25zdCBieUN5Y2xlID0gYnVpbGREYXNoYm9hcmRDeWNsZVN0YXRzKHtcclxuICAgICAgY3ljbGVzOiBhY3RpdmF0ZWRDeWNsZXMsXHJcbiAgICAgIHR5cGVicmFuY2g6IGJyYW5jaC50eXBlYnJhbmNoLFxyXG4gICAgICBjbGFzc2VzOiBjbGFzc0N5Y2xlUm93cyxcclxuICAgICAgZW5yb2xsbWVudHM6IGVucm9sbG1lbnRDeWNsZVJvd3MsXHJcbiAgICAgIHRlYWNoaW5nczogdGVhY2hpbmdDeWNsZVJvd3MsXHJcbiAgICAgIHBheW1lbnRzOiBwYXltZW50Q3ljbGVSb3dzLm1hcCgocGF5bWVudCkgPT4gKHtcclxuICAgICAgICBhbW91bnQ6IE51bWJlcihwYXltZW50LmFtb3VudCksXHJcbiAgICAgICAgY3ljbGU6XHJcbiAgICAgICAgICBwYXltZW50LmNsYXNzRW5yb2xsbWVudD8uY2xhc3NlPy5jeWNsZSA/P1xyXG4gICAgICAgICAgcGF5bWVudC5mcmFpcz8uY2xhc3NlPy5jeWNsZSxcclxuICAgICAgfSkpLFxyXG4gICAgfSk7XHJcblxyXG4gICAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PVxyXG4gICAgLy8gREVSSVZFRCBWQUxVRVNcclxuICAgIC8vID09PT09PT09PT09PT09PT09PT09PT09PT1cclxuICAgIGNvbnN0IGVucm9sbGVkQ3VycmVudCA9IHVuaXF1ZVN0dWRlbnRzQ3VycmVudC5sZW5ndGg7XHJcbiAgICBjb25zdCBlbnJvbGxlZFByZXYgPSB1bmlxdWVTdHVkZW50c1ByZXYubGVuZ3RoO1xyXG5cclxuICAgIGNvbnN0IGFjdGl2ZUNsYXNzZXNDdXJyZW50ID0gdW5pcXVlQ2xhc3Nlc0N1cnJlbnQubGVuZ3RoO1xyXG4gICAgY29uc3QgYWN0aXZlQ2xhc3Nlc1ByZXYgPSB1bmlxdWVDbGFzc2VzUHJldi5sZW5ndGg7XHJcblxyXG4gICAgY29uc3QgYWN0aXZlVGVhY2hlcnNDdXJyZW50ID0gdW5pcXVlVGVhY2hlcnNDdXJyZW50Lmxlbmd0aDtcclxuICAgIGNvbnN0IGFjdGl2ZVRlYWNoZXJzUHJldiA9IHVuaXF1ZVRlYWNoZXJzUHJldi5sZW5ndGg7XHJcblxyXG4gICAgY29uc3Qgbm90RW5yb2xsZWRDdXJyZW50ID0gdG90YWxTdHVkZW50c0N1cnJlbnQgLSBlbnJvbGxlZEN1cnJlbnQ7XHJcbiAgICBjb25zdCBub3RFbnJvbGxlZFByZXYgPSB0b3RhbFN0dWRlbnRzUHJldiAtIGVucm9sbGVkUHJldjtcclxuXHJcbiAgICBjb25zdCBpbmFjdGl2ZUNsYXNzZXNDdXJyZW50ID0gY2xhc3Nlc1RvdGFsIC0gYWN0aXZlQ2xhc3Nlc0N1cnJlbnQ7XHJcbiAgICBjb25zdCBpbmFjdGl2ZVRlYWNoZXJzQ3VycmVudCA9IHRlYWNoZXJzVG90YWwgLSBhY3RpdmVUZWFjaGVyc0N1cnJlbnQ7XHJcblxyXG4gICAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PVxyXG4gICAgLy8gUkFURVMgKyBDSEFOR0VTXHJcbiAgICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09XHJcbiAgICBjb25zdCBlbnJvbGxtZW50UmF0ZUN1cnJlbnQgPSBjYWxjUmF0ZShcclxuICAgICAgZW5yb2xsZWRDdXJyZW50LFxyXG4gICAgICB0b3RhbFN0dWRlbnRzQ3VycmVudCxcclxuICAgICk7XHJcbiAgICBjb25zdCBlbnJvbGxtZW50UmF0ZVByZXYgPSBjYWxjUmF0ZShlbnJvbGxlZFByZXYsIHRvdGFsU3R1ZGVudHNQcmV2KTtcclxuXHJcbiAgICBjb25zdCBjbGFzc09jY3VwYW5jeVJhdGUgPSBjYWxjUmF0ZShhY3RpdmVDbGFzc2VzQ3VycmVudCwgY2xhc3Nlc1RvdGFsKTtcclxuICAgIGNvbnN0IGNsYXNzT2NjdXBhbmN5UmF0ZVByZXYgPSBjYWxjUmF0ZShhY3RpdmVDbGFzc2VzUHJldiwgY2xhc3Nlc1RvdGFsKTtcclxuXHJcbiAgICBjb25zdCB0ZWFjaGVyQWN0aXZpdHlSYXRlID0gY2FsY1JhdGUoYWN0aXZlVGVhY2hlcnNDdXJyZW50LCB0ZWFjaGVyc1RvdGFsKTtcclxuICAgIGNvbnN0IHRlYWNoZXJBY3Rpdml0eVJhdGVQcmV2ID0gY2FsY1JhdGUoYWN0aXZlVGVhY2hlcnNQcmV2LCB0ZWFjaGVyc1RvdGFsKTtcclxuXHJcbiAgICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09XHJcbiAgICAvLyBSRVZFTlVFICsgREVWSVNFIERFIEJBU0UgKHRhdXggc8OpbGVjdGlvbm7DqSA6IGZyb21DdXJyZW5jeSlcclxuICAgIC8vIEV4LiBBT0Eg4oaSIFVTRCBzw6lsZWN0aW9ubsOpIOKHkiBiYXNlID0gQU9BXHJcbiAgICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09XHJcbiAgICBjb25zdCByZXZlbnVlQ3VycmVudCA9IGluY2x1ZGVSZXZlbnVlXHJcbiAgICAgID8gKHJldmVudWVDdXJyZW50QWdnLl9zdW0uYW1vdW50ID8/IDApXHJcbiAgICAgIDogMDtcclxuICAgIGNvbnN0IHJldmVudWVQcmV2ID0gaW5jbHVkZVJldmVudWVcclxuICAgICAgPyAocmV2ZW51ZVByZXZBZ2cuX3N1bS5hbW91bnQgPz8gMClcclxuICAgICAgOiAwO1xyXG5cclxuICAgIGNvbnN0IGJhc2VDdXJyZW5jeSA9XHJcbiAgICAgIHNlbGVjdGVkRXhjaGFuZ2VSYXRlPy5mcm9tQ3VycmVuY3kgPz8gZ2V0QmFzZUN1cnJlbmN5KGV4Y2hhbmdlUmF0ZXMpO1xyXG4gICAgY29uc3QgcXVvdGVDdXJyZW5jeSA9XHJcbiAgICAgIHNlbGVjdGVkRXhjaGFuZ2VSYXRlPy50b0N1cnJlbmN5ID8/XHJcbiAgICAgIGV4Y2hhbmdlUmF0ZXMuZmluZCgocikgPT4gci5pc1NlbGVjdGVkKT8udG9DdXJyZW5jeSA/P1xyXG4gICAgICBudWxsO1xyXG5cclxuICAgIC8vID09PT09PT09PT09PT09PT09PT09PT09PT1cclxuICAgIC8vIFJFVFVSTlxyXG4gICAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PVxyXG4gICAgcmV0dXJuIHtcclxuICAgICAgdHlwZWJyYW5jaDogYnJhbmNoLnR5cGVicmFuY2gsXHJcbiAgICAgIGN5Y2xlczogYWN0aXZhdGVkQ3ljbGVzLFxyXG4gICAgICBieUN5Y2xlLFxyXG4gICAgICBiYXNlQ3VycmVuY3ksXHJcbiAgICAgIHF1b3RlQ3VycmVuY3ksXHJcbiAgICAgIHNlbGVjdGVkUmF0ZVBhaXI6IHNlbGVjdGVkRXhjaGFuZ2VSYXRlXHJcbiAgICAgICAgPyBgJHtzZWxlY3RlZEV4Y2hhbmdlUmF0ZS5mcm9tQ3VycmVuY3l94oaSJHtzZWxlY3RlZEV4Y2hhbmdlUmF0ZS50b0N1cnJlbmN5fWBcclxuICAgICAgICA6IG51bGwsXHJcbiAgICAgIHN0dWRlbnRzOiB7XHJcbiAgICAgICAgdG90YWw6IHRvdGFsU3R1ZGVudHNDdXJyZW50LFxyXG4gICAgICAgIGVucm9sbGVkOiBlbnJvbGxlZEN1cnJlbnQsXHJcbiAgICAgICAgbm90RW5yb2xsZWQ6IG5vdEVucm9sbGVkQ3VycmVudCxcclxuICAgICAgICBlbnJvbGxtZW50UmF0ZTogZW5yb2xsbWVudFJhdGVDdXJyZW50LFxyXG4gICAgICAgIG5vdEVucm9sbGVkUmF0ZTogY2FsY1JhdGUobm90RW5yb2xsZWRDdXJyZW50LCB0b3RhbFN0dWRlbnRzQ3VycmVudCksXHJcblxyXG4gICAgICAgIHByZXZpb3VzOiB7XHJcbiAgICAgICAgICB0b3RhbDogdG90YWxTdHVkZW50c1ByZXYsXHJcbiAgICAgICAgICBlbnJvbGxlZDogZW5yb2xsZWRQcmV2LFxyXG4gICAgICAgICAgbm90RW5yb2xsZWQ6IG5vdEVucm9sbGVkUHJldixcclxuICAgICAgICAgIGVucm9sbG1lbnRSYXRlOiBlbnJvbGxtZW50UmF0ZVByZXYsXHJcbiAgICAgICAgfSxcclxuXHJcbiAgICAgICAgY2hhbmdlOiB7XHJcbiAgICAgICAgICBkaWZmOiBlbnJvbGxlZEN1cnJlbnQgLSBlbnJvbGxlZFByZXYsXHJcbiAgICAgICAgICBwZXJjZW50YWdlOiBjYWxjUGVyY2VudGFnZShlbnJvbGxlZEN1cnJlbnQsIGVucm9sbGVkUHJldiksXHJcbiAgICAgICAgfSxcclxuICAgICAgfSxcclxuXHJcbiAgICAgIGNsYXNzZXM6IHtcclxuICAgICAgICB0b3RhbDogY2xhc3Nlc1RvdGFsLFxyXG4gICAgICAgIGFjdGl2ZTogYWN0aXZlQ2xhc3Nlc0N1cnJlbnQsXHJcbiAgICAgICAgaW5hY3RpdmU6IGluYWN0aXZlQ2xhc3Nlc0N1cnJlbnQsXHJcbiAgICAgICAgb2NjdXBhbmN5UmF0ZTogY2xhc3NPY2N1cGFuY3lSYXRlLFxyXG5cclxuICAgICAgICBwcmV2aW91czoge1xyXG4gICAgICAgICAgYWN0aXZlOiBhY3RpdmVDbGFzc2VzUHJldixcclxuICAgICAgICAgIG9jY3VwYW5jeVJhdGU6IGNsYXNzT2NjdXBhbmN5UmF0ZVByZXYsXHJcbiAgICAgICAgfSxcclxuXHJcbiAgICAgICAgY2hhbmdlOiB7XHJcbiAgICAgICAgICBkaWZmOiBhY3RpdmVDbGFzc2VzQ3VycmVudCAtIGFjdGl2ZUNsYXNzZXNQcmV2LFxyXG4gICAgICAgICAgcGVyY2VudGFnZTogY2FsY1BlcmNlbnRhZ2UoYWN0aXZlQ2xhc3Nlc0N1cnJlbnQsIGFjdGl2ZUNsYXNzZXNQcmV2KSxcclxuICAgICAgICB9LFxyXG4gICAgICB9LFxyXG5cclxuICAgICAgdGVhY2hlcnM6IHtcclxuICAgICAgICB0b3RhbDogdGVhY2hlcnNUb3RhbCxcclxuICAgICAgICBhY3RpdmU6IGFjdGl2ZVRlYWNoZXJzQ3VycmVudCxcclxuICAgICAgICBpbmFjdGl2ZTogaW5hY3RpdmVUZWFjaGVyc0N1cnJlbnQsXHJcbiAgICAgICAgYWN0aXZpdHlSYXRlOiB0ZWFjaGVyQWN0aXZpdHlSYXRlLFxyXG5cclxuICAgICAgICBwcmV2aW91czoge1xyXG4gICAgICAgICAgYWN0aXZlOiBhY3RpdmVUZWFjaGVyc1ByZXYsXHJcbiAgICAgICAgICBhY3Rpdml0eVJhdGU6IHRlYWNoZXJBY3Rpdml0eVJhdGVQcmV2LFxyXG4gICAgICAgIH0sXHJcblxyXG4gICAgICAgIGNoYW5nZToge1xyXG4gICAgICAgICAgZGlmZjogYWN0aXZlVGVhY2hlcnNDdXJyZW50IC0gYWN0aXZlVGVhY2hlcnNQcmV2LFxyXG4gICAgICAgICAgcGVyY2VudGFnZTogY2FsY1BlcmNlbnRhZ2UoYWN0aXZlVGVhY2hlcnNDdXJyZW50LCBhY3RpdmVUZWFjaGVyc1ByZXYpLFxyXG4gICAgICAgIH0sXHJcbiAgICAgIH0sXHJcblxyXG4gICAgICBjb3Vyc2VzOiBjb3Vyc2VzVG90YWwsXHJcblxyXG4gICAgICByZXZlbnVlOiBpbmNsdWRlUmV2ZW51ZVxyXG4gICAgICAgID8ge1xyXG4gICAgICAgICAgICBjdXJyZW50OiByZXZlbnVlQ3VycmVudCxcclxuICAgICAgICAgICAgcHJldmlvdXM6IHJldmVudWVQcmV2LFxyXG4gICAgICAgICAgICBwZXJjZW50YWdlQ2hhbmdlOiBjYWxjUGVyY2VudGFnZShyZXZlbnVlQ3VycmVudCwgcmV2ZW51ZVByZXYpLFxyXG4gICAgICAgICAgICBjdXJyZW5jeTogYmFzZUN1cnJlbmN5LFxyXG4gICAgICAgICAgfVxyXG4gICAgICAgIDogbnVsbCxcclxuXHJcbiAgICAgIGF0dGVuZGFuY2U6IDAsXHJcbiAgICB9O1xyXG4gIH0gY2F0Y2ggKGVycm9yKSB7XHJcbiAgICBjb25zb2xlLmVycm9yKFwiZ2V0QWRtaW5TdGF0cyBlcnJvcjpcIiwgZXJyb3IpO1xyXG5cclxuICAgIHJldHVybiB7XHJcbiAgICAgIHR5cGVicmFuY2g6IG51bGwsXHJcbiAgICAgIGN5Y2xlczogW10gYXMgY29uc3QsXHJcbiAgICAgIGJ5Q3ljbGU6IFtdIGFzIGNvbnN0LFxyXG4gICAgICBiYXNlQ3VycmVuY3k6IFwiVVNEXCIsXHJcbiAgICAgIHF1b3RlQ3VycmVuY3k6IG51bGwsXHJcbiAgICAgIHNlbGVjdGVkUmF0ZVBhaXI6IG51bGwsXHJcbiAgICAgIHN0dWRlbnRzOiB7XHJcbiAgICAgICAgdG90YWw6IDAsXHJcbiAgICAgICAgZW5yb2xsZWQ6IDAsXHJcbiAgICAgICAgbm90RW5yb2xsZWQ6IDAsXHJcbiAgICAgICAgZW5yb2xsbWVudFJhdGU6IDAsXHJcbiAgICAgICAgbm90RW5yb2xsZWRSYXRlOiAwLFxyXG4gICAgICAgIHByZXZpb3VzOiB7XHJcbiAgICAgICAgICB0b3RhbDogMCxcclxuICAgICAgICAgIGVucm9sbGVkOiAwLFxyXG4gICAgICAgICAgbm90RW5yb2xsZWQ6IDAsXHJcbiAgICAgICAgICBlbnJvbGxtZW50UmF0ZTogMCxcclxuICAgICAgICB9LFxyXG4gICAgICAgIGNoYW5nZTogeyBkaWZmOiAwLCBwZXJjZW50YWdlOiAwIH0sXHJcbiAgICAgIH0sXHJcblxyXG4gICAgICBjbGFzc2VzOiB7XHJcbiAgICAgICAgdG90YWw6IDAsXHJcbiAgICAgICAgYWN0aXZlOiAwLFxyXG4gICAgICAgIGluYWN0aXZlOiAwLFxyXG4gICAgICAgIG9jY3VwYW5jeVJhdGU6IDAsXHJcbiAgICAgICAgcHJldmlvdXM6IHsgYWN0aXZlOiAwLCBvY2N1cGFuY3lSYXRlOiAwIH0sXHJcbiAgICAgICAgY2hhbmdlOiB7IGRpZmY6IDAsIHBlcmNlbnRhZ2U6IDAgfSxcclxuICAgICAgfSxcclxuXHJcbiAgICAgIHRlYWNoZXJzOiB7XHJcbiAgICAgICAgdG90YWw6IDAsXHJcbiAgICAgICAgYWN0aXZlOiAwLFxyXG4gICAgICAgIGluYWN0aXZlOiAwLFxyXG4gICAgICAgIGFjdGl2aXR5UmF0ZTogMCxcclxuICAgICAgICBwcmV2aW91czogeyBhY3RpdmU6IDAsIGFjdGl2aXR5UmF0ZTogMCB9LFxyXG4gICAgICAgIGNoYW5nZTogeyBkaWZmOiAwLCBwZXJjZW50YWdlOiAwIH0sXHJcbiAgICAgIH0sXHJcblxyXG4gICAgICBjb3Vyc2VzOiAwLFxyXG5cclxuICAgICAgcmV2ZW51ZToge1xyXG4gICAgICAgIGN1cnJlbnQ6IDAsXHJcbiAgICAgICAgcHJldmlvdXM6IDAsXHJcbiAgICAgICAgcGVyY2VudGFnZUNoYW5nZTogMCxcclxuICAgICAgICBjdXJyZW5jeTogXCJVU0RcIixcclxuICAgICAgfSxcclxuXHJcbiAgICAgIGF0dGVuZGFuY2U6IDAsXHJcbiAgICB9O1xyXG4gIH1cclxufVxyXG5cclxuZXhwb3J0IGNvbnN0IGdldERhc2hib2FyZE1ldHJpY3MgPSBhY3Rpb24uaGFuZGxlcihhc3luYyAoKSA9PiB7XHJcbiAgY29uc3QgeyBicmFuY2hJZCwgc2Vzc2lvbiB9ID0gYXdhaXQgcmVxdWlyZUJyYW5jaENvbnRleHQoKTtcclxuICBjb25zdCBibG9ja3MgPSBnZXREYXNoYm9hcmREYXRhQmxvY2tzKHJlc29sdmVEYXNoYm9hcmRWYXJpYW50KHNlc3Npb24pKTtcclxuXHJcbiAgaWYgKCFibG9ja3MucGVkYWdvZ3lNZXRyaWNzKSB7XHJcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJBY3Rpb24gbm9uIGF1dG9yaXPDqWVcIik7XHJcbiAgfVxyXG5cclxuICBjb25zdCBjdXJyZW50WWVhciA9IGF3YWl0IHByaXNtYS5zY2hvb2xZZWFyLmZpbmRGaXJzdCh7XHJcbiAgICB3aGVyZTogeyBpc0N1cnJlbnRZZWFyOiB0cnVlLCBicmFuY2hJZCB9LFxyXG4gICAgc2VsZWN0OiB7IGlkOiB0cnVlIH0sXHJcbiAgfSk7XHJcblxyXG4gIGNvbnN0IGN1cnJlbnRNb250aCA9IG5ldyBEYXRlKCkuZ2V0TW9udGgoKSArIDE7XHJcblxyXG4gIGNvbnN0IFthdHRlbmRhbmNlUmVzdWx0LCBhdmVyYWdlc1Jlc3VsdCwgZmVlZGJhY2tSZXN1bHRdID1cclxuICAgIGF3YWl0IFByb21pc2UuYWxsU2V0dGxlZChbXHJcbiAgICAgIChhc3luYyAoKSA9PiB7XHJcbiAgICAgICAgY29uc3QgW3RvdGFsQXR0ZW5kYW5jZSwgcHJlc2VudE9yTGF0ZV0gPSBhd2FpdCBQcm9taXNlLmFsbChbXHJcbiAgICAgICAgICBwcmlzbWEuc3R1ZGVudEF0dGVuZGFuY2UuY291bnQoe1xyXG4gICAgICAgICAgICB3aGVyZToge1xyXG4gICAgICAgICAgICAgIGJyYW5jaElkLFxyXG4gICAgICAgICAgICAgIHN0dWRlbnQ6IGFjdGl2ZVN0dWRlbnRGaWx0ZXIoYnJhbmNoSWQpLFxyXG4gICAgICAgICAgICB9LFxyXG4gICAgICAgICAgfSksXHJcbiAgICAgICAgICBwcmlzbWEuc3R1ZGVudEF0dGVuZGFuY2UuY291bnQoe1xyXG4gICAgICAgICAgICB3aGVyZToge1xyXG4gICAgICAgICAgICAgIGJyYW5jaElkLFxyXG4gICAgICAgICAgICAgIHN0YXR1czogeyBpbjogW1wiUFJFU0VOVFwiLCBcIkxBVEVcIl0gfSxcclxuICAgICAgICAgICAgICBzdHVkZW50OiBhY3RpdmVTdHVkZW50RmlsdGVyKGJyYW5jaElkKSxcclxuICAgICAgICAgICAgfSxcclxuICAgICAgICAgIH0pLFxyXG4gICAgICAgIF0pO1xyXG4gICAgICAgIHJldHVybiB7XHJcbiAgICAgICAgICBhdHRlbmRhbmNlQ291bnQ6IHRvdGFsQXR0ZW5kYW5jZSxcclxuICAgICAgICAgIGF0dGVuZGFuY2U6XHJcbiAgICAgICAgICAgIHRvdGFsQXR0ZW5kYW5jZSA+IDBcclxuICAgICAgICAgICAgICA/IE1hdGgucm91bmQoKHByZXNlbnRPckxhdGUgLyB0b3RhbEF0dGVuZGFuY2UpICogMTAwKVxyXG4gICAgICAgICAgICAgIDogMCxcclxuICAgICAgICB9O1xyXG4gICAgICB9KSgpLFxyXG4gICAgICAoYXN5bmMgKCkgPT4ge1xyXG4gICAgICAgIGxldCBhdmVyYWdlcyA9IGF3YWl0IGdldEJyYW5jaFN0dWRlbnRBdmVyYWdlcyh7XHJcbiAgICAgICAgICBicmFuY2hJZCxcclxuICAgICAgICAgIHllYXJJZDogY3VycmVudFllYXI/LmlkLFxyXG4gICAgICAgIH0pO1xyXG4gICAgICAgIGlmIChhdmVyYWdlcy5sZW5ndGggPT09IDAgJiYgY3VycmVudFllYXI/LmlkKSB7XHJcbiAgICAgICAgICBhdmVyYWdlcyA9IGF3YWl0IGdldEJyYW5jaFN0dWRlbnRBdmVyYWdlcyh7IGJyYW5jaElkIH0pO1xyXG4gICAgICAgIH1cclxuICAgICAgICBjb25zdCBzdHVkZW50c0NvdW50ID0gYXZlcmFnZXMubGVuZ3RoO1xyXG4gICAgICAgIGNvbnN0IHBhc3NlZENvdW50ID0gYXZlcmFnZXMuZmlsdGVyKFxyXG4gICAgICAgICAgKGF2ZykgPT4gYXZnID49IFNVQ0NFU1NfVEhSRVNIT0xEX1BFUkNFTlQsXHJcbiAgICAgICAgKS5sZW5ndGg7XHJcbiAgICAgICAgcmV0dXJuIHtcclxuICAgICAgICAgIHN0dWRlbnRzQ291bnQsXHJcbiAgICAgICAgICBwYXNzZWRDb3VudCxcclxuICAgICAgICAgIGF2ZXJhZ2VTY29yZTpcclxuICAgICAgICAgICAgc3R1ZGVudHNDb3VudCA+IDBcclxuICAgICAgICAgICAgICA/IE1hdGgucm91bmQoXHJcbiAgICAgICAgICAgICAgICAgIChhdmVyYWdlcy5yZWR1Y2UoKHN1bSwgYXZnKSA9PiBzdW0gKyBhdmcsIDApIC8gc3R1ZGVudHNDb3VudCkgKlxyXG4gICAgICAgICAgICAgICAgICAgIDEwLFxyXG4gICAgICAgICAgICAgICAgKSAvIDEwXHJcbiAgICAgICAgICAgICAgOiAwLFxyXG4gICAgICAgICAgc3VjY2Vzc1JhdGU6XHJcbiAgICAgICAgICAgIHN0dWRlbnRzQ291bnQgPiAwXHJcbiAgICAgICAgICAgICAgPyBNYXRoLnJvdW5kKChwYXNzZWRDb3VudCAvIHN0dWRlbnRzQ291bnQpICogMTAwKVxyXG4gICAgICAgICAgICAgIDogMCxcclxuICAgICAgICB9O1xyXG4gICAgICB9KSgpLFxyXG4gICAgICAoYXN5bmMgKCkgPT4ge1xyXG4gICAgICAgIGNvbnN0IFt0b3RhbFBhcmVudHMsIHllYXJGZWVkYmFja3MsIG1vbnRoRmVlZGJhY2tzXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcclxuICAgICAgICAgIHByaXNtYS5wYXJlbnQuY291bnQoe1xyXG4gICAgICAgICAgICB3aGVyZTogeyBicmFuY2hNZW1iZXI6IHsgYnJhbmNoSWQsIGlzQWN0aXZlOiB0cnVlIH0gfSxcclxuICAgICAgICAgIH0pLFxyXG4gICAgICAgICAgcHJpc21hLnBhcmVudEZlZWRiYWNrLmZpbmRNYW55KHtcclxuICAgICAgICAgICAgd2hlcmU6IHtcclxuICAgICAgICAgICAgICBicmFuY2hJZCxcclxuICAgICAgICAgICAgICAuLi4oY3VycmVudFllYXI/LmlkID8geyBzY2hvb2xZZWFySWQ6IGN1cnJlbnRZZWFyLmlkIH0gOiB7fSksXHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgIHNlbGVjdDogeyByYXRpbmc6IHRydWUgfSxcclxuICAgICAgICAgIH0pLFxyXG4gICAgICAgICAgcHJpc21hLnBhcmVudEZlZWRiYWNrLmNvdW50KHtcclxuICAgICAgICAgICAgd2hlcmU6IHtcclxuICAgICAgICAgICAgICBicmFuY2hJZCxcclxuICAgICAgICAgICAgICBtb250aDogY3VycmVudE1vbnRoLFxyXG4gICAgICAgICAgICAgIC4uLihjdXJyZW50WWVhcj8uaWQgPyB7IHNjaG9vbFllYXJJZDogY3VycmVudFllYXIuaWQgfSA6IHt9KSxcclxuICAgICAgICAgICAgfSxcclxuICAgICAgICAgIH0pLFxyXG4gICAgICAgIF0pO1xyXG4gICAgICAgIGNvbnN0IGZlZWRiYWNrQ291bnQgPSB5ZWFyRmVlZGJhY2tzLmxlbmd0aDtcclxuICAgICAgICBjb25zdCBzYXRpc2ZpZWRDb3VudCA9IHllYXJGZWVkYmFja3MuZmlsdGVyKChmKSA9PiBmLnJhdGluZyA+PSA0KS5sZW5ndGg7XHJcbiAgICAgICAgcmV0dXJuIHtcclxuICAgICAgICAgIHBhcmVudHNDb3VudDogdG90YWxQYXJlbnRzLFxyXG4gICAgICAgICAgZmVlZGJhY2tDb3VudCxcclxuICAgICAgICAgIHNhdGlzZmFjdGlvbjpcclxuICAgICAgICAgICAgZmVlZGJhY2tDb3VudCA+IDBcclxuICAgICAgICAgICAgICA/IE1hdGgucm91bmQoKHNhdGlzZmllZENvdW50IC8gZmVlZGJhY2tDb3VudCkgKiAxMDApXHJcbiAgICAgICAgICAgICAgOiAwLFxyXG4gICAgICAgICAgcmVzcG9uc2VSYXRlOlxyXG4gICAgICAgICAgICB0b3RhbFBhcmVudHMgPiAwXHJcbiAgICAgICAgICAgICAgPyBNYXRoLnJvdW5kKChtb250aEZlZWRiYWNrcyAvIHRvdGFsUGFyZW50cykgKiAxMDApXHJcbiAgICAgICAgICAgICAgOiAwLFxyXG4gICAgICAgIH07XHJcbiAgICAgIH0pKCksXHJcbiAgICBdKTtcclxuXHJcbiAgcmV0dXJuIHtcclxuICAgIC4uLkVNUFRZX01FVFJJQ1MsXHJcbiAgICAuLi4oYXR0ZW5kYW5jZVJlc3VsdC5zdGF0dXMgPT09IFwiZnVsZmlsbGVkXCIgPyBhdHRlbmRhbmNlUmVzdWx0LnZhbHVlIDoge30pLFxyXG4gICAgLi4uKGF2ZXJhZ2VzUmVzdWx0LnN0YXR1cyA9PT0gXCJmdWxmaWxsZWRcIiA/IGF2ZXJhZ2VzUmVzdWx0LnZhbHVlIDoge30pLFxyXG4gICAgLi4uKGZlZWRiYWNrUmVzdWx0LnN0YXR1cyA9PT0gXCJmdWxmaWxsZWRcIiA/IGZlZWRiYWNrUmVzdWx0LnZhbHVlIDoge30pLFxyXG4gIH07XHJcbn0pO1xyXG5cclxuYXN5bmMgZnVuY3Rpb24gZ2V0QnJhbmNoRXZlbnRzKGJyYW5jaElkOiBzdHJpbmcpIHtcclxuICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xyXG4gIHJldHVybiBwcmlzbWEuY2FsZW5kYXJFdmVudC5maW5kTWFueSh7XHJcbiAgICB3aGVyZToge1xyXG4gICAgICBicmFuY2hJZCxcclxuICAgICAgaXNBcmNoaXZlZDogZmFsc2UsXHJcbiAgICAgIGRhdGVTdGFydDogeyBndGU6IG5ldyBEYXRlKG5vdyAtIDEwMDAgKiA2MCAqIDYwICogMjQpIH0sXHJcbiAgICB9LFxyXG4gICAgc2VsZWN0OiB7XHJcbiAgICAgIGlkOiB0cnVlLFxyXG4gICAgICB0aXRsZTogdHJ1ZSxcclxuICAgICAgZGF0ZVN0YXJ0OiB0cnVlLFxyXG4gICAgfSxcclxuICAgIG9yZGVyQnk6IHsgZGF0ZVN0YXJ0OiBcImFzY1wiIH0sXHJcbiAgICB0YWtlOiA4LFxyXG4gIH0pO1xyXG59XHJcblxyXG4vKipcclxuICogTm9tYnJlIGQnaW5zY3JpcHRpb25zIGF2ZWMgc29sZGUgPiAwIChmcmFpcyDiiJIgcGFpZW1lbnRzIOKIkiByZW1pc2UpLlxyXG4gKiBBbGlnbsOpIHN1ciBsZSByYXBwb3J0IGltcGF5w6lzIOKAlCBwYXMgbGEgdGFibGUgSW52b2ljZSAoc291dmVudCB2aWRlKS5cclxuICovXHJcbmFzeW5jIGZ1bmN0aW9uIGNvdW50VW5wYWlkRW5yb2xsbWVudHMoXHJcbiAgYnJhbmNoSWQ6IHN0cmluZyxcclxuICBzY2hvb2xZZWFySWQ6IHN0cmluZyxcclxuKTogUHJvbWlzZTxudW1iZXI+IHtcclxuICBjb25zdCBlbnJvbGxtZW50cyA9IGF3YWl0IHByaXNtYS5jbGFzc0Vucm9sbG1lbnQuZmluZE1hbnkoe1xyXG4gICAgd2hlcmU6IHtcclxuICAgICAgYnJhbmNoSWQsXHJcbiAgICAgIHNjaG9vbFllYXJJZCxcclxuICAgICAgT1I6IFt7IHN0YXR1c0Vucm9sbG1lbnQ6IHRydWUgfSwgeyBzdGF0dXNFbnJvbGxtZW50OiBudWxsIH1dLFxyXG4gICAgfSxcclxuICAgIHNlbGVjdDoge1xyXG4gICAgICBpZDogdHJ1ZSxcclxuICAgICAgY2xhc3NlSWQ6IHRydWUsXHJcbiAgICAgIHN0dWRlbnQ6IHsgc2VsZWN0OiB7IHBhcmVudElkOiB0cnVlIH0gfSxcclxuICAgIH0sXHJcbiAgfSk7XHJcblxyXG4gIGlmIChlbnJvbGxtZW50cy5sZW5ndGggPT09IDApIHJldHVybiAwO1xyXG5cclxuICBjb25zdCBjbGFzc2VJZHMgPSBBcnJheS5mcm9tKFxyXG4gICAgbmV3IFNldChlbnJvbGxtZW50cy5tYXAoKGUpID0+IGUuY2xhc3NlSWQpLmZpbHRlcihCb29sZWFuKSksXHJcbiAgKTtcclxuXHJcbiAgY29uc3QgZnJhaXNMaXN0ID0gYXdhaXQgcHJpc21hLmZyYWlzLmZpbmRNYW55KHtcclxuICAgIHdoZXJlOiB7XHJcbiAgICAgIGJyYW5jaElkLFxyXG4gICAgICBzdGF0dXNGcmFpczogdHJ1ZSxcclxuICAgICAgY2xhc3NlSWQ6IHsgaW46IGNsYXNzZUlkcyB9LFxyXG4gICAgICBPUjogW3sgc2Nob29sWWVhcklkIH0sIHsgc2Nob29sWWVhcklkOiBudWxsIH1dLFxyXG4gICAgfSxcclxuICAgIHNlbGVjdDoge1xyXG4gICAgICBpZDogdHJ1ZSxcclxuICAgICAgY2xhc3NlSWQ6IHRydWUsXHJcbiAgICAgIG1vbnRhbnRGcmFpczogdHJ1ZSxcclxuICAgICAgdHlwZUZyYWlzSWQ6IHRydWUsXHJcbiAgICAgIGlzT3B0aW9uYWw6IHRydWUsXHJcbiAgICB9LFxyXG4gIH0pO1xyXG5cclxuICBjb25zdCBmcmFpc0J5Q2xhc3NlID0gbmV3IE1hcDxcclxuICAgIHN0cmluZyxcclxuICAgIEFycmF5PHtcclxuICAgICAgaWQ6IHN0cmluZztcclxuICAgICAgbW9udGFudDogbnVtYmVyO1xyXG4gICAgICB0eXBlRnJhaXNJZDogc3RyaW5nIHwgbnVsbDtcclxuICAgICAgaXNPcHRpb25hbDogYm9vbGVhbjtcclxuICAgIH0+XHJcbiAgPigpO1xyXG4gIGNvbnN0IGZyYWlzSWRzOiBzdHJpbmdbXSA9IFtdO1xyXG4gIGZvciAoY29uc3QgZnJhaXMgb2YgZnJhaXNMaXN0KSB7XHJcbiAgICBmcmFpc0lkcy5wdXNoKGZyYWlzLmlkKTtcclxuICAgIGNvbnN0IGxpc3QgPSBmcmFpc0J5Q2xhc3NlLmdldChmcmFpcy5jbGFzc2VJZCkgPz8gW107XHJcbiAgICBsaXN0LnB1c2goe1xyXG4gICAgICBpZDogZnJhaXMuaWQsXHJcbiAgICAgIG1vbnRhbnQ6IE51bWJlcihmcmFpcy5tb250YW50RnJhaXMpLFxyXG4gICAgICB0eXBlRnJhaXNJZDogZnJhaXMudHlwZUZyYWlzSWQsXHJcbiAgICAgIGlzT3B0aW9uYWw6IEJvb2xlYW4oZnJhaXMuaXNPcHRpb25hbCksXHJcbiAgICB9KTtcclxuICAgIGZyYWlzQnlDbGFzc2Uuc2V0KGZyYWlzLmNsYXNzZUlkLCBsaXN0KTtcclxuICB9XHJcblxyXG4gIGlmIChmcmFpc0lkcy5sZW5ndGggPT09IDApIHJldHVybiAwO1xyXG5cclxuICBjb25zdCBlbnJvbGxtZW50SWRzID0gZW5yb2xsbWVudHMubWFwKChlKSA9PiBlLmlkKTtcclxuICBjb25zdCBwYWlkQnlFbnJvbGxtZW50RnJhaXMgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xyXG4gIGNvbnN0IGFnZ3JlZ2F0ZXMgPSBhd2FpdCBwcmlzbWEuZmFtaWx5UGF5bWVudC5ncm91cEJ5KHtcclxuICAgIGJ5OiBbXCJjbGFzc0Vucm9sbG1lbnRJZFwiLCBcImZyYWlzSWRcIl0sXHJcbiAgICB3aGVyZToge1xyXG4gICAgICBicmFuY2hJZCxcclxuICAgICAgY2xhc3NFbnJvbGxtZW50SWQ6IHsgaW46IGVucm9sbG1lbnRJZHMgfSxcclxuICAgICAgZnJhaXNJZDogeyBpbjogZnJhaXNJZHMgfSxcclxuICAgICAgc3RhdHVzOiBcIlZBTElERVwiLFxyXG4gICAgfSxcclxuICAgIF9zdW06IHsgYW1vdW50OiB0cnVlIH0sXHJcbiAgfSk7XHJcbiAgZm9yIChjb25zdCByb3cgb2YgYWdncmVnYXRlcykge1xyXG4gICAgcGFpZEJ5RW5yb2xsbWVudEZyYWlzLnNldChcclxuICAgICAgYCR7cm93LmNsYXNzRW5yb2xsbWVudElkfToke3Jvdy5mcmFpc0lkfWAsXHJcbiAgICAgIE51bWJlcihyb3cuX3N1bS5hbW91bnQgPz8gMCksXHJcbiAgICApO1xyXG4gIH1cclxuXHJcbiAgY29uc3QgcGFyZW50SWRzID0gQXJyYXkuZnJvbShcclxuICAgIG5ldyBTZXQoXHJcbiAgICAgIGVucm9sbG1lbnRzXHJcbiAgICAgICAgLm1hcCgoZSkgPT4gZS5zdHVkZW50Py5wYXJlbnRJZClcclxuICAgICAgICAuZmlsdGVyKChpZCk6IGlkIGlzIHN0cmluZyA9PiBCb29sZWFuKGlkKSksXHJcbiAgICApLFxyXG4gICk7XHJcbiAgLy8gVW5lIHJlcXXDqnRlIGdyb3Vww6llIHBvdXIgdG91cyBsZXMgcGFyZW50cyAow6l2aXRlIE4rMSAvIHNhdHVyYXRpb24gZHUgcG9vbCkuXHJcbiAgY29uc3QgZGlzY291bnRCeVBhcmVudElkOiBNYXA8c3RyaW5nLCBEaXNjb3VudEluZm8+ID1cclxuICAgIGF3YWl0IGdldEJlc3REaXNjb3VudEluZm9CeVBhcmVudElkcyhwcmlzbWEsIHBhcmVudElkcywgYnJhbmNoSWQpO1xyXG5cclxuICBsZXQgdW5wYWlkQ291bnQgPSAwO1xyXG4gIGZvciAoY29uc3QgZW5yb2xsbWVudCBvZiBlbnJvbGxtZW50cykge1xyXG4gICAgY29uc3QgY2xhc3NlRnJhaXMgPSAoZnJhaXNCeUNsYXNzZS5nZXQoZW5yb2xsbWVudC5jbGFzc2VJZCkgPz8gW10pLmZpbHRlcihcclxuICAgICAgKGYpID0+XHJcbiAgICAgICAgaXNGcmFpc0NoYXJnZWRPbkFjY291bnQoXHJcbiAgICAgICAgICBmLmlzT3B0aW9uYWwsXHJcbiAgICAgICAgICBwYWlkQnlFbnJvbGxtZW50RnJhaXMuZ2V0KGAke2Vucm9sbG1lbnQuaWR9OiR7Zi5pZH1gKSA/PyAwLFxyXG4gICAgICAgICksXHJcbiAgICApO1xyXG4gICAgaWYgKGNsYXNzZUZyYWlzLmxlbmd0aCA9PT0gMCkgY29udGludWU7XHJcblxyXG4gICAgY29uc3QgbW9udGFudER1QnJ1dCA9IGNsYXNzZUZyYWlzLnJlZHVjZSgoc3VtLCBmKSA9PiBzdW0gKyBmLm1vbnRhbnQsIDApO1xyXG4gICAgY29uc3QgcGFyZW50SWQgPSBlbnJvbGxtZW50LnN0dWRlbnQ/LnBhcmVudElkID8/IG51bGw7XHJcbiAgICBjb25zdCBkaXNjb3VudCA9IHBhcmVudElkXHJcbiAgICAgID8gKGRpc2NvdW50QnlQYXJlbnRJZC5nZXQocGFyZW50SWQpID8/IEVNUFRZX0RJU0NPVU5UKVxyXG4gICAgICA6IEVNUFRZX0RJU0NPVU5UO1xyXG4gICAgY29uc3QgcmVtaXNlID0gY29tcHV0ZVNjb3BlZERpc2NvdW50QW1vdW50KFxyXG4gICAgICBjbGFzc2VGcmFpcy5tYXAoKGYpID0+ICh7XHJcbiAgICAgICAgYmFzZTogZi5tb250YW50LFxyXG4gICAgICAgIHR5cGVGcmFpc0lkOiBmLnR5cGVGcmFpc0lkLFxyXG4gICAgICB9KSksXHJcbiAgICAgIGRpc2NvdW50LFxyXG4gICAgKTtcclxuICAgIGNvbnN0IG1vbnRhbnREdSA9IE1hdGgubWF4KDAsIG1vbnRhbnREdUJydXQgLSByZW1pc2UpO1xyXG4gICAgY29uc3QgbW9udGFudFBheWUgPSBjbGFzc2VGcmFpcy5yZWR1Y2UoXHJcbiAgICAgIChzdW0sIGYpID0+XHJcbiAgICAgICAgc3VtICtcclxuICAgICAgICAocGFpZEJ5RW5yb2xsbWVudEZyYWlzLmdldChgJHtlbnJvbGxtZW50LmlkfToke2YuaWR9YCkgPz8gMCksXHJcbiAgICAgIDAsXHJcbiAgICApO1xyXG4gICAgaWYgKG1vbnRhbnREdSA+IDAgJiYgbW9udGFudFBheWUgPCBtb250YW50RHUpIHtcclxuICAgICAgdW5wYWlkQ291bnQgKz0gMTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIHJldHVybiB1bnBhaWRDb3VudDtcclxufVxyXG5cclxuYXN5bmMgZnVuY3Rpb24gZ2V0Q2FzaGllckRhc2hib2FyZERhdGEoXHJcbiAgYnJhbmNoSWQ6IHN0cmluZyxcclxuICBvcmdhbml6YXRpb25JZDogc3RyaW5nLFxyXG4gIHVzZXJJZDogc3RyaW5nLFxyXG4gIHNlc3Npb246IGFueSxcclxuKSB7XHJcbiAgaWYgKFxyXG4gICAgIShhd2FpdCBjYW5BY2Nlc3NCcmFuY2hBcmVhQXN5bmMoXHJcbiAgICAgIFwiZmluYW5jZVwiLFxyXG4gICAgICBzZXNzaW9uLFxyXG4gICAgICBvcmdhbml6YXRpb25JZCxcclxuICAgICAgYnJhbmNoSWQsXHJcbiAgICApKVxyXG4gICkge1xyXG4gICAgdGhyb3cgbmV3IEVycm9yKFwiQWN0aW9uIG5vbiBhdXRvcmlzw6llXCIpO1xyXG4gIH1cclxuXHJcbiAgY29uc3QgY2FzaGllclNjb3BlID0gcmVzb2x2ZUNhc2hpZXJTZWxmU2NvcGUoc2Vzc2lvbiwgdXNlcklkKTtcclxuICBjb25zdCBjYXNoaWVyRmlsdGVyID0gY2FzaGllclNjb3BlXHJcbiAgICA/IHsgY3JlYXRlZEJ5VXNlcklkOiBjYXNoaWVyU2NvcGUgfVxyXG4gICAgOiB7fTtcclxuXHJcbiAgY29uc3Qgc3RhcnQgPSBuZXcgRGF0ZSgpO1xyXG4gIHN0YXJ0LnNldEhvdXJzKDAsIDAsIDAsIDApO1xyXG4gIGNvbnN0IGVuZCA9IG5ldyBEYXRlKHN0YXJ0KTtcclxuICBlbmQuc2V0RGF0ZShlbmQuZ2V0RGF0ZSgpICsgMSk7XHJcblxyXG4gIGNvbnN0IGN1cnJlbnRZZWFyID0gYXdhaXQgcHJpc21hLnNjaG9vbFllYXIuZmluZEZpcnN0KHtcclxuICAgIHdoZXJlOiB7IGlzQ3VycmVudFllYXI6IHRydWUsIGJyYW5jaElkIH0sXHJcbiAgICBzZWxlY3Q6IHsgaWQ6IHRydWUgfSxcclxuICB9KTtcclxuXHJcbiAgY29uc3QgW1xyXG4gICAgdG9kYXlBZ2csXHJcbiAgICB0b2RheUNvdW50LFxyXG4gICAgdG9kYXlFeHBlbnNlQWdnLFxyXG4gICAgb3BlbmluZ0luY29tZUFnZyxcclxuICAgIG9wZW5pbmdFeHBlbnNlQWdnLFxyXG4gICAgdW5wYWlkQ291bnQsXHJcbiAgICBzZWxlY3RlZEV4Y2hhbmdlUmF0ZSxcclxuICAgIGV4Y2hhbmdlUmF0ZXMsXHJcbiAgXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcclxuICAgIHByaXNtYS5mYW1pbHlQYXltZW50LmFnZ3JlZ2F0ZSh7XHJcbiAgICAgIF9zdW06IHsgYW1vdW50OiB0cnVlIH0sXHJcbiAgICAgIHdoZXJlOiB7XHJcbiAgICAgICAgYnJhbmNoSWQsXHJcbiAgICAgICAgc3RhdHVzOiBcIlZBTElERVwiLFxyXG4gICAgICAgIGNyZWF0ZWRBdDogeyBndGU6IHN0YXJ0LCBsdDogZW5kIH0sXHJcbiAgICAgICAgLi4uY2FzaGllckZpbHRlcixcclxuICAgICAgfSxcclxuICAgIH0pLFxyXG4gICAgcHJpc21hLmZhbWlseVBheW1lbnQuY291bnQoe1xyXG4gICAgICB3aGVyZToge1xyXG4gICAgICAgIGJyYW5jaElkLFxyXG4gICAgICAgIHN0YXR1czogXCJWQUxJREVcIixcclxuICAgICAgICBjcmVhdGVkQXQ6IHsgZ3RlOiBzdGFydCwgbHQ6IGVuZCB9LFxyXG4gICAgICAgIC4uLmNhc2hpZXJGaWx0ZXIsXHJcbiAgICAgIH0sXHJcbiAgICB9KSxcclxuICAgIHByaXNtYS5jYXNoaWVyRXhwZW5zZS5hZ2dyZWdhdGUoe1xyXG4gICAgICBfc3VtOiB7IGFtb3VudDogdHJ1ZSB9LFxyXG4gICAgICB3aGVyZToge1xyXG4gICAgICAgIGJyYW5jaElkLFxyXG4gICAgICAgIGNyZWF0ZWRBdDogeyBndGU6IHN0YXJ0LCBsdDogZW5kIH0sXHJcbiAgICAgICAgLi4uY2FzaGllckZpbHRlcixcclxuICAgICAgfSxcclxuICAgIH0pLFxyXG4gICAgcHJpc21hLmZhbWlseVBheW1lbnQuYWdncmVnYXRlKHtcclxuICAgICAgX3N1bTogeyBhbW91bnQ6IHRydWUgfSxcclxuICAgICAgd2hlcmU6IHtcclxuICAgICAgICBicmFuY2hJZCxcclxuICAgICAgICBzdGF0dXM6IFwiVkFMSURFXCIsXHJcbiAgICAgICAgY3JlYXRlZEF0OiB7IGx0OiBzdGFydCB9LFxyXG4gICAgICAgIC4uLmNhc2hpZXJGaWx0ZXIsXHJcbiAgICAgIH0sXHJcbiAgICB9KSxcclxuICAgIHByaXNtYS5jYXNoaWVyRXhwZW5zZS5hZ2dyZWdhdGUoe1xyXG4gICAgICBfc3VtOiB7IGFtb3VudDogdHJ1ZSB9LFxyXG4gICAgICB3aGVyZToge1xyXG4gICAgICAgIGJyYW5jaElkLFxyXG4gICAgICAgIGNyZWF0ZWRBdDogeyBsdDogc3RhcnQgfSxcclxuICAgICAgICAuLi5jYXNoaWVyRmlsdGVyLFxyXG4gICAgICB9LFxyXG4gICAgfSksXHJcbiAgICBjdXJyZW50WWVhclxyXG4gICAgICA/IGNvdW50VW5wYWlkRW5yb2xsbWVudHMoYnJhbmNoSWQsIGN1cnJlbnRZZWFyLmlkKVxyXG4gICAgICA6IFByb21pc2UucmVzb2x2ZSgwKSxcclxuICAgIHByaXNtYS5leGNoYW5nZVJhdGUuZmluZEZpcnN0KHtcclxuICAgICAgd2hlcmU6IHsgb3JnYW5pemF0aW9uSWQsIGlzU2VsZWN0ZWQ6IHRydWUgfSxcclxuICAgICAgc2VsZWN0OiB7IGZyb21DdXJyZW5jeTogdHJ1ZSB9LFxyXG4gICAgfSksXHJcbiAgICBwcmlzbWEuZXhjaGFuZ2VSYXRlLmZpbmRNYW55KHtcclxuICAgICAgd2hlcmU6IHsgb3JnYW5pemF0aW9uSWQsIGlzQWN0aXZlOiB0cnVlIH0sXHJcbiAgICAgIHNlbGVjdDoge1xyXG4gICAgICAgIGZyb21DdXJyZW5jeTogdHJ1ZSxcclxuICAgICAgICB0b0N1cnJlbmN5OiB0cnVlLFxyXG4gICAgICAgIHJhdGU6IHRydWUsXHJcbiAgICAgICAgaXNBY3RpdmU6IHRydWUsXHJcbiAgICAgICAgaXNTZWxlY3RlZDogdHJ1ZSxcclxuICAgICAgfSxcclxuICAgIH0pLFxyXG4gIF0pO1xyXG5cclxuICBjb25zdCB0b2RheUluY29tZSA9IHRvZGF5QWdnLl9zdW0uYW1vdW50ID8/IDA7XHJcbiAgY29uc3QgdG9kYXlFeHBlbnNlcyA9IHRvZGF5RXhwZW5zZUFnZy5fc3VtLmFtb3VudCA/PyAwO1xyXG4gIGNvbnN0IG9wZW5pbmdCYWxhbmNlID1cclxuICAgIE51bWJlcihvcGVuaW5nSW5jb21lQWdnLl9zdW0uYW1vdW50ID8/IDApIC1cclxuICAgIE51bWJlcihvcGVuaW5nRXhwZW5zZUFnZy5fc3VtLmFtb3VudCA/PyAwKTtcclxuXHJcbiAgcmV0dXJuIHtcclxuICAgIHRvZGF5SW5jb21lLFxyXG4gICAgdG9kYXlDb3VudCxcclxuICAgIHRvZGF5RXhwZW5zZXMsXHJcbiAgICBvcGVuaW5nQmFsYW5jZSxcclxuICAgIG5ldEJhbGFuY2U6IG9wZW5pbmdCYWxhbmNlICsgdG9kYXlJbmNvbWUgLSB0b2RheUV4cGVuc2VzLFxyXG4gICAgdW5wYWlkSW52b2ljZXM6IHVucGFpZENvdW50LFxyXG4gICAgc2NvcGVkVG9TZWxmOiBCb29sZWFuKGNhc2hpZXJTY29wZSksXHJcbiAgICBjdXJyZW5jeTpcclxuICAgICAgc2VsZWN0ZWRFeGNoYW5nZVJhdGU/LmZyb21DdXJyZW5jeSA/PyBnZXRCYXNlQ3VycmVuY3koZXhjaGFuZ2VSYXRlcyksXHJcbiAgfTtcclxufVxyXG5cclxuYXN5bmMgZnVuY3Rpb24gZ2V0VGVhY2hlckRhc2hib2FyZERhdGEoYnJhbmNoSWQ6IHN0cmluZywgdXNlcklkOiBzdHJpbmcpIHtcclxuICBjb25zdCB0ZWFjaGVyID0gYXdhaXQgcHJpc21hLnRlYWNoZXIuZmluZEZpcnN0KHtcclxuICAgIHdoZXJlOiB7XHJcbiAgICAgIGJyYW5jaE1lbWJlcjoge1xyXG4gICAgICAgIGJyYW5jaElkLFxyXG4gICAgICAgIG1lbWJlcjogeyB1c2VySWQgfSxcclxuICAgICAgfSxcclxuICAgIH0sXHJcbiAgICBzZWxlY3Q6IHsgaWQ6IHRydWUgfSxcclxuICB9KTtcclxuXHJcbiAgaWYgKCF0ZWFjaGVyKSB7XHJcbiAgICByZXR1cm4ge1xyXG4gICAgICB0ZWFjaGVySWQ6IG51bGwgYXMgc3RyaW5nIHwgbnVsbCxcclxuICAgICAgY2xhc3NlczogW10gYXMgeyBpZDogc3RyaW5nOyBuYW1lOiBzdHJpbmcgfVtdLFxyXG4gICAgICB0b2RheUNvdXJzZXM6IFtdIGFzIHtcclxuICAgICAgICBpZDogc3RyaW5nO1xyXG4gICAgICAgIGNvdXJzZU5hbWU6IHN0cmluZztcclxuICAgICAgICBjbGFzc05hbWU6IHN0cmluZztcclxuICAgICAgICBob3VyOiBzdHJpbmc7XHJcbiAgICAgIH1bXSxcclxuICAgICAgYXNzaWdubWVudENvdW50OiAwLFxyXG4gICAgfTtcclxuICB9XHJcblxyXG4gIGNvbnN0IHRvZGF5ID0gSlNfREFZX1RPX1BSSVNNQVtuZXcgRGF0ZSgpLmdldERheSgpXSE7XHJcblxyXG4gIGNvbnN0IFt0ZWFjaGluZ3MsIHRvZGF5U2NoZWR1bGVzXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcclxuICAgIHByaXNtYS50ZWFjaGluZy5maW5kTWFueSh7XHJcbiAgICAgIHdoZXJlOiB7XHJcbiAgICAgICAgdGVhY2hlcklkOiB0ZWFjaGVyLmlkLFxyXG4gICAgICAgIHNjaG9vbFllYXI6IHsgaXNDdXJyZW50WWVhcjogdHJ1ZSwgYnJhbmNoSWQsIGlzQXJjaGl2ZWQ6IGZhbHNlIH0sXHJcbiAgICAgICAgT1I6IFt7IHN0YXR1c1RlYWNoaW5nOiB0cnVlIH0sIHsgc3RhdHVzVGVhY2hpbmc6IG51bGwgfV0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHNlbGVjdDoge1xyXG4gICAgICAgIGlkOiB0cnVlLFxyXG4gICAgICAgIGNsYXNzZTogeyBzZWxlY3Q6IHsgaWQ6IHRydWUsIG5hbWVDbGFzc2U6IHRydWUgfSB9LFxyXG4gICAgICAgIGNvdXJzOiB7IHNlbGVjdDogeyBpZDogdHJ1ZSwgbmFtZUNvdXJzOiB0cnVlIH0gfSxcclxuICAgICAgfSxcclxuICAgIH0pLFxyXG4gICAgcHJpc21hLnNjaGVkdWxlLmZpbmRNYW55KHtcclxuICAgICAgd2hlcmU6IHtcclxuICAgICAgICBkYXk6IHRvZGF5LFxyXG4gICAgICAgIGlzQXJjaGl2ZWQ6IGZhbHNlLFxyXG4gICAgICAgIHRlYWNoaW5nOiB7XHJcbiAgICAgICAgICB0ZWFjaGVySWQ6IHRlYWNoZXIuaWQsXHJcbiAgICAgICAgICBzY2hvb2xZZWFyOiB7IGlzQ3VycmVudFllYXI6IHRydWUsIGJyYW5jaElkLCBpc0FyY2hpdmVkOiBmYWxzZSB9LFxyXG4gICAgICAgIH0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHNlbGVjdDoge1xyXG4gICAgICAgIGlkOiB0cnVlLFxyXG4gICAgICAgIGhvdXI6IHRydWUsXHJcbiAgICAgICAgdGVhY2hpbmc6IHtcclxuICAgICAgICAgIHNlbGVjdDoge1xyXG4gICAgICAgICAgICBjb3VyczogeyBzZWxlY3Q6IHsgbmFtZUNvdXJzOiB0cnVlIH0gfSxcclxuICAgICAgICAgICAgY2xhc3NlOiB7IHNlbGVjdDogeyBuYW1lQ2xhc3NlOiB0cnVlIH0gfSxcclxuICAgICAgICAgIH0sXHJcbiAgICAgICAgfSxcclxuICAgICAgfSxcclxuICAgICAgb3JkZXJCeTogeyBob3VyOiBcImFzY1wiIH0sXHJcbiAgICB9KSxcclxuICBdKTtcclxuXHJcbiAgY29uc3QgY2xhc3NNYXAgPSBuZXcgTWFwPHN0cmluZywgc3RyaW5nPigpO1xyXG4gIGZvciAoY29uc3QgdGVhY2hpbmcgb2YgdGVhY2hpbmdzKSB7XHJcbiAgICBpZiAodGVhY2hpbmcuY2xhc3NlPy5pZCkge1xyXG4gICAgICBjbGFzc01hcC5zZXQodGVhY2hpbmcuY2xhc3NlLmlkLCB0ZWFjaGluZy5jbGFzc2UubmFtZUNsYXNzZSk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICByZXR1cm4ge1xyXG4gICAgdGVhY2hlcklkOiB0ZWFjaGVyLmlkLFxyXG4gICAgY2xhc3NlczogQXJyYXkuZnJvbShjbGFzc01hcC5lbnRyaWVzKCkpLm1hcCgoW2lkLCBuYW1lXSkgPT4gKHsgaWQsIG5hbWUgfSkpLFxyXG4gICAgdG9kYXlDb3Vyc2VzOiB0b2RheVNjaGVkdWxlcy5tYXAoKHNsb3QpID0+ICh7XHJcbiAgICAgIGlkOiBzbG90LmlkLFxyXG4gICAgICBjb3Vyc2VOYW1lOiBzbG90LnRlYWNoaW5nPy5jb3Vycz8ubmFtZUNvdXJzID8/IFwiQ291cnNcIixcclxuICAgICAgY2xhc3NOYW1lOiBzbG90LnRlYWNoaW5nPy5jbGFzc2U/Lm5hbWVDbGFzc2UgPz8gXCLigJRcIixcclxuICAgICAgaG91cjogc2xvdC5ob3VyXHJcbiAgICAgICAgPyBuZXcgRGF0ZShzbG90LmhvdXIpLnRvTG9jYWxlVGltZVN0cmluZyhcImZyLUZSXCIsIHtcclxuICAgICAgICAgICAgaG91cjogXCIyLWRpZ2l0XCIsXHJcbiAgICAgICAgICAgIG1pbnV0ZTogXCIyLWRpZ2l0XCIsXHJcbiAgICAgICAgICB9KVxyXG4gICAgICAgIDogXCLigJRcIixcclxuICAgIH0pKSxcclxuICAgIGFzc2lnbm1lbnRDb3VudDogdGVhY2hpbmdzLmxlbmd0aCxcclxuICB9O1xyXG59XHJcblxyXG5hc3luYyBmdW5jdGlvbiBnZXRTdHVkZW50RGFzaGJvYXJkRGF0YShicmFuY2hJZDogc3RyaW5nLCB1c2VySWQ6IHN0cmluZykge1xyXG4gIGNvbnN0IHN0dWRlbnQgPSBhd2FpdCBwcmlzbWEuc3R1ZGVudC5maW5kRmlyc3Qoe1xyXG4gICAgd2hlcmU6IHtcclxuICAgICAgYnJhbmNoTWVtYmVyOiB7XHJcbiAgICAgICAgYnJhbmNoSWQsXHJcbiAgICAgICAgbWVtYmVyOiB7IHVzZXJJZCB9LFxyXG4gICAgICB9LFxyXG4gICAgfSxcclxuICAgIHNlbGVjdDoge1xyXG4gICAgICBpZDogdHJ1ZSxcclxuICAgICAgYnJhbmNoTWVtYmVyOiB7XHJcbiAgICAgICAgc2VsZWN0OiB7XHJcbiAgICAgICAgICBtZW1iZXI6IHtcclxuICAgICAgICAgICAgc2VsZWN0OiB7XHJcbiAgICAgICAgICAgICAgdXNlcjoge1xyXG4gICAgICAgICAgICAgICAgc2VsZWN0OiB7IHByZW5vbTogdHJ1ZSwgbmFtZTogdHJ1ZSwgcG9zdG5vbTogdHJ1ZSB9LFxyXG4gICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICB9LFxyXG4gICAgICAgIH0sXHJcbiAgICAgIH0sXHJcbiAgICAgIGNsYXNzRW5yb2xsbWVudDoge1xyXG4gICAgICAgIHdoZXJlOiB7XHJcbiAgICAgICAgICBicmFuY2hJZCxcclxuICAgICAgICAgIHN0YXR1c0Vucm9sbG1lbnQ6IHRydWUsXHJcbiAgICAgICAgICBzY2hvb2xZZWFyOiB7IGlzQ3VycmVudFllYXI6IHRydWUsIGJyYW5jaElkIH0sXHJcbiAgICAgICAgfSxcclxuICAgICAgICB0YWtlOiAxLFxyXG4gICAgICAgIHNlbGVjdDoge1xyXG4gICAgICAgICAgY2xhc3NlOiB7IHNlbGVjdDogeyBuYW1lQ2xhc3NlOiB0cnVlIH0gfSxcclxuICAgICAgICAgIHNjaG9vbFllYXI6IHsgc2VsZWN0OiB7IG5hbWVZZWFyOiB0cnVlIH0gfSxcclxuICAgICAgICB9LFxyXG4gICAgICB9LFxyXG4gICAgfSxcclxuICB9KTtcclxuXHJcbiAgaWYgKCFzdHVkZW50KSByZXR1cm4gbnVsbDtcclxuXHJcbiAgY29uc3QgZW5yb2xsbWVudCA9IHN0dWRlbnQuY2xhc3NFbnJvbGxtZW50WzBdO1xyXG4gIHJldHVybiB7XHJcbiAgICBzdHVkZW50SWQ6IHN0dWRlbnQuaWQsXHJcbiAgICBuYW1lOiBmb3JtYXRQZXJzb25OYW1lKHN0dWRlbnQuYnJhbmNoTWVtYmVyPy5tZW1iZXI/LnVzZXIpLFxyXG4gICAgY2xhc3NOYW1lOiBlbnJvbGxtZW50Py5jbGFzc2U/Lm5hbWVDbGFzc2UgPz8gbnVsbCxcclxuICAgIHNjaG9vbFllYXI6IGVucm9sbG1lbnQ/LnNjaG9vbFllYXI/Lm5hbWVZZWFyID8/IG51bGwsXHJcbiAgfTtcclxufVxyXG5cclxuYXN5bmMgZnVuY3Rpb24gZ2V0UGFyZW50QW5udWFsU2F0aXNmYWN0aW9uKFxyXG4gIGJyYW5jaElkOiBzdHJpbmcsXHJcbiAgdXNlcklkOiBzdHJpbmcsXHJcbikge1xyXG4gIGNvbnN0IFtjdXJyZW50WWVhciwgcGFyZW50XSA9IGF3YWl0IFByb21pc2UuYWxsKFtcclxuICAgIHByaXNtYS5zY2hvb2xZZWFyLmZpbmRGaXJzdCh7XHJcbiAgICAgIHdoZXJlOiB7IGlzQ3VycmVudFllYXI6IHRydWUsIGJyYW5jaElkIH0sXHJcbiAgICAgIHNlbGVjdDogeyBpZDogdHJ1ZSwgbmFtZVllYXI6IHRydWUgfSxcclxuICAgIH0pLFxyXG4gICAgcHJpc21hLnBhcmVudC5maW5kRmlyc3Qoe1xyXG4gICAgICB3aGVyZToge1xyXG4gICAgICAgIGJyYW5jaE1lbWJlcjoge1xyXG4gICAgICAgICAgYnJhbmNoSWQsXHJcbiAgICAgICAgICBtZW1iZXI6IHsgdXNlcklkIH0sXHJcbiAgICAgICAgfSxcclxuICAgICAgfSxcclxuICAgICAgc2VsZWN0OiB7IGlkOiB0cnVlIH0sXHJcbiAgICB9KSxcclxuICBdKTtcclxuXHJcbiAgaWYgKCFjdXJyZW50WWVhcikge1xyXG4gICAgcmV0dXJuIHtcclxuICAgICAgcGVyY2VudGFnZTogMCxcclxuICAgICAgZmVlZGJhY2tDb3VudDogMCxcclxuICAgICAgc2Nob29sWWVhckxhYmVsOiBudWxsIGFzIHN0cmluZyB8IG51bGwsXHJcbiAgICAgIG15QXZlcmFnZVJhdGluZzogbnVsbCBhcyBudW1iZXIgfCBudWxsLFxyXG4gICAgICBteUZlZWRiYWNrQ291bnQ6IDAsXHJcbiAgICB9O1xyXG4gIH1cclxuXHJcbiAgY29uc3QgeWVhckZlZWRiYWNrcyA9IGF3YWl0IHByaXNtYS5wYXJlbnRGZWVkYmFjay5maW5kTWFueSh7XHJcbiAgICB3aGVyZToge1xyXG4gICAgICBicmFuY2hJZCxcclxuICAgICAgc2Nob29sWWVhcklkOiBjdXJyZW50WWVhci5pZCxcclxuICAgIH0sXHJcbiAgICBzZWxlY3Q6IHsgcmF0aW5nOiB0cnVlLCBwYXJlbnRJZDogdHJ1ZSB9LFxyXG4gIH0pO1xyXG5cclxuICBjb25zdCBmZWVkYmFja0NvdW50ID0geWVhckZlZWRiYWNrcy5sZW5ndGg7XHJcbiAgY29uc3Qgc2F0aXNmaWVkQ291bnQgPSB5ZWFyRmVlZGJhY2tzLmZpbHRlcigoZikgPT4gZi5yYXRpbmcgPj0gNCkubGVuZ3RoO1xyXG4gIGNvbnN0IG1pbmUgPSBwYXJlbnRcclxuICAgID8geWVhckZlZWRiYWNrcy5maWx0ZXIoKGYpID0+IGYucGFyZW50SWQgPT09IHBhcmVudC5pZClcclxuICAgIDogW107XHJcbiAgY29uc3QgbXlGZWVkYmFja0NvdW50ID0gbWluZS5sZW5ndGg7XHJcbiAgY29uc3QgbXlBdmVyYWdlUmF0aW5nID1cclxuICAgIG15RmVlZGJhY2tDb3VudCA+IDBcclxuICAgICAgPyBNYXRoLnJvdW5kKFxyXG4gICAgICAgICAgKG1pbmUucmVkdWNlKChzdW0sIGYpID0+IHN1bSArIGYucmF0aW5nLCAwKSAvIG15RmVlZGJhY2tDb3VudCkgKiAxMCxcclxuICAgICAgICApIC8gMTBcclxuICAgICAgOiBudWxsO1xyXG5cclxuICByZXR1cm4ge1xyXG4gICAgcGVyY2VudGFnZTpcclxuICAgICAgZmVlZGJhY2tDb3VudCA+IDBcclxuICAgICAgICA/IE1hdGgucm91bmQoKHNhdGlzZmllZENvdW50IC8gZmVlZGJhY2tDb3VudCkgKiAxMDApXHJcbiAgICAgICAgOiAwLFxyXG4gICAgZmVlZGJhY2tDb3VudCxcclxuICAgIHNjaG9vbFllYXJMYWJlbDogY3VycmVudFllYXIubmFtZVllYXIsXHJcbiAgICBteUF2ZXJhZ2VSYXRpbmcsXHJcbiAgICBteUZlZWRiYWNrQ291bnQsXHJcbiAgfTtcclxufVxyXG5cclxuYXN5bmMgZnVuY3Rpb24gZ2V0UGFyZW50RGFzaGJvYXJkRGF0YShcclxuICBicmFuY2hJZDogc3RyaW5nLFxyXG4gIHVzZXJJZDogc3RyaW5nLFxyXG4gIG9yZ2FuaXphdGlvbklkOiBzdHJpbmcsXHJcbikge1xyXG4gIGNvbnN0IGNoaWxkcmVuID0gYXdhaXQgcHJpc21hLnN0dWRlbnQuZmluZE1hbnkoe1xyXG4gICAgd2hlcmU6IHtcclxuICAgICAgYnJhbmNoTWVtYmVyOiB7IGJyYW5jaElkIH0sXHJcbiAgICAgIHBhcmVudDoge1xyXG4gICAgICAgIGJyYW5jaE1lbWJlcjoge1xyXG4gICAgICAgICAgYnJhbmNoSWQsXHJcbiAgICAgICAgICBtZW1iZXI6IHsgdXNlcklkIH0sXHJcbiAgICAgICAgfSxcclxuICAgICAgfSxcclxuICAgIH0sXHJcbiAgICBzZWxlY3Q6IHtcclxuICAgICAgaWQ6IHRydWUsXHJcbiAgICAgIHBhcmVudElkOiB0cnVlLFxyXG4gICAgICBicmFuY2hNZW1iZXI6IHtcclxuICAgICAgICBzZWxlY3Q6IHtcclxuICAgICAgICAgIG1lbWJlcjoge1xyXG4gICAgICAgICAgICBzZWxlY3Q6IHtcclxuICAgICAgICAgICAgICB1c2VyOiB7XHJcbiAgICAgICAgICAgICAgICBzZWxlY3Q6IHsgcHJlbm9tOiB0cnVlLCBuYW1lOiB0cnVlLCBwb3N0bm9tOiB0cnVlIH0sXHJcbiAgICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgfSxcclxuICAgICAgICAgIH0sXHJcbiAgICAgICAgfSxcclxuICAgICAgfSxcclxuICAgICAgY2xhc3NFbnJvbGxtZW50OiB7XHJcbiAgICAgICAgd2hlcmU6IHtcclxuICAgICAgICAgIGJyYW5jaElkLFxyXG4gICAgICAgICAgc3RhdHVzRW5yb2xsbWVudDogdHJ1ZSxcclxuICAgICAgICAgIHNjaG9vbFllYXI6IHsgaXNDdXJyZW50WWVhcjogdHJ1ZSwgYnJhbmNoSWQgfSxcclxuICAgICAgICB9LFxyXG4gICAgICAgIHRha2U6IDEsXHJcbiAgICAgICAgc2VsZWN0OiB7XHJcbiAgICAgICAgICBpZDogdHJ1ZSxcclxuICAgICAgICAgIGNsYXNzZUlkOiB0cnVlLFxyXG4gICAgICAgICAgY2xhc3NlOiB7IHNlbGVjdDogeyBuYW1lQ2xhc3NlOiB0cnVlIH0gfSxcclxuICAgICAgICB9LFxyXG4gICAgICB9LFxyXG4gICAgfSxcclxuICB9KTtcclxuXHJcbiAgY29uc3QgbWFwcGVkQ2hpbGRyZW4gPSBjaGlsZHJlbi5tYXAoKGNoaWxkKSA9PiAoe1xyXG4gICAgaWQ6IGNoaWxkLmlkLFxyXG4gICAgbmFtZTogZm9ybWF0UGVyc29uTmFtZShjaGlsZC5icmFuY2hNZW1iZXI/Lm1lbWJlcj8udXNlciksXHJcbiAgICBjbGFzc05hbWU6IGNoaWxkLmNsYXNzRW5yb2xsbWVudFswXT8uY2xhc3NlPy5uYW1lQ2xhc3NlID8/IG51bGwsXHJcbiAgfSkpO1xyXG5cclxuICBjb25zdCBlbnJvbGxtZW50cyA9IGNoaWxkcmVuXHJcbiAgICAubWFwKChjaGlsZCkgPT4ge1xyXG4gICAgICBjb25zdCBlbnJvbGxtZW50ID0gY2hpbGQuY2xhc3NFbnJvbGxtZW50WzBdO1xyXG4gICAgICBpZiAoIWVucm9sbG1lbnQpIHJldHVybiBudWxsO1xyXG4gICAgICByZXR1cm4ge1xyXG4gICAgICAgIGlkOiBlbnJvbGxtZW50LmlkLFxyXG4gICAgICAgIGNsYXNzZUlkOiBlbnJvbGxtZW50LmNsYXNzZUlkLFxyXG4gICAgICAgIHBhcmVudElkOiBjaGlsZC5wYXJlbnRJZCxcclxuICAgICAgfTtcclxuICAgIH0pXHJcbiAgICAuZmlsdGVyKChyb3cpOiByb3cgaXMgTm9uTnVsbGFibGU8dHlwZW9mIHJvdz4gPT4gQm9vbGVhbihyb3cpKTtcclxuXHJcbiAgY29uc3QgcGFyZW50SWQgPSBlbnJvbGxtZW50c1swXT8ucGFyZW50SWQgPz8gY2hpbGRyZW5bMF0/LnBhcmVudElkID8/IG51bGw7XHJcblxyXG4gIGNvbnN0IGVtcHR5RmluYW5jZSA9IHtcclxuICAgIHRvdGFsRHVlOiAwLFxyXG4gICAgdG90YWxQYWlkOiAwLFxyXG4gICAgdG90YWxSZW1haW5pbmc6IDAsXHJcbiAgICBjdXJyZW5jeTogXCJVU0RcIixcclxuICB9O1xyXG5cclxuICBjb25zdCBjbGFzc2VJZHMgPSBBcnJheS5mcm9tKFxyXG4gICAgbmV3IFNldChlbnJvbGxtZW50cy5tYXAoKGUpID0+IGUuY2xhc3NlSWQpLmZpbHRlcihCb29sZWFuKSksXHJcbiAgKTtcclxuXHJcbiAgY29uc3QgW3NhdGlzZmFjdGlvbiwgY3VycmVudFllYXJdID0gYXdhaXQgUHJvbWlzZS5hbGwoW1xyXG4gICAgZ2V0UGFyZW50QW5udWFsU2F0aXNmYWN0aW9uKGJyYW5jaElkLCB1c2VySWQpLFxyXG4gICAgcHJpc21hLnNjaG9vbFllYXIuZmluZEZpcnN0KHtcclxuICAgICAgd2hlcmU6IHsgaXNDdXJyZW50WWVhcjogdHJ1ZSwgYnJhbmNoSWQgfSxcclxuICAgICAgc2VsZWN0OiB7IGlkOiB0cnVlIH0sXHJcbiAgICB9KSxcclxuICBdKTtcclxuXHJcbiAgY29uc3QgYW5ub3VuY2VtZW50c0RhdGEgPSBhd2FpdCBidWlsZFN0dWRlbnRBbm5vdW5jZW1lbnRzRGF0YShcclxuICAgIGJyYW5jaElkLFxyXG4gICAgb3JnYW5pemF0aW9uSWQsXHJcbiAgICBjbGFzc2VJZHMsXHJcbiAgICBjdXJyZW50WWVhcj8uaWQgPz8gbnVsbCxcclxuICApO1xyXG5cclxuICBjb25zdCBhbm5vdW5jZW1lbnRzID0gYW5ub3VuY2VtZW50c0RhdGEuaXRlbXMuc2xpY2UoMCwgOCkubWFwKChpdGVtKSA9PiAoe1xyXG4gICAgaWQ6IGl0ZW0uaWQsXHJcbiAgICB0aXRsZTogaXRlbS50aXRsZSxcclxuICAgIGRlc2NyaXB0aW9uOiBpdGVtLmRlc2NyaXB0aW9uLFxyXG4gICAgZGF0ZVN0YXJ0TGFiZWw6IGl0ZW0uZGF0ZVN0YXJ0TGFiZWwsXHJcbiAgICBhdWRpZW5jZUxhYmVsOiBpdGVtLmF1ZGllbmNlTGFiZWwsXHJcbiAgICBhdWRpZW5jZVNjb3BlOiBpdGVtLmF1ZGllbmNlU2NvcGUsXHJcbiAgICBldmVudFR5cGVOYW1lOiBpdGVtLmV2ZW50VHlwZU5hbWUsXHJcbiAgfSkpO1xyXG5cclxuICBpZiAoZW5yb2xsbWVudHMubGVuZ3RoID09PSAwIHx8ICFjdXJyZW50WWVhcikge1xyXG4gICAgcmV0dXJuIHtcclxuICAgICAgY2hpbGRyZW46IG1hcHBlZENoaWxkcmVuLFxyXG4gICAgICBmaW5hbmNlOiBlbXB0eUZpbmFuY2UsXHJcbiAgICAgIHNhdGlzZmFjdGlvbixcclxuICAgICAgYW5ub3VuY2VtZW50cyxcclxuICAgIH07XHJcbiAgfVxyXG5cclxuICBjb25zdCBbZnJhaXNMaXN0LCBzZWxlY3RlZEV4Y2hhbmdlUmF0ZSwgZXhjaGFuZ2VSYXRlcywgZGlzY291bnRdID1cclxuICAgIGF3YWl0IFByb21pc2UuYWxsKFtcclxuICAgICAgcHJpc21hLmZyYWlzLmZpbmRNYW55KHtcclxuICAgICAgICB3aGVyZToge1xyXG4gICAgICAgICAgYnJhbmNoSWQsXHJcbiAgICAgICAgICBzdGF0dXNGcmFpczogdHJ1ZSxcclxuICAgICAgICAgIHNjaG9vbFllYXJJZDogY3VycmVudFllYXIuaWQsXHJcbiAgICAgICAgICBjbGFzc2VJZDogeyBpbjogY2xhc3NlSWRzIH0sXHJcbiAgICAgICAgfSxcclxuICAgICAgICBzZWxlY3Q6IHtcclxuICAgICAgICAgIGlkOiB0cnVlLFxyXG4gICAgICAgICAgY2xhc3NlSWQ6IHRydWUsXHJcbiAgICAgICAgICBtb250YW50RnJhaXM6IHRydWUsXHJcbiAgICAgICAgICB0eXBlRnJhaXNJZDogdHJ1ZSxcclxuICAgICAgICAgIGlzT3B0aW9uYWw6IHRydWUsXHJcbiAgICAgICAgfSxcclxuICAgICAgfSksXHJcbiAgICAgIHByaXNtYS5leGNoYW5nZVJhdGUuZmluZEZpcnN0KHtcclxuICAgICAgICB3aGVyZTogeyBvcmdhbml6YXRpb25JZCwgaXNTZWxlY3RlZDogdHJ1ZSB9LFxyXG4gICAgICAgIHNlbGVjdDogeyBmcm9tQ3VycmVuY3k6IHRydWUgfSxcclxuICAgICAgfSksXHJcbiAgICAgIHByaXNtYS5leGNoYW5nZVJhdGUuZmluZE1hbnkoe1xyXG4gICAgICAgIHdoZXJlOiB7IG9yZ2FuaXphdGlvbklkLCBpc0FjdGl2ZTogdHJ1ZSB9LFxyXG4gICAgICAgIHNlbGVjdDoge1xyXG4gICAgICAgICAgZnJvbUN1cnJlbmN5OiB0cnVlLFxyXG4gICAgICAgICAgdG9DdXJyZW5jeTogdHJ1ZSxcclxuICAgICAgICAgIHJhdGU6IHRydWUsXHJcbiAgICAgICAgICBpc0FjdGl2ZTogdHJ1ZSxcclxuICAgICAgICAgIGlzU2VsZWN0ZWQ6IHRydWUsXHJcbiAgICAgICAgfSxcclxuICAgICAgfSksXHJcbiAgICAgIHBhcmVudElkXHJcbiAgICAgICAgPyBnZXRCZXN0RGlzY291bnRJbmZvKHByaXNtYSwgcGFyZW50SWQsIGJyYW5jaElkKVxyXG4gICAgICAgIDogUHJvbWlzZS5yZXNvbHZlKHtcclxuICAgICAgICAgICAgcGVyY2VudGFnZTogMCxcclxuICAgICAgICAgICAgdHlwZUZyYWlzSWQ6IG51bGwsXHJcbiAgICAgICAgICAgIHR5cGVGcmFpc05hbWU6IG51bGwsXHJcbiAgICAgICAgICB9KSxcclxuICAgIF0pO1xyXG5cclxuICBjb25zdCBmcmFpc0J5Q2xhc3NlID0gbmV3IE1hcDxcclxuICAgIHN0cmluZyxcclxuICAgIEFycmF5PHtcclxuICAgICAgaWQ6IHN0cmluZztcclxuICAgICAgbW9udGFudDogbnVtYmVyO1xyXG4gICAgICB0eXBlRnJhaXNJZDogc3RyaW5nIHwgbnVsbDtcclxuICAgICAgaXNPcHRpb25hbDogYm9vbGVhbjtcclxuICAgIH0+XHJcbiAgPigpO1xyXG4gIGNvbnN0IGZyYWlzSWRzOiBzdHJpbmdbXSA9IFtdO1xyXG4gIGZvciAoY29uc3QgZnJhaXMgb2YgZnJhaXNMaXN0KSB7XHJcbiAgICBmcmFpc0lkcy5wdXNoKGZyYWlzLmlkKTtcclxuICAgIGNvbnN0IGxpc3QgPSBmcmFpc0J5Q2xhc3NlLmdldChmcmFpcy5jbGFzc2VJZCkgPz8gW107XHJcbiAgICBsaXN0LnB1c2goe1xyXG4gICAgICBpZDogZnJhaXMuaWQsXHJcbiAgICAgIG1vbnRhbnQ6IE51bWJlcihmcmFpcy5tb250YW50RnJhaXMpLFxyXG4gICAgICB0eXBlRnJhaXNJZDogZnJhaXMudHlwZUZyYWlzSWQsXHJcbiAgICAgIGlzT3B0aW9uYWw6IEJvb2xlYW4oZnJhaXMuaXNPcHRpb25hbCksXHJcbiAgICB9KTtcclxuICAgIGZyYWlzQnlDbGFzc2Uuc2V0KGZyYWlzLmNsYXNzZUlkLCBsaXN0KTtcclxuICB9XHJcblxyXG4gIGNvbnN0IGVucm9sbG1lbnRJZHMgPSBlbnJvbGxtZW50cy5tYXAoKGUpID0+IGUuaWQpO1xyXG4gIGNvbnN0IHBhaWRCeUVucm9sbG1lbnRGcmFpcyA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XHJcblxyXG4gIGlmIChlbnJvbGxtZW50SWRzLmxlbmd0aCA+IDAgJiYgZnJhaXNJZHMubGVuZ3RoID4gMCkge1xyXG4gICAgY29uc3QgYWdncmVnYXRlcyA9IGF3YWl0IHByaXNtYS5mYW1pbHlQYXltZW50Lmdyb3VwQnkoe1xyXG4gICAgICBieTogW1wiY2xhc3NFbnJvbGxtZW50SWRcIiwgXCJmcmFpc0lkXCJdLFxyXG4gICAgICB3aGVyZToge1xyXG4gICAgICAgIGJyYW5jaElkLFxyXG4gICAgICAgIGNsYXNzRW5yb2xsbWVudElkOiB7IGluOiBlbnJvbGxtZW50SWRzIH0sXHJcbiAgICAgICAgZnJhaXNJZDogeyBpbjogZnJhaXNJZHMgfSxcclxuICAgICAgICBzdGF0dXM6IFwiVkFMSURFXCIsXHJcbiAgICAgIH0sXHJcbiAgICAgIF9zdW06IHsgYW1vdW50OiB0cnVlIH0sXHJcbiAgICB9KTtcclxuXHJcbiAgICBmb3IgKGNvbnN0IHJvdyBvZiBhZ2dyZWdhdGVzKSB7XHJcbiAgICAgIHBhaWRCeUVucm9sbG1lbnRGcmFpcy5zZXQoXHJcbiAgICAgICAgYCR7cm93LmNsYXNzRW5yb2xsbWVudElkfToke3Jvdy5mcmFpc0lkfWAsXHJcbiAgICAgICAgTnVtYmVyKHJvdy5fc3VtLmFtb3VudCA/PyAwKSxcclxuICAgICAgKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIGxldCB0b3RhbER1ZSA9IDA7XHJcbiAgbGV0IHRvdGFsUGFpZCA9IDA7XHJcbiAgbGV0IHRvdGFsUmVtYWluaW5nID0gMDtcclxuXHJcbiAgZm9yIChjb25zdCBlbnJvbGxtZW50IG9mIGVucm9sbG1lbnRzKSB7XHJcbiAgICBjb25zdCBjbGFzc2VGcmFpcyA9IChmcmFpc0J5Q2xhc3NlLmdldChlbnJvbGxtZW50LmNsYXNzZUlkKSA/PyBbXSkuZmlsdGVyKFxyXG4gICAgICAoZikgPT5cclxuICAgICAgICBpc0ZyYWlzQ2hhcmdlZE9uQWNjb3VudChcclxuICAgICAgICAgIGYuaXNPcHRpb25hbCxcclxuICAgICAgICAgIHBhaWRCeUVucm9sbG1lbnRGcmFpcy5nZXQoYCR7ZW5yb2xsbWVudC5pZH06JHtmLmlkfWApID8/IDAsXHJcbiAgICAgICAgKSxcclxuICAgICk7XHJcbiAgICBjb25zdCBtb250YW50RHVCcnV0ID0gY2xhc3NlRnJhaXMucmVkdWNlKChzdW0sIGYpID0+IHN1bSArIGYubW9udGFudCwgMCk7XHJcbiAgICBjb25zdCByZW1pc2UgPSBjb21wdXRlU2NvcGVkRGlzY291bnRBbW91bnQoXHJcbiAgICAgIGNsYXNzZUZyYWlzLm1hcCgoZikgPT4gKHtcclxuICAgICAgICBiYXNlOiBmLm1vbnRhbnQsXHJcbiAgICAgICAgdHlwZUZyYWlzSWQ6IGYudHlwZUZyYWlzSWQsXHJcbiAgICAgIH0pKSxcclxuICAgICAgZGlzY291bnQsXHJcbiAgICApO1xyXG4gICAgY29uc3QgbW9udGFudER1ID0gTWF0aC5tYXgoMCwgbW9udGFudER1QnJ1dCAtIHJlbWlzZSk7XHJcbiAgICBjb25zdCBtb250YW50UGF5ZSA9IGNsYXNzZUZyYWlzLnJlZHVjZShcclxuICAgICAgKHN1bSwgZikgPT5cclxuICAgICAgICBzdW0gK1xyXG4gICAgICAgIChwYWlkQnlFbnJvbGxtZW50RnJhaXMuZ2V0KGAke2Vucm9sbG1lbnQuaWR9OiR7Zi5pZH1gKSA/PyAwKSxcclxuICAgICAgMCxcclxuICAgICk7XHJcbiAgICBjb25zdCByZXN0ZSA9IE1hdGgubWF4KDAsIG1vbnRhbnREdSAtIG1vbnRhbnRQYXllKTtcclxuXHJcbiAgICB0b3RhbER1ZSArPSBtb250YW50RHU7XHJcbiAgICB0b3RhbFBhaWQgKz0gbW9udGFudFBheWU7XHJcbiAgICB0b3RhbFJlbWFpbmluZyArPSByZXN0ZTtcclxuICB9XHJcblxyXG4gIHJldHVybiB7XHJcbiAgICBjaGlsZHJlbjogbWFwcGVkQ2hpbGRyZW4sXHJcbiAgICBmaW5hbmNlOiB7XHJcbiAgICAgIHRvdGFsRHVlLFxyXG4gICAgICB0b3RhbFBhaWQsXHJcbiAgICAgIHRvdGFsUmVtYWluaW5nLFxyXG4gICAgICBjdXJyZW5jeTpcclxuICAgICAgICBzZWxlY3RlZEV4Y2hhbmdlUmF0ZT8uZnJvbUN1cnJlbmN5ID8/IGdldEJhc2VDdXJyZW5jeShleGNoYW5nZVJhdGVzKSxcclxuICAgIH0sXHJcbiAgICBzYXRpc2ZhY3Rpb24sXHJcbiAgICBhbm5vdW5jZW1lbnRzLFxyXG4gIH07XHJcbn1cclxuXHJcbi8qKiBCdW5kbGUgZGFzaGJvYXJkIDogYmxvY3MgY2hhcmfDqXMgc2Vsb24gbGEgdmFyaWFudGUgZGUgcsO0bGUgKHVuaXQtMDNiKS4gKi9cclxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldEJyYW5jaERhc2hib2FyZERhdGEocGFyYW1zOiB7XHJcbiAgYnJhbmNoSWQ6IHN0cmluZztcclxuICBvcmdhbml6YXRpb25JZDogc3RyaW5nO1xyXG59KSB7XHJcbiAgLy8gQWxpZ25lciBsYSBzZXNzaW9uIHN1ciBs4oCZVVJMIGF2YW50IGxlY3R1cmUgKMOpdml0ZSDCqyBDb250ZXh0ZSBicmFuY2hlIGludmFsaWRlIMK7XHJcbiAgLy8gcXVhbmQgYWN0aXZlQnJhbmNoSWQgZXN0IGVuY29yZSBzdXIgdW5lIGF1dHJlIMOpY29sZSBhcHLDqHMgbmF2aWdhdGlvbikuXHJcbiAgY29uc3Qgc3dpdGNoZWQgPSBhd2FpdCBzd2l0Y2hBY3RpdmVCcmFuY2goXHJcbiAgICBwYXJhbXMub3JnYW5pemF0aW9uSWQsXHJcbiAgICBwYXJhbXMuYnJhbmNoSWQsXHJcbiAgKTtcclxuICBpZiAoIXN3aXRjaGVkLm9rKSB7XHJcbiAgICB0aHJvdyBuZXcgRXJyb3Ioc3dpdGNoZWQubWVzc2FnZSB8fCBcIkNvbnRleHRlIGJyYW5jaGUgaW52YWxpZGVcIik7XHJcbiAgfVxyXG5cclxuICBjb25zdCBzZXNzaW9uID0gYXdhaXQgZ2V0Q2FjaGVkU2Vzc2lvbigpO1xyXG4gIGNvbnN0IHVzZXJJZCA9IHNlc3Npb24/LnVzZXI/LmlkO1xyXG4gIGlmICghdXNlcklkKSB7XHJcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJBdWN1bmUgYnJhbmNoZSBhY3RpdmVcIik7XHJcbiAgfVxyXG5cclxuICBjb25zdCBicmFuY2ggPSBhd2FpdCBwcmlzbWEuYnJhbmNoLmZpbmRGaXJzdCh7XHJcbiAgICB3aGVyZToge1xyXG4gICAgICBpZDogcGFyYW1zLmJyYW5jaElkLFxyXG4gICAgICBvcmdhbml6YXRpb25JZDogcGFyYW1zLm9yZ2FuaXphdGlvbklkLFxyXG4gICAgfSxcclxuICAgIHNlbGVjdDoge1xyXG4gICAgICBpZDogdHJ1ZSxcclxuICAgICAgdHlwZWJyYW5jaDogdHJ1ZSxcclxuICAgICAgZWR1Y2F0aW9uU3lzdGVtOiB0cnVlLFxyXG4gICAgICBjeWNsZXM6IEJSQU5DSF9DWUNMRV9TRUxFQ1QsXHJcbiAgICB9LFxyXG4gIH0pO1xyXG4gIGlmICghYnJhbmNoKSB7XHJcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJCcmFuY2hlIGludHJvdXZhYmxlIGRhbnMgY2V0dGUgb3JnYW5pc2F0aW9uXCIpO1xyXG4gIH1cclxuXHJcbiAgLy8gU291cmNlIGRlIHbDqXJpdMOpID0gVVJMIChkw6lqw6AgZ2FyZMOpZSArIGFjdGl2w6llKSwgcGFzIGxlIGZhbGxiYWNrIHNlc3Npb24uXHJcbiAgY29uc3QgYnJhbmNoSWQgPSBwYXJhbXMuYnJhbmNoSWQ7XHJcbiAgY29uc3Qgb3JnYW5pemF0aW9uSWQgPSBwYXJhbXMub3JnYW5pemF0aW9uSWQ7XHJcbiAgY29uc3QgdHlwZWJyYW5jaCA9IGJyYW5jaC50eXBlYnJhbmNoO1xyXG4gIGNvbnN0IGVkdWNhdGlvblN5c3RlbSA9IGJyYW5jaC5lZHVjYXRpb25TeXN0ZW07XHJcbiAgY29uc3QgYnJhbmNoQ3ljbGVzID0gZ2V0QnJhbmNoQ3ljbGVzKGJyYW5jaCk7XHJcblxyXG4gIGNvbnN0IFtvcmdNZW1iZXIsIHZpZXdlckJtXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcclxuICAgIHByaXNtYS5tZW1iZXIuZmluZEZpcnN0KHtcclxuICAgICAgd2hlcmU6IHsgdXNlcklkLCBvcmdhbml6YXRpb25JZCB9LFxyXG4gICAgICBzZWxlY3Q6IHsgcm9sZTogdHJ1ZSB9LFxyXG4gICAgfSksXHJcbiAgICBwcmlzbWEuYnJhbmNoTWVtYmVyLmZpbmRGaXJzdCh7XHJcbiAgICAgIHdoZXJlOiB7IGJyYW5jaElkLCBtZW1iZXI6IHsgdXNlcklkLCBvcmdhbml6YXRpb25JZCB9IH0sXHJcbiAgICAgIHNlbGVjdDogeyBpZDogdHJ1ZSB9LFxyXG4gICAgfSksXHJcbiAgXSk7XHJcblxyXG4gIGxldCBjeWNsZXMgPSBicmFuY2hDeWNsZXM7XHJcbiAgaWYgKFxyXG4gICAgY2FuVmlld0FsbERpcmVjdG9yeVVzZXJzKG9yZ01lbWJlcj8ucm9sZSkgfHxcclxuICAgIGlzQ3ljbGVHbG9iYWxSb2xlKG9yZ01lbWJlcj8ucm9sZSlcclxuICApIHtcclxuICAgIGN5Y2xlcyA9IGJyYW5jaEN5Y2xlcztcclxuICB9IGVsc2UgaWYgKHZpZXdlckJtPy5pZCkge1xyXG4gICAgY29uc3QgYXNzaWduZWQgPSBhd2FpdCBnZXRCcmFuY2hNZW1iZXJDeWNsZXModmlld2VyQm0uaWQpO1xyXG4gICAgY3ljbGVzID1cclxuICAgICAgYXNzaWduZWQubGVuZ3RoID4gMFxyXG4gICAgICAgID8gYXNzaWduZWQuZmlsdGVyKChjeWNsZSkgPT4gYnJhbmNoQ3ljbGVzLmluY2x1ZGVzKGN5Y2xlKSlcclxuICAgICAgICA6IC8vIExlZ2FjeSA6IHBhcyBlbmNvcmUgZGUgQnJhbmNoTWVtYmVyQ3ljbGUg4oaSIGN5Y2xlID0gdHlwZSBkZSBsYSBicmFuY2hlXHJcbiAgICAgICAgICBbbm9ybWFsaXplQ3ljbGUodHlwZWJyYW5jaCldO1xyXG4gIH0gZWxzZSB7XHJcbiAgICBjeWNsZXMgPSBbbm9ybWFsaXplQ3ljbGUodHlwZWJyYW5jaCldO1xyXG4gIH1cclxuICBpZiAoY3ljbGVzLmxlbmd0aCA9PT0gMCkge1xyXG4gICAgY3ljbGVzID0gW25vcm1hbGl6ZUN5Y2xlKHR5cGVicmFuY2gpXTtcclxuICB9XHJcblxyXG4gIGNvbnN0IGNhbkFjY2Vzc0ZpbmFuY2UgPSBhd2FpdCBjYW5BY2Nlc3NCcmFuY2hBcmVhQXN5bmMoXHJcbiAgICBcImZpbmFuY2VcIixcclxuICAgIHNlc3Npb24sXHJcbiAgICBvcmdhbml6YXRpb25JZCxcclxuICAgIGJyYW5jaElkLFxyXG4gICk7XHJcbiAgY29uc3QgdmFyaWFudDogRGFzaGJvYXJkVmFyaWFudCA9IHJlc29sdmVEYXNoYm9hcmRWYXJpYW50KHNlc3Npb24pO1xyXG4gIGNvbnN0IGJsb2NrcyA9IGdldERhc2hib2FyZERhdGFCbG9ja3ModmFyaWFudCk7XHJcblxyXG4gIGNvbnN0IFtcclxuICAgIHN0YXRzLFxyXG4gICAgbWV0cmljc1Jlc3VsdCxcclxuICAgIGV2ZW50cyxcclxuICAgIGZlZWRiYWNrVHVwbGUsXHJcbiAgICBjYXNoaWVyLFxyXG4gICAgdGVhY2hlcixcclxuICAgIHN0dWRlbnQsXHJcbiAgICBwYXJlbnQsXHJcbiAgXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcclxuICAgIGJsb2Nrcy5zY2hvb2xTdGF0c1xyXG4gICAgICA/IGdldEFkbWluU3RhdHMocGFyYW1zKVxyXG4gICAgICA6IFByb21pc2UucmVzb2x2ZSh7XHJcbiAgICAgICAgICB0eXBlYnJhbmNoLFxyXG4gICAgICAgICAgY3ljbGVzLFxyXG4gICAgICAgICAgZXJyb3I6IG51bGwsXHJcbiAgICAgICAgfSksXHJcbiAgICBibG9ja3MucGVkYWdvZ3lNZXRyaWNzXHJcbiAgICAgID8gZ2V0RGFzaGJvYXJkTWV0cmljcygpXHJcbiAgICAgIDogUHJvbWlzZS5yZXNvbHZlKFtFTVBUWV9NRVRSSUNTLCBudWxsXSBhcyBjb25zdCksXHJcbiAgICBibG9ja3MuZXZlbnRzID8gZ2V0QnJhbmNoRXZlbnRzKGJyYW5jaElkKSA6IFByb21pc2UucmVzb2x2ZShbXSksXHJcbiAgICBibG9ja3MucGFyZW50RmVlZGJhY2tcclxuICAgICAgPyBnZXRQYXJlbnRGZWVkYmFja1N0YXR1cyhwYXJhbXMpXHJcbiAgICAgIDogUHJvbWlzZS5yZXNvbHZlKFtcclxuICAgICAgICAgIHsgc2hvd0ZlZWRiYWNrUG9wdXA6IGZhbHNlLCBhbHJlYWR5U3VibWl0dGVkOiBmYWxzZSB9LFxyXG4gICAgICAgICAgbnVsbCxcclxuICAgICAgICBdIGFzIGNvbnN0KSxcclxuICAgIGJsb2Nrcy5jYXNoaWVyXHJcbiAgICAgID8gZ2V0Q2FzaGllckRhc2hib2FyZERhdGEoYnJhbmNoSWQsIG9yZ2FuaXphdGlvbklkLCB1c2VySWQsIHNlc3Npb24pXHJcbiAgICAgIDogUHJvbWlzZS5yZXNvbHZlKG51bGwpLFxyXG4gICAgYmxvY2tzLnRlYWNoZXJcclxuICAgICAgPyBnZXRUZWFjaGVyRGFzaGJvYXJkRGF0YShicmFuY2hJZCwgdXNlcklkKVxyXG4gICAgICA6IFByb21pc2UucmVzb2x2ZShudWxsKSxcclxuICAgIGJsb2Nrcy5zdHVkZW50XHJcbiAgICAgID8gZ2V0U3R1ZGVudERhc2hib2FyZERhdGEoYnJhbmNoSWQsIHVzZXJJZClcclxuICAgICAgOiBQcm9taXNlLnJlc29sdmUobnVsbCksXHJcbiAgICBibG9ja3MucGFyZW50XHJcbiAgICAgID8gZ2V0UGFyZW50RGFzaGJvYXJkRGF0YShicmFuY2hJZCwgdXNlcklkLCBvcmdhbml6YXRpb25JZClcclxuICAgICAgOiBQcm9taXNlLnJlc29sdmUobnVsbCksXHJcbiAgXSk7XHJcblxyXG4gIGNvbnN0IG1ldHJpY3MgPSBBcnJheS5pc0FycmF5KG1ldHJpY3NSZXN1bHQpXHJcbiAgICA/IChtZXRyaWNzUmVzdWx0WzBdID8/IG51bGwpXHJcbiAgICA6IG1ldHJpY3NSZXN1bHQ7XHJcbiAgY29uc3QgZmVlZGJhY2tTdGF0dXMgPSBBcnJheS5pc0FycmF5KGZlZWRiYWNrVHVwbGUpXHJcbiAgICA/IChmZWVkYmFja1R1cGxlWzBdID8/IG51bGwpXHJcbiAgICA6IGZlZWRiYWNrVHVwbGU7XHJcblxyXG4gIGNvbnN0IHN0YXRzUmVjb3JkID1cclxuICAgIHN0YXRzICYmIHR5cGVvZiBzdGF0cyA9PT0gXCJvYmplY3RcIiA/IChzdGF0cyBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikgOiB7fTtcclxuXHJcbiAgcmV0dXJuIHtcclxuICAgIHZhcmlhbnQsXHJcbiAgICBjYW5BY2Nlc3NGaW5hbmNlLFxyXG4gICAgc2hvd015UHJlc2VuY2U6ICFpc09yZ2FuaXphdGlvbk93bmVyU2Vzc2lvbihzZXNzaW9uKSxcclxuICAgIHR5cGVicmFuY2g6XHJcbiAgICAgIChzdGF0c1JlY29yZC50eXBlYnJhbmNoIGFzIHN0cmluZyB8IG51bGwgfCB1bmRlZmluZWQpID8/IHR5cGVicmFuY2gsXHJcbiAgICBlZHVjYXRpb25TeXN0ZW0sXHJcbiAgICBjeWNsZXMsXHJcbiAgICBzdGF0czogYmxvY2tzLnNjaG9vbFN0YXRzXHJcbiAgICAgID8gc3RhdHMgJiYgdHlwZW9mIHN0YXRzID09PSBcIm9iamVjdFwiXHJcbiAgICAgICAgPyB7XHJcbiAgICAgICAgICAgIC4uLihzdGF0cyBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiksXHJcbiAgICAgICAgICAgIGN5Y2xlcyxcclxuICAgICAgICAgICAgYnlDeWNsZTogQXJyYXkuaXNBcnJheSgoc3RhdHMgYXMgeyBieUN5Y2xlPzogdW5rbm93biB9KS5ieUN5Y2xlKVxyXG4gICAgICAgICAgICAgID8gKFxyXG4gICAgICAgICAgICAgICAgICAoc3RhdHMgYXMgeyBieUN5Y2xlOiBBcnJheTx7IGN5Y2xlOiBzdHJpbmcgfT4gfSkuYnlDeWNsZSA/PyBbXVxyXG4gICAgICAgICAgICAgICAgKS5maWx0ZXIoKHJvdykgPT5cclxuICAgICAgICAgICAgICAgICAgY3ljbGVzLmluY2x1ZGVzKHJvdy5jeWNsZSBhcyAodHlwZW9mIGN5Y2xlcylbbnVtYmVyXSksXHJcbiAgICAgICAgICAgICAgICApXHJcbiAgICAgICAgICAgICAgOiAoc3RhdHMgYXMgeyBieUN5Y2xlPzogdW5rbm93biB9KS5ieUN5Y2xlLFxyXG4gICAgICAgICAgfVxyXG4gICAgICAgIDogc3RhdHNcclxuICAgICAgOiBudWxsLFxyXG4gICAgbWV0cmljczpcclxuICAgICAgYmxvY2tzLnBlZGFnb2d5TWV0cmljcyAmJlxyXG4gICAgICBtZXRyaWNzICYmXHJcbiAgICAgIHR5cGVvZiBtZXRyaWNzID09PSBcIm9iamVjdFwiICYmXHJcbiAgICAgICEoXCJlcnJvclwiIGluIChtZXRyaWNzIGFzIG9iamVjdCkpXHJcbiAgICAgICAgPyBtZXRyaWNzXHJcbiAgICAgICAgOiBibG9ja3MucGVkYWdvZ3lNZXRyaWNzXHJcbiAgICAgICAgICA/IEVNUFRZX01FVFJJQ1NcclxuICAgICAgICAgIDogbnVsbCxcclxuICAgIGV2ZW50cyxcclxuICAgIGZlZWRiYWNrU3RhdHVzLFxyXG4gICAgY2FzaGllcixcclxuICAgIHRlYWNoZXIsXHJcbiAgICBzdHVkZW50LFxyXG4gICAgcGFyZW50LFxyXG4gIH07XHJcbn1cclxuXHJcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBnZXRQYXJlbnRGZWVkYmFja1N0YXR1cyh7XHJcbiAgYnJhbmNoSWQsXHJcbiAgb3JnYW5pemF0aW9uSWQsXHJcbn06IHouaW5mZXI8dHlwZW9mIGFkbWluU3RhdHNTY2hlbWE+KSB7XHJcbiAgdHJ5IHtcclxuICAgIGNvbnN0IHVzZXIgPSBhd2FpdCBnZXRTZXNzaW9uVXNlcigpO1xyXG5cclxuICAgIGlmICghdXNlcj8uaWQpIHtcclxuICAgICAgcmV0dXJuIFtudWxsLCBcIlVOQVVUSE9SSVpFRFwiXSBhcyBjb25zdDtcclxuICAgIH1cclxuXHJcbiAgICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09XHJcbiAgICAvLyBWRVJJRlkgQlJBTkNIIOKGlCBPUkdBTklaQVRJT05cclxuICAgIC8vID09PT09PT09PT09PT09PT09PT09PT09PT1cclxuICAgIGNvbnN0IGJyYW5jaCA9IGF3YWl0IHByaXNtYS5icmFuY2guZmluZEZpcnN0KHtcclxuICAgICAgd2hlcmU6IHtcclxuICAgICAgICBpZDogYnJhbmNoSWQsXHJcbiAgICAgICAgb3JnYW5pemF0aW9uSWQsXHJcbiAgICAgIH0sXHJcbiAgICAgIHNlbGVjdDogeyBpZDogdHJ1ZSB9LFxyXG4gICAgfSk7XHJcblxyXG4gICAgaWYgKCFicmFuY2gpIHtcclxuICAgICAgcmV0dXJuIFtudWxsLCBcIkJSQU5DSF9OT1RfRk9VTkRcIl0gYXMgY29uc3Q7XHJcbiAgICB9XHJcblxyXG4gICAgY29uc3QgbW9udGggPSBuZXcgRGF0ZSgpLmdldE1vbnRoKCkgKyAxO1xyXG5cclxuICAgIC8vID09PT09PT09PT09PT09PT09PT09PT09PT1cclxuICAgIC8vIEdFVCBDVVJSRU5UIFNDSE9PTCBZRUFSIChTQUZFKVxyXG4gICAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PVxyXG4gICAgY29uc3QgY3VycmVudFllYXIgPSBhd2FpdCBwcmlzbWEuc2Nob29sWWVhci5maW5kRmlyc3Qoe1xyXG4gICAgICB3aGVyZToge1xyXG4gICAgICAgIGlzQ3VycmVudFllYXI6IHRydWUsXHJcbiAgICAgICAgYnJhbmNoSWQ6IGJyYW5jaC5pZCxcclxuICAgICAgfSxcclxuICAgICAgc2VsZWN0OiB7IGlkOiB0cnVlIH0sXHJcbiAgICB9KTtcclxuXHJcbiAgICBpZiAoIWN1cnJlbnRZZWFyKSB7XHJcbiAgICAgIHJldHVybiBbbnVsbCwgXCJTQ0hPT0xfWUVBUl9OT1RfRk9VTkRcIl0gYXMgY29uc3Q7XHJcbiAgICB9XHJcblxyXG4gICAgLy8gUGFyZW50IGRlIGNldHRlIGJyYW5jaGUgKGF2aXMgw6AgbGEgMcqz4bWJIGNvbm5leGlvbiBkdSBtb2lzKS5cclxuICAgIGNvbnN0IHBhcmVudCA9IGF3YWl0IHByaXNtYS5wYXJlbnQuZmluZEZpcnN0KHtcclxuICAgICAgd2hlcmU6IHtcclxuICAgICAgICBicmFuY2hNZW1iZXI6IHtcclxuICAgICAgICAgIGJyYW5jaElkOiBicmFuY2guaWQsXHJcbiAgICAgICAgICBtZW1iZXI6IHtcclxuICAgICAgICAgICAgdXNlcklkOiB1c2VyLmlkLFxyXG4gICAgICAgICAgfSxcclxuICAgICAgICB9LFxyXG4gICAgICB9LFxyXG4gICAgICBzZWxlY3Q6IHtcclxuICAgICAgICBpZDogdHJ1ZSxcclxuICAgICAgfSxcclxuICAgIH0pO1xyXG5cclxuICAgIGlmICghcGFyZW50KSB7XHJcbiAgICAgIC8vIFBhcyB1biBwYXJlbnQgZGUgY2V0dGUgYnJhbmNoZSDihpIgcGFzIGRlIHBvcHVwLlxyXG4gICAgICByZXR1cm4gW1xyXG4gICAgICAgIHtcclxuICAgICAgICAgIHNob3dGZWVkYmFja1BvcHVwOiBmYWxzZSxcclxuICAgICAgICAgIGFscmVhZHlTdWJtaXR0ZWQ6IGZhbHNlLFxyXG4gICAgICAgIH0sXHJcbiAgICAgICAgbnVsbCxcclxuICAgICAgXSBhcyBjb25zdDtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBleGlzdGluZyA9IGF3YWl0IHByaXNtYS5wYXJlbnRGZWVkYmFjay5maW5kRmlyc3Qoe1xyXG4gICAgICB3aGVyZToge1xyXG4gICAgICAgIHBhcmVudElkOiBwYXJlbnQuaWQsXHJcbiAgICAgICAgbW9udGgsXHJcbiAgICAgICAgc2Nob29sWWVhcklkOiBjdXJyZW50WWVhci5pZCxcclxuICAgICAgICBicmFuY2hJZDogYnJhbmNoLmlkLFxyXG4gICAgICB9LFxyXG4gICAgICBzZWxlY3Q6IHtcclxuICAgICAgICBpZDogdHJ1ZSxcclxuICAgICAgfSxcclxuICAgIH0pO1xyXG5cclxuICAgIHJldHVybiBbXHJcbiAgICAgIHtcclxuICAgICAgICBzaG93RmVlZGJhY2tQb3B1cDogIWV4aXN0aW5nLFxyXG4gICAgICAgIGFscmVhZHlTdWJtaXR0ZWQ6ICEhZXhpc3RpbmcsXHJcbiAgICAgIH0sXHJcbiAgICAgIG51bGwsXHJcbiAgICBdIGFzIGNvbnN0O1xyXG4gIH0gY2F0Y2ggKGVycm9yKSB7XHJcbiAgICBjb25zb2xlLmVycm9yKFwiZ2V0UGFyZW50RmVlZGJhY2tTdGF0dXMgZXJyb3I6XCIsIGVycm9yKTtcclxuICAgIHJldHVybiBbbnVsbCwgXCJTRVJWRVJfRVJST1JcIl0gYXMgY29uc3Q7XHJcbiAgfVxyXG59XHJcblxyXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gY3JlYXRlUGFyZW50RmVlZGJhY2soXHJcbiAgcmF0aW5nOiBudW1iZXIsXHJcbiAgY29tbWVudD86IHN0cmluZyB8IG51bGwsXHJcbikge1xyXG4gIHRyeSB7XHJcbiAgICBjb25zdCB1c2VyID0gYXdhaXQgZ2V0U2Vzc2lvblVzZXIoKTtcclxuICAgIGNvbnN0IGN1cnJlbnRVc2VySWQgPSB1c2VyPy5pZCA/PyBudWxsO1xyXG5cclxuICAgIGlmICghY3VycmVudFVzZXJJZCkge1xyXG4gICAgICByZXR1cm4geyBlcnJvcjogXCJVTkFVVEhPUklaRURcIiB9O1xyXG4gICAgfVxyXG5cclxuICAgIGlmIChcclxuICAgICAgdHlwZW9mIHJhdGluZyAhPT0gXCJudW1iZXJcIiB8fFxyXG4gICAgICAhTnVtYmVyLmlzRmluaXRlKHJhdGluZykgfHxcclxuICAgICAgcmF0aW5nIDwgMSB8fFxyXG4gICAgICByYXRpbmcgPiA1XHJcbiAgICApIHtcclxuICAgICAgcmV0dXJuIHsgZXJyb3I6IFwiSU5WQUxJRF9SQVRJTkdcIiB9O1xyXG4gICAgfVxyXG5cclxuICAgIGxldCBhY3RpdmVCcmFuY2hJZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XHJcbiAgICB0cnkge1xyXG4gICAgICBjb25zdCBjdHggPSBhd2FpdCByZXF1aXJlQnJhbmNoQ29udGV4dCgpO1xyXG4gICAgICBhY3RpdmVCcmFuY2hJZCA9IGN0eC5icmFuY2hJZDtcclxuICAgIH0gY2F0Y2gge1xyXG4gICAgICBhY3RpdmVCcmFuY2hJZCA9IG51bGw7XHJcbiAgICB9XHJcbiAgICBpZiAoIWFjdGl2ZUJyYW5jaElkKSByZXR1cm4geyBlcnJvcjogXCJQQVJFTlRfTk9UX0ZPVU5EXCIgfTtcclxuXHJcbiAgICBjb25zdCBtZW1iZXIgPSBhd2FpdCBwcmlzbWEubWVtYmVyLmZpbmRGaXJzdCh7XHJcbiAgICAgIHdoZXJlOiB7XHJcbiAgICAgICAgdXNlcklkOiBjdXJyZW50VXNlcklkLFxyXG4gICAgICAgIGlzQXJjaGl2ZWQ6IGZhbHNlLFxyXG4gICAgICAgIGJyYW5jaE1lbWJlcjoge1xyXG4gICAgICAgICAgc29tZToge1xyXG4gICAgICAgICAgICBicmFuY2hJZDogYWN0aXZlQnJhbmNoSWQsXHJcbiAgICAgICAgICAgIHJvbGU6IFwiUEFSRU5UXCIsXHJcbiAgICAgICAgICAgIGlzQWN0aXZlOiB0cnVlLFxyXG4gICAgICAgICAgfSxcclxuICAgICAgICB9LFxyXG4gICAgICB9LFxyXG4gICAgICBzZWxlY3Q6IHtcclxuICAgICAgICBvcmdhbml6YXRpb25JZDogdHJ1ZSxcclxuICAgICAgfSxcclxuICAgIH0pO1xyXG4gICAgaWYgKCFtZW1iZXIpIHJldHVybiB7IGVycm9yOiBcIlBBUkVOVF9OT1RfRk9VTkRcIiB9O1xyXG5cclxuICAgIGNvbnN0IHJlc3VsdCA9IGF3YWl0IHN1Ym1pdFBhcmVudFNhdGlzZmFjdGlvbih7XHJcbiAgICAgIHVzZXJJZDogY3VycmVudFVzZXJJZCxcclxuICAgICAgb3JnYW5pemF0aW9uSWQ6IG1lbWJlci5vcmdhbml6YXRpb25JZCxcclxuICAgICAgYnJhbmNoSWQ6IGFjdGl2ZUJyYW5jaElkLFxyXG4gICAgICByYXRpbmcsXHJcbiAgICAgIGNvbW1lbnQ6IGNvbW1lbnQgPz8gbnVsbCxcclxuICAgICAgc291cmNlOiBcIldFQlwiLFxyXG4gICAgfSk7XHJcbiAgICBpZiAoXCJlcnJvclwiIGluIHJlc3VsdCkgcmV0dXJuIHsgZXJyb3I6IHJlc3VsdC5lcnJvciB9O1xyXG5cclxuICAgIGNvbnN0IHNhdGlzZmFjdGlvbiA9IGF3YWl0IGdldFBhcmVudEFubnVhbFNhdGlzZmFjdGlvbihcclxuICAgICAgYWN0aXZlQnJhbmNoSWQsXHJcbiAgICAgIGN1cnJlbnRVc2VySWQsXHJcbiAgICApO1xyXG5cclxuICAgIHJldHVybiB7IGRhdGE6IHJlc3VsdC5kYXRhLCBzYXRpc2ZhY3Rpb24gfTtcclxuICB9IGNhdGNoIChlcnJvcikge1xyXG4gICAgY29uc29sZS5lcnJvcihcImNyZWF0ZVBhcmVudEZlZWRiYWNrIGVycm9yOlwiLCBlcnJvcik7XHJcbiAgICByZXR1cm4geyBlcnJvcjogXCJTRVJWRVJfRVJST1JcIiB9O1xyXG4gIH1cclxufVxyXG5cclxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGNyZWF0ZVN0dWRlbnRHcmFkZXMocGVyaW9kSWQ6IG51bWJlcikge1xyXG4gIHRyeSB7XHJcbiAgICBjb25zdCB7IGJyYW5jaElkIH0gPSBhd2FpdCByZXF1aXJlQnJhbmNoQ29udGV4dCgpO1xyXG4gICAgY29uc3QgeyBnZW5lcmF0ZVN0dWRlbnRHcmFkZXNGb3JQZXJpb2QgfSA9IGF3YWl0IGltcG9ydChcclxuICAgICAgXCJAL3NyYy9zZXJ2ZXIvY3Jvbi9ncmFkZUNyb25cIlxyXG4gICAgKTtcclxuXHJcbiAgICBjb25zdCBzdWNjZXNzID0gYXdhaXQgZ2VuZXJhdGVTdHVkZW50R3JhZGVzRm9yUGVyaW9kKHBlcmlvZElkLCBicmFuY2hJZCk7XHJcbiAgICBpZiAoIXN1Y2Nlc3MpIHtcclxuICAgICAgcmV0dXJuIHsgZXJyb3I6IFwiTk9fR1JBREVTX0dFTkVSQVRFRFwiIH07XHJcbiAgICB9XHJcblxyXG4gICAgcmV0dXJuIHsgc3VjY2VzczogdHJ1ZSB9O1xyXG4gIH0gY2F0Y2ggKGVycm9yKSB7XHJcbiAgICBjb25zb2xlLmVycm9yKGVycm9yKTtcclxuICAgIHJldHVybiB7IGVycm9yOiBcIlNFUlZFUl9FUlJPUlwiIH07XHJcbiAgfVxyXG59XHJcbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoicVdBZzVEc0IifQ==
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/data:736d5f [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"40c16b19befe3b402cfd49df44fc4effc630e23206":"getBranchDashboardData"},"app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/admin-stats.ts",""] */ __turbopack_context__.s([
    "getBranchDashboardData",
    ()=>getBranchDashboardData
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var getBranchDashboardData = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("40c16b19befe3b402cfd49df44fc4effc630e23206", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "getBranchDashboardData"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vYWRtaW4tc3RhdHMudHMiXSwic291cmNlc0NvbnRlbnQiOlsiXCJ1c2Ugc2VydmVyXCI7XHJcblxyXG5pbXBvcnQgeyBhdXRoIH0gZnJvbSBcIkAvbGliL2F1dGhcIjtcclxuaW1wb3J0IHtcclxuICBjYWxjdWxhdGVCdWxsZXRpblBlcmNlbnRhZ2UsXHJcbiAgc3VtQnVsbGV0aW5NYXhpbWEsXHJcbn0gZnJvbSBcIkAvbGliL2J1bGxldGluLW1heGltYVwiO1xyXG5pbXBvcnQge1xyXG4gIGdldERhc2hib2FyZERhdGFCbG9ja3MsXHJcbiAgcmVzb2x2ZURhc2hib2FyZFZhcmlhbnQsXHJcbiAgdHlwZSBEYXNoYm9hcmRWYXJpYW50LFxyXG59IGZyb20gXCJAL2xpYi9hdXRoL2Rhc2hib2FyZC12YXJpYW50XCI7XHJcbmltcG9ydCB7IGdldEJhc2VDdXJyZW5jeSB9IGZyb20gXCJAL2xpYi9leGNoYW5nZS1yYXRlXCI7XHJcbmltcG9ydCB7IHByaXNtYSB9IGZyb20gXCJAL2xpYi9wcmlzbWFcIjtcclxuaW1wb3J0IHsgc3VibWl0UGFyZW50U2F0aXNmYWN0aW9uIH0gZnJvbSBcIkAvbGliL3NhdGlzZmFjdGlvbi9wYXJlbnQtc2F0aXNmYWN0aW9uXCI7XHJcbmltcG9ydCB7IGdldENhY2hlZFNlc3Npb24gfSBmcm9tIFwiQC9saWIvYXV0aC9nZXQtc2Vzc2lvbi1jYWNoZWRcIjtcclxuaW1wb3J0IHsgY2FuQWNjZXNzQnJhbmNoQXJlYUFzeW5jIH0gZnJvbSBcIkAvbGliL2F1dGgvYXNzZXJ0LWJyYW5jaC1hcmVhLWFjY2Vzc1wiO1xyXG5pbXBvcnQgeyByZXF1aXJlQnJhbmNoQ29udGV4dCB9IGZyb20gXCJAL2xpYi9hdXRoL3JlcXVpcmUtYnJhbmNoLWNvbnRleHRcIjtcclxuaW1wb3J0IHsgaXNPcmdhbml6YXRpb25Pd25lclNlc3Npb24sIHJlc29sdmVDYXNoaWVyU2VsZlNjb3BlIH0gZnJvbSBcIkAvbGliL2F1dGgvc2Vzc2lvbi1yb2xlc1wiO1xyXG5pbXBvcnQgeyBzd2l0Y2hBY3RpdmVCcmFuY2ggfSBmcm9tIFwiQC9saWIvYXV0aC9zd2l0Y2gtYnJhbmNoXCI7XHJcbmltcG9ydCB7IGFjdGlvbiB9IGZyb20gXCJAL2xpYi96c2FcIjtcclxuaW1wb3J0IHsgRGF5IH0gZnJvbSBcIkAvcHJpc21hL2dlbmVyYXRlZC9wcmlzbWEvY2xpZW50XCI7XHJcbmltcG9ydCB7IGhlYWRlcnMgfSBmcm9tIFwibmV4dC9oZWFkZXJzXCI7XHJcbmltcG9ydCB7IHogfSBmcm9tIFwiem9kXCI7XHJcbmltcG9ydCB7XHJcbiAgY29tcHV0ZVNjb3BlZERpc2NvdW50QW1vdW50LFxyXG4gIEVNUFRZX0RJU0NPVU5ULFxyXG4gIGdldEJlc3REaXNjb3VudEluZm8sXHJcbiAgZ2V0QmVzdERpc2NvdW50SW5mb0J5UGFyZW50SWRzLFxyXG4gIHR5cGUgRGlzY291bnRJbmZvLFxyXG59IGZyb20gXCJAL2xpYi9wYXltZW50LWRpc2NvdW50XCI7XHJcbmltcG9ydCB7IGlzRnJhaXNDaGFyZ2VkT25BY2NvdW50IH0gZnJvbSBcIkAvbGliL29wdGlvbmFsLWZyYWlzXCI7XHJcbmltcG9ydCB7IGJ1aWxkU3R1ZGVudEFubm91bmNlbWVudHNEYXRhIH0gZnJvbSBcIkAvbGliL3N0dWRlbnQtYW5ub3VuY2VtZW50c1wiO1xyXG5pbXBvcnQgeyBnZXRCcmFuY2hDeWNsZXMsIGJ1aWxkRGFzaGJvYXJkQ3ljbGVTdGF0cywgbm9ybWFsaXplQ3ljbGUgfSBmcm9tIFwiQC9saWIvY3ljbGVcIjtcclxuaW1wb3J0IHtcclxuICBjYW5WaWV3QWxsRGlyZWN0b3J5VXNlcnMsXHJcbiAgY2xhc3NlQ3ljbGVXaGVyZSxcclxuICBnZXRCcmFuY2hNZW1iZXJDeWNsZXMsXHJcbiAgaXNDeWNsZUdsb2JhbFJvbGUsXHJcbiAgcmVzb2x2ZUFjY2Vzc2libGVDeWNsZXMsXHJcbn0gZnJvbSBcIkAvbGliL2F1dGgvY3ljbGUtc2NvcGVcIjtcclxuaW1wb3J0IHtcclxuICBhY3RpdmVDbGFzc2VXaGVyZSxcclxuICBhY3RpdmVTdHVkZW50RmlsdGVyLFxyXG4gIGFjdGl2ZVRlYWNoZXJQcm9maWxlRmlsdGVyLFxyXG59IGZyb20gXCJAL2xpYi9hY3RpdmUtc3RhdHVzXCI7XHJcblxyXG5jb25zdCBCUkFOQ0hfQ1lDTEVfU0VMRUNUID0ge1xyXG4gIHdoZXJlOiB7IGlzQWN0aXZlOiB0cnVlIH0sXHJcbiAgb3JkZXJCeTogeyBzb3J0T3JkZXI6IFwiYXNjXCIgYXMgY29uc3QgfSxcclxuICBzZWxlY3Q6IHsgY3ljbGU6IHRydWUsIGlzQWN0aXZlOiB0cnVlLCBzb3J0T3JkZXI6IHRydWUgfSxcclxufTtcclxuXHJcbmNvbnN0IEVNUFRZX01FVFJJQ1MgPSB7XHJcbiAgYXR0ZW5kYW5jZTogMCxcclxuICBhdHRlbmRhbmNlQ291bnQ6IDAsXHJcbiAgc3VjY2Vzc1JhdGU6IDAsXHJcbiAgYXZlcmFnZVNjb3JlOiAwLFxyXG4gIHN0dWRlbnRzQ291bnQ6IDAsXHJcbiAgcGFzc2VkQ291bnQ6IDAsXHJcbiAgc2F0aXNmYWN0aW9uOiAwLFxyXG4gIGZlZWRiYWNrQ291bnQ6IDAsXHJcbiAgcGFyZW50c0NvdW50OiAwLFxyXG4gIHJlc3BvbnNlUmF0ZTogMCxcclxufTtcclxuXHJcbmNvbnN0IEpTX0RBWV9UT19QUklTTUE6IERheVtdID0gW1xyXG4gIERheS5EaW1hbmNoZSxcclxuICBEYXkuTHVuZGksXHJcbiAgRGF5Lk1hcmRpLFxyXG4gIERheS5NZXJjcmVkaSxcclxuICBEYXkuSmV1ZGksXHJcbiAgRGF5LlZlbmRyZWRpLFxyXG4gIERheS5TYW1lZGksXHJcbl07XHJcblxyXG5mdW5jdGlvbiBmb3JtYXRQZXJzb25OYW1lKHVzZXI6IHtcclxuICBwcmVub20/OiBzdHJpbmcgfCBudWxsO1xyXG4gIG5hbWU/OiBzdHJpbmcgfCBudWxsO1xyXG4gIHBvc3Rub20/OiBzdHJpbmcgfCBudWxsO1xyXG59IHwgbnVsbCB8IHVuZGVmaW5lZCkge1xyXG4gIGlmICghdXNlcikgcmV0dXJuIFwiXCI7XHJcbiAgcmV0dXJuIFt1c2VyLnByZW5vbSwgdXNlci5uYW1lLCB1c2VyLnBvc3Rub21dXHJcbiAgICAuZmlsdGVyKEJvb2xlYW4pXHJcbiAgICAuam9pbihcIiBcIilcclxuICAgIC50cmltKCk7XHJcbn1cclxuXHJcbmNvbnN0IFNVQ0NFU1NfVEhSRVNIT0xEX1BFUkNFTlQgPSA1MDtcclxuXHJcbnR5cGUgRmljaGVOb3RlUm93ID0ge1xyXG4gIHN0dWRlbnRJZD86IHN0cmluZztcclxuICBzY29yZT86IG51bWJlciB8IG51bGw7XHJcbiAgbWF4U2NvcmU/OiBudW1iZXIgfCBudWxsO1xyXG59O1xyXG5cclxuZnVuY3Rpb24gcGFyc2VGaWNoZU5vdGVzKHJhdzogdW5rbm93bik6IEZpY2hlTm90ZVJvd1tdIHtcclxuICB0cnkge1xyXG4gICAgY29uc3Qgbm90ZXMgPVxyXG4gICAgICB0eXBlb2YgcmF3ID09PSBcInN0cmluZ1wiXHJcbiAgICAgICAgPyBKU09OLnBhcnNlKHJhdylcclxuICAgICAgICA6IEFycmF5LmlzQXJyYXkocmF3KVxyXG4gICAgICAgICAgPyByYXdcclxuICAgICAgICAgIDogW107XHJcbiAgICByZXR1cm4gQXJyYXkuaXNBcnJheShub3RlcykgPyBub3RlcyA6IFtdO1xyXG4gIH0gY2F0Y2gge1xyXG4gICAgcmV0dXJuIFtdO1xyXG4gIH1cclxufVxyXG5cclxuLyoqIE1veWVubmVzIMOpbMOodmVzID0gcG9pbnRzIC8gc29tbWUgZGVzIG1heGltYSBkZSBww6lyaW9kZSBkZSB0b3VzIGxlcyBjb3Vycy4gKi9cclxuYXN5bmMgZnVuY3Rpb24gZ2V0QnJhbmNoU3R1ZGVudEF2ZXJhZ2VzKHBhcmFtczoge1xyXG4gIGJyYW5jaElkOiBzdHJpbmc7XHJcbiAgeWVhcklkPzogc3RyaW5nO1xyXG59KTogUHJvbWlzZTxudW1iZXJbXT4ge1xyXG4gIGNvbnN0IGZpY2hlcyA9IGF3YWl0IHByaXNtYS5maWNoZS5maW5kTWFueSh7XHJcbiAgICB3aGVyZToge1xyXG4gICAgICBicmFuY2hJZDogcGFyYW1zLmJyYW5jaElkLFxyXG4gICAgICB0eXBlRmljaGU6IFwiZmljaGVDb3RlXCIsXHJcbiAgICAgIC4uLihwYXJhbXMueWVhcklkID8geyBhbm5lZUlkOiBwYXJhbXMueWVhcklkIH0gOiB7fSksXHJcbiAgICB9LFxyXG4gICAgc2VsZWN0OiB7XHJcbiAgICAgIG5vdGVzOiB0cnVlLFxyXG4gICAgICBwZXJpb2RlTmFtZTogdHJ1ZSxcclxuICAgIH0sXHJcbiAgfSk7XHJcblxyXG4gIGNvbnN0IGJ5U3R1ZGVudCA9IG5ldyBNYXA8c3RyaW5nLCB7IHNjb3JlOiBudW1iZXI7IG1heFNjb3JlczogbnVtYmVyW10gfT4oKTtcclxuXHJcbiAgZm9yIChjb25zdCBmaWNoZSBvZiBmaWNoZXMpIHtcclxuICAgIGNvbnN0IG5vdGVzID0gcGFyc2VGaWNoZU5vdGVzKGZpY2hlLm5vdGVzKTtcclxuICAgIGlmIChub3Rlcy5sZW5ndGggPT09IDApIGNvbnRpbnVlO1xyXG5cclxuICAgIGNvbnN0IGNvdXJzZVBlcmlvZE1heCA9IE1hdGgubWF4KFxyXG4gICAgICAwLFxyXG4gICAgICAuLi5ub3Rlcy5tYXAoKG5vdGUpID0+IHtcclxuICAgICAgICBjb25zdCBtYXggPSBOdW1iZXIobm90ZS5tYXhTY29yZSA/PyAwKTtcclxuICAgICAgICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKG1heCkgJiYgbWF4ID4gMCA/IG1heCA6IDA7XHJcbiAgICAgIH0pLFxyXG4gICAgKTtcclxuICAgIGlmICghKGNvdXJzZVBlcmlvZE1heCA+IDApKSBjb250aW51ZTtcclxuXHJcbiAgICBmb3IgKGNvbnN0IG5vdGUgb2Ygbm90ZXMpIHtcclxuICAgICAgaWYgKCFub3RlPy5zdHVkZW50SWQpIGNvbnRpbnVlO1xyXG4gICAgICBjb25zdCBzY29yZSA9IE51bWJlcihub3RlLnNjb3JlID8/IDApO1xyXG4gICAgICBjb25zdCBub3RlTWF4ID0gTnVtYmVyKG5vdGUubWF4U2NvcmUgPz8gMCk7XHJcbiAgICAgIGNvbnN0IG1heEZvclN0dWRlbnQgPVxyXG4gICAgICAgIE51bWJlci5pc0Zpbml0ZShub3RlTWF4KSAmJiBub3RlTWF4ID4gMCA/IG5vdGVNYXggOiBjb3Vyc2VQZXJpb2RNYXg7XHJcblxyXG4gICAgICBjb25zdCBjdXJyZW50ID0gYnlTdHVkZW50LmdldChub3RlLnN0dWRlbnRJZCkgPz8ge1xyXG4gICAgICAgIHNjb3JlOiAwLFxyXG4gICAgICAgIG1heFNjb3JlczogW10sXHJcbiAgICAgIH07XHJcbiAgICAgIGN1cnJlbnQuc2NvcmUgKz0gTnVtYmVyLmlzRmluaXRlKHNjb3JlKSA/IHNjb3JlIDogMDtcclxuICAgICAgY3VycmVudC5tYXhTY29yZXMucHVzaChtYXhGb3JTdHVkZW50KTtcclxuICAgICAgYnlTdHVkZW50LnNldChub3RlLnN0dWRlbnRJZCwgY3VycmVudCk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICBjb25zdCBhdmVyYWdlczogbnVtYmVyW10gPSBbXTtcclxuICBjb25zdCBzdHVkZW50SWRzID0gWy4uLmJ5U3R1ZGVudC5rZXlzKCldO1xyXG4gIGNvbnN0IGFjdGl2ZVN0dWRlbnRzID1cclxuICAgIHN0dWRlbnRJZHMubGVuZ3RoID09PSAwXHJcbiAgICAgID8gW11cclxuICAgICAgOiBhd2FpdCBwcmlzbWEuc3R1ZGVudC5maW5kTWFueSh7XHJcbiAgICAgICAgICB3aGVyZToge1xyXG4gICAgICAgICAgICBpZDogeyBpbjogc3R1ZGVudElkcyB9LFxyXG4gICAgICAgICAgICAuLi5hY3RpdmVTdHVkZW50RmlsdGVyKHBhcmFtcy5icmFuY2hJZCksXHJcbiAgICAgICAgICB9LFxyXG4gICAgICAgICAgc2VsZWN0OiB7IGlkOiB0cnVlIH0sXHJcbiAgICAgICAgfSk7XHJcbiAgY29uc3QgYWN0aXZlU3R1ZGVudElkcyA9IG5ldyBTZXQoYWN0aXZlU3R1ZGVudHMubWFwKChyb3cpID0+IHJvdy5pZCkpO1xyXG5cclxuICBmb3IgKGNvbnN0IFtzdHVkZW50SWQsIHRvdGFsc10gb2YgYnlTdHVkZW50KSB7XHJcbiAgICBpZiAoIWFjdGl2ZVN0dWRlbnRJZHMuaGFzKHN0dWRlbnRJZCkpIGNvbnRpbnVlO1xyXG4gICAgY29uc3QgdG90YWxNYXggPSBzdW1CdWxsZXRpbk1heGltYSh0b3RhbHMubWF4U2NvcmVzKTtcclxuICAgIGlmICghKHRvdGFsTWF4ID4gMCkpIGNvbnRpbnVlO1xyXG4gICAgYXZlcmFnZXMucHVzaChjYWxjdWxhdGVCdWxsZXRpblBlcmNlbnRhZ2UodG90YWxzLnNjb3JlLCB0b3RhbE1heCkpO1xyXG4gIH1cclxuICByZXR1cm4gYXZlcmFnZXM7XHJcbn1cclxuLy8g8J+ThSBIZWxwZXJzXHJcbmZ1bmN0aW9uIGdldE1vbnRoUmFuZ2UoZGF0ZTogRGF0ZSkge1xyXG4gIGNvbnN0IHN0YXJ0ID0gbmV3IERhdGUoRGF0ZS5VVEMoZGF0ZS5nZXRGdWxsWWVhcigpLCBkYXRlLmdldE1vbnRoKCksIDEpKTtcclxuICBjb25zdCBlbmQgPSBuZXcgRGF0ZShcclxuICAgIERhdGUuVVRDKGRhdGUuZ2V0RnVsbFllYXIoKSwgZGF0ZS5nZXRNb250aCgpICsgMSwgMCwgMjMsIDU5LCA1OSksXHJcbiAgKTtcclxuICByZXR1cm4geyBzdGFydCwgZW5kIH07XHJcbn1cclxuXHJcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBnZXRTZXNzaW9uVXNlcigpIHtcclxuICBjb25zdCByZXF1ZXN0SGVhZGVycyA9IGF3YWl0IGhlYWRlcnMoKTtcclxuICBjb25zdCBzZXNzaW9uID0gYXdhaXQgZ2V0Q2FjaGVkU2Vzc2lvbigpO1xyXG5cclxuICBpZiAoIXNlc3Npb24/LnVzZXIpIHJldHVybiBudWxsO1xyXG5cclxuICByZXR1cm4gc2Vzc2lvbi51c2VyO1xyXG59XHJcblxyXG5mdW5jdGlvbiBjYWxjUGVyY2VudGFnZShjdXJyZW50OiBudW1iZXIsIHByZXZpb3VzOiBudW1iZXIpIHtcclxuICBpZiAocHJldmlvdXMgPiAwKSB7XHJcbiAgICByZXR1cm4gTnVtYmVyKCgoKGN1cnJlbnQgLSBwcmV2aW91cykgLyBwcmV2aW91cykgKiAxMDApLnRvRml4ZWQoMCkpO1xyXG4gIH0gZWxzZSBpZiAoY3VycmVudCA+IDApIHtcclxuICAgIHJldHVybiAxMDA7XHJcbiAgfVxyXG4gIHJldHVybiAwO1xyXG59XHJcblxyXG5mdW5jdGlvbiBjYWxjUmF0ZShwYXJ0OiBudW1iZXIsIHRvdGFsOiBudW1iZXIpIHtcclxuICByZXR1cm4gdG90YWwgPiAwID8gTnVtYmVyKCgocGFydCAvIHRvdGFsKSAqIDEwMCkudG9GaXhlZCgwKSkgOiAwO1xyXG59XHJcblxyXG5mdW5jdGlvbiBhY3RpdmVFbnJvbGxtZW50V2hlcmUob3B0czoge1xyXG4gIGJyYW5jaElkOiBzdHJpbmc7XHJcbiAgY2xhc3NTY29wZTogb2JqZWN0O1xyXG4gIGNyZWF0ZWRBdEx0ZTogRGF0ZTtcclxuICBzY2hvb2xZZWFySWQ/OiBzdHJpbmc7XHJcbn0pIHtcclxuICByZXR1cm4ge1xyXG4gICAgYnJhbmNoSWQ6IG9wdHMuYnJhbmNoSWQsXHJcbiAgICBzdGF0dXNFbnJvbGxtZW50OiB0cnVlLFxyXG4gICAgY3JlYXRlZEF0OiB7IGx0ZTogb3B0cy5jcmVhdGVkQXRMdGUgfSxcclxuICAgIC4uLihvcHRzLnNjaG9vbFllYXJJZFxyXG4gICAgICA/IHsgc2Nob29sWWVhcklkOiBvcHRzLnNjaG9vbFllYXJJZCB9XHJcbiAgICAgIDogeyBzY2hvb2xZZWFyOiB7IGlzQ3VycmVudFllYXI6IHRydWUgfSB9KSxcclxuICAgIGNsYXNzZTogYWN0aXZlQ2xhc3NlV2hlcmUob3B0cy5jbGFzc1Njb3BlKSxcclxuICAgIHN0dWRlbnQ6IGFjdGl2ZVN0dWRlbnRGaWx0ZXIob3B0cy5icmFuY2hJZCksXHJcbiAgfTtcclxufVxyXG5cclxuZnVuY3Rpb24gYWN0aXZlVGVhY2hpbmdXaGVyZShvcHRzOiB7XHJcbiAgYnJhbmNoSWQ6IHN0cmluZztcclxuICBjbGFzc1Njb3BlOiBvYmplY3Q7XHJcbiAgY3JlYXRlZEF0THRlPzogRGF0ZTtcclxuICBzY2hvb2xZZWFySWQ6IHN0cmluZztcclxuICBzdGF0dXNUZWFjaGluZz86IGJvb2xlYW47XHJcbn0pIHtcclxuICByZXR1cm4ge1xyXG4gICAgc2Nob29sWWVhcklkOiBvcHRzLnNjaG9vbFllYXJJZCxcclxuICAgIGJyYW5jaElkOiBvcHRzLmJyYW5jaElkLFxyXG4gICAgLi4uKG9wdHMuc3RhdHVzVGVhY2hpbmcgIT0gbnVsbFxyXG4gICAgICA/IHsgc3RhdHVzVGVhY2hpbmc6IG9wdHMuc3RhdHVzVGVhY2hpbmcgfVxyXG4gICAgICA6IHt9KSxcclxuICAgIC4uLihvcHRzLmNyZWF0ZWRBdEx0ZSA/IHsgY3JlYXRlZEF0OiB7IGx0ZTogb3B0cy5jcmVhdGVkQXRMdGUgfSB9IDoge30pLFxyXG4gICAgY2xhc3NlOiBhY3RpdmVDbGFzc2VXaGVyZShvcHRzLmNsYXNzU2NvcGUpLFxyXG4gICAgdGVhY2hlcjogYWN0aXZlVGVhY2hlclByb2ZpbGVGaWx0ZXIsXHJcbiAgfTtcclxufVxyXG5cclxuY29uc3QgYWRtaW5TdGF0c1NjaGVtYSA9IHoub2JqZWN0KHtcclxuICBicmFuY2hJZDogei5zdHJpbmcoKSxcclxuICBvcmdhbml6YXRpb25JZDogei5zdHJpbmcoKSxcclxufSk7XHJcblxyXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZ2V0QWRtaW5TdGF0cyh7XHJcbiAgYnJhbmNoSWQsXHJcbiAgb3JnYW5pemF0aW9uSWQsXHJcbn06IHouaW5mZXI8dHlwZW9mIGFkbWluU3RhdHNTY2hlbWE+KSB7XHJcbiAgdHJ5IHtcclxuICAgIGNvbnN0IHsgc2Vzc2lvbiwgYnJhbmNoSWQ6IGFjdGl2ZUJyYW5jaElkLCB1c2VySWQgfSA9XHJcbiAgICAgIGF3YWl0IHJlcXVpcmVCcmFuY2hDb250ZXh0KCk7XHJcbiAgICBjb25zdCBibG9ja3MgPSBnZXREYXNoYm9hcmREYXRhQmxvY2tzKHJlc29sdmVEYXNoYm9hcmRWYXJpYW50KHNlc3Npb24pKTtcclxuXHJcbiAgICBpZiAoIWJsb2Nrcy5zY2hvb2xTdGF0cyB8fCBhY3RpdmVCcmFuY2hJZCAhPT0gYnJhbmNoSWQpIHtcclxuICAgICAgcmV0dXJuIHsgZXJyb3I6IFwiVU5BVVRIT1JJWkVEXCIgYXMgY29uc3QgfTtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBbb3JnTWVtYmVyLCB2aWV3ZXJCbV0gPSBhd2FpdCBQcm9taXNlLmFsbChbXHJcbiAgICAgIHByaXNtYS5tZW1iZXIuZmluZEZpcnN0KHtcclxuICAgICAgICB3aGVyZTogeyB1c2VySWQsIG9yZ2FuaXphdGlvbklkIH0sXHJcbiAgICAgICAgc2VsZWN0OiB7IHJvbGU6IHRydWUgfSxcclxuICAgICAgfSksXHJcbiAgICAgIHByaXNtYS5icmFuY2hNZW1iZXIuZmluZEZpcnN0KHtcclxuICAgICAgICB3aGVyZTogeyBicmFuY2hJZCwgbWVtYmVyOiB7IHVzZXJJZCwgb3JnYW5pemF0aW9uSWQgfSB9LFxyXG4gICAgICAgIHNlbGVjdDogeyBpZDogdHJ1ZSB9LFxyXG4gICAgICB9KSxcclxuICAgIF0pO1xyXG5cclxuICAgIC8vIENoZWYgw6ljb2xlIChwcsOpZmV0L2RpcmVjdGV1cikgOiBzdGF0cyBzYW5zIHJldmVudXMgOyBnZXN0aW9ubmFpcmUgY29uc2VydmUgbGEgZmluYW5jZS5cclxuICAgIGNvbnN0IGluY2x1ZGVSZXZlbnVlID1cclxuICAgICAgYmxvY2tzLnJldmVudWUgJiZcclxuICAgICAgKGF3YWl0IGNhbkFjY2Vzc0JyYW5jaEFyZWFBc3luYyhcclxuICAgICAgICBcImZpbmFuY2VcIixcclxuICAgICAgICBzZXNzaW9uLFxyXG4gICAgICAgIG9yZ2FuaXphdGlvbklkLFxyXG4gICAgICAgIGJyYW5jaElkLFxyXG4gICAgICApKTtcclxuICAgIGNvbnN0IG5vdyA9IG5ldyBEYXRlKCk7XHJcblxyXG4gICAgY29uc3QgeyBlbmQ6IGVuZEN1cnJlbnQgfSA9IGdldE1vbnRoUmFuZ2Uobm93KTtcclxuICAgIGNvbnN0IHsgZW5kOiBlbmRQcmV2IH0gPSBnZXRNb250aFJhbmdlKFxyXG4gICAgICBuZXcgRGF0ZShub3cuZ2V0RnVsbFllYXIoKSwgbm93LmdldE1vbnRoKCkgLSAxKSxcclxuICAgICk7XHJcblxyXG4gICAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PVxyXG4gICAgLy8gQlJBTkNIXHJcbiAgICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09XHJcbiAgICBjb25zdCBicmFuY2ggPSBhd2FpdCBwcmlzbWEuYnJhbmNoLmZpbmRGaXJzdCh7XHJcbiAgICAgIHdoZXJlOiB7XHJcbiAgICAgICAgaWQ6IGJyYW5jaElkLFxyXG4gICAgICAgIG9yZ2FuaXphdGlvbklkLFxyXG4gICAgICB9LFxyXG4gICAgICBzZWxlY3Q6IHtcclxuICAgICAgICBpZDogdHJ1ZSxcclxuICAgICAgICB0eXBlYnJhbmNoOiB0cnVlLFxyXG4gICAgICAgIGVkdWNhdGlvblN5c3RlbTogdHJ1ZSxcclxuICAgICAgICBjeWNsZXM6IEJSQU5DSF9DWUNMRV9TRUxFQ1QsXHJcbiAgICAgIH0sXHJcbiAgICB9KTtcclxuXHJcbiAgICBpZiAoIWJyYW5jaCkge1xyXG4gICAgICByZXR1cm4ge1xyXG4gICAgICAgIGVycm9yOiBcIkJyYW5jaCBub3QgZm91bmRcIixcclxuICAgICAgfTtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBicmFuY2hDeWNsZXNGb3JTY29wZSA9IGdldEJyYW5jaEN5Y2xlcyhicmFuY2gpO1xyXG4gICAgbGV0IGFjY2Vzc2libGVDeWNsZXMgPSBhd2FpdCByZXNvbHZlQWNjZXNzaWJsZUN5Y2xlcyh7XHJcbiAgICAgIGJyYW5jaElkLFxyXG4gICAgICBicmFuY2hNZW1iZXJJZDogdmlld2VyQm0/LmlkID8/IG51bGwsXHJcbiAgICAgIG9yZ1JvbGU6IG9yZ01lbWJlcj8ucm9sZSxcclxuICAgIH0pO1xyXG4gICAgaWYgKFxyXG4gICAgICAhY2FuVmlld0FsbERpcmVjdG9yeVVzZXJzKG9yZ01lbWJlcj8ucm9sZSkgJiZcclxuICAgICAgIWlzQ3ljbGVHbG9iYWxSb2xlKG9yZ01lbWJlcj8ucm9sZSlcclxuICAgICkge1xyXG4gICAgICBjb25zdCBhc3NpZ25lZCA9IHZpZXdlckJtPy5pZFxyXG4gICAgICAgID8gYXdhaXQgZ2V0QnJhbmNoTWVtYmVyQ3ljbGVzKHZpZXdlckJtLmlkKVxyXG4gICAgICAgIDogW107XHJcbiAgICAgIGFjY2Vzc2libGVDeWNsZXMgPVxyXG4gICAgICAgIGFzc2lnbmVkLmxlbmd0aCA+IDBcclxuICAgICAgICAgID8gYXNzaWduZWQuZmlsdGVyKChjeWNsZSkgPT4gYnJhbmNoQ3ljbGVzRm9yU2NvcGUuaW5jbHVkZXMoY3ljbGUpKVxyXG4gICAgICAgICAgOiBbbm9ybWFsaXplQ3ljbGUoYnJhbmNoLnR5cGVicmFuY2gpXTtcclxuICAgIH1cclxuICAgIGlmIChhY2Nlc3NpYmxlQ3ljbGVzLmxlbmd0aCA9PT0gMCkge1xyXG4gICAgICBhY2Nlc3NpYmxlQ3ljbGVzID0gW25vcm1hbGl6ZUN5Y2xlKGJyYW5jaC50eXBlYnJhbmNoKV07XHJcbiAgICB9XHJcbiAgICBjb25zdCBjbGFzc1Njb3BlID0gY2xhc3NlQ3ljbGVXaGVyZShhY2Nlc3NpYmxlQ3ljbGVzKTtcclxuICAgIC8vID09PT09PT09PT09PT09PT09PT09PT09PT1cclxuICAgIC8vIFNDSE9PTCBZRUFSXHJcbiAgICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09XHJcbiAgICBjb25zdCBjdXJyZW50WWVhciA9IGF3YWl0IHByaXNtYS5zY2hvb2xZZWFyLmZpbmRGaXJzdCh7XHJcbiAgICAgIHdoZXJlOiB7XHJcbiAgICAgICAgaXNDdXJyZW50WWVhcjogdHJ1ZSxcclxuICAgICAgICBicmFuY2hJZDogYnJhbmNoLmlkLFxyXG4gICAgICB9LFxyXG4gICAgfSk7XHJcblxyXG4gICAgaWYgKCFjdXJyZW50WWVhcikge1xyXG4gICAgICBjb25zdCBzZWxlY3RlZEV4Y2hhbmdlUmF0ZSA9IGF3YWl0IHByaXNtYS5leGNoYW5nZVJhdGUuZmluZEZpcnN0KHtcclxuICAgICAgICB3aGVyZTogeyBvcmdhbml6YXRpb25JZCwgaXNTZWxlY3RlZDogdHJ1ZSB9LFxyXG4gICAgICAgIHNlbGVjdDoge1xyXG4gICAgICAgICAgZnJvbUN1cnJlbmN5OiB0cnVlLFxyXG4gICAgICAgICAgdG9DdXJyZW5jeTogdHJ1ZSxcclxuICAgICAgICAgIGlzQWN0aXZlOiB0cnVlLFxyXG4gICAgICAgICAgaXNTZWxlY3RlZDogdHJ1ZSxcclxuICAgICAgICB9LFxyXG4gICAgICB9KTtcclxuICAgICAgY29uc3QgZXhjaGFuZ2VSYXRlcyA9IGF3YWl0IHByaXNtYS5leGNoYW5nZVJhdGUuZmluZE1hbnkoe1xyXG4gICAgICAgIHdoZXJlOiB7IG9yZ2FuaXphdGlvbklkLCBpc0FjdGl2ZTogdHJ1ZSB9LFxyXG4gICAgICAgIHNlbGVjdDoge1xyXG4gICAgICAgICAgZnJvbUN1cnJlbmN5OiB0cnVlLFxyXG4gICAgICAgICAgdG9DdXJyZW5jeTogdHJ1ZSxcclxuICAgICAgICAgIHJhdGU6IHRydWUsXHJcbiAgICAgICAgICBpc0FjdGl2ZTogdHJ1ZSxcclxuICAgICAgICAgIGlzU2VsZWN0ZWQ6IHRydWUsXHJcbiAgICAgICAgfSxcclxuICAgICAgfSk7XHJcbiAgICAgIGNvbnN0IGFjdGl2YXRlZEN5Y2xlcyA9IGFjY2Vzc2libGVDeWNsZXM7XHJcbiAgICAgIGNvbnN0IGNsYXNzUm93cyA9XHJcbiAgICAgICAgYWN0aXZhdGVkQ3ljbGVzLmxlbmd0aCA+IDFcclxuICAgICAgICAgID8gYXdhaXQgcHJpc21hLmNsYXNzZS5maW5kTWFueSh7XHJcbiAgICAgICAgICAgICAgd2hlcmU6IHtcclxuICAgICAgICAgICAgICAgIGJyYW5jaElkOiBicmFuY2guaWQsXHJcbiAgICAgICAgICAgICAgICAuLi5hY3RpdmVDbGFzc2VXaGVyZShjbGFzc1Njb3BlKSxcclxuICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAgIHNlbGVjdDogeyBjeWNsZTogdHJ1ZSB9LFxyXG4gICAgICAgICAgICB9KVxyXG4gICAgICAgICAgOiBbXTtcclxuXHJcbiAgICAgIHJldHVybiB7XHJcbiAgICAgICAgdHlwZWJyYW5jaDogYnJhbmNoLnR5cGVicmFuY2gsXHJcbiAgICAgICAgY3ljbGVzOiBhY3RpdmF0ZWRDeWNsZXMsXHJcbiAgICAgICAgYnlDeWNsZTogYnVpbGREYXNoYm9hcmRDeWNsZVN0YXRzKHtcclxuICAgICAgICAgIGN5Y2xlczogYWN0aXZhdGVkQ3ljbGVzLFxyXG4gICAgICAgICAgdHlwZWJyYW5jaDogYnJhbmNoLnR5cGVicmFuY2gsXHJcbiAgICAgICAgICBjbGFzc2VzOiBjbGFzc1Jvd3MsXHJcbiAgICAgICAgICBlbnJvbGxtZW50czogW10sXHJcbiAgICAgICAgICB0ZWFjaGluZ3M6IFtdLFxyXG4gICAgICAgIH0pLFxyXG4gICAgICAgIGJhc2VDdXJyZW5jeTpcclxuICAgICAgICAgIHNlbGVjdGVkRXhjaGFuZ2VSYXRlPy5mcm9tQ3VycmVuY3kgPz8gZ2V0QmFzZUN1cnJlbmN5KGV4Y2hhbmdlUmF0ZXMpLFxyXG4gICAgICAgIHF1b3RlQ3VycmVuY3k6IHNlbGVjdGVkRXhjaGFuZ2VSYXRlPy50b0N1cnJlbmN5ID8/IG51bGwsXHJcbiAgICAgICAgc2VsZWN0ZWRSYXRlUGFpcjogc2VsZWN0ZWRFeGNoYW5nZVJhdGVcclxuICAgICAgICAgID8gYCR7c2VsZWN0ZWRFeGNoYW5nZVJhdGUuZnJvbUN1cnJlbmN5feKGkiR7c2VsZWN0ZWRFeGNoYW5nZVJhdGUudG9DdXJyZW5jeX1gXHJcbiAgICAgICAgICA6IG51bGwsXHJcbiAgICAgICAgZXJyb3I6IFwiTk9fQ1VSUkVOVF9TQ0hPT0xfWUVBUlwiLFxyXG4gICAgICB9O1xyXG4gICAgfVxyXG5cclxuICAgIC8vID09PT09PT09PT09PT09PT09PT09PT09PT1cclxuICAgIC8vIENPVU5UUyArIEdST1VQQllTICsgREVWSVNFIChwYXJhbGzDqGxlKVxyXG4gICAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PVxyXG4gICAgY29uc3QgW1xyXG4gICAgICB1bmlxdWVTdHVkZW50c0N1cnJlbnQsXHJcbiAgICAgIHVuaXF1ZVN0dWRlbnRzUHJldixcclxuICAgICAgdW5pcXVlQ2xhc3Nlc0N1cnJlbnQsXHJcbiAgICAgIHVuaXF1ZUNsYXNzZXNQcmV2LFxyXG4gICAgICB1bmlxdWVUZWFjaGVyc0N1cnJlbnQsXHJcbiAgICAgIHVuaXF1ZVRlYWNoZXJzUHJldixcclxuICAgICAgdG90YWxTdHVkZW50c0N1cnJlbnQsXHJcbiAgICAgIHRvdGFsU3R1ZGVudHNQcmV2LFxyXG4gICAgICBjbGFzc2VzVG90YWwsXHJcbiAgICAgIHRlYWNoZXJzVG90YWwsXHJcbiAgICAgIGNvdXJzZXNUb3RhbCxcclxuICAgICAgcmV2ZW51ZUN1cnJlbnRBZ2csXHJcbiAgICAgIHJldmVudWVQcmV2QWdnLFxyXG4gICAgICBzZWxlY3RlZEV4Y2hhbmdlUmF0ZSxcclxuICAgICAgZXhjaGFuZ2VSYXRlcyxcclxuICAgIF0gPSBhd2FpdCBQcm9taXNlLmFsbChbXHJcbiAgICAgIHByaXNtYS5jbGFzc0Vucm9sbG1lbnQuZ3JvdXBCeSh7XHJcbiAgICAgICAgYnk6IFtcInN0dWRlbnRJZFwiXSxcclxuICAgICAgICB3aGVyZTogYWN0aXZlRW5yb2xsbWVudFdoZXJlKHtcclxuICAgICAgICAgIGJyYW5jaElkOiBicmFuY2guaWQsXHJcbiAgICAgICAgICBjbGFzc1Njb3BlLFxyXG4gICAgICAgICAgY3JlYXRlZEF0THRlOiBlbmRDdXJyZW50LFxyXG4gICAgICAgICAgc2Nob29sWWVhcklkOiBjdXJyZW50WWVhci5pZCxcclxuICAgICAgICB9KSxcclxuICAgICAgfSksXHJcbiAgICAgIHByaXNtYS5jbGFzc0Vucm9sbG1lbnQuZ3JvdXBCeSh7XHJcbiAgICAgICAgYnk6IFtcInN0dWRlbnRJZFwiXSxcclxuICAgICAgICB3aGVyZTogYWN0aXZlRW5yb2xsbWVudFdoZXJlKHtcclxuICAgICAgICAgIGJyYW5jaElkOiBicmFuY2guaWQsXHJcbiAgICAgICAgICBjbGFzc1Njb3BlLFxyXG4gICAgICAgICAgY3JlYXRlZEF0THRlOiBlbmRQcmV2LFxyXG4gICAgICAgICAgc2Nob29sWWVhcklkOiBjdXJyZW50WWVhci5pZCxcclxuICAgICAgICB9KSxcclxuICAgICAgfSksXHJcbiAgICAgIHByaXNtYS5jbGFzc0Vucm9sbG1lbnQuZ3JvdXBCeSh7XHJcbiAgICAgICAgYnk6IFtcImNsYXNzZUlkXCJdLFxyXG4gICAgICAgIHdoZXJlOiBhY3RpdmVFbnJvbGxtZW50V2hlcmUoe1xyXG4gICAgICAgICAgYnJhbmNoSWQ6IGJyYW5jaC5pZCxcclxuICAgICAgICAgIGNsYXNzU2NvcGUsXHJcbiAgICAgICAgICBjcmVhdGVkQXRMdGU6IGVuZEN1cnJlbnQsXHJcbiAgICAgICAgICBzY2hvb2xZZWFySWQ6IGN1cnJlbnRZZWFyLmlkLFxyXG4gICAgICAgIH0pLFxyXG4gICAgICB9KSxcclxuICAgICAgcHJpc21hLmNsYXNzRW5yb2xsbWVudC5ncm91cEJ5KHtcclxuICAgICAgICBieTogW1wiY2xhc3NlSWRcIl0sXHJcbiAgICAgICAgd2hlcmU6IGFjdGl2ZUVucm9sbG1lbnRXaGVyZSh7XHJcbiAgICAgICAgICBicmFuY2hJZDogYnJhbmNoLmlkLFxyXG4gICAgICAgICAgY2xhc3NTY29wZSxcclxuICAgICAgICAgIGNyZWF0ZWRBdEx0ZTogZW5kUHJldixcclxuICAgICAgICAgIHNjaG9vbFllYXJJZDogY3VycmVudFllYXIuaWQsXHJcbiAgICAgICAgfSksXHJcbiAgICAgIH0pLFxyXG4gICAgICBwcmlzbWEudGVhY2hpbmcuZ3JvdXBCeSh7XHJcbiAgICAgICAgYnk6IFtcInRlYWNoZXJJZFwiXSxcclxuICAgICAgICB3aGVyZTogYWN0aXZlVGVhY2hpbmdXaGVyZSh7XHJcbiAgICAgICAgICBicmFuY2hJZDogYnJhbmNoLmlkLFxyXG4gICAgICAgICAgY2xhc3NTY29wZSxcclxuICAgICAgICAgIGNyZWF0ZWRBdEx0ZTogZW5kQ3VycmVudCxcclxuICAgICAgICAgIHNjaG9vbFllYXJJZDogY3VycmVudFllYXIuaWQsXHJcbiAgICAgICAgICBzdGF0dXNUZWFjaGluZzogdHJ1ZSxcclxuICAgICAgICB9KSxcclxuICAgICAgfSksXHJcbiAgICAgIHByaXNtYS50ZWFjaGluZy5ncm91cEJ5KHtcclxuICAgICAgICBieTogW1widGVhY2hlcklkXCJdLFxyXG4gICAgICAgIHdoZXJlOiBhY3RpdmVUZWFjaGluZ1doZXJlKHtcclxuICAgICAgICAgIGJyYW5jaElkOiBicmFuY2guaWQsXHJcbiAgICAgICAgICBjbGFzc1Njb3BlLFxyXG4gICAgICAgICAgY3JlYXRlZEF0THRlOiBlbmRQcmV2LFxyXG4gICAgICAgICAgc2Nob29sWWVhcklkOiBjdXJyZW50WWVhci5pZCxcclxuICAgICAgICAgIHN0YXR1c1RlYWNoaW5nOiB0cnVlLFxyXG4gICAgICAgIH0pLFxyXG4gICAgICB9KSxcclxuICAgICAgcHJpc21hLmNsYXNzRW5yb2xsbWVudFxyXG4gICAgICAgIC5ncm91cEJ5KHtcclxuICAgICAgICAgIGJ5OiBbXCJzdHVkZW50SWRcIl0sXHJcbiAgICAgICAgICB3aGVyZTogYWN0aXZlRW5yb2xsbWVudFdoZXJlKHtcclxuICAgICAgICAgICAgYnJhbmNoSWQ6IGJyYW5jaC5pZCxcclxuICAgICAgICAgICAgY2xhc3NTY29wZSxcclxuICAgICAgICAgICAgY3JlYXRlZEF0THRlOiBlbmRDdXJyZW50LFxyXG4gICAgICAgICAgfSksXHJcbiAgICAgICAgfSlcclxuICAgICAgICAudGhlbigocm93cykgPT4gcm93cy5sZW5ndGgpLFxyXG4gICAgICBwcmlzbWEuY2xhc3NFbnJvbGxtZW50XHJcbiAgICAgICAgLmdyb3VwQnkoe1xyXG4gICAgICAgICAgYnk6IFtcInN0dWRlbnRJZFwiXSxcclxuICAgICAgICAgIHdoZXJlOiBhY3RpdmVFbnJvbGxtZW50V2hlcmUoe1xyXG4gICAgICAgICAgICBicmFuY2hJZDogYnJhbmNoLmlkLFxyXG4gICAgICAgICAgICBjbGFzc1Njb3BlLFxyXG4gICAgICAgICAgICBjcmVhdGVkQXRMdGU6IGVuZFByZXYsXHJcbiAgICAgICAgICB9KSxcclxuICAgICAgICB9KVxyXG4gICAgICAgIC50aGVuKChyb3dzKSA9PiByb3dzLmxlbmd0aCksXHJcbiAgICAgIHByaXNtYS5jbGFzc2UuY291bnQoe1xyXG4gICAgICAgIHdoZXJlOiB7XHJcbiAgICAgICAgICBicmFuY2hJZDogYnJhbmNoLmlkLFxyXG4gICAgICAgICAgLi4uYWN0aXZlQ2xhc3NlV2hlcmUoY2xhc3NTY29wZSksXHJcbiAgICAgICAgfSxcclxuICAgICAgfSksXHJcbiAgICAgIHByaXNtYS50ZWFjaGVyLmNvdW50KHtcclxuICAgICAgICB3aGVyZToge1xyXG4gICAgICAgICAgaXNBY3RpdmU6IHRydWUsXHJcbiAgICAgICAgICBicmFuY2hNZW1iZXI6IHsgYnJhbmNoSWQ6IGJyYW5jaC5pZCwgaXNBY3RpdmU6IHRydWUgfSxcclxuICAgICAgICAgIE9SOiBbXHJcbiAgICAgICAgICAgIHtcclxuICAgICAgICAgICAgICBicmFuY2hNZW1iZXI6IHtcclxuICAgICAgICAgICAgICAgIG1lbWJlckN5Y2xlczoge1xyXG4gICAgICAgICAgICAgICAgICBzb21lOiB7IGN5Y2xlOiB7IGluOiBhY2Nlc3NpYmxlQ3ljbGVzIH0gfSxcclxuICAgICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgIHRlYWNoaW5nOiB7XHJcbiAgICAgICAgICAgICAgICBzb21lOiB7XHJcbiAgICAgICAgICAgICAgICAgIHNjaG9vbFllYXJJZDogY3VycmVudFllYXIuaWQsXHJcbiAgICAgICAgICAgICAgICAgIHN0YXR1c1RlYWNoaW5nOiB0cnVlLFxyXG4gICAgICAgICAgICAgICAgICBjbGFzc2U6IGFjdGl2ZUNsYXNzZVdoZXJlKGNsYXNzU2NvcGUpLFxyXG4gICAgICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICB9LFxyXG4gICAgICAgICAgXSxcclxuICAgICAgICB9LFxyXG4gICAgICB9KSxcclxuICAgICAgcHJpc21hLmNvdXJzLmNvdW50KHtcclxuICAgICAgICB3aGVyZToge1xyXG4gICAgICAgICAgYnJhbmNoSWQ6IGJyYW5jaC5pZCxcclxuICAgICAgICAgIHRlYWNoaW5nOiB7XHJcbiAgICAgICAgICAgIHNvbWU6IHtcclxuICAgICAgICAgICAgICBzY2hvb2xZZWFySWQ6IGN1cnJlbnRZZWFyLmlkLFxyXG4gICAgICAgICAgICAgIHN0YXR1c1RlYWNoaW5nOiB0cnVlLFxyXG4gICAgICAgICAgICAgIGNsYXNzZTogYWN0aXZlQ2xhc3NlV2hlcmUoY2xhc3NTY29wZSksXHJcbiAgICAgICAgICAgICAgdGVhY2hlcjogYWN0aXZlVGVhY2hlclByb2ZpbGVGaWx0ZXIsXHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICB9LFxyXG4gICAgICAgIH0sXHJcbiAgICAgIH0pLFxyXG4gICAgICBpbmNsdWRlUmV2ZW51ZVxyXG4gICAgICAgID8gcHJpc21hLmZhbWlseVBheW1lbnQuYWdncmVnYXRlKHtcclxuICAgICAgICAgICAgX3N1bTogeyBhbW91bnQ6IHRydWUgfSxcclxuICAgICAgICAgICAgd2hlcmU6IHtcclxuICAgICAgICAgICAgICBicmFuY2hJZDogYnJhbmNoLmlkLFxyXG4gICAgICAgICAgICAgIHN0YXR1czogXCJWQUxJREVcIixcclxuICAgICAgICAgICAgICBjcmVhdGVkQXQ6IHsgbHRlOiBlbmRDdXJyZW50IH0sXHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICB9KVxyXG4gICAgICAgIDogUHJvbWlzZS5yZXNvbHZlKHsgX3N1bTogeyBhbW91bnQ6IG51bGwgfSB9KSxcclxuICAgICAgaW5jbHVkZVJldmVudWVcclxuICAgICAgICA/IHByaXNtYS5mYW1pbHlQYXltZW50LmFnZ3JlZ2F0ZSh7XHJcbiAgICAgICAgICAgIF9zdW06IHsgYW1vdW50OiB0cnVlIH0sXHJcbiAgICAgICAgICAgIHdoZXJlOiB7XHJcbiAgICAgICAgICAgICAgYnJhbmNoSWQ6IGJyYW5jaC5pZCxcclxuICAgICAgICAgICAgICBzdGF0dXM6IFwiVkFMSURFXCIsXHJcbiAgICAgICAgICAgICAgY3JlYXRlZEF0OiB7IGx0ZTogZW5kUHJldiB9LFxyXG4gICAgICAgICAgICB9LFxyXG4gICAgICAgICAgfSlcclxuICAgICAgICA6IFByb21pc2UucmVzb2x2ZSh7IF9zdW06IHsgYW1vdW50OiBudWxsIH0gfSksXHJcbiAgICAgIHByaXNtYS5leGNoYW5nZVJhdGUuZmluZEZpcnN0KHtcclxuICAgICAgICB3aGVyZTogeyBvcmdhbml6YXRpb25JZCwgaXNTZWxlY3RlZDogdHJ1ZSB9LFxyXG4gICAgICAgIHNlbGVjdDoge1xyXG4gICAgICAgICAgZnJvbUN1cnJlbmN5OiB0cnVlLFxyXG4gICAgICAgICAgdG9DdXJyZW5jeTogdHJ1ZSxcclxuICAgICAgICAgIGlzQWN0aXZlOiB0cnVlLFxyXG4gICAgICAgICAgaXNTZWxlY3RlZDogdHJ1ZSxcclxuICAgICAgICB9LFxyXG4gICAgICB9KSxcclxuICAgICAgcHJpc21hLmV4Y2hhbmdlUmF0ZS5maW5kTWFueSh7XHJcbiAgICAgICAgd2hlcmU6IHsgb3JnYW5pemF0aW9uSWQsIGlzQWN0aXZlOiB0cnVlIH0sXHJcbiAgICAgICAgc2VsZWN0OiB7XHJcbiAgICAgICAgICBmcm9tQ3VycmVuY3k6IHRydWUsXHJcbiAgICAgICAgICB0b0N1cnJlbmN5OiB0cnVlLFxyXG4gICAgICAgICAgcmF0ZTogdHJ1ZSxcclxuICAgICAgICAgIGlzQWN0aXZlOiB0cnVlLFxyXG4gICAgICAgICAgaXNTZWxlY3RlZDogdHJ1ZSxcclxuICAgICAgICB9LFxyXG4gICAgICB9KSxcclxuICAgIF0pO1xyXG5cclxuICAgIGNvbnN0IGFjdGl2YXRlZEN5Y2xlcyA9IGFjY2Vzc2libGVDeWNsZXM7XHJcbiAgICBjb25zdCBbY2xhc3NDeWNsZVJvd3MsIGVucm9sbG1lbnRDeWNsZVJvd3MsIHRlYWNoaW5nQ3ljbGVSb3dzLCBwYXltZW50Q3ljbGVSb3dzXSA9XHJcbiAgICAgIGFjdGl2YXRlZEN5Y2xlcy5sZW5ndGggPiAxXHJcbiAgICAgICAgPyBhd2FpdCBQcm9taXNlLmFsbChbXHJcbiAgICAgICAgICAgIHByaXNtYS5jbGFzc2UuZmluZE1hbnkoe1xyXG4gICAgICAgICAgICAgIHdoZXJlOiB7XHJcbiAgICAgICAgICAgICAgICBicmFuY2hJZDogYnJhbmNoLmlkLFxyXG4gICAgICAgICAgICAgICAgLi4uYWN0aXZlQ2xhc3NlV2hlcmUoY2xhc3NTY29wZSksXHJcbiAgICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgICBzZWxlY3Q6IHsgY3ljbGU6IHRydWUgfSxcclxuICAgICAgICAgICAgfSksXHJcbiAgICAgICAgICAgIHByaXNtYS5jbGFzc0Vucm9sbG1lbnQuZmluZE1hbnkoe1xyXG4gICAgICAgICAgICAgIHdoZXJlOiBhY3RpdmVFbnJvbGxtZW50V2hlcmUoe1xyXG4gICAgICAgICAgICAgICAgYnJhbmNoSWQ6IGJyYW5jaC5pZCxcclxuICAgICAgICAgICAgICAgIGNsYXNzU2NvcGUsXHJcbiAgICAgICAgICAgICAgICBjcmVhdGVkQXRMdGU6IGVuZEN1cnJlbnQsXHJcbiAgICAgICAgICAgICAgICBzY2hvb2xZZWFySWQ6IGN1cnJlbnRZZWFyLmlkLFxyXG4gICAgICAgICAgICAgIH0pLFxyXG4gICAgICAgICAgICAgIHNlbGVjdDoge1xyXG4gICAgICAgICAgICAgICAgc3R1ZGVudElkOiB0cnVlLFxyXG4gICAgICAgICAgICAgICAgY2xhc3NlOiB7IHNlbGVjdDogeyBjeWNsZTogdHJ1ZSB9IH0sXHJcbiAgICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgfSksXHJcbiAgICAgICAgICAgIHByaXNtYS50ZWFjaGluZy5maW5kTWFueSh7XHJcbiAgICAgICAgICAgICAgd2hlcmU6IGFjdGl2ZVRlYWNoaW5nV2hlcmUoe1xyXG4gICAgICAgICAgICAgICAgYnJhbmNoSWQ6IGJyYW5jaC5pZCxcclxuICAgICAgICAgICAgICAgIGNsYXNzU2NvcGUsXHJcbiAgICAgICAgICAgICAgICBzY2hvb2xZZWFySWQ6IGN1cnJlbnRZZWFyLmlkLFxyXG4gICAgICAgICAgICAgIH0pLFxyXG4gICAgICAgICAgICAgIHNlbGVjdDoge1xyXG4gICAgICAgICAgICAgICAgdGVhY2hlcklkOiB0cnVlLFxyXG4gICAgICAgICAgICAgICAgY2xhc3NlOiB7IHNlbGVjdDogeyBjeWNsZTogdHJ1ZSB9IH0sXHJcbiAgICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgfSksXHJcbiAgICAgICAgICAgIGluY2x1ZGVSZXZlbnVlXHJcbiAgICAgICAgICAgICAgPyBwcmlzbWEuZmFtaWx5UGF5bWVudC5maW5kTWFueSh7XHJcbiAgICAgICAgICAgICAgICAgIHdoZXJlOiB7XHJcbiAgICAgICAgICAgICAgICAgICAgYnJhbmNoSWQ6IGJyYW5jaC5pZCxcclxuICAgICAgICAgICAgICAgICAgICBzdGF0dXM6IFwiVkFMSURFXCIsXHJcbiAgICAgICAgICAgICAgICAgICAgY3JlYXRlZEF0OiB7IGx0ZTogZW5kQ3VycmVudCB9LFxyXG4gICAgICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAgICAgICBzZWxlY3Q6IHtcclxuICAgICAgICAgICAgICAgICAgICBhbW91bnQ6IHRydWUsXHJcbiAgICAgICAgICAgICAgICAgICAgY2xhc3NFbnJvbGxtZW50OiB7XHJcbiAgICAgICAgICAgICAgICAgICAgICBzZWxlY3Q6IHsgY2xhc3NlOiB7IHNlbGVjdDogeyBjeWNsZTogdHJ1ZSB9IH0gfSxcclxuICAgICAgICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAgICAgICAgIGZyYWlzOiB7XHJcbiAgICAgICAgICAgICAgICAgICAgICBzZWxlY3Q6IHsgY2xhc3NlOiB7IHNlbGVjdDogeyBjeWNsZTogdHJ1ZSB9IH0gfSxcclxuICAgICAgICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAgICAgfSlcclxuICAgICAgICAgICAgICA6IFByb21pc2UucmVzb2x2ZShbXSksXHJcbiAgICAgICAgICBdKVxyXG4gICAgICAgIDogW1tdLCBbXSwgW10sIFtdXTtcclxuXHJcbiAgICBjb25zdCBieUN5Y2xlID0gYnVpbGREYXNoYm9hcmRDeWNsZVN0YXRzKHtcclxuICAgICAgY3ljbGVzOiBhY3RpdmF0ZWRDeWNsZXMsXHJcbiAgICAgIHR5cGVicmFuY2g6IGJyYW5jaC50eXBlYnJhbmNoLFxyXG4gICAgICBjbGFzc2VzOiBjbGFzc0N5Y2xlUm93cyxcclxuICAgICAgZW5yb2xsbWVudHM6IGVucm9sbG1lbnRDeWNsZVJvd3MsXHJcbiAgICAgIHRlYWNoaW5nczogdGVhY2hpbmdDeWNsZVJvd3MsXHJcbiAgICAgIHBheW1lbnRzOiBwYXltZW50Q3ljbGVSb3dzLm1hcCgocGF5bWVudCkgPT4gKHtcclxuICAgICAgICBhbW91bnQ6IE51bWJlcihwYXltZW50LmFtb3VudCksXHJcbiAgICAgICAgY3ljbGU6XHJcbiAgICAgICAgICBwYXltZW50LmNsYXNzRW5yb2xsbWVudD8uY2xhc3NlPy5jeWNsZSA/P1xyXG4gICAgICAgICAgcGF5bWVudC5mcmFpcz8uY2xhc3NlPy5jeWNsZSxcclxuICAgICAgfSkpLFxyXG4gICAgfSk7XHJcblxyXG4gICAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PVxyXG4gICAgLy8gREVSSVZFRCBWQUxVRVNcclxuICAgIC8vID09PT09PT09PT09PT09PT09PT09PT09PT1cclxuICAgIGNvbnN0IGVucm9sbGVkQ3VycmVudCA9IHVuaXF1ZVN0dWRlbnRzQ3VycmVudC5sZW5ndGg7XHJcbiAgICBjb25zdCBlbnJvbGxlZFByZXYgPSB1bmlxdWVTdHVkZW50c1ByZXYubGVuZ3RoO1xyXG5cclxuICAgIGNvbnN0IGFjdGl2ZUNsYXNzZXNDdXJyZW50ID0gdW5pcXVlQ2xhc3Nlc0N1cnJlbnQubGVuZ3RoO1xyXG4gICAgY29uc3QgYWN0aXZlQ2xhc3Nlc1ByZXYgPSB1bmlxdWVDbGFzc2VzUHJldi5sZW5ndGg7XHJcblxyXG4gICAgY29uc3QgYWN0aXZlVGVhY2hlcnNDdXJyZW50ID0gdW5pcXVlVGVhY2hlcnNDdXJyZW50Lmxlbmd0aDtcclxuICAgIGNvbnN0IGFjdGl2ZVRlYWNoZXJzUHJldiA9IHVuaXF1ZVRlYWNoZXJzUHJldi5sZW5ndGg7XHJcblxyXG4gICAgY29uc3Qgbm90RW5yb2xsZWRDdXJyZW50ID0gdG90YWxTdHVkZW50c0N1cnJlbnQgLSBlbnJvbGxlZEN1cnJlbnQ7XHJcbiAgICBjb25zdCBub3RFbnJvbGxlZFByZXYgPSB0b3RhbFN0dWRlbnRzUHJldiAtIGVucm9sbGVkUHJldjtcclxuXHJcbiAgICBjb25zdCBpbmFjdGl2ZUNsYXNzZXNDdXJyZW50ID0gY2xhc3Nlc1RvdGFsIC0gYWN0aXZlQ2xhc3Nlc0N1cnJlbnQ7XHJcbiAgICBjb25zdCBpbmFjdGl2ZVRlYWNoZXJzQ3VycmVudCA9IHRlYWNoZXJzVG90YWwgLSBhY3RpdmVUZWFjaGVyc0N1cnJlbnQ7XHJcblxyXG4gICAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PVxyXG4gICAgLy8gUkFURVMgKyBDSEFOR0VTXHJcbiAgICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09XHJcbiAgICBjb25zdCBlbnJvbGxtZW50UmF0ZUN1cnJlbnQgPSBjYWxjUmF0ZShcclxuICAgICAgZW5yb2xsZWRDdXJyZW50LFxyXG4gICAgICB0b3RhbFN0dWRlbnRzQ3VycmVudCxcclxuICAgICk7XHJcbiAgICBjb25zdCBlbnJvbGxtZW50UmF0ZVByZXYgPSBjYWxjUmF0ZShlbnJvbGxlZFByZXYsIHRvdGFsU3R1ZGVudHNQcmV2KTtcclxuXHJcbiAgICBjb25zdCBjbGFzc09jY3VwYW5jeVJhdGUgPSBjYWxjUmF0ZShhY3RpdmVDbGFzc2VzQ3VycmVudCwgY2xhc3Nlc1RvdGFsKTtcclxuICAgIGNvbnN0IGNsYXNzT2NjdXBhbmN5UmF0ZVByZXYgPSBjYWxjUmF0ZShhY3RpdmVDbGFzc2VzUHJldiwgY2xhc3Nlc1RvdGFsKTtcclxuXHJcbiAgICBjb25zdCB0ZWFjaGVyQWN0aXZpdHlSYXRlID0gY2FsY1JhdGUoYWN0aXZlVGVhY2hlcnNDdXJyZW50LCB0ZWFjaGVyc1RvdGFsKTtcclxuICAgIGNvbnN0IHRlYWNoZXJBY3Rpdml0eVJhdGVQcmV2ID0gY2FsY1JhdGUoYWN0aXZlVGVhY2hlcnNQcmV2LCB0ZWFjaGVyc1RvdGFsKTtcclxuXHJcbiAgICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09XHJcbiAgICAvLyBSRVZFTlVFICsgREVWSVNFIERFIEJBU0UgKHRhdXggc8OpbGVjdGlvbm7DqSA6IGZyb21DdXJyZW5jeSlcclxuICAgIC8vIEV4LiBBT0Eg4oaSIFVTRCBzw6lsZWN0aW9ubsOpIOKHkiBiYXNlID0gQU9BXHJcbiAgICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09XHJcbiAgICBjb25zdCByZXZlbnVlQ3VycmVudCA9IGluY2x1ZGVSZXZlbnVlXHJcbiAgICAgID8gKHJldmVudWVDdXJyZW50QWdnLl9zdW0uYW1vdW50ID8/IDApXHJcbiAgICAgIDogMDtcclxuICAgIGNvbnN0IHJldmVudWVQcmV2ID0gaW5jbHVkZVJldmVudWVcclxuICAgICAgPyAocmV2ZW51ZVByZXZBZ2cuX3N1bS5hbW91bnQgPz8gMClcclxuICAgICAgOiAwO1xyXG5cclxuICAgIGNvbnN0IGJhc2VDdXJyZW5jeSA9XHJcbiAgICAgIHNlbGVjdGVkRXhjaGFuZ2VSYXRlPy5mcm9tQ3VycmVuY3kgPz8gZ2V0QmFzZUN1cnJlbmN5KGV4Y2hhbmdlUmF0ZXMpO1xyXG4gICAgY29uc3QgcXVvdGVDdXJyZW5jeSA9XHJcbiAgICAgIHNlbGVjdGVkRXhjaGFuZ2VSYXRlPy50b0N1cnJlbmN5ID8/XHJcbiAgICAgIGV4Y2hhbmdlUmF0ZXMuZmluZCgocikgPT4gci5pc1NlbGVjdGVkKT8udG9DdXJyZW5jeSA/P1xyXG4gICAgICBudWxsO1xyXG5cclxuICAgIC8vID09PT09PT09PT09PT09PT09PT09PT09PT1cclxuICAgIC8vIFJFVFVSTlxyXG4gICAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PVxyXG4gICAgcmV0dXJuIHtcclxuICAgICAgdHlwZWJyYW5jaDogYnJhbmNoLnR5cGVicmFuY2gsXHJcbiAgICAgIGN5Y2xlczogYWN0aXZhdGVkQ3ljbGVzLFxyXG4gICAgICBieUN5Y2xlLFxyXG4gICAgICBiYXNlQ3VycmVuY3ksXHJcbiAgICAgIHF1b3RlQ3VycmVuY3ksXHJcbiAgICAgIHNlbGVjdGVkUmF0ZVBhaXI6IHNlbGVjdGVkRXhjaGFuZ2VSYXRlXHJcbiAgICAgICAgPyBgJHtzZWxlY3RlZEV4Y2hhbmdlUmF0ZS5mcm9tQ3VycmVuY3l94oaSJHtzZWxlY3RlZEV4Y2hhbmdlUmF0ZS50b0N1cnJlbmN5fWBcclxuICAgICAgICA6IG51bGwsXHJcbiAgICAgIHN0dWRlbnRzOiB7XHJcbiAgICAgICAgdG90YWw6IHRvdGFsU3R1ZGVudHNDdXJyZW50LFxyXG4gICAgICAgIGVucm9sbGVkOiBlbnJvbGxlZEN1cnJlbnQsXHJcbiAgICAgICAgbm90RW5yb2xsZWQ6IG5vdEVucm9sbGVkQ3VycmVudCxcclxuICAgICAgICBlbnJvbGxtZW50UmF0ZTogZW5yb2xsbWVudFJhdGVDdXJyZW50LFxyXG4gICAgICAgIG5vdEVucm9sbGVkUmF0ZTogY2FsY1JhdGUobm90RW5yb2xsZWRDdXJyZW50LCB0b3RhbFN0dWRlbnRzQ3VycmVudCksXHJcblxyXG4gICAgICAgIHByZXZpb3VzOiB7XHJcbiAgICAgICAgICB0b3RhbDogdG90YWxTdHVkZW50c1ByZXYsXHJcbiAgICAgICAgICBlbnJvbGxlZDogZW5yb2xsZWRQcmV2LFxyXG4gICAgICAgICAgbm90RW5yb2xsZWQ6IG5vdEVucm9sbGVkUHJldixcclxuICAgICAgICAgIGVucm9sbG1lbnRSYXRlOiBlbnJvbGxtZW50UmF0ZVByZXYsXHJcbiAgICAgICAgfSxcclxuXHJcbiAgICAgICAgY2hhbmdlOiB7XHJcbiAgICAgICAgICBkaWZmOiBlbnJvbGxlZEN1cnJlbnQgLSBlbnJvbGxlZFByZXYsXHJcbiAgICAgICAgICBwZXJjZW50YWdlOiBjYWxjUGVyY2VudGFnZShlbnJvbGxlZEN1cnJlbnQsIGVucm9sbGVkUHJldiksXHJcbiAgICAgICAgfSxcclxuICAgICAgfSxcclxuXHJcbiAgICAgIGNsYXNzZXM6IHtcclxuICAgICAgICB0b3RhbDogY2xhc3Nlc1RvdGFsLFxyXG4gICAgICAgIGFjdGl2ZTogYWN0aXZlQ2xhc3Nlc0N1cnJlbnQsXHJcbiAgICAgICAgaW5hY3RpdmU6IGluYWN0aXZlQ2xhc3Nlc0N1cnJlbnQsXHJcbiAgICAgICAgb2NjdXBhbmN5UmF0ZTogY2xhc3NPY2N1cGFuY3lSYXRlLFxyXG5cclxuICAgICAgICBwcmV2aW91czoge1xyXG4gICAgICAgICAgYWN0aXZlOiBhY3RpdmVDbGFzc2VzUHJldixcclxuICAgICAgICAgIG9jY3VwYW5jeVJhdGU6IGNsYXNzT2NjdXBhbmN5UmF0ZVByZXYsXHJcbiAgICAgICAgfSxcclxuXHJcbiAgICAgICAgY2hhbmdlOiB7XHJcbiAgICAgICAgICBkaWZmOiBhY3RpdmVDbGFzc2VzQ3VycmVudCAtIGFjdGl2ZUNsYXNzZXNQcmV2LFxyXG4gICAgICAgICAgcGVyY2VudGFnZTogY2FsY1BlcmNlbnRhZ2UoYWN0aXZlQ2xhc3Nlc0N1cnJlbnQsIGFjdGl2ZUNsYXNzZXNQcmV2KSxcclxuICAgICAgICB9LFxyXG4gICAgICB9LFxyXG5cclxuICAgICAgdGVhY2hlcnM6IHtcclxuICAgICAgICB0b3RhbDogdGVhY2hlcnNUb3RhbCxcclxuICAgICAgICBhY3RpdmU6IGFjdGl2ZVRlYWNoZXJzQ3VycmVudCxcclxuICAgICAgICBpbmFjdGl2ZTogaW5hY3RpdmVUZWFjaGVyc0N1cnJlbnQsXHJcbiAgICAgICAgYWN0aXZpdHlSYXRlOiB0ZWFjaGVyQWN0aXZpdHlSYXRlLFxyXG5cclxuICAgICAgICBwcmV2aW91czoge1xyXG4gICAgICAgICAgYWN0aXZlOiBhY3RpdmVUZWFjaGVyc1ByZXYsXHJcbiAgICAgICAgICBhY3Rpdml0eVJhdGU6IHRlYWNoZXJBY3Rpdml0eVJhdGVQcmV2LFxyXG4gICAgICAgIH0sXHJcblxyXG4gICAgICAgIGNoYW5nZToge1xyXG4gICAgICAgICAgZGlmZjogYWN0aXZlVGVhY2hlcnNDdXJyZW50IC0gYWN0aXZlVGVhY2hlcnNQcmV2LFxyXG4gICAgICAgICAgcGVyY2VudGFnZTogY2FsY1BlcmNlbnRhZ2UoYWN0aXZlVGVhY2hlcnNDdXJyZW50LCBhY3RpdmVUZWFjaGVyc1ByZXYpLFxyXG4gICAgICAgIH0sXHJcbiAgICAgIH0sXHJcblxyXG4gICAgICBjb3Vyc2VzOiBjb3Vyc2VzVG90YWwsXHJcblxyXG4gICAgICByZXZlbnVlOiBpbmNsdWRlUmV2ZW51ZVxyXG4gICAgICAgID8ge1xyXG4gICAgICAgICAgICBjdXJyZW50OiByZXZlbnVlQ3VycmVudCxcclxuICAgICAgICAgICAgcHJldmlvdXM6IHJldmVudWVQcmV2LFxyXG4gICAgICAgICAgICBwZXJjZW50YWdlQ2hhbmdlOiBjYWxjUGVyY2VudGFnZShyZXZlbnVlQ3VycmVudCwgcmV2ZW51ZVByZXYpLFxyXG4gICAgICAgICAgICBjdXJyZW5jeTogYmFzZUN1cnJlbmN5LFxyXG4gICAgICAgICAgfVxyXG4gICAgICAgIDogbnVsbCxcclxuXHJcbiAgICAgIGF0dGVuZGFuY2U6IDAsXHJcbiAgICB9O1xyXG4gIH0gY2F0Y2ggKGVycm9yKSB7XHJcbiAgICBjb25zb2xlLmVycm9yKFwiZ2V0QWRtaW5TdGF0cyBlcnJvcjpcIiwgZXJyb3IpO1xyXG5cclxuICAgIHJldHVybiB7XHJcbiAgICAgIHR5cGVicmFuY2g6IG51bGwsXHJcbiAgICAgIGN5Y2xlczogW10gYXMgY29uc3QsXHJcbiAgICAgIGJ5Q3ljbGU6IFtdIGFzIGNvbnN0LFxyXG4gICAgICBiYXNlQ3VycmVuY3k6IFwiVVNEXCIsXHJcbiAgICAgIHF1b3RlQ3VycmVuY3k6IG51bGwsXHJcbiAgICAgIHNlbGVjdGVkUmF0ZVBhaXI6IG51bGwsXHJcbiAgICAgIHN0dWRlbnRzOiB7XHJcbiAgICAgICAgdG90YWw6IDAsXHJcbiAgICAgICAgZW5yb2xsZWQ6IDAsXHJcbiAgICAgICAgbm90RW5yb2xsZWQ6IDAsXHJcbiAgICAgICAgZW5yb2xsbWVudFJhdGU6IDAsXHJcbiAgICAgICAgbm90RW5yb2xsZWRSYXRlOiAwLFxyXG4gICAgICAgIHByZXZpb3VzOiB7XHJcbiAgICAgICAgICB0b3RhbDogMCxcclxuICAgICAgICAgIGVucm9sbGVkOiAwLFxyXG4gICAgICAgICAgbm90RW5yb2xsZWQ6IDAsXHJcbiAgICAgICAgICBlbnJvbGxtZW50UmF0ZTogMCxcclxuICAgICAgICB9LFxyXG4gICAgICAgIGNoYW5nZTogeyBkaWZmOiAwLCBwZXJjZW50YWdlOiAwIH0sXHJcbiAgICAgIH0sXHJcblxyXG4gICAgICBjbGFzc2VzOiB7XHJcbiAgICAgICAgdG90YWw6IDAsXHJcbiAgICAgICAgYWN0aXZlOiAwLFxyXG4gICAgICAgIGluYWN0aXZlOiAwLFxyXG4gICAgICAgIG9jY3VwYW5jeVJhdGU6IDAsXHJcbiAgICAgICAgcHJldmlvdXM6IHsgYWN0aXZlOiAwLCBvY2N1cGFuY3lSYXRlOiAwIH0sXHJcbiAgICAgICAgY2hhbmdlOiB7IGRpZmY6IDAsIHBlcmNlbnRhZ2U6IDAgfSxcclxuICAgICAgfSxcclxuXHJcbiAgICAgIHRlYWNoZXJzOiB7XHJcbiAgICAgICAgdG90YWw6IDAsXHJcbiAgICAgICAgYWN0aXZlOiAwLFxyXG4gICAgICAgIGluYWN0aXZlOiAwLFxyXG4gICAgICAgIGFjdGl2aXR5UmF0ZTogMCxcclxuICAgICAgICBwcmV2aW91czogeyBhY3RpdmU6IDAsIGFjdGl2aXR5UmF0ZTogMCB9LFxyXG4gICAgICAgIGNoYW5nZTogeyBkaWZmOiAwLCBwZXJjZW50YWdlOiAwIH0sXHJcbiAgICAgIH0sXHJcblxyXG4gICAgICBjb3Vyc2VzOiAwLFxyXG5cclxuICAgICAgcmV2ZW51ZToge1xyXG4gICAgICAgIGN1cnJlbnQ6IDAsXHJcbiAgICAgICAgcHJldmlvdXM6IDAsXHJcbiAgICAgICAgcGVyY2VudGFnZUNoYW5nZTogMCxcclxuICAgICAgICBjdXJyZW5jeTogXCJVU0RcIixcclxuICAgICAgfSxcclxuXHJcbiAgICAgIGF0dGVuZGFuY2U6IDAsXHJcbiAgICB9O1xyXG4gIH1cclxufVxyXG5cclxuZXhwb3J0IGNvbnN0IGdldERhc2hib2FyZE1ldHJpY3MgPSBhY3Rpb24uaGFuZGxlcihhc3luYyAoKSA9PiB7XHJcbiAgY29uc3QgeyBicmFuY2hJZCwgc2Vzc2lvbiB9ID0gYXdhaXQgcmVxdWlyZUJyYW5jaENvbnRleHQoKTtcclxuICBjb25zdCBibG9ja3MgPSBnZXREYXNoYm9hcmREYXRhQmxvY2tzKHJlc29sdmVEYXNoYm9hcmRWYXJpYW50KHNlc3Npb24pKTtcclxuXHJcbiAgaWYgKCFibG9ja3MucGVkYWdvZ3lNZXRyaWNzKSB7XHJcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJBY3Rpb24gbm9uIGF1dG9yaXPDqWVcIik7XHJcbiAgfVxyXG5cclxuICBjb25zdCBjdXJyZW50WWVhciA9IGF3YWl0IHByaXNtYS5zY2hvb2xZZWFyLmZpbmRGaXJzdCh7XHJcbiAgICB3aGVyZTogeyBpc0N1cnJlbnRZZWFyOiB0cnVlLCBicmFuY2hJZCB9LFxyXG4gICAgc2VsZWN0OiB7IGlkOiB0cnVlIH0sXHJcbiAgfSk7XHJcblxyXG4gIGNvbnN0IGN1cnJlbnRNb250aCA9IG5ldyBEYXRlKCkuZ2V0TW9udGgoKSArIDE7XHJcblxyXG4gIGNvbnN0IFthdHRlbmRhbmNlUmVzdWx0LCBhdmVyYWdlc1Jlc3VsdCwgZmVlZGJhY2tSZXN1bHRdID1cclxuICAgIGF3YWl0IFByb21pc2UuYWxsU2V0dGxlZChbXHJcbiAgICAgIChhc3luYyAoKSA9PiB7XHJcbiAgICAgICAgY29uc3QgW3RvdGFsQXR0ZW5kYW5jZSwgcHJlc2VudE9yTGF0ZV0gPSBhd2FpdCBQcm9taXNlLmFsbChbXHJcbiAgICAgICAgICBwcmlzbWEuc3R1ZGVudEF0dGVuZGFuY2UuY291bnQoe1xyXG4gICAgICAgICAgICB3aGVyZToge1xyXG4gICAgICAgICAgICAgIGJyYW5jaElkLFxyXG4gICAgICAgICAgICAgIHN0dWRlbnQ6IGFjdGl2ZVN0dWRlbnRGaWx0ZXIoYnJhbmNoSWQpLFxyXG4gICAgICAgICAgICB9LFxyXG4gICAgICAgICAgfSksXHJcbiAgICAgICAgICBwcmlzbWEuc3R1ZGVudEF0dGVuZGFuY2UuY291bnQoe1xyXG4gICAgICAgICAgICB3aGVyZToge1xyXG4gICAgICAgICAgICAgIGJyYW5jaElkLFxyXG4gICAgICAgICAgICAgIHN0YXR1czogeyBpbjogW1wiUFJFU0VOVFwiLCBcIkxBVEVcIl0gfSxcclxuICAgICAgICAgICAgICBzdHVkZW50OiBhY3RpdmVTdHVkZW50RmlsdGVyKGJyYW5jaElkKSxcclxuICAgICAgICAgICAgfSxcclxuICAgICAgICAgIH0pLFxyXG4gICAgICAgIF0pO1xyXG4gICAgICAgIHJldHVybiB7XHJcbiAgICAgICAgICBhdHRlbmRhbmNlQ291bnQ6IHRvdGFsQXR0ZW5kYW5jZSxcclxuICAgICAgICAgIGF0dGVuZGFuY2U6XHJcbiAgICAgICAgICAgIHRvdGFsQXR0ZW5kYW5jZSA+IDBcclxuICAgICAgICAgICAgICA/IE1hdGgucm91bmQoKHByZXNlbnRPckxhdGUgLyB0b3RhbEF0dGVuZGFuY2UpICogMTAwKVxyXG4gICAgICAgICAgICAgIDogMCxcclxuICAgICAgICB9O1xyXG4gICAgICB9KSgpLFxyXG4gICAgICAoYXN5bmMgKCkgPT4ge1xyXG4gICAgICAgIGxldCBhdmVyYWdlcyA9IGF3YWl0IGdldEJyYW5jaFN0dWRlbnRBdmVyYWdlcyh7XHJcbiAgICAgICAgICBicmFuY2hJZCxcclxuICAgICAgICAgIHllYXJJZDogY3VycmVudFllYXI/LmlkLFxyXG4gICAgICAgIH0pO1xyXG4gICAgICAgIGlmIChhdmVyYWdlcy5sZW5ndGggPT09IDAgJiYgY3VycmVudFllYXI/LmlkKSB7XHJcbiAgICAgICAgICBhdmVyYWdlcyA9IGF3YWl0IGdldEJyYW5jaFN0dWRlbnRBdmVyYWdlcyh7IGJyYW5jaElkIH0pO1xyXG4gICAgICAgIH1cclxuICAgICAgICBjb25zdCBzdHVkZW50c0NvdW50ID0gYXZlcmFnZXMubGVuZ3RoO1xyXG4gICAgICAgIGNvbnN0IHBhc3NlZENvdW50ID0gYXZlcmFnZXMuZmlsdGVyKFxyXG4gICAgICAgICAgKGF2ZykgPT4gYXZnID49IFNVQ0NFU1NfVEhSRVNIT0xEX1BFUkNFTlQsXHJcbiAgICAgICAgKS5sZW5ndGg7XHJcbiAgICAgICAgcmV0dXJuIHtcclxuICAgICAgICAgIHN0dWRlbnRzQ291bnQsXHJcbiAgICAgICAgICBwYXNzZWRDb3VudCxcclxuICAgICAgICAgIGF2ZXJhZ2VTY29yZTpcclxuICAgICAgICAgICAgc3R1ZGVudHNDb3VudCA+IDBcclxuICAgICAgICAgICAgICA/IE1hdGgucm91bmQoXHJcbiAgICAgICAgICAgICAgICAgIChhdmVyYWdlcy5yZWR1Y2UoKHN1bSwgYXZnKSA9PiBzdW0gKyBhdmcsIDApIC8gc3R1ZGVudHNDb3VudCkgKlxyXG4gICAgICAgICAgICAgICAgICAgIDEwLFxyXG4gICAgICAgICAgICAgICAgKSAvIDEwXHJcbiAgICAgICAgICAgICAgOiAwLFxyXG4gICAgICAgICAgc3VjY2Vzc1JhdGU6XHJcbiAgICAgICAgICAgIHN0dWRlbnRzQ291bnQgPiAwXHJcbiAgICAgICAgICAgICAgPyBNYXRoLnJvdW5kKChwYXNzZWRDb3VudCAvIHN0dWRlbnRzQ291bnQpICogMTAwKVxyXG4gICAgICAgICAgICAgIDogMCxcclxuICAgICAgICB9O1xyXG4gICAgICB9KSgpLFxyXG4gICAgICAoYXN5bmMgKCkgPT4ge1xyXG4gICAgICAgIGNvbnN0IFt0b3RhbFBhcmVudHMsIHllYXJGZWVkYmFja3MsIG1vbnRoRmVlZGJhY2tzXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcclxuICAgICAgICAgIHByaXNtYS5wYXJlbnQuY291bnQoe1xyXG4gICAgICAgICAgICB3aGVyZTogeyBicmFuY2hNZW1iZXI6IHsgYnJhbmNoSWQsIGlzQWN0aXZlOiB0cnVlIH0gfSxcclxuICAgICAgICAgIH0pLFxyXG4gICAgICAgICAgcHJpc21hLnBhcmVudEZlZWRiYWNrLmZpbmRNYW55KHtcclxuICAgICAgICAgICAgd2hlcmU6IHtcclxuICAgICAgICAgICAgICBicmFuY2hJZCxcclxuICAgICAgICAgICAgICAuLi4oY3VycmVudFllYXI/LmlkID8geyBzY2hvb2xZZWFySWQ6IGN1cnJlbnRZZWFyLmlkIH0gOiB7fSksXHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgIHNlbGVjdDogeyByYXRpbmc6IHRydWUgfSxcclxuICAgICAgICAgIH0pLFxyXG4gICAgICAgICAgcHJpc21hLnBhcmVudEZlZWRiYWNrLmNvdW50KHtcclxuICAgICAgICAgICAgd2hlcmU6IHtcclxuICAgICAgICAgICAgICBicmFuY2hJZCxcclxuICAgICAgICAgICAgICBtb250aDogY3VycmVudE1vbnRoLFxyXG4gICAgICAgICAgICAgIC4uLihjdXJyZW50WWVhcj8uaWQgPyB7IHNjaG9vbFllYXJJZDogY3VycmVudFllYXIuaWQgfSA6IHt9KSxcclxuICAgICAgICAgICAgfSxcclxuICAgICAgICAgIH0pLFxyXG4gICAgICAgIF0pO1xyXG4gICAgICAgIGNvbnN0IGZlZWRiYWNrQ291bnQgPSB5ZWFyRmVlZGJhY2tzLmxlbmd0aDtcclxuICAgICAgICBjb25zdCBzYXRpc2ZpZWRDb3VudCA9IHllYXJGZWVkYmFja3MuZmlsdGVyKChmKSA9PiBmLnJhdGluZyA+PSA0KS5sZW5ndGg7XHJcbiAgICAgICAgcmV0dXJuIHtcclxuICAgICAgICAgIHBhcmVudHNDb3VudDogdG90YWxQYXJlbnRzLFxyXG4gICAgICAgICAgZmVlZGJhY2tDb3VudCxcclxuICAgICAgICAgIHNhdGlzZmFjdGlvbjpcclxuICAgICAgICAgICAgZmVlZGJhY2tDb3VudCA+IDBcclxuICAgICAgICAgICAgICA/IE1hdGgucm91bmQoKHNhdGlzZmllZENvdW50IC8gZmVlZGJhY2tDb3VudCkgKiAxMDApXHJcbiAgICAgICAgICAgICAgOiAwLFxyXG4gICAgICAgICAgcmVzcG9uc2VSYXRlOlxyXG4gICAgICAgICAgICB0b3RhbFBhcmVudHMgPiAwXHJcbiAgICAgICAgICAgICAgPyBNYXRoLnJvdW5kKChtb250aEZlZWRiYWNrcyAvIHRvdGFsUGFyZW50cykgKiAxMDApXHJcbiAgICAgICAgICAgICAgOiAwLFxyXG4gICAgICAgIH07XHJcbiAgICAgIH0pKCksXHJcbiAgICBdKTtcclxuXHJcbiAgcmV0dXJuIHtcclxuICAgIC4uLkVNUFRZX01FVFJJQ1MsXHJcbiAgICAuLi4oYXR0ZW5kYW5jZVJlc3VsdC5zdGF0dXMgPT09IFwiZnVsZmlsbGVkXCIgPyBhdHRlbmRhbmNlUmVzdWx0LnZhbHVlIDoge30pLFxyXG4gICAgLi4uKGF2ZXJhZ2VzUmVzdWx0LnN0YXR1cyA9PT0gXCJmdWxmaWxsZWRcIiA/IGF2ZXJhZ2VzUmVzdWx0LnZhbHVlIDoge30pLFxyXG4gICAgLi4uKGZlZWRiYWNrUmVzdWx0LnN0YXR1cyA9PT0gXCJmdWxmaWxsZWRcIiA/IGZlZWRiYWNrUmVzdWx0LnZhbHVlIDoge30pLFxyXG4gIH07XHJcbn0pO1xyXG5cclxuYXN5bmMgZnVuY3Rpb24gZ2V0QnJhbmNoRXZlbnRzKGJyYW5jaElkOiBzdHJpbmcpIHtcclxuICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xyXG4gIHJldHVybiBwcmlzbWEuY2FsZW5kYXJFdmVudC5maW5kTWFueSh7XHJcbiAgICB3aGVyZToge1xyXG4gICAgICBicmFuY2hJZCxcclxuICAgICAgaXNBcmNoaXZlZDogZmFsc2UsXHJcbiAgICAgIGRhdGVTdGFydDogeyBndGU6IG5ldyBEYXRlKG5vdyAtIDEwMDAgKiA2MCAqIDYwICogMjQpIH0sXHJcbiAgICB9LFxyXG4gICAgc2VsZWN0OiB7XHJcbiAgICAgIGlkOiB0cnVlLFxyXG4gICAgICB0aXRsZTogdHJ1ZSxcclxuICAgICAgZGF0ZVN0YXJ0OiB0cnVlLFxyXG4gICAgfSxcclxuICAgIG9yZGVyQnk6IHsgZGF0ZVN0YXJ0OiBcImFzY1wiIH0sXHJcbiAgICB0YWtlOiA4LFxyXG4gIH0pO1xyXG59XHJcblxyXG4vKipcclxuICogTm9tYnJlIGQnaW5zY3JpcHRpb25zIGF2ZWMgc29sZGUgPiAwIChmcmFpcyDiiJIgcGFpZW1lbnRzIOKIkiByZW1pc2UpLlxyXG4gKiBBbGlnbsOpIHN1ciBsZSByYXBwb3J0IGltcGF5w6lzIOKAlCBwYXMgbGEgdGFibGUgSW52b2ljZSAoc291dmVudCB2aWRlKS5cclxuICovXHJcbmFzeW5jIGZ1bmN0aW9uIGNvdW50VW5wYWlkRW5yb2xsbWVudHMoXHJcbiAgYnJhbmNoSWQ6IHN0cmluZyxcclxuICBzY2hvb2xZZWFySWQ6IHN0cmluZyxcclxuKTogUHJvbWlzZTxudW1iZXI+IHtcclxuICBjb25zdCBlbnJvbGxtZW50cyA9IGF3YWl0IHByaXNtYS5jbGFzc0Vucm9sbG1lbnQuZmluZE1hbnkoe1xyXG4gICAgd2hlcmU6IHtcclxuICAgICAgYnJhbmNoSWQsXHJcbiAgICAgIHNjaG9vbFllYXJJZCxcclxuICAgICAgT1I6IFt7IHN0YXR1c0Vucm9sbG1lbnQ6IHRydWUgfSwgeyBzdGF0dXNFbnJvbGxtZW50OiBudWxsIH1dLFxyXG4gICAgfSxcclxuICAgIHNlbGVjdDoge1xyXG4gICAgICBpZDogdHJ1ZSxcclxuICAgICAgY2xhc3NlSWQ6IHRydWUsXHJcbiAgICAgIHN0dWRlbnQ6IHsgc2VsZWN0OiB7IHBhcmVudElkOiB0cnVlIH0gfSxcclxuICAgIH0sXHJcbiAgfSk7XHJcblxyXG4gIGlmIChlbnJvbGxtZW50cy5sZW5ndGggPT09IDApIHJldHVybiAwO1xyXG5cclxuICBjb25zdCBjbGFzc2VJZHMgPSBBcnJheS5mcm9tKFxyXG4gICAgbmV3IFNldChlbnJvbGxtZW50cy5tYXAoKGUpID0+IGUuY2xhc3NlSWQpLmZpbHRlcihCb29sZWFuKSksXHJcbiAgKTtcclxuXHJcbiAgY29uc3QgZnJhaXNMaXN0ID0gYXdhaXQgcHJpc21hLmZyYWlzLmZpbmRNYW55KHtcclxuICAgIHdoZXJlOiB7XHJcbiAgICAgIGJyYW5jaElkLFxyXG4gICAgICBzdGF0dXNGcmFpczogdHJ1ZSxcclxuICAgICAgY2xhc3NlSWQ6IHsgaW46IGNsYXNzZUlkcyB9LFxyXG4gICAgICBPUjogW3sgc2Nob29sWWVhcklkIH0sIHsgc2Nob29sWWVhcklkOiBudWxsIH1dLFxyXG4gICAgfSxcclxuICAgIHNlbGVjdDoge1xyXG4gICAgICBpZDogdHJ1ZSxcclxuICAgICAgY2xhc3NlSWQ6IHRydWUsXHJcbiAgICAgIG1vbnRhbnRGcmFpczogdHJ1ZSxcclxuICAgICAgdHlwZUZyYWlzSWQ6IHRydWUsXHJcbiAgICAgIGlzT3B0aW9uYWw6IHRydWUsXHJcbiAgICB9LFxyXG4gIH0pO1xyXG5cclxuICBjb25zdCBmcmFpc0J5Q2xhc3NlID0gbmV3IE1hcDxcclxuICAgIHN0cmluZyxcclxuICAgIEFycmF5PHtcclxuICAgICAgaWQ6IHN0cmluZztcclxuICAgICAgbW9udGFudDogbnVtYmVyO1xyXG4gICAgICB0eXBlRnJhaXNJZDogc3RyaW5nIHwgbnVsbDtcclxuICAgICAgaXNPcHRpb25hbDogYm9vbGVhbjtcclxuICAgIH0+XHJcbiAgPigpO1xyXG4gIGNvbnN0IGZyYWlzSWRzOiBzdHJpbmdbXSA9IFtdO1xyXG4gIGZvciAoY29uc3QgZnJhaXMgb2YgZnJhaXNMaXN0KSB7XHJcbiAgICBmcmFpc0lkcy5wdXNoKGZyYWlzLmlkKTtcclxuICAgIGNvbnN0IGxpc3QgPSBmcmFpc0J5Q2xhc3NlLmdldChmcmFpcy5jbGFzc2VJZCkgPz8gW107XHJcbiAgICBsaXN0LnB1c2goe1xyXG4gICAgICBpZDogZnJhaXMuaWQsXHJcbiAgICAgIG1vbnRhbnQ6IE51bWJlcihmcmFpcy5tb250YW50RnJhaXMpLFxyXG4gICAgICB0eXBlRnJhaXNJZDogZnJhaXMudHlwZUZyYWlzSWQsXHJcbiAgICAgIGlzT3B0aW9uYWw6IEJvb2xlYW4oZnJhaXMuaXNPcHRpb25hbCksXHJcbiAgICB9KTtcclxuICAgIGZyYWlzQnlDbGFzc2Uuc2V0KGZyYWlzLmNsYXNzZUlkLCBsaXN0KTtcclxuICB9XHJcblxyXG4gIGlmIChmcmFpc0lkcy5sZW5ndGggPT09IDApIHJldHVybiAwO1xyXG5cclxuICBjb25zdCBlbnJvbGxtZW50SWRzID0gZW5yb2xsbWVudHMubWFwKChlKSA9PiBlLmlkKTtcclxuICBjb25zdCBwYWlkQnlFbnJvbGxtZW50RnJhaXMgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xyXG4gIGNvbnN0IGFnZ3JlZ2F0ZXMgPSBhd2FpdCBwcmlzbWEuZmFtaWx5UGF5bWVudC5ncm91cEJ5KHtcclxuICAgIGJ5OiBbXCJjbGFzc0Vucm9sbG1lbnRJZFwiLCBcImZyYWlzSWRcIl0sXHJcbiAgICB3aGVyZToge1xyXG4gICAgICBicmFuY2hJZCxcclxuICAgICAgY2xhc3NFbnJvbGxtZW50SWQ6IHsgaW46IGVucm9sbG1lbnRJZHMgfSxcclxuICAgICAgZnJhaXNJZDogeyBpbjogZnJhaXNJZHMgfSxcclxuICAgICAgc3RhdHVzOiBcIlZBTElERVwiLFxyXG4gICAgfSxcclxuICAgIF9zdW06IHsgYW1vdW50OiB0cnVlIH0sXHJcbiAgfSk7XHJcbiAgZm9yIChjb25zdCByb3cgb2YgYWdncmVnYXRlcykge1xyXG4gICAgcGFpZEJ5RW5yb2xsbWVudEZyYWlzLnNldChcclxuICAgICAgYCR7cm93LmNsYXNzRW5yb2xsbWVudElkfToke3Jvdy5mcmFpc0lkfWAsXHJcbiAgICAgIE51bWJlcihyb3cuX3N1bS5hbW91bnQgPz8gMCksXHJcbiAgICApO1xyXG4gIH1cclxuXHJcbiAgY29uc3QgcGFyZW50SWRzID0gQXJyYXkuZnJvbShcclxuICAgIG5ldyBTZXQoXHJcbiAgICAgIGVucm9sbG1lbnRzXHJcbiAgICAgICAgLm1hcCgoZSkgPT4gZS5zdHVkZW50Py5wYXJlbnRJZClcclxuICAgICAgICAuZmlsdGVyKChpZCk6IGlkIGlzIHN0cmluZyA9PiBCb29sZWFuKGlkKSksXHJcbiAgICApLFxyXG4gICk7XHJcbiAgLy8gVW5lIHJlcXXDqnRlIGdyb3Vww6llIHBvdXIgdG91cyBsZXMgcGFyZW50cyAow6l2aXRlIE4rMSAvIHNhdHVyYXRpb24gZHUgcG9vbCkuXHJcbiAgY29uc3QgZGlzY291bnRCeVBhcmVudElkOiBNYXA8c3RyaW5nLCBEaXNjb3VudEluZm8+ID1cclxuICAgIGF3YWl0IGdldEJlc3REaXNjb3VudEluZm9CeVBhcmVudElkcyhwcmlzbWEsIHBhcmVudElkcywgYnJhbmNoSWQpO1xyXG5cclxuICBsZXQgdW5wYWlkQ291bnQgPSAwO1xyXG4gIGZvciAoY29uc3QgZW5yb2xsbWVudCBvZiBlbnJvbGxtZW50cykge1xyXG4gICAgY29uc3QgY2xhc3NlRnJhaXMgPSAoZnJhaXNCeUNsYXNzZS5nZXQoZW5yb2xsbWVudC5jbGFzc2VJZCkgPz8gW10pLmZpbHRlcihcclxuICAgICAgKGYpID0+XHJcbiAgICAgICAgaXNGcmFpc0NoYXJnZWRPbkFjY291bnQoXHJcbiAgICAgICAgICBmLmlzT3B0aW9uYWwsXHJcbiAgICAgICAgICBwYWlkQnlFbnJvbGxtZW50RnJhaXMuZ2V0KGAke2Vucm9sbG1lbnQuaWR9OiR7Zi5pZH1gKSA/PyAwLFxyXG4gICAgICAgICksXHJcbiAgICApO1xyXG4gICAgaWYgKGNsYXNzZUZyYWlzLmxlbmd0aCA9PT0gMCkgY29udGludWU7XHJcblxyXG4gICAgY29uc3QgbW9udGFudER1QnJ1dCA9IGNsYXNzZUZyYWlzLnJlZHVjZSgoc3VtLCBmKSA9PiBzdW0gKyBmLm1vbnRhbnQsIDApO1xyXG4gICAgY29uc3QgcGFyZW50SWQgPSBlbnJvbGxtZW50LnN0dWRlbnQ/LnBhcmVudElkID8/IG51bGw7XHJcbiAgICBjb25zdCBkaXNjb3VudCA9IHBhcmVudElkXHJcbiAgICAgID8gKGRpc2NvdW50QnlQYXJlbnRJZC5nZXQocGFyZW50SWQpID8/IEVNUFRZX0RJU0NPVU5UKVxyXG4gICAgICA6IEVNUFRZX0RJU0NPVU5UO1xyXG4gICAgY29uc3QgcmVtaXNlID0gY29tcHV0ZVNjb3BlZERpc2NvdW50QW1vdW50KFxyXG4gICAgICBjbGFzc2VGcmFpcy5tYXAoKGYpID0+ICh7XHJcbiAgICAgICAgYmFzZTogZi5tb250YW50LFxyXG4gICAgICAgIHR5cGVGcmFpc0lkOiBmLnR5cGVGcmFpc0lkLFxyXG4gICAgICB9KSksXHJcbiAgICAgIGRpc2NvdW50LFxyXG4gICAgKTtcclxuICAgIGNvbnN0IG1vbnRhbnREdSA9IE1hdGgubWF4KDAsIG1vbnRhbnREdUJydXQgLSByZW1pc2UpO1xyXG4gICAgY29uc3QgbW9udGFudFBheWUgPSBjbGFzc2VGcmFpcy5yZWR1Y2UoXHJcbiAgICAgIChzdW0sIGYpID0+XHJcbiAgICAgICAgc3VtICtcclxuICAgICAgICAocGFpZEJ5RW5yb2xsbWVudEZyYWlzLmdldChgJHtlbnJvbGxtZW50LmlkfToke2YuaWR9YCkgPz8gMCksXHJcbiAgICAgIDAsXHJcbiAgICApO1xyXG4gICAgaWYgKG1vbnRhbnREdSA+IDAgJiYgbW9udGFudFBheWUgPCBtb250YW50RHUpIHtcclxuICAgICAgdW5wYWlkQ291bnQgKz0gMTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIHJldHVybiB1bnBhaWRDb3VudDtcclxufVxyXG5cclxuYXN5bmMgZnVuY3Rpb24gZ2V0Q2FzaGllckRhc2hib2FyZERhdGEoXHJcbiAgYnJhbmNoSWQ6IHN0cmluZyxcclxuICBvcmdhbml6YXRpb25JZDogc3RyaW5nLFxyXG4gIHVzZXJJZDogc3RyaW5nLFxyXG4gIHNlc3Npb246IGFueSxcclxuKSB7XHJcbiAgaWYgKFxyXG4gICAgIShhd2FpdCBjYW5BY2Nlc3NCcmFuY2hBcmVhQXN5bmMoXHJcbiAgICAgIFwiZmluYW5jZVwiLFxyXG4gICAgICBzZXNzaW9uLFxyXG4gICAgICBvcmdhbml6YXRpb25JZCxcclxuICAgICAgYnJhbmNoSWQsXHJcbiAgICApKVxyXG4gICkge1xyXG4gICAgdGhyb3cgbmV3IEVycm9yKFwiQWN0aW9uIG5vbiBhdXRvcmlzw6llXCIpO1xyXG4gIH1cclxuXHJcbiAgY29uc3QgY2FzaGllclNjb3BlID0gcmVzb2x2ZUNhc2hpZXJTZWxmU2NvcGUoc2Vzc2lvbiwgdXNlcklkKTtcclxuICBjb25zdCBjYXNoaWVyRmlsdGVyID0gY2FzaGllclNjb3BlXHJcbiAgICA/IHsgY3JlYXRlZEJ5VXNlcklkOiBjYXNoaWVyU2NvcGUgfVxyXG4gICAgOiB7fTtcclxuXHJcbiAgY29uc3Qgc3RhcnQgPSBuZXcgRGF0ZSgpO1xyXG4gIHN0YXJ0LnNldEhvdXJzKDAsIDAsIDAsIDApO1xyXG4gIGNvbnN0IGVuZCA9IG5ldyBEYXRlKHN0YXJ0KTtcclxuICBlbmQuc2V0RGF0ZShlbmQuZ2V0RGF0ZSgpICsgMSk7XHJcblxyXG4gIGNvbnN0IGN1cnJlbnRZZWFyID0gYXdhaXQgcHJpc21hLnNjaG9vbFllYXIuZmluZEZpcnN0KHtcclxuICAgIHdoZXJlOiB7IGlzQ3VycmVudFllYXI6IHRydWUsIGJyYW5jaElkIH0sXHJcbiAgICBzZWxlY3Q6IHsgaWQ6IHRydWUgfSxcclxuICB9KTtcclxuXHJcbiAgY29uc3QgW1xyXG4gICAgdG9kYXlBZ2csXHJcbiAgICB0b2RheUNvdW50LFxyXG4gICAgdG9kYXlFeHBlbnNlQWdnLFxyXG4gICAgb3BlbmluZ0luY29tZUFnZyxcclxuICAgIG9wZW5pbmdFeHBlbnNlQWdnLFxyXG4gICAgdW5wYWlkQ291bnQsXHJcbiAgICBzZWxlY3RlZEV4Y2hhbmdlUmF0ZSxcclxuICAgIGV4Y2hhbmdlUmF0ZXMsXHJcbiAgXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcclxuICAgIHByaXNtYS5mYW1pbHlQYXltZW50LmFnZ3JlZ2F0ZSh7XHJcbiAgICAgIF9zdW06IHsgYW1vdW50OiB0cnVlIH0sXHJcbiAgICAgIHdoZXJlOiB7XHJcbiAgICAgICAgYnJhbmNoSWQsXHJcbiAgICAgICAgc3RhdHVzOiBcIlZBTElERVwiLFxyXG4gICAgICAgIGNyZWF0ZWRBdDogeyBndGU6IHN0YXJ0LCBsdDogZW5kIH0sXHJcbiAgICAgICAgLi4uY2FzaGllckZpbHRlcixcclxuICAgICAgfSxcclxuICAgIH0pLFxyXG4gICAgcHJpc21hLmZhbWlseVBheW1lbnQuY291bnQoe1xyXG4gICAgICB3aGVyZToge1xyXG4gICAgICAgIGJyYW5jaElkLFxyXG4gICAgICAgIHN0YXR1czogXCJWQUxJREVcIixcclxuICAgICAgICBjcmVhdGVkQXQ6IHsgZ3RlOiBzdGFydCwgbHQ6IGVuZCB9LFxyXG4gICAgICAgIC4uLmNhc2hpZXJGaWx0ZXIsXHJcbiAgICAgIH0sXHJcbiAgICB9KSxcclxuICAgIHByaXNtYS5jYXNoaWVyRXhwZW5zZS5hZ2dyZWdhdGUoe1xyXG4gICAgICBfc3VtOiB7IGFtb3VudDogdHJ1ZSB9LFxyXG4gICAgICB3aGVyZToge1xyXG4gICAgICAgIGJyYW5jaElkLFxyXG4gICAgICAgIGNyZWF0ZWRBdDogeyBndGU6IHN0YXJ0LCBsdDogZW5kIH0sXHJcbiAgICAgICAgLi4uY2FzaGllckZpbHRlcixcclxuICAgICAgfSxcclxuICAgIH0pLFxyXG4gICAgcHJpc21hLmZhbWlseVBheW1lbnQuYWdncmVnYXRlKHtcclxuICAgICAgX3N1bTogeyBhbW91bnQ6IHRydWUgfSxcclxuICAgICAgd2hlcmU6IHtcclxuICAgICAgICBicmFuY2hJZCxcclxuICAgICAgICBzdGF0dXM6IFwiVkFMSURFXCIsXHJcbiAgICAgICAgY3JlYXRlZEF0OiB7IGx0OiBzdGFydCB9LFxyXG4gICAgICAgIC4uLmNhc2hpZXJGaWx0ZXIsXHJcbiAgICAgIH0sXHJcbiAgICB9KSxcclxuICAgIHByaXNtYS5jYXNoaWVyRXhwZW5zZS5hZ2dyZWdhdGUoe1xyXG4gICAgICBfc3VtOiB7IGFtb3VudDogdHJ1ZSB9LFxyXG4gICAgICB3aGVyZToge1xyXG4gICAgICAgIGJyYW5jaElkLFxyXG4gICAgICAgIGNyZWF0ZWRBdDogeyBsdDogc3RhcnQgfSxcclxuICAgICAgICAuLi5jYXNoaWVyRmlsdGVyLFxyXG4gICAgICB9LFxyXG4gICAgfSksXHJcbiAgICBjdXJyZW50WWVhclxyXG4gICAgICA/IGNvdW50VW5wYWlkRW5yb2xsbWVudHMoYnJhbmNoSWQsIGN1cnJlbnRZZWFyLmlkKVxyXG4gICAgICA6IFByb21pc2UucmVzb2x2ZSgwKSxcclxuICAgIHByaXNtYS5leGNoYW5nZVJhdGUuZmluZEZpcnN0KHtcclxuICAgICAgd2hlcmU6IHsgb3JnYW5pemF0aW9uSWQsIGlzU2VsZWN0ZWQ6IHRydWUgfSxcclxuICAgICAgc2VsZWN0OiB7IGZyb21DdXJyZW5jeTogdHJ1ZSB9LFxyXG4gICAgfSksXHJcbiAgICBwcmlzbWEuZXhjaGFuZ2VSYXRlLmZpbmRNYW55KHtcclxuICAgICAgd2hlcmU6IHsgb3JnYW5pemF0aW9uSWQsIGlzQWN0aXZlOiB0cnVlIH0sXHJcbiAgICAgIHNlbGVjdDoge1xyXG4gICAgICAgIGZyb21DdXJyZW5jeTogdHJ1ZSxcclxuICAgICAgICB0b0N1cnJlbmN5OiB0cnVlLFxyXG4gICAgICAgIHJhdGU6IHRydWUsXHJcbiAgICAgICAgaXNBY3RpdmU6IHRydWUsXHJcbiAgICAgICAgaXNTZWxlY3RlZDogdHJ1ZSxcclxuICAgICAgfSxcclxuICAgIH0pLFxyXG4gIF0pO1xyXG5cclxuICBjb25zdCB0b2RheUluY29tZSA9IHRvZGF5QWdnLl9zdW0uYW1vdW50ID8/IDA7XHJcbiAgY29uc3QgdG9kYXlFeHBlbnNlcyA9IHRvZGF5RXhwZW5zZUFnZy5fc3VtLmFtb3VudCA/PyAwO1xyXG4gIGNvbnN0IG9wZW5pbmdCYWxhbmNlID1cclxuICAgIE51bWJlcihvcGVuaW5nSW5jb21lQWdnLl9zdW0uYW1vdW50ID8/IDApIC1cclxuICAgIE51bWJlcihvcGVuaW5nRXhwZW5zZUFnZy5fc3VtLmFtb3VudCA/PyAwKTtcclxuXHJcbiAgcmV0dXJuIHtcclxuICAgIHRvZGF5SW5jb21lLFxyXG4gICAgdG9kYXlDb3VudCxcclxuICAgIHRvZGF5RXhwZW5zZXMsXHJcbiAgICBvcGVuaW5nQmFsYW5jZSxcclxuICAgIG5ldEJhbGFuY2U6IG9wZW5pbmdCYWxhbmNlICsgdG9kYXlJbmNvbWUgLSB0b2RheUV4cGVuc2VzLFxyXG4gICAgdW5wYWlkSW52b2ljZXM6IHVucGFpZENvdW50LFxyXG4gICAgc2NvcGVkVG9TZWxmOiBCb29sZWFuKGNhc2hpZXJTY29wZSksXHJcbiAgICBjdXJyZW5jeTpcclxuICAgICAgc2VsZWN0ZWRFeGNoYW5nZVJhdGU/LmZyb21DdXJyZW5jeSA/PyBnZXRCYXNlQ3VycmVuY3koZXhjaGFuZ2VSYXRlcyksXHJcbiAgfTtcclxufVxyXG5cclxuYXN5bmMgZnVuY3Rpb24gZ2V0VGVhY2hlckRhc2hib2FyZERhdGEoYnJhbmNoSWQ6IHN0cmluZywgdXNlcklkOiBzdHJpbmcpIHtcclxuICBjb25zdCB0ZWFjaGVyID0gYXdhaXQgcHJpc21hLnRlYWNoZXIuZmluZEZpcnN0KHtcclxuICAgIHdoZXJlOiB7XHJcbiAgICAgIGJyYW5jaE1lbWJlcjoge1xyXG4gICAgICAgIGJyYW5jaElkLFxyXG4gICAgICAgIG1lbWJlcjogeyB1c2VySWQgfSxcclxuICAgICAgfSxcclxuICAgIH0sXHJcbiAgICBzZWxlY3Q6IHsgaWQ6IHRydWUgfSxcclxuICB9KTtcclxuXHJcbiAgaWYgKCF0ZWFjaGVyKSB7XHJcbiAgICByZXR1cm4ge1xyXG4gICAgICB0ZWFjaGVySWQ6IG51bGwgYXMgc3RyaW5nIHwgbnVsbCxcclxuICAgICAgY2xhc3NlczogW10gYXMgeyBpZDogc3RyaW5nOyBuYW1lOiBzdHJpbmcgfVtdLFxyXG4gICAgICB0b2RheUNvdXJzZXM6IFtdIGFzIHtcclxuICAgICAgICBpZDogc3RyaW5nO1xyXG4gICAgICAgIGNvdXJzZU5hbWU6IHN0cmluZztcclxuICAgICAgICBjbGFzc05hbWU6IHN0cmluZztcclxuICAgICAgICBob3VyOiBzdHJpbmc7XHJcbiAgICAgIH1bXSxcclxuICAgICAgYXNzaWdubWVudENvdW50OiAwLFxyXG4gICAgfTtcclxuICB9XHJcblxyXG4gIGNvbnN0IHRvZGF5ID0gSlNfREFZX1RPX1BSSVNNQVtuZXcgRGF0ZSgpLmdldERheSgpXSE7XHJcblxyXG4gIGNvbnN0IFt0ZWFjaGluZ3MsIHRvZGF5U2NoZWR1bGVzXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcclxuICAgIHByaXNtYS50ZWFjaGluZy5maW5kTWFueSh7XHJcbiAgICAgIHdoZXJlOiB7XHJcbiAgICAgICAgdGVhY2hlcklkOiB0ZWFjaGVyLmlkLFxyXG4gICAgICAgIHNjaG9vbFllYXI6IHsgaXNDdXJyZW50WWVhcjogdHJ1ZSwgYnJhbmNoSWQsIGlzQXJjaGl2ZWQ6IGZhbHNlIH0sXHJcbiAgICAgICAgT1I6IFt7IHN0YXR1c1RlYWNoaW5nOiB0cnVlIH0sIHsgc3RhdHVzVGVhY2hpbmc6IG51bGwgfV0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHNlbGVjdDoge1xyXG4gICAgICAgIGlkOiB0cnVlLFxyXG4gICAgICAgIGNsYXNzZTogeyBzZWxlY3Q6IHsgaWQ6IHRydWUsIG5hbWVDbGFzc2U6IHRydWUgfSB9LFxyXG4gICAgICAgIGNvdXJzOiB7IHNlbGVjdDogeyBpZDogdHJ1ZSwgbmFtZUNvdXJzOiB0cnVlIH0gfSxcclxuICAgICAgfSxcclxuICAgIH0pLFxyXG4gICAgcHJpc21hLnNjaGVkdWxlLmZpbmRNYW55KHtcclxuICAgICAgd2hlcmU6IHtcclxuICAgICAgICBkYXk6IHRvZGF5LFxyXG4gICAgICAgIGlzQXJjaGl2ZWQ6IGZhbHNlLFxyXG4gICAgICAgIHRlYWNoaW5nOiB7XHJcbiAgICAgICAgICB0ZWFjaGVySWQ6IHRlYWNoZXIuaWQsXHJcbiAgICAgICAgICBzY2hvb2xZZWFyOiB7IGlzQ3VycmVudFllYXI6IHRydWUsIGJyYW5jaElkLCBpc0FyY2hpdmVkOiBmYWxzZSB9LFxyXG4gICAgICAgIH0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHNlbGVjdDoge1xyXG4gICAgICAgIGlkOiB0cnVlLFxyXG4gICAgICAgIGhvdXI6IHRydWUsXHJcbiAgICAgICAgdGVhY2hpbmc6IHtcclxuICAgICAgICAgIHNlbGVjdDoge1xyXG4gICAgICAgICAgICBjb3VyczogeyBzZWxlY3Q6IHsgbmFtZUNvdXJzOiB0cnVlIH0gfSxcclxuICAgICAgICAgICAgY2xhc3NlOiB7IHNlbGVjdDogeyBuYW1lQ2xhc3NlOiB0cnVlIH0gfSxcclxuICAgICAgICAgIH0sXHJcbiAgICAgICAgfSxcclxuICAgICAgfSxcclxuICAgICAgb3JkZXJCeTogeyBob3VyOiBcImFzY1wiIH0sXHJcbiAgICB9KSxcclxuICBdKTtcclxuXHJcbiAgY29uc3QgY2xhc3NNYXAgPSBuZXcgTWFwPHN0cmluZywgc3RyaW5nPigpO1xyXG4gIGZvciAoY29uc3QgdGVhY2hpbmcgb2YgdGVhY2hpbmdzKSB7XHJcbiAgICBpZiAodGVhY2hpbmcuY2xhc3NlPy5pZCkge1xyXG4gICAgICBjbGFzc01hcC5zZXQodGVhY2hpbmcuY2xhc3NlLmlkLCB0ZWFjaGluZy5jbGFzc2UubmFtZUNsYXNzZSk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICByZXR1cm4ge1xyXG4gICAgdGVhY2hlcklkOiB0ZWFjaGVyLmlkLFxyXG4gICAgY2xhc3NlczogQXJyYXkuZnJvbShjbGFzc01hcC5lbnRyaWVzKCkpLm1hcCgoW2lkLCBuYW1lXSkgPT4gKHsgaWQsIG5hbWUgfSkpLFxyXG4gICAgdG9kYXlDb3Vyc2VzOiB0b2RheVNjaGVkdWxlcy5tYXAoKHNsb3QpID0+ICh7XHJcbiAgICAgIGlkOiBzbG90LmlkLFxyXG4gICAgICBjb3Vyc2VOYW1lOiBzbG90LnRlYWNoaW5nPy5jb3Vycz8ubmFtZUNvdXJzID8/IFwiQ291cnNcIixcclxuICAgICAgY2xhc3NOYW1lOiBzbG90LnRlYWNoaW5nPy5jbGFzc2U/Lm5hbWVDbGFzc2UgPz8gXCLigJRcIixcclxuICAgICAgaG91cjogc2xvdC5ob3VyXHJcbiAgICAgICAgPyBuZXcgRGF0ZShzbG90LmhvdXIpLnRvTG9jYWxlVGltZVN0cmluZyhcImZyLUZSXCIsIHtcclxuICAgICAgICAgICAgaG91cjogXCIyLWRpZ2l0XCIsXHJcbiAgICAgICAgICAgIG1pbnV0ZTogXCIyLWRpZ2l0XCIsXHJcbiAgICAgICAgICB9KVxyXG4gICAgICAgIDogXCLigJRcIixcclxuICAgIH0pKSxcclxuICAgIGFzc2lnbm1lbnRDb3VudDogdGVhY2hpbmdzLmxlbmd0aCxcclxuICB9O1xyXG59XHJcblxyXG5hc3luYyBmdW5jdGlvbiBnZXRTdHVkZW50RGFzaGJvYXJkRGF0YShicmFuY2hJZDogc3RyaW5nLCB1c2VySWQ6IHN0cmluZykge1xyXG4gIGNvbnN0IHN0dWRlbnQgPSBhd2FpdCBwcmlzbWEuc3R1ZGVudC5maW5kRmlyc3Qoe1xyXG4gICAgd2hlcmU6IHtcclxuICAgICAgYnJhbmNoTWVtYmVyOiB7XHJcbiAgICAgICAgYnJhbmNoSWQsXHJcbiAgICAgICAgbWVtYmVyOiB7IHVzZXJJZCB9LFxyXG4gICAgICB9LFxyXG4gICAgfSxcclxuICAgIHNlbGVjdDoge1xyXG4gICAgICBpZDogdHJ1ZSxcclxuICAgICAgYnJhbmNoTWVtYmVyOiB7XHJcbiAgICAgICAgc2VsZWN0OiB7XHJcbiAgICAgICAgICBtZW1iZXI6IHtcclxuICAgICAgICAgICAgc2VsZWN0OiB7XHJcbiAgICAgICAgICAgICAgdXNlcjoge1xyXG4gICAgICAgICAgICAgICAgc2VsZWN0OiB7IHByZW5vbTogdHJ1ZSwgbmFtZTogdHJ1ZSwgcG9zdG5vbTogdHJ1ZSB9LFxyXG4gICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICB9LFxyXG4gICAgICAgIH0sXHJcbiAgICAgIH0sXHJcbiAgICAgIGNsYXNzRW5yb2xsbWVudDoge1xyXG4gICAgICAgIHdoZXJlOiB7XHJcbiAgICAgICAgICBicmFuY2hJZCxcclxuICAgICAgICAgIHN0YXR1c0Vucm9sbG1lbnQ6IHRydWUsXHJcbiAgICAgICAgICBzY2hvb2xZZWFyOiB7IGlzQ3VycmVudFllYXI6IHRydWUsIGJyYW5jaElkIH0sXHJcbiAgICAgICAgfSxcclxuICAgICAgICB0YWtlOiAxLFxyXG4gICAgICAgIHNlbGVjdDoge1xyXG4gICAgICAgICAgY2xhc3NlOiB7IHNlbGVjdDogeyBuYW1lQ2xhc3NlOiB0cnVlIH0gfSxcclxuICAgICAgICAgIHNjaG9vbFllYXI6IHsgc2VsZWN0OiB7IG5hbWVZZWFyOiB0cnVlIH0gfSxcclxuICAgICAgICB9LFxyXG4gICAgICB9LFxyXG4gICAgfSxcclxuICB9KTtcclxuXHJcbiAgaWYgKCFzdHVkZW50KSByZXR1cm4gbnVsbDtcclxuXHJcbiAgY29uc3QgZW5yb2xsbWVudCA9IHN0dWRlbnQuY2xhc3NFbnJvbGxtZW50WzBdO1xyXG4gIHJldHVybiB7XHJcbiAgICBzdHVkZW50SWQ6IHN0dWRlbnQuaWQsXHJcbiAgICBuYW1lOiBmb3JtYXRQZXJzb25OYW1lKHN0dWRlbnQuYnJhbmNoTWVtYmVyPy5tZW1iZXI/LnVzZXIpLFxyXG4gICAgY2xhc3NOYW1lOiBlbnJvbGxtZW50Py5jbGFzc2U/Lm5hbWVDbGFzc2UgPz8gbnVsbCxcclxuICAgIHNjaG9vbFllYXI6IGVucm9sbG1lbnQ/LnNjaG9vbFllYXI/Lm5hbWVZZWFyID8/IG51bGwsXHJcbiAgfTtcclxufVxyXG5cclxuYXN5bmMgZnVuY3Rpb24gZ2V0UGFyZW50QW5udWFsU2F0aXNmYWN0aW9uKFxyXG4gIGJyYW5jaElkOiBzdHJpbmcsXHJcbiAgdXNlcklkOiBzdHJpbmcsXHJcbikge1xyXG4gIGNvbnN0IFtjdXJyZW50WWVhciwgcGFyZW50XSA9IGF3YWl0IFByb21pc2UuYWxsKFtcclxuICAgIHByaXNtYS5zY2hvb2xZZWFyLmZpbmRGaXJzdCh7XHJcbiAgICAgIHdoZXJlOiB7IGlzQ3VycmVudFllYXI6IHRydWUsIGJyYW5jaElkIH0sXHJcbiAgICAgIHNlbGVjdDogeyBpZDogdHJ1ZSwgbmFtZVllYXI6IHRydWUgfSxcclxuICAgIH0pLFxyXG4gICAgcHJpc21hLnBhcmVudC5maW5kRmlyc3Qoe1xyXG4gICAgICB3aGVyZToge1xyXG4gICAgICAgIGJyYW5jaE1lbWJlcjoge1xyXG4gICAgICAgICAgYnJhbmNoSWQsXHJcbiAgICAgICAgICBtZW1iZXI6IHsgdXNlcklkIH0sXHJcbiAgICAgICAgfSxcclxuICAgICAgfSxcclxuICAgICAgc2VsZWN0OiB7IGlkOiB0cnVlIH0sXHJcbiAgICB9KSxcclxuICBdKTtcclxuXHJcbiAgaWYgKCFjdXJyZW50WWVhcikge1xyXG4gICAgcmV0dXJuIHtcclxuICAgICAgcGVyY2VudGFnZTogMCxcclxuICAgICAgZmVlZGJhY2tDb3VudDogMCxcclxuICAgICAgc2Nob29sWWVhckxhYmVsOiBudWxsIGFzIHN0cmluZyB8IG51bGwsXHJcbiAgICAgIG15QXZlcmFnZVJhdGluZzogbnVsbCBhcyBudW1iZXIgfCBudWxsLFxyXG4gICAgICBteUZlZWRiYWNrQ291bnQ6IDAsXHJcbiAgICB9O1xyXG4gIH1cclxuXHJcbiAgY29uc3QgeWVhckZlZWRiYWNrcyA9IGF3YWl0IHByaXNtYS5wYXJlbnRGZWVkYmFjay5maW5kTWFueSh7XHJcbiAgICB3aGVyZToge1xyXG4gICAgICBicmFuY2hJZCxcclxuICAgICAgc2Nob29sWWVhcklkOiBjdXJyZW50WWVhci5pZCxcclxuICAgIH0sXHJcbiAgICBzZWxlY3Q6IHsgcmF0aW5nOiB0cnVlLCBwYXJlbnRJZDogdHJ1ZSB9LFxyXG4gIH0pO1xyXG5cclxuICBjb25zdCBmZWVkYmFja0NvdW50ID0geWVhckZlZWRiYWNrcy5sZW5ndGg7XHJcbiAgY29uc3Qgc2F0aXNmaWVkQ291bnQgPSB5ZWFyRmVlZGJhY2tzLmZpbHRlcigoZikgPT4gZi5yYXRpbmcgPj0gNCkubGVuZ3RoO1xyXG4gIGNvbnN0IG1pbmUgPSBwYXJlbnRcclxuICAgID8geWVhckZlZWRiYWNrcy5maWx0ZXIoKGYpID0+IGYucGFyZW50SWQgPT09IHBhcmVudC5pZClcclxuICAgIDogW107XHJcbiAgY29uc3QgbXlGZWVkYmFja0NvdW50ID0gbWluZS5sZW5ndGg7XHJcbiAgY29uc3QgbXlBdmVyYWdlUmF0aW5nID1cclxuICAgIG15RmVlZGJhY2tDb3VudCA+IDBcclxuICAgICAgPyBNYXRoLnJvdW5kKFxyXG4gICAgICAgICAgKG1pbmUucmVkdWNlKChzdW0sIGYpID0+IHN1bSArIGYucmF0aW5nLCAwKSAvIG15RmVlZGJhY2tDb3VudCkgKiAxMCxcclxuICAgICAgICApIC8gMTBcclxuICAgICAgOiBudWxsO1xyXG5cclxuICByZXR1cm4ge1xyXG4gICAgcGVyY2VudGFnZTpcclxuICAgICAgZmVlZGJhY2tDb3VudCA+IDBcclxuICAgICAgICA/IE1hdGgucm91bmQoKHNhdGlzZmllZENvdW50IC8gZmVlZGJhY2tDb3VudCkgKiAxMDApXHJcbiAgICAgICAgOiAwLFxyXG4gICAgZmVlZGJhY2tDb3VudCxcclxuICAgIHNjaG9vbFllYXJMYWJlbDogY3VycmVudFllYXIubmFtZVllYXIsXHJcbiAgICBteUF2ZXJhZ2VSYXRpbmcsXHJcbiAgICBteUZlZWRiYWNrQ291bnQsXHJcbiAgfTtcclxufVxyXG5cclxuYXN5bmMgZnVuY3Rpb24gZ2V0UGFyZW50RGFzaGJvYXJkRGF0YShcclxuICBicmFuY2hJZDogc3RyaW5nLFxyXG4gIHVzZXJJZDogc3RyaW5nLFxyXG4gIG9yZ2FuaXphdGlvbklkOiBzdHJpbmcsXHJcbikge1xyXG4gIGNvbnN0IGNoaWxkcmVuID0gYXdhaXQgcHJpc21hLnN0dWRlbnQuZmluZE1hbnkoe1xyXG4gICAgd2hlcmU6IHtcclxuICAgICAgYnJhbmNoTWVtYmVyOiB7IGJyYW5jaElkIH0sXHJcbiAgICAgIHBhcmVudDoge1xyXG4gICAgICAgIGJyYW5jaE1lbWJlcjoge1xyXG4gICAgICAgICAgYnJhbmNoSWQsXHJcbiAgICAgICAgICBtZW1iZXI6IHsgdXNlcklkIH0sXHJcbiAgICAgICAgfSxcclxuICAgICAgfSxcclxuICAgIH0sXHJcbiAgICBzZWxlY3Q6IHtcclxuICAgICAgaWQ6IHRydWUsXHJcbiAgICAgIHBhcmVudElkOiB0cnVlLFxyXG4gICAgICBicmFuY2hNZW1iZXI6IHtcclxuICAgICAgICBzZWxlY3Q6IHtcclxuICAgICAgICAgIG1lbWJlcjoge1xyXG4gICAgICAgICAgICBzZWxlY3Q6IHtcclxuICAgICAgICAgICAgICB1c2VyOiB7XHJcbiAgICAgICAgICAgICAgICBzZWxlY3Q6IHsgcHJlbm9tOiB0cnVlLCBuYW1lOiB0cnVlLCBwb3N0bm9tOiB0cnVlIH0sXHJcbiAgICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgfSxcclxuICAgICAgICAgIH0sXHJcbiAgICAgICAgfSxcclxuICAgICAgfSxcclxuICAgICAgY2xhc3NFbnJvbGxtZW50OiB7XHJcbiAgICAgICAgd2hlcmU6IHtcclxuICAgICAgICAgIGJyYW5jaElkLFxyXG4gICAgICAgICAgc3RhdHVzRW5yb2xsbWVudDogdHJ1ZSxcclxuICAgICAgICAgIHNjaG9vbFllYXI6IHsgaXNDdXJyZW50WWVhcjogdHJ1ZSwgYnJhbmNoSWQgfSxcclxuICAgICAgICB9LFxyXG4gICAgICAgIHRha2U6IDEsXHJcbiAgICAgICAgc2VsZWN0OiB7XHJcbiAgICAgICAgICBpZDogdHJ1ZSxcclxuICAgICAgICAgIGNsYXNzZUlkOiB0cnVlLFxyXG4gICAgICAgICAgY2xhc3NlOiB7IHNlbGVjdDogeyBuYW1lQ2xhc3NlOiB0cnVlIH0gfSxcclxuICAgICAgICB9LFxyXG4gICAgICB9LFxyXG4gICAgfSxcclxuICB9KTtcclxuXHJcbiAgY29uc3QgbWFwcGVkQ2hpbGRyZW4gPSBjaGlsZHJlbi5tYXAoKGNoaWxkKSA9PiAoe1xyXG4gICAgaWQ6IGNoaWxkLmlkLFxyXG4gICAgbmFtZTogZm9ybWF0UGVyc29uTmFtZShjaGlsZC5icmFuY2hNZW1iZXI/Lm1lbWJlcj8udXNlciksXHJcbiAgICBjbGFzc05hbWU6IGNoaWxkLmNsYXNzRW5yb2xsbWVudFswXT8uY2xhc3NlPy5uYW1lQ2xhc3NlID8/IG51bGwsXHJcbiAgfSkpO1xyXG5cclxuICBjb25zdCBlbnJvbGxtZW50cyA9IGNoaWxkcmVuXHJcbiAgICAubWFwKChjaGlsZCkgPT4ge1xyXG4gICAgICBjb25zdCBlbnJvbGxtZW50ID0gY2hpbGQuY2xhc3NFbnJvbGxtZW50WzBdO1xyXG4gICAgICBpZiAoIWVucm9sbG1lbnQpIHJldHVybiBudWxsO1xyXG4gICAgICByZXR1cm4ge1xyXG4gICAgICAgIGlkOiBlbnJvbGxtZW50LmlkLFxyXG4gICAgICAgIGNsYXNzZUlkOiBlbnJvbGxtZW50LmNsYXNzZUlkLFxyXG4gICAgICAgIHBhcmVudElkOiBjaGlsZC5wYXJlbnRJZCxcclxuICAgICAgfTtcclxuICAgIH0pXHJcbiAgICAuZmlsdGVyKChyb3cpOiByb3cgaXMgTm9uTnVsbGFibGU8dHlwZW9mIHJvdz4gPT4gQm9vbGVhbihyb3cpKTtcclxuXHJcbiAgY29uc3QgcGFyZW50SWQgPSBlbnJvbGxtZW50c1swXT8ucGFyZW50SWQgPz8gY2hpbGRyZW5bMF0/LnBhcmVudElkID8/IG51bGw7XHJcblxyXG4gIGNvbnN0IGVtcHR5RmluYW5jZSA9IHtcclxuICAgIHRvdGFsRHVlOiAwLFxyXG4gICAgdG90YWxQYWlkOiAwLFxyXG4gICAgdG90YWxSZW1haW5pbmc6IDAsXHJcbiAgICBjdXJyZW5jeTogXCJVU0RcIixcclxuICB9O1xyXG5cclxuICBjb25zdCBjbGFzc2VJZHMgPSBBcnJheS5mcm9tKFxyXG4gICAgbmV3IFNldChlbnJvbGxtZW50cy5tYXAoKGUpID0+IGUuY2xhc3NlSWQpLmZpbHRlcihCb29sZWFuKSksXHJcbiAgKTtcclxuXHJcbiAgY29uc3QgW3NhdGlzZmFjdGlvbiwgY3VycmVudFllYXJdID0gYXdhaXQgUHJvbWlzZS5hbGwoW1xyXG4gICAgZ2V0UGFyZW50QW5udWFsU2F0aXNmYWN0aW9uKGJyYW5jaElkLCB1c2VySWQpLFxyXG4gICAgcHJpc21hLnNjaG9vbFllYXIuZmluZEZpcnN0KHtcclxuICAgICAgd2hlcmU6IHsgaXNDdXJyZW50WWVhcjogdHJ1ZSwgYnJhbmNoSWQgfSxcclxuICAgICAgc2VsZWN0OiB7IGlkOiB0cnVlIH0sXHJcbiAgICB9KSxcclxuICBdKTtcclxuXHJcbiAgY29uc3QgYW5ub3VuY2VtZW50c0RhdGEgPSBhd2FpdCBidWlsZFN0dWRlbnRBbm5vdW5jZW1lbnRzRGF0YShcclxuICAgIGJyYW5jaElkLFxyXG4gICAgb3JnYW5pemF0aW9uSWQsXHJcbiAgICBjbGFzc2VJZHMsXHJcbiAgICBjdXJyZW50WWVhcj8uaWQgPz8gbnVsbCxcclxuICApO1xyXG5cclxuICBjb25zdCBhbm5vdW5jZW1lbnRzID0gYW5ub3VuY2VtZW50c0RhdGEuaXRlbXMuc2xpY2UoMCwgOCkubWFwKChpdGVtKSA9PiAoe1xyXG4gICAgaWQ6IGl0ZW0uaWQsXHJcbiAgICB0aXRsZTogaXRlbS50aXRsZSxcclxuICAgIGRlc2NyaXB0aW9uOiBpdGVtLmRlc2NyaXB0aW9uLFxyXG4gICAgZGF0ZVN0YXJ0TGFiZWw6IGl0ZW0uZGF0ZVN0YXJ0TGFiZWwsXHJcbiAgICBhdWRpZW5jZUxhYmVsOiBpdGVtLmF1ZGllbmNlTGFiZWwsXHJcbiAgICBhdWRpZW5jZVNjb3BlOiBpdGVtLmF1ZGllbmNlU2NvcGUsXHJcbiAgICBldmVudFR5cGVOYW1lOiBpdGVtLmV2ZW50VHlwZU5hbWUsXHJcbiAgfSkpO1xyXG5cclxuICBpZiAoZW5yb2xsbWVudHMubGVuZ3RoID09PSAwIHx8ICFjdXJyZW50WWVhcikge1xyXG4gICAgcmV0dXJuIHtcclxuICAgICAgY2hpbGRyZW46IG1hcHBlZENoaWxkcmVuLFxyXG4gICAgICBmaW5hbmNlOiBlbXB0eUZpbmFuY2UsXHJcbiAgICAgIHNhdGlzZmFjdGlvbixcclxuICAgICAgYW5ub3VuY2VtZW50cyxcclxuICAgIH07XHJcbiAgfVxyXG5cclxuICBjb25zdCBbZnJhaXNMaXN0LCBzZWxlY3RlZEV4Y2hhbmdlUmF0ZSwgZXhjaGFuZ2VSYXRlcywgZGlzY291bnRdID1cclxuICAgIGF3YWl0IFByb21pc2UuYWxsKFtcclxuICAgICAgcHJpc21hLmZyYWlzLmZpbmRNYW55KHtcclxuICAgICAgICB3aGVyZToge1xyXG4gICAgICAgICAgYnJhbmNoSWQsXHJcbiAgICAgICAgICBzdGF0dXNGcmFpczogdHJ1ZSxcclxuICAgICAgICAgIHNjaG9vbFllYXJJZDogY3VycmVudFllYXIuaWQsXHJcbiAgICAgICAgICBjbGFzc2VJZDogeyBpbjogY2xhc3NlSWRzIH0sXHJcbiAgICAgICAgfSxcclxuICAgICAgICBzZWxlY3Q6IHtcclxuICAgICAgICAgIGlkOiB0cnVlLFxyXG4gICAgICAgICAgY2xhc3NlSWQ6IHRydWUsXHJcbiAgICAgICAgICBtb250YW50RnJhaXM6IHRydWUsXHJcbiAgICAgICAgICB0eXBlRnJhaXNJZDogdHJ1ZSxcclxuICAgICAgICAgIGlzT3B0aW9uYWw6IHRydWUsXHJcbiAgICAgICAgfSxcclxuICAgICAgfSksXHJcbiAgICAgIHByaXNtYS5leGNoYW5nZVJhdGUuZmluZEZpcnN0KHtcclxuICAgICAgICB3aGVyZTogeyBvcmdhbml6YXRpb25JZCwgaXNTZWxlY3RlZDogdHJ1ZSB9LFxyXG4gICAgICAgIHNlbGVjdDogeyBmcm9tQ3VycmVuY3k6IHRydWUgfSxcclxuICAgICAgfSksXHJcbiAgICAgIHByaXNtYS5leGNoYW5nZVJhdGUuZmluZE1hbnkoe1xyXG4gICAgICAgIHdoZXJlOiB7IG9yZ2FuaXphdGlvbklkLCBpc0FjdGl2ZTogdHJ1ZSB9LFxyXG4gICAgICAgIHNlbGVjdDoge1xyXG4gICAgICAgICAgZnJvbUN1cnJlbmN5OiB0cnVlLFxyXG4gICAgICAgICAgdG9DdXJyZW5jeTogdHJ1ZSxcclxuICAgICAgICAgIHJhdGU6IHRydWUsXHJcbiAgICAgICAgICBpc0FjdGl2ZTogdHJ1ZSxcclxuICAgICAgICAgIGlzU2VsZWN0ZWQ6IHRydWUsXHJcbiAgICAgICAgfSxcclxuICAgICAgfSksXHJcbiAgICAgIHBhcmVudElkXHJcbiAgICAgICAgPyBnZXRCZXN0RGlzY291bnRJbmZvKHByaXNtYSwgcGFyZW50SWQsIGJyYW5jaElkKVxyXG4gICAgICAgIDogUHJvbWlzZS5yZXNvbHZlKHtcclxuICAgICAgICAgICAgcGVyY2VudGFnZTogMCxcclxuICAgICAgICAgICAgdHlwZUZyYWlzSWQ6IG51bGwsXHJcbiAgICAgICAgICAgIHR5cGVGcmFpc05hbWU6IG51bGwsXHJcbiAgICAgICAgICB9KSxcclxuICAgIF0pO1xyXG5cclxuICBjb25zdCBmcmFpc0J5Q2xhc3NlID0gbmV3IE1hcDxcclxuICAgIHN0cmluZyxcclxuICAgIEFycmF5PHtcclxuICAgICAgaWQ6IHN0cmluZztcclxuICAgICAgbW9udGFudDogbnVtYmVyO1xyXG4gICAgICB0eXBlRnJhaXNJZDogc3RyaW5nIHwgbnVsbDtcclxuICAgICAgaXNPcHRpb25hbDogYm9vbGVhbjtcclxuICAgIH0+XHJcbiAgPigpO1xyXG4gIGNvbnN0IGZyYWlzSWRzOiBzdHJpbmdbXSA9IFtdO1xyXG4gIGZvciAoY29uc3QgZnJhaXMgb2YgZnJhaXNMaXN0KSB7XHJcbiAgICBmcmFpc0lkcy5wdXNoKGZyYWlzLmlkKTtcclxuICAgIGNvbnN0IGxpc3QgPSBmcmFpc0J5Q2xhc3NlLmdldChmcmFpcy5jbGFzc2VJZCkgPz8gW107XHJcbiAgICBsaXN0LnB1c2goe1xyXG4gICAgICBpZDogZnJhaXMuaWQsXHJcbiAgICAgIG1vbnRhbnQ6IE51bWJlcihmcmFpcy5tb250YW50RnJhaXMpLFxyXG4gICAgICB0eXBlRnJhaXNJZDogZnJhaXMudHlwZUZyYWlzSWQsXHJcbiAgICAgIGlzT3B0aW9uYWw6IEJvb2xlYW4oZnJhaXMuaXNPcHRpb25hbCksXHJcbiAgICB9KTtcclxuICAgIGZyYWlzQnlDbGFzc2Uuc2V0KGZyYWlzLmNsYXNzZUlkLCBsaXN0KTtcclxuICB9XHJcblxyXG4gIGNvbnN0IGVucm9sbG1lbnRJZHMgPSBlbnJvbGxtZW50cy5tYXAoKGUpID0+IGUuaWQpO1xyXG4gIGNvbnN0IHBhaWRCeUVucm9sbG1lbnRGcmFpcyA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XHJcblxyXG4gIGlmIChlbnJvbGxtZW50SWRzLmxlbmd0aCA+IDAgJiYgZnJhaXNJZHMubGVuZ3RoID4gMCkge1xyXG4gICAgY29uc3QgYWdncmVnYXRlcyA9IGF3YWl0IHByaXNtYS5mYW1pbHlQYXltZW50Lmdyb3VwQnkoe1xyXG4gICAgICBieTogW1wiY2xhc3NFbnJvbGxtZW50SWRcIiwgXCJmcmFpc0lkXCJdLFxyXG4gICAgICB3aGVyZToge1xyXG4gICAgICAgIGJyYW5jaElkLFxyXG4gICAgICAgIGNsYXNzRW5yb2xsbWVudElkOiB7IGluOiBlbnJvbGxtZW50SWRzIH0sXHJcbiAgICAgICAgZnJhaXNJZDogeyBpbjogZnJhaXNJZHMgfSxcclxuICAgICAgICBzdGF0dXM6IFwiVkFMSURFXCIsXHJcbiAgICAgIH0sXHJcbiAgICAgIF9zdW06IHsgYW1vdW50OiB0cnVlIH0sXHJcbiAgICB9KTtcclxuXHJcbiAgICBmb3IgKGNvbnN0IHJvdyBvZiBhZ2dyZWdhdGVzKSB7XHJcbiAgICAgIHBhaWRCeUVucm9sbG1lbnRGcmFpcy5zZXQoXHJcbiAgICAgICAgYCR7cm93LmNsYXNzRW5yb2xsbWVudElkfToke3Jvdy5mcmFpc0lkfWAsXHJcbiAgICAgICAgTnVtYmVyKHJvdy5fc3VtLmFtb3VudCA/PyAwKSxcclxuICAgICAgKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIGxldCB0b3RhbER1ZSA9IDA7XHJcbiAgbGV0IHRvdGFsUGFpZCA9IDA7XHJcbiAgbGV0IHRvdGFsUmVtYWluaW5nID0gMDtcclxuXHJcbiAgZm9yIChjb25zdCBlbnJvbGxtZW50IG9mIGVucm9sbG1lbnRzKSB7XHJcbiAgICBjb25zdCBjbGFzc2VGcmFpcyA9IChmcmFpc0J5Q2xhc3NlLmdldChlbnJvbGxtZW50LmNsYXNzZUlkKSA/PyBbXSkuZmlsdGVyKFxyXG4gICAgICAoZikgPT5cclxuICAgICAgICBpc0ZyYWlzQ2hhcmdlZE9uQWNjb3VudChcclxuICAgICAgICAgIGYuaXNPcHRpb25hbCxcclxuICAgICAgICAgIHBhaWRCeUVucm9sbG1lbnRGcmFpcy5nZXQoYCR7ZW5yb2xsbWVudC5pZH06JHtmLmlkfWApID8/IDAsXHJcbiAgICAgICAgKSxcclxuICAgICk7XHJcbiAgICBjb25zdCBtb250YW50RHVCcnV0ID0gY2xhc3NlRnJhaXMucmVkdWNlKChzdW0sIGYpID0+IHN1bSArIGYubW9udGFudCwgMCk7XHJcbiAgICBjb25zdCByZW1pc2UgPSBjb21wdXRlU2NvcGVkRGlzY291bnRBbW91bnQoXHJcbiAgICAgIGNsYXNzZUZyYWlzLm1hcCgoZikgPT4gKHtcclxuICAgICAgICBiYXNlOiBmLm1vbnRhbnQsXHJcbiAgICAgICAgdHlwZUZyYWlzSWQ6IGYudHlwZUZyYWlzSWQsXHJcbiAgICAgIH0pKSxcclxuICAgICAgZGlzY291bnQsXHJcbiAgICApO1xyXG4gICAgY29uc3QgbW9udGFudER1ID0gTWF0aC5tYXgoMCwgbW9udGFudER1QnJ1dCAtIHJlbWlzZSk7XHJcbiAgICBjb25zdCBtb250YW50UGF5ZSA9IGNsYXNzZUZyYWlzLnJlZHVjZShcclxuICAgICAgKHN1bSwgZikgPT5cclxuICAgICAgICBzdW0gK1xyXG4gICAgICAgIChwYWlkQnlFbnJvbGxtZW50RnJhaXMuZ2V0KGAke2Vucm9sbG1lbnQuaWR9OiR7Zi5pZH1gKSA/PyAwKSxcclxuICAgICAgMCxcclxuICAgICk7XHJcbiAgICBjb25zdCByZXN0ZSA9IE1hdGgubWF4KDAsIG1vbnRhbnREdSAtIG1vbnRhbnRQYXllKTtcclxuXHJcbiAgICB0b3RhbER1ZSArPSBtb250YW50RHU7XHJcbiAgICB0b3RhbFBhaWQgKz0gbW9udGFudFBheWU7XHJcbiAgICB0b3RhbFJlbWFpbmluZyArPSByZXN0ZTtcclxuICB9XHJcblxyXG4gIHJldHVybiB7XHJcbiAgICBjaGlsZHJlbjogbWFwcGVkQ2hpbGRyZW4sXHJcbiAgICBmaW5hbmNlOiB7XHJcbiAgICAgIHRvdGFsRHVlLFxyXG4gICAgICB0b3RhbFBhaWQsXHJcbiAgICAgIHRvdGFsUmVtYWluaW5nLFxyXG4gICAgICBjdXJyZW5jeTpcclxuICAgICAgICBzZWxlY3RlZEV4Y2hhbmdlUmF0ZT8uZnJvbUN1cnJlbmN5ID8/IGdldEJhc2VDdXJyZW5jeShleGNoYW5nZVJhdGVzKSxcclxuICAgIH0sXHJcbiAgICBzYXRpc2ZhY3Rpb24sXHJcbiAgICBhbm5vdW5jZW1lbnRzLFxyXG4gIH07XHJcbn1cclxuXHJcbi8qKiBCdW5kbGUgZGFzaGJvYXJkIDogYmxvY3MgY2hhcmfDqXMgc2Vsb24gbGEgdmFyaWFudGUgZGUgcsO0bGUgKHVuaXQtMDNiKS4gKi9cclxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldEJyYW5jaERhc2hib2FyZERhdGEocGFyYW1zOiB7XHJcbiAgYnJhbmNoSWQ6IHN0cmluZztcclxuICBvcmdhbml6YXRpb25JZDogc3RyaW5nO1xyXG59KSB7XHJcbiAgLy8gQWxpZ25lciBsYSBzZXNzaW9uIHN1ciBs4oCZVVJMIGF2YW50IGxlY3R1cmUgKMOpdml0ZSDCqyBDb250ZXh0ZSBicmFuY2hlIGludmFsaWRlIMK7XHJcbiAgLy8gcXVhbmQgYWN0aXZlQnJhbmNoSWQgZXN0IGVuY29yZSBzdXIgdW5lIGF1dHJlIMOpY29sZSBhcHLDqHMgbmF2aWdhdGlvbikuXHJcbiAgY29uc3Qgc3dpdGNoZWQgPSBhd2FpdCBzd2l0Y2hBY3RpdmVCcmFuY2goXHJcbiAgICBwYXJhbXMub3JnYW5pemF0aW9uSWQsXHJcbiAgICBwYXJhbXMuYnJhbmNoSWQsXHJcbiAgKTtcclxuICBpZiAoIXN3aXRjaGVkLm9rKSB7XHJcbiAgICB0aHJvdyBuZXcgRXJyb3Ioc3dpdGNoZWQubWVzc2FnZSB8fCBcIkNvbnRleHRlIGJyYW5jaGUgaW52YWxpZGVcIik7XHJcbiAgfVxyXG5cclxuICBjb25zdCBzZXNzaW9uID0gYXdhaXQgZ2V0Q2FjaGVkU2Vzc2lvbigpO1xyXG4gIGNvbnN0IHVzZXJJZCA9IHNlc3Npb24/LnVzZXI/LmlkO1xyXG4gIGlmICghdXNlcklkKSB7XHJcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJBdWN1bmUgYnJhbmNoZSBhY3RpdmVcIik7XHJcbiAgfVxyXG5cclxuICBjb25zdCBicmFuY2ggPSBhd2FpdCBwcmlzbWEuYnJhbmNoLmZpbmRGaXJzdCh7XHJcbiAgICB3aGVyZToge1xyXG4gICAgICBpZDogcGFyYW1zLmJyYW5jaElkLFxyXG4gICAgICBvcmdhbml6YXRpb25JZDogcGFyYW1zLm9yZ2FuaXphdGlvbklkLFxyXG4gICAgfSxcclxuICAgIHNlbGVjdDoge1xyXG4gICAgICBpZDogdHJ1ZSxcclxuICAgICAgdHlwZWJyYW5jaDogdHJ1ZSxcclxuICAgICAgZWR1Y2F0aW9uU3lzdGVtOiB0cnVlLFxyXG4gICAgICBjeWNsZXM6IEJSQU5DSF9DWUNMRV9TRUxFQ1QsXHJcbiAgICB9LFxyXG4gIH0pO1xyXG4gIGlmICghYnJhbmNoKSB7XHJcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJCcmFuY2hlIGludHJvdXZhYmxlIGRhbnMgY2V0dGUgb3JnYW5pc2F0aW9uXCIpO1xyXG4gIH1cclxuXHJcbiAgLy8gU291cmNlIGRlIHbDqXJpdMOpID0gVVJMIChkw6lqw6AgZ2FyZMOpZSArIGFjdGl2w6llKSwgcGFzIGxlIGZhbGxiYWNrIHNlc3Npb24uXHJcbiAgY29uc3QgYnJhbmNoSWQgPSBwYXJhbXMuYnJhbmNoSWQ7XHJcbiAgY29uc3Qgb3JnYW5pemF0aW9uSWQgPSBwYXJhbXMub3JnYW5pemF0aW9uSWQ7XHJcbiAgY29uc3QgdHlwZWJyYW5jaCA9IGJyYW5jaC50eXBlYnJhbmNoO1xyXG4gIGNvbnN0IGVkdWNhdGlvblN5c3RlbSA9IGJyYW5jaC5lZHVjYXRpb25TeXN0ZW07XHJcbiAgY29uc3QgYnJhbmNoQ3ljbGVzID0gZ2V0QnJhbmNoQ3ljbGVzKGJyYW5jaCk7XHJcblxyXG4gIGNvbnN0IFtvcmdNZW1iZXIsIHZpZXdlckJtXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcclxuICAgIHByaXNtYS5tZW1iZXIuZmluZEZpcnN0KHtcclxuICAgICAgd2hlcmU6IHsgdXNlcklkLCBvcmdhbml6YXRpb25JZCB9LFxyXG4gICAgICBzZWxlY3Q6IHsgcm9sZTogdHJ1ZSB9LFxyXG4gICAgfSksXHJcbiAgICBwcmlzbWEuYnJhbmNoTWVtYmVyLmZpbmRGaXJzdCh7XHJcbiAgICAgIHdoZXJlOiB7IGJyYW5jaElkLCBtZW1iZXI6IHsgdXNlcklkLCBvcmdhbml6YXRpb25JZCB9IH0sXHJcbiAgICAgIHNlbGVjdDogeyBpZDogdHJ1ZSB9LFxyXG4gICAgfSksXHJcbiAgXSk7XHJcblxyXG4gIGxldCBjeWNsZXMgPSBicmFuY2hDeWNsZXM7XHJcbiAgaWYgKFxyXG4gICAgY2FuVmlld0FsbERpcmVjdG9yeVVzZXJzKG9yZ01lbWJlcj8ucm9sZSkgfHxcclxuICAgIGlzQ3ljbGVHbG9iYWxSb2xlKG9yZ01lbWJlcj8ucm9sZSlcclxuICApIHtcclxuICAgIGN5Y2xlcyA9IGJyYW5jaEN5Y2xlcztcclxuICB9IGVsc2UgaWYgKHZpZXdlckJtPy5pZCkge1xyXG4gICAgY29uc3QgYXNzaWduZWQgPSBhd2FpdCBnZXRCcmFuY2hNZW1iZXJDeWNsZXModmlld2VyQm0uaWQpO1xyXG4gICAgY3ljbGVzID1cclxuICAgICAgYXNzaWduZWQubGVuZ3RoID4gMFxyXG4gICAgICAgID8gYXNzaWduZWQuZmlsdGVyKChjeWNsZSkgPT4gYnJhbmNoQ3ljbGVzLmluY2x1ZGVzKGN5Y2xlKSlcclxuICAgICAgICA6IC8vIExlZ2FjeSA6IHBhcyBlbmNvcmUgZGUgQnJhbmNoTWVtYmVyQ3ljbGUg4oaSIGN5Y2xlID0gdHlwZSBkZSBsYSBicmFuY2hlXHJcbiAgICAgICAgICBbbm9ybWFsaXplQ3ljbGUodHlwZWJyYW5jaCldO1xyXG4gIH0gZWxzZSB7XHJcbiAgICBjeWNsZXMgPSBbbm9ybWFsaXplQ3ljbGUodHlwZWJyYW5jaCldO1xyXG4gIH1cclxuICBpZiAoY3ljbGVzLmxlbmd0aCA9PT0gMCkge1xyXG4gICAgY3ljbGVzID0gW25vcm1hbGl6ZUN5Y2xlKHR5cGVicmFuY2gpXTtcclxuICB9XHJcblxyXG4gIGNvbnN0IGNhbkFjY2Vzc0ZpbmFuY2UgPSBhd2FpdCBjYW5BY2Nlc3NCcmFuY2hBcmVhQXN5bmMoXHJcbiAgICBcImZpbmFuY2VcIixcclxuICAgIHNlc3Npb24sXHJcbiAgICBvcmdhbml6YXRpb25JZCxcclxuICAgIGJyYW5jaElkLFxyXG4gICk7XHJcbiAgY29uc3QgdmFyaWFudDogRGFzaGJvYXJkVmFyaWFudCA9IHJlc29sdmVEYXNoYm9hcmRWYXJpYW50KHNlc3Npb24pO1xyXG4gIGNvbnN0IGJsb2NrcyA9IGdldERhc2hib2FyZERhdGFCbG9ja3ModmFyaWFudCk7XHJcblxyXG4gIGNvbnN0IFtcclxuICAgIHN0YXRzLFxyXG4gICAgbWV0cmljc1Jlc3VsdCxcclxuICAgIGV2ZW50cyxcclxuICAgIGZlZWRiYWNrVHVwbGUsXHJcbiAgICBjYXNoaWVyLFxyXG4gICAgdGVhY2hlcixcclxuICAgIHN0dWRlbnQsXHJcbiAgICBwYXJlbnQsXHJcbiAgXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcclxuICAgIGJsb2Nrcy5zY2hvb2xTdGF0c1xyXG4gICAgICA/IGdldEFkbWluU3RhdHMocGFyYW1zKVxyXG4gICAgICA6IFByb21pc2UucmVzb2x2ZSh7XHJcbiAgICAgICAgICB0eXBlYnJhbmNoLFxyXG4gICAgICAgICAgY3ljbGVzLFxyXG4gICAgICAgICAgZXJyb3I6IG51bGwsXHJcbiAgICAgICAgfSksXHJcbiAgICBibG9ja3MucGVkYWdvZ3lNZXRyaWNzXHJcbiAgICAgID8gZ2V0RGFzaGJvYXJkTWV0cmljcygpXHJcbiAgICAgIDogUHJvbWlzZS5yZXNvbHZlKFtFTVBUWV9NRVRSSUNTLCBudWxsXSBhcyBjb25zdCksXHJcbiAgICBibG9ja3MuZXZlbnRzID8gZ2V0QnJhbmNoRXZlbnRzKGJyYW5jaElkKSA6IFByb21pc2UucmVzb2x2ZShbXSksXHJcbiAgICBibG9ja3MucGFyZW50RmVlZGJhY2tcclxuICAgICAgPyBnZXRQYXJlbnRGZWVkYmFja1N0YXR1cyhwYXJhbXMpXHJcbiAgICAgIDogUHJvbWlzZS5yZXNvbHZlKFtcclxuICAgICAgICAgIHsgc2hvd0ZlZWRiYWNrUG9wdXA6IGZhbHNlLCBhbHJlYWR5U3VibWl0dGVkOiBmYWxzZSB9LFxyXG4gICAgICAgICAgbnVsbCxcclxuICAgICAgICBdIGFzIGNvbnN0KSxcclxuICAgIGJsb2Nrcy5jYXNoaWVyXHJcbiAgICAgID8gZ2V0Q2FzaGllckRhc2hib2FyZERhdGEoYnJhbmNoSWQsIG9yZ2FuaXphdGlvbklkLCB1c2VySWQsIHNlc3Npb24pXHJcbiAgICAgIDogUHJvbWlzZS5yZXNvbHZlKG51bGwpLFxyXG4gICAgYmxvY2tzLnRlYWNoZXJcclxuICAgICAgPyBnZXRUZWFjaGVyRGFzaGJvYXJkRGF0YShicmFuY2hJZCwgdXNlcklkKVxyXG4gICAgICA6IFByb21pc2UucmVzb2x2ZShudWxsKSxcclxuICAgIGJsb2Nrcy5zdHVkZW50XHJcbiAgICAgID8gZ2V0U3R1ZGVudERhc2hib2FyZERhdGEoYnJhbmNoSWQsIHVzZXJJZClcclxuICAgICAgOiBQcm9taXNlLnJlc29sdmUobnVsbCksXHJcbiAgICBibG9ja3MucGFyZW50XHJcbiAgICAgID8gZ2V0UGFyZW50RGFzaGJvYXJkRGF0YShicmFuY2hJZCwgdXNlcklkLCBvcmdhbml6YXRpb25JZClcclxuICAgICAgOiBQcm9taXNlLnJlc29sdmUobnVsbCksXHJcbiAgXSk7XHJcblxyXG4gIGNvbnN0IG1ldHJpY3MgPSBBcnJheS5pc0FycmF5KG1ldHJpY3NSZXN1bHQpXHJcbiAgICA/IChtZXRyaWNzUmVzdWx0WzBdID8/IG51bGwpXHJcbiAgICA6IG1ldHJpY3NSZXN1bHQ7XHJcbiAgY29uc3QgZmVlZGJhY2tTdGF0dXMgPSBBcnJheS5pc0FycmF5KGZlZWRiYWNrVHVwbGUpXHJcbiAgICA/IChmZWVkYmFja1R1cGxlWzBdID8/IG51bGwpXHJcbiAgICA6IGZlZWRiYWNrVHVwbGU7XHJcblxyXG4gIGNvbnN0IHN0YXRzUmVjb3JkID1cclxuICAgIHN0YXRzICYmIHR5cGVvZiBzdGF0cyA9PT0gXCJvYmplY3RcIiA/IChzdGF0cyBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikgOiB7fTtcclxuXHJcbiAgcmV0dXJuIHtcclxuICAgIHZhcmlhbnQsXHJcbiAgICBjYW5BY2Nlc3NGaW5hbmNlLFxyXG4gICAgc2hvd015UHJlc2VuY2U6ICFpc09yZ2FuaXphdGlvbk93bmVyU2Vzc2lvbihzZXNzaW9uKSxcclxuICAgIHR5cGVicmFuY2g6XHJcbiAgICAgIChzdGF0c1JlY29yZC50eXBlYnJhbmNoIGFzIHN0cmluZyB8IG51bGwgfCB1bmRlZmluZWQpID8/IHR5cGVicmFuY2gsXHJcbiAgICBlZHVjYXRpb25TeXN0ZW0sXHJcbiAgICBjeWNsZXMsXHJcbiAgICBzdGF0czogYmxvY2tzLnNjaG9vbFN0YXRzXHJcbiAgICAgID8gc3RhdHMgJiYgdHlwZW9mIHN0YXRzID09PSBcIm9iamVjdFwiXHJcbiAgICAgICAgPyB7XHJcbiAgICAgICAgICAgIC4uLihzdGF0cyBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiksXHJcbiAgICAgICAgICAgIGN5Y2xlcyxcclxuICAgICAgICAgICAgYnlDeWNsZTogQXJyYXkuaXNBcnJheSgoc3RhdHMgYXMgeyBieUN5Y2xlPzogdW5rbm93biB9KS5ieUN5Y2xlKVxyXG4gICAgICAgICAgICAgID8gKFxyXG4gICAgICAgICAgICAgICAgICAoc3RhdHMgYXMgeyBieUN5Y2xlOiBBcnJheTx7IGN5Y2xlOiBzdHJpbmcgfT4gfSkuYnlDeWNsZSA/PyBbXVxyXG4gICAgICAgICAgICAgICAgKS5maWx0ZXIoKHJvdykgPT5cclxuICAgICAgICAgICAgICAgICAgY3ljbGVzLmluY2x1ZGVzKHJvdy5jeWNsZSBhcyAodHlwZW9mIGN5Y2xlcylbbnVtYmVyXSksXHJcbiAgICAgICAgICAgICAgICApXHJcbiAgICAgICAgICAgICAgOiAoc3RhdHMgYXMgeyBieUN5Y2xlPzogdW5rbm93biB9KS5ieUN5Y2xlLFxyXG4gICAgICAgICAgfVxyXG4gICAgICAgIDogc3RhdHNcclxuICAgICAgOiBudWxsLFxyXG4gICAgbWV0cmljczpcclxuICAgICAgYmxvY2tzLnBlZGFnb2d5TWV0cmljcyAmJlxyXG4gICAgICBtZXRyaWNzICYmXHJcbiAgICAgIHR5cGVvZiBtZXRyaWNzID09PSBcIm9iamVjdFwiICYmXHJcbiAgICAgICEoXCJlcnJvclwiIGluIChtZXRyaWNzIGFzIG9iamVjdCkpXHJcbiAgICAgICAgPyBtZXRyaWNzXHJcbiAgICAgICAgOiBibG9ja3MucGVkYWdvZ3lNZXRyaWNzXHJcbiAgICAgICAgICA/IEVNUFRZX01FVFJJQ1NcclxuICAgICAgICAgIDogbnVsbCxcclxuICAgIGV2ZW50cyxcclxuICAgIGZlZWRiYWNrU3RhdHVzLFxyXG4gICAgY2FzaGllcixcclxuICAgIHRlYWNoZXIsXHJcbiAgICBzdHVkZW50LFxyXG4gICAgcGFyZW50LFxyXG4gIH07XHJcbn1cclxuXHJcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBnZXRQYXJlbnRGZWVkYmFja1N0YXR1cyh7XHJcbiAgYnJhbmNoSWQsXHJcbiAgb3JnYW5pemF0aW9uSWQsXHJcbn06IHouaW5mZXI8dHlwZW9mIGFkbWluU3RhdHNTY2hlbWE+KSB7XHJcbiAgdHJ5IHtcclxuICAgIGNvbnN0IHVzZXIgPSBhd2FpdCBnZXRTZXNzaW9uVXNlcigpO1xyXG5cclxuICAgIGlmICghdXNlcj8uaWQpIHtcclxuICAgICAgcmV0dXJuIFtudWxsLCBcIlVOQVVUSE9SSVpFRFwiXSBhcyBjb25zdDtcclxuICAgIH1cclxuXHJcbiAgICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09XHJcbiAgICAvLyBWRVJJRlkgQlJBTkNIIOKGlCBPUkdBTklaQVRJT05cclxuICAgIC8vID09PT09PT09PT09PT09PT09PT09PT09PT1cclxuICAgIGNvbnN0IGJyYW5jaCA9IGF3YWl0IHByaXNtYS5icmFuY2guZmluZEZpcnN0KHtcclxuICAgICAgd2hlcmU6IHtcclxuICAgICAgICBpZDogYnJhbmNoSWQsXHJcbiAgICAgICAgb3JnYW5pemF0aW9uSWQsXHJcbiAgICAgIH0sXHJcbiAgICAgIHNlbGVjdDogeyBpZDogdHJ1ZSB9LFxyXG4gICAgfSk7XHJcblxyXG4gICAgaWYgKCFicmFuY2gpIHtcclxuICAgICAgcmV0dXJuIFtudWxsLCBcIkJSQU5DSF9OT1RfRk9VTkRcIl0gYXMgY29uc3Q7XHJcbiAgICB9XHJcblxyXG4gICAgY29uc3QgbW9udGggPSBuZXcgRGF0ZSgpLmdldE1vbnRoKCkgKyAxO1xyXG5cclxuICAgIC8vID09PT09PT09PT09PT09PT09PT09PT09PT1cclxuICAgIC8vIEdFVCBDVVJSRU5UIFNDSE9PTCBZRUFSIChTQUZFKVxyXG4gICAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PVxyXG4gICAgY29uc3QgY3VycmVudFllYXIgPSBhd2FpdCBwcmlzbWEuc2Nob29sWWVhci5maW5kRmlyc3Qoe1xyXG4gICAgICB3aGVyZToge1xyXG4gICAgICAgIGlzQ3VycmVudFllYXI6IHRydWUsXHJcbiAgICAgICAgYnJhbmNoSWQ6IGJyYW5jaC5pZCxcclxuICAgICAgfSxcclxuICAgICAgc2VsZWN0OiB7IGlkOiB0cnVlIH0sXHJcbiAgICB9KTtcclxuXHJcbiAgICBpZiAoIWN1cnJlbnRZZWFyKSB7XHJcbiAgICAgIHJldHVybiBbbnVsbCwgXCJTQ0hPT0xfWUVBUl9OT1RfRk9VTkRcIl0gYXMgY29uc3Q7XHJcbiAgICB9XHJcblxyXG4gICAgLy8gUGFyZW50IGRlIGNldHRlIGJyYW5jaGUgKGF2aXMgw6AgbGEgMcqz4bWJIGNvbm5leGlvbiBkdSBtb2lzKS5cclxuICAgIGNvbnN0IHBhcmVudCA9IGF3YWl0IHByaXNtYS5wYXJlbnQuZmluZEZpcnN0KHtcclxuICAgICAgd2hlcmU6IHtcclxuICAgICAgICBicmFuY2hNZW1iZXI6IHtcclxuICAgICAgICAgIGJyYW5jaElkOiBicmFuY2guaWQsXHJcbiAgICAgICAgICBtZW1iZXI6IHtcclxuICAgICAgICAgICAgdXNlcklkOiB1c2VyLmlkLFxyXG4gICAgICAgICAgfSxcclxuICAgICAgICB9LFxyXG4gICAgICB9LFxyXG4gICAgICBzZWxlY3Q6IHtcclxuICAgICAgICBpZDogdHJ1ZSxcclxuICAgICAgfSxcclxuICAgIH0pO1xyXG5cclxuICAgIGlmICghcGFyZW50KSB7XHJcbiAgICAgIC8vIFBhcyB1biBwYXJlbnQgZGUgY2V0dGUgYnJhbmNoZSDihpIgcGFzIGRlIHBvcHVwLlxyXG4gICAgICByZXR1cm4gW1xyXG4gICAgICAgIHtcclxuICAgICAgICAgIHNob3dGZWVkYmFja1BvcHVwOiBmYWxzZSxcclxuICAgICAgICAgIGFscmVhZHlTdWJtaXR0ZWQ6IGZhbHNlLFxyXG4gICAgICAgIH0sXHJcbiAgICAgICAgbnVsbCxcclxuICAgICAgXSBhcyBjb25zdDtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBleGlzdGluZyA9IGF3YWl0IHByaXNtYS5wYXJlbnRGZWVkYmFjay5maW5kRmlyc3Qoe1xyXG4gICAgICB3aGVyZToge1xyXG4gICAgICAgIHBhcmVudElkOiBwYXJlbnQuaWQsXHJcbiAgICAgICAgbW9udGgsXHJcbiAgICAgICAgc2Nob29sWWVhcklkOiBjdXJyZW50WWVhci5pZCxcclxuICAgICAgICBicmFuY2hJZDogYnJhbmNoLmlkLFxyXG4gICAgICB9LFxyXG4gICAgICBzZWxlY3Q6IHtcclxuICAgICAgICBpZDogdHJ1ZSxcclxuICAgICAgfSxcclxuICAgIH0pO1xyXG5cclxuICAgIHJldHVybiBbXHJcbiAgICAgIHtcclxuICAgICAgICBzaG93RmVlZGJhY2tQb3B1cDogIWV4aXN0aW5nLFxyXG4gICAgICAgIGFscmVhZHlTdWJtaXR0ZWQ6ICEhZXhpc3RpbmcsXHJcbiAgICAgIH0sXHJcbiAgICAgIG51bGwsXHJcbiAgICBdIGFzIGNvbnN0O1xyXG4gIH0gY2F0Y2ggKGVycm9yKSB7XHJcbiAgICBjb25zb2xlLmVycm9yKFwiZ2V0UGFyZW50RmVlZGJhY2tTdGF0dXMgZXJyb3I6XCIsIGVycm9yKTtcclxuICAgIHJldHVybiBbbnVsbCwgXCJTRVJWRVJfRVJST1JcIl0gYXMgY29uc3Q7XHJcbiAgfVxyXG59XHJcblxyXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gY3JlYXRlUGFyZW50RmVlZGJhY2soXHJcbiAgcmF0aW5nOiBudW1iZXIsXHJcbiAgY29tbWVudD86IHN0cmluZyB8IG51bGwsXHJcbikge1xyXG4gIHRyeSB7XHJcbiAgICBjb25zdCB1c2VyID0gYXdhaXQgZ2V0U2Vzc2lvblVzZXIoKTtcclxuICAgIGNvbnN0IGN1cnJlbnRVc2VySWQgPSB1c2VyPy5pZCA/PyBudWxsO1xyXG5cclxuICAgIGlmICghY3VycmVudFVzZXJJZCkge1xyXG4gICAgICByZXR1cm4geyBlcnJvcjogXCJVTkFVVEhPUklaRURcIiB9O1xyXG4gICAgfVxyXG5cclxuICAgIGlmIChcclxuICAgICAgdHlwZW9mIHJhdGluZyAhPT0gXCJudW1iZXJcIiB8fFxyXG4gICAgICAhTnVtYmVyLmlzRmluaXRlKHJhdGluZykgfHxcclxuICAgICAgcmF0aW5nIDwgMSB8fFxyXG4gICAgICByYXRpbmcgPiA1XHJcbiAgICApIHtcclxuICAgICAgcmV0dXJuIHsgZXJyb3I6IFwiSU5WQUxJRF9SQVRJTkdcIiB9O1xyXG4gICAgfVxyXG5cclxuICAgIGxldCBhY3RpdmVCcmFuY2hJZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XHJcbiAgICB0cnkge1xyXG4gICAgICBjb25zdCBjdHggPSBhd2FpdCByZXF1aXJlQnJhbmNoQ29udGV4dCgpO1xyXG4gICAgICBhY3RpdmVCcmFuY2hJZCA9IGN0eC5icmFuY2hJZDtcclxuICAgIH0gY2F0Y2gge1xyXG4gICAgICBhY3RpdmVCcmFuY2hJZCA9IG51bGw7XHJcbiAgICB9XHJcbiAgICBpZiAoIWFjdGl2ZUJyYW5jaElkKSByZXR1cm4geyBlcnJvcjogXCJQQVJFTlRfTk9UX0ZPVU5EXCIgfTtcclxuXHJcbiAgICBjb25zdCBtZW1iZXIgPSBhd2FpdCBwcmlzbWEubWVtYmVyLmZpbmRGaXJzdCh7XHJcbiAgICAgIHdoZXJlOiB7XHJcbiAgICAgICAgdXNlcklkOiBjdXJyZW50VXNlcklkLFxyXG4gICAgICAgIGlzQXJjaGl2ZWQ6IGZhbHNlLFxyXG4gICAgICAgIGJyYW5jaE1lbWJlcjoge1xyXG4gICAgICAgICAgc29tZToge1xyXG4gICAgICAgICAgICBicmFuY2hJZDogYWN0aXZlQnJhbmNoSWQsXHJcbiAgICAgICAgICAgIHJvbGU6IFwiUEFSRU5UXCIsXHJcbiAgICAgICAgICAgIGlzQWN0aXZlOiB0cnVlLFxyXG4gICAgICAgICAgfSxcclxuICAgICAgICB9LFxyXG4gICAgICB9LFxyXG4gICAgICBzZWxlY3Q6IHtcclxuICAgICAgICBvcmdhbml6YXRpb25JZDogdHJ1ZSxcclxuICAgICAgfSxcclxuICAgIH0pO1xyXG4gICAgaWYgKCFtZW1iZXIpIHJldHVybiB7IGVycm9yOiBcIlBBUkVOVF9OT1RfRk9VTkRcIiB9O1xyXG5cclxuICAgIGNvbnN0IHJlc3VsdCA9IGF3YWl0IHN1Ym1pdFBhcmVudFNhdGlzZmFjdGlvbih7XHJcbiAgICAgIHVzZXJJZDogY3VycmVudFVzZXJJZCxcclxuICAgICAgb3JnYW5pemF0aW9uSWQ6IG1lbWJlci5vcmdhbml6YXRpb25JZCxcclxuICAgICAgYnJhbmNoSWQ6IGFjdGl2ZUJyYW5jaElkLFxyXG4gICAgICByYXRpbmcsXHJcbiAgICAgIGNvbW1lbnQ6IGNvbW1lbnQgPz8gbnVsbCxcclxuICAgICAgc291cmNlOiBcIldFQlwiLFxyXG4gICAgfSk7XHJcbiAgICBpZiAoXCJlcnJvclwiIGluIHJlc3VsdCkgcmV0dXJuIHsgZXJyb3I6IHJlc3VsdC5lcnJvciB9O1xyXG5cclxuICAgIGNvbnN0IHNhdGlzZmFjdGlvbiA9IGF3YWl0IGdldFBhcmVudEFubnVhbFNhdGlzZmFjdGlvbihcclxuICAgICAgYWN0aXZlQnJhbmNoSWQsXHJcbiAgICAgIGN1cnJlbnRVc2VySWQsXHJcbiAgICApO1xyXG5cclxuICAgIHJldHVybiB7IGRhdGE6IHJlc3VsdC5kYXRhLCBzYXRpc2ZhY3Rpb24gfTtcclxuICB9IGNhdGNoIChlcnJvcikge1xyXG4gICAgY29uc29sZS5lcnJvcihcImNyZWF0ZVBhcmVudEZlZWRiYWNrIGVycm9yOlwiLCBlcnJvcik7XHJcbiAgICByZXR1cm4geyBlcnJvcjogXCJTRVJWRVJfRVJST1JcIiB9O1xyXG4gIH1cclxufVxyXG5cclxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGNyZWF0ZVN0dWRlbnRHcmFkZXMocGVyaW9kSWQ6IG51bWJlcikge1xyXG4gIHRyeSB7XHJcbiAgICBjb25zdCB7IGJyYW5jaElkIH0gPSBhd2FpdCByZXF1aXJlQnJhbmNoQ29udGV4dCgpO1xyXG4gICAgY29uc3QgeyBnZW5lcmF0ZVN0dWRlbnRHcmFkZXNGb3JQZXJpb2QgfSA9IGF3YWl0IGltcG9ydChcclxuICAgICAgXCJAL3NyYy9zZXJ2ZXIvY3Jvbi9ncmFkZUNyb25cIlxyXG4gICAgKTtcclxuXHJcbiAgICBjb25zdCBzdWNjZXNzID0gYXdhaXQgZ2VuZXJhdGVTdHVkZW50R3JhZGVzRm9yUGVyaW9kKHBlcmlvZElkLCBicmFuY2hJZCk7XHJcbiAgICBpZiAoIXN1Y2Nlc3MpIHtcclxuICAgICAgcmV0dXJuIHsgZXJyb3I6IFwiTk9fR1JBREVTX0dFTkVSQVRFRFwiIH07XHJcbiAgICB9XHJcblxyXG4gICAgcmV0dXJuIHsgc3VjY2VzczogdHJ1ZSB9O1xyXG4gIH0gY2F0Y2ggKGVycm9yKSB7XHJcbiAgICBjb25zb2xlLmVycm9yKGVycm9yKTtcclxuICAgIHJldHVybiB7IGVycm9yOiBcIlNFUlZFUl9FUlJPUlwiIH07XHJcbiAgfVxyXG59XHJcbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoidVdBbW9Ec0IifQ==
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-shortcuts.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getDashboardShortcuts",
    ()=>getDashboardShortcuts,
    "overviewDescriptionForVariant",
    ()=>overviewDescriptionForVariant
]);
function branchHref(organizationId, branchId, path) {
    const base = "/admin/organizations/".concat(organizationId, "/branches/").concat(branchId);
    if (!path || path === "/") return base;
    return "".concat(base).concat(path.startsWith("/") ? path : "/".concat(path));
}
function myPresenceShortcuts(href, t) {
    return [
        {
            title: t("shortcuts.myCheckIn"),
            description: t("shortcuts.myCheckInDesc"),
            href: href("/ma-presence"),
            color: "bg-teal-500",
            iconKey: "attendance"
        },
        {
            title: t("shortcuts.myAttendanceReport"),
            description: t("shortcuts.myAttendanceReportDesc"),
            href: href("/ma-presence"),
            color: "bg-emerald-500",
            iconKey: "chart"
        }
    ];
}
function withMyPresence(ctx, href, t, rest) {
    if (ctx.showMyPresence === false) return rest;
    return [
        ...myPresenceShortcuts(href, t),
        ...rest
    ];
}
function getDashboardShortcuts(variant, ctx, t) {
    const href = (path)=>branchHref(ctx.organizationId, ctx.branchId, path);
    const students = ctx.studentPluralLower;
    const classes = ctx.classLabelPlural.toLowerCase();
    switch(variant){
        case "directeur":
            return withMyPresence(ctx, href, t, [
                {
                    title: t("shortcuts.registration"),
                    description: t("shortcuts.enrollStudents", {
                        students
                    }),
                    href: href("/registration"),
                    color: "bg-blue-500",
                    iconKey: "users"
                },
                {
                    title: t("shortcuts.attendance"),
                    description: t("shortcuts.attendanceToday"),
                    href: href("/attendance"),
                    color: "bg-emerald-500",
                    iconKey: "attendance"
                },
                ...ctx.showFinance ? [
                    {
                        title: t("shortcuts.finance"),
                        description: t("shortcuts.feesAndPayments"),
                        href: href("/paiement"),
                        color: "bg-orange-500",
                        iconKey: "currency"
                    }
                ] : [],
                {
                    title: t("shortcuts.users"),
                    description: t("shortcuts.managePeople", {
                        students
                    }),
                    href: href("/student"),
                    color: "bg-violet-500",
                    iconKey: "users"
                }
            ]);
        case "directeur_etudes":
        case "prefet":
            return withMyPresence(ctx, href, t, [
                {
                    title: t("shortcuts.registration"),
                    description: t("shortcuts.enrollStudents", {
                        students
                    }),
                    href: href("/registration"),
                    color: "bg-blue-500",
                    iconKey: "users"
                },
                {
                    title: t("shortcuts.attendance"),
                    description: t("shortcuts.attendanceFollow"),
                    href: href("/attendance"),
                    color: "bg-emerald-500",
                    iconKey: "attendance"
                },
                {
                    title: ctx.classLabelPlural,
                    description: t("shortcuts.organizeClasses", {
                        classes
                    }),
                    href: href("/classe"),
                    color: "bg-green-500",
                    iconKey: "school"
                },
                {
                    title: t("shortcuts.cursus"),
                    description: t("shortcuts.resultsAndGrades"),
                    href: href("/results"),
                    color: "bg-purple-500",
                    iconKey: "results"
                }
            ]);
        case "teacher":
            {
                const dossierHref = ctx.teacherProfileId ? href("/teacher/".concat(ctx.teacherProfileId)) : href("/");
                return withMyPresence(ctx, href, t, [
                    {
                        title: t("shortcuts.myDossier"),
                        description: t("shortcuts.myDossierDesc"),
                        href: dossierHref,
                        color: "bg-violet-500",
                        iconKey: "users"
                    },
                    {
                        title: t("shortcuts.grades"),
                        description: t("shortcuts.enterGrades"),
                        href: href("/notes"),
                        color: "bg-purple-500",
                        iconKey: "notes"
                    },
                    {
                        title: t("shortcuts.results"),
                        description: t("shortcuts.classResults"),
                        href: href("/results"),
                        color: "bg-indigo-500",
                        iconKey: "results"
                    }
                ]);
            }
        case "caissier":
            return withMyPresence(ctx, href, t, [
                {
                    title: t("shortcuts.registration"),
                    description: t("shortcuts.registerStudents", {
                        students
                    }),
                    href: href("/registration"),
                    color: "bg-blue-500",
                    iconKey: "users"
                },
                {
                    title: t("shortcuts.payment"),
                    description: t("shortcuts.collectPayments"),
                    href: href("/paiement"),
                    color: "bg-emerald-500",
                    iconKey: "currency"
                }
            ]);
        case "student":
            {
                const ficheHref = ctx.studentProfileId ? href("/student/".concat(ctx.studentProfileId)) : href("/");
                return [
                    {
                        title: t("shortcuts.myFile"),
                        description: t("shortcuts.myFileDesc"),
                        href: ficheHref,
                        color: "bg-violet-500",
                        iconKey: "notes"
                    },
                    {
                        title: t("shortcuts.results"),
                        description: t("shortcuts.myResults"),
                        href: href("/results"),
                        color: "bg-indigo-500",
                        iconKey: "results"
                    },
                    {
                        title: t("shortcuts.homework"),
                        description: t("shortcuts.weekendHomework"),
                        href: href("/devoirs"),
                        color: "bg-emerald-500",
                        iconKey: "notes"
                    },
                    {
                        title: t("shortcuts.library"),
                        description: t("shortcuts.readingResources"),
                        href: href("/bibliotheque"),
                        color: "bg-amber-500",
                        iconKey: "library"
                    }
                ];
            }
        case "support":
            return [
                {
                    title: t("shortcuts.orgSupport"),
                    description: t("shortcuts.orgSupportDesc"),
                    href: "/admin/organizations/".concat(ctx.organizationId, "/support"),
                    color: "bg-blue-600",
                    iconKey: "users"
                },
                {
                    title: t("shortcuts.localContact"),
                    description: t("shortcuts.localContactDesc"),
                    href: href("/settings/support"),
                    color: "bg-sky-500",
                    iconKey: "book"
                }
            ];
        case "parent":
            {
                var _ctx_parentFinance, _ctx_parentFinance1, _ctx_parentFinance2, _ctx_parentFinance3;
                const financeHref = ((_ctx_parentFinance = ctx.parentFinance) === null || _ctx_parentFinance === void 0 ? void 0 : _ctx_parentFinance.firstChildId) ? href("/student/".concat(ctx.parentFinance.firstChildId)) : href("/");
                var _ctx_parentFinance_totalDue, _ctx_parentFinance_totalRemaining, _ctx_parentFinance_currency;
                const financeCard = ctx.showFinance ? {
                    title: t("shortcuts.finance"),
                    description: t("shortcuts.parentFinance"),
                    href: financeHref,
                    color: "bg-emerald-500",
                    iconKey: "currency",
                    amounts: {
                        totalDue: (_ctx_parentFinance_totalDue = (_ctx_parentFinance1 = ctx.parentFinance) === null || _ctx_parentFinance1 === void 0 ? void 0 : _ctx_parentFinance1.totalDue) !== null && _ctx_parentFinance_totalDue !== void 0 ? _ctx_parentFinance_totalDue : 0,
                        totalRemaining: (_ctx_parentFinance_totalRemaining = (_ctx_parentFinance2 = ctx.parentFinance) === null || _ctx_parentFinance2 === void 0 ? void 0 : _ctx_parentFinance2.totalRemaining) !== null && _ctx_parentFinance_totalRemaining !== void 0 ? _ctx_parentFinance_totalRemaining : 0,
                        currency: (_ctx_parentFinance_currency = (_ctx_parentFinance3 = ctx.parentFinance) === null || _ctx_parentFinance3 === void 0 ? void 0 : _ctx_parentFinance3.currency) !== null && _ctx_parentFinance_currency !== void 0 ? _ctx_parentFinance_currency : "USD"
                    }
                } : null;
                return [
                    {
                        title: t("shortcuts.results"),
                        description: t("shortcuts.childrenResults"),
                        href: href("/results"),
                        color: "bg-indigo-500",
                        iconKey: "results"
                    },
                    ...financeCard ? [
                        financeCard
                    ] : []
                ];
            }
        case "minimal":
        default:
            return withMyPresence(ctx, href, t, [
                {
                    title: t("shortcuts.help"),
                    description: t("shortcuts.helpCenter"),
                    href: href("/help"),
                    color: "bg-slate-500",
                    iconKey: "book"
                }
            ]);
    }
}
function overviewDescriptionForVariant(variant, branchTypeLabel, isSchoolBranch, t) {
    switch(variant){
        case "directeur":
            return isSchoolBranch ? t("overview.school", {
                branchType: branchTypeLabel
            }) : t("overview.center", {
                branchType: branchTypeLabel.toLowerCase()
            });
        case "directeur_etudes":
        case "prefet":
            return t("overview.pedagogy", {
                branchType: branchTypeLabel
            });
        case "teacher":
            return t("overview.teacher");
        case "caissier":
            return t("overview.cashier");
        case "student":
            return t("overview.student");
        case "parent":
            return t("overview.parent");
        case "support":
            return t("overview.support");
        default:
            return t("overview.default", {
                branchType: branchTypeLabel
            });
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/card.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Card",
    ()=>Card,
    "CardAction",
    ()=>CardAction,
    "CardContent",
    ()=>CardContent,
    "CardDescription",
    ()=>CardDescription,
    "CardFooter",
    ()=>CardFooter,
    "CardHeader",
    ()=>CardHeader,
    "CardTitle",
    ()=>CardTitle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript) <locals>");
;
;
const cardVariantClass = {
    default: "",
    elevated: "shadow-card-hover",
    /** Cartes KPI compactes — gérées dans le composant (évite conflit py-6) */ stat: "",
    outline: "bg-transparent shadow-none"
};
const cardPaddingClass = {
    none: "gap-0 py-0",
    sm: "gap-0 p-3",
    md: "gap-0 p-4",
    default: "",
    lg: "",
    xl: ""
};
function Card(param) {
    let { className, variant = "default", padding = "default", ...props } = param;
    const isStat = variant === "stat";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])(// Style coccinelle : carte blanche, bordure fine, ombre très légère.
        "group/card flex flex-col rounded-lg border border-border bg-card text-sm text-card-foreground shadow-card", // Compact par défaut (aligné pages enseignant / élèves / tous types branche)
        isStat ? "h-full gap-0 p-2.5 sm:p-3" : "gap-6 py-6", !isStat && cardVariantClass[variant], cardPaddingClass[padding], className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
_c = Card;
function CardHeader(param) {
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-header",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 61,
        columnNumber: 5
    }, this);
}
_c1 = CardHeader;
function CardTitle(param) {
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-title",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("font-heading text-base leading-snug font-semibold tracking-tight", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 74,
        columnNumber: 5
    }, this);
}
_c2 = CardTitle;
function CardDescription(param) {
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-description",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("text-sm text-muted-foreground", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 84,
        columnNumber: 5
    }, this);
}
_c3 = CardDescription;
function CardAction(param) {
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-action",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 94,
        columnNumber: 5
    }, this);
}
_c4 = CardAction;
function CardContent(param) {
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-content",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("px-6", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 107,
        columnNumber: 5
    }, this);
}
_c5 = CardContent;
function CardFooter(param) {
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-footer",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("flex items-center px-6 [.border-t]:pt-6", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 117,
        columnNumber: 5
    }, this);
}
_c6 = CardFooter;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6;
__turbopack_context__.k.register(_c, "Card");
__turbopack_context__.k.register(_c1, "CardHeader");
__turbopack_context__.k.register(_c2, "CardTitle");
__turbopack_context__.k.register(_c3, "CardDescription");
__turbopack_context__.k.register(_c4, "CardAction");
__turbopack_context__.k.register(_c5, "CardContent");
__turbopack_context__.k.register(_c6, "CardFooter");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/branch-stat-card.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BranchStatCard",
    ()=>BranchStatCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript) <locals>");
"use client";
;
;
;
function BranchStatCard(param) {
    let { label, value, description, icon: Icon, footer, className } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
        variant: "stat",
        padding: "sm",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("h-full transition-[box-shadow,border-color] duration-200 hover:border-primary/30 hover:shadow-card-hover", className),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-start justify-between gap-2.5",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "min-w-0",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "truncate text-[11px] font-medium uppercase tracking-wide text-muted-foreground",
                            children: label
                        }, void 0, false, {
                            fileName: "[project]/components/ui/branch-stat-card.tsx",
                            lineNumber: 40,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-1.5 text-2xl font-bold tabular-nums tracking-tight text-foreground",
                            children: value
                        }, void 0, false, {
                            fileName: "[project]/components/ui/branch-stat-card.tsx",
                            lineNumber: 43,
                            columnNumber: 11
                        }, this),
                        description ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-0.5 text-[11px] leading-snug text-muted-foreground",
                            children: description
                        }, void 0, false, {
                            fileName: "[project]/components/ui/branch-stat-card.tsx",
                            lineNumber: 47,
                            columnNumber: 13
                        }, this) : null,
                        footer
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/ui/branch-stat-card.tsx",
                    lineNumber: 39,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "shrink-0 rounded-lg bg-primary/10 p-2 text-primary",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/components/ui/branch-stat-card.tsx",
                        lineNumber: 54,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/ui/branch-stat-card.tsx",
                    lineNumber: 53,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/ui/branch-stat-card.tsx",
            lineNumber: 38,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ui/branch-stat-card.tsx",
        lineNumber: 30,
        columnNumber: 5
    }, this);
}
_c = BranchStatCard;
var _c;
__turbopack_context__.k.register(_c, "BranchStatCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/reports/format-amount.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Format monétaire pour rapports UI / PDF.
 * - USD : 1,234.56 USD
 * - AOA / CDF / autres : 52.500 AOA (milliers avec point, ASCII sûr pour jsPDF)
 */ __turbopack_context__.s([
    "formatPayrollAmount",
    ()=>formatPayrollAmount,
    "formatReportAmount",
    ()=>formatReportAmount,
    "formatReportAmountCurrencyFirst",
    ()=>formatReportAmountCurrencyFirst,
    "formatReportNumber",
    ()=>formatReportNumber
]);
function formatReportAmount(value) {
    let currency = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "USD";
    const n = Number(value);
    const amount = Number.isFinite(n) ? n : 0;
    const code = (currency || "USD").trim().toUpperCase() || "USD";
    if (code === "USD") {
        const formatted = Math.abs(amount).toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
        return "".concat(amount < 0 ? "-" : "").concat(formatted, " ").concat(code);
    }
    const rounded = Math.round(amount);
    const abs = Math.abs(rounded);
    const withDots = String(abs).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return "".concat(rounded < 0 ? "-" : "").concat(withDots, " ").concat(code);
}
function formatReportAmountCurrencyFirst(value) {
    let currency = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "USD";
    const code = (currency || "USD").trim().toUpperCase() || "USD";
    const numberOnly = formatReportNumber(value, code);
    return "".concat(code, " ").concat(numberOnly);
}
function formatReportNumber(value) {
    let currency = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "USD";
    return formatReportAmount(value, currency).replace(new RegExp("\\s+".concat((currency || "USD").trim().toUpperCase(), "$")), "");
}
function formatPayrollAmount(value) {
    let currency = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "AOA";
    const code = (currency || "AOA").trim().toUpperCase() || "USD";
    if (code === "AOA") {
        return "".concat(formatReportNumber(value, "AOA"), " Kz");
    }
    return formatReportAmount(value, code);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CashierStatsSection",
    ()=>CashierStatsSection,
    "EventsSection",
    ()=>EventsSection,
    "ParentAnnouncementsSection",
    ()=>ParentAnnouncementsSection,
    "ParentChildrenSection",
    ()=>ParentChildrenSection,
    "ParentSatisfactionSection",
    ()=>ParentSatisfactionSection,
    "PedagogyMetricsSection",
    ()=>PedagogyMetricsSection,
    "SchoolStatsSection",
    ()=>SchoolStatsSection,
    "ShortcutsSection",
    ()=>ShortcutsSection,
    "StudentIdentitySection",
    ()=>StudentIdentitySection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$branch$2d$stat$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/branch-stat-card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$branch$2f$branch$2d$type$2d$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/branch/branch-type-badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUsers$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUsers$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconUsers.mjs [app-client] (ecmascript) <export default as IconUsers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconSchool$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconSchool$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconSchool.mjs [app-client] (ecmascript) <export default as IconSchool>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconBook$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconBook$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconBook.mjs [app-client] (ecmascript) <export default as IconBook>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconCurrencyDollar$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconCurrencyDollar$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconCurrencyDollar.mjs [app-client] (ecmascript) <export default as IconCurrencyDollar>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconChartBar$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconChartBar$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconChartBar.mjs [app-client] (ecmascript) <export default as IconChartBar>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconCalendar$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconCalendar$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconCalendar.mjs [app-client] (ecmascript) <export default as IconCalendar>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconChalkboardTeacher$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconChalkboardTeacher$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconChalkboardTeacher.mjs [app-client] (ecmascript) <export default as IconChalkboardTeacher>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconClipboardList$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconClipboardList$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconClipboardList.mjs [app-client] (ecmascript) <export default as IconClipboardList>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconLibrary$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconLibrary$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconLibrary.mjs [app-client] (ecmascript) <export default as IconLibrary>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconChevronRight$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconChevronRight.mjs [app-client] (ecmascript) <export default as IconChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUser$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUser$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconUser.mjs [app-client] (ecmascript) <export default as IconUser>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMoodSmile$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMoodSmile$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconMoodSmile.mjs [app-client] (ecmascript) <export default as IconMoodSmile>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconSpeakerphone$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconSpeakerphone$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconSpeakerphone.mjs [app-client] (ecmascript) <export default as IconSpeakerphone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/use-intl/dist/esm/development/react.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/react-client/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$format$2d$amount$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/reports/format-amount.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature(), _s5 = __turbopack_context__.k.signature(), _s6 = __turbopack_context__.k.signature(), _s7 = __turbopack_context__.k.signature(), _s8 = __turbopack_context__.k.signature();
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
function formatSignedPercent(value) {
    const n = Number(value !== null && value !== void 0 ? value : 0);
    if (!Number.isFinite(n) || n === 0) return "0%";
    return n > 0 ? "+".concat(n, "%") : "".concat(n, "%");
}
function rateTone(value) {
    if (value >= 75) return "bg-success";
    if (value >= 50) return "bg-primary";
    if (value >= 25) return "bg-warning";
    return "bg-rose-500";
}
const SHORTCUT_ICONS = {
    users: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUsers$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUsers$3e$__["IconUsers"],
    school: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconSchool$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconSchool$3e$__["IconSchool"],
    book: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconBook$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconBook$3e$__["IconBook"],
    currency: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconCurrencyDollar$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconCurrencyDollar$3e$__["IconCurrencyDollar"],
    calendar: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconCalendar$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconCalendar$3e$__["IconCalendar"],
    chart: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconChartBar$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconChartBar$3e$__["IconChartBar"],
    attendance: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconClipboardList$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconClipboardList$3e$__["IconClipboardList"],
    notes: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconBook$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconBook$3e$__["IconBook"],
    library: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconLibrary$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconLibrary$3e$__["IconLibrary"],
    results: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconChartBar$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconChartBar$3e$__["IconChartBar"]
};
const SHORTCUT_TONES = {
    "bg-blue-500": {
        card: "border-primary/25 from-primary/7",
        hoverBorder: "hover:border-primary/40",
        chevron: "group-hover:text-primary",
        accent: "border-primary/25 bg-primary/10 text-primary"
    },
    "bg-indigo-500": {
        card: "border-indigo-500/25 from-indigo-500/[0.07] dark:border-indigo-400/20 dark:from-indigo-400/[0.08]",
        hoverBorder: "hover:border-indigo-500/40",
        chevron: "group-hover:text-indigo-600 dark:group-hover:text-indigo-400",
        accent: "border-indigo-500/25 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300"
    },
    "bg-purple-500": {
        card: "border-purple-500/25 from-purple-500/[0.07] dark:border-purple-400/20 dark:from-purple-400/[0.08]",
        hoverBorder: "hover:border-purple-500/40",
        chevron: "group-hover:text-purple-600 dark:group-hover:text-purple-400",
        accent: "border-purple-500/25 bg-purple-500/10 text-purple-700 dark:text-purple-300"
    },
    "bg-emerald-500": {
        card: "border-success/25 from-success/7",
        hoverBorder: "hover:border-success/40",
        chevron: "group-hover:text-success-ink",
        accent: "border-success/25 bg-success/10 text-success-ink"
    },
    "bg-orange-500": {
        card: "border-orange-500/25 from-orange-500/[0.07] dark:border-orange-400/20 dark:from-orange-400/[0.08]",
        hoverBorder: "hover:border-orange-500/40",
        chevron: "group-hover:text-orange-600 dark:group-hover:text-orange-400",
        accent: "border-orange-500/25 bg-orange-500/10 text-orange-700 dark:text-orange-300"
    },
    "bg-amber-500": {
        card: "border-warning/25 from-warning/7",
        hoverBorder: "hover:border-warning/40",
        chevron: "group-hover:text-warning-ink",
        accent: "border-warning/25 bg-warning/10 text-warning-ink"
    },
    "bg-violet-500": {
        card: "border-violet-500/25 from-violet-500/[0.07] dark:border-violet-400/20 dark:from-violet-400/[0.08]",
        hoverBorder: "hover:border-violet-500/40",
        chevron: "group-hover:text-violet-600 dark:group-hover:text-violet-400",
        accent: "border-violet-500/25 bg-violet-500/10 text-violet-700 dark:text-violet-300"
    },
    "bg-teal-500": {
        card: "border-teal-500/25 from-teal-500/[0.07] dark:border-teal-400/20 dark:from-teal-400/[0.08]",
        hoverBorder: "hover:border-teal-500/40",
        chevron: "group-hover:text-teal-600 dark:group-hover:text-teal-400",
        accent: "border-teal-500/25 bg-teal-500/10 text-teal-700 dark:text-teal-300"
    },
    "bg-green-500": {
        card: "border-success/25 from-success/7",
        hoverBorder: "hover:border-success/40",
        chevron: "group-hover:text-success-ink",
        accent: "border-success/25 bg-success/10 text-success-ink"
    },
    "bg-slate-500": {
        card: "border-input/25 from-muted-foreground/7",
        hoverBorder: "hover:border-input/40",
        chevron: "group-hover:text-muted-foreground",
        accent: "border-input/25 bg-muted-foreground/10 text-foreground"
    }
};
const DEFAULT_SHORTCUT_TONE = SHORTCUT_TONES["bg-slate-500"];
function SchoolStatsSection(param) {
    let { loading, studentLabel, teacherLabel, classLabelPlural, studentTotal, teacherTotal, classTotal, enrollmentRate, teacherActivityRate, classOccupancyRate, studentChange, teacherChange, classChange, showRevenue, revenueCurrent, revenueCurrency, revenueChange, selectedRatePair, baseCurrency, byCycle } = param;
    _s();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])("dashboard");
    const cycleBreakdown = (byCycle !== null && byCycle !== void 0 ? byCycle : []).length > 1 ? byCycle : null;
    var _ref, _ref1;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("grid gap-4 sm:grid-cols-2", showRevenue ? "xl:grid-cols-4" : "xl:grid-cols-3"),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$branch$2d$stat$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BranchStatCard"], {
                label: studentLabel,
                value: loading ? "—" : studentTotal,
                description: t("enrolledPct", {
                    rate: enrollmentRate,
                    change: formatSignedPercent(studentChange)
                }),
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUsers$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUsers$3e$__["IconUsers"],
                footer: !loading && cycleBreakdown ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$branch$2f$branch$2d$type$2d$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CycleStatChips"], {
                    items: cycleBreakdown.map((item)=>({
                            cycle: item.cycle,
                            count: item.students
                        }))
                }, void 0, false, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                    lineNumber: 208,
                    columnNumber: 13
                }, void 0) : null
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                lineNumber: 198,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$branch$2d$stat$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BranchStatCard"], {
                label: teacherLabel,
                value: loading ? "—" : teacherTotal,
                description: t("activePct", {
                    rate: teacherActivityRate,
                    change: formatSignedPercent(teacherChange)
                }),
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconChalkboardTeacher$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconChalkboardTeacher$3e$__["IconChalkboardTeacher"],
                footer: !loading && cycleBreakdown ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$branch$2f$branch$2d$type$2d$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CycleStatChips"], {
                    items: cycleBreakdown.map((item)=>({
                            cycle: item.cycle,
                            count: item.teachers
                        }))
                }, void 0, false, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                    lineNumber: 227,
                    columnNumber: 13
                }, void 0) : null
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                lineNumber: 217,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$branch$2d$stat$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BranchStatCard"], {
                label: classLabelPlural,
                value: loading ? "—" : classTotal,
                description: t("occupiedPct", {
                    rate: classOccupancyRate,
                    change: formatSignedPercent(classChange)
                }),
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconSchool$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconSchool$3e$__["IconSchool"],
                footer: !loading && cycleBreakdown ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$branch$2f$branch$2d$type$2d$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CycleStatChips"], {
                    items: cycleBreakdown.map((item)=>({
                            cycle: item.cycle,
                            count: item.classes
                        }))
                }, void 0, false, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                    lineNumber: 246,
                    columnNumber: 13
                }, void 0) : null
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                lineNumber: 236,
                columnNumber: 7
            }, this),
            showRevenue ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$branch$2d$stat$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BranchStatCard"], {
                label: t("revenue", {
                    currency: (_ref = revenueCurrency !== null && revenueCurrency !== void 0 ? revenueCurrency : baseCurrency) !== null && _ref !== void 0 ? _ref : "…"
                }),
                value: loading ? "—" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$format$2d$amount$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatReportAmountCurrencyFirst"])(Number(revenueCurrent !== null && revenueCurrent !== void 0 ? revenueCurrent : 0), (_ref1 = revenueCurrency !== null && revenueCurrency !== void 0 ? revenueCurrency : baseCurrency) !== null && _ref1 !== void 0 ? _ref1 : "USD"),
                description: selectedRatePair ? t("revenueBase", {
                    pair: selectedRatePair,
                    change: formatSignedPercent(revenueChange)
                }) : "".concat(formatSignedPercent(revenueChange), " ").concat(t("vsLastMonth")),
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconCurrencyDollar$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconCurrencyDollar$3e$__["IconCurrencyDollar"],
                footer: !loading && cycleBreakdown ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$branch$2f$branch$2d$type$2d$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CycleStatChips"], {
                    compact: true,
                    items: cycleBreakdown.map((item)=>({
                            cycle: item.cycle,
                            count: item.revenue
                        })),
                    formatCount: (count)=>{
                        var _ref;
                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$format$2d$amount$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatReportNumber"])(count, (_ref = revenueCurrency !== null && revenueCurrency !== void 0 ? revenueCurrency : baseCurrency) !== null && _ref !== void 0 ? _ref : "USD");
                    }
                }, void 0, false, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                    lineNumber: 279,
                    columnNumber: 15
                }, void 0) : null
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                lineNumber: 256,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
        lineNumber: 192,
        columnNumber: 5
    }, this);
}
_s(SchoolStatsSection, "h6+q2O3NJKPY5uL0BIJGLIanww8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"]
    ];
});
_c = SchoolStatsSection;
function ShortcutsSection(param) {
    let { actions, endSlot } = param;
    _s1();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])("dashboard");
    if (actions.length === 0 && !endSlot) return null;
    const cellCount = actions.length + (endSlot ? 2 : 0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("grid items-stretch gap-4", cellCount <= 1 ? "grid-cols-1" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("md:grid-cols-2", cellCount >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3")),
        children: [
            actions.map((action)=>{
                var _SHORTCUT_ICONS_action_iconKey;
                const Icon = (_SHORTCUT_ICONS_action_iconKey = SHORTCUT_ICONS[action.iconKey]) !== null && _SHORTCUT_ICONS_action_iconKey !== void 0 ? _SHORTCUT_ICONS_action_iconKey : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconBook$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconBook$3e$__["IconBook"];
                var _SHORTCUT_TONES_action_color;
                const tone = (_SHORTCUT_TONES_action_color = SHORTCUT_TONES[action.color]) !== null && _SHORTCUT_TONES_action_color !== void 0 ? _SHORTCUT_TONES_action_color : DEFAULT_SHORTCUT_TONE;
                const amounts = action.amounts;
                const paidRatio = amounts && amounts.totalDue > 0 ? Math.min(1, Math.max(0, (amounts.totalDue - amounts.totalRemaining) / amounts.totalDue)) : amounts && amounts.totalRemaining <= 0 ? 1 : 0;
                const isSettled = Boolean(amounts && amounts.totalRemaining <= 0);
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: action.href,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("group h-full overflow-hidden bg-gradient-to-br via-card to-card", "cursor-pointer transition hover:-translate-y-0.5 hover:shadow-md", tone.card, tone.hoverBorder),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                                className: "flex flex-row items-center justify-between space-y-0 pb-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex min-w-0 items-center gap-2.5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("rounded-lg p-2 text-white shadow-sm", action.color),
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                    className: "h-5 w-5"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                                    lineNumber: 360,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                                lineNumber: 354,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "min-w-0",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                                                        className: "truncate text-sm font-medium leading-none",
                                                        children: action.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                                        lineNumber: 363,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-1 truncate text-[11px] text-muted-foreground",
                                                        children: amounts ? isSettled ? t("shortcuts.upToDate") : t("shortcuts.childrenBalance") : t("shortcuts.quickAccess")
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                                        lineNumber: 366,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                                lineNumber: 362,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                        lineNumber: 353,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconChevronRight$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconChevronRight$3e$__["IconChevronRight"], {
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("size-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5", tone.chevron)
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                        lineNumber: 375,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                lineNumber: 352,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                                className: "space-y-2.5 pt-0",
                                children: amounts ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-2 gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "rounded-md border border-border/70 bg-background/70 px-2 py-1.5 dark:bg-background/40",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-[10px] font-medium uppercase tracking-wide text-muted-foreground",
                                                            children: t("shortcuts.toPay")
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                                            lineNumber: 387,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mt-0.5 truncate text-sm font-semibold tabular-nums text-foreground",
                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$format$2d$amount$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatReportAmountCurrencyFirst"])(amounts.totalDue, amounts.currency)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                                            lineNumber: 390,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                                    lineNumber: 386,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("rounded-md border px-2 py-1.5", isSettled ? "border-success/30 bg-success/10" : "border-warning/30 bg-warning/10"),
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-[10px] font-medium uppercase tracking-wide text-muted-foreground",
                                                            children: t("shortcuts.remaining")
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                                            lineNumber: 405,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("mt-0.5 truncate text-sm font-semibold tabular-nums", isSettled ? "text-success-ink" : "text-warning-ink"),
                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$format$2d$amount$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatReportAmountCurrencyFirst"])(amounts.totalRemaining, amounts.currency)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                                            lineNumber: 408,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                                    lineNumber: 397,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 385,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "h-1.5 overflow-hidden rounded-full bg-muted",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("h-full rounded-full transition-all", isSettled ? "bg-success" : "bg-warning"),
                                                        style: {
                                                            width: "".concat(Math.round(paidRatio * 100), "%")
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                                        lineNumber: 425,
                                                        columnNumber: 25
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                                    lineNumber: 424,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-[10px] text-muted-foreground",
                                                    children: t("shortcuts.paidPct", {
                                                        pct: Math.round(paidRatio * 100)
                                                    })
                                                }, void 0, false, {
                                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                                    lineNumber: 433,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 423,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("flex items-center justify-between gap-2 rounded-md border px-2.5 py-2", tone.accent),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "min-w-0 truncate text-xs font-medium",
                                            children: action.description
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 447,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconChevronRight$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconChevronRight$3e$__["IconChevronRight"], {
                                            className: "size-3.5 shrink-0 opacity-70"
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 450,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 441,
                                    columnNumber: 19
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                lineNumber: 382,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                        lineNumber: 344,
                        columnNumber: 13
                    }, this)
                }, "".concat(action.href, "-").concat(action.title), false, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                    lineNumber: 343,
                    columnNumber: 11
                }, this);
            }),
            endSlot ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-full min-w-0 md:col-span-1 lg:col-span-2",
                children: endSlot
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                lineNumber: 459,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
        lineNumber: 313,
        columnNumber: 5
    }, this);
}
_s1(ShortcutsSection, "h6+q2O3NJKPY5uL0BIJGLIanww8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"]
    ];
});
_c1 = ShortcutsSection;
function ParentSatisfactionSection(param) {
    let { loading, satisfaction } = param;
    _s2();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])("dashboard");
    const tCommon = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])("common");
    var _satisfaction_percentage;
    const percentage = (_satisfaction_percentage = satisfaction === null || satisfaction === void 0 ? void 0 : satisfaction.percentage) !== null && _satisfaction_percentage !== void 0 ? _satisfaction_percentage : 0;
    var _satisfaction_feedbackCount;
    const feedbackCount = (_satisfaction_feedbackCount = satisfaction === null || satisfaction === void 0 ? void 0 : satisfaction.feedbackCount) !== null && _satisfaction_feedbackCount !== void 0 ? _satisfaction_feedbackCount : 0;
    var _satisfaction_schoolYearLabel;
    const yearLabel = (_satisfaction_schoolYearLabel = satisfaction === null || satisfaction === void 0 ? void 0 : satisfaction.schoolYearLabel) !== null && _satisfaction_schoolYearLabel !== void 0 ? _satisfaction_schoolYearLabel : t("satisfaction.currentYear");
    const tone = percentage >= 75 ? "emerald" : percentage >= 50 ? "amber" : feedbackCount > 0 ? "rose" : "violet";
    const tones = {
        emerald: {
            card: "border-success/25 from-success/7",
            icon: "bg-success",
            badge: "border-success/30 bg-success/10 text-success-ink",
            bar: "bg-success",
            value: "text-success-ink"
        },
        amber: {
            card: "border-warning/25 from-warning/7",
            icon: "bg-warning",
            badge: "border-warning/30 bg-warning/10 text-warning-ink",
            bar: "bg-warning",
            value: "text-warning-ink"
        },
        rose: {
            card: "border-rose-500/25 from-rose-500/[0.07] dark:border-rose-400/20 dark:from-rose-400/[0.08]",
            icon: "bg-rose-500",
            badge: "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300",
            bar: "bg-rose-500",
            value: "text-rose-700 dark:text-rose-300"
        },
        violet: {
            card: "border-violet-500/25 from-violet-500/[0.07] dark:border-violet-400/20 dark:from-violet-400/[0.08]",
            icon: "bg-violet-500",
            badge: "border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300",
            bar: "bg-violet-500",
            value: "text-violet-700 dark:text-violet-300"
        }
    }[tone];
    var _satisfaction_myAverageRating;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("overflow-hidden bg-gradient-to-br via-card to-card", tones.card),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                className: "pb-3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start justify-between gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex min-w-0 items-center gap-2.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("rounded-lg p-2 text-white shadow-sm", tones.icon),
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMoodSmile$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMoodSmile$3e$__["IconMoodSmile"], {
                                        className: "h-5 w-5"
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                        lineNumber: 545,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 539,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-w-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                                            className: "text-sm font-medium leading-none",
                                            children: t("satisfaction.title")
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 548,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardDescription"], {
                                            className: "mt-1 text-[11px]",
                                            children: t("satisfaction.parentsReviews", {
                                                year: yearLabel
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 551,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 547,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                            lineNumber: 538,
                            columnNumber: 11
                        }, this),
                        !loading && feedbackCount > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                            variant: "outline",
                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("shrink-0 text-[10px]", tones.badge),
                            children: t("satisfaction.reviewsCount", {
                                count: feedbackCount
                            })
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                            lineNumber: 557,
                            columnNumber: 13
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                    lineNumber: 537,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                lineNumber: 536,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                className: "space-y-3 pt-0",
                children: loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("rounded-md border px-2.5 py-2 text-xs font-medium", tones.badge),
                    children: tCommon("loading")
                }, void 0, false, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                    lineNumber: 565,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-end justify-between gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("text-4xl font-black tabular-nums", tones.value),
                                    children: feedbackCount > 0 ? "".concat(percentage, "%") : "—"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 571,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "max-w-[12rem] text-right text-[11px] text-muted-foreground",
                                    children: feedbackCount > 0 ? t("satisfaction.favorableShare") : t("satisfaction.noReviews")
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 574,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                            lineNumber: 570,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-2 overflow-hidden rounded-full bg-muted",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("h-full rounded-full transition-all", tones.bar),
                                style: {
                                    width: "".concat(feedbackCount > 0 ? Math.min(100, Math.max(0, percentage)) : 0, "%")
                                }
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                lineNumber: 581,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                            lineNumber: 580,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("flex items-center justify-between gap-2 rounded-md border px-2.5 py-2 text-xs", tones.badge),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-medium",
                                    children: t("satisfaction.yourAverage")
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 594,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "tabular-nums font-semibold",
                                    children: (satisfaction === null || satisfaction === void 0 ? void 0 : satisfaction.myFeedbackCount) ? t("satisfaction.yourAverageValue", {
                                        rating: (_satisfaction_myAverageRating = satisfaction.myAverageRating) !== null && _satisfaction_myAverageRating !== void 0 ? _satisfaction_myAverageRating : 0,
                                        count: satisfaction.myFeedbackCount
                                    }) : t("satisfaction.noPersonalReview")
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 595,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                            lineNumber: 588,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true)
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                lineNumber: 563,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
        lineNumber: 530,
        columnNumber: 5
    }, this);
}
_s2(ParentSatisfactionSection, "n9gp71L+dMpNozHD5ek8zDcP9vY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"]
    ];
});
_c2 = ParentSatisfactionSection;
function EventsSection(param) {
    let { branchTypeLabel, events } = param;
    _s3();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])("dashboard");
    const locale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocale"])();
    const upcomingEvents = events.filter((event)=>new Date(event.dateStart).getTime() >= Date.now()).sort((a, b)=>new Date(a.dateStart).getTime() - new Date(b.dateStart).getTime()).slice(0, 5);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
        className: "h-full overflow-hidden border-primary/25 bg-gradient-to-br from-primary/7 via-card to-card",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                className: "pb-3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start justify-between gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex min-w-0 items-center gap-2.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "rounded-lg bg-primary p-2 text-white shadow-sm",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconCalendar$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconCalendar$3e$__["IconCalendar"], {
                                        className: "h-5 w-5"
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                        lineNumber: 634,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 633,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-w-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                                            className: "text-sm font-medium leading-none",
                                            children: t("events.title")
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 637,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardDescription"], {
                                            className: "mt-1 text-[11px]",
                                            children: t("events.upcomingIn", {
                                                branchType: branchTypeLabel.toLowerCase()
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 640,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 636,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                            lineNumber: 632,
                            columnNumber: 11
                        }, this),
                        upcomingEvents.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                            variant: "outline",
                            className: "shrink-0 border-primary/30 bg-primary/10 text-[10px] text-primary",
                            children: upcomingEvents.length
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                            lineNumber: 648,
                            columnNumber: 13
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                    lineNumber: 631,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                lineNumber: 630,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                className: "pt-0",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-2",
                    children: upcomingEvents.length > 0 ? upcomingEvents.map((event)=>{
                        const eventDate = new Date(event.dateStart);
                        const diffDays = Math.ceil((eventDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
                        const isToday = diffDays === 0;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between gap-3 rounded-md border border-border/70 bg-background/70 px-2.5 py-2 dark:bg-background/40",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-w-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "truncate text-sm font-semibold text-foreground",
                                            children: event.title || t("events.event")
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 673,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "truncate text-[11px] text-muted-foreground",
                                            children: eventDate.toLocaleDateString(locale, {
                                                day: "numeric",
                                                month: "long",
                                                year: "numeric"
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 676,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 672,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                    variant: "outline",
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("shrink-0 text-[10px] font-medium", isToday ? "border-success/30 bg-success/10 text-success-ink" : "border-primary/25 bg-primary/10 text-primary"),
                                    children: isToday ? t("events.today") : t("events.inDays", {
                                        count: diffDays
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 684,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, event.id, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                            lineNumber: 668,
                            columnNumber: 17
                        }, this);
                    }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-md border border-primary/25 bg-primary/10 px-2.5 py-2 text-xs font-medium text-primary",
                        children: t("events.none")
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                        lineNumber: 701,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                    lineNumber: 658,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                lineNumber: 657,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
        lineNumber: 629,
        columnNumber: 5
    }, this);
}
_s3(EventsSection, "ibHvjDxkLpek5QWjIfNYywjof5I=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocale"]
    ];
});
_c3 = EventsSection;
function PedagogyMetricsSection(param) {
    let { branchTypeLabel, showParents, metrics, studentsLabelLower } = param;
    _s4();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])("dashboard");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconChartBar$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconChartBar$3e$__["IconChartBar"], {
                                className: "h-5 w-5"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                lineNumber: 740,
                                columnNumber: 11
                            }, this),
                            t("metrics.title")
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                        lineNumber: 739,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardDescription"], {
                        children: t("metrics.indicators", {
                            branchType: branchTypeLabel
                        })
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                        lineNumber: 743,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                lineNumber: 738,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-2 flex items-center justify-between",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm font-medium",
                                            children: t("metrics.attendanceRate")
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 751,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm text-muted-foreground",
                                            children: metrics.attendanceCount > 0 ? "".concat(metrics.attendance, "%") : "—"
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 752,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 750,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-2 w-full rounded-full bg-muted",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("h-2 rounded-full transition-all", rateTone(metrics.attendance)),
                                        style: {
                                            width: "".concat(Math.min(100, Math.max(0, metrics.attendance)), "%")
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                        lineNumber: 757,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 756,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 text-xs text-muted-foreground",
                                    children: metrics.attendanceCount > 0 ? t("metrics.attendanceHint", {
                                        count: metrics.attendanceCount
                                    }) : t("metrics.noAttendance")
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 767,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                            lineNumber: 749,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-2 flex items-center justify-between",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm font-medium",
                                            children: t("metrics.averageScore")
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 778,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm text-muted-foreground",
                                            children: metrics.studentsCount > 0 ? "".concat(metrics.averageScore, "%") : "—"
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 779,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 777,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-2 w-full rounded-full bg-muted",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("h-2 rounded-full transition-all", rateTone(metrics.averageScore)),
                                        style: {
                                            width: "".concat(Math.min(100, Math.max(0, metrics.averageScore)), "%")
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                        lineNumber: 784,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 783,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 text-xs text-muted-foreground",
                                    children: metrics.studentsCount > 0 ? t("metrics.successHint", {
                                        rate: metrics.successRate,
                                        passed: metrics.passedCount,
                                        total: metrics.studentsCount,
                                        students: studentsLabelLower
                                    }) : t("metrics.noGrades")
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 794,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                            lineNumber: 776,
                            columnNumber: 11
                        }, this),
                        showParents ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-2 flex items-center justify-between",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm font-medium",
                                            children: t("metrics.parentSatisfaction")
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 809,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm text-muted-foreground",
                                            children: metrics.feedbackCount > 0 ? "".concat(metrics.satisfaction, "%") : "—"
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 810,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 808,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-2 w-full rounded-full bg-muted",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("h-2 rounded-full transition-all", rateTone(metrics.satisfaction)),
                                        style: {
                                            width: "".concat(Math.min(100, Math.max(0, metrics.satisfaction)), "%")
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                        lineNumber: 817,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 816,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 text-xs text-muted-foreground",
                                    children: metrics.feedbackCount > 0 ? t("metrics.feedbackHint", {
                                        count: metrics.feedbackCount,
                                        rate: metrics.responseRate,
                                        parents: metrics.parentsCount
                                    }) : t("metrics.noFeedback")
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 827,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                            lineNumber: 807,
                            columnNumber: 13
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                    lineNumber: 748,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                lineNumber: 747,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
        lineNumber: 737,
        columnNumber: 5
    }, this);
}
_s4(PedagogyMetricsSection, "h6+q2O3NJKPY5uL0BIJGLIanww8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"]
    ];
});
_c4 = PedagogyMetricsSection;
function CashierStatsSection(param) {
    let { loading, todayIncome, todayCount, todayExpenses = 0, netBalance = 0, unpaidInvoices, currency, scopedToSelf = false } = param;
    _s5();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])("dashboard");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$branch$2d$stat$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BranchStatCard"], {
                label: scopedToSelf ? t("cashier.myTodayIncome") : t("cashier.todayIncome"),
                value: loading ? "—" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$format$2d$amount$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatReportAmountCurrencyFirst"])(todayIncome, currency),
                description: loading ? "…" : t("cashier.payments", {
                    count: todayCount
                }),
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconCurrencyDollar$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconCurrencyDollar$3e$__["IconCurrencyDollar"]
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                lineNumber: 866,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$branch$2d$stat$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BranchStatCard"], {
                label: scopedToSelf ? t("cashier.myTodayExpenses") : t("cashier.todayExpenses"),
                value: loading ? "—" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$format$2d$amount$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatReportAmountCurrencyFirst"])(todayExpenses, currency),
                description: scopedToSelf ? t("cashier.myCashOut") : t("cashier.cashOut"),
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconClipboardList$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconClipboardList$3e$__["IconClipboardList"]
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                lineNumber: 882,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$branch$2d$stat$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BranchStatCard"], {
                label: scopedToSelf ? t("cashier.myNetBalance") : t("cashier.netBalance"),
                value: loading ? "—" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$format$2d$amount$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatReportAmountCurrencyFirst"])(netBalance, currency),
                description: t("cashier.netHint"),
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUsers$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUsers$3e$__["IconUsers"]
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                lineNumber: 898,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$branch$2d$stat$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BranchStatCard"], {
                label: t("cashier.unpaid"),
                value: loading ? "—" : unpaidInvoices,
                description: t("cashier.unpaidHint"),
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconClipboardList$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconClipboardList$3e$__["IconClipboardList"]
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                lineNumber: 908,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
        lineNumber: 865,
        columnNumber: 5
    }, this);
}
_s5(CashierStatsSection, "h6+q2O3NJKPY5uL0BIJGLIanww8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"]
    ];
});
_c5 = CashierStatsSection;
function StudentIdentitySection(param) {
    let { loading, name, className, schoolYear, studentLabel } = param;
    _s6();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])("dashboard");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$branch$2d$stat$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BranchStatCard"], {
                label: t("student.identity"),
                value: loading ? "—" : name || "—",
                description: studentLabel,
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUsers$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUsers$3e$__["IconUsers"]
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                lineNumber: 934,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$branch$2d$stat$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BranchStatCard"], {
                label: t("student.class"),
                value: loading ? "—" : className || t("student.notEnrolled"),
                description: t("student.currentYear"),
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconSchool$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconSchool$3e$__["IconSchool"]
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                lineNumber: 940,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$branch$2d$stat$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BranchStatCard"], {
                label: t("student.schoolYear"),
                value: loading ? "—" : schoolYear || "—",
                description: t("student.activeYear"),
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconCalendar$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconCalendar$3e$__["IconCalendar"]
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                lineNumber: 946,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
        lineNumber: 933,
        columnNumber: 5
    }, this);
}
_s6(StudentIdentitySection, "h6+q2O3NJKPY5uL0BIJGLIanww8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"]
    ];
});
_c6 = StudentIdentitySection;
const CHILD_CARD_TONES = [
    {
        card: "border-info/25 from-info/8 hover:border-info/40",
        avatar: "bg-info text-white shadow-sm",
        chevron: "group-hover:text-info-ink",
        pill: "border-info/25 bg-info/10 text-info-ink"
    },
    {
        card: "border-success/25 from-success/8 hover:border-success/40",
        avatar: "bg-success text-white shadow-sm",
        chevron: "group-hover:text-success-ink",
        pill: "border-success/25 bg-success/10 text-success-ink"
    },
    {
        card: "border-violet-500/25 from-violet-500/[0.08] hover:border-violet-500/40 dark:border-violet-400/20 dark:from-violet-400/[0.1]",
        avatar: "bg-violet-500 text-white shadow-sm",
        chevron: "group-hover:text-violet-600 dark:group-hover:text-violet-400",
        pill: "border-violet-500/25 bg-violet-500/10 text-violet-700 dark:text-violet-300"
    },
    {
        card: "border-warning/25 from-warning/8 hover:border-warning/40",
        avatar: "bg-warning text-warning-foreground shadow-sm",
        chevron: "group-hover:text-warning-ink",
        pill: "border-warning/25 bg-warning/10 text-warning-ink"
    }
];
function ParentChildrenSection(param) {
    let { loading, childProfiles } = param;
    _s7();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])("dashboard");
    const tCommon = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])("common");
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"])();
    const organizationId = params.organizationId;
    const branchId = params.branchId;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
        className: "overflow-hidden border-violet-500/25 bg-gradient-to-br from-violet-500/[0.07] via-card to-card dark:border-violet-400/20 dark:from-violet-400/[0.08]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                className: "pb-3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start justify-between gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex min-w-0 items-center gap-2.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "rounded-lg bg-violet-500 p-2 text-white shadow-sm",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUsers$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUsers$3e$__["IconUsers"], {
                                        className: "h-5 w-5"
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                        lineNumber: 1002,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 1001,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-w-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                                            className: "text-sm font-medium leading-none",
                                            children: t("parent.children")
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 1005,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardDescription"], {
                                            className: "mt-1 text-[11px]",
                                            children: loading ? tCommon("loading") : t("parent.openFile")
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 1008,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 1004,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                            lineNumber: 1000,
                            columnNumber: 11
                        }, this),
                        !loading && childProfiles.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                            variant: "outline",
                            className: "shrink-0 border-violet-500/30 bg-violet-500/10 text-[10px] text-violet-700 dark:text-violet-300",
                            children: childProfiles.length
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                            lineNumber: 1014,
                            columnNumber: 13
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                    lineNumber: 999,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                lineNumber: 998,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                className: "pt-0",
                children: loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "rounded-md border border-violet-500/25 bg-violet-500/10 px-2.5 py-2 text-xs font-medium text-violet-700 dark:text-violet-300",
                    children: tCommon("loading")
                }, void 0, false, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                    lineNumber: 1025,
                    columnNumber: 11
                }, this) : childProfiles.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap gap-2.5",
                    children: childProfiles.map((child, index)=>{
                        const href = "/admin/organizations/".concat(organizationId, "/branches/").concat(branchId, "/student/").concat(child.id);
                        const tone = CHILD_CARD_TONES[index % CHILD_CARD_TONES.length];
                        const initials = (child.name || "?").split(/\s+/).filter(Boolean).slice(0, 2).map((part)=>{
                            var _part_;
                            var _part__toUpperCase;
                            return (_part__toUpperCase = (_part_ = part[0]) === null || _part_ === void 0 ? void 0 : _part_.toUpperCase()) !== null && _part__toUpperCase !== void 0 ? _part__toUpperCase : "";
                        }).join("");
                        var _child_className;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: href,
                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("group flex min-w-[200px] max-w-full flex-1 items-center gap-2.5 rounded-lg border bg-gradient-to-br via-card to-card px-2.5 py-2 shadow-sm transition sm:max-w-[260px]", "hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40", tone.card),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("flex size-9 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold", tone.avatar),
                                    children: initials || /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUser$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUser$3e$__["IconUser"], {
                                        className: "size-3.5"
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                        lineNumber: 1056,
                                        columnNumber: 34
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 1050,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-w-0 flex-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "truncate text-sm font-semibold leading-tight text-foreground",
                                            children: child.name || "—"
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 1059,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("mt-0.5 inline-flex max-w-full truncate rounded border px-1.5 py-0.5 text-[10px] font-medium", tone.pill),
                                            children: (_child_className = child.className) !== null && _child_className !== void 0 ? _child_className : t("parent.noClass")
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 1062,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 1058,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconChevronRight$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconChevronRight$3e$__["IconChevronRight"], {
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("size-3.5 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5", tone.chevron)
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 1071,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, child.id, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                            lineNumber: 1041,
                            columnNumber: 17
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                    lineNumber: 1029,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "rounded-md border border-violet-500/25 bg-violet-500/10 px-2.5 py-2 text-xs font-medium text-violet-700 dark:text-violet-300",
                    children: t("parent.noChildren")
                }, void 0, false, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                    lineNumber: 1082,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                lineNumber: 1023,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
        lineNumber: 997,
        columnNumber: 5
    }, this);
}
_s7(ParentChildrenSection, "W9RS03PI7thNLnkSUO6z9BuRcDU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"]
    ];
});
_c7 = ParentChildrenSection;
function ParentAnnouncementsSection(param) {
    let { loading, announcements } = param;
    _s8();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])("dashboard");
    const tCommon = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])("common");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
        className: "overflow-hidden border-info/25 bg-gradient-to-br from-info/7 via-card to-card",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                className: "pb-3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start justify-between gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex min-w-0 items-center gap-2.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "rounded-lg bg-info p-2 text-white shadow-sm",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconSpeakerphone$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconSpeakerphone$3e$__["IconSpeakerphone"], {
                                        className: "h-5 w-5"
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                        lineNumber: 1114,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 1113,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-w-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                                            className: "text-sm font-medium leading-none",
                                            children: t("parent.announcements")
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 1117,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardDescription"], {
                                            className: "mt-1 text-[11px]",
                                            children: t("parent.announcementsDesc")
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 1120,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 1116,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                            lineNumber: 1112,
                            columnNumber: 11
                        }, this),
                        !loading && announcements.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                            variant: "outline",
                            className: "shrink-0 border-info/30 bg-info/10 text-[10px] text-info-ink",
                            children: announcements.length
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                            lineNumber: 1126,
                            columnNumber: 13
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                    lineNumber: 1111,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                lineNumber: 1110,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                className: "pt-0",
                children: loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "rounded-md border border-info/25 bg-info/10 px-2.5 py-2 text-xs font-medium text-info-ink",
                    children: tCommon("loading")
                }, void 0, false, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                    lineNumber: 1137,
                    columnNumber: 11
                }, this) : announcements.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-2",
                    children: announcements.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-md border border-border/70 bg-background/70 px-2.5 py-2 dark:bg-background/40",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap items-center gap-1.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "min-w-0 flex-1 truncate text-sm font-semibold text-foreground",
                                            children: item.title
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 1148,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                            variant: "outline",
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("shrink-0 text-[10px] font-medium", item.audienceScope === "all" ? "border-primary/25 bg-primary/10 text-primary" : "border-violet-500/25 bg-violet-500/10 text-violet-700 dark:text-violet-300"),
                                            children: item.audienceLabel
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                            lineNumber: 1151,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 1147,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-0.5 truncate text-[11px] text-muted-foreground",
                                    children: [
                                        item.dateStartLabel,
                                        item.eventTypeName ? " · ".concat(item.eventTypeName) : ""
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 1163,
                                    columnNumber: 17
                                }, this),
                                item.description ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 line-clamp-2 text-xs leading-relaxed text-foreground/85",
                                    children: item.description
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                                    lineNumber: 1168,
                                    columnNumber: 19
                                }, this) : null
                            ]
                        }, item.id, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                            lineNumber: 1143,
                            columnNumber: 15
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                    lineNumber: 1141,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "rounded-md border border-info/25 bg-info/10 px-2.5 py-2 text-xs font-medium text-info-ink",
                    children: t("parent.noAnnouncements")
                }, void 0, false, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                    lineNumber: 1176,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
                lineNumber: 1135,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx",
        lineNumber: 1109,
        columnNumber: 5
    }, this);
}
_s8(ParentAnnouncementsSection, "n9gp71L+dMpNozHD5ek8zDcP9vY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"]
    ];
});
_c8 = ParentAnnouncementsSection;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8;
__turbopack_context__.k.register(_c, "SchoolStatsSection");
__turbopack_context__.k.register(_c1, "ShortcutsSection");
__turbopack_context__.k.register(_c2, "ParentSatisfactionSection");
__turbopack_context__.k.register(_c3, "EventsSection");
__turbopack_context__.k.register(_c4, "PedagogyMetricsSection");
__turbopack_context__.k.register(_c5, "CashierStatsSection");
__turbopack_context__.k.register(_c6, "StudentIdentitySection");
__turbopack_context__.k.register(_c7, "ParentChildrenSection");
__turbopack_context__.k.register(_c8, "ParentAnnouncementsSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/actions/data:bad9ea [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"7f8467edcc8aca35c788b65659ae1402b4585731c4":"getAbsenceDashboardAction"},"lib/actions/absence.actions.ts",""] */ __turbopack_context__.s([
    "getAbsenceDashboardAction",
    ()=>getAbsenceDashboardAction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var getAbsenceDashboardAction = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("7f8467edcc8aca35c788b65659ae1402b4585731c4", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "getAbsenceDashboardAction"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vYWJzZW5jZS5hY3Rpb25zLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIlwidXNlIHNlcnZlclwiO1xuXG5pbXBvcnQgeyB6IH0gZnJvbSBcInpvZFwiO1xuaW1wb3J0IHsgYWN0aW9uIH0gZnJvbSBcIkAvbGliL3pzYVwiO1xuaW1wb3J0IHsgcmVxdWlyZUJyYW5jaENvbnRleHQgfSBmcm9tIFwiQC9saWIvYXV0aC9yZXF1aXJlLWJyYW5jaC1jb250ZXh0XCI7XG5pbXBvcnQgeyBjYW5SZXZpZXdBYnNlbmNlSnVzdGlmaWNhdGlvbnMgfSBmcm9tIFwiQC9saWIvYXV0aC9zZXNzaW9uLXJvbGVzXCI7XG5pbXBvcnQgeyBwcmlzbWEgfSBmcm9tIFwiQC9saWIvcHJpc21hXCI7XG5pbXBvcnQgeyBnZXRCcmFuY2hBcmVhTXV0YXRpb25GbGFncyB9IGZyb20gXCJAL2xpYi9hdXRoL2Fzc2VydC1icmFuY2gtYXJlYS1hY2Nlc3NcIjtcbmltcG9ydCB7XG4gIGVuc3VyZVRlYWNoZXJBdHRlbmRhbmNlQWJzZW5jZUNhc2UsXG4gIGdldEFic2VuY2VDYXNlRm9yVXNlcixcbiAgbGlzdE15QWJzZW5jZUNhc2VzLFxuICBsaXN0UGVuZGluZ0Fic2VuY2VSZXZpZXdzLFxuICBsaXN0U3R1ZGVudEFic2VuY2VDYXNlcyxcbiAgbGlzdFVucmVhZEFwcE5vdGlmaWNhdGlvbnMsXG4gIG1hcmtBcHBOb3RpZmljYXRpb25SZWFkLFxuICByZXZpZXdBYnNlbmNlSnVzdGlmaWNhdGlvbixcbiAgc2lnbmFsRW5kZWRBYnNlbmNlc0ZvckJyYW5jaERlYm91bmNlZCxcbiAgc3VibWl0QWJzZW5jZUp1c3RpZmljYXRpb24sXG4gIE1BWF9BQlNFTkNFX0pVU1RJRklDQVRJT05fSU1BR0VTLFxufSBmcm9tIFwiQC9saWIvYXR0ZW5kYW5jZS1hYnNlbmNlXCI7XG5cbmZ1bmN0aW9uIGZvcm1hdFBlcnNvbk5hbWUodXNlcjoge1xuICBwcmVub20/OiBzdHJpbmcgfCBudWxsO1xuICBuYW1lPzogc3RyaW5nIHwgbnVsbDtcbiAgcG9zdG5vbT86IHN0cmluZyB8IG51bGw7XG59IHwgbnVsbCkge1xuICBpZiAoIXVzZXIpIHJldHVybiBcIlV0aWxpc2F0ZXVyXCI7XG4gIHJldHVybiAoXG4gICAgW3VzZXIucHJlbm9tLCB1c2VyLm5hbWUsIHVzZXIucG9zdG5vbV0uZmlsdGVyKEJvb2xlYW4pLmpvaW4oXCIgXCIpLnRyaW0oKSB8fFxuICAgIHVzZXIubmFtZSB8fFxuICAgIFwiVXRpbGlzYXRldXJcIlxuICApO1xufVxuXG5mdW5jdGlvbiB0b0lzbyh2YWx1ZTogRGF0ZSB8IHN0cmluZyB8IG51bGwgfCB1bmRlZmluZWQpIHtcbiAgaWYgKCF2YWx1ZSkgcmV0dXJuIG51bGw7XG4gIHRyeSB7XG4gICAgY29uc3QgZGF0ZSA9IHZhbHVlIGluc3RhbmNlb2YgRGF0ZSA/IHZhbHVlIDogbmV3IERhdGUodmFsdWUpO1xuICAgIGlmIChOdW1iZXIuaXNOYU4oZGF0ZS5nZXRUaW1lKCkpKSByZXR1cm4gbnVsbDtcbiAgICByZXR1cm4gZGF0ZS50b0lTT1N0cmluZygpO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxufVxuXG5leHBvcnQgY29uc3QgZ2V0QWJzZW5jZUluYm94QWN0aW9uID0gYWN0aW9uLmhhbmRsZXIoYXN5bmMgKCkgPT4ge1xuICBjb25zdCB7IGJyYW5jaElkLCB1c2VySWQsIHNlc3Npb24sIG9yZ2FuaXphdGlvbklkIH0gPSBhd2FpdCByZXF1aXJlQnJhbmNoQ29udGV4dCgpO1xuICB2b2lkIHNpZ25hbEVuZGVkQWJzZW5jZXNGb3JCcmFuY2hEZWJvdW5jZWQoYnJhbmNoSWQpLmNhdGNoKChlcnJvcikgPT4ge1xuICAgIGNvbnNvbGUuZXJyb3IoXCJbZ2V0QWJzZW5jZUluYm94QWN0aW9uXSBzaWduYWxcIiwgZXJyb3IpO1xuICB9KTtcblxuICBjb25zdCBjYW5SZXZpZXcgPSBjYW5SZXZpZXdBYnNlbmNlSnVzdGlmaWNhdGlvbnMoc2Vzc2lvbik7XG4gIGNvbnN0IFttaW5lLCBwZW5kaW5nLCBub3RpZmljYXRpb25zXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcbiAgICBsaXN0TXlBYnNlbmNlQ2FzZXMoeyBicmFuY2hJZCwgdXNlcklkIH0pLmNhdGNoKChlcnJvcikgPT4ge1xuICAgICAgY29uc29sZS5lcnJvcihcIltnZXRBYnNlbmNlSW5ib3hBY3Rpb25dIG1pbmVcIiwgZXJyb3IpO1xuICAgICAgcmV0dXJuIFtdO1xuICAgIH0pLFxuICAgIGNhblJldmlld1xuICAgICAgPyBsaXN0UGVuZGluZ0Fic2VuY2VSZXZpZXdzKHsgYnJhbmNoSWQgfSkuY2F0Y2goKGVycm9yKSA9PiB7XG4gICAgICAgICAgY29uc29sZS5lcnJvcihcIltnZXRBYnNlbmNlSW5ib3hBY3Rpb25dIHBlbmRpbmdcIiwgZXJyb3IpO1xuICAgICAgICAgIHJldHVybiBbXTtcbiAgICAgICAgfSlcbiAgICAgIDogUHJvbWlzZS5yZXNvbHZlKFtdKSxcbiAgICBsaXN0VW5yZWFkQXBwTm90aWZpY2F0aW9ucyh7XG4gICAgICBicmFuY2hJZCxcbiAgICAgIHVzZXJJZCxcbiAgICAgIG9yZ2FuaXphdGlvbklkLFxuICAgIH0pLFxuICBdKTtcblxuICByZXR1cm4ge1xuICAgIGNhblJldmlldyxcbiAgICBtaW5lLFxuICAgIHBlbmRpbmcsXG4gICAgbm90aWZpY2F0aW9uczogbm90aWZpY2F0aW9ucy5tYXAoKHJvdykgPT4ge1xuICAgICAgY29uc3Qgb2NjdXJyZWRPbiA9IHRvSXNvKHJvdy5hYnNlbmNlQ2FzZT8ub2NjdXJyZWRPbik7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBpZDogcm93LmlkLFxuICAgICAgICB0eXBlOiByb3cudHlwZSxcbiAgICAgICAgdGl0bGU6IHJvdy50aXRsZSxcbiAgICAgICAgYm9keTogcm93LmJvZHksXG4gICAgICAgIGNyZWF0ZWRBdDogcm93LmNyZWF0ZWRBdCxcbiAgICAgICAgYWJzZW5jZUNhc2VJZDogcm93LmFic2VuY2VDYXNlSWQsXG4gICAgICAgIGdyYWRlTW9kaWZpY2F0aW9uUmVxdWVzdElkOiByb3cuZ3JhZGVNb2RpZmljYXRpb25SZXF1ZXN0SWQsXG4gICAgICAgIGNvbnZlcnNhdGlvbklkOiByb3cuY29udmVyc2F0aW9uSWQsXG4gICAgICAgIGhyZWY6IHJvdy5ocmVmLFxuICAgICAgICBjYXNlOlxuICAgICAgICAgIHJvdy5hYnNlbmNlQ2FzZSAmJiBvY2N1cnJlZE9uXG4gICAgICAgICAgICA/IHtcbiAgICAgICAgICAgICAgICBpZDogcm93LmFic2VuY2VDYXNlLmlkLFxuICAgICAgICAgICAgICAgIHN0YXR1czogcm93LmFic2VuY2VDYXNlLnN0YXR1cyxcbiAgICAgICAgICAgICAgICBzdWJqZWN0VHlwZTogcm93LmFic2VuY2VDYXNlLnN1YmplY3RUeXBlLFxuICAgICAgICAgICAgICAgIGNvbnRleHRMYWJlbDogcm93LmFic2VuY2VDYXNlLmNvbnRleHRMYWJlbCxcbiAgICAgICAgICAgICAgICBvY2N1cnJlZE9uLFxuICAgICAgICAgICAgICAgIHBlcnNvbk5hbWU6IGZvcm1hdFBlcnNvbk5hbWUocm93LmFic2VuY2VDYXNlLnVzZXIpLFxuICAgICAgICAgICAgICAgIGp1c3RpZmljYXRpb246IHJvdy5hYnNlbmNlQ2FzZS5qdXN0aWZpY2F0aW9uLFxuICAgICAgICAgICAgICAgIGp1c3RpZmljYXRpb25JbWFnZVVybHM6XG4gICAgICAgICAgICAgICAgICByb3cuYWJzZW5jZUNhc2UuanVzdGlmaWNhdGlvbkltYWdlVXJscyA/PyBbXSxcbiAgICAgICAgICAgICAgICByZXZpZXdDb21tZW50OiByb3cuYWJzZW5jZUNhc2UucmV2aWV3Q29tbWVudCxcbiAgICAgICAgICAgICAgICByZXZpZXdlck5hbWU6IHJvdy5hYnNlbmNlQ2FzZS5yZXZpZXdlZEJ5XG4gICAgICAgICAgICAgICAgICA/IGZvcm1hdFBlcnNvbk5hbWUocm93LmFic2VuY2VDYXNlLnJldmlld2VkQnkpXG4gICAgICAgICAgICAgICAgICA6IG51bGwsXG4gICAgICAgICAgICAgICAganVzdGlmaWVkQXQ6IHRvSXNvKHJvdy5hYnNlbmNlQ2FzZS5qdXN0aWZpZWRBdCksXG4gICAgICAgICAgICAgICAgcmV2aWV3ZWRBdDogdG9Jc28ocm93LmFic2VuY2VDYXNlLnJldmlld2VkQXQpLFxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICA6IG51bGwsXG4gICAgICB9O1xuICAgIH0pLFxuICB9O1xufSk7XG5cbmV4cG9ydCBjb25zdCBnZXRBYnNlbmNlRGFzaGJvYXJkQWN0aW9uID0gYWN0aW9uLmhhbmRsZXIoYXN5bmMgKCkgPT4ge1xuICBjb25zdCB7IGJyYW5jaElkLCB1c2VySWQsIHNlc3Npb24gfSA9IGF3YWl0IHJlcXVpcmVCcmFuY2hDb250ZXh0KCk7XG4gIHZvaWQgc2lnbmFsRW5kZWRBYnNlbmNlc0ZvckJyYW5jaERlYm91bmNlZChicmFuY2hJZCkuY2F0Y2goKGVycm9yKSA9PiB7XG4gICAgY29uc29sZS5lcnJvcihcIltnZXRBYnNlbmNlRGFzaGJvYXJkQWN0aW9uXSBzaWduYWxcIiwgZXJyb3IpO1xuICB9KTtcbiAgY29uc3QgY2FuUmV2aWV3ID0gY2FuUmV2aWV3QWJzZW5jZUp1c3RpZmljYXRpb25zKHNlc3Npb24pO1xuICBjb25zdCBbbWluZSwgcGVuZGluZ10gPSBhd2FpdCBQcm9taXNlLmFsbChbXG4gICAgbGlzdE15QWJzZW5jZUNhc2VzKHsgYnJhbmNoSWQsIHVzZXJJZCB9KSxcbiAgICBjYW5SZXZpZXcgPyBsaXN0UGVuZGluZ0Fic2VuY2VSZXZpZXdzKHsgYnJhbmNoSWQgfSkgOiBQcm9taXNlLnJlc29sdmUoW10pLFxuICBdKTtcbiAgcmV0dXJuIHsgY2FuUmV2aWV3LCBtaW5lLCBwZW5kaW5nIH07XG59KTtcblxuZXhwb3J0IGNvbnN0IGdldEFic2VuY2VDYXNlQWN0aW9uID0gYWN0aW9uXG4gIC5pbnB1dCh6Lm9iamVjdCh7IGNhc2VJZDogei5zdHJpbmcoKS5taW4oMSkgfSkpXG4gIC5oYW5kbGVyKGFzeW5jICh7IGlucHV0IH0pID0+IHtcbiAgICBjb25zdCB7IGJyYW5jaElkLCB1c2VySWQsIHNlc3Npb24gfSA9IGF3YWl0IHJlcXVpcmVCcmFuY2hDb250ZXh0KCk7XG4gICAgY29uc3QgYXNSZXZpZXdlciA9IGNhblJldmlld0Fic2VuY2VKdXN0aWZpY2F0aW9ucyhzZXNzaW9uKTtcbiAgICBjb25zdCByb3cgPSBhd2FpdCBnZXRBYnNlbmNlQ2FzZUZvclVzZXIoe1xuICAgICAgY2FzZUlkOiBpbnB1dC5jYXNlSWQsXG4gICAgICBicmFuY2hJZCxcbiAgICAgIHVzZXJJZCxcbiAgICAgIGFzUmV2aWV3ZXIsXG4gICAgfSk7XG4gICAgaWYgKCFyb3cpIHRocm93IG5ldyBFcnJvcihcIkRvc3NpZXIgZCdhYnNlbmNlIGludHJvdXZhYmxlLlwiKTtcbiAgICByZXR1cm4geyBjYW5SZXZpZXc6IGFzUmV2aWV3ZXIsIGNhc2U6IHJvdyB9O1xuICB9KTtcblxuZXhwb3J0IGNvbnN0IGVuc3VyZVRlYWNoZXJBdHRlbmRhbmNlQWJzZW5jZUNhc2VBY3Rpb24gPSBhY3Rpb25cbiAgLmlucHV0KFxuICAgIHoub2JqZWN0KHtcbiAgICAgIGF0dGVuZGFuY2VJZDogei5zdHJpbmcoKS5taW4oMSksXG4gICAgfSksXG4gIClcbiAgLmhhbmRsZXIoYXN5bmMgKHsgaW5wdXQgfSkgPT4ge1xuICAgIGNvbnN0IHsgYnJhbmNoSWQsIHVzZXJJZCwgc2Vzc2lvbiwgb3JnYW5pemF0aW9uSWQgfSA9XG4gICAgICBhd2FpdCByZXF1aXJlQnJhbmNoQ29udGV4dCgpO1xuICAgIGNvbnN0IHBlZGFnb2d5RmxhZ3MgPSBhd2FpdCBnZXRCcmFuY2hBcmVhTXV0YXRpb25GbGFncyhcbiAgICAgIFwicGVkYWdvZ3lcIixcbiAgICAgIHNlc3Npb24sXG4gICAgICBvcmdhbml6YXRpb25JZCxcbiAgICAgIGJyYW5jaElkLFxuICAgICk7XG4gICAgcmV0dXJuIGVuc3VyZVRlYWNoZXJBdHRlbmRhbmNlQWJzZW5jZUNhc2Uoe1xuICAgICAgYXR0ZW5kYW5jZUlkOiBpbnB1dC5hdHRlbmRhbmNlSWQsXG4gICAgICBicmFuY2hJZCxcbiAgICAgIG9yZ2FuaXphdGlvbklkLFxuICAgICAgdXNlcklkLFxuICAgICAgY2FuTWFuYWdlVGVhY2hlcnM6IHBlZGFnb2d5RmxhZ3MuY2FuV3JpdGUsXG4gICAgfSk7XG4gIH0pO1xuXG5leHBvcnQgY29uc3QgZ2V0U3R1ZGVudEFic2VuY2VDYXNlc0FjdGlvbiA9IGFjdGlvblxuICAuaW5wdXQoei5vYmplY3QoeyBzdHVkZW50SWQ6IHouc3RyaW5nKCkubWluKDEpIH0pKVxuICAuaGFuZGxlcihhc3luYyAoeyBpbnB1dCB9KSA9PiB7XG4gICAgY29uc3QgeyBicmFuY2hJZCwgdXNlcklkLCBzZXNzaW9uLCBvcmdhbml6YXRpb25JZCB9ID1cbiAgICAgIGF3YWl0IHJlcXVpcmVCcmFuY2hDb250ZXh0KCk7XG4gICAgY29uc3QgeyBhc3NlcnRTdHVkZW50UmVhZGFibGVJbkJyYW5jaCB9ID0gYXdhaXQgaW1wb3J0KFxuICAgICAgXCJAL2xpYi9hdXRoL2RhdGEtc2NvcGVcIlxuICAgICk7XG4gICAgYXdhaXQgYXNzZXJ0U3R1ZGVudFJlYWRhYmxlSW5CcmFuY2goe1xuICAgICAgc2Vzc2lvbixcbiAgICAgIHVzZXJJZCxcbiAgICAgIGJyYW5jaElkLFxuICAgICAgc3R1ZGVudElkOiBpbnB1dC5zdHVkZW50SWQsXG4gICAgfSk7XG5cbiAgICBjb25zdCBtZW1iZXIgPSBhd2FpdCBwcmlzbWEuYnJhbmNoTWVtYmVyLmZpbmRGaXJzdCh7XG4gICAgICB3aGVyZTogeyBicmFuY2hJZCwgbWVtYmVyOiB7IHVzZXJJZCwgb3JnYW5pemF0aW9uSWQgfSB9LFxuICAgICAgc2VsZWN0OiB7IHJvbGU6IHRydWUgfSxcbiAgICB9KTtcbiAgICBjb25zdCBjYW5SZXZpZXcgPSBjYW5SZXZpZXdBYnNlbmNlSnVzdGlmaWNhdGlvbnMoc2Vzc2lvbiwgbWVtYmVyPy5yb2xlKTtcbiAgICBjb25zdCBwYXJlbnRTdHVkZW50SWRzID0gYXdhaXQgcHJpc21hLnBhcmVudC5maW5kTWFueSh7XG4gICAgICB3aGVyZTogeyBicmFuY2hNZW1iZXI6IHsgbWVtYmVyOiB7IHVzZXJJZCB9IH0gfSxcbiAgICAgIHNlbGVjdDogeyBzdHVkZW50czogeyBzZWxlY3Q6IHsgaWQ6IHRydWUgfSB9IH0sXG4gICAgfSk7XG4gICAgY29uc3QgY2hpbGRJZHMgPSBuZXcgU2V0KFxuICAgICAgcGFyZW50U3R1ZGVudElkcy5mbGF0TWFwKChwYXJlbnQpID0+XG4gICAgICAgIHBhcmVudC5zdHVkZW50cy5tYXAoKHN0dWRlbnQpID0+IHN0dWRlbnQuaWQpLFxuICAgICAgKSxcbiAgICApO1xuICAgIGNvbnN0IHN0dWRlbnQgPSBhd2FpdCBwcmlzbWEuc3R1ZGVudC5maW5kRmlyc3Qoe1xuICAgICAgd2hlcmU6IHsgaWQ6IGlucHV0LnN0dWRlbnRJZCwgYnJhbmNoTWVtYmVyOiB7IGJyYW5jaElkIH0gfSxcbiAgICAgIHNlbGVjdDoge1xuICAgICAgICBicmFuY2hNZW1iZXI6IHsgc2VsZWN0OiB7IG1lbWJlcjogeyBzZWxlY3Q6IHsgdXNlcklkOiB0cnVlIH0gfSB9IH0sXG4gICAgICB9LFxuICAgIH0pO1xuICAgIGNvbnN0IGlzU2VsZiA9IHN0dWRlbnQ/LmJyYW5jaE1lbWJlcj8ubWVtYmVyPy51c2VySWQgPT09IHVzZXJJZDtcbiAgICBjb25zdCBpc1BhcmVudCA9IGNoaWxkSWRzLmhhcyhpbnB1dC5zdHVkZW50SWQpO1xuICAgIGNvbnN0IGNhc2VzID0gYXdhaXQgbGlzdFN0dWRlbnRBYnNlbmNlQ2FzZXMoe1xuICAgICAgYnJhbmNoSWQsXG4gICAgICBzdHVkZW50SWQ6IGlucHV0LnN0dWRlbnRJZCxcbiAgICB9KTtcblxuICAgIHJldHVybiB7XG4gICAgICBjYW5KdXN0aWZ5OiBpc1BhcmVudCB8fCBpc1NlbGYsXG4gICAgICBjYW5SZXZpZXcsXG4gICAgICBjYXNlcyxcbiAgICB9O1xuICB9KTtcblxuZXhwb3J0IGNvbnN0IHN1Ym1pdEFic2VuY2VKdXN0aWZpY2F0aW9uQWN0aW9uID0gYWN0aW9uXG4gIC5pbnB1dChcbiAgICB6Lm9iamVjdCh7XG4gICAgICBjYXNlSWQ6IHouc3RyaW5nKCkubWluKDEpLFxuICAgICAganVzdGlmaWNhdGlvbjogei5zdHJpbmcoKS50cmltKCkubWluKDgpLm1heCgyMDAwKSxcbiAgICAgIGltYWdlVXJsczogelxuICAgICAgICAuYXJyYXkoei5zdHJpbmcoKS50cmltKCkubWluKDEpLm1heCg1MDApKVxuICAgICAgICAubWF4KE1BWF9BQlNFTkNFX0pVU1RJRklDQVRJT05fSU1BR0VTKVxuICAgICAgICAub3B0aW9uYWwoKSxcbiAgICB9KSxcbiAgKVxuICAuaGFuZGxlcihhc3luYyAoeyBpbnB1dCB9KSA9PiB7XG4gICAgY29uc3QgeyBicmFuY2hJZCwgdXNlcklkLCBzZXNzaW9uLCBvcmdhbml6YXRpb25JZCB9ID1cbiAgICAgIGF3YWl0IHJlcXVpcmVCcmFuY2hDb250ZXh0KCk7XG4gICAgY29uc3QgcGVkYWdvZ3lGbGFncyA9IGF3YWl0IGdldEJyYW5jaEFyZWFNdXRhdGlvbkZsYWdzKFxuICAgICAgXCJwZWRhZ29neVwiLFxuICAgICAgc2Vzc2lvbixcbiAgICAgIG9yZ2FuaXphdGlvbklkLFxuICAgICAgYnJhbmNoSWQsXG4gICAgKTtcbiAgICBhd2FpdCBzdWJtaXRBYnNlbmNlSnVzdGlmaWNhdGlvbih7XG4gICAgICBjYXNlSWQ6IGlucHV0LmNhc2VJZCxcbiAgICAgIHVzZXJJZCxcbiAgICAgIGJyYW5jaElkLFxuICAgICAganVzdGlmaWNhdGlvbjogaW5wdXQuanVzdGlmaWNhdGlvbixcbiAgICAgIGltYWdlVXJsczogaW5wdXQuaW1hZ2VVcmxzLFxuICAgICAgY2FuTWFuYWdlVGVhY2hlcnM6IHBlZGFnb2d5RmxhZ3MuY2FuV3JpdGUsXG4gICAgfSk7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUgfTtcbiAgfSk7XG5cbmV4cG9ydCBjb25zdCByZXZpZXdBYnNlbmNlSnVzdGlmaWNhdGlvbkFjdGlvbiA9IGFjdGlvblxuICAuaW5wdXQoXG4gICAgei5vYmplY3Qoe1xuICAgICAgY2FzZUlkOiB6LnN0cmluZygpLm1pbigxKSxcbiAgICAgIGRlY2lzaW9uOiB6LmVudW0oW1wiQUNDRVBURURcIiwgXCJSRUpFQ1RFRFwiXSksXG4gICAgICBjb21tZW50OiB6LnN0cmluZygpLnRyaW0oKS5tYXgoMTAwMCkub3B0aW9uYWwoKSxcbiAgICB9KSxcbiAgKVxuICAuaGFuZGxlcihhc3luYyAoeyBpbnB1dCB9KSA9PiB7XG4gICAgY29uc3QgeyBicmFuY2hJZCwgdXNlcklkLCBzZXNzaW9uIH0gPSBhd2FpdCByZXF1aXJlQnJhbmNoQ29udGV4dCgpO1xuICAgIGNvbnN0IG1lbWJlciA9IGF3YWl0IHByaXNtYS5icmFuY2hNZW1iZXIuZmluZEZpcnN0KHtcbiAgICAgIHdoZXJlOiB7XG4gICAgICAgIGJyYW5jaElkLFxuICAgICAgICBtZW1iZXI6IHsgdXNlcklkIH0sXG4gICAgICB9LFxuICAgICAgc2VsZWN0OiB7IHJvbGU6IHRydWUgfSxcbiAgICB9KTtcbiAgICBpZiAoIWNhblJldmlld0Fic2VuY2VKdXN0aWZpY2F0aW9ucyhzZXNzaW9uLCBtZW1iZXI/LnJvbGUpKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoXCJWb3VzIG4nw6p0ZXMgcGFzIGhhYmlsaXTDqSDDoCB0cmFpdGVyIGxlcyBqdXN0aWZpY2F0aW9ucy5cIik7XG4gICAgfVxuICAgIGF3YWl0IHJldmlld0Fic2VuY2VKdXN0aWZpY2F0aW9uKHtcbiAgICAgIGNhc2VJZDogaW5wdXQuY2FzZUlkLFxuICAgICAgYnJhbmNoSWQsXG4gICAgICByZXZpZXdlcklkOiB1c2VySWQsXG4gICAgICBkZWNpc2lvbjogaW5wdXQuZGVjaXNpb24sXG4gICAgICBjb21tZW50OiBpbnB1dC5jb21tZW50LFxuICAgIH0pO1xuICAgIHJldHVybiB7IG9rOiB0cnVlIH07XG4gIH0pO1xuXG5leHBvcnQgY29uc3QgbWFya0Fic2VuY2VOb3RpZmljYXRpb25SZWFkQWN0aW9uID0gYWN0aW9uXG4gIC5pbnB1dCh6Lm9iamVjdCh7IG5vdGlmaWNhdGlvbklkOiB6LnN0cmluZygpLm1pbigxKSB9KSlcbiAgLmhhbmRsZXIoYXN5bmMgKHsgaW5wdXQgfSkgPT4ge1xuICAgIGNvbnN0IHsgYnJhbmNoSWQsIHVzZXJJZCB9ID0gYXdhaXQgcmVxdWlyZUJyYW5jaENvbnRleHQoKTtcbiAgICBhd2FpdCBtYXJrQXBwTm90aWZpY2F0aW9uUmVhZCh7XG4gICAgICBub3RpZmljYXRpb25JZDogaW5wdXQubm90aWZpY2F0aW9uSWQsXG4gICAgICB1c2VySWQsXG4gICAgICBicmFuY2hJZCxcbiAgICB9KTtcbiAgICByZXR1cm4geyBvazogdHJ1ZSB9O1xuICB9KTtcbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiaVRBZ0hhIn0=
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/absence-dashboard-card.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AbsenceDashboardSection",
    ()=>AbsenceDashboardSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clipboard-list.js [app-client] (ecmascript) <export default as ClipboardList>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$absence$2d$case$2d$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/absence-case-dialog.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$actions$2f$data$3a$bad9ea__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/lib/actions/data:bad9ea [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/react-client/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
function statusLabel(status, t) {
    if (status === "OPEN") return t("absence.open");
    if (status === "PENDING_REVIEW") return t("absence.pending");
    if (status === "ACCEPTED") return t("absence.accepted");
    if (status === "REJECTED") return t("absence.rejected");
    return status;
}
function CaseList(param) {
    let { title, description, rows, actionLabel, onOpen } = param;
    _s();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])("dashboard");
    if (rows.length === 0) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                        className: "flex items-center gap-2 text-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__["ClipboardList"], {
                                className: "h-4 w-4"
                            }, void 0, false, {
                                fileName: "[project]/components/absence-dashboard-card.tsx",
                                lineNumber: 52,
                                columnNumber: 11
                            }, this),
                            title
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/absence-dashboard-card.tsx",
                        lineNumber: 51,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardDescription"], {
                        children: description
                    }, void 0, false, {
                        fileName: "[project]/components/absence-dashboard-card.tsx",
                        lineNumber: 55,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/absence-dashboard-card.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                className: "space-y-2",
                children: rows.map((row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between gap-3 rounded-lg border px-3 py-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "min-w-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "truncate text-sm font-medium",
                                        children: row.contextLabel
                                    }, void 0, false, {
                                        fileName: "[project]/components/absence-dashboard-card.tsx",
                                        lineNumber: 64,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "truncate text-xs text-muted-foreground",
                                        children: row.personName
                                    }, void 0, false, {
                                        fileName: "[project]/components/absence-dashboard-card.tsx",
                                        lineNumber: 65,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/absence-dashboard-card.tsx",
                                lineNumber: 63,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex shrink-0 items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                        variant: "outline",
                                        children: statusLabel(row.status, t)
                                    }, void 0, false, {
                                        fileName: "[project]/components/absence-dashboard-card.tsx",
                                        lineNumber: 70,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        type: "button",
                                        size: "sm",
                                        variant: "outline",
                                        onClick: ()=>onOpen(row),
                                        children: actionLabel
                                    }, void 0, false, {
                                        fileName: "[project]/components/absence-dashboard-card.tsx",
                                        lineNumber: 71,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/absence-dashboard-card.tsx",
                                lineNumber: 69,
                                columnNumber: 13
                            }, this)
                        ]
                    }, row.id, true, {
                        fileName: "[project]/components/absence-dashboard-card.tsx",
                        lineNumber: 59,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/absence-dashboard-card.tsx",
                lineNumber: 57,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/absence-dashboard-card.tsx",
        lineNumber: 49,
        columnNumber: 5
    }, this);
}
_s(CaseList, "h6+q2O3NJKPY5uL0BIJGLIanww8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"]
    ];
});
_c = CaseList;
function AbsenceDashboardSection() {
    _s1();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])("dashboard");
    const [pending, setPending] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [canReview, setCanReview] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [dialog, setDialog] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    async function load() {
        const [data] = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$actions$2f$data$3a$bad9ea__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["getAbsenceDashboardAction"])();
        if (!data) return;
        setCanReview(data.canReview);
        setPending(data.pending);
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AbsenceDashboardSection.useEffect": ()=>{
            void load();
        }
    }["AbsenceDashboardSection.useEffect"], []);
    if (!canReview || pending.length === 0) {
        return null;
    }
    var _dialog_mode, _dialog_caseRow;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CaseList, {
                title: t("absence.review"),
                description: t("absence.reviewDesc"),
                rows: pending,
                actionLabel: t("absence.examine"),
                onOpen: (row)=>setDialog({
                        mode: "review",
                        caseRow: row
                    })
            }, void 0, false, {
                fileName: "[project]/components/absence-dashboard-card.tsx",
                lineNumber: 113,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$absence$2d$case$2d$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AbsenceCaseDialog"], {
                open: Boolean(dialog),
                onOpenChange: (open)=>{
                    if (!open) setDialog(null);
                },
                mode: (_dialog_mode = dialog === null || dialog === void 0 ? void 0 : dialog.mode) !== null && _dialog_mode !== void 0 ? _dialog_mode : "view",
                caseRow: (_dialog_caseRow = dialog === null || dialog === void 0 ? void 0 : dialog.caseRow) !== null && _dialog_caseRow !== void 0 ? _dialog_caseRow : null,
                onDone: ()=>void load()
            }, void 0, false, {
                fileName: "[project]/components/absence-dashboard-card.tsx",
                lineNumber: 120,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_s1(AbsenceDashboardSection, "hD4eYLxU1A9iBu6Cy4mlwwFwmEc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"]
    ];
});
_c1 = AbsenceDashboardSection;
var _c, _c1;
__turbopack_context__.k.register(_c, "CaseList");
__turbopack_context__.k.register(_c1, "AbsenceDashboardSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminDashboard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$branch$2d$page$2d$shell$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout/branch-page-shell.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$branch$2f$branch$2d$type$2d$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/branch/branch-type-badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$branch$2d$loading$2d$fallback$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/branch-loading-fallback.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/use-intl/dist/esm/development/react.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/react-client/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$data$3a$99fdd9__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/data:99fdd9 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$data$3a$736d5f__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/data:736d5f [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$people$2d$variant$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/people-variant.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-capabilities.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cycle.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$dashboard$2d$shortcuts$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-shortcuts.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$dashboard$2d$sections$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/dashboard-sections.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$absence$2d$dashboard$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/absence-dashboard-card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$events$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notification-events.ts [app-client] (ecmascript)");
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
;
;
;
;
const EMPTY_METRICS = {
    attendance: 0,
    attendanceCount: 0,
    successRate: 0,
    averageScore: 0,
    studentsCount: 0,
    passedCount: 0,
    satisfaction: 0,
    feedbackCount: 0,
    parentsCount: 0,
    responseRate: 0
};
function AdminDashboard() {
    var _stats_students, _stats_teachers, _stats_classes, _stats_students1, _stats_teachers1, _stats_classes1, _stats_students_change, _stats_students2, _stats_teachers_change, _stats_teachers2, _stats_classes_change, _stats_classes2, _stats_revenue, _stats_revenue1, _stats_revenue2;
    _s();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])("dashboard");
    const tPeopleAll = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])("people");
    const tReg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])("registration");
    const locale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocale"])();
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"])();
    const organizationId = params.organizationId;
    const branchId = params.branchId;
    /** null tant que la session n'a pas résolu le rôle — évite le flash « minimal ». */ const [variant, setVariant] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [canAccessFinance, setCanAccessFinance] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showMyPresence, setShowMyPresence] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [loadError, setLoadError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [reloadToken, setReloadToken] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [events, setEvents] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [showFeedback, setShowFeedback] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedRating, setSelectedRating] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [comment, setComment] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [metrics, setMetrics] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [cashier, setCashier] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [teacher, setTeacher] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [student, setStudent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [parent, setParent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [typebranchState, setTypebranchState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [educationSystemState, setEducationSystemState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [cyclesState, setCyclesState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    var _stats_typebranch, _ref;
    const typebranch = (_ref = (_stats_typebranch = stats === null || stats === void 0 ? void 0 : stats.typebranch) !== null && _stats_typebranch !== void 0 ? _stats_typebranch : typebranchState) !== null && _ref !== void 0 ? _ref : null;
    const educationSystem = educationSystemState;
    const peopleVariant = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$people$2d$variant$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPeopleVariant"])(typebranch);
    const peopleLabels = {
        student: tPeopleAll("".concat(peopleVariant, ".student")),
        studentPlural: tPeopleAll("".concat(peopleVariant, ".studentPlural")),
        studentLower: tPeopleAll("".concat(peopleVariant, ".studentLower")),
        studentPluralLower: tPeopleAll("".concat(peopleVariant, ".studentPluralLower")),
        teacherPlural: tPeopleAll("".concat(peopleVariant, ".teacherPlural"))
    };
    const capabilities = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getBranchCapabilities"])(typebranch);
    const rawClassPlural = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getClassDisplayLabelPlural"])(typebranch);
    const classLabelPlural = tReg("classLabelsPlural.".concat(rawClassPlural));
    var _ref1;
    const resolvedCycles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getBranchCycles"])({
        typebranch,
        cycles: ((_ref1 = cyclesState !== null && cyclesState !== void 0 ? cyclesState : stats === null || stats === void 0 ? void 0 : stats.cycles) !== null && _ref1 !== void 0 ? _ref1 : []).map((cycle)=>({
                cycle,
                isActive: true
            }))
    });
    const branchTypeLabel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatBranchCyclesLabel"])(resolvedCycles, {
        locale,
        typebranch,
        prefix: false
    });
    const showFinanceCapability = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usesFinanceForBranch"])(typebranch);
    const showParents = !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hidesParentManagement"])(typebranch);
    const showRevenue = canAccessFinance && variant === "directeur" && showFinanceCapability && Boolean(stats === null || stats === void 0 ? void 0 : stats.revenue);
    const ready = !loading && variant != null;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminDashboard.useEffect": ()=>{
            let cancelled = false;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$events$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["refreshNotificationBell"])();
            const load = {
                "AdminDashboard.useEffect.load": async ()=>{
                    setLoading(true);
                    setLoadError(null);
                    try {
                        var _this;
                        const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$data$3a$736d5f__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["getBranchDashboardData"])({
                            branchId,
                            organizationId
                        });
                        if (cancelled) return;
                        setVariant(data.variant);
                        setCanAccessFinance(Boolean(data.canAccessFinance));
                        setShowMyPresence(data.showMyPresence !== false);
                        var _data_typebranch;
                        setTypebranchState((_data_typebranch = data.typebranch) !== null && _data_typebranch !== void 0 ? _data_typebranch : null);
                        setEducationSystemState(typeof data.educationSystem === "string" ? data.educationSystem : null);
                        setCyclesState(Array.isArray(data.cycles) ? data.cycles : null);
                        setStats(data.stats && typeof data.stats === "object" ? data.stats : null);
                        setMetrics(data.metrics && typeof data.metrics === "object" ? data.metrics : null);
                        setEvents(Array.isArray(data.events) ? data.events : []);
                        var _data_cashier;
                        setCashier((_data_cashier = data.cashier) !== null && _data_cashier !== void 0 ? _data_cashier : null);
                        var _data_teacher;
                        setTeacher((_data_teacher = data.teacher) !== null && _data_teacher !== void 0 ? _data_teacher : null);
                        var _data_student;
                        setStudent((_data_student = data.student) !== null && _data_student !== void 0 ? _data_student : null);
                        var _data_parent;
                        setParent((_data_parent = data.parent) !== null && _data_parent !== void 0 ? _data_parent : null);
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notification$2d$events$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["refreshNotificationBell"])();
                        var _data_typebranch1;
                        const type = (_data_typebranch1 = data.typebranch) !== null && _data_typebranch1 !== void 0 ? _data_typebranch1 : (_this = data.stats) === null || _this === void 0 ? void 0 : _this.typebranch;
                        const feedback = data.feedbackStatus;
                        if (data.variant === "parent" && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hidesParentManagement"])(type) && (feedback === null || feedback === void 0 ? void 0 : feedback.showFeedbackPopup)) {
                            setShowFeedback(true);
                        } else {
                            setShowFeedback(false);
                        }
                    } catch (err) {
                        console.error(err);
                        if (!cancelled) {
                            setVariant(null);
                            setLoadError(err instanceof Error ? err.message : t("loadError"));
                        }
                    } finally{
                        if (!cancelled) setLoading(false);
                    }
                }
            }["AdminDashboard.useEffect.load"];
            void load();
            return ({
                "AdminDashboard.useEffect": ()=>{
                    cancelled = true;
                }
            })["AdminDashboard.useEffect"];
        }
    }["AdminDashboard.useEffect"], [
        branchId,
        organizationId,
        reloadToken,
        t
    ]);
    const quickActions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AdminDashboard.useMemo[quickActions]": ()=>{
            var _parent_children_, _parent_children_1;
            var _parent_children__id, _parent_children__id1, _student_studentId, _teacher_teacherId;
            return variant ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$dashboard$2d$shortcuts$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDashboardShortcuts"])(variant, {
                organizationId,
                branchId,
                studentPluralLower: peopleLabels.studentPluralLower,
                classLabelPlural,
                showFinance: showFinanceCapability && (variant === "directeur" && canAccessFinance || variant === "parent"),
                showMyPresence,
                parentFinance: variant === "parent" && (parent === null || parent === void 0 ? void 0 : parent.finance) ? {
                    totalDue: parent.finance.totalDue,
                    totalRemaining: parent.finance.totalRemaining,
                    currency: parent.finance.currency,
                    firstChildId: (_parent_children__id = (_parent_children_ = parent.children[0]) === null || _parent_children_ === void 0 ? void 0 : _parent_children_.id) !== null && _parent_children__id !== void 0 ? _parent_children__id : null
                } : variant === "parent" ? {
                    totalDue: 0,
                    totalRemaining: 0,
                    currency: "USD",
                    firstChildId: (_parent_children__id1 = parent === null || parent === void 0 ? void 0 : (_parent_children_1 = parent.children[0]) === null || _parent_children_1 === void 0 ? void 0 : _parent_children_1.id) !== null && _parent_children__id1 !== void 0 ? _parent_children__id1 : null
                } : null,
                studentProfileId: variant === "student" ? (_student_studentId = student === null || student === void 0 ? void 0 : student.studentId) !== null && _student_studentId !== void 0 ? _student_studentId : null : null,
                teacherProfileId: variant === "teacher" ? (_teacher_teacherId = teacher === null || teacher === void 0 ? void 0 : teacher.teacherId) !== null && _teacher_teacherId !== void 0 ? _teacher_teacherId : null : null
            }, {
                "AdminDashboard.useMemo[quickActions]": (key, values)=>t(key, values)
            }["AdminDashboard.useMemo[quickActions]"]) : [];
        }
    }["AdminDashboard.useMemo[quickActions]"], [
        variant,
        organizationId,
        branchId,
        peopleLabels.studentPluralLower,
        classLabelPlural,
        showFinanceCapability,
        canAccessFinance,
        showMyPresence,
        parent,
        student,
        teacher,
        t
    ]);
    var _stats_students_total;
    const studentTotal = (_stats_students_total = stats === null || stats === void 0 ? void 0 : (_stats_students = stats.students) === null || _stats_students === void 0 ? void 0 : _stats_students.total) !== null && _stats_students_total !== void 0 ? _stats_students_total : 0;
    var _stats_teachers_total;
    const teacherTotal = (_stats_teachers_total = stats === null || stats === void 0 ? void 0 : (_stats_teachers = stats.teachers) === null || _stats_teachers === void 0 ? void 0 : _stats_teachers.total) !== null && _stats_teachers_total !== void 0 ? _stats_teachers_total : 0;
    var _stats_classes_total;
    const classTotal = (_stats_classes_total = stats === null || stats === void 0 ? void 0 : (_stats_classes = stats.classes) === null || _stats_classes === void 0 ? void 0 : _stats_classes.total) !== null && _stats_classes_total !== void 0 ? _stats_classes_total : 0;
    var _stats_students_enrollmentRate;
    const enrollmentRate = (_stats_students_enrollmentRate = stats === null || stats === void 0 ? void 0 : (_stats_students1 = stats.students) === null || _stats_students1 === void 0 ? void 0 : _stats_students1.enrollmentRate) !== null && _stats_students_enrollmentRate !== void 0 ? _stats_students_enrollmentRate : 0;
    var _stats_teachers_activityRate;
    const teacherActivityRate = (_stats_teachers_activityRate = stats === null || stats === void 0 ? void 0 : (_stats_teachers1 = stats.teachers) === null || _stats_teachers1 === void 0 ? void 0 : _stats_teachers1.activityRate) !== null && _stats_teachers_activityRate !== void 0 ? _stats_teachers_activityRate : 0;
    var _stats_classes_occupancyRate;
    const classOccupancyRate = (_stats_classes_occupancyRate = stats === null || stats === void 0 ? void 0 : (_stats_classes1 = stats.classes) === null || _stats_classes1 === void 0 ? void 0 : _stats_classes1.occupancyRate) !== null && _stats_classes_occupancyRate !== void 0 ? _stats_classes_occupancyRate : 0;
    const overviewDescription = variant ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$dashboard$2d$shortcuts$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["overviewDescriptionForVariant"])(variant, branchTypeLabel, capabilities.isSchoolBranch, (key, values)=>t(key, values)) : t("loading");
    const showSchoolStats = variant === "directeur" || variant === "prefet" || variant === "directeur_etudes";
    const showPedagogyMetrics = showSchoolStats && metrics != null;
    const showEvents = ready && variant !== "parent";
    const showParentSatisfaction = ready && variant === "parent";
    const showParentAnnouncements = ready && variant === "parent";
    if (!ready) {
        if (loadError) {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex min-h-[40vh] flex-col items-center justify-center gap-4 px-4 text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-muted-foreground",
                        children: loadError
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                        lineNumber: 373,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90",
                        onClick: ()=>setReloadToken((n)=>n + 1),
                        children: t("retry")
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                        lineNumber: 374,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                lineNumber: 372,
                columnNumber: 9
            }, this);
        }
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$branch$2d$loading$2d$fallback$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BranchLoadingFallback"], {
            label: t("loading")
        }, void 0, false, {
            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
            lineNumber: 385,
            columnNumber: 7
        }, this);
    }
    var _student_name, _student_className, _student_schoolYear, _parent_children, _parent_satisfaction, _metrics_studentsCount, _parent_announcements;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            showFeedback && showParents && variant === "parent" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full max-w-md min-w-[320px] flex-shrink-0 rounded-2xl bg-card p-6 text-center shadow-xl",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "mb-5 text-lg font-bold",
                            children: t("feedback.title")
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                            lineNumber: 394,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-6 flex items-center justify-between gap-2",
                            children: [
                                {
                                    value: 1,
                                    icon: "😡"
                                },
                                {
                                    value: 2,
                                    icon: "😕"
                                },
                                {
                                    value: 3,
                                    icon: "😐"
                                },
                                {
                                    value: 4,
                                    icon: "😊"
                                },
                                {
                                    value: 5,
                                    icon: "😍"
                                }
                            ].map((e)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>setSelectedRating(e.value),
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("text-4xl transition-transform hover:scale-110 active:scale-95", selectedRating === e.value && "scale-110"),
                                    children: e.icon
                                }, e.value, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                                    lineNumber: 406,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                            lineNumber: 398,
                            columnNumber: 13
                        }, this),
                        selectedRating != null && selectedRating <= 2 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-4 text-left",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "text-sm font-medium text-destructive",
                                    children: t("feedback.explain")
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                                    lineNumber: 422,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                    value: comment,
                                    onChange: (e)=>setComment(e.target.value),
                                    className: "mt-2 w-full resize-none rounded-lg border p-3 text-sm focus:outline-none focus:ring-2 focus:ring-destructive/60",
                                    rows: 3,
                                    placeholder: t("feedback.placeholder")
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                                    lineNumber: 425,
                                    columnNumber: 17
                                }, this),
                                error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 text-xs text-destructive",
                                    children: error
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                                    lineNumber: 433,
                                    columnNumber: 19
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                            lineNumber: 421,
                            columnNumber: 15
                        }, this) : null,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            disabled: !selectedRating,
                            onClick: async ()=>{
                                if (!selectedRating) return;
                                if (selectedRating <= 2 && comment.trim().length < 5) {
                                    setError(t("feedback.needExplain"));
                                    return;
                                }
                                setError("");
                                const res = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$data$3a$99fdd9__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["createParentFeedback"])(selectedRating, selectedRating <= 2 ? comment : null);
                                if (res === null || res === void 0 ? void 0 : res.error) {
                                    setError(res.error);
                                    return;
                                }
                                if (res === null || res === void 0 ? void 0 : res.satisfaction) {
                                    setParent((prev)=>prev ? {
                                            ...prev,
                                            satisfaction: res.satisfaction
                                        } : {
                                            children: [],
                                            satisfaction: res.satisfaction
                                        });
                                } else {
                                    try {
                                        const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$data$3a$736d5f__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["getBranchDashboardData"])({
                                            branchId,
                                            organizationId
                                        });
                                        if (data.parent) setParent(data.parent);
                                    } catch (e) {
                                    // ignore refresh errors — avis déjà enregistré
                                    }
                                }
                                setShowFeedback(false);
                                setSelectedRating(null);
                                setComment("");
                                setError("");
                            },
                            className: "w-full rounded-xl bg-primary py-3 font-medium text-white disabled:opacity-50",
                            children: t("feedback.send")
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                            lineNumber: 438,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                    lineNumber: 393,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                lineNumber: 392,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$branch$2d$page$2d$shell$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BranchPageShell"], {
                title: t("title"),
                description: overviewDescription,
                badge: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "inline-flex flex-wrap items-center gap-1.5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$branch$2f$branch$2d$type$2d$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BranchTypeBadge"], {
                            typebranch: typebranch,
                            cycles: resolvedCycles
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                            lineNumber: 494,
                            columnNumber: 13
                        }, void 0),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$branch$2f$branch$2d$type$2d$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EducationSystemBadge"], {
                            educationSystem: educationSystem
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                            lineNumber: 498,
                            columnNumber: 13
                        }, void 0)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                    lineNumber: 493,
                    columnNumber: 11
                }, void 0),
                contentClassName: "space-y-4",
                children: [
                    showSchoolStats ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$dashboard$2d$sections$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SchoolStatsSection"], {
                        loading: loading,
                        studentLabel: studentTotal === 1 ? peopleLabels.student : peopleLabels.studentPlural,
                        teacherLabel: peopleLabels.teacherPlural,
                        classLabelPlural: classLabelPlural,
                        studentTotal: studentTotal,
                        teacherTotal: teacherTotal,
                        classTotal: classTotal,
                        enrollmentRate: enrollmentRate,
                        teacherActivityRate: teacherActivityRate,
                        classOccupancyRate: classOccupancyRate,
                        studentChange: stats === null || stats === void 0 ? void 0 : (_stats_students2 = stats.students) === null || _stats_students2 === void 0 ? void 0 : (_stats_students_change = _stats_students2.change) === null || _stats_students_change === void 0 ? void 0 : _stats_students_change.percentage,
                        teacherChange: stats === null || stats === void 0 ? void 0 : (_stats_teachers2 = stats.teachers) === null || _stats_teachers2 === void 0 ? void 0 : (_stats_teachers_change = _stats_teachers2.change) === null || _stats_teachers_change === void 0 ? void 0 : _stats_teachers_change.percentage,
                        classChange: stats === null || stats === void 0 ? void 0 : (_stats_classes2 = stats.classes) === null || _stats_classes2 === void 0 ? void 0 : (_stats_classes_change = _stats_classes2.change) === null || _stats_classes_change === void 0 ? void 0 : _stats_classes_change.percentage,
                        showRevenue: showRevenue,
                        revenueCurrent: stats === null || stats === void 0 ? void 0 : (_stats_revenue = stats.revenue) === null || _stats_revenue === void 0 ? void 0 : _stats_revenue.current,
                        revenueCurrency: stats === null || stats === void 0 ? void 0 : (_stats_revenue1 = stats.revenue) === null || _stats_revenue1 === void 0 ? void 0 : _stats_revenue1.currency,
                        revenueChange: stats === null || stats === void 0 ? void 0 : (_stats_revenue2 = stats.revenue) === null || _stats_revenue2 === void 0 ? void 0 : _stats_revenue2.percentageChange,
                        selectedRatePair: stats === null || stats === void 0 ? void 0 : stats.selectedRatePair,
                        baseCurrency: stats === null || stats === void 0 ? void 0 : stats.baseCurrency,
                        byCycle: stats === null || stats === void 0 ? void 0 : stats.byCycle
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                        lineNumber: 504,
                        columnNumber: 13
                    }, this) : null,
                    variant === "caissier" && cashier ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$dashboard$2d$sections$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CashierStatsSection"], {
                        loading: loading,
                        todayIncome: cashier.todayIncome,
                        todayCount: cashier.todayCount,
                        todayExpenses: cashier.todayExpenses,
                        netBalance: cashier.netBalance,
                        unpaidInvoices: cashier.unpaidInvoices,
                        currency: cashier.currency,
                        scopedToSelf: cashier.scopedToSelf
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                        lineNumber: 533,
                        columnNumber: 13
                    }, this) : null,
                    variant === "student" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$dashboard$2d$sections$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StudentIdentitySection"], {
                        loading: loading,
                        name: (_student_name = student === null || student === void 0 ? void 0 : student.name) !== null && _student_name !== void 0 ? _student_name : null,
                        className: (_student_className = student === null || student === void 0 ? void 0 : student.className) !== null && _student_className !== void 0 ? _student_className : null,
                        schoolYear: (_student_schoolYear = student === null || student === void 0 ? void 0 : student.schoolYear) !== null && _student_schoolYear !== void 0 ? _student_schoolYear : null,
                        studentLabel: peopleLabels.student
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                        lineNumber: 546,
                        columnNumber: 13
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$absence$2d$dashboard$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AbsenceDashboardSection"], {}, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                        lineNumber: 555,
                        columnNumber: 11
                    }, this),
                    variant === "parent" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid items-start gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(260px,0.9fr)]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$dashboard$2d$sections$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ParentChildrenSection"], {
                                loading: loading,
                                childProfiles: (_parent_children = parent === null || parent === void 0 ? void 0 : parent.children) !== null && _parent_children !== void 0 ? _parent_children : []
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                                lineNumber: 559,
                                columnNumber: 15
                            }, this),
                            showParentSatisfaction ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$dashboard$2d$sections$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ParentSatisfactionSection"], {
                                loading: loading,
                                satisfaction: (_parent_satisfaction = parent === null || parent === void 0 ? void 0 : parent.satisfaction) !== null && _parent_satisfaction !== void 0 ? _parent_satisfaction : null
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                                lineNumber: 564,
                                columnNumber: 17
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                        lineNumber: 558,
                        columnNumber: 13
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$dashboard$2d$sections$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ShortcutsSection"], {
                        actions: quickActions,
                        endSlot: showEvents && !showPedagogyMetrics ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$dashboard$2d$sections$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EventsSection"], {
                            branchTypeLabel: branchTypeLabel,
                            events: events
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                            lineNumber: 576,
                            columnNumber: 17
                        }, void 0) : null
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                        lineNumber: 572,
                        columnNumber: 11
                    }, this),
                    showPedagogyMetrics ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("grid gap-4", showEvents ? "md:grid-cols-2" : "md:grid-cols-1"),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$dashboard$2d$sections$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PedagogyMetricsSection"], {
                                branchTypeLabel: branchTypeLabel,
                                showParents: showParents,
                                metrics: metrics !== null && metrics !== void 0 ? metrics : EMPTY_METRICS,
                                studentsLabelLower: ((_metrics_studentsCount = metrics === null || metrics === void 0 ? void 0 : metrics.studentsCount) !== null && _metrics_studentsCount !== void 0 ? _metrics_studentsCount : 0) === 1 ? peopleLabels.studentLower : peopleLabels.studentPluralLower
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                                lineNumber: 591,
                                columnNumber: 15
                            }, this),
                            showEvents ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$dashboard$2d$sections$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EventsSection"], {
                                branchTypeLabel: branchTypeLabel,
                                events: events
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                                lineNumber: 603,
                                columnNumber: 17
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                        lineNumber: 585,
                        columnNumber: 13
                    }, this) : null,
                    showParentAnnouncements ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$dashboard$2d$sections$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ParentAnnouncementsSection"], {
                        loading: loading,
                        announcements: (_parent_announcements = parent === null || parent === void 0 ? void 0 : parent.announcements) !== null && _parent_announcements !== void 0 ? _parent_announcements : []
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                        lineNumber: 612,
                        columnNumber: 13
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx",
                lineNumber: 489,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_s(AdminDashboard, "B8RJZo5FQlNo5Iiglm90RRGQ2bw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocale"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"]
    ];
});
_c = AdminDashboard;
var _c;
__turbopack_context__.k.register(_c, "AdminDashboard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_8d540277._.js.map