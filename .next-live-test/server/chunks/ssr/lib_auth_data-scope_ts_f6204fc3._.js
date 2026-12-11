module.exports = [
"[project]/lib/auth/data-scope.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "assertAttendanceSchoolReportsPage",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["assertAttendanceSchoolReportsPage"],
    "assertAttendanceSessionWriteAccess",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["assertAttendanceSessionWriteAccess"],
    "assertClassRosterAccess",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["assertClassRosterAccess"],
    "assertStudentAttendanceWriteAccess",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["assertStudentAttendanceWriteAccess"],
    "assertStudentIdInScope",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cursus$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["assertStudentIdInScope"],
    "assertStudentReadableInBranch",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["assertStudentReadableInBranch"],
    "assertTeacherAttendanceWriteAccess",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["assertTeacherAttendanceWriteAccess"],
    "assertTitulaireClassAccess",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["assertTitulaireClassAccess"],
    "canViewAttendanceSchoolReports",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["canViewAttendanceSchoolReports"],
    "getPersonnelIdForUser",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getPersonnelIdForUser"],
    "getSelfScopedStudentIds",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getSelfScopedStudentIds"],
    "getTeacherAssignedClassIds",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getTeacherAssignedClassIds"],
    "getTeacherAssignedTeachingIds",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getTeacherAssignedTeachingIds"],
    "getTeacherAttendanceReadScope",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getTeacherAttendanceReadScope"],
    "getTeacherIdForUser",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getTeacherIdForUser"],
    "intersectTeacherClassIds",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["intersectTeacherClassIds"],
    "listTitulaireClassIdsForUser",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["listTitulaireClassIdsForUser"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/auth/data-scope.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cursus$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/cursus-scope.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$session$2d$roles$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth/session-roles.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cursus$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$data$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2f$cursus$2d$scope$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];