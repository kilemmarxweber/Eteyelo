import { NextResponse } from "next/server";
import { z } from "zod";

import { onlineLiveErrorResponse } from "@/lib/online-live/http";
import { ONLINE_LIVE_GUEST_ROLES } from "@/lib/online-live/types";
import {
  listOnlineLiveInvitees,
  resolveOnlineLiveViewer,
} from "@/lib/online-live/service";

export const dynamic = "force-dynamic";

const querySchema = z.object({
  role: z.enum(ONLINE_LIVE_GUEST_ROLES),
  q: z.string().max(80).optional(),
});

/** Personnes invitables (sélecteur) : organisateurs d'un live uniquement. */
export async function GET(req: Request) {
  try {
    const viewer = await resolveOnlineLiveViewer();
    const search = new URL(req.url).searchParams;
    const parsed = querySchema.safeParse({
      role: search.get("role"),
      q: search.get("q") ?? undefined,
    });
    if (!parsed.success) {
      return NextResponse.json({ error: "Recherche invalide." }, { status: 400 });
    }
    return NextResponse.json(
      await listOnlineLiveInvitees(viewer, parsed.data.role, parsed.data.q),
      { headers: { "cache-control": "private, no-store" } },
    );
  } catch (error) {
    return onlineLiveErrorResponse(error);
  }
}
