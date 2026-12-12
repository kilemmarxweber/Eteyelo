import { notFound } from "next/navigation";

import { assertBranchAreaAccess } from "@/lib/auth/assert-branch-area-access";
import { requireBranchContext } from "@/lib/auth/require-branch-context";
import { isSchoolBranch } from "@/lib/branch-capabilities";
import { hasOnlineLiveInvitation } from "@/lib/online-live/guests";

export default async function CoursEnLigneLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { typebranch, branchId, userId } = await requireBranchContext({
    onMissing: "redirect",
  });
  if (!isSchoolBranch(typebranch)) {
    notFound();
  }
  // Même audience que les devoirs en ligne (admin, enseignant, élève), plus le
  // personnel et les parents invités : ils ne voient que leurs lives (cf.
  // resolveOnlineLiveViewer).
  const invited = branchId
    ? await hasOnlineLiveInvitation({ userId, branchId })
    : false;
  if (!invited) await assertBranchAreaAccess("devoirs");
  return children;
}
