import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { LiveUnavailable } from "@/components/online-live/live-unavailable";
import { getCachedSession } from "@/lib/auth/get-session-cached";
import { guardOrganizationBranchAccess } from "@/lib/auth/require-organization-permission";
import { onlineLiveSharePath } from "@/lib/online-live/share";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Rejoindre un live — Klambocore",
  robots: { index: false, follow: false },
};

/** Identifiant cuid : refuse le reste avant toute requête. */
const LIVE_ID = /^[a-z0-9]{10,40}$/i;

/**
 * Lien court partagé (WhatsApp, SMS, email) : connexion si besoin, puis
 * salle du live. L'accès reste contrôlé par la salle (classes, invités).
 */
export default async function OnlineLiveLinkPage({
  params,
}: {
  params: Promise<{ liveId: string }>;
}) {
  const { liveId } = await params;
  const unavailable = (
    <LiveUnavailable
      message="Ce lien n’est pas valide, ou ce live ne concerne pas votre compte."
      href="/admin"
      hrefLabel="Aller à mon espace"
    />
  );
  if (!LIVE_ID.test(liveId)) return unavailable;

  const session = await getCachedSession();
  if (!session?.user?.id) {
    redirect(
      `/auth/sign-in?callbackUrl=${encodeURIComponent(onlineLiveSharePath(liveId))}`,
    );
  }

  const live = await prisma.onlineLive.findUnique({
    where: { id: liveId },
    select: { organizationId: true, branchId: true },
  });
  // Même réponse pour « inexistant » et « autre école » : rien ne fuit.
  if (!live) return unavailable;
  const guard = await guardOrganizationBranchAccess(
    live.organizationId,
    live.branchId,
  );
  if (!guard.ok) return unavailable;

  redirect(
    `/admin/organizations/${live.organizationId}/branches/${live.branchId}/cours-en-ligne/${liveId}`,
  );
}
