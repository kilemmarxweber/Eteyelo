module.exports = [
"[project]/.next-internal/server/app/api/organizations/[organizationId]/messaging/unread-count/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

}),
"[project]/app/api/organizations/[organizationId]/messaging/unread-count/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/get-session-cached.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/require-organization-permission.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/messaging/messaging-service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
const dynamic = "force-dynamic";
async function GET(_request, { params }) {
    const { organizationId } = await params;
    if (!organizationId) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Organisation requise"
        }, {
            status: 400
        });
    }
    try {
        const enabled = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isOrganizationMessagingEnabled"])(organizationId);
        if (!enabled) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                count: 0
            });
        }
        const guard = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["guardOrganizationAccess"])(organizationId);
        if (!guard.ok) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: guard.message
            }, {
                status: 403
            });
        }
        const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getCachedSession"])();
        const userId = guard.context.userId;
        const member = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].member.findUnique({
            where: {
                organizationId_userId: {
                    organizationId,
                    userId
                }
            },
            select: {
                role: true,
                isArchived: true,
                user: {
                    select: {
                        banned: true
                    }
                }
            }
        });
        const org = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].organization.findUnique({
            where: {
                id: organizationId
            },
            select: {
                messagingEnabled: true
            }
        });
        const count = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$messaging$2f$messaging$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["countUnreadConversations"])({
            organizationId,
            actor: {
                userId,
                appRole: guard.context.appRole ?? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APP_ROLE"].USER,
                memberRole: member?.role ?? null,
                memberArchived: member?.isArchived ?? false,
                userBanned: member?.user.banned ?? false,
                sourceBranchId: session?.session?.activeBranchId ?? session?.branch?.id ?? null,
                messagingEnabled: org?.messagingEnabled !== false
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            count
        });
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Non autorisé"
        }, {
            status: 401
        });
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=_91c191b5._.js.map