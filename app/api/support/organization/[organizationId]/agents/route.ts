import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isPlatformOwnerRole } from "@/lib/permissions";
import { listActiveOrganizationSupportAgents } from "@/lib/support/organization-support";
import { getAuthSession, isActivePlatformSupportAgentUser } from "@/lib/support/permissions";

type RouteContext = { params: Promise<{ organizationId: string }> };

/**
 * Agents de support d'une organisation (noms + e-mails) : réservé aux membres
 * actifs de cette organisation et au support plateforme.
 */
export async function GET(
  request: Request,
  context: RouteContext,
) {
  const session = await getAuthSession();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
  }

  const { organizationId } = await context.params;
  const allowed =
    isPlatformOwnerRole(session.user.role) ||
    (await isActivePlatformSupportAgentUser(userId)) ||
    Boolean(
      await prisma.member.findFirst({
        where: { organizationId, userId, isArchived: false },
        select: { id: true },
      }),
    );
  if (!allowed) {
    return NextResponse.json({ error: "Accès refusé" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const branchId = searchParams.get("branchId");

  const agents = await listActiveOrganizationSupportAgents(
    organizationId,
    branchId,
  );

  return NextResponse.json({ agents });
}
