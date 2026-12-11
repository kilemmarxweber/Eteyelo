module.exports = [
"[project]/lib/centre-default-parent.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "buildCentreSystemParentAddress",
    ()=>buildCentreSystemParentAddress,
    "buildCentreSystemParentEmail",
    ()=>buildCentreSystemParentEmail,
    "buildCentreSystemParentUsername",
    ()=>buildCentreSystemParentUsername,
    "ensureCentreDefaultParent",
    ()=>ensureCentreDefaultParent,
    "resolveStudentParentId",
    ()=>resolveStudentParentId
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$members$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/organizations/[organizationId]/members/actions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/branch-capabilities.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$resolve$2d$school$2d$branding$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/reports/resolve-school-branding.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$members$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$members$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
const SYSTEM_PARENT_NAME = "Parent";
const SYSTEM_PARENT_POSTNOM = "Systeme";
const SYSTEM_PARENT_PRENOM = "Centre";
function buildCentreSystemParentEmail(branchId) {
    return `parent-systeme+${branchId}@centre.klambocore.local`;
}
function buildCentreSystemParentUsername(branchId) {
    const slug = branchId.replace(/[^a-zA-Z0-9]/g, "").slice(-16);
    return `parent.systeme.${slug || "centre"}`;
}
function buildCentreSystemParentAddress(branch) {
    const formattedAddress = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$reports$2f$resolve$2d$school$2d$branding$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatSchoolAddress"])(branch);
    if (formattedAddress) return formattedAddress;
    const branchName = branch.branchName?.trim();
    if (branchName) return branchName;
    return "Centre de formation";
}
async function syncCentreSystemParentAddress(params) {
    const email = buildCentreSystemParentEmail(params.branchId).toLowerCase();
    const user = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.findFirst({
        where: {
            email,
            members: {
                some: {
                    organizationId: params.organizationId
                }
            }
        },
        select: {
            id: true,
            address: true
        }
    });
    if (!user || user.address?.trim() === params.address.trim()) {
        return;
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.update({
        where: {
            id: user.id
        },
        data: {
            address: params.address
        }
    });
}
async function findCentreSystemParentId(branchId, organizationId) {
    const email = buildCentreSystemParentEmail(branchId).toLowerCase();
    const parent = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].parent.findFirst({
        where: {
            branchMember: {
                branchId,
                member: {
                    organizationId,
                    user: {
                        email
                    }
                }
            }
        },
        select: {
            id: true
        }
    });
    return parent?.id ?? null;
}
async function ensureCentreDefaultParent(params) {
    const branch = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branch.findUnique({
        where: {
            id: params.branchId
        },
        select: {
            typebranch: true,
            name: true,
            adresse: true,
            commune: true,
            ville: true,
            province: true,
            pays: true
        }
    });
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isCentreFormationBranch"])(branch?.typebranch)) {
        throw new Error("Parent systeme reserve aux centres de formation.");
    }
    const parentAddress = buildCentreSystemParentAddress({
        branchName: params.branchName ?? branch?.name,
        adresse: branch?.adresse,
        commune: branch?.commune,
        ville: branch?.ville,
        province: branch?.province,
        pays: branch?.pays
    });
    const existing = await findCentreSystemParentId(params.branchId, params.organizationId);
    if (existing) {
        await syncCentreSystemParentAddress({
            branchId: params.branchId,
            organizationId: params.organizationId,
            address: parentAddress
        });
        return existing;
    }
    const email = buildCentreSystemParentEmail(params.branchId).toLowerCase();
    const username = buildCentreSystemParentUsername(params.branchId);
    const created = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$members$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createOrganizationMemberAction"])({
        name: SYSTEM_PARENT_NAME,
        postnom: SYSTEM_PARENT_POSTNOM,
        prenom: SYSTEM_PARENT_PRENOM,
        email,
        telephone: "+243000000001",
        sexe: "masculin",
        address: parentAddress,
        organizationId: params.organizationId,
        branchId: params.branchId,
        orgRole: "parent"
    });
    if (!created.ok) {
        const retry = await findCentreSystemParentId(params.branchId, params.organizationId);
        if (retry) return retry;
        throw new Error(created.message);
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].user.update({
        where: {
            id: created.userId
        },
        data: {
            username,
            statusUser: false
        }
    });
    const existingBranchMember = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.findFirst({
        where: {
            branchId: params.branchId,
            memberId: created.memberId
        },
        select: {
            id: true,
            parent: {
                select: {
                    id: true
                }
            }
        }
    });
    const existingParentId = existingBranchMember?.parent[0]?.id;
    if (existingParentId) {
        return existingParentId;
    }
    const branchMember = existingBranchMember ?? await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].branchMember.create({
        data: {
            branchId: params.branchId,
            memberId: created.memberId,
            role: "PARENT"
        }
    });
    const parent = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].parent.upsert({
        where: {
            branchMemberId: branchMember.id
        },
        update: {},
        create: {
            branchMemberId: branchMember.id
        },
        select: {
            id: true
        }
    });
    return parent.id;
}
async function resolveStudentParentId(params) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$branch$2d$capabilities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isCentreFormationBranch"])(params.typebranch)) {
        return ensureCentreDefaultParent({
            branchId: params.branchId,
            organizationId: params.organizationId,
            branchName: params.branchName
        });
    }
    const parentId = params.requestedParentId?.trim();
    if (!parentId) {
        throw new Error("Parent obligatoire pour creer un apprenant.");
    }
    return parentId;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=lib_centre-default-parent_ts_5334af9f._.js.map