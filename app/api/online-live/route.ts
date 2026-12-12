import { after, NextResponse } from "next/server";
import { z } from "zod";

import { onlineLiveErrorResponse } from "@/lib/online-live/http";
import { ONLINE_LIVE_GUEST_ROLES } from "@/lib/online-live/types";
import { ONLINE_LIVE_MAX_GUESTS } from "@/lib/online-live/guest-policy";
import { notifyOnlineLive } from "@/lib/online-live/notify";
import {
  createOnlineLive,
  listOnlineLives,
  resolveOnlineLiveViewer,
} from "@/lib/online-live/service";

export const dynamic = "force-dynamic";

const createSchema = z.object({
  title: z.string().min(1).max(140),
  description: z.string().max(2000).optional().nullable(),
  kind: z.enum(["COURSE", "MEETING"]),
  courseId: z.string().optional().nullable(),
  // Une réunion peut se tenir sans classe, avec les seuls invités.
  classIds: z.array(z.string()).max(40),
  guests: z
    .array(
      z.object({
        userId: z.string().min(1),
        role: z.enum(ONLINE_LIVE_GUEST_ROLES),
      }),
    )
    .max(ONLINE_LIVE_MAX_GUESTS)
    .optional(),
  scheduledAt: z.string().min(1),
  notify: z.boolean().optional(),
});

export async function GET() {
  try {
    const viewer = await resolveOnlineLiveViewer();
    return NextResponse.json({ items: await listOnlineLives(viewer) });
  } catch (error) {
    return onlineLiveErrorResponse(error);
  }
}

export async function POST(req: Request) {
  try {
    const viewer = await resolveOnlineLiveViewer();
    const parsed = createSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Formulaire incomplet." },
        { status: 400 },
      );
    }
    const input = parsed.data;
    const live = await createOnlineLive(viewer, {
      ...input,
      scheduledAt: new Date(input.scheduledAt),
    });
    if (input.notify !== false) {
      // Envoi en file (inbox / WhatsApp) après la réponse.
      after(() => notifyOnlineLive(live.id, "scheduled"));
    }
    return NextResponse.json({ id: live.id });
  } catch (error) {
    return onlineLiveErrorResponse(error);
  }
}
