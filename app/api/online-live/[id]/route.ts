import { createHash } from "node:crypto";

import { after, NextResponse } from "next/server";
import { z } from "zod";

import { afterStudentAttendanceWrite } from "@/lib/attendance-absence";
import { onlineLiveErrorResponse } from "@/lib/online-live/http";
import { ONLINE_LIVE_GUEST_ROLES } from "@/lib/online-live/types";
import { ONLINE_LIVE_MAX_GUESTS } from "@/lib/online-live/guest-policy";
import {
  notifyOnlineLive,
  notifyOnlineLiveGuests,
} from "@/lib/online-live/notify";
import {
  endOnlineLive,
  getOnlineLiveState,
  invalidateOnlineLiveState,
  inviteOnlineLiveGuests,
  issueOnlineLiveToken,
  leaveOnlineLive,
  markAttendance,
  markOnlinePresent,
  pingOnlineLive,
  postOnlineLiveMessage,
  removeOnlineLiveGuest,
  resolveOnlineLiveViewer,
  selfReportPresence,
  setChatEnabled,
  setGuestSpeak,
  setHandRaised,
  setStudentSpeak,
  startOnlineLive,
  syncOnlineLiveToRegister,
  leaveStage,
  updateOnlineLiveSettings,
} from "@/lib/online-live/service";

export const dynamic = "force-dynamic";

const actionSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("token") }),
  z.object({ action: z.literal("start"), notify: z.boolean().optional() }),
  z.object({ action: z.literal("end") }),
  z.object({ action: z.literal("notify") }),
  z.object({ action: z.literal("ping") }),
  z.object({ action: z.literal("leave") }),
  z.object({ action: z.literal("present") }),
  z.object({ action: z.literal("hand"), raised: z.boolean() }),
  z.object({ action: z.literal("chat"), body: z.string().min(1).max(500) }),
  z.object({ action: z.literal("chat_enabled"), enabled: z.boolean() }),
  z.object({
    action: z.literal("mark"),
    studentIds: z.array(z.string()).min(1).max(500),
    status: z.enum(["PRESENT", "LATE", "ABSENT", "EXCUSED"]),
  }),
  z.object({ action: z.literal("mark_online_present") }),
  z.object({ action: z.literal("register") }),
  z.object({ action: z.literal("leave_stage") }),
  z.object({
    action: z.literal("settings"),
    videoFilter: z.string().max(40).optional(),
    stageRequestsEnabled: z.boolean().optional(),
  }),
  z.object({
    action: z.literal("speak"),
    studentId: z.string(),
    canSpeak: z.boolean(),
  }),
  z.object({
    action: z.literal("speak_guest"),
    userId: z.string(),
    canSpeak: z.boolean(),
  }),
  z.object({
    action: z.literal("invite"),
    guests: z
      .array(
        z.object({
          userId: z.string().min(1),
          role: z.enum(ONLINE_LIVE_GUEST_ROLES),
        }),
      )
      .min(1)
      .max(ONLINE_LIVE_MAX_GUESTS),
    notify: z.boolean().optional(),
  }),
  z.object({ action: z.literal("uninvite"), userId: z.string() }),
]);

type Ctx = { params: Promise<{ id: string }> };

export async function GET(req: Request, { params }: Ctx) {
  try {
    const { id } = await params;
    const viewer = await resolveOnlineLiveViewer();
    // Polling : si rien n'a changé pour ce spectateur, 304 sans corps
    // (pas de téléchargement, pas de re-rendu côté navigateur).
    const body = JSON.stringify(await getOnlineLiveState(viewer, id));
    const etag = `W/"${createHash("sha1").update(body).digest("base64url")}"`;
    const headers = { etag, "cache-control": "private, no-store" };
    if (req.headers.get("if-none-match") === etag) {
      return new NextResponse(null, { status: 304, headers });
    }
    return new NextResponse(body, {
      headers: { ...headers, "content-type": "application/json" },
    });
  } catch (error) {
    return onlineLiveErrorResponse(error);
  }
}

export async function POST(req: Request, { params }: Ctx) {
  try {
    const { id } = await params;
    const parsed = actionSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ error: "Action invalide." }, { status: 400 });
    }
    const viewer = await resolveOnlineLiveViewer();
    const body = parsed.data;
    // Le battement de présence ne change que « en ligne » (tolérance 45 s) :
    // il n'invalide pas l'état partagé ; toute autre action, si.
    if (body.action !== "ping" && body.action !== "token") {
      after(() => invalidateOnlineLiveState(id));
      invalidateOnlineLiveState(id);
    }

    switch (body.action) {
      case "token":
        return NextResponse.json(await issueOnlineLiveToken(viewer, id));
      case "start": {
        const res = await startOnlineLive(viewer, id);
        if (res.started && body.notify !== false) {
          after(() => notifyOnlineLive(id, "started"));
        }
        break;
      }
      case "end":
        await endOnlineLive(viewer, id);
        break;
      case "notify": {
        // Relance manuelle (enseignant) : même contrôle que démarrer.
        const state = await getOnlineLiveState(viewer, id);
        if (!state.canManage) {
          return NextResponse.json({ error: "Non autorisé." }, { status: 403 });
        }
        after(() =>
          notifyOnlineLive(id, state.status === "LIVE" ? "started" : "scheduled"),
        );
        break;
      }
      case "ping":
        await pingOnlineLive(viewer, id);
        break;
      case "leave":
        await leaveOnlineLive(viewer, id);
        break;
      case "present":
        return NextResponse.json({
          status: await selfReportPresence(viewer, id),
        });
      case "hand":
        await setHandRaised(viewer, id, body.raised);
        break;
      case "chat":
        await postOnlineLiveMessage(viewer, id, body.body);
        break;
      case "chat_enabled":
        await setChatEnabled(viewer, id, body.enabled);
        break;
      case "mark":
        return NextResponse.json({
          updated: await markAttendance(viewer, id, body.studentIds, body.status),
        });
      case "mark_online_present":
        return NextResponse.json({
          updated: await markOnlinePresent(viewer, id),
        });
      case "register": {
        const res = await syncOnlineLiveToRegister(viewer, id);
        // Dossiers d'absence + alertes parents, comme un appel en classe.
        after(async () => {
          for (const w of res.writes) {
            try {
              await afterStudentAttendanceWrite({
                branchId: viewer.branchId,
                organizationId: viewer.organizationId,
                ...w,
              });
            } catch (error) {
              console.error("[online-live] register absence sync", error);
            }
          }
        });
        return NextResponse.json({
          sessions: res.sessions,
          students: res.students,
          absents: res.absents,
          skippedClasses: res.skippedClasses,
        });
      }
      case "leave_stage":
        await leaveStage(viewer, id);
        break;
      case "settings":
        await updateOnlineLiveSettings(viewer, id, {
          videoFilter: body.videoFilter,
          stageRequestsEnabled: body.stageRequestsEnabled,
        });
        break;
      case "speak":
        await setStudentSpeak(viewer, id, body.studentId, body.canSpeak);
        break;
      case "speak_guest":
        await setGuestSpeak(viewer, id, body.userId, body.canSpeak);
        break;
      case "invite": {
        const res = await inviteOnlineLiveGuests(viewer, id, body.guests);
        if (body.notify !== false) {
          // Seulement les nouveaux : les autres ont déjà leur invitation.
          after(() => notifyOnlineLiveGuests(id, res.phase, res.userIds));
        }
        return NextResponse.json({ added: res.userIds.length });
      }
      case "uninvite":
        await removeOnlineLiveGuest(viewer, id, body.userId);
        break;
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    return onlineLiveErrorResponse(error);
  }
}
