module.exports = [
"[project]/app/admin/session-lock/restore-context.action.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

/* __next_internal_action_entry_do_not_use__ [{"4041b0ef9ea44d2002a2a8df4b2d14f47ad55d3320":"restoreSessionLockContextAction"},"",""] */ __turbopack_context__.s([
    "restoreSessionLockContextAction",
    ()=>restoreSessionLockContextAction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$set$2d$active$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/set-active-context.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/require-organization-permission.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$set$2d$active$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$set$2d$active$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
async function restoreSessionLockContextAction(params) {
    const { organizationId, branchId } = params;
    if (!organizationId) {
        return {
            ok: true
        };
    }
    const guard = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["guardOrganizationAccess"])(organizationId);
    if (!guard.ok) {
        return {
            ok: false,
            message: guard.message
        };
    }
    const requestHeaders = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["headers"])();
    const session = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["auth"].api.getSession({
        headers: requestHeaders
    });
    if (!session?.session?.id || !session.user?.id) {
        return {
            ok: false,
            message: "Session introuvable."
        };
    }
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$set$2d$active$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["setActiveOrganizationAndBranch"])({
            organizationId,
            branchId,
            userId: session.user.id,
            appRole: guard.context.appRole,
            sessionId: session.session.id,
            requestHeaders
        });
    } catch (error) {
        const message = error instanceof Error ? error.message : "Impossible de restaurer le contexte de session.";
        return {
            ok: false,
            message
        };
    }
    return {
        ok: true
    };
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    restoreSessionLockContextAction
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(restoreSessionLockContextAction, "4041b0ef9ea44d2002a2a8df4b2d14f47ad55d3320", null);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/app/admin/organizations/[organizationId]/activate-organization.action.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

/* __next_internal_action_entry_do_not_use__ [{"404bac91470af67f5218348e6a21ff74da2b7e5c9d":"activateOrganizationSessionAction"},"",""] */ __turbopack_context__.s([
    "activateOrganizationSessionAction",
    ()=>activateOrganizationSessionAction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/get-session-cached.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$set$2d$active$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/set-active-context.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/require-organization-permission.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$set$2d$active$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$set$2d$active$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
async function activateOrganizationSessionAction(organizationId) {
    const guard = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["guardOrganizationAccess"])(organizationId);
    if (!guard.ok) {
        return {
            ok: false,
            message: guard.message
        };
    }
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCachedSession"])();
    if (!session?.session?.id || !session.user?.id) {
        return {
            ok: false,
            message: "Session introuvable."
        };
    }
    // Déjà sur cette org : rien à écrire (évite un UPDATE session à chaque navigation).
    if (session.session.activeOrganizationId === organizationId) {
        return {
            ok: true,
            skipped: true
        };
    }
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$set$2d$active$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["setActiveOrganizationAndBranch"])({
        organizationId,
        branchId: session.session.activeBranchId,
        userId: session.user.id,
        appRole: guard.context.appRole,
        sessionId: session.session.id,
        requestHeaders: await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["headers"])()
    });
    return {
        ok: true
    };
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    activateOrganizationSessionAction
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(activateOrganizationSessionAction, "404bac91470af67f5218348e6a21ff74da2b7e5c9d", null);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/attendance/interface/Attendance.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "personnelAttendanceSchema",
    ()=>personnelAttendanceSchema,
    "studentAttendanceSchema",
    ()=>studentAttendanceSchema,
    "teacherAttendanceSchema",
    ()=>teacherAttendanceSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-rsc] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/client.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/enums.ts [app-rsc] (ecmascript)");
;
;
const studentAttendanceSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    sessionId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    studentId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    status: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].nativeEnum(__TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AttendanceStatus"]),
    remark: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    justification: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional()
});
const teacherAttendanceSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    teacherId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    teachingId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().nullable().optional(),
    date: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.date(),
    status: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].nativeEnum(__TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AttendanceStatus"]),
    remark: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional()
});
const personnelAttendanceSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    personnelId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    date: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.date(),
    checkIn: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.date().optional(),
    checkOut: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.date().optional(),
    status: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].nativeEnum(__TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AttendanceStatus"]),
    remark: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional()
});
}),
"[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/attendance/attendance.action.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

/* __next_internal_action_entry_do_not_use__ [{"002f2387a1c810466094bbf6e018d5b2a5c0f74fb2":"getCurrentBranch","00d7776199f46a412ad50c927e052ebfa8b24137c3":"autoMarkTeacherAbsent","401545537d6ba23e9c1ed50d04cf17c20233dadea7":"checkTeacherAttendanceNeeded","4031bba8a4230a03fd6a3da57e87d7e02f648948de":"generateTodaySessions","403758cae3b5ce3b8ce891f4db1d852f906e18414c":"getTeacherCurrentSession","407731d01c5523591ea5456acff838bfd2557bf038":"getTeacherCurrentSessions","407c52d10c3cab96978e6407606f1e88b7f36705f8":"getTodayTeachers","40a767e57df1e5c3d2091a4eff391b5b073e20810c":"getActiveSession","40f99e202d48a1eee0cf8a4b25381ef2ec315e5dfb":"getActiveTeachersNow","60b52739ea926b3947f2e0e75fc343f40bbe304a67":"getOrCreateSession","7f07cee2f17562c930bdf969e7f5893180d6859d71":"getAttendanceHistory","7f13f8de7b9cf43b22c6703e450ff3c82f1e4e4eef":"getPersonnelAttendanceReportContextAction","7f1758cf6a2bd10b18dfa75cd206e3e0b9ccf3b496":"markStudentAttendance","7f4494461541f5d48fbf8e8346be62f80f0224e706":"getAttendanceSessions","7f4698cd1778e056b594481e3341dbf2656b89e245":"getTeacherAttendanceReportAction","7f6e953ba445e5acdd076b9c42893dfcb961fc2174":"getPersonnelAttendanceReportAction","7f96fecf5337fa97be6a145fa2ba92b74561e8be99":"markTeacherAttendance","7fac92fc4b6b0de26a636947aed5c7b2904373f0db":"getStudentAttendanceReportContextAction","7face443add573994750e25972d7df74a1a279a131":"getStudentAttendanceReportAction","7faf15a06c70009b0a16b3b6f0b283dfd55cdd0b4b":"markPersonnelAttendance","7fbe9266cac008cefb81bfee5d958d862e5efbbb02":"getAttendanceSessionById","7fe339240018778fb63fb795d16a90875c0a5b6e0f":"getTeacherAttendanceReportContextAction"},"",""] */ __turbopack_context__.s([
    "autoMarkTeacherAbsent",
    ()=>autoMarkTeacherAbsent,
    "checkTeacherAttendanceNeeded",
    ()=>checkTeacherAttendanceNeeded,
    "generateTodaySessions",
    ()=>generateTodaySessions,
    "getActiveSession",
    ()=>getActiveSession,
    "getActiveTeachersNow",
    ()=>getActiveTeachersNow,
    "getAttendanceHistory",
    ()=>getAttendanceHistory,
    "getAttendanceSessionById",
    ()=>getAttendanceSessionById,
    "getAttendanceSessions",
    ()=>getAttendanceSessions,
    "getCurrentBranch",
    ()=>getCurrentBranch,
    "getOrCreateSession",
    ()=>getOrCreateSession,
    "getPersonnelAttendanceReportAction",
    ()=>getPersonnelAttendanceReportAction,
    "getPersonnelAttendanceReportContextAction",
    ()=>getPersonnelAttendanceReportContextAction,
    "getStudentAttendanceReportAction",
    ()=>getStudentAttendanceReportAction,
    "getStudentAttendanceReportContextAction",
    ()=>getStudentAttendanceReportContextAction,
    "getTeacherAttendanceReportAction",
    ()=>getTeacherAttendanceReportAction,
    "getTeacherAttendanceReportContextAction",
    ()=>getTeacherAttendanceReportContextAction,
    "getTeacherCurrentSession",
    ()=>getTeacherCurrentSession,
    "getTeacherCurrentSessions",
    ()=>getTeacherCurrentSessions,
    "getTodayTeachers",
    ()=>getTodayTeachers,
    "markPersonnelAttendance",
    ()=>markPersonnelAttendance,
    "markStudentAttendance",
    ()=>markStudentAttendance,
    "markTeacherAttendance",
    ()=>markTeacherAttendance
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/get-session-cached.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)"); // Assumes Prisma client is in lib/prisma
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/zsa.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/client.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/enums.ts [app-rsc] (ecmascript)");
//const Dayj = ...Day, 0:"Dimanche"
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/timezone.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-rsc] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$attendance$2f$interface$2f$Attendance$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/attendance/interface/Attendance.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/require-branch-context.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/data-scope.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$geo$2e$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/attendance-geo.server.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/attendance-teacher-session.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/attendance-absence.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$resolve$2d$school$2d$branding$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/reports/resolve-school-branding.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$geo$2d$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/attendance-geo-schema.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-closed-days.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$geo$2e$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$geo$2e$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
;
;
;
/** Fenêtre par défaut pour l'historique présences (évite un full scan). */ const ATTENDANCE_HISTORY_DAYS = 90;
const attendanceMemberUserSelect = {
    select: {
        name: true,
        prenom: true,
        postnom: true
    }
};
const attendancePersonInclude = {
    branchMember: {
        include: {
            member: {
                include: {
                    user: attendanceMemberUserSelect
                }
            }
        }
    }
};
const attendanceTeachingSessionInclude = {
    include: {
        teaching: {
            include: {
                cours: {
                    select: {
                        nameCours: true
                    }
                },
                classe: {
                    select: {
                        nameClasse: true,
                        codeClasse: true
                    }
                }
            }
        }
    }
};
async function getCurrentBranch() {
    const { branchId, organizationId, userId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    return {
        branchId,
        organizationId,
        userId
    };
}
const getAttendanceSessions = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].handler(async ()=>{
    const { branchId, session, userId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    await autoCloseSessions(branchId);
    void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["signalEndedAbsencesForBranchDebounced"])(branchId).catch((error)=>{
        console.error("[getAttendanceSessions] absence signal", error);
    });
    const teacherScope = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getTeacherAttendanceReadScope"])({
        session,
        userId,
        branchId
    });
    const sessions = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findMany({
        where: {
            branchId,
            ...teacherScope ? {
                teachingId: {
                    in: teacherScope.teachingIds
                }
            } : {}
        },
        include: {
            teaching: {
                include: {
                    classe: {
                        select: {
                            nameClasse: true
                        }
                    },
                    cours: {
                        select: {
                            nameCours: true
                        }
                    },
                    teacher: {
                        include: {
                            branchMember: {
                                include: {
                                    member: {
                                        include: {
                                            user: attendanceMemberUserSelect
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            },
            attendances: {
                select: {
                    studentId: true,
                    status: true,
                    remark: true
                }
            }
        },
        orderBy: {
            date: "desc"
        },
        take: 200
    });
    return sessions.map((s)=>({
            id: s.id,
            date: s.date.toISOString(),
            isClosed: s.isClosed,
            type: "Teacher",
            teaching: {
                classe: s.teaching?.classe ? {
                    nameClasse: s.teaching.classe.nameClasse
                } : undefined,
                teacheur: s.teaching?.teacher?.branchMember?.member?.user ? {
                    nom: s.teaching.teacher.branchMember.member.user.name,
                    postnom: s.teaching.teacher.branchMember.member.user.postnom,
                    prenom: s.teaching.teacher.branchMember.member.user.prenom
                } : undefined,
                cours: s.teaching?.cours ? {
                    nameCours: s.teaching.cours.nameCours
                } : undefined
            },
            attendances: s.attendances
        }));
});
const getAttendanceHistory = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].handler(async ()=>{
    const { branchId, session, userId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    const teacherScope = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getTeacherAttendanceReadScope"])({
        session,
        userId,
        branchId
    });
    const historySince = new Date();
    historySince.setDate(historySince.getDate() - ATTENDANCE_HISTORY_DAYS);
    const [teachers, students, personnels] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacherAttendance.findMany({
            where: {
                branchId,
                date: {
                    gte: historySince
                },
                ...teacherScope ? {
                    teacherId: teacherScope.teacherId
                } : {}
            },
            include: {
                teacher: {
                    include: attendancePersonInclude
                },
                session: attendanceTeachingSessionInclude
            },
            orderBy: {
                date: "desc"
            },
            take: 500
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].studentAttendance.findMany({
            where: {
                branchId,
                recordedAt: {
                    gte: historySince
                },
                ...teacherScope ? {
                    session: {
                        teachingId: {
                            in: teacherScope.teachingIds
                        }
                    }
                } : {}
            },
            include: {
                student: {
                    include: attendancePersonInclude
                },
                session: attendanceTeachingSessionInclude
            },
            orderBy: {
                recordedAt: "desc"
            },
            take: 500
        }),
        teacherScope ? Promise.resolve([]) : __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].personnelAttendance.findMany({
            where: {
                branchId,
                date: {
                    gte: historySince
                }
            },
            include: {
                personnel: {
                    include: attendancePersonInclude
                }
            },
            orderBy: {
                date: "desc"
            },
            take: 500
        })
    ]);
    return [
        ...teachers.map((t)=>{
            const user = t.teacher?.branchMember?.member?.user;
            return {
                id: t.id,
                type: "Teacher",
                date: t.date,
                status: t.status,
                nom: user ? `${user.name} ${user.prenom ?? ""}` : "",
                cours: t.session.teaching?.cours?.nameCours ?? "-",
                classe: t.session.teaching?.classe?.nameClasse?.trim() || t.session.teaching?.classe?.codeClasse || "-",
                startTime: t.session?.startTime,
                endTime: t.session?.endTime,
                isClosed: t.session?.isClosed ?? null
            };
        }),
        ...students.map((s)=>{
            const user = s.student?.branchMember?.member?.user;
            return {
                id: s.id,
                type: "Student",
                date: s.recordedAt,
                status: s.status,
                nom: user ? `${user.name} ${user.prenom ?? ""}` : "",
                cours: s.session.teaching?.cours?.nameCours ?? "-",
                classe: s.session.teaching?.classe?.nameClasse?.trim() || s.session.teaching?.classe?.codeClasse || "-",
                startTime: "-",
                endTime: "-",
                isClosed: null
            };
        }),
        ...personnels.map((p)=>{
            const user = p.personnel?.branchMember?.member?.user;
            return {
                id: p.id,
                type: "Personnel",
                date: p.date,
                status: p.status,
                nom: user ? `${user.name} ${user.prenom ?? ""}` : "",
                cours: "-",
                classe: "-",
                startTime: "-",
                endTime: "-",
                isClosed: null
            };
        })
    ];
});
async function autoCloseSessions(branchId) {
    const now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])();
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.updateMany({
        where: {
            branchId,
            isClosed: false,
            endTime: {
                lte: now
            }
        },
        data: {
            isClosed: true,
            closedAt: now
        }
    });
}
async function generateTodaySessions(branchId) {
    const now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])();
    const day = [
        "Dimanche",
        "Lundi",
        "Mardi",
        "Mercredi",
        "Jeudi",
        "Vendredi",
        "Samedi"
    ][(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getParisWeekday"])(now)];
    const schedules = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].schedule.findMany({
        where: {
            teaching: {
                branchId
            }
        },
        include: {
            teaching: true
        }
    });
    const sessionDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    for (const s of schedules){
        if (s.day !== day) continue;
        if (!s.teachingId || !s.teaching) continue;
        const start = new Date(s.hour);
        const end = new Date(start.getTime() + 60 * 60 * 1000);
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.upsert({
            where: {
                teachingId_date_startTime: {
                    teachingId: s.teachingId,
                    date: sessionDate,
                    startTime: s.hour
                }
            },
            update: {},
            create: {
                teachingId: s.teachingId,
                branchId,
                date: sessionDate,
                startTime: s.hour,
                endTime: end,
                schoolYearId: s.teaching.schoolYearId
            }
        });
    }
}
const getAttendanceSessionById = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string()
})).handler(async ({ input })=>{
    const { branchId, session, userId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    const teacherScope = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getTeacherAttendanceReadScope"])({
        session,
        userId,
        branchId
    });
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findFirst({
        where: {
            id: input.id,
            branchId,
            ...teacherScope ? {
                teachingId: {
                    in: teacherScope.teachingIds
                }
            } : {}
        },
        include: {
            teaching: {
                include: {
                    classe: {
                        include: {
                            classEnrollment: {
                                where: {
                                    branchId
                                },
                                include: {
                                    student: {
                                        select: {
                                            id: true,
                                            branchMember: {
                                                include: {
                                                    member: {
                                                        include: {
                                                            user: attendanceMemberUserSelect
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    },
                    cours: {
                        select: {
                            nameCours: true
                        }
                    },
                    teacher: {
                        include: {
                            branchMember: {
                                include: {
                                    member: {
                                        include: {
                                            user: attendanceMemberUserSelect
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            },
            attendances: {
                select: {
                    studentId: true,
                    status: true,
                    remark: true
                }
            }
        }
    });
});
const markStudentAttendance = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    studentId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    sessionId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    status: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        "PRESENT",
        "ABSENT",
        "LATE",
        "EXCUSED"
    ]),
    remark: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    latitude: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$geo$2d$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["attendanceGeoCoordsSchema"].shape.latitude,
    longitude: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$geo$2d$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["attendanceGeoCoordsSchema"].shape.longitude,
    accuracy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$geo$2d$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["attendanceGeoCoordsSchema"].shape.accuracy
})).handler(async ({ input })=>{
    const { branchId, organizationId, session, userId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$geo$2e$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["assertWithinBranchAttendanceRadius"])({
        branchId,
        latitude: input.latitude,
        longitude: input.longitude,
        accuracy: input.accuracy
    });
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["assertStudentAttendanceWriteAccess"])({
        session,
        userId,
        branchId,
        sessionId: input.sessionId,
        studentId: input.studentId
    });
    const [attendanceSession, student] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findFirst({
            where: {
                id: input.sessionId,
                branchId
            },
            select: {
                id: true
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].student.findFirst({
            where: {
                id: input.studentId,
                branchMember: {
                    branchId
                }
            },
            select: {
                id: true
            }
        })
    ]);
    if (!attendanceSession || !student) {
        throw new Error("Presence eleve impossible dans cette branche");
    }
    const attendance = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].studentAttendance.upsert({
        where: {
            branchId_sessionId_studentId: {
                studentId: input.studentId,
                sessionId: input.sessionId,
                branchId
            }
        },
        update: {
            status: input.status,
            remark: input.remark,
            ...input.status === "PRESENT" || input.status === "LATE" ? {
                checkIn: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()
            } : {}
        },
        create: {
            studentId: input.studentId,
            sessionId: input.sessionId,
            status: input.status,
            remark: input.remark,
            branchId,
            ...input.status === "PRESENT" || input.status === "LATE" ? {
                checkIn: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])()
            } : {}
        }
    });
    void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["afterStudentAttendanceWrite"])({
        branchId,
        organizationId,
        studentId: input.studentId,
        sessionId: input.sessionId,
        attendanceId: attendance.id,
        status: input.status,
        checkIn: attendance.checkIn
    }).catch((error)=>{
        console.error("[markStudentAttendance] absence sync", error);
    });
    return attendance;
});
async function getTeacherCurrentSession(teacherId) {
    const { branchId } = await getCurrentBranch();
    const teacher = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacher.findFirst({
        where: {
            id: teacherId,
            branchMember: {
                branchId
            }
        },
        include: {
            branchMember: {
                include: {
                    member: {
                        include: {
                            user: true
                        }
                    }
                }
            },
            teaching: {
                where: {
                    branchId
                },
                include: {
                    Schedule: {
                        where: {
                            branchMember: {
                                branchId
                            }
                        }
                    }
                }
            }
        }
    });
    if (!teacher) return null;
    for (const teaching of teacher.teaching){
        for (const schedule of teaching.Schedule){
            const session = await getOrCreateSession(teaching.id, schedule.id);
            if (session) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findFirst({
                    where: {
                        id: session.id,
                        branchId
                    },
                    include: {
                        attendances: {
                            include: {
                                student: {
                                    include: {
                                        branchMember: {
                                            include: {
                                                member: {
                                                    include: {
                                                        user: true
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        },
                        teaching: {
                            include: {
                                classe: {
                                    include: {
                                        classEnrollment: {
                                            where: {
                                                branchId
                                            },
                                            include: {
                                                student: {
                                                    include: {
                                                        branchMember: {
                                                            include: {
                                                                member: {
                                                                    include: {
                                                                        user: true
                                                                    }
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                },
                                cours: true
                            }
                        }
                    }
                });
            }
        }
    }
    return null;
}
const markTeacherAttendance = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    teacherId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    sessionId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    status: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        "PRESENT",
        "ABSENT",
        "LATE"
    ]),
    latitude: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$geo$2d$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["attendanceGeoCoordsSchema"].shape.latitude,
    longitude: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$geo$2d$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["attendanceGeoCoordsSchema"].shape.longitude,
    accuracy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$geo$2d$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["attendanceGeoCoordsSchema"].shape.accuracy
})).handler(async ({ input })=>{
    const { branchId, organizationId, session, userId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$geo$2e$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["assertWithinBranchAttendanceRadius"])({
        branchId,
        latitude: input.latitude,
        longitude: input.longitude,
        accuracy: input.accuracy
    });
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["assertTeacherAttendanceWriteAccess"])({
        session,
        userId,
        branchId,
        sessionId: input.sessionId,
        teacherId: input.teacherId
    });
    const [attendanceSession, teacher] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findFirst({
            where: {
                id: input.sessionId,
                branchId
            },
            select: {
                id: true,
                startTime: true
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacher.findFirst({
            where: {
                id: input.teacherId,
                branchMember: {
                    branchId
                }
            },
            select: {
                id: true
            }
        })
    ]);
    if (!attendanceSession || !teacher) {
        throw new Error("Presence enseignant impossible dans cette branche");
    }
    const now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])();
    const pointageStart = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getTeacherPointageStart"])(input.teacherId, branchId, attendanceSession.startTime, now);
    const status = input.status === "ABSENT" ? input.status : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveCheckInStatus"])(pointageStart, now);
    const attendance = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacherAttendance.upsert({
        where: {
            teacherId_sessionId_branchId: {
                teacherId: input.teacherId,
                sessionId: input.sessionId,
                branchId
            }
        },
        update: {
            status,
            checkIn: status === "ABSENT" ? undefined : now
        },
        create: {
            teacherId: input.teacherId,
            sessionId: input.sessionId,
            status,
            date: now,
            checkIn: status === "ABSENT" ? undefined : now,
            branchId
        }
    });
    void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["afterTeacherAttendanceWrite"])({
        branchId,
        organizationId,
        teacherId: input.teacherId,
        sessionId: input.sessionId,
        attendanceId: attendance.id,
        status,
        checkIn: attendance.checkIn
    }).catch((error)=>{
        console.error("[markTeacherAttendance] absence sync", error);
    });
    return attendance;
});
async function getActiveSession(teachingId) {
    const { branchId } = await getCurrentBranch();
    const now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])();
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findFirst({
        where: {
            teachingId,
            branchId,
            isClosed: false,
            startTime: {
                lte: now
            },
            endTime: {
                gte: now
            }
        }
    });
}
async function getOrCreateSession(teachingId, scheduleId) {
    const { branchId } = await getCurrentBranch();
    const courseDurationMinutes = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBranchCourseDurationMinutes"])(branchId);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getOrCreateTeacherAttendanceSession"])(teachingId, scheduleId, branchId, courseDurationMinutes);
}
async function autoMarkTeacherAbsent() {
    const { branchId } = await getCurrentBranch();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["signalEndedAbsencesForBranchDebounced"])(branchId);
}
const markPersonnelAttendance = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$attendance$2f$interface$2f$Attendance$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["personnelAttendanceSchema"]).handler(async ({ input })=>{
    const { branchId, organizationId, session, userId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    const isManager = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canManageOrganization"])(session);
    const myPersonnelId = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getPersonnelIdForUser"])(userId, branchId);
    if (!isManager && myPersonnelId !== input.personnelId) {
        throw new Error("Vous ne pouvez pointer que votre propre présence.");
    }
    const personnel = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].personnel.findFirst({
        where: {
            id: input.personnelId,
            branchMember: {
                branchId
            }
        },
        select: {
            id: true
        }
    });
    if (!personnel) {
        throw new Error("Presence personnel impossible dans cette branche");
    }
    const attendance = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].personnelAttendance.upsert({
        where: {
            personnelId_date_branchId: {
                personnelId: input.personnelId,
                date: input.date,
                branchId
            }
        },
        update: {
            status: input.status,
            remark: input.remark,
            checkIn: input.checkIn,
            checkOut: input.checkOut
        },
        create: {
            ...input,
            branchId
        }
    });
    void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$absence$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["afterPersonnelAttendanceWrite"])({
        branchId,
        organizationId,
        personnelId: input.personnelId,
        attendanceId: attendance.id,
        date: input.date,
        status: input.status,
        checkIn: attendance.checkIn
    }).catch((error)=>{
        console.error("[markPersonnelAttendance] absence sync", error);
    });
    return attendance;
});
function getDayEnum(date = new Date()) {
    const days = [
        "Dimanche",
        "Lundi",
        "Mardi",
        "Mercredi",
        "Jeudi",
        "Vendredi",
        "Samedi"
    ];
    return days[date.getDay()];
}
async function getTodayTeachers(search) {
    const { branchId } = await getCurrentBranch();
    const day = getDayEnum(new Date());
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacher.findMany({
        where: {
            branchMember: {
                branchId,
                ...search ? {
                    member: {
                        user: {
                            name: {
                                contains: search,
                                mode: "insensitive"
                            }
                        }
                    }
                } : {}
            },
            teaching: {
                some: {
                    OR: [
                        {
                            branchId
                        },
                        {
                            branchId: null
                        }
                    ],
                    Schedule: {
                        some: {
                            day: day
                        }
                    }
                }
            }
        },
        include: {
            branchMember: {
                include: {
                    member: {
                        include: {
                            user: true
                        }
                    }
                }
            },
            teaching: {
                include: {
                    classe: true,
                    cours: true,
                    Schedule: true
                }
            }
        }
    });
}
async function getActiveTeachersNow(search) {
    const { branchId } = await getCurrentBranch();
    const courseDurationMinutes = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBranchCourseDurationMinutes"])(branchId);
    const teachers = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacher.findMany({
        where: {
            branchMember: {
                branchId,
                ...search ? {
                    member: {
                        user: {
                            name: {
                                contains: search,
                                mode: "insensitive"
                            }
                        }
                    }
                } : {}
            }
        },
        include: {
            branchMember: {
                include: {
                    member: {
                        include: {
                            user: true
                        }
                    }
                }
            }
        }
    });
    const results = [];
    for (const teacher of teachers){
        const candidates = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["listTeacherScheduleCandidates"])(teacher.id, branchId);
        let activeSession = null;
        for (const candidate of candidates){
            const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getOrCreateTeacherAttendanceSession"])(candidate.teachingId, candidate.scheduleId, branchId, courseDurationMinutes);
            if (session) {
                activeSession = session;
                break;
            }
        }
        if (!activeSession) continue;
        const user = teacher.branchMember?.member?.user;
        results.push({
            id: teacher.id,
            user: {
                name: user?.name
            },
            activeSession: {
                id: activeSession.id
            }
        });
    }
    return results;
}
async function getTeacherCurrentSessions(teacherId) {
    const { branchId } = await getCurrentBranch();
    const now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowLocal"])();
    const current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toMinutes"])(now);
    const dayMap = {
        0: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Dimanche,
        1: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Lundi,
        2: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Mardi,
        3: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Mercredi,
        4: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Jeudi,
        5: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Vendredi,
        6: __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Samedi
    };
    const today = dayMap[(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getParisWeekday"])(now)];
    const teacher = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacher.findFirst({
        where: {
            id: teacherId,
            branchMember: {
                branchId
            }
        },
        // Seuls les créneaux du jour servent ici ; les élèves sont chargés plus bas
        // uniquement pour les sessions actives (pas pour toutes les classes).
        select: {
            teaching: {
                where: {
                    OR: [
                        {
                            branchId
                        },
                        {
                            branchId: null,
                            classe: {
                                branchId
                            }
                        }
                    ]
                },
                select: {
                    id: true,
                    Schedule: {
                        where: {
                            day: today
                        },
                        select: {
                            id: true,
                            hour: true
                        }
                    }
                }
            }
        }
    });
    if (!teacher) return [];
    const sessions = [];
    for (const teaching of teacher.teaching){
        for (const schedule of teaching.Schedule){
            if (!schedule.hour) continue;
            const start = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["scheduleHourToMinutes"])(schedule.hour);
            const isActive = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isTeacherCheckInWindow"])(current, start);
            if (!isActive) continue;
            const session = await getOrCreateSession(teaching.id, schedule.id);
            if (!session) continue;
            const fullSession = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].attendanceSession.findFirst({
                where: {
                    id: session.id,
                    branchId
                },
                include: {
                    attendances: {
                        where: {
                            branchId
                        }
                    },
                    teaching: {
                        include: {
                            cours: true,
                            classe: {
                                include: {
                                    classEnrollment: {
                                        where: {
                                            branchId
                                        },
                                        include: {
                                            student: {
                                                include: {
                                                    branchMember: {
                                                        include: {
                                                            member: {
                                                                include: {
                                                                    user: true
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            });
            if (fullSession) {
                sessions.push(fullSession);
            }
        }
    }
    return sessions;
}
async function checkTeacherAttendanceNeeded({ organizationId, branchId }) {
    try {
        const requestHeaders = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["headers"])();
        const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCachedSession"])();
        const userId = session?.user?.id;
        if (!userId) return null;
        const branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findFirst({
            where: {
                id: branchId,
                organizationId
            },
            select: {
                id: true,
                name: true,
                latitude: true,
                longitude: true,
                attendanceRadius: true
            }
        });
        if (!branch) return null;
        const teacher = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacher.findFirst({
            where: {
                branchMember: {
                    branchId,
                    member: {
                        userId
                    }
                }
            },
            select: {
                id: true
            }
        });
        if (!teacher) return null;
        if (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["teacherUsesDayLevelPunch"])(teacher.id, branchId)) {
            const today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["startOfTodayParis"])();
            const already = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacherAttendance.findFirst({
                where: {
                    branchId,
                    teacherId: teacher.id,
                    date: today,
                    checkIn: {
                        not: null
                    }
                },
                select: {
                    id: true
                }
            });
            if (already) return null;
            const attendanceSession = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["findTeacherDayArrivalSession"])(teacher.id, branchId);
            if (!attendanceSession) return null;
            const teaching = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teaching.findFirst({
                where: {
                    id: attendanceSession.teachingId
                },
                include: {
                    cours: {
                        select: {
                            nameCours: true
                        }
                    },
                    classe: {
                        select: {
                            nameClasse: true,
                            codeClasse: true
                        }
                    }
                }
            });
            return {
                teacherId: teacher.id,
                teachingId: attendanceSession.teachingId,
                sessionId: attendanceSession.id,
                cours: teaching?.cours?.nameCours ?? null,
                classe: teaching?.classe?.nameClasse ?? teaching?.classe?.codeClasse ?? null,
                branch
            };
        }
        const courseDurationMinutes = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBranchCourseDurationMinutes"])(branchId);
        const candidates = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["listTeacherScheduleCandidates"])(teacher.id, branchId);
        for (const candidate of candidates){
            const attendanceSession = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attendance$2d$teacher$2d$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getOrCreateTeacherAttendanceSession"])(candidate.teachingId, candidate.scheduleId, branchId, courseDurationMinutes);
            if (!attendanceSession) continue;
            const alreadyMarked = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacherAttendance.findUnique({
                where: {
                    teacherId_sessionId_branchId: {
                        teacherId: teacher.id,
                        sessionId: attendanceSession.id,
                        branchId
                    }
                },
                select: {
                    id: true
                }
            });
            if (alreadyMarked) continue;
            const teaching = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teaching.findFirst({
                where: {
                    id: candidate.teachingId
                },
                include: {
                    cours: {
                        select: {
                            nameCours: true
                        }
                    },
                    classe: {
                        select: {
                            nameClasse: true,
                            codeClasse: true
                        }
                    }
                }
            });
            return {
                teacherId: teacher.id,
                teachingId: candidate.teachingId,
                sessionId: attendanceSession.id,
                cours: teaching?.cours?.nameCours ?? null,
                classe: teaching?.classe?.nameClasse ?? teaching?.classe?.codeClasse ?? null,
                branch
            };
        }
        return null;
    } catch (error) {
        console.error("checkTeacherAttendanceNeeded error:", error);
        return null;
    }
}
function emptyAttendanceCounts() {
    return {
        present: 0,
        absent: 0,
        late: 0,
        excused: 0,
        total: 0
    };
}
function reportStatusFromCheckIn(stored, checkIn, start) {
    if (stored === "EXCUSED" || stored === "ABSENT") return stored;
    if (!checkIn || !start) return stored;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveCheckInStatus"])(start, checkIn);
}
function bumpAttendanceStatus(counts, status) {
    counts.total += 1;
    switch(status){
        case "PRESENT":
            counts.present += 1;
            break;
        case "ABSENT":
            counts.absent += 1;
            break;
        case "LATE":
            counts.late += 1;
            break;
        case "EXCUSED":
            counts.excused += 1;
            break;
        default:
            break;
    }
}
function formatAttendanceStudentName(user) {
    if (!user) return "-";
    return [
        user.name,
        user.postnom,
        user.prenom
    ].filter(Boolean).join(" ").trim() || "-";
}
const getStudentAttendanceReportContextAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].handler(async ()=>{
    const { branchId, organizationId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    const branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findFirst({
        where: {
            id: branchId,
            organizationId
        },
        select: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$resolve$2d$school$2d$branding$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["schoolReportBranchSelect"]
    });
    if (!branch) {
        throw new Error("Contexte introuvable.");
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$resolve$2d$school$2d$branding$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buildLocalizedSchoolReportContext"])(branch);
});
const getStudentAttendanceReportAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    startDate: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.date(),
    endDate: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.date(),
    classeId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional().nullable()
})).handler(async ({ input })=>{
    const { branchId, organizationId, session, userId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    const start = new Date(input.startDate);
    start.setHours(0, 0, 0, 0);
    const end = new Date(input.endDate);
    end.setHours(23, 59, 59, 999);
    if (end < start) {
        throw new Error("La date de fin doit être postérieure à la date de début.");
    }
    const classeId = input.classeId?.trim() || null;
    let classeName = null;
    const teacherScope = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getTeacherAttendanceReadScope"])({
        session,
        userId,
        branchId
    });
    if (classeId) {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["assertClassRosterAccess"])({
            session,
            userId,
            branchId,
            classId: classeId
        });
        const classe = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].classe.findFirst({
            where: {
                id: classeId,
                branchId,
                branch: {
                    organizationId
                }
            },
            select: {
                id: true,
                nameClasse: true,
                codeClasse: true
            }
        });
        if (!classe) {
            throw new Error("Classe introuvable pour cette branche.");
        }
        classeName = classe.nameClasse?.trim() || classe.codeClasse?.trim() || "Classe";
    }
    const records = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].studentAttendance.findMany({
        where: {
            branchId,
            session: {
                date: {
                    gte: start,
                    lte: end
                },
                ...classeId ? {
                    teaching: {
                        classeId
                    }
                } : teacherScope ? {
                    teachingId: {
                        in: teacherScope.teachingIds
                    }
                } : {}
            }
        },
        include: {
            student: {
                include: {
                    branchMember: {
                        include: {
                            member: {
                                include: {
                                    user: true
                                }
                            }
                        }
                    }
                }
            },
            session: {
                include: {
                    teaching: {
                        include: {
                            classe: {
                                select: {
                                    id: true,
                                    nameClasse: true,
                                    codeClasse: true
                                }
                            }
                        }
                    }
                }
            }
        },
        orderBy: [
            {
                recordedAt: "asc"
            }
        ]
    });
    const summary = emptyAttendanceCounts();
    const byStudent = new Map();
    for (const record of records){
        const status = reportStatusFromCheckIn(record.status, record.checkIn, record.session.startTime);
        bumpAttendanceStatus(summary, status);
        const user = record.student?.branchMember?.member?.user ?? null;
        const classe = record.session?.teaching?.classe;
        const rowClasseName = classe?.nameClasse?.trim() || classe?.codeClasse?.trim() || classeName || "-";
        let entry = byStudent.get(record.studentId);
        if (!entry) {
            entry = {
                studentId: record.studentId,
                studentName: formatAttendanceStudentName(user),
                classeName: rowClasseName,
                present: 0,
                absent: 0,
                late: 0,
                excused: 0,
                total: 0
            };
            byStudent.set(record.studentId, entry);
        }
        bumpAttendanceStatus(entry, status);
    }
    const details = Array.from(byStudent.values()).sort((a, b)=>{
        const byClass = a.classeName.localeCompare(b.classeName, "fr");
        if (byClass !== 0) return byClass;
        return a.studentName.localeCompare(b.studentName, "fr");
    });
    return {
        dateStart: start.toISOString(),
        dateEnd: end.toISOString(),
        classeId,
        classeName,
        summary,
        details
    };
});
const getTeacherAttendanceReportContextAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].handler(async ()=>{
    const { branchId, organizationId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    const branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findFirst({
        where: {
            id: branchId,
            organizationId
        },
        select: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$resolve$2d$school$2d$branding$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["schoolReportBranchSelect"]
    });
    if (!branch) {
        throw new Error("Contexte introuvable.");
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$resolve$2d$school$2d$branding$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buildLocalizedSchoolReportContext"])(branch);
});
const getTeacherAttendanceReportAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    startDate: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.date(),
    endDate: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.date(),
    selfOnly: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].boolean().optional()
})).handler(async ({ input })=>{
    const { branchId, session, userId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    const teacherScope = input.selfOnly ? await (async ()=>{
        const teacherId = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getTeacherIdForUser"])(userId, branchId);
        return teacherId ? {
            teacherId
        } : {
            teacherId: "__none__"
        };
    })() : await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getTeacherAttendanceReadScope"])({
        session,
        userId,
        branchId
    });
    const start = new Date(input.startDate);
    start.setHours(0, 0, 0, 0);
    const end = new Date(input.endDate);
    end.setHours(23, 59, 59, 999);
    if (end < start) {
        throw new Error("La date de fin doit être postérieure à la date de début.");
    }
    const records = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacherAttendance.findMany({
        where: {
            branchId,
            date: {
                gte: start,
                lte: end
            },
            ...teacherScope ? {
                teacherId: teacherScope.teacherId
            } : {}
        },
        include: {
            teacher: {
                include: {
                    branchMember: {
                        include: {
                            member: {
                                include: {
                                    user: true
                                }
                            }
                        }
                    }
                }
            },
            session: {
                select: {
                    startTime: true
                }
            }
        },
        orderBy: [
            {
                date: "asc"
            }
        ]
    });
    const summary = emptyAttendanceCounts();
    const byTeacher = new Map();
    for (const record of records){
        const status = reportStatusFromCheckIn(record.status, record.checkIn, record.session?.startTime);
        bumpAttendanceStatus(summary, status);
        const user = record.teacher?.branchMember?.member?.user ?? null;
        let entry = byTeacher.get(record.teacherId);
        if (!entry) {
            entry = {
                teacherId: record.teacherId,
                teacherName: formatAttendanceStudentName(user),
                present: 0,
                absent: 0,
                late: 0,
                excused: 0,
                total: 0
            };
            byTeacher.set(record.teacherId, entry);
        }
        bumpAttendanceStatus(entry, status);
    }
    const details = Array.from(byTeacher.values()).sort((a, b)=>a.teacherName.localeCompare(b.teacherName, "fr"));
    return {
        dateStart: start.toISOString(),
        dateEnd: end.toISOString(),
        summary,
        details
    };
});
const getPersonnelAttendanceReportContextAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].handler(async ()=>{
    const { branchId, organizationId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    const branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findFirst({
        where: {
            id: branchId,
            organizationId
        },
        select: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$resolve$2d$school$2d$branding$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["schoolReportBranchSelect"]
    });
    if (!branch) {
        throw new Error("Contexte introuvable.");
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$resolve$2d$school$2d$branding$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buildLocalizedSchoolReportContext"])(branch);
});
const getPersonnelAttendanceReportAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    startDate: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.date(),
    endDate: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.date(),
    selfOnly: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].boolean().optional()
})).handler(async ({ input })=>{
    const { branchId, session, userId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    const myPersonnelId = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getPersonnelIdForUser"])(userId, branchId);
    const personnelFilter = input.selfOnly || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canManageOrganization"])(session) ? myPersonnelId ? {
        personnelId: myPersonnelId
    } : {
        personnelId: "__none__"
    } : {};
    const start = new Date(input.startDate);
    start.setHours(0, 0, 0, 0);
    const end = new Date(input.endDate);
    end.setHours(23, 59, 59, 999);
    if (end < start) {
        throw new Error("La date de fin doit être postérieure à la date de début.");
    }
    const records = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].personnelAttendance.findMany({
        where: {
            branchId,
            date: {
                gte: start,
                lte: end
            },
            ...personnelFilter
        },
        include: {
            personnel: {
                include: {
                    branchMember: {
                        include: {
                            member: {
                                include: {
                                    user: true
                                }
                            }
                        }
                    }
                }
            }
        },
        orderBy: [
            {
                date: "asc"
            }
        ]
    });
    const summary = emptyAttendanceCounts();
    const byPersonnel = new Map();
    const personnelStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$timezone$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["minutesToUtcWallClock"])(await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$closed$2d$days$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBranchEarliestStartMinutes"])(branchId));
    for (const record of records){
        const status = reportStatusFromCheckIn(record.status, record.checkIn, personnelStart);
        bumpAttendanceStatus(summary, status);
        const user = record.personnel?.branchMember?.member?.user ?? null;
        let entry = byPersonnel.get(record.personnelId);
        if (!entry) {
            entry = {
                personnelId: record.personnelId,
                personnelName: formatAttendanceStudentName(user),
                present: 0,
                absent: 0,
                late: 0,
                excused: 0,
                total: 0
            };
            byPersonnel.set(record.personnelId, entry);
        }
        bumpAttendanceStatus(entry, status);
    }
    const details = Array.from(byPersonnel.values()).sort((a, b)=>a.personnelName.localeCompare(b.personnelName, "fr"));
    return {
        dateStart: start.toISOString(),
        dateEnd: end.toISOString(),
        summary,
        details
    };
});
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getCurrentBranch,
    getAttendanceSessions,
    getAttendanceHistory,
    generateTodaySessions,
    getAttendanceSessionById,
    markStudentAttendance,
    getTeacherCurrentSession,
    markTeacherAttendance,
    getActiveSession,
    getOrCreateSession,
    autoMarkTeacherAbsent,
    markPersonnelAttendance,
    getTodayTeachers,
    getActiveTeachersNow,
    getTeacherCurrentSessions,
    checkTeacherAttendanceNeeded,
    getStudentAttendanceReportContextAction,
    getStudentAttendanceReportAction,
    getTeacherAttendanceReportContextAction,
    getTeacherAttendanceReportAction,
    getPersonnelAttendanceReportContextAction,
    getPersonnelAttendanceReportAction
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getCurrentBranch, "002f2387a1c810466094bbf6e018d5b2a5c0f74fb2", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getAttendanceSessions, "7f4494461541f5d48fbf8e8346be62f80f0224e706", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getAttendanceHistory, "7f07cee2f17562c930bdf969e7f5893180d6859d71", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(generateTodaySessions, "4031bba8a4230a03fd6a3da57e87d7e02f648948de", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getAttendanceSessionById, "7fbe9266cac008cefb81bfee5d958d862e5efbbb02", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(markStudentAttendance, "7f1758cf6a2bd10b18dfa75cd206e3e0b9ccf3b496", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getTeacherCurrentSession, "403758cae3b5ce3b8ce891f4db1d852f906e18414c", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(markTeacherAttendance, "7f96fecf5337fa97be6a145fa2ba92b74561e8be99", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getActiveSession, "40a767e57df1e5c3d2091a4eff391b5b073e20810c", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getOrCreateSession, "60b52739ea926b3947f2e0e75fc343f40bbe304a67", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(autoMarkTeacherAbsent, "00d7776199f46a412ad50c927e052ebfa8b24137c3", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(markPersonnelAttendance, "7faf15a06c70009b0a16b3b6f0b283dfd55cdd0b4b", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getTodayTeachers, "407c52d10c3cab96978e6407606f1e88b7f36705f8", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getActiveTeachersNow, "40f99e202d48a1eee0cf8a4b25381ef2ec315e5dfb", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getTeacherCurrentSessions, "407731d01c5523591ea5456acff838bfd2557bf038", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(checkTeacherAttendanceNeeded, "401545537d6ba23e9c1ed50d04cf17c20233dadea7", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getStudentAttendanceReportContextAction, "7fac92fc4b6b0de26a636947aed5c7b2904373f0db", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getStudentAttendanceReportAction, "7face443add573994750e25972d7df74a1a279a131", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getTeacherAttendanceReportContextAction, "7fe339240018778fb63fb795d16a90875c0a5b6e0f", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getTeacherAttendanceReportAction, "7f4698cd1778e056b594481e3341dbf2656b89e245", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getPersonnelAttendanceReportContextAction, "7f13f8de7b9cf43b22c6703e450ff3c82f1e4e4eef", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getPersonnelAttendanceReportAction, "7f6e953ba445e5acdd076b9c42893dfcb961fc2174", null);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/schema.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createBranchFormObjectSchema",
    ()=>createBranchFormObjectSchema,
    "createBranchFormSchema",
    ()=>createBranchFormSchema,
    "refineBranchSchoolCycles",
    ()=>refineBranchSchoolCycles,
    "updateBranchFormSchema",
    ()=>updateBranchFormSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-rsc] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/education-system.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schemas$2f$extended$2d$branch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/schemas/extended-branch.ts [app-rsc] (ecmascript)");
;
;
;
const branchImagesSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    logo: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    event: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string()),
    gallery: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string()),
    ecole: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string()),
    video: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string()).default([])
});
function requiredCoordinate(axis) {
    const bounds = axis === "latitude" ? {
        min: -90,
        max: 90,
        label: "La latitude"
    } : {
        min: -180,
        max: 180,
        label: "La longitude"
    };
    const required = `${bounds.label} est requise. Capturez le GPS sur le site ou cliquez sur la carte.`;
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].preprocess((value)=>{
        if (value === "" || value == null) return undefined;
        const parsed = typeof value === "number" ? value : Number(value);
        return Number.isFinite(parsed) ? parsed : undefined;
    }, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number({
        required_error: required,
        invalid_type_error: required
    }).min(bounds.min, `${bounds.label} doit être comprise entre ${bounds.min} et ${bounds.max}.`).max(bounds.max, `${bounds.label} doit être comprise entre ${bounds.min} et ${bounds.max}.`));
}
const createBranchFormObjectSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().min(2, "Le nom doit contenir au moins 2 caractères.").max(180, "Le nom est trop long."),
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().max(2000, "La description ne doit pas dépasser 2000 caractères.").optional().or(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].literal("")),
    code: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().max(32, "Le code est trop long.").optional().or(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].literal("")),
    adresse: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    /** Texte optionnel « à la une » sur la page d'accueil */ note: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().max(500, "La note ne doit pas dépasser 500 caractères.").optional().or(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].literal("")),
    province: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    ville: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    commune: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    pays: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    idnat: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    tel: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().max(15, "Le numéro ne doit pas dépasser 15 caractères.").optional(),
    latitude: requiredCoordinate("latitude"),
    longitude: requiredCoordinate("longitude"),
    attendanceRadius: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.number({
        invalid_type_error: "Le rayon est requis."
    }).int("Le rayon doit être un nombre entier.").min(10, "Le rayon doit être au moins 10 mètres.").max(10000, "Le rayon est trop grand."),
    typebranch: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$schemas$2f$extended$2d$branch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["branchTypeSchema"],
    schoolCycles: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        "MATERNELLE",
        "PRIMAIRE",
        "SECONDAIRE"
    ])).optional().default([]),
    educationSystem: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["EDUCATION_SYSTEMS"]).default("CONGOLAIS"),
    image: branchImagesSchema.default({
        logo: "",
        event: [],
        gallery: [],
        ecole: [],
        video: []
    })
});
function refineBranchSchoolCycles(data, ctx) {
    const isExtended = data.typebranch === "ATELIER" || data.typebranch === "CENTRE_FORMATION" || data.typebranch === "UNIVERSITE";
    if (isExtended) return;
    if (!data.schoolCycles?.length) {
        ctx.addIssue({
            code: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].ZodIssueCode.custom,
            path: [
                "schoolCycles"
            ],
            message: "Choisissez au moins un cycle : maternelle, primaire ou secondaire."
        });
    }
}
const createBranchFormSchema = createBranchFormObjectSchema.superRefine(refineBranchSchoolCycles);
const updateBranchFormSchema = createBranchFormObjectSchema.superRefine(refineBranchSchoolCycles);
}),
"[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/branche.action.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

/* __next_internal_action_entry_do_not_use__ [{"403000d3a8a7b1c9594f31023742e0509fed160376":"deleteBranchAction","40881e012f27a9327a95d81c8a08fa18172164ff84":"getBranchNameAction","40c49801fff1b546ef4908c1ec20fa41df150760b2":"getBranchByIdAction","60a367986e8da214fcee3a9fc53ef154823c866937":"switchBranchAction","60b60daf4c03665073f66bfb3c25bea3aa1d9ab767":"updateBranchAction","60c47e5b7eee46a0f9bfefb3a5df9daae7cf8ac913":"setBranchActiveAction","60ca2774c789f420d9a40ec591b6b805049135cb83":"createBranchAction"},"",""] */ __turbopack_context__.s([
    "createBranchAction",
    ()=>createBranchAction,
    "deleteBranchAction",
    ()=>deleteBranchAction,
    "getBranchByIdAction",
    ()=>getBranchByIdAction,
    "getBranchNameAction",
    ()=>getBranchNameAction,
    "setBranchActiveAction",
    ()=>setBranchActiveAction,
    "switchBranchAction",
    ()=>switchBranchAction,
    "updateBranchAction",
    ()=>updateBranchAction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/cache.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/client.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$internal$2f$prismaNamespace$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Prisma$3e$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/internal/prismaNamespace.ts [app-rsc] (ecmascript) <export * as Prisma>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/schema.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/require-organization-permission.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$switch$2d$branch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/switch-branch.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$periods$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/academic-periods.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$year$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/academic-year.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$generated$2d$identifiers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/generated-identifiers.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$primary$2d$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/primary-academic-structure.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$maternelle$2d$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/maternelle-academic-structure.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$secondary$2d$cteb$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/secondary-cteb-structure.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$bootstrap$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/angola-secondary-bootstrap.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$bootstrap$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/angola-primary-bootstrap.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$catalog$2d$sync$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/angola-secondary-catalog-sync.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$catalog$2d$sync$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/angola-primary-catalog-sync.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$default$2d$creneaux$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/default-creneaux.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$extended$2d$branch$2d$bootstrap$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/extended-branch-bootstrap.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$persist$2d$branch$2d$cycles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/persist-branch-cycles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$catalog$2d$sync$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/class-catalog-sync.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$purge$2d$branch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/purge-branch.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/role-labels.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$ensure$2d$owner$2d$personnel$2d$in$2d$branches$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/ensure-owner-personnel-in-branches.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cycle.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/education-system.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-capabilities.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$form$2d$values$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-form-values.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upload$2d$file$2e$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/upload-file.server.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$switch$2d$branch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$periods$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$catalog$2d$sync$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$catalog$2d$sync$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$catalog$2d$sync$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$purge$2d$branch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$ensure$2d$owner$2d$personnel$2d$in$2d$branches$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$switch$2d$branch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$periods$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$catalog$2d$sync$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$catalog$2d$sync$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$catalog$2d$sync$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$purge$2d$branch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$ensure$2d$owner$2d$personnel$2d$in$2d$branches$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
async function persistBranchImages(image) {
    const normalized = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$form$2d$values$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeBranchImages"])(image);
    const allNames = [
        normalized.logo,
        ...normalized.ecole,
        ...normalized.gallery,
        ...normalized.event
    ].filter(Boolean);
    await Promise.all(allNames.map((name)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upload$2d$file$2e$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ensureUploadInSharedDirectory"])(name)));
    return normalized;
}
async function getBranchNameAction(branchId) {
    if (!branchId) return null;
    const branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findFirst({
        where: {
            id: branchId
        },
        select: {
            name: true,
            image: true,
            typebranch: true,
            cycles: {
                where: {
                    isActive: true
                },
                orderBy: {
                    sortOrder: "asc"
                }
            }
        }
    });
    return branch;
}
async function createBranchAction(organizationId, values) {
    const guard = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["guardOrganizationManager"])(organizationId);
    if (!guard.ok) {
        return {
            data: null,
            error: guard.message
        };
    }
    const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createBranchFormSchema"].safeParse(values);
    if (!parsed.success) {
        return {
            data: null,
            error: parsed.error.issues[0]?.message ?? "Données invalides."
        };
    }
    const organization = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].organization.findUnique({
        where: {
            id: organizationId
        },
        select: {
            id: true
        }
    });
    if (!organization) {
        return {
            data: null,
            error: "Organisation introuvable."
        };
    }
    const requestedCode = parsed.data.code?.trim().toUpperCase() || "";
    const code = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$generated$2d$identifiers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureUniqueIdentifier"])({
        base: requestedCode || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$generated$2d$identifiers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["generateCode"])(parsed.data.name, "BR", 16),
        separator: "",
        exists: async (value)=>Boolean(await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findFirst({
                where: {
                    organizationId,
                    code: value
                },
                select: {
                    id: true
                }
            }))
    });
    const academicYear = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$year$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAcademicYearForDate"])();
    const schoolCycles = (parsed.data.schoolCycles ?? []).filter(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isSchoolCycle"]);
    const typebranch = schoolCycles.length > 0 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["principalTypebranchFromSchoolCycles"])(schoolCycles) : parsed.data.typebranch;
    const activatedCycles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveActivatedCycles"])({
        typebranch,
        schoolCycles
    });
    const image = await persistBranchImages(parsed.data.image);
    const branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
        const createdBranch = await tx.branch.create({
            data: {
                organizationId,
                name: parsed.data.name,
                description: parsed.data.description?.trim() || null,
                code,
                adresse: parsed.data.adresse?.trim() || null,
                note: parsed.data.note?.trim() || null,
                tel: parsed.data.tel?.trim() || null,
                province: parsed.data.province?.trim() || null,
                ville: parsed.data.ville?.trim() || null,
                commune: parsed.data.commune?.trim() || null,
                pays: parsed.data.pays?.trim() || null,
                idnat: parsed.data.idnat?.trim() || null,
                image,
                latitude: parsed.data.latitude,
                longitude: parsed.data.longitude,
                attendanceRadius: parsed.data.attendanceRadius,
                typebranch,
                educationSystem: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["usesTermPeriodCalendar"])(typebranch, parsed.data.educationSystem) ? parsed.data.educationSystem : "CONGOLAIS"
            },
            select: {
                id: true
            }
        });
        await tx.schoolYear.create({
            data: {
                branchId: createdBranch.id,
                nameYear: academicYear.nameYear,
                startYear: academicYear.startYear,
                endYear: academicYear.endYear,
                isCurrentYear: true
            }
        });
        if (activatedCycles.includes("MATERNELLE")) {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$maternelle$2d$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureMaternelleAcademicStructure"])(tx, createdBranch.id);
        }
        if (activatedCycles.includes("PRIMAIRE")) {
            if (parsed.data.educationSystem === "ANGOLAIS") {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$bootstrap$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureAngolaPrimaryStructure"])(tx, createdBranch.id);
            } else {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$primary$2d$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensurePrimaryAcademicStructure"])(tx, createdBranch.id);
            }
        }
        if (activatedCycles.includes("SECONDAIRE")) {
            if (parsed.data.educationSystem === "ANGOLAIS") {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$bootstrap$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureAngolaSecondaryStructure"])(tx, createdBranch.id);
            } else {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$secondary$2d$cteb$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureSecondaryCtebStructure"])(tx, createdBranch.id);
            }
        }
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$extended$2d$branch$2d$bootstrap$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureExtendedBranchStructure"])(tx, createdBranch.id, typebranch);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$default$2d$creneaux$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureDefaultCreneaux"])(tx, createdBranch.id, parsed.data.educationSystem, typebranch);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$persist$2d$branch$2d$cycles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["persistActivatedBranchCycles"])(tx, createdBranch.id, activatedCycles);
        return createdBranch;
    });
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$periods$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureAcademicPeriodsForBranch"])({
        branchId: branch.id,
        typebranch,
        educationSystem: parsed.data.educationSystem,
        cycles: activatedCycles
    });
    if (activatedCycles.some(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isSchoolCycle"])) {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$catalog$2d$sync$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["upsertClassCatalogForBranch"])(branch.id, {
            cycles: activatedCycles,
            importSectionsAndOptions: activatedCycles.includes("SECONDAIRE")
        });
    }
    if (activatedCycles.includes("SECONDAIRE") && parsed.data.educationSystem === "ANGOLAIS") {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$catalog$2d$sync$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["upsertAngolaSecondaryCoursesForBranch"])(branch.id);
    }
    if (activatedCycles.includes("PRIMAIRE") && parsed.data.educationSystem === "ANGOLAIS") {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$catalog$2d$sync$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["upsertAngolaPrimaryCoursesForBranch"])(branch.id);
    }
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$ensure$2d$owner$2d$personnel$2d$in$2d$branches$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureOwnerPersonnelInBranch"])({
        organizationId,
        branchId: branch.id
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/admin/organizations/${organizationId}/branches`);
    return {
        data: branch,
        error: null
    };
}
async function switchBranchAction(organizationId, branchId) {
    const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$switch$2d$branch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["switchActiveBranch"])(organizationId, branchId);
    if (!result.ok) {
        throw new Error(result.message);
    }
    return {
        success: true
    };
}
async function getBranchByIdAction(branchId) {
    if (!branchId) return null;
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findUnique({
        where: {
            id: branchId
        },
        select: {
            id: true,
            name: true,
            description: true,
            code: true,
            adresse: true,
            note: true,
            tel: true,
            province: true,
            ville: true,
            commune: true,
            pays: true,
            idnat: true,
            image: true,
            latitude: true,
            longitude: true,
            attendanceRadius: true,
            typebranch: true,
            educationSystem: true,
            organizationId: true,
            cycles: {
                select: {
                    cycle: true,
                    isActive: true,
                    sortOrder: true
                },
                orderBy: {
                    sortOrder: "asc"
                }
            },
            classes: {
                where: {
                    cycle: {
                        not: null
                    }
                },
                distinct: [
                    "cycle"
                ],
                orderBy: {
                    cycle: "asc"
                },
                select: {
                    cycle: true
                }
            }
        }
    });
}
async function updateBranchAction(branchId, values) {
    const existingBranch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findUnique({
        where: {
            id: branchId
        },
        select: {
            id: true,
            organizationId: true,
            code: true,
            educationSystem: true,
            typebranch: true,
            cycles: {
                select: {
                    cycle: true,
                    isActive: true,
                    sortOrder: true
                }
            },
            classes: {
                where: {
                    cycle: {
                        not: null
                    }
                },
                distinct: [
                    "cycle"
                ],
                orderBy: {
                    cycle: "asc"
                },
                select: {
                    cycle: true
                }
            }
        }
    });
    if (!existingBranch) {
        return {
            data: null,
            error: "Établissement introuvable."
        };
    }
    const guard = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["guardOrganizationManager"])(existingBranch.organizationId);
    if (!guard.ok) {
        return {
            data: null,
            error: guard.message
        };
    }
    const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["updateBranchFormSchema"].safeParse(values);
    if (!parsed.success) {
        return {
            data: null,
            error: parsed.error.issues[0]?.message ?? "Données invalides."
        };
    }
    const existingSchoolCycles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["schoolCyclesForBranchForm"])({
        typebranch: existingBranch.typebranch,
        branchCycles: existingBranch.cycles,
        classCycles: existingBranch.classes.map((row)=>row.cycle)
    });
    const submittedSchoolCycles = (parsed.data.schoolCycles ?? []).filter(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isSchoolCycle"]);
    const classSchoolCycles = existingBranch.classes.map((row)=>row.cycle).filter(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isSchoolCycle"]);
    // Cycles cochés dans le formulaire (+ cycles encore présents via des classes).
    // On n'impose plus les cycles scolaires décochés s'il n'y a aucune classe liée.
    const schoolCycles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isExtendedBranch"])(parsed.data.typebranch) ? [] : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sortSchoolCycles"])(submittedSchoolCycles.length > 0 ? [
        ...submittedSchoolCycles,
        ...classSchoolCycles
    ] : existingSchoolCycles);
    const typebranch = schoolCycles.length > 0 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["principalTypebranchFromSchoolCycles"])(schoolCycles) : parsed.data.typebranch;
    // En mode école, ne pas recoller ATELIER / centre / univ. restés après un choix erroné.
    // (persist-branch-cycles bloque encore la suppression s'il reste des classes sur ce cycle.)
    const extraCycles = existingBranch.cycles.map((row)=>row.cycle).filter((cycle)=>!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isSchoolCycle"])(cycle)).filter((cycle)=>{
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isExtendedBranch"])(typebranch) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isExtendedBranch"])(cycle)) {
            return false;
        }
        return true;
    });
    const activatedTarget = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveActivatedCycles"])({
        typebranch,
        schoolCycles,
        extraCycles
    });
    const existingCycleSet = existingBranch.cycles.map((row)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(row.cycle));
    const cyclesUnchanged = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sameCycleSet"])(existingCycleSet, activatedTarget);
    const missingClassCycles = activatedTarget.filter((cycle)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isSchoolCycle"])(cycle) && !classSchoolCycles.includes(cycle));
    const shouldBootstrapSchoolData = !cyclesUnchanged || missingClassCycles.length > 0;
    const nextEducationSystem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$education$2d$system$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["usesTermPeriodCalendar"])(typebranch, parsed.data.educationSystem) ? parsed.data.educationSystem : "CONGOLAIS";
    if (existingBranch.educationSystem !== nextEducationSystem) {
        const gradeCount = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].studentGrade.count({
            where: {
                branchId
            }
        });
        if (gradeCount > 0) {
            return {
                data: null,
                error: "Le système d'enseignement ne peut plus être modifié une fois des notes saisies."
            };
        }
    }
    const requestedCode = parsed.data.code?.trim().toUpperCase() || "";
    const codeBase = requestedCode || existingBranch.code || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$generated$2d$identifiers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["generateCode"])(parsed.data.name, "BR", 16);
    const code = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$generated$2d$identifiers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureUniqueIdentifier"])({
        base: codeBase,
        separator: "",
        exists: async (value)=>Boolean(await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findFirst({
                where: {
                    organizationId: existingBranch.organizationId,
                    code: value,
                    id: {
                        not: branchId
                    }
                },
                select: {
                    id: true
                }
            }))
    });
    const image = await persistBranchImages(parsed.data.image);
    const { branch, activatedCycles } = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
        const updated = await tx.branch.update({
            where: {
                id: branchId
            },
            data: {
                name: parsed.data.name,
                description: parsed.data.description?.trim() || null,
                code,
                adresse: parsed.data.adresse?.trim() || null,
                note: parsed.data.note?.trim() || null,
                tel: parsed.data.tel?.trim() || null,
                province: parsed.data.province?.trim() || null,
                ville: parsed.data.ville?.trim() || null,
                commune: parsed.data.commune?.trim() || null,
                pays: parsed.data.pays?.trim() || null,
                idnat: parsed.data.idnat?.trim() || null,
                image,
                latitude: parsed.data.latitude,
                longitude: parsed.data.longitude,
                attendanceRadius: parsed.data.attendanceRadius,
                typebranch,
                educationSystem: nextEducationSystem
            },
            select: {
                id: true,
                typebranch: true,
                educationSystem: true
            }
        });
        if (cyclesUnchanged) {
            return {
                branch: updated,
                activatedCycles: activatedTarget
            };
        }
        const persistedCycles = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$persist$2d$branch$2d$cycles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["persistActivatedBranchCycles"])(tx, branchId, activatedTarget);
        return {
            branch: updated,
            activatedCycles: persistedCycles
        };
    });
    if (shouldBootstrapSchoolData) {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$academic$2d$periods$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureAcademicPeriodsForBranch"])({
            branchId,
            typebranch,
            educationSystem: branch.educationSystem,
            cycles: activatedCycles
        });
        if (activatedCycles.some(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isSchoolCycle"])) {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$catalog$2d$sync$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["upsertClassCatalogForBranch"])(branchId, {
                cycles: activatedCycles,
                importSectionsAndOptions: activatedCycles.includes("SECONDAIRE")
            });
        }
        if (activatedCycles.includes("MATERNELLE")) {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$maternelle$2d$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureMaternelleAcademicStructure"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"], branchId);
        }
        if (activatedCycles.includes("PRIMAIRE")) {
            if (branch.educationSystem === "ANGOLAIS") {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$bootstrap$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureAngolaPrimaryStructure"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"], branchId);
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$primary$2d$catalog$2d$sync$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["upsertAngolaPrimaryCoursesForBranch"])(branchId);
            } else {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$primary$2d$academic$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensurePrimaryAcademicStructure"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"], branchId);
            }
        }
        if (activatedCycles.includes("SECONDAIRE")) {
            if (branch.educationSystem === "ANGOLAIS") {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$bootstrap$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureAngolaSecondaryStructure"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"], branchId);
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$angola$2d$secondary$2d$catalog$2d$sync$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["upsertAngolaSecondaryCoursesForBranch"])(branchId);
            } else {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$secondary$2d$cteb$2d$structure$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureSecondaryCtebStructure"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"], branchId);
            }
        }
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$extended$2d$branch$2d$bootstrap$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureExtendedBranchStructure"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"], branchId, branch.typebranch);
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/admin/organizations/${existingBranch.organizationId}/branches`);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/admin/organizations/${existingBranch.organizationId}/branches/${branchId}/edit`);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/");
    return {
        data: branch,
        error: null
    };
}
async function setBranchActiveAction(branchId, isActive) {
    const branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findFirst({
        where: {
            id: branchId
        },
        select: {
            id: true,
            organizationId: true
        }
    });
    if (!branch) {
        return {
            data: null,
            error: "Etablissement introuvable."
        };
    }
    const guard = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["guardOrganizationManager"])(branch.organizationId);
    if (!guard.ok) {
        return {
            data: null,
            error: guard.message
        };
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.update({
        where: {
            id: branchId
        },
        data: {
            isActive
        }
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/admin/organizations/${branch.organizationId}/branches`);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/");
    return {
        data: {
            id: branchId,
            isActive
        },
        error: null
    };
}
async function deleteBranchAction(branchId) {
    const branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findFirst({
        where: {
            id: branchId
        },
        select: {
            id: true,
            organizationId: true,
            name: true
        }
    });
    if (!branch) {
        return {
            data: null,
            error: "Etablissement introuvable."
        };
    }
    const guard = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["guardOrganizationManager"])(branch.organizationId);
    if (!guard.ok) {
        return {
            data: null,
            error: guard.message
        };
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isRestrictedGestionnaire"])(guard.context.appRole, guard.context.membership?.role)) {
        return {
            data: null,
            error: "Le gestionnaire ne peut pas supprimer un établissement."
        };
    }
    try {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$purge$2d$branch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["purgeBranchCompletely"])(tx, branchId);
        }, {
            timeout: 120_000,
            maxWait: 15_000
        });
    } catch (error) {
        if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$internal$2f$prismaNamespace$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Prisma$3e$__["Prisma"].PrismaClientKnownRequestError && (error.code === "P2003" || error.code === "P2014")) {
            return {
                data: null,
                error: "Impossible de supprimer cet établissement : une donnée liée bloque encore le nettoyage."
            };
        }
        const message = error instanceof Error ? error.message : "Suppression impossible.";
        return {
            data: null,
            error: message
        };
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/admin/organizations/${branch.organizationId}/branches`);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/");
    return {
        data: {
            id: branchId,
            name: branch.name
        },
        error: null
    };
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getBranchNameAction,
    createBranchAction,
    switchBranchAction,
    getBranchByIdAction,
    updateBranchAction,
    setBranchActiveAction,
    deleteBranchAction
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getBranchNameAction, "40881e012f27a9327a95d81c8a08fa18172164ff84", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createBranchAction, "60ca2774c789f420d9a40ec591b6b805049135cb83", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(switchBranchAction, "60a367986e8da214fcee3a9fc53ef154823c866937", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getBranchByIdAction, "40c49801fff1b546ef4908c1ec20fa41df150760b2", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(updateBranchAction, "60b60daf4c03665073f66bfb3c25bea3aa1d9ab767", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(setBranchActiveAction, "60c47e5b7eee46a0f9bfefb3a5df9daae7cf8ac913", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteBranchAction, "403000d3a8a7b1c9594f31023742e0509fed160376", null);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/app/auth/schema.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MAX_PASSWORD_LENGTH",
    ()=>MAX_PASSWORD_LENGTH,
    "MIN_PASSWORD_LENGTH",
    ()=>MIN_PASSWORD_LENGTH,
    "firstLoginPasswordSchema",
    ()=>firstLoginPasswordSchema,
    "signInSchema",
    ()=>signInSchema,
    "signUpSchema",
    ()=>signUpSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-rsc] (ecmascript) <export * as z>");
;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 128;
const signInSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().min(1, "L'email est requis.").email("Adresse email invalide."),
    password: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, "Le mot de passe est requis.")
});
const signUpSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().min(2, "Le nom doit contenir au moins 2 caractères.").max(120, "Le nom est trop long."),
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().min(1, "L'email est requis.").email("Adresse email invalide."),
    password: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(MIN_PASSWORD_LENGTH, `Le mot de passe doit contenir au moins ${MIN_PASSWORD_LENGTH} caractères.`).max(MAX_PASSWORD_LENGTH, "Le mot de passe est trop long.")
});
const firstLoginPasswordSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    currentPassword: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, "L'ancien mot de passe est requis."),
    newPassword: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, "Le nouveau mot de passe est requis."),
    confirmPassword: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, "Confirmez le nouveau mot de passe.")
}).refine((data)=>data.newPassword === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas.",
    path: [
        "confirmPassword"
    ]
});
}),
"[project]/app/admin/organizations/[organizationId]/members/schema.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "archiveOrgMemberSchema",
    ()=>archiveOrgMemberSchema,
    "createOrgMemberFormSchema",
    ()=>createOrgMemberFormSchema,
    "createOrgMemberSchema",
    ()=>createOrgMemberSchema,
    "removeOrgMemberSchema",
    ()=>removeOrgMemberSchema,
    "resetOrgMemberPasswordSchema",
    ()=>resetOrgMemberPasswordSchema,
    "updateOrgMemberSchema",
    ()=>updateOrgMemberSchema,
    "updateUserSchema",
    ()=>updateUserSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-rsc] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/role-labels.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$interfaces$2f$User$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/interfaces/User.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$interfaces$2f$person$2d$name$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/interfaces/person-name.ts [app-rsc] (ecmascript)");
;
;
;
;
const orgRoleRefine = (role)=>/^[a-z][a-z0-9_]*$/.test(role.trim());
/** Cycles choisis par établissement (branchId → cycle values). */ const branchCyclesSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].record(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1))).optional();
const createOrgMemberSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    organizationId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1),
    /** Branche d’affectation — utilisée pour l’email de bienvenue. */ branchId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1).optional(),
    /** Établissements autorisés (formulaire membres). `branchId` reste pour les flux métier. */ branchIds: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1)).optional(),
    /** Cycles d’affectation par branche (requis en multi-cycle si rôle non transverse). */ branchCycles: branchCyclesSchema,
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().min(1, "L’email est requis.").email("Adresse email invalide."),
    /** Nom de famille — non unique (homonymes autorisés). */ name: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$interfaces$2f$person$2d$name$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["personFamilyNameSchema"],
    orgRole: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().refine(orgRoleRefine, "Rôle d’organisation invalide."),
    postnom: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().optional().or(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].literal("")),
    prenom: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().optional().or(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].literal("")),
    image: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().max(2000).optional().or(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].literal("")),
    dateOfBirth: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date().optional(),
    sexe: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(4, {
        message: "Veuillez saisir le sexe"
    }).optional(),
    telephone: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].union([
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].literal(""),
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().regex(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$interfaces$2f$User$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["phoneRegex"], "Invalid Number!")
    ]).optional(),
    address: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().max(500).optional().or(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].literal("")),
    statusUser: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].union([
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].boolean(),
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string()
    ]).optional()
});
const updateOrgMemberSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    organizationId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1),
    memberId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1),
    orgRole: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().refine(orgRoleRefine, "Rôle d’organisation invalide."),
    branchIds: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1)).optional(),
    branchCycles: branchCyclesSchema,
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().min(1, "L’email est requis.").email("Adresse email invalide."),
    nom: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$interfaces$2f$person$2d$name$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["personFamilyNameSchema"],
    postnom: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$interfaces$2f$person$2d$name$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["personPostnomSchema"],
    prenom: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$interfaces$2f$person$2d$name$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["personPrenomSchema"],
    image: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().max(2000).optional().or(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].literal("")),
    dateOfBirth: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date({
        required_error: "Veuillez saisir la date de naissance",
        invalid_type_error: "Veuillez saisir la date de naissance"
    })
}).superRefine((data, ctx)=>{
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memberHasImplicitAllBranchAccess"])(data.orgRole)) return;
    if (!data.branchIds?.length) {
        ctx.addIssue({
            code: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].ZodIssueCode.custom,
            path: [
                "branchIds"
            ],
            message: "Sélectionnez au moins une branche."
        });
    }
});
const createOrgMemberFormSchema = createOrgMemberSchema.omit({
    name: true
}).extend({
    nom: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$interfaces$2f$person$2d$name$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["personFamilyNameSchema"],
    postnom: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$interfaces$2f$person$2d$name$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["personPostnomSchema"],
    prenom: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$interfaces$2f$person$2d$name$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["personPrenomSchema"],
    dateOfBirth: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date({
        required_error: "Veuillez saisir la date de naissance",
        invalid_type_error: "Veuillez saisir la date de naissance"
    })
}).superRefine((data, ctx)=>{
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memberHasImplicitAllBranchAccess"])(data.orgRole)) return;
    if (!data.branchIds?.length) {
        ctx.addIssue({
            code: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].ZodIssueCode.custom,
            path: [
                "branchIds"
            ],
            message: "Sélectionnez au moins une branche."
        });
    }
});
const removeOrgMemberSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    organizationId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1),
    memberId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1)
});
const archiveOrgMemberSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    organizationId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1),
    memberId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1),
    archive: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].boolean()
});
const resetOrgMemberPasswordSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    organizationId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1),
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().min(1, "L'email est requis.").email("Adresse email invalide.")
});
const updateUserSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    // Nom / postnom / prénom : jamais uniques (homonymes autorisés).
    nom: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$interfaces$2f$person$2d$name$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["personFamilyNameSchema"],
    postnom: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$interfaces$2f$person$2d$name$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["personPostnomSchema"],
    prenom: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$interfaces$2f$person$2d$name$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["personPrenomSchema"],
    dateOfBirth: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date(),
    sexe: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(4, {
        message: "Veuillez saisir le sexe"
    }),
    telephone: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().regex(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$interfaces$2f$User$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["phoneRegex"], "Invalid Number!"),
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().email({
        message: "Veuillez saisir un email valide"
    }),
    address: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional()
});
}),
"[project]/app/admin/organizations/[organizationId]/members/actions.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

/* __next_internal_action_entry_do_not_use__ [{"4002d7057a20b9568339f69800d2556d2214cb27ef":"deleteOrganizationMemberPermanentlyAction","4007cb8c1edb8d699562175f86af584a0396733fb4":"updateOrganizationMemberAction","402f0860b94bd80d7eac5d2114bc81553e1f250f82":"listOrganizationActiveBranchesAction","405b1eae0478c337753a387d07cab6263b374f0359":"listOrganizationMembersAction","406c9438224a6e8e9e53d64bbd713b7f4dfa41cb49":"updateUserAction","406d0b17ad8d55922624cf738a220585263fa6c1bf":"resetUserPasswordAction","40894b3a1703ce0a6e908407cfc3e24fb52687d1bb":"getOrganizationMembersReportContextAction","40bb8e985543d4bdc0d8c72c38a480818a190ed9ec":"archiveOrganizationMemberAction","40f89ce9696080b27a34044882ae78471d357d209b":"removeOrganizationMemberAction","601379782da35a8b9ccf6fe04c2dc48d77e7beff4d":"listOrganizationMemberAssignedBranchesAction","6024f0c84c93e008a8f4ce5d2241657172b479c551":"createOrganizationMemberAction","605f2a438f24578d0f71fefaf6874241185b8d13a1":"getOrganizationMemberAction"},"",""] */ __turbopack_context__.s([
    "archiveOrganizationMemberAction",
    ()=>archiveOrganizationMemberAction,
    "createOrganizationMemberAction",
    ()=>createOrganizationMemberAction,
    "deleteOrganizationMemberPermanentlyAction",
    ()=>deleteOrganizationMemberPermanentlyAction,
    "getOrganizationMemberAction",
    ()=>getOrganizationMemberAction,
    "getOrganizationMembersReportContextAction",
    ()=>getOrganizationMembersReportContextAction,
    "listOrganizationActiveBranchesAction",
    ()=>listOrganizationActiveBranchesAction,
    "listOrganizationMemberAssignedBranchesAction",
    ()=>listOrganizationMemberAssignedBranchesAction,
    "listOrganizationMembersAction",
    ()=>listOrganizationMembersAction,
    "removeOrganizationMemberAction",
    ()=>removeOrganizationMemberAction,
    "resetUserPasswordAction",
    ()=>resetUserPasswordAction,
    "updateOrganizationMemberAction",
    ()=>updateOrganizationMemberAction,
    "updateUserAction",
    ()=>updateUserAction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/cache.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$admin$2d$created$2d$user$2d$password$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/admin-created-user-password.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$generate$2d$password$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/generate-password.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$members$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/organizations/[organizationId]/members/schema.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$reset$2d$password$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/send-reset-password-email.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$mobile$2d$channel$2d$label$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notify/mobile-channel-label.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$create$2d$organization$2d$user$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/create-organization-user.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$has$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/has-organization-permission.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$organization$2d$member$2d$operations$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/organization-member-operations.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$archive$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/archive.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2f$assignable$2d$org$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/org/assignable-org-roles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/org-role-labels.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$to$2d$branch$2d$role$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/org-role-to-branch-role.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$ensure$2d$branch$2d$member$2d$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/ensure-branch-member-profile.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$ensure$2d$owner$2d$personnel$2d$in$2d$branches$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/ensure-owner-personnel-in-branches.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/role-labels.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/permissions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$purge$2d$branch$2d$person$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/purge-branch-person.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/cycle-scope.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$global$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/cycle-global-roles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$pdf$2d$font$2d$scale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/reports/pdf-font-scale.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$resolve$2d$school$2d$branding$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/reports/resolve-school-branding.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$resolve$2d$preferred$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/resolve-preferred-locale.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cycle.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$crypto$2f$password$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/better-auth/dist/crypto/password.mjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$reset$2d$password$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$create$2d$organization$2d$user$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$has$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$organization$2d$member$2d$operations$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2f$assignable$2d$org$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$ensure$2d$branch$2d$member$2d$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$ensure$2d$owner$2d$personnel$2d$in$2d$branches$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$purge$2d$branch$2d$person$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$reset$2d$password$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$create$2d$organization$2d$user$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$has$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$organization$2d$member$2d$operations$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2f$assignable$2d$org$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$ensure$2d$branch$2d$member$2d$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$ensure$2d$owner$2d$personnel$2d$in$2d$branches$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$purge$2d$branch$2d$person$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
function errMessage(err) {
    if (typeof err === "object" && err !== null && "message" in err && typeof err.message === "string") {
        return err.message;
    }
    return "Une erreur est survenue.";
}
function zodFirstMessage(err) {
    return err.issues[0]?.message ?? "Données invalides.";
}
function uniqueBranchIds(ids) {
    return [
        ...new Set(ids.map((id)=>id?.trim()).filter(Boolean))
    ];
}
async function resolveValidBranchIds(organizationId, branchIds) {
    const unique = uniqueBranchIds(branchIds);
    if (unique.length === 0) {
        return {
            ok: false,
            message: "Sélectionnez au moins une branche."
        };
    }
    const branches = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findMany({
        where: {
            organizationId,
            id: {
                in: unique
            },
            isActive: true
        },
        select: {
            id: true
        }
    });
    if (branches.length !== unique.length) {
        return {
            ok: false,
            message: "Une ou plusieurs branches sont invalides ou inactives."
        };
    }
    return {
        ok: true,
        ids: unique
    };
}
function branchMemberHasLinkedProfile(counts) {
    return counts.teacher + counts.parent + counts.student + counts.personel + counts.schedule > 0;
}
async function syncMemberBranches(params) {
    const { memberId, organizationId, branchIds, branchRole, orgRole, branchCycles } = params;
    const selected = new Set(branchIds);
    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.findMany({
        where: {
            memberId,
            branch: {
                organizationId
            }
        },
        select: {
            id: true,
            branchId: true,
            role: true,
            branch: {
                select: {
                    name: true
                }
            },
            _count: {
                select: {
                    teacher: true,
                    parent: true,
                    student: true,
                    personel: true,
                    schedule: true
                }
            }
        }
    });
    const blocked = existing.filter((row)=>!selected.has(row.branchId) && branchMemberHasLinkedProfile(row._count));
    if (blocked.length > 0) {
        const names = blocked.map((row)=>row.branch.name).join(", ");
        return {
            ok: false,
            message: `Impossible de retirer l’accès à : ${names}. Ce membre y a encore un profil (élève, enseignant, parent ou personnel).`
        };
    }
    const previousRolesByBranchMemberId = {};
    for (const row of existing){
        if (selected.has(row.branchId)) {
            previousRolesByBranchMemberId[row.id] = row.role;
        }
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
        const toDeleteIds = existing.filter((row)=>!selected.has(row.branchId)).map((row)=>row.id);
        if (toDeleteIds.length > 0) {
            await tx.branchMember.deleteMany({
                where: {
                    id: {
                        in: toDeleteIds
                    }
                }
            });
            const memberRow = await tx.member.findUnique({
                where: {
                    id: memberId
                },
                select: {
                    userId: true
                }
            });
            if (memberRow?.userId) {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$purge$2d$branch$2d$person$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["archiveUserEmailIfNoBranch"])(tx, memberRow.userId);
            }
        }
        for (const branchId of branchIds){
            const found = existing.find((row)=>row.branchId === branchId);
            if (found) {
                // Toujours aligner le BranchRole + réactiver le lien branche
                // (Teacher.isActive / Personnel.isActive gèrent le profil métier).
                await tx.branchMember.update({
                    where: {
                        id: found.id
                    },
                    data: {
                        role: branchRole,
                        isActive: true,
                        deactivatedAt: null
                    }
                });
                continue;
            }
            await tx.branchMember.create({
                data: {
                    memberId,
                    branchId,
                    role: branchRole,
                    isActive: true
                }
            });
        }
    });
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$ensure$2d$branch$2d$member$2d$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureBranchMemberRoleProfiles"])({
            memberId,
            organizationId,
            previousRolesByBranchMemberId
        });
    } catch (e) {
        return {
            ok: false,
            message: errMessage(e)
        };
    }
    const branchMembers = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.findMany({
        where: {
            memberId,
            branchId: {
                in: branchIds
            },
            branch: {
                organizationId
            }
        },
        select: {
            id: true,
            branchId: true
        }
    });
    for (const bm of branchMembers){
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["assignBranchMemberCycles"])({
                branchMemberId: bm.id,
                branchId: bm.branchId,
                orgRole,
                cycles: branchCycles?.[bm.branchId] ?? []
            });
        } catch (e) {
            return {
                ok: false,
                message: errMessage(e)
            };
        }
    }
    for (const branchId of branchIds){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/admin/organizations/${organizationId}/branches/${branchId}/teacher`);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/admin/organizations/${organizationId}/branches/${branchId}/student`);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/admin/organizations/${organizationId}/branches/${branchId}/personnel`);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/admin/organizations/${organizationId}/branches/${branchId}/parent`);
    }
    return {
        ok: true
    };
}
function normalizeStatusUser(value) {
    if (value === undefined) return undefined;
    if (typeof value === "boolean") return value;
    const normalized = value.trim().toLowerCase();
    if (normalized === "true") return true;
    if (normalized === "false") return false;
    return undefined;
}
async function createOrganizationMemberAction(input, options) {
    const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$members$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createOrgMemberSchema"].safeParse(input);
    if (!parsed.success) {
        return {
            ok: false,
            message: zodFirstMessage(parsed.error)
        };
    }
    const guard = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$has$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["guardOrganizationMemberPermission"])(parsed.data.organizationId, {
        member: [
            "create"
        ]
    });
    if (!guard.ok) {
        return {
            ok: false,
            message: guard.message
        };
    }
    if (!await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2f$assignable$2d$org$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["organizationRoleExists"])(parsed.data.organizationId, parsed.data.orgRole)) {
        return {
            ok: false,
            message: "Rôle d’organisation invalide."
        };
    }
    const { organizationId, branchId, branchIds: requestedBranchIds, branchCycles, email, name, orgRole, prenom, sexe, postnom, dateOfBirth, statusUser, image } = parsed.data;
    const telephone = parsed.data.telephone?.trim() || undefined;
    const address = parsed.data.address?.trim() || undefined;
    const h = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["headers"])();
    const emailLower = email.toLowerCase();
    const password = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$generate$2d$password$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["generateSecurePassword"])(16);
    const requestedIds = uniqueBranchIds([
        ...requestedBranchIds ?? [],
        branchId
    ]);
    const implicitAllBranches = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memberHasImplicitAllBranchAccess"])(orgRole);
    const formRequestedAssignment = !implicitAllBranches && requestedBranchIds !== undefined;
    let assignedBranchIds = [];
    if (formRequestedAssignment) {
        const branches = await resolveValidBranchIds(organizationId, requestedIds);
        if (!branches.ok) {
            return branches;
        }
        assignedBranchIds = branches.ids;
    }
    const primaryBranchId = assignedBranchIds[0] ?? branchId;
    const [organization, branch] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].organization.findUnique({
            where: {
                id: organizationId
            },
            select: {
                name: true
            }
        }),
        primaryBranchId ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findUnique({
            where: {
                id: primaryBranchId
            },
            select: {
                name: true,
                tel: true,
                adresse: true,
                ville: true,
                commune: true,
                province: true
            }
        }) : Promise.resolve(null)
    ]);
    const branchAddress = branch ? [
        branch.adresse,
        branch.commune,
        branch.ville,
        branch.province
    ].map((part)=>part?.trim()).filter(Boolean).join(", ") : undefined;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$admin$2d$created$2d$user$2d$password$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["stashAdminCreatedUserPlainPassword"])(emailLower, password, {
        role: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2d$role$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["orgRoleLabel"])(orgRole),
        organizationName: organization?.name,
        branchName: branch?.name,
        branchPhone: branch?.tel?.trim() || undefined,
        branchAddress: branchAddress || undefined,
        phone: telephone,
        organizationId,
        branchId: primaryBranchId || undefined
    });
    let userId = null;
    try {
        const sexeMap = {
            masculin: "M",
            feminin: "F"
        };
        // createUser = plugin admin (user:create). Après garde org member:create,
        // appel serveur sans headers — voir createUserForOrganizationMember.
        const created = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$create$2d$organization$2d$user$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createUserForOrganizationMember"])({
            email: emailLower,
            name,
            password,
            data: {
                prenom: prenom?.trim() || null,
                postnom: postnom?.trim() || null,
                sexe: sexeMap[sexe],
                telephone,
                dateOfBirth,
                address,
                statusUser: normalizeStatusUser(statusUser)
            }
        });
        const user = created?.user;
        if (!user?.id) {
            return {
                ok: false,
                message: "Création du compte impossible (réponse inattendue)."
            };
        }
        userId = user.id;
        const imageUrl = image?.trim();
        if (imageUrl) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.update({
                where: {
                    id: user.id
                },
                data: {
                    image: imageUrl
                }
            });
        }
        // addMember est server-only ; headers utiles pour le contexte org, pas pour
        // autoriser la création de compte (déjà couverte par la garde + createUser).
        const member = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["auth"].api.addMember({
            body: {
                userId: user.id,
                role: orgRole,
                organizationId
            },
            headers: h
        });
        if (!member) {
            return {
                ok: false,
                message: "Membre introuvable après création."
            };
        }
        if (formRequestedAssignment) {
            const synced = await syncMemberBranches({
                memberId: member.id,
                organizationId,
                branchIds: assignedBranchIds,
                branchRole: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$to$2d$branch$2d$role$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["orgRoleToBranchRole"])(orgRole),
                orgRole,
                branchCycles
            });
            if (!synced.ok) {
                return synced;
            }
        } else if (implicitAllBranches) {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$ensure$2d$owner$2d$personnel$2d$in$2d$branches$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureOwnerPersonnelInAllBranches"])({
                organizationId,
                memberId: member.id
            });
        }
        if (options?.revalidateMembersPage) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/admin/organizations/${organizationId}/members`, "page");
        }
        return {
            ok: true,
            userId: user.id,
            memberId: member.id
        };
    } catch (e) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$admin$2d$created$2d$user$2d$password$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["consumeAdminCreatedUserPlainPassword"])(emailLower);
        if (userId) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.delete({
                where: {
                    id: userId
                }
            }).catch(()=>undefined);
        }
        return {
            ok: false,
            message: errMessage(e)
        };
    }
}
async function updateOrganizationMemberAction(input) {
    const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$members$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["updateOrgMemberSchema"].safeParse(input);
    if (!parsed.success) {
        return {
            ok: false,
            message: zodFirstMessage(parsed.error)
        };
    }
    const { organizationId, memberId, orgRole, branchIds, branchCycles, email, nom, postnom, prenom, image, dateOfBirth } = parsed.data;
    const guard = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$has$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["guardOrganizationMemberPermission"])(organizationId, {
        member: [
            "update"
        ]
    });
    if (!guard.ok) {
        return {
            ok: false,
            message: guard.message
        };
    }
    if (!await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$org$2f$assignable$2d$org$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["organizationRoleExists"])(organizationId, orgRole)) {
        return {
            ok: false,
            message: "Rôle d’organisation invalide."
        };
    }
    const currentMember = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
        where: {
            id: memberId,
            organizationId
        },
        select: {
            role: true
        }
    });
    if (!currentMember) {
        return {
            ok: false,
            message: "Membre introuvable."
        };
    }
    const implicitAllBranches = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memberHasImplicitAllBranchAccess"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$role$2d$labels$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["preserveOrganizationOwnerRole"])(currentMember.role, orgRole));
    let syncedBranchIds = [];
    if (!implicitAllBranches) {
        const branches = await resolveValidBranchIds(organizationId, branchIds ?? []);
        if (!branches.ok) {
            return branches;
        }
        syncedBranchIds = branches.ids;
    }
    const h = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["headers"])();
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$organization$2d$member$2d$operations$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["updateOrganizationMemberRole"])({
            organizationId,
            memberId,
            role: orgRole,
            bypassBetterAuthMembership: guard.bypassed
        }, h);
        if (!implicitAllBranches) {
            const synced = await syncMemberBranches({
                memberId,
                organizationId,
                branchIds: syncedBranchIds,
                branchRole: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$org$2d$role$2d$to$2d$branch$2d$role$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["orgRoleToBranchRole"])(orgRole),
                orgRole,
                branchCycles
            });
            if (!synced.ok) {
                return synced;
            }
        } else {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$ensure$2d$owner$2d$personnel$2d$in$2d$branches$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureOwnerPersonnelInAllBranches"])({
                organizationId,
                memberId
            });
        }
        const memberRow = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
            where: {
                id: memberId,
                organizationId
            },
            select: {
                userId: true,
                user: {
                    select: {
                        email: true
                    }
                }
            }
        });
        if (!memberRow) {
            return {
                ok: false,
                message: "Membre introuvable."
            };
        }
        const emailLower = email.trim().toLowerCase();
        const taken = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.findFirst({
            where: {
                email: emailLower,
                id: {
                    not: memberRow.userId
                }
            },
            select: {
                id: true
            }
        });
        if (taken) {
            return {
                ok: false,
                message: "Cet email est déjà utilisé par un autre compte."
            };
        }
        const imageUrl = image?.trim();
        const previousEmail = memberRow.user.email?.trim().toLowerCase() ?? "";
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.update({
            where: {
                id: memberRow.userId
            },
            data: {
                email: emailLower,
                archivedEmail: null,
                ...nom ? {
                    name: nom.trim()
                } : {},
                ...postnom ? {
                    postnom: postnom.trim()
                } : {},
                ...prenom ? {
                    prenom: prenom.trim()
                } : {},
                ...imageUrl ? {
                    image: imageUrl
                } : {},
                dateOfBirth
            }
        });
        if (previousEmail && previousEmail !== emailLower) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].account.updateMany({
                where: {
                    userId: memberRow.userId,
                    providerId: "credential",
                    accountId: previousEmail
                },
                data: {
                    accountId: emailLower
                }
            });
        }
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/admin/organizations/${organizationId}/members`, "page");
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/admin/organizations/${organizationId}/members/${memberId}/edit`, "page");
        return {
            ok: true
        };
    } catch (e) {
        return {
            ok: false,
            message: errMessage(e)
        };
    }
}
async function updateUserAction(input) {
    const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$members$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["updateUserSchema"].safeParse(input);
    if (!parsed.success) {
        return {
            ok: false,
            message: zodFirstMessage(parsed.error)
        };
    }
    const { id, nom, postnom, prenom, dateOfBirth, sexe, telephone, email, address } = parsed.data;
    try {
        const existUser = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.findUnique({
            where: {
                id
            }
        });
        if (!existUser) {
            return {
                ok: false,
                message: "L'utilisateur n'existe pas"
            };
        }
        const sexeMap = {
            masculin: "M",
            feminin: "F"
        };
        const emailLower = email.trim().toLowerCase();
        const taken = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.findFirst({
            where: {
                email: emailLower,
                id: {
                    not: id
                }
            },
            select: {
                id: true
            }
        });
        if (taken) {
            return {
                ok: false,
                message: "Cet email est deja utilise par un autre compte."
            };
        }
        const previousEmail = existUser.email?.trim().toLowerCase() ?? "";
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.update({
            where: {
                id: id
            },
            data: {
                name: `${nom} ${postnom} ${prenom}`,
                postnom,
                prenom,
                dateOfBirth,
                email: emailLower,
                archivedEmail: null,
                sexe: sexe ? sexeMap[sexe] : undefined,
                telephone,
                address
            }
        });
        if (previousEmail && previousEmail !== emailLower) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].account.updateMany({
                where: {
                    userId: id,
                    providerId: "credential",
                    accountId: previousEmail
                },
                data: {
                    accountId: emailLower
                }
            });
        }
        return {
            ok: true
        };
    } catch (e) {
        return {
            ok: false,
            message: errMessage(e)
        };
    }
}
async function removeOrganizationMemberAction(input) {
    const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$members$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["removeOrgMemberSchema"].safeParse(input);
    if (!parsed.success) {
        return {
            ok: false,
            message: zodFirstMessage(parsed.error)
        };
    }
    const { organizationId, memberId } = parsed.data;
    const guard = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$has$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["guardOrganizationMemberPermission"])(organizationId, {
        member: [
            "delete"
        ]
    });
    if (!guard.ok) {
        return {
            ok: false,
            message: guard.message
        };
    }
    const h = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["headers"])();
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$organization$2d$member$2d$operations$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["removeOrganizationMember"])({
            organizationId,
            memberIdOrEmail: memberId,
            bypassBetterAuthMembership: guard.bypassed
        }, h);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/admin/organizations/${organizationId}/members`, "page");
        return {
            ok: true
        };
    } catch (e) {
        return {
            ok: false,
            message: errMessage(e)
        };
    }
}
function memberHasOwnerRole(role) {
    return role.split(",").map((item)=>item.trim().toLowerCase()).includes(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORG_ROLE"].OWNER);
}
async function deleteOrganizationMemberPermanentlyAction(input) {
    const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$members$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["removeOrgMemberSchema"].safeParse(input);
    if (!parsed.success) {
        return {
            ok: false,
            message: zodFirstMessage(parsed.error)
        };
    }
    const { organizationId, memberId } = parsed.data;
    const guard = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$has$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["guardOrganizationMemberPermission"])(organizationId, {
        member: [
            "delete"
        ]
    });
    if (!guard.ok) {
        return {
            ok: false,
            message: guard.message
        };
    }
    try {
        const member = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
            where: {
                id: memberId,
                organizationId
            },
            select: {
                id: true,
                userId: true,
                role: true,
                branchMember: {
                    select: {
                        branch: {
                            select: {
                                name: true
                            }
                        },
                        _count: {
                            select: {
                                teacher: true,
                                parent: true,
                                student: true,
                                personel: true,
                                schedule: true
                            }
                        }
                    }
                }
            }
        });
        if (!member) {
            return {
                ok: false,
                message: "Membre introuvable."
            };
        }
        if (member.userId === guard.context.userId) {
            return {
                ok: false,
                message: "Vous ne pouvez pas supprimer définitivement votre propre compte."
            };
        }
        if (memberHasOwnerRole(member.role)) {
            const otherOwners = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findMany({
                where: {
                    organizationId,
                    id: {
                        not: member.id
                    },
                    isArchived: false
                },
                select: {
                    role: true
                }
            });
            const hasOtherOwner = otherOwners.some((row)=>memberHasOwnerRole(row.role));
            if (!hasOtherOwner) {
                return {
                    ok: false,
                    message: "Impossible de supprimer le dernier propriétaire de l’organisation."
                };
            }
        }
        const blocked = member.branchMember.filter((row)=>branchMemberHasLinkedProfile(row._count));
        const canCascade = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isOrganizationOwnerSession"])(guard.context.session);
        if (blocked.length > 0 && !canCascade) {
            const names = blocked.map((row)=>row.branch.name).join(", ");
            return {
                ok: false,
                message: `Impossible de supprimer définitivement ce membre : un profil (élève, enseignant, parent ou personnel) existe encore dans : ${names}. Supprimez d’abord ces profils.`
            };
        }
        if (canCascade) {
            const purged = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$purge$2d$branch$2d$person$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["purgeOrganizationMemberProfiles"])({
                memberId: member.id,
                organizationId
            });
            if (!purged.ok) {
                return {
                    ok: false,
                    message: purged.message
                };
            }
        }
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
            await tx.session.updateMany({
                where: {
                    userId: member.userId,
                    activeOrganizationId: organizationId
                },
                data: {
                    activeOrganizationId: null,
                    activeBranchId: null
                }
            });
            const leftoverBranchMembers = await tx.branchMember.findMany({
                where: {
                    memberId: member.id
                },
                select: {
                    id: true
                }
            });
            const leftoverIds = leftoverBranchMembers.map((row)=>row.id);
            if (leftoverIds.length > 0) {
                await tx.schedule.updateMany({
                    where: {
                        createdBy: {
                            in: leftoverIds
                        }
                    },
                    data: {
                        createdBy: null
                    }
                });
            }
            await tx.branchMember.deleteMany({
                where: {
                    memberId: member.id
                }
            });
            await tx.member.delete({
                where: {
                    id: member.id
                }
            });
            const remainingMembers = await tx.member.count({
                where: {
                    userId: member.userId
                }
            });
            if (remainingMembers === 0) {
                await tx.user.delete({
                    where: {
                        id: member.userId
                    }
                });
            }
        });
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/admin/organizations/${organizationId}/members`, "page");
        return {
            ok: true
        };
    } catch (e) {
        return {
            ok: false,
            message: errMessage(e)
        };
    }
}
async function archiveOrganizationMemberAction(input) {
    const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$members$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["archiveOrgMemberSchema"].safeParse(input);
    if (!parsed.success) {
        return {
            ok: false,
            message: zodFirstMessage(parsed.error)
        };
    }
    const { organizationId, memberId, archive } = parsed.data;
    const guard = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$has$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["guardOrganizationMemberPermission"])(organizationId, {
        member: [
            "update"
        ]
    });
    if (!guard.ok) {
        return {
            ok: false,
            message: guard.message
        };
    }
    try {
        const member = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
            where: {
                id: memberId,
                organizationId
            },
            select: {
                id: true,
                userId: true,
                isArchived: true
            }
        });
        if (!member) {
            return {
                ok: false,
                message: "Membre introuvable."
            };
        }
        if (archive && member.isArchived) {
            return {
                ok: false,
                message: "Ce membre est déjà archivé."
            };
        }
        if (!archive && !member.isArchived) {
            return {
                ok: false,
                message: "Ce membre est déjà actif."
            };
        }
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.update({
            where: {
                id: member.id
            },
            data: archive ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$archive$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buildIsArchivedUpdate"])(guard.context.userId) : {
                isArchived: false,
                archivedAt: null,
                archivedById: null
            }
        });
        if (archive) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].session.updateMany({
                where: {
                    userId: member.userId,
                    activeOrganizationId: organizationId
                },
                data: {
                    activeOrganizationId: null,
                    activeBranchId: null
                }
            });
        }
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/admin/organizations/${organizationId}/members`, "page");
        return {
            ok: true
        };
    } catch (e) {
        return {
            ok: false,
            message: errMessage(e)
        };
    }
}
async function getOrganizationMemberAction(organizationId, memberId) {
    const guard = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$has$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["guardOrganizationMemberPermission"])(organizationId, {
        member: [
            "read"
        ]
    });
    if (!guard.ok) {
        return {
            ok: false,
            message: guard.message
        };
    }
    try {
        const member = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
            where: {
                id: memberId,
                organizationId
            },
            select: {
                id: true,
                userId: true,
                role: true,
                user: {
                    select: {
                        id: true,
                        email: true,
                        archivedEmail: true,
                        name: true,
                        postnom: true,
                        prenom: true,
                        image: true,
                        dateOfBirth: true
                    }
                }
            }
        });
        if (!member) {
            return {
                ok: false,
                message: "Membre introuvable."
            };
        }
        return {
            ok: true,
            member
        };
    } catch (e) {
        return {
            ok: false,
            message: errMessage(e)
        };
    }
}
async function listOrganizationActiveBranchesAction(organizationId) {
    const guard = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$has$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["guardOrganizationMemberPermission"])(organizationId, {
        member: [
            "read"
        ]
    });
    if (!guard.ok) {
        return {
            ok: false,
            message: guard.message
        };
    }
    try {
        const branches = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findMany({
            where: {
                organizationId,
                isActive: true
            },
            select: {
                id: true,
                name: true,
                code: true,
                typebranch: true,
                cycles: {
                    where: {
                        isActive: true
                    },
                    select: {
                        cycle: true,
                        sortOrder: true,
                        isActive: true
                    },
                    orderBy: {
                        sortOrder: "asc"
                    }
                }
            },
            orderBy: {
                name: "asc"
            }
        });
        return {
            ok: true,
            branches: branches.map((branch)=>{
                const cycles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBranchCycles"])(branch);
                return {
                    id: branch.id,
                    name: branch.name,
                    code: branch.code,
                    typebranch: String(branch.typebranch),
                    cycles: cycles.map((cycle)=>({
                            value: cycle,
                            label: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cycleLabel"])(cycle)
                        })),
                    isMultiCycle: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isMultiCycleBranch"])(branch)
                };
            })
        };
    } catch (e) {
        return {
            ok: false,
            message: errMessage(e)
        };
    }
}
async function listOrganizationMemberAssignedBranchesAction(organizationId, memberId) {
    const guard = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$has$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["guardOrganizationMemberPermission"])(organizationId, {
        member: [
            "read"
        ]
    });
    if (!guard.ok) {
        return {
            ok: false,
            message: guard.message
        };
    }
    try {
        const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.findMany({
            where: {
                memberId,
                member: {
                    organizationId
                },
                branch: {
                    organizationId,
                    isActive: true
                }
            },
            select: {
                branchId: true,
                memberCycles: {
                    select: {
                        cycle: true
                    }
                }
            },
            orderBy: {
                createdAt: "asc"
            }
        });
        const branchCycles = {};
        for (const row of rows){
            branchCycles[row.branchId] = row.memberCycles.map((c)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(c.cycle));
        }
        return {
            ok: true,
            branchIds: rows.map((row)=>row.branchId),
            branchCycles
        };
    } catch (e) {
        return {
            ok: false,
            message: errMessage(e)
        };
    }
}
async function listOrganizationMembersAction(organizationId) {
    const guard = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$has$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["guardOrganizationMemberPermission"])(organizationId, {
        member: [
            "read"
        ]
    });
    if (!guard.ok) {
        return {
            ok: false,
            message: guard.message
        };
    }
    try {
        const session = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["auth"].api.getSession({
            headers: await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["headers"])()
        });
        const viewerUserId = session?.user?.id;
        const viewerMember = viewerUserId ? await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
            where: {
                userId: viewerUserId,
                organizationId
            },
            select: {
                id: true,
                role: true,
                userId: true,
                branchMember: {
                    where: {
                        branch: {
                            organizationId,
                            isActive: true
                        }
                    },
                    select: {
                        branchId: true,
                        memberCycles: {
                            select: {
                                cycle: true
                            }
                        }
                    }
                }
            }
        }) : null;
        const seeAll = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["sessionCanViewAllDirectoryUsers"])(session, viewerMember?.role);
        const viewerIsCaissier = !seeAll && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$global$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isCycleGlobalRole"])(viewerMember?.role);
        const members = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findMany({
            where: {
                organizationId
            },
            select: {
                id: true,
                userId: true,
                role: true,
                isArchived: true,
                createdAt: true,
                user: {
                    select: {
                        id: true,
                        email: true,
                        archivedEmail: true,
                        name: true,
                        postnom: true,
                        prenom: true,
                        image: true,
                        telephone: true,
                        address: true
                    }
                },
                branchMember: {
                    where: {
                        branch: {
                            organizationId,
                            isActive: true
                        }
                    },
                    select: {
                        branchId: true,
                        memberCycles: {
                            select: {
                                cycle: true
                            }
                        },
                        branch: {
                            select: {
                                id: true,
                                name: true
                            }
                        }
                    },
                    orderBy: {
                        createdAt: "asc"
                    }
                }
            },
            orderBy: [
                {
                    isArchived: "asc"
                },
                {
                    createdAt: "desc"
                }
            ]
        });
        const viewerBranchIds = new Set((viewerMember?.branchMember ?? []).map((row)=>row.branchId));
        const viewerCyclesByBranch = new Map();
        for (const row of viewerMember?.branchMember ?? []){
            viewerCyclesByBranch.set(row.branchId, new Set(row.memberCycles.map((c)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(c.cycle))));
        }
        const visible = seeAll ? members : members.filter((member)=>{
            if (member.userId === viewerUserId) return true;
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$global$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canViewAllDirectoryUsers"])(member.role)) return true;
            const sharedBranches = member.branchMember.filter((bm)=>viewerBranchIds.has(bm.branchId));
            if (!sharedBranches.length) return false;
            // Même branche : caissier voit tous les users de ses branches.
            if (viewerIsCaissier) return true;
            return sharedBranches.some((bm)=>{
                const viewerCycles = viewerCyclesByBranch.get(bm.branchId) ?? new Set();
                const targetCycles = new Set(bm.memberCycles.map((c)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(c.cycle)));
                if (viewerCycles.size === 0 && targetCycles.size === 0) {
                    return true;
                }
                for (const cycle of viewerCycles){
                    if (targetCycles.has(cycle)) return true;
                }
                return false;
            });
        });
        return {
            ok: true,
            members: visible.map((member)=>({
                    id: member.id,
                    userId: member.userId,
                    role: member.role,
                    isArchived: member.isArchived,
                    createdAt: member.createdAt,
                    user: member.user,
                    branches: member.branchMember.map((row)=>row.branch)
                }))
        };
    } catch (e) {
        return {
            ok: false,
            message: errMessage(e)
        };
    }
}
async function getOrganizationMembersReportContextAction(organizationId) {
    const guard = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$has$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["guardOrganizationMemberPermission"])(organizationId, {
        member: [
            "read"
        ]
    });
    if (!guard.ok) {
        return {
            ok: false,
            message: guard.message
        };
    }
    try {
        const organization = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].organization.findUnique({
            where: {
                id: organizationId
            },
            select: {
                id: true,
                name: true,
                logo: true,
                pdfFontSize: true,
                branches: {
                    where: {
                        isActive: true
                    },
                    orderBy: {
                        name: "asc"
                    },
                    take: 1,
                    select: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$resolve$2d$school$2d$branding$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["schoolReportBranchSelect"]
                }
            }
        });
        if (!organization) {
            return {
                ok: false,
                message: "Organisation introuvable."
            };
        }
        const locale = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$resolve$2d$preferred$2d$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolvePreferredLocale"])();
        const fallbackBranch = organization.branches[0];
        if (fallbackBranch) {
            return {
                ok: true,
                context: {
                    ...await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$resolve$2d$school$2d$branding$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buildLocalizedSchoolReportContext"])(fallbackBranch, {
                        locale
                    }),
                    schoolName: organization.name,
                    branchName: organization.name,
                    branchId: ""
                }
            };
        }
        return {
            ok: true,
            context: {
                organizationId: organization.id,
                branchId: "",
                schoolName: organization.name,
                locale,
                branchName: organization.name,
                logoUrl: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$resolve$2d$school$2d$branding$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveReportLogoUrl"])(null, organization.logo),
                generatedAt: new Date().toISOString(),
                pdfFontSize: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$pdf$2d$font$2d$scale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parsePdfFontSize"])(organization.pdfFontSize)
            }
        };
    } catch (e) {
        return {
            ok: false,
            message: errMessage(e)
        };
    }
}
;
async function resetUserPasswordAction(input) {
    const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$members$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resetOrgMemberPasswordSchema"].safeParse(input);
    if (!parsed.success) {
        return {
            ok: false,
            message: zodFirstMessage(parsed.error)
        };
    }
    const { organizationId, email: rawEmail } = parsed.data;
    const email = rawEmail.toLowerCase();
    const guard = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$has$2d$organization$2d$permission$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["guardOrganizationMemberPermission"])(organizationId, {
        member: [
            "update"
        ]
    });
    if (!guard.ok) {
        return {
            ok: false,
            message: guard.message
        };
    }
    try {
        const user = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.findFirst({
            where: {
                email
            },
            select: {
                id: true,
                name: true,
                telephone: true,
                members: {
                    where: {
                        organizationId
                    },
                    select: {
                        id: true,
                        branchMember: {
                            where: {
                                branch: {
                                    organizationId
                                },
                                role: {
                                    in: [
                                        "PARENT",
                                        "STUDENT",
                                        "TEACHER"
                                    ]
                                }
                            },
                            take: 1,
                            orderBy: {
                                createdAt: "desc"
                            },
                            select: {
                                branch: {
                                    select: {
                                        id: true,
                                        name: true
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });
        if (!user) {
            return {
                ok: false,
                message: "Utilisateur introuvable"
            };
        }
        if (user.members.length === 0) {
            return {
                ok: false,
                message: "Cet utilisateur n'est pas membre de cette organisation."
            };
        }
        const branchName = user.members[0]?.branchMember[0]?.branch?.name ?? null;
        const memberBranchId = user.members[0]?.branchMember[0]?.branch?.id ?? null;
        const plainPassword = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$generate$2d$password$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["generateSecurePassword"])(16);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$admin$2d$created$2d$user$2d$password$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["stashAdminCreatedUserPlainPassword"])(email, plainPassword);
        // 🔐 Hash le mot de passe AVANT de le stocker
        const hashedPassword = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$better$2d$auth$2f$dist$2f$crypto$2f$password$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hashPassword"])(plainPassword);
        // Option B: Si le password est dans la table Account (Better Auth standard)
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].account.updateMany({
            where: {
                userId: user.id,
                providerId: "credential"
            },
            data: {
                password: hashedPassword
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.update({
            where: {
                id: user.id
            },
            data: {
                mustChangePassword: true
            }
        });
        const hasPhone = Boolean(user.telephone?.trim());
        const notifyPayload = {
            to: email,
            phone: user.telephone,
            name: user.name,
            temporaryPassword: plainPassword,
            branchName,
            organizationId,
            branchId: memberBranchId
        };
        // Budget UI : ne jamais attendre le 504 nginx (~60s). Suite en arrière-plan.
        const NOTIFY_BUDGET_MS = 10_000;
        const notifyPromise = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$reset$2d$password$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendResetPasswordEmail"])(notifyPayload);
        const raced = await Promise.race([
            notifyPromise.then((result)=>({
                    kind: "done",
                    result
                })),
            new Promise((resolve)=>{
                setTimeout(()=>resolve({
                        kind: "timeout"
                    }), NOTIFY_BUDGET_MS);
            })
        ]);
        if (raced.kind === "timeout") {
            void notifyPromise.then((result)=>{
                // eslint-disable-next-line no-console
                console.info(`[resetUserPassword] notify late email=${result.emailSent} wa=${result.whatsappSent}${result.whatsappError ? ` err=${result.whatsappError}` : ""}`);
            }).catch((error)=>{
                // eslint-disable-next-line no-console
                console.warn("[resetUserPassword] notify late fail:", error instanceof Error ? error.message : error);
            }).finally(()=>{
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$admin$2d$created$2d$user$2d$password$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["consumeAdminCreatedUserPlainPassword"])(email);
            });
            const { getWhatsAppRuntimeConfig, isInboxProvider } = await __turbopack_context__.A("[project]/lib/whatsapp-settings.ts [app-rsc] (ecmascript, async loader)");
            const config = await getWhatsAppRuntimeConfig(organizationId);
            const mobileChannel = isInboxProvider(config.provider) ? "klambo" : "whatsapp";
            return {
                ok: true,
                whatsappSent: false,
                hasPhone,
                notifyQueued: true,
                whatsappError: `Notification en cours. Vérifiez email / ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notify$2f$mobile$2d$channel$2d$label$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mobileChannelLabel"])(mobileChannel)}.`,
                mobileChannel
            };
        }
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$admin$2d$created$2d$user$2d$password$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["consumeAdminCreatedUserPlainPassword"])(email);
        return {
            ok: true,
            whatsappSent: raced.result.whatsappSent,
            hasPhone,
            whatsappError: raced.result.whatsappError,
            mobileChannel: raced.result.mobileChannel
        };
    } catch (e) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$admin$2d$created$2d$user$2d$password$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["consumeAdminCreatedUserPlainPassword"])(email);
        return {
            ok: false,
            message: errMessage(e)
        };
    }
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    createOrganizationMemberAction,
    updateOrganizationMemberAction,
    updateUserAction,
    removeOrganizationMemberAction,
    deleteOrganizationMemberPermanentlyAction,
    archiveOrganizationMemberAction,
    getOrganizationMemberAction,
    listOrganizationActiveBranchesAction,
    listOrganizationMemberAssignedBranchesAction,
    listOrganizationMembersAction,
    getOrganizationMembersReportContextAction,
    resetUserPasswordAction
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createOrganizationMemberAction, "6024f0c84c93e008a8f4ce5d2241657172b479c551", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(updateOrganizationMemberAction, "4007cb8c1edb8d699562175f86af584a0396733fb4", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(updateUserAction, "406c9438224a6e8e9e53d64bbd713b7f4dfa41cb49", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(removeOrganizationMemberAction, "40f89ce9696080b27a34044882ae78471d357d209b", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteOrganizationMemberPermanentlyAction, "4002d7057a20b9568339f69800d2556d2214cb27ef", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(archiveOrganizationMemberAction, "40bb8e985543d4bdc0d8c72c38a480818a190ed9ec", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getOrganizationMemberAction, "605f2a438f24578d0f71fefaf6874241185b8d13a1", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(listOrganizationActiveBranchesAction, "402f0860b94bd80d7eac5d2114bc81553e1f250f82", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(listOrganizationMemberAssignedBranchesAction, "601379782da35a8b9ccf6fe04c2dc48d77e7beff4d", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(listOrganizationMembersAction, "405b1eae0478c337753a387d07cab6263b374f0359", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getOrganizationMembersReportContextAction, "40894b3a1703ce0a6e908407cfc3e24fb52687d1bb", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(resetUserPasswordAction, "406d0b17ad8d55922624cf738a220585263fa6c1bf", null);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/app/components/depot-candidature/job-application.actions.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

/* __next_internal_action_entry_do_not_use__ [{"004816be4ed14510454a4bbd44c52bdb2d9a4d3a25":"getActiveBranchesForJobApplication","406ae70a507b272e889825b4308f87b53da89a8c08":"submitJobApplication","7f238fa145fa8e9ec35f68a56ffcd54f9892c518b8":"getJobApplicationReportContextAction","7f5015d1c1b630ecce9976ec028258b1cbfed9e442":"rejectJobApplicationAction","7f7c7e07c8115ff9e2186a859dfeae7e7c73411220":"hireJobApplicationAction","7f8f3d9f31a8460ece7a7d3dd83aacc788d0ae6da0":"getJobApplicationDetailAction","7fb3d9508adb08d25ce4dca2ed0c7c216a107b8fe0":"acceptJobApplicationAction","7fdb76853895ddf179702ce3350f76a29e813fdd54":"deleteRejectedJobApplicationAction","7feb3b8811f6c7c8f2cb766a38765e9a3d4a561c7a":"getJobApplicationsAction","7ffd7331e33cc611126771160c211c722f80c253c2":"reviewJobApplicationAction"},"",""] */ __turbopack_context__.s([
    "acceptJobApplicationAction",
    ()=>acceptJobApplicationAction,
    "deleteRejectedJobApplicationAction",
    ()=>deleteRejectedJobApplicationAction,
    "getActiveBranchesForJobApplication",
    ()=>getActiveBranchesForJobApplication,
    "getJobApplicationDetailAction",
    ()=>getJobApplicationDetailAction,
    "getJobApplicationReportContextAction",
    ()=>getJobApplicationReportContextAction,
    "getJobApplicationsAction",
    ()=>getJobApplicationsAction,
    "hireJobApplicationAction",
    ()=>hireJobApplicationAction,
    "rejectJobApplicationAction",
    ()=>rejectJobApplicationAction,
    "reviewJobApplicationAction",
    ()=>reviewJobApplicationAction,
    "submitJobApplication",
    ()=>submitJobApplication
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/cache.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-rsc] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/zsa.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$interfaces$2f$JobApplication$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/interfaces/JobApplication.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$job$2d$application$2d$confirmation$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/send-job-application-confirmation-email.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/get-branch-manager-emails.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$branch$2d$submission$2d$notification$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email/send-branch-submission-notification-email.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/require-branch-context.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$members$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/organizations/[organizationId]/members/actions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$admin$2d$created$2d$user$2d$password$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/admin-created-user-password.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$generate$2d$password$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/generate-password.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$generated$2d$identifiers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/generated-identifiers.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$enrollment$2f$match$2d$class$2d$for$2d$level$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/class-enrollment/match-class-for-level.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$resolve$2d$school$2d$branding$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/reports/resolve-school-branding.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$teacher$2d$assignment$2d$years$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/teacher-assignment-years.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cycle.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/cycle-scope.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$job$2d$application$2d$confirmation$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$branch$2d$submission$2d$notification$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$members$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$teacher$2d$assignment$2d$years$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$job$2d$application$2d$confirmation$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$branch$2d$submission$2d$notification$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$members$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$teacher$2d$assignment$2d$years$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
;
;
;
;
;
function parseDesiredClassTarget(desiredLevels) {
    if (!desiredLevels?.trim()) return null;
    const parts = desiredLevels.split("·").map((part)=>part.trim()).filter(Boolean);
    if (parts.length === 0) return null;
    return {
        level: parts[0],
        sectionName: parts.length >= 3 ? parts[1] : null,
        optionName: parts.length >= 3 ? parts[2] : parts[1] ?? null
    };
}
function parseDesiredSubjects(desiredSubjects) {
    if (!desiredSubjects?.trim()) return [];
    return desiredSubjects.split(/[,;/|]+/).map((item)=>item.trim()).filter(Boolean);
}
/**
 * Si la classe demandée existe déjà dans la branche, affecte l'enseignant
 * aux cours correspondants pour l'année en cours.
 */ async function assignHiredTeacherToDesiredClass(params) {
    const target = parseDesiredClassTarget(params.desiredLevels);
    if (!target?.level) {
        return {
            assigned: 0,
            classNames: [],
            reason: "Niveau non précisé"
        };
    }
    const subjects = parseDesiredSubjects(params.desiredSubjects);
    const [schoolYear, option, classes, courses] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].schoolYear.findFirst({
            where: {
                branchId: params.branchId,
                isCurrentYear: true,
                isArchived: false
            },
            select: {
                id: true
            }
        }),
        target.optionName ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].option.findFirst({
            where: {
                branchId: params.branchId,
                statusOption: true,
                nameOption: {
                    equals: target.optionName,
                    mode: "insensitive"
                }
            },
            select: {
                id: true,
                nameOption: true
            }
        }) : Promise.resolve(null),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].classe.findMany({
            where: {
                branchId: params.branchId,
                OR: [
                    {
                        statusClasse: true
                    },
                    {
                        statusClasse: null
                    }
                ]
            },
            select: {
                id: true,
                nameClasse: true,
                level: true,
                parallel: true,
                optionId: true,
                option: {
                    select: {
                        id: true,
                        nameOption: true
                    }
                }
            },
            orderBy: [
                {
                    parallel: "asc"
                },
                {
                    nameClasse: "asc"
                }
            ]
        }),
        subjects.length > 0 ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].cours.findMany({
            where: {
                branchId: params.branchId,
                AND: [
                    {
                        OR: [
                            {
                                statusCours: true
                            },
                            {
                                statusCours: null
                            }
                        ]
                    },
                    {
                        OR: subjects.map((subject)=>({
                                nameCours: {
                                    contains: subject,
                                    mode: "insensitive"
                                }
                            }))
                    }
                ]
            },
            select: {
                id: true,
                nameCours: true
            }
        }) : Promise.resolve([])
    ]);
    if (!schoolYear) {
        return {
            assigned: 0,
            classNames: [],
            reason: "Aucune année scolaire en cours"
        };
    }
    const matchingClasses = classes.filter((classe)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$class$2d$enrollment$2f$match$2d$class$2d$for$2d$level$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["matchesClassForLevel"])(classe, {
            typebranch: params.typebranch,
            level: target.level,
            optionId: option?.id ?? null,
            optionName: option?.nameOption ?? target.optionName
        }));
    if (matchingClasses.length === 0) {
        return {
            assigned: 0,
            classNames: [],
            reason: `Classe ${target.level} introuvable`
        };
    }
    // Prefer classe simple (sans parallèle), sinon première parallèle.
    const preferredClass = matchingClasses.find((classe)=>!classe.parallel) ?? matchingClasses[0];
    if (courses.length === 0) {
        return {
            assigned: 0,
            classNames: [
                preferredClass.nameClasse
            ],
            reason: "Classe trouvée mais aucun cours correspondant aux matières"
        };
    }
    const existingTitulaire = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teaching.findFirst({
        where: {
            branchId: params.branchId,
            classeId: preferredClass.id,
            schoolYearId: schoolYear.id,
            titulaire: true,
            statusTeaching: {
                not: false
            }
        },
        select: {
            id: true
        }
    });
    let assigned = 0;
    for (const [index, cours] of courses.entries()){
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teaching.findFirst({
            where: {
                classeId: preferredClass.id,
                schoolYearId: schoolYear.id,
                coursId: cours.id
            },
            select: {
                id: true,
                teacherId: true
            }
        });
        const makeTitulaire = !existingTitulaire && index === 0;
        if (existing) {
            if (existing.teacherId === params.teacherId) {
                assigned += 1;
                continue;
            }
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teaching.update({
                where: {
                    id: existing.id
                },
                data: {
                    teacherId: params.teacherId,
                    statusTeaching: true,
                    branchId: params.branchId,
                    ...makeTitulaire ? {
                        titulaire: true
                    } : {}
                }
            });
            assigned += 1;
            continue;
        }
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teaching.create({
            data: {
                branchId: params.branchId,
                teacherId: params.teacherId,
                classeId: preferredClass.id,
                schoolYearId: schoolYear.id,
                coursId: cours.id,
                statusTeaching: true,
                titulaire: makeTitulaire
            }
        });
        assigned += 1;
    }
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$teacher$2d$assignment$2d$years$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["syncTeacherDossierExperienceYears"])({
        teacherId: params.teacherId,
        branchId: params.branchId
    });
    return {
        assigned,
        classNames: assigned > 0 ? [
            preferredClass.nameClasse
        ] : [],
        reason: assigned > 0 ? null : "Aucune affectation créée"
    };
}
async function getActiveBranchesForJobApplication() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findMany({
        where: {
            isActive: true
        },
        orderBy: {
            name: "asc"
        },
        select: {
            id: true,
            name: true,
            ville: true,
            pays: true,
            image: true,
            typebranch: true,
            cycles: {
                where: {
                    isActive: true
                },
                select: {
                    cycle: true,
                    isActive: true,
                    sortOrder: true
                },
                orderBy: {
                    sortOrder: "asc"
                }
            }
        }
    });
}
function createJobApplicationReference() {
    const date = new Date();
    const stamp = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`;
    return `CAN-${stamp}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
}
async function submitJobApplication(raw) {
    const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$interfaces$2f$JobApplication$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jobApplicationInputSchema"].safeParse(raw);
    if (!parsed.success) {
        return {
            success: false,
            message: parsed.error.issues[0]?.message ?? "Formulaire invalide"
        };
    }
    const data = parsed.data;
    const branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findFirst({
        where: {
            id: data.branchId,
            isActive: true
        },
        select: {
            id: true,
            name: true,
            organizationId: true
        }
    });
    if (!branch) {
        return {
            success: false,
            message: "Établissement introuvable."
        };
    }
    const duplicatePending = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].jobApplication.findFirst({
        where: {
            branchId: branch.id,
            email: data.email.toLowerCase(),
            status: {
                in: [
                    "PENDING",
                    "REVIEWED",
                    "ACCEPTED"
                ]
            }
        },
        select: {
            id: true
        }
    });
    if (duplicatePending) {
        return {
            success: false,
            message: "Une candidature est déjà en cours pour cet email dans cet établissement."
        };
    }
    const reference = createJobApplicationReference();
    const dateOfBirth = new Date(data.dateOfBirth);
    if (Number.isNaN(dateOfBirth.getTime())) {
        return {
            success: false,
            message: "Date de naissance invalide."
        };
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].jobApplication.create({
        data: {
            reference,
            branchId: branch.id,
            organizationId: branch.organizationId,
            applicationType: data.applicationType,
            nom: data.nom,
            postnom: data.postnom,
            prenom: data.prenom,
            sexe: data.sexe,
            dateOfBirth,
            telephone: data.telephone,
            email: data.email.toLowerCase(),
            address: data.address,
            photoUrl: data.photoUrl || null,
            desiredSubjects: data.desiredSubjects || null,
            desiredLevels: data.desiredLevels || null,
            desiredCycle: data.desiredCycle ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(data.desiredCycle) : null,
            yearsOfExperience: data.yearsOfExperience ?? null,
            desiredOrgRole: data.desiredOrgRole || null,
            experienceSummary: data.experienceSummary || null,
            educationSummary: data.educationSummary || null,
            skills: data.skills || null,
            availability: data.availability || null,
            motivation: data.motivation || null,
            cvUrl: data.cvUrl,
            coverLetterUrl: data.coverLetterUrl,
            consentAccepted: data.consentAccepted
        }
    });
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$job$2d$application$2d$confirmation$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendJobApplicationConfirmationEmail"])({
            to: data.email.toLowerCase(),
            candidateName: `${data.prenom} ${data.nom}`,
            reference,
            applicationType: data.applicationType,
            branchName: branch.name,
            organizationId: branch.organizationId,
            branchId: branch.id
        });
    } catch (error) {
        console.error("JOB_APPLICATION_CONFIRMATION_EMAIL_ERROR:", error);
    }
    try {
        const managerEmails = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$get$2d$branch$2d$manager$2d$emails$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBranchManagerEmails"])({
            branchId: branch.id,
            organizationId: branch.organizationId,
            kind: "candidature"
        });
        if (managerEmails.length > 0) {
            const { getBranchMessagingLocale, getMessagingTranslator } = await __turbopack_context__.A("[project]/lib/messaging-locale.ts [app-rsc] (ecmascript, async loader)");
            const locale = await getBranchMessagingLocale(branch.id);
            const t = await getMessagingTranslator(locale);
            const roleLabel = data.applicationType === "TEACHER" ? t("common.teacher") : t("common.staff");
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2f$send$2d$branch$2d$submission$2d$notification$2d$email$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendBranchSubmissionNotificationEmail"])({
                to: managerEmails,
                kind: "candidature",
                reference,
                branchName: branch.name,
                submitterName: `${data.prenom} ${data.nom}`.trim(),
                subjectName: roleLabel,
                detailKind: "candidateEmail",
                detailValue: data.email.toLowerCase(),
                organizationId: branch.organizationId,
                branchId: branch.id,
                locale
            });
        }
    } catch (error) {
        console.error("JOB_APPLICATION_BRANCH_NOTIFY_EMAIL_ERROR:", error);
    }
    return {
        success: true,
        message: "Votre candidature a été envoyée. Un email de confirmation vous a été adressé.",
        reference
    };
}
async function requireJobApplicationContext() {
    const context = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    const branchMember = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.findFirst({
        where: {
            branchId: context.branchId,
            member: {
                userId: context.userId,
                organizationId: context.organizationId
            }
        },
        select: {
            role: true
        }
    });
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canManageOrganization"])(context.session, branchMember?.role)) {
        throw new Error("Vous n'avez pas la permission de gérer les candidatures.");
    }
    return context;
}
async function getAvailableUsername(base) {
    let candidate = base;
    let suffix = 1;
    while(await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.findUnique({
        where: {
            username: candidate
        }
    })){
        suffix += 1;
        candidate = `${base}-${suffix}`;
    }
    return candidate;
}
const getJobApplicationsAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].handler(async ()=>{
    const { branchId, organizationId, userId, session } = await requireJobApplicationContext();
    const [orgMember, branchMember] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
            where: {
                userId,
                organizationId
            },
            select: {
                role: true
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.findFirst({
            where: {
                branchId,
                member: {
                    userId,
                    organizationId
                }
            },
            select: {
                id: true
            }
        })
    ]);
    const accessibleCycles = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveAccessibleCycles"])({
        branchId,
        branchMemberId: branchMember?.id ?? null,
        orgRole: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["primaryOrgRoleFromSession"])(session, orgMember?.role)
    });
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].jobApplication.findMany({
        where: {
            branchId,
            organizationId,
            status: {
                in: [
                    "PENDING",
                    "REVIEWED",
                    "ACCEPTED",
                    "REJECTED",
                    "HIRED"
                ]
            },
            ...accessibleCycles.length > 0 ? {
                OR: [
                    {
                        desiredCycle: null
                    },
                    {
                        desiredCycle: {
                            in: accessibleCycles
                        }
                    }
                ]
            } : {
                id: "__none__"
            }
        },
        orderBy: {
            createdAt: "desc"
        },
        take: 100,
        select: {
            id: true,
            reference: true,
            status: true,
            applicationType: true,
            nom: true,
            postnom: true,
            prenom: true,
            email: true,
            telephone: true,
            desiredSubjects: true,
            desiredLevels: true,
            desiredCycle: true,
            desiredOrgRole: true,
            yearsOfExperience: true,
            cvUrl: true,
            coverLetterUrl: true,
            photoUrl: true,
            createdAt: true
        }
    });
});
const getJobApplicationReportContextAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].handler(async ()=>{
    const { branchId, organizationId } = await requireJobApplicationContext();
    const branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findFirst({
        where: {
            id: branchId,
            organizationId
        },
        select: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$resolve$2d$school$2d$branding$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["schoolReportBranchSelect"]
    });
    if (!branch) throw new Error("Branche active introuvable");
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$resolve$2d$school$2d$branding$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buildLocalizedSchoolReportContext"])(branch);
});
const getJobApplicationDetailAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    applicationId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1)
})).handler(async ({ input })=>{
    const { branchId, organizationId } = await requireJobApplicationContext();
    const application = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].jobApplication.findFirst({
        where: {
            id: input.applicationId,
            branchId,
            organizationId
        }
    });
    if (!application) {
        throw new Error("Candidature introuvable.");
    }
    return application;
});
const reviewJobApplicationAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    applicationId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1)
})).handler(async ({ input })=>{
    const { branchId, organizationId, userId } = await requireJobApplicationContext();
    const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].jobApplication.updateMany({
        where: {
            id: input.applicationId,
            branchId,
            organizationId,
            status: "PENDING"
        },
        data: {
            status: "REVIEWED",
            reviewedById: userId,
            reviewedAt: new Date()
        }
    });
    if (updated.count !== 1) {
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].jobApplication.findFirst({
            where: {
                id: input.applicationId,
                branchId,
                organizationId,
                status: {
                    in: [
                        "REVIEWED",
                        "ACCEPTED"
                    ]
                }
            },
            select: {
                id: true
            }
        });
        if (!existing) {
            throw new Error("Cette candidature n'est plus disponible.");
        }
    }
    return {
        applicationId: input.applicationId
    };
});
const acceptJobApplicationAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    applicationId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1)
})).handler(async ({ input })=>{
    const { branchId, organizationId, userId } = await requireJobApplicationContext();
    const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].jobApplication.updateMany({
        where: {
            id: input.applicationId,
            branchId,
            organizationId,
            status: {
                in: [
                    "PENDING",
                    "REVIEWED"
                ]
            }
        },
        data: {
            status: "ACCEPTED",
            acceptedById: userId,
            acceptedAt: new Date()
        }
    });
    if (updated.count !== 1) {
        throw new Error("Cette candidature n'est plus disponible.");
    }
    return {
        applicationId: input.applicationId
    };
});
const rejectJobApplicationAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    applicationId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1),
    reason: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().min(3, "Motif requis")
})).handler(async ({ input })=>{
    const { branchId, organizationId, userId } = await requireJobApplicationContext();
    const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].jobApplication.updateMany({
        where: {
            id: input.applicationId,
            branchId,
            organizationId,
            status: {
                in: [
                    "PENDING",
                    "REVIEWED",
                    "ACCEPTED"
                ]
            }
        },
        data: {
            status: "REJECTED",
            rejectedReason: input.reason,
            reviewedById: userId,
            reviewedAt: new Date()
        }
    });
    if (updated.count !== 1) {
        throw new Error("Cette candidature n'est plus disponible.");
    }
    return {
        applicationId: input.applicationId
    };
});
const deleteRejectedJobApplicationAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    applicationId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1)
})).handler(async ({ input })=>{
    const { branchId, organizationId } = await requireJobApplicationContext();
    const deleted = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].jobApplication.deleteMany({
        where: {
            id: input.applicationId,
            branchId,
            organizationId,
            status: "REJECTED"
        }
    });
    if (deleted.count !== 1) {
        throw new Error("Seules les candidatures refusées peuvent être supprimées définitivement.");
    }
    return {
        applicationId: input.applicationId
    };
});
const hireJobApplicationAction = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].input(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    applicationId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1)
})).handler(async ({ input })=>{
    const { branchId, organizationId, userId } = await requireJobApplicationContext();
    const application = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].jobApplication.findFirst({
        where: {
            id: input.applicationId,
            branchId,
            organizationId,
            status: "ACCEPTED"
        }
    });
    if (!application) {
        throw new Error("Seules les candidatures acceptées peuvent être embauchées.");
    }
    const existingUser = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.findFirst({
        where: {
            email: application.email
        },
        select: {
            id: true
        }
    });
    if (existingUser) {
        throw new Error("Un compte existe déjà avec cet email. Utilisez la gestion manuelle des utilisateurs.");
    }
    const usernameBase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$generated$2d$identifiers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["generateSlug"])(`${application.prenom}.${application.nom}`, "candidat");
    const username = await getAvailableUsername(usernameBase);
    const password = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$generate$2d$password$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["generateSecurePassword"])(16);
    const emailLower = application.email.toLowerCase();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$admin$2d$created$2d$user$2d$password$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["stashAdminCreatedUserPlainPassword"])(emailLower, password);
    let createdUserId = null;
    try {
        const orgRole = application.applicationType === "TEACHER" ? "teacher" : application.desiredOrgRole || "gestionnaire";
        const memberResult = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$members$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createOrganizationMemberAction"])({
            name: application.nom,
            prenom: application.prenom,
            postnom: application.postnom,
            sexe: application.sexe,
            telephone: application.telephone,
            email: emailLower,
            address: application.address,
            dateOfBirth: application.dateOfBirth,
            organizationId,
            branchId,
            orgRole
        });
        if (!memberResult.ok) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$admin$2d$created$2d$user$2d$password$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["consumeAdminCreatedUserPlainPassword"])(emailLower);
            throw new Error(memberResult.message);
        }
        createdUserId = memberResult.userId;
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.update({
            where: {
                id: memberResult.userId
            },
            data: {
                username,
                image: application.photoUrl || undefined
            }
        });
        const branchMember = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.create({
            data: {
                memberId: memberResult.memberId,
                branchId,
                role: application.applicationType === "TEACHER" ? "TEACHER" : "DIRECTOR"
            }
        });
        let teacherId = null;
        let personnelId = null;
        if (application.applicationType === "TEACHER") {
            const teacher = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacher.create({
                data: {
                    branchMemberId: branchMember.id
                }
            });
            teacherId = teacher.id;
        } else {
            const personnel = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].personnel.create({
                data: {
                    branchMemberId: branchMember.id
                }
            });
            personnelId = personnel.id;
        }
        const hired = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].jobApplication.updateMany({
            where: {
                id: application.id,
                status: "ACCEPTED"
            },
            data: {
                status: "HIRED",
                hiredById: userId,
                hiredAt: new Date(),
                teacherId,
                personnelId
            }
        });
        if (hired.count !== 1) {
            throw new Error("Impossible de finaliser l'embauche.");
        }
        let teachingAssignment = {
            assigned: 0,
            classNames: [],
            reason: null
        };
        if (application.applicationType === "TEACHER" && teacherId) {
            const branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findUnique({
                where: {
                    id: branchId
                },
                select: {
                    typebranch: true
                }
            });
            teachingAssignment = await assignHiredTeacherToDesiredClass({
                branchId,
                teacherId,
                typebranch: branch?.typebranch ?? null,
                desiredLevels: application.desiredLevels,
                desiredSubjects: application.desiredSubjects
            });
        }
        // L’email d’identifiants (avec rôle) est envoyé par le hook Better Auth
        // après createOrganizationMemberAction — pas de second envoi ici.
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$admin$2d$created$2d$user$2d$password$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["consumeAdminCreatedUserPlainPassword"])(emailLower);
        const base = `/admin/organizations/${organizationId}/branches/${branchId}`;
        // Pas de revalidate sur candidatures : le client recharge en soft sans scroll jump.
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`${base}/teacher`);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`${base}/personnel`);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`${base}/teaching`);
        return {
            applicationId: application.id,
            teacherId,
            personnelId,
            teachingAssignment
        };
    } catch (error) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$admin$2d$created$2d$user$2d$password$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["consumeAdminCreatedUserPlainPassword"])(emailLower);
        if (createdUserId) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.delete({
                where: {
                    id: createdUserId
                }
            }).catch(()=>undefined);
        }
        throw error;
    }
});
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getActiveBranchesForJobApplication,
    submitJobApplication,
    getJobApplicationsAction,
    getJobApplicationReportContextAction,
    getJobApplicationDetailAction,
    reviewJobApplicationAction,
    acceptJobApplicationAction,
    rejectJobApplicationAction,
    deleteRejectedJobApplicationAction,
    hireJobApplicationAction
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getActiveBranchesForJobApplication, "004816be4ed14510454a4bbd44c52bdb2d9a4d3a25", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(submitJobApplication, "406ae70a507b272e889825b4308f87b53da89a8c08", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getJobApplicationsAction, "7feb3b8811f6c7c8f2cb766a38765e9a3d4a561c7a", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getJobApplicationReportContextAction, "7f238fa145fa8e9ec35f68a56ffcd54f9892c518b8", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getJobApplicationDetailAction, "7f8f3d9f31a8460ece7a7d3dd83aacc788d0ae6da0", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(reviewJobApplicationAction, "7ffd7331e33cc611126771160c211c722f80c253c2", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(acceptJobApplicationAction, "7fb3d9508adb08d25ce4dca2ed0c7c216a107b8fe0", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(rejectJobApplicationAction, "7f5015d1c1b630ecce9976ec028258b1cbfed9e442", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteRejectedJobApplicationAction, "7fdb76853895ddf179702ce3350f76a29e813fdd54", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(hireJobApplicationAction, "7f7c7e07c8115ff9e2186a859dfeae7e7c73411220", null);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/admin-stats.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

/* __next_internal_action_entry_do_not_use__ [{"00ee5bc99af2f8538c7c5db6133a697038427037dc":"getSessionUser","40a55cb84c1d9b30c518e7bbd32563a698003f5ceb":"getParentFeedbackStatus","40b14df9a4a10b3cf81c4060b9ab28d31575c566cd":"createStudentGrades","40b73616439280a0bc20822164d304f5e9f27ac717":"getAdminStats","40c16b19befe3b402cfd49df44fc4effc630e23206":"getBranchDashboardData","60dbfcfa0da091d5a88831869ec4ad1ae231728133":"createParentFeedback","7fa8bcdeb111aef8a80bb386ef591306528ccfd169":"getDashboardMetrics"},"",""] */ __turbopack_context__.s([
    "createParentFeedback",
    ()=>createParentFeedback,
    "createStudentGrades",
    ()=>createStudentGrades,
    "getAdminStats",
    ()=>getAdminStats,
    "getBranchDashboardData",
    ()=>getBranchDashboardData,
    "getDashboardMetrics",
    ()=>getDashboardMetrics,
    "getParentFeedbackStatus",
    ()=>getParentFeedbackStatus,
    "getSessionUser",
    ()=>getSessionUser
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$maxima$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/bulletin-maxima.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$dashboard$2d$variant$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/dashboard-variant.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/exchange-rate.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$satisfaction$2f$parent$2d$satisfaction$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/satisfaction/parent-satisfaction.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/get-session-cached.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/assert-branch-area-access.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/require-branch-context.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$switch$2d$branch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/switch-branch.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/zsa.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/client.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/prisma/generated/prisma/enums.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-rsc] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payment$2d$discount$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/payment-discount.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$optional$2d$frais$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/optional-frais.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$student$2d$announcements$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/student-announcements.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cycle.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/cycle-scope.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$global$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/cycle-global-roles.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$active$2d$status$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/active-status.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$satisfaction$2f$parent$2d$satisfaction$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$switch$2d$branch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$student$2d$announcements$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$satisfaction$2f$parent$2d$satisfaction$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$switch$2d$branch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$student$2d$announcements$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
;
;
;
;
;
;
const BRANCH_CYCLE_SELECT = {
    where: {
        isActive: true
    },
    orderBy: {
        sortOrder: "asc"
    },
    select: {
        cycle: true,
        isActive: true,
        sortOrder: true
    }
};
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
const JS_DAY_TO_PRISMA = [
    __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Dimanche,
    __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Lundi,
    __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Mardi,
    __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Mercredi,
    __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Jeudi,
    __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Vendredi,
    __TURBOPACK__imported__module__$5b$project$5d2f$prisma$2f$generated$2f$prisma$2f$enums$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Day"].Samedi
];
function formatPersonName(user) {
    if (!user) return "";
    return [
        user.prenom,
        user.name,
        user.postnom
    ].filter(Boolean).join(" ").trim();
}
const SUCCESS_THRESHOLD_PERCENT = 50;
function parseFicheNotes(raw) {
    try {
        const notes = typeof raw === "string" ? JSON.parse(raw) : Array.isArray(raw) ? raw : [];
        return Array.isArray(notes) ? notes : [];
    } catch  {
        return [];
    }
}
/** Moyennes élèves = points / somme des maxima de période de tous les cours. */ async function getBranchStudentAverages(params) {
    const fiches = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].fiche.findMany({
        where: {
            branchId: params.branchId,
            typeFiche: "ficheCote",
            ...params.yearId ? {
                anneeId: params.yearId
            } : {}
        },
        select: {
            notes: true,
            periodeName: true
        }
    });
    const byStudent = new Map();
    for (const fiche of fiches){
        const notes = parseFicheNotes(fiche.notes);
        if (notes.length === 0) continue;
        const coursePeriodMax = Math.max(0, ...notes.map((note)=>{
            const max = Number(note.maxScore ?? 0);
            return Number.isFinite(max) && max > 0 ? max : 0;
        }));
        if (!(coursePeriodMax > 0)) continue;
        for (const note of notes){
            if (!note?.studentId) continue;
            const score = Number(note.score ?? 0);
            const noteMax = Number(note.maxScore ?? 0);
            const maxForStudent = Number.isFinite(noteMax) && noteMax > 0 ? noteMax : coursePeriodMax;
            const current = byStudent.get(note.studentId) ?? {
                score: 0,
                maxScores: []
            };
            current.score += Number.isFinite(score) ? score : 0;
            current.maxScores.push(maxForStudent);
            byStudent.set(note.studentId, current);
        }
    }
    const averages = [];
    const studentIds = [
        ...byStudent.keys()
    ];
    const activeStudents = studentIds.length === 0 ? [] : await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].student.findMany({
        where: {
            id: {
                in: studentIds
            },
            ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$active$2d$status$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["activeStudentFilter"])(params.branchId)
        },
        select: {
            id: true
        }
    });
    const activeStudentIds = new Set(activeStudents.map((row)=>row.id));
    for (const [studentId, totals] of byStudent){
        if (!activeStudentIds.has(studentId)) continue;
        const totalMax = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$maxima$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sumBulletinMaxima"])(totals.maxScores);
        if (!(totalMax > 0)) continue;
        averages.push((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bulletin$2d$maxima$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["calculateBulletinPercentage"])(totals.score, totalMax));
    }
    return averages;
}
// 📅 Helpers
function getMonthRange(date) {
    const start = new Date(Date.UTC(date.getFullYear(), date.getMonth(), 1));
    const end = new Date(Date.UTC(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59));
    return {
        start,
        end
    };
}
async function getSessionUser() {
    const requestHeaders = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["headers"])();
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCachedSession"])();
    if (!session?.user) return null;
    return session.user;
}
function calcPercentage(current, previous) {
    if (previous > 0) {
        return Number(((current - previous) / previous * 100).toFixed(0));
    } else if (current > 0) {
        return 100;
    }
    return 0;
}
function calcRate(part, total) {
    return total > 0 ? Number((part / total * 100).toFixed(0)) : 0;
}
function activeEnrollmentWhere(opts) {
    return {
        branchId: opts.branchId,
        statusEnrollment: true,
        createdAt: {
            lte: opts.createdAtLte
        },
        ...opts.schoolYearId ? {
            schoolYearId: opts.schoolYearId
        } : {
            schoolYear: {
                isCurrentYear: true
            }
        },
        classe: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$active$2d$status$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["activeClasseWhere"])(opts.classScope),
        student: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$active$2d$status$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["activeStudentFilter"])(opts.branchId)
    };
}
function activeTeachingWhere(opts) {
    return {
        schoolYearId: opts.schoolYearId,
        branchId: opts.branchId,
        ...opts.statusTeaching != null ? {
            statusTeaching: opts.statusTeaching
        } : {},
        ...opts.createdAtLte ? {
            createdAt: {
                lte: opts.createdAtLte
            }
        } : {},
        classe: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$active$2d$status$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["activeClasseWhere"])(opts.classScope),
        teacher: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$active$2d$status$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["activeTeacherProfileFilter"]
    };
}
const adminStatsSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    branchId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    organizationId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string()
});
async function getAdminStats({ branchId, organizationId }) {
    try {
        const { session, branchId: activeBranchId, userId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
        const blocks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$dashboard$2d$variant$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDashboardDataBlocks"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$dashboard$2d$variant$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveDashboardVariant"])(session));
        if (!blocks.schoolStats || activeBranchId !== branchId) {
            return {
                error: "UNAUTHORIZED"
            };
        }
        const [orgMember, viewerBm] = await Promise.all([
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
                where: {
                    userId,
                    organizationId
                },
                select: {
                    role: true
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.findFirst({
                where: {
                    branchId,
                    member: {
                        userId,
                        organizationId
                    }
                },
                select: {
                    id: true
                }
            })
        ]);
        // Chef école (préfet/directeur) : stats sans revenus ; gestionnaire conserve la finance.
        const includeRevenue = blocks.revenue && await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaAsync"])("finance", session, organizationId, branchId);
        const now = new Date();
        const { end: endCurrent } = getMonthRange(now);
        const { end: endPrev } = getMonthRange(new Date(now.getFullYear(), now.getMonth() - 1));
        // =========================
        // BRANCH
        // =========================
        const branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findFirst({
            where: {
                id: branchId,
                organizationId
            },
            select: {
                id: true,
                typebranch: true,
                educationSystem: true,
                cycles: BRANCH_CYCLE_SELECT
            }
        });
        if (!branch) {
            return {
                error: "Branch not found"
            };
        }
        const branchCyclesForScope = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBranchCycles"])(branch);
        let accessibleCycles = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveAccessibleCycles"])({
            branchId,
            branchMemberId: viewerBm?.id ?? null,
            orgRole: orgMember?.role
        });
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$global$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canViewAllDirectoryUsers"])(orgMember?.role) && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$global$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isCycleGlobalRole"])(orgMember?.role)) {
            const assigned = viewerBm?.id ? await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getBranchMemberCycles"])(viewerBm.id) : [];
            accessibleCycles = assigned.length > 0 ? assigned.filter((cycle)=>branchCyclesForScope.includes(cycle)) : [
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(branch.typebranch)
            ];
        }
        if (accessibleCycles.length === 0) {
            accessibleCycles = [
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(branch.typebranch)
            ];
        }
        const classScope = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["classeCycleWhere"])(accessibleCycles);
        // =========================
        // SCHOOL YEAR
        // =========================
        const currentYear = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].schoolYear.findFirst({
            where: {
                isCurrentYear: true,
                branchId: branch.id
            }
        });
        if (!currentYear) {
            const selectedExchangeRate = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].exchangeRate.findFirst({
                where: {
                    organizationId,
                    isSelected: true
                },
                select: {
                    fromCurrency: true,
                    toCurrency: true,
                    isActive: true,
                    isSelected: true
                }
            });
            const exchangeRates = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].exchangeRate.findMany({
                where: {
                    organizationId,
                    isActive: true
                },
                select: {
                    fromCurrency: true,
                    toCurrency: true,
                    rate: true,
                    isActive: true,
                    isSelected: true
                }
            });
            const activatedCycles = accessibleCycles;
            const classRows = activatedCycles.length > 1 ? await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].classe.findMany({
                where: {
                    branchId: branch.id,
                    ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$active$2d$status$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["activeClasseWhere"])(classScope)
                },
                select: {
                    cycle: true
                }
            }) : [];
            return {
                typebranch: branch.typebranch,
                cycles: activatedCycles,
                byCycle: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buildDashboardCycleStats"])({
                    cycles: activatedCycles,
                    typebranch: branch.typebranch,
                    classes: classRows,
                    enrollments: [],
                    teachings: []
                }),
                baseCurrency: selectedExchangeRate?.fromCurrency ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBaseCurrency"])(exchangeRates),
                quoteCurrency: selectedExchangeRate?.toCurrency ?? null,
                selectedRatePair: selectedExchangeRate ? `${selectedExchangeRate.fromCurrency}→${selectedExchangeRate.toCurrency}` : null,
                error: "NO_CURRENT_SCHOOL_YEAR"
            };
        }
        // =========================
        // COUNTS + GROUPBYS + DEVISE (parallèle)
        // =========================
        const [uniqueStudentsCurrent, uniqueStudentsPrev, uniqueClassesCurrent, uniqueClassesPrev, uniqueTeachersCurrent, uniqueTeachersPrev, totalStudentsCurrent, totalStudentsPrev, classesTotal, teachersTotal, coursesTotal, revenueCurrentAgg, revenuePrevAgg, selectedExchangeRate, exchangeRates] = await Promise.all([
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].classEnrollment.groupBy({
                by: [
                    "studentId"
                ],
                where: activeEnrollmentWhere({
                    branchId: branch.id,
                    classScope,
                    createdAtLte: endCurrent,
                    schoolYearId: currentYear.id
                })
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].classEnrollment.groupBy({
                by: [
                    "studentId"
                ],
                where: activeEnrollmentWhere({
                    branchId: branch.id,
                    classScope,
                    createdAtLte: endPrev,
                    schoolYearId: currentYear.id
                })
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].classEnrollment.groupBy({
                by: [
                    "classeId"
                ],
                where: activeEnrollmentWhere({
                    branchId: branch.id,
                    classScope,
                    createdAtLte: endCurrent,
                    schoolYearId: currentYear.id
                })
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].classEnrollment.groupBy({
                by: [
                    "classeId"
                ],
                where: activeEnrollmentWhere({
                    branchId: branch.id,
                    classScope,
                    createdAtLte: endPrev,
                    schoolYearId: currentYear.id
                })
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teaching.groupBy({
                by: [
                    "teacherId"
                ],
                where: activeTeachingWhere({
                    branchId: branch.id,
                    classScope,
                    createdAtLte: endCurrent,
                    schoolYearId: currentYear.id,
                    statusTeaching: true
                })
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teaching.groupBy({
                by: [
                    "teacherId"
                ],
                where: activeTeachingWhere({
                    branchId: branch.id,
                    classScope,
                    createdAtLte: endPrev,
                    schoolYearId: currentYear.id,
                    statusTeaching: true
                })
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].classEnrollment.groupBy({
                by: [
                    "studentId"
                ],
                where: activeEnrollmentWhere({
                    branchId: branch.id,
                    classScope,
                    createdAtLte: endCurrent
                })
            }).then((rows)=>rows.length),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].classEnrollment.groupBy({
                by: [
                    "studentId"
                ],
                where: activeEnrollmentWhere({
                    branchId: branch.id,
                    classScope,
                    createdAtLte: endPrev
                })
            }).then((rows)=>rows.length),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].classe.count({
                where: {
                    branchId: branch.id,
                    ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$active$2d$status$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["activeClasseWhere"])(classScope)
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacher.count({
                where: {
                    isActive: true,
                    branchMember: {
                        branchId: branch.id,
                        isActive: true
                    },
                    OR: [
                        {
                            branchMember: {
                                memberCycles: {
                                    some: {
                                        cycle: {
                                            in: accessibleCycles
                                        }
                                    }
                                }
                            }
                        },
                        {
                            teaching: {
                                some: {
                                    schoolYearId: currentYear.id,
                                    statusTeaching: true,
                                    classe: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$active$2d$status$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["activeClasseWhere"])(classScope)
                                }
                            }
                        }
                    ]
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].cours.count({
                where: {
                    branchId: branch.id,
                    teaching: {
                        some: {
                            schoolYearId: currentYear.id,
                            statusTeaching: true,
                            classe: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$active$2d$status$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["activeClasseWhere"])(classScope),
                            teacher: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$active$2d$status$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["activeTeacherProfileFilter"]
                        }
                    }
                }
            }),
            includeRevenue ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].familyPayment.aggregate({
                _sum: {
                    amount: true
                },
                where: {
                    branchId: branch.id,
                    status: "VALIDE",
                    createdAt: {
                        lte: endCurrent
                    }
                }
            }) : Promise.resolve({
                _sum: {
                    amount: null
                }
            }),
            includeRevenue ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].familyPayment.aggregate({
                _sum: {
                    amount: true
                },
                where: {
                    branchId: branch.id,
                    status: "VALIDE",
                    createdAt: {
                        lte: endPrev
                    }
                }
            }) : Promise.resolve({
                _sum: {
                    amount: null
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].exchangeRate.findFirst({
                where: {
                    organizationId,
                    isSelected: true
                },
                select: {
                    fromCurrency: true,
                    toCurrency: true,
                    isActive: true,
                    isSelected: true
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].exchangeRate.findMany({
                where: {
                    organizationId,
                    isActive: true
                },
                select: {
                    fromCurrency: true,
                    toCurrency: true,
                    rate: true,
                    isActive: true,
                    isSelected: true
                }
            })
        ]);
        const activatedCycles = accessibleCycles;
        const [classCycleRows, enrollmentCycleRows, teachingCycleRows, paymentCycleRows] = activatedCycles.length > 1 ? await Promise.all([
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].classe.findMany({
                where: {
                    branchId: branch.id,
                    ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$active$2d$status$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["activeClasseWhere"])(classScope)
                },
                select: {
                    cycle: true
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].classEnrollment.findMany({
                where: activeEnrollmentWhere({
                    branchId: branch.id,
                    classScope,
                    createdAtLte: endCurrent,
                    schoolYearId: currentYear.id
                }),
                select: {
                    studentId: true,
                    classe: {
                        select: {
                            cycle: true
                        }
                    }
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teaching.findMany({
                where: activeTeachingWhere({
                    branchId: branch.id,
                    classScope,
                    schoolYearId: currentYear.id
                }),
                select: {
                    teacherId: true,
                    classe: {
                        select: {
                            cycle: true
                        }
                    }
                }
            }),
            includeRevenue ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].familyPayment.findMany({
                where: {
                    branchId: branch.id,
                    status: "VALIDE",
                    createdAt: {
                        lte: endCurrent
                    }
                },
                select: {
                    amount: true,
                    classEnrollment: {
                        select: {
                            classe: {
                                select: {
                                    cycle: true
                                }
                            }
                        }
                    },
                    frais: {
                        select: {
                            classe: {
                                select: {
                                    cycle: true
                                }
                            }
                        }
                    }
                }
            }) : Promise.resolve([])
        ]) : [
            [],
            [],
            [],
            []
        ];
        const byCycle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buildDashboardCycleStats"])({
            cycles: activatedCycles,
            typebranch: branch.typebranch,
            classes: classCycleRows,
            enrollments: enrollmentCycleRows,
            teachings: teachingCycleRows,
            payments: paymentCycleRows.map((payment)=>({
                    amount: Number(payment.amount),
                    cycle: payment.classEnrollment?.classe?.cycle ?? payment.frais?.classe?.cycle
                }))
        });
        // =========================
        // DERIVED VALUES
        // =========================
        const enrolledCurrent = uniqueStudentsCurrent.length;
        const enrolledPrev = uniqueStudentsPrev.length;
        const activeClassesCurrent = uniqueClassesCurrent.length;
        const activeClassesPrev = uniqueClassesPrev.length;
        const activeTeachersCurrent = uniqueTeachersCurrent.length;
        const activeTeachersPrev = uniqueTeachersPrev.length;
        const notEnrolledCurrent = totalStudentsCurrent - enrolledCurrent;
        const notEnrolledPrev = totalStudentsPrev - enrolledPrev;
        const inactiveClassesCurrent = classesTotal - activeClassesCurrent;
        const inactiveTeachersCurrent = teachersTotal - activeTeachersCurrent;
        // =========================
        // RATES + CHANGES
        // =========================
        const enrollmentRateCurrent = calcRate(enrolledCurrent, totalStudentsCurrent);
        const enrollmentRatePrev = calcRate(enrolledPrev, totalStudentsPrev);
        const classOccupancyRate = calcRate(activeClassesCurrent, classesTotal);
        const classOccupancyRatePrev = calcRate(activeClassesPrev, classesTotal);
        const teacherActivityRate = calcRate(activeTeachersCurrent, teachersTotal);
        const teacherActivityRatePrev = calcRate(activeTeachersPrev, teachersTotal);
        // =========================
        // REVENUE + DEVISE DE BASE (taux sélectionné : fromCurrency)
        // Ex. AOA → USD sélectionné ⇒ base = AOA
        // =========================
        const revenueCurrent = includeRevenue ? revenueCurrentAgg._sum.amount ?? 0 : 0;
        const revenuePrev = includeRevenue ? revenuePrevAgg._sum.amount ?? 0 : 0;
        const baseCurrency = selectedExchangeRate?.fromCurrency ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBaseCurrency"])(exchangeRates);
        const quoteCurrency = selectedExchangeRate?.toCurrency ?? exchangeRates.find((r)=>r.isSelected)?.toCurrency ?? null;
        // =========================
        // RETURN
        // =========================
        return {
            typebranch: branch.typebranch,
            cycles: activatedCycles,
            byCycle,
            baseCurrency,
            quoteCurrency,
            selectedRatePair: selectedExchangeRate ? `${selectedExchangeRate.fromCurrency}→${selectedExchangeRate.toCurrency}` : null,
            students: {
                total: totalStudentsCurrent,
                enrolled: enrolledCurrent,
                notEnrolled: notEnrolledCurrent,
                enrollmentRate: enrollmentRateCurrent,
                notEnrolledRate: calcRate(notEnrolledCurrent, totalStudentsCurrent),
                previous: {
                    total: totalStudentsPrev,
                    enrolled: enrolledPrev,
                    notEnrolled: notEnrolledPrev,
                    enrollmentRate: enrollmentRatePrev
                },
                change: {
                    diff: enrolledCurrent - enrolledPrev,
                    percentage: calcPercentage(enrolledCurrent, enrolledPrev)
                }
            },
            classes: {
                total: classesTotal,
                active: activeClassesCurrent,
                inactive: inactiveClassesCurrent,
                occupancyRate: classOccupancyRate,
                previous: {
                    active: activeClassesPrev,
                    occupancyRate: classOccupancyRatePrev
                },
                change: {
                    diff: activeClassesCurrent - activeClassesPrev,
                    percentage: calcPercentage(activeClassesCurrent, activeClassesPrev)
                }
            },
            teachers: {
                total: teachersTotal,
                active: activeTeachersCurrent,
                inactive: inactiveTeachersCurrent,
                activityRate: teacherActivityRate,
                previous: {
                    active: activeTeachersPrev,
                    activityRate: teacherActivityRatePrev
                },
                change: {
                    diff: activeTeachersCurrent - activeTeachersPrev,
                    percentage: calcPercentage(activeTeachersCurrent, activeTeachersPrev)
                }
            },
            courses: coursesTotal,
            revenue: includeRevenue ? {
                current: revenueCurrent,
                previous: revenuePrev,
                percentageChange: calcPercentage(revenueCurrent, revenuePrev),
                currency: baseCurrency
            } : null,
            attendance: 0
        };
    } catch (error) {
        console.error("getAdminStats error:", error);
        return {
            typebranch: null,
            cycles: [],
            byCycle: [],
            baseCurrency: "USD",
            quoteCurrency: null,
            selectedRatePair: null,
            students: {
                total: 0,
                enrolled: 0,
                notEnrolled: 0,
                enrollmentRate: 0,
                notEnrolledRate: 0,
                previous: {
                    total: 0,
                    enrolled: 0,
                    notEnrolled: 0,
                    enrollmentRate: 0
                },
                change: {
                    diff: 0,
                    percentage: 0
                }
            },
            classes: {
                total: 0,
                active: 0,
                inactive: 0,
                occupancyRate: 0,
                previous: {
                    active: 0,
                    occupancyRate: 0
                },
                change: {
                    diff: 0,
                    percentage: 0
                }
            },
            teachers: {
                total: 0,
                active: 0,
                inactive: 0,
                activityRate: 0,
                previous: {
                    active: 0,
                    activityRate: 0
                },
                change: {
                    diff: 0,
                    percentage: 0
                }
            },
            courses: 0,
            revenue: {
                current: 0,
                previous: 0,
                percentageChange: 0,
                currency: "USD"
            },
            attendance: 0
        };
    }
}
const getDashboardMetrics = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$zsa$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["action"].handler(async ()=>{
    const { branchId, session } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
    const blocks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$dashboard$2d$variant$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDashboardDataBlocks"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$dashboard$2d$variant$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveDashboardVariant"])(session));
    if (!blocks.pedagogyMetrics) {
        throw new Error("Action non autorisée");
    }
    const currentYear = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].schoolYear.findFirst({
        where: {
            isCurrentYear: true,
            branchId
        },
        select: {
            id: true
        }
    });
    const currentMonth = new Date().getMonth() + 1;
    const [attendanceResult, averagesResult, feedbackResult] = await Promise.allSettled([
        (async ()=>{
            const [totalAttendance, presentOrLate] = await Promise.all([
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].studentAttendance.count({
                    where: {
                        branchId,
                        student: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$active$2d$status$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["activeStudentFilter"])(branchId)
                    }
                }),
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].studentAttendance.count({
                    where: {
                        branchId,
                        status: {
                            in: [
                                "PRESENT",
                                "LATE"
                            ]
                        },
                        student: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$active$2d$status$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["activeStudentFilter"])(branchId)
                    }
                })
            ]);
            return {
                attendanceCount: totalAttendance,
                attendance: totalAttendance > 0 ? Math.round(presentOrLate / totalAttendance * 100) : 0
            };
        })(),
        (async ()=>{
            let averages = await getBranchStudentAverages({
                branchId,
                yearId: currentYear?.id
            });
            if (averages.length === 0 && currentYear?.id) {
                averages = await getBranchStudentAverages({
                    branchId
                });
            }
            const studentsCount = averages.length;
            const passedCount = averages.filter((avg)=>avg >= SUCCESS_THRESHOLD_PERCENT).length;
            return {
                studentsCount,
                passedCount,
                averageScore: studentsCount > 0 ? Math.round(averages.reduce((sum, avg)=>sum + avg, 0) / studentsCount * 10) / 10 : 0,
                successRate: studentsCount > 0 ? Math.round(passedCount / studentsCount * 100) : 0
            };
        })(),
        (async ()=>{
            const [totalParents, yearFeedbacks, monthFeedbacks] = await Promise.all([
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].parent.count({
                    where: {
                        branchMember: {
                            branchId,
                            isActive: true
                        }
                    }
                }),
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].parentFeedback.findMany({
                    where: {
                        branchId,
                        ...currentYear?.id ? {
                            schoolYearId: currentYear.id
                        } : {}
                    },
                    select: {
                        rating: true
                    }
                }),
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].parentFeedback.count({
                    where: {
                        branchId,
                        month: currentMonth,
                        ...currentYear?.id ? {
                            schoolYearId: currentYear.id
                        } : {}
                    }
                })
            ]);
            const feedbackCount = yearFeedbacks.length;
            const satisfiedCount = yearFeedbacks.filter((f)=>f.rating >= 4).length;
            return {
                parentsCount: totalParents,
                feedbackCount,
                satisfaction: feedbackCount > 0 ? Math.round(satisfiedCount / feedbackCount * 100) : 0,
                responseRate: totalParents > 0 ? Math.round(monthFeedbacks / totalParents * 100) : 0
            };
        })()
    ]);
    return {
        ...EMPTY_METRICS,
        ...attendanceResult.status === "fulfilled" ? attendanceResult.value : {},
        ...averagesResult.status === "fulfilled" ? averagesResult.value : {},
        ...feedbackResult.status === "fulfilled" ? feedbackResult.value : {}
    };
});
async function getBranchEvents(branchId) {
    const now = Date.now();
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].calendarEvent.findMany({
        where: {
            branchId,
            isArchived: false,
            dateStart: {
                gte: new Date(now - 1000 * 60 * 60 * 24)
            }
        },
        select: {
            id: true,
            title: true,
            dateStart: true
        },
        orderBy: {
            dateStart: "asc"
        },
        take: 8
    });
}
/**
 * Nombre d'inscriptions avec solde > 0 (frais − paiements − remise).
 * Aligné sur le rapport impayés — pas la table Invoice (souvent vide).
 */ async function countUnpaidEnrollments(branchId, schoolYearId) {
    const enrollments = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].classEnrollment.findMany({
        where: {
            branchId,
            schoolYearId,
            OR: [
                {
                    statusEnrollment: true
                },
                {
                    statusEnrollment: null
                }
            ]
        },
        select: {
            id: true,
            classeId: true,
            student: {
                select: {
                    parentId: true
                }
            }
        }
    });
    if (enrollments.length === 0) return 0;
    const classeIds = Array.from(new Set(enrollments.map((e)=>e.classeId).filter(Boolean)));
    const fraisList = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].frais.findMany({
        where: {
            branchId,
            statusFrais: true,
            classeId: {
                in: classeIds
            },
            OR: [
                {
                    schoolYearId
                },
                {
                    schoolYearId: null
                }
            ]
        },
        select: {
            id: true,
            classeId: true,
            montantFrais: true,
            typeFraisId: true,
            isOptional: true
        }
    });
    const fraisByClasse = new Map();
    const fraisIds = [];
    for (const frais of fraisList){
        fraisIds.push(frais.id);
        const list = fraisByClasse.get(frais.classeId) ?? [];
        list.push({
            id: frais.id,
            montant: Number(frais.montantFrais),
            typeFraisId: frais.typeFraisId,
            isOptional: Boolean(frais.isOptional)
        });
        fraisByClasse.set(frais.classeId, list);
    }
    if (fraisIds.length === 0) return 0;
    const enrollmentIds = enrollments.map((e)=>e.id);
    const paidByEnrollmentFrais = new Map();
    const aggregates = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].familyPayment.groupBy({
        by: [
            "classEnrollmentId",
            "fraisId"
        ],
        where: {
            branchId,
            classEnrollmentId: {
                in: enrollmentIds
            },
            fraisId: {
                in: fraisIds
            },
            status: "VALIDE"
        },
        _sum: {
            amount: true
        }
    });
    for (const row of aggregates){
        paidByEnrollmentFrais.set(`${row.classEnrollmentId}:${row.fraisId}`, Number(row._sum.amount ?? 0));
    }
    const parentIds = Array.from(new Set(enrollments.map((e)=>e.student?.parentId).filter((id)=>Boolean(id))));
    // Une requête groupée pour tous les parents (évite N+1 / saturation du pool).
    const discountByParentId = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payment$2d$discount$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBestDiscountInfoByParentIds"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"], parentIds, branchId);
    let unpaidCount = 0;
    for (const enrollment of enrollments){
        const classeFrais = (fraisByClasse.get(enrollment.classeId) ?? []).filter((f)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$optional$2d$frais$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isFraisChargedOnAccount"])(f.isOptional, paidByEnrollmentFrais.get(`${enrollment.id}:${f.id}`) ?? 0));
        if (classeFrais.length === 0) continue;
        const montantDuBrut = classeFrais.reduce((sum, f)=>sum + f.montant, 0);
        const parentId = enrollment.student?.parentId ?? null;
        const discount = parentId ? discountByParentId.get(parentId) ?? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payment$2d$discount$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["EMPTY_DISCOUNT"] : __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payment$2d$discount$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["EMPTY_DISCOUNT"];
        const remise = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payment$2d$discount$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["computeScopedDiscountAmount"])(classeFrais.map((f)=>({
                base: f.montant,
                typeFraisId: f.typeFraisId
            })), discount);
        const montantDu = Math.max(0, montantDuBrut - remise);
        const montantPaye = classeFrais.reduce((sum, f)=>sum + (paidByEnrollmentFrais.get(`${enrollment.id}:${f.id}`) ?? 0), 0);
        if (montantDu > 0 && montantPaye < montantDu) {
            unpaidCount += 1;
        }
    }
    return unpaidCount;
}
async function getCashierDashboardData(branchId, organizationId, userId, session) {
    if (!await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaAsync"])("finance", session, organizationId, branchId)) {
        throw new Error("Action non autorisée");
    }
    const cashierScope = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveCashierSelfScope"])(session, userId);
    const cashierFilter = cashierScope ? {
        createdByUserId: cashierScope
    } : {};
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(end.getDate() + 1);
    const currentYear = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].schoolYear.findFirst({
        where: {
            isCurrentYear: true,
            branchId
        },
        select: {
            id: true
        }
    });
    const [todayAgg, todayCount, todayExpenseAgg, openingIncomeAgg, openingExpenseAgg, unpaidCount, selectedExchangeRate, exchangeRates] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].familyPayment.aggregate({
            _sum: {
                amount: true
            },
            where: {
                branchId,
                status: "VALIDE",
                createdAt: {
                    gte: start,
                    lt: end
                },
                ...cashierFilter
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].familyPayment.count({
            where: {
                branchId,
                status: "VALIDE",
                createdAt: {
                    gte: start,
                    lt: end
                },
                ...cashierFilter
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].cashierExpense.aggregate({
            _sum: {
                amount: true
            },
            where: {
                branchId,
                createdAt: {
                    gte: start,
                    lt: end
                },
                ...cashierFilter
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].familyPayment.aggregate({
            _sum: {
                amount: true
            },
            where: {
                branchId,
                status: "VALIDE",
                createdAt: {
                    lt: start
                },
                ...cashierFilter
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].cashierExpense.aggregate({
            _sum: {
                amount: true
            },
            where: {
                branchId,
                createdAt: {
                    lt: start
                },
                ...cashierFilter
            }
        }),
        currentYear ? countUnpaidEnrollments(branchId, currentYear.id) : Promise.resolve(0),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].exchangeRate.findFirst({
            where: {
                organizationId,
                isSelected: true
            },
            select: {
                fromCurrency: true
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].exchangeRate.findMany({
            where: {
                organizationId,
                isActive: true
            },
            select: {
                fromCurrency: true,
                toCurrency: true,
                rate: true,
                isActive: true,
                isSelected: true
            }
        })
    ]);
    const todayIncome = todayAgg._sum.amount ?? 0;
    const todayExpenses = todayExpenseAgg._sum.amount ?? 0;
    const openingBalance = Number(openingIncomeAgg._sum.amount ?? 0) - Number(openingExpenseAgg._sum.amount ?? 0);
    return {
        todayIncome,
        todayCount,
        todayExpenses,
        openingBalance,
        netBalance: openingBalance + todayIncome - todayExpenses,
        unpaidInvoices: unpaidCount,
        scopedToSelf: Boolean(cashierScope),
        currency: selectedExchangeRate?.fromCurrency ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBaseCurrency"])(exchangeRates)
    };
}
async function getTeacherDashboardData(branchId, userId) {
    const teacher = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teacher.findFirst({
        where: {
            branchMember: {
                branchId,
                member: {
                    userId
                }
            }
        },
        select: {
            id: true
        }
    });
    if (!teacher) {
        return {
            teacherId: null,
            classes: [],
            todayCourses: [],
            assignmentCount: 0
        };
    }
    const today = JS_DAY_TO_PRISMA[new Date().getDay()];
    const [teachings, todaySchedules] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].teaching.findMany({
            where: {
                teacherId: teacher.id,
                schoolYear: {
                    isCurrentYear: true,
                    branchId,
                    isArchived: false
                },
                OR: [
                    {
                        statusTeaching: true
                    },
                    {
                        statusTeaching: null
                    }
                ]
            },
            select: {
                id: true,
                classe: {
                    select: {
                        id: true,
                        nameClasse: true
                    }
                },
                cours: {
                    select: {
                        id: true,
                        nameCours: true
                    }
                }
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].schedule.findMany({
            where: {
                day: today,
                isArchived: false,
                teaching: {
                    teacherId: teacher.id,
                    schoolYear: {
                        isCurrentYear: true,
                        branchId,
                        isArchived: false
                    }
                }
            },
            select: {
                id: true,
                hour: true,
                teaching: {
                    select: {
                        cours: {
                            select: {
                                nameCours: true
                            }
                        },
                        classe: {
                            select: {
                                nameClasse: true
                            }
                        }
                    }
                }
            },
            orderBy: {
                hour: "asc"
            }
        })
    ]);
    const classMap = new Map();
    for (const teaching of teachings){
        if (teaching.classe?.id) {
            classMap.set(teaching.classe.id, teaching.classe.nameClasse);
        }
    }
    return {
        teacherId: teacher.id,
        classes: Array.from(classMap.entries()).map(([id, name])=>({
                id,
                name
            })),
        todayCourses: todaySchedules.map((slot)=>({
                id: slot.id,
                courseName: slot.teaching?.cours?.nameCours ?? "Cours",
                className: slot.teaching?.classe?.nameClasse ?? "—",
                hour: slot.hour ? new Date(slot.hour).toLocaleTimeString("fr-FR", {
                    hour: "2-digit",
                    minute: "2-digit"
                }) : "—"
            })),
        assignmentCount: teachings.length
    };
}
async function getStudentDashboardData(branchId, userId) {
    const student = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].student.findFirst({
        where: {
            branchMember: {
                branchId,
                member: {
                    userId
                }
            }
        },
        select: {
            id: true,
            branchMember: {
                select: {
                    member: {
                        select: {
                            user: {
                                select: {
                                    prenom: true,
                                    name: true,
                                    postnom: true
                                }
                            }
                        }
                    }
                }
            },
            classEnrollment: {
                where: {
                    branchId,
                    statusEnrollment: true,
                    schoolYear: {
                        isCurrentYear: true,
                        branchId
                    }
                },
                take: 1,
                select: {
                    classe: {
                        select: {
                            nameClasse: true
                        }
                    },
                    schoolYear: {
                        select: {
                            nameYear: true
                        }
                    }
                }
            }
        }
    });
    if (!student) return null;
    const enrollment = student.classEnrollment[0];
    return {
        studentId: student.id,
        name: formatPersonName(student.branchMember?.member?.user),
        className: enrollment?.classe?.nameClasse ?? null,
        schoolYear: enrollment?.schoolYear?.nameYear ?? null
    };
}
async function getParentAnnualSatisfaction(branchId, userId) {
    const [currentYear, parent] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].schoolYear.findFirst({
            where: {
                isCurrentYear: true,
                branchId
            },
            select: {
                id: true,
                nameYear: true
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].parent.findFirst({
            where: {
                branchMember: {
                    branchId,
                    member: {
                        userId
                    }
                }
            },
            select: {
                id: true
            }
        })
    ]);
    if (!currentYear) {
        return {
            percentage: 0,
            feedbackCount: 0,
            schoolYearLabel: null,
            myAverageRating: null,
            myFeedbackCount: 0
        };
    }
    const yearFeedbacks = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].parentFeedback.findMany({
        where: {
            branchId,
            schoolYearId: currentYear.id
        },
        select: {
            rating: true,
            parentId: true
        }
    });
    const feedbackCount = yearFeedbacks.length;
    const satisfiedCount = yearFeedbacks.filter((f)=>f.rating >= 4).length;
    const mine = parent ? yearFeedbacks.filter((f)=>f.parentId === parent.id) : [];
    const myFeedbackCount = mine.length;
    const myAverageRating = myFeedbackCount > 0 ? Math.round(mine.reduce((sum, f)=>sum + f.rating, 0) / myFeedbackCount * 10) / 10 : null;
    return {
        percentage: feedbackCount > 0 ? Math.round(satisfiedCount / feedbackCount * 100) : 0,
        feedbackCount,
        schoolYearLabel: currentYear.nameYear,
        myAverageRating,
        myFeedbackCount
    };
}
async function getParentDashboardData(branchId, userId, organizationId) {
    const children = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].student.findMany({
        where: {
            branchMember: {
                branchId
            },
            parent: {
                branchMember: {
                    branchId,
                    member: {
                        userId
                    }
                }
            }
        },
        select: {
            id: true,
            parentId: true,
            branchMember: {
                select: {
                    member: {
                        select: {
                            user: {
                                select: {
                                    prenom: true,
                                    name: true,
                                    postnom: true
                                }
                            }
                        }
                    }
                }
            },
            classEnrollment: {
                where: {
                    branchId,
                    statusEnrollment: true,
                    schoolYear: {
                        isCurrentYear: true,
                        branchId
                    }
                },
                take: 1,
                select: {
                    id: true,
                    classeId: true,
                    classe: {
                        select: {
                            nameClasse: true
                        }
                    }
                }
            }
        }
    });
    const mappedChildren = children.map((child)=>({
            id: child.id,
            name: formatPersonName(child.branchMember?.member?.user),
            className: child.classEnrollment[0]?.classe?.nameClasse ?? null
        }));
    const enrollments = children.map((child)=>{
        const enrollment = child.classEnrollment[0];
        if (!enrollment) return null;
        return {
            id: enrollment.id,
            classeId: enrollment.classeId,
            parentId: child.parentId
        };
    }).filter((row)=>Boolean(row));
    const parentId = enrollments[0]?.parentId ?? children[0]?.parentId ?? null;
    const emptyFinance = {
        totalDue: 0,
        totalPaid: 0,
        totalRemaining: 0,
        currency: "USD"
    };
    const classeIds = Array.from(new Set(enrollments.map((e)=>e.classeId).filter(Boolean)));
    const [satisfaction, currentYear] = await Promise.all([
        getParentAnnualSatisfaction(branchId, userId),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].schoolYear.findFirst({
            where: {
                isCurrentYear: true,
                branchId
            },
            select: {
                id: true
            }
        })
    ]);
    const announcementsData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$student$2d$announcements$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buildStudentAnnouncementsData"])(branchId, organizationId, classeIds, currentYear?.id ?? null);
    const announcements = announcementsData.items.slice(0, 8).map((item)=>({
            id: item.id,
            title: item.title,
            description: item.description,
            dateStartLabel: item.dateStartLabel,
            audienceLabel: item.audienceLabel,
            audienceScope: item.audienceScope,
            eventTypeName: item.eventTypeName
        }));
    if (enrollments.length === 0 || !currentYear) {
        return {
            children: mappedChildren,
            finance: emptyFinance,
            satisfaction,
            announcements
        };
    }
    const [fraisList, selectedExchangeRate, exchangeRates, discount] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].frais.findMany({
            where: {
                branchId,
                statusFrais: true,
                schoolYearId: currentYear.id,
                classeId: {
                    in: classeIds
                }
            },
            select: {
                id: true,
                classeId: true,
                montantFrais: true,
                typeFraisId: true,
                isOptional: true
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].exchangeRate.findFirst({
            where: {
                organizationId,
                isSelected: true
            },
            select: {
                fromCurrency: true
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].exchangeRate.findMany({
            where: {
                organizationId,
                isActive: true
            },
            select: {
                fromCurrency: true,
                toCurrency: true,
                rate: true,
                isActive: true,
                isSelected: true
            }
        }),
        parentId ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payment$2d$discount$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBestDiscountInfo"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"], parentId, branchId) : Promise.resolve({
            percentage: 0,
            typeFraisId: null,
            typeFraisName: null
        })
    ]);
    const fraisByClasse = new Map();
    const fraisIds = [];
    for (const frais of fraisList){
        fraisIds.push(frais.id);
        const list = fraisByClasse.get(frais.classeId) ?? [];
        list.push({
            id: frais.id,
            montant: Number(frais.montantFrais),
            typeFraisId: frais.typeFraisId,
            isOptional: Boolean(frais.isOptional)
        });
        fraisByClasse.set(frais.classeId, list);
    }
    const enrollmentIds = enrollments.map((e)=>e.id);
    const paidByEnrollmentFrais = new Map();
    if (enrollmentIds.length > 0 && fraisIds.length > 0) {
        const aggregates = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].familyPayment.groupBy({
            by: [
                "classEnrollmentId",
                "fraisId"
            ],
            where: {
                branchId,
                classEnrollmentId: {
                    in: enrollmentIds
                },
                fraisId: {
                    in: fraisIds
                },
                status: "VALIDE"
            },
            _sum: {
                amount: true
            }
        });
        for (const row of aggregates){
            paidByEnrollmentFrais.set(`${row.classEnrollmentId}:${row.fraisId}`, Number(row._sum.amount ?? 0));
        }
    }
    let totalDue = 0;
    let totalPaid = 0;
    let totalRemaining = 0;
    for (const enrollment of enrollments){
        const classeFrais = (fraisByClasse.get(enrollment.classeId) ?? []).filter((f)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$optional$2d$frais$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isFraisChargedOnAccount"])(f.isOptional, paidByEnrollmentFrais.get(`${enrollment.id}:${f.id}`) ?? 0));
        const montantDuBrut = classeFrais.reduce((sum, f)=>sum + f.montant, 0);
        const remise = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$payment$2d$discount$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["computeScopedDiscountAmount"])(classeFrais.map((f)=>({
                base: f.montant,
                typeFraisId: f.typeFraisId
            })), discount);
        const montantDu = Math.max(0, montantDuBrut - remise);
        const montantPaye = classeFrais.reduce((sum, f)=>sum + (paidByEnrollmentFrais.get(`${enrollment.id}:${f.id}`) ?? 0), 0);
        const reste = Math.max(0, montantDu - montantPaye);
        totalDue += montantDu;
        totalPaid += montantPaye;
        totalRemaining += reste;
    }
    return {
        children: mappedChildren,
        finance: {
            totalDue,
            totalPaid,
            totalRemaining,
            currency: selectedExchangeRate?.fromCurrency ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$exchange$2d$rate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBaseCurrency"])(exchangeRates)
        },
        satisfaction,
        announcements
    };
}
async function getBranchDashboardData(params) {
    // Aligner la session sur l’URL avant lecture (évite « Contexte branche invalide »
    // quand activeBranchId est encore sur une autre école après navigation).
    const switched = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$switch$2d$branch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["switchActiveBranch"])(params.organizationId, params.branchId);
    if (!switched.ok) {
        throw new Error(switched.message || "Contexte branche invalide");
    }
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$get$2d$session$2d$cached$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCachedSession"])();
    const userId = session?.user?.id;
    if (!userId) {
        throw new Error("Aucune branche active");
    }
    const branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findFirst({
        where: {
            id: params.branchId,
            organizationId: params.organizationId
        },
        select: {
            id: true,
            typebranch: true,
            educationSystem: true,
            cycles: BRANCH_CYCLE_SELECT
        }
    });
    if (!branch) {
        throw new Error("Branche introuvable dans cette organisation");
    }
    // Source de vérité = URL (déjà gardée + activée), pas le fallback session.
    const branchId = params.branchId;
    const organizationId = params.organizationId;
    const typebranch = branch.typebranch;
    const educationSystem = branch.educationSystem;
    const branchCycles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBranchCycles"])(branch);
    const [orgMember, viewerBm] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
            where: {
                userId,
                organizationId
            },
            select: {
                role: true
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.findFirst({
            where: {
                branchId,
                member: {
                    userId,
                    organizationId
                }
            },
            select: {
                id: true
            }
        })
    ]);
    let cycles = branchCycles;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$global$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canViewAllDirectoryUsers"])(orgMember?.role) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$global$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isCycleGlobalRole"])(orgMember?.role)) {
        cycles = branchCycles;
    } else if (viewerBm?.id) {
        const assigned = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cycle$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getBranchMemberCycles"])(viewerBm.id);
        cycles = assigned.length > 0 ? assigned.filter((cycle)=>branchCycles.includes(cycle)) : [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(typebranch)
        ];
    } else {
        cycles = [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(typebranch)
        ];
    }
    if (cycles.length === 0) {
        cycles = [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cycle$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["normalizeCycle"])(typebranch)
        ];
    }
    const canAccessFinance = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$assert$2d$branch$2d$area$2d$access$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["canAccessBranchAreaAsync"])("finance", session, organizationId, branchId);
    const variant = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$dashboard$2d$variant$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveDashboardVariant"])(session);
    const blocks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$dashboard$2d$variant$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDashboardDataBlocks"])(variant);
    const [stats, metricsResult, events, feedbackTuple, cashier, teacher, student, parent] = await Promise.all([
        blocks.schoolStats ? getAdminStats(params) : Promise.resolve({
            typebranch,
            cycles,
            error: null
        }),
        blocks.pedagogyMetrics ? getDashboardMetrics() : Promise.resolve([
            EMPTY_METRICS,
            null
        ]),
        blocks.events ? getBranchEvents(branchId) : Promise.resolve([]),
        blocks.parentFeedback ? getParentFeedbackStatus(params) : Promise.resolve([
            {
                showFeedbackPopup: false,
                alreadySubmitted: false
            },
            null
        ]),
        blocks.cashier ? getCashierDashboardData(branchId, organizationId, userId, session) : Promise.resolve(null),
        blocks.teacher ? getTeacherDashboardData(branchId, userId) : Promise.resolve(null),
        blocks.student ? getStudentDashboardData(branchId, userId) : Promise.resolve(null),
        blocks.parent ? getParentDashboardData(branchId, userId, organizationId) : Promise.resolve(null)
    ]);
    const metrics = Array.isArray(metricsResult) ? metricsResult[0] ?? null : metricsResult;
    const feedbackStatus = Array.isArray(feedbackTuple) ? feedbackTuple[0] ?? null : feedbackTuple;
    const statsRecord = stats && typeof stats === "object" ? stats : {};
    return {
        variant,
        canAccessFinance,
        showMyPresence: !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isOrganizationOwnerSession"])(session),
        typebranch: statsRecord.typebranch ?? typebranch,
        educationSystem,
        cycles,
        stats: blocks.schoolStats ? stats && typeof stats === "object" ? {
            ...stats,
            cycles,
            byCycle: Array.isArray(stats.byCycle) ? (stats.byCycle ?? []).filter((row)=>cycles.includes(row.cycle)) : stats.byCycle
        } : stats : null,
        metrics: blocks.pedagogyMetrics && metrics && typeof metrics === "object" && !("error" in metrics) ? metrics : blocks.pedagogyMetrics ? EMPTY_METRICS : null,
        events,
        feedbackStatus,
        cashier,
        teacher,
        student,
        parent
    };
}
async function getParentFeedbackStatus({ branchId, organizationId }) {
    try {
        const user = await getSessionUser();
        if (!user?.id) {
            return [
                null,
                "UNAUTHORIZED"
            ];
        }
        // =========================
        // VERIFY BRANCH ↔ ORGANIZATION
        // =========================
        const branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findFirst({
            where: {
                id: branchId,
                organizationId
            },
            select: {
                id: true
            }
        });
        if (!branch) {
            return [
                null,
                "BRANCH_NOT_FOUND"
            ];
        }
        const month = new Date().getMonth() + 1;
        // =========================
        // GET CURRENT SCHOOL YEAR (SAFE)
        // =========================
        const currentYear = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].schoolYear.findFirst({
            where: {
                isCurrentYear: true,
                branchId: branch.id
            },
            select: {
                id: true
            }
        });
        if (!currentYear) {
            return [
                null,
                "SCHOOL_YEAR_NOT_FOUND"
            ];
        }
        // Parent de cette branche (avis à la 1ʳᵉ connexion du mois).
        const parent = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].parent.findFirst({
            where: {
                branchMember: {
                    branchId: branch.id,
                    member: {
                        userId: user.id
                    }
                }
            },
            select: {
                id: true
            }
        });
        if (!parent) {
            // Pas un parent de cette branche → pas de popup.
            return [
                {
                    showFeedbackPopup: false,
                    alreadySubmitted: false
                },
                null
            ];
        }
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].parentFeedback.findFirst({
            where: {
                parentId: parent.id,
                month,
                schoolYearId: currentYear.id,
                branchId: branch.id
            },
            select: {
                id: true
            }
        });
        return [
            {
                showFeedbackPopup: !existing,
                alreadySubmitted: !!existing
            },
            null
        ];
    } catch (error) {
        console.error("getParentFeedbackStatus error:", error);
        return [
            null,
            "SERVER_ERROR"
        ];
    }
}
async function createParentFeedback(rating, comment) {
    try {
        const user = await getSessionUser();
        const currentUserId = user?.id ?? null;
        if (!currentUserId) {
            return {
                error: "UNAUTHORIZED"
            };
        }
        if (typeof rating !== "number" || !Number.isFinite(rating) || rating < 1 || rating > 5) {
            return {
                error: "INVALID_RATING"
            };
        }
        let activeBranchId = null;
        try {
            const ctx = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
            activeBranchId = ctx.branchId;
        } catch  {
            activeBranchId = null;
        }
        if (!activeBranchId) return {
            error: "PARENT_NOT_FOUND"
        };
        const member = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].member.findFirst({
            where: {
                userId: currentUserId,
                isArchived: false,
                branchMember: {
                    some: {
                        branchId: activeBranchId,
                        role: "PARENT",
                        isActive: true
                    }
                }
            },
            select: {
                organizationId: true
            }
        });
        if (!member) return {
            error: "PARENT_NOT_FOUND"
        };
        const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$satisfaction$2f$parent$2d$satisfaction$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["submitParentSatisfaction"])({
            userId: currentUserId,
            organizationId: member.organizationId,
            branchId: activeBranchId,
            rating,
            comment: comment ?? null,
            source: "WEB"
        });
        if ("error" in result) return {
            error: result.error
        };
        const satisfaction = await getParentAnnualSatisfaction(activeBranchId, currentUserId);
        return {
            data: result.data,
            satisfaction
        };
    } catch (error) {
        console.error("createParentFeedback error:", error);
        return {
            error: "SERVER_ERROR"
        };
    }
}
async function createStudentGrades(periodId) {
    try {
        const { branchId } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$require$2d$branch$2d$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireBranchContext"])();
        const { generateStudentGradesForPeriod } = await __turbopack_context__.A("[project]/src/server/cron/gradeCron.ts [app-rsc] (ecmascript, async loader)");
        const success = await generateStudentGradesForPeriod(periodId, branchId);
        if (!success) {
            return {
                error: "NO_GRADES_GENERATED"
            };
        }
        return {
            success: true
        };
    } catch (error) {
        console.error(error);
        return {
            error: "SERVER_ERROR"
        };
    }
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getSessionUser,
    getAdminStats,
    getDashboardMetrics,
    getBranchDashboardData,
    getParentFeedbackStatus,
    createParentFeedback,
    createStudentGrades
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getSessionUser, "00ee5bc99af2f8538c7c5db6133a697038427037dc", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getAdminStats, "40b73616439280a0bc20822164d304f5e9f27ac717", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getDashboardMetrics, "7fa8bcdeb111aef8a80bb386ef591306528ccfd169", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getBranchDashboardData, "40c16b19befe3b402cfd49df44fc4effc630e23206", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getParentFeedbackStatus, "40a55cb84c1d9b30c518e7bbd32563a698003f5ceb", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createParentFeedback, "60dbfcfa0da091d5a88831869ec4ad1ae231728133", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createStudentGrades, "40b14df9a4a10b3cf81c4060b9ab28d31575c566cd", null);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/app/favicon.ico.mjs { IMAGE => \"[project]/app/favicon.ico (static in ecmascript)\" } [app-rsc] (structured image object, ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/favicon.ico.mjs { IMAGE => \"[project]/app/favicon.ico (static in ecmascript)\" } [app-rsc] (structured image object, ecmascript)"));
}),
"[project]/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/app/not-found.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/not-found.tsx [app-rsc] (ecmascript)"));
}),
"[project]/app/admin/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/admin/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/app/admin/organizations/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/admin/organizations/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/app/admin/organizations/[organizationId]/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/admin/organizations/[organizationId]/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/loading.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/loading.tsx [app-rsc] (ecmascript)"));
}),
"[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/loading.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/loading.tsx [app-rsc] (ecmascript)"));
}),
"[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx <module evaluation>", "default");
}),
"[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx", "default");
}),
"[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$page$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$page$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$page$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=app_00808dbf._.js.map