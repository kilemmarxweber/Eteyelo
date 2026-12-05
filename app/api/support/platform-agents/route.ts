import { NextResponse } from "next/server";
import { listActivePlatformSupportAgents } from "@/lib/support/platform-support";
import { getAuthSession } from "@/lib/support/permissions";

/** Agents du support plateforme : réservé aux utilisateurs connectés. */
export async function GET() {
  const session = await getAuthSession();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
  }
  const agents = await listActivePlatformSupportAgents();
  return NextResponse.json({ agents });
}
