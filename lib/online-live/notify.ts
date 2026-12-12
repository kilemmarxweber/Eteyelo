import "server-only";

import { isDeliverableMailbox } from "@/lib/email/deliverable-mailbox";
import { getSignInUrl } from "@/lib/email/email-layout";
import { sendOnlineLiveInvitationEmail } from "@/lib/email/send-online-live-invitation-email";
import { formatMessagingPersonName } from "@/lib/messaging/messaging-types";
import { resolveNotificationChannels } from "@/lib/notification-channels";
import { prepareNotifyDelivery } from "@/lib/notify/notify-message-card";
import { prisma } from "@/lib/prisma";
import { shouldEmailGuest } from "@/lib/online-live/guest-policy";
import { onlineLiveSharePath } from "@/lib/online-live/share";
import { listOnlineLiveTargets } from "@/lib/online-live/service";
import { APP_TIMEZONE } from "@/lib/timezone";
import { sendTransactionalWhatsApp } from "@/lib/zindua";

export type OnlineLiveNotifyPhase = "scheduled" | "started";

function formatWhen(date: Date, timeZone?: string | null) {
  try {
    return new Intl.DateTimeFormat("fr-FR", {
      dateStyle: "full",
      timeStyle: "short",
      ...(timeZone ? { timeZone } : {}),
    }).format(date);
  } catch {
    return date.toLocaleString("fr-FR");
  }
}

async function loadLiveNotice(liveId: string, phase: OnlineLiveNotifyPhase) {
  const live = await prisma.onlineLive.findUnique({
    where: { id: liveId },
    select: {
      id: true,
      organizationId: true,
      branchId: true,
      schoolYearId: true,
      title: true,
      description: true,
      kind: true,
      scheduledAt: true,
      branch: { select: { name: true, tel: true, adresse: true } },
      cours: { select: { nameCours: true } },
      host: { select: { name: true, prenom: true } },
      classes: { select: { classeId: true } },
    },
  });
  if (!live) return null;

  const meeting = live.kind === "MEETING";
  const what = meeting ? "Réunion en ligne" : "Cours en ligne";
  const hostName =
    [live.host.prenom, live.host.name].filter(Boolean).join(" ") || null;
  const when = formatWhen(live.scheduledAt, APP_TIMEZONE);
  return {
    live,
    phase,
    what,
    hostName,
    when,
    allow: await resolveNotificationChannels(live.organizationId, "liveCourse"),
    title:
      phase === "started"
        ? `🔴 ${what} en direct`
        : `${what} ${meeting ? "programmée" : "programmé"}`,
    // Lien court : connexion si besoin, puis retour dans la salle.
    liveUrl: getSignInUrl(onlineLiveSharePath(live.id)),
    rows: [
      { label: "Sujet", value: live.title },
      live.cours ? { label: "Cours", value: live.cours.nameCours } : null,
      hostName ? { label: "Animé par", value: hostName } : null,
      phase === "scheduled" ? { label: "Début", value: when } : null,
    ].filter((row) => row !== null),
  };
}

type LiveNotice = NonNullable<Awaited<ReturnType<typeof loadLiveNotice>>>;

/** Message au canal école (inbox Klambo ou WhatsApp, cf. deliverSchoolNotify). */
function sendNotice(
  notice: LiveNotice,
  phone: string,
  card: Pick<
    Parameters<typeof prepareNotifyDelivery>[0],
    "intro" | "rows" | "note" | "cta"
  >,
) {
  const { parts, richBody } = prepareNotifyDelivery({
    // Navy : un live n'est pas une alerte critique (rose enverrait un SMS).
    tone: "navy",
    brand: notice.live.branch.name,
    title: notice.title,
    ...card,
  });
  return sendTransactionalWhatsApp({
    to: phone,
    organizationId: notice.live.organizationId,
    branchId: notice.live.branchId,
    queueKind: "schedule",
    parts,
    richBody,
  });
}

/**
 * Alerte tous les participants : élèves des classes et leurs parents par la
 * messagerie école ; invités par la messagerie et par email.
 */
export async function notifyOnlineLive(
  liveId: string,
  phase: OnlineLiveNotifyPhase,
) {
  const notice = await loadLiveNotice(liveId, phase);
  if (!notice) return;
  await notifyClasses(notice);
  await notifyGuests(notice);
  await prisma.onlineLive.update({
    where: { id: liveId },
    data: { notifiedAt: new Date() },
  });
}

/** Invitation envoyée aux seules personnes ajoutées après la création. */
export async function notifyOnlineLiveGuests(
  liveId: string,
  phase: OnlineLiveNotifyPhase,
  userIds: string[],
) {
  const notice = await loadLiveNotice(liveId, phase);
  if (notice) await notifyGuests(notice, userIds);
}

/** Un parent avec plusieurs enfants concernés reçoit un seul message. */
async function notifyClasses(notice: LiveNotice) {
  const { live, phase, rows: baseRows } = notice;
  if (!notice.allow.whatsapp || live.classes.length === 0) return;

  const targets = await listOnlineLiveTargets({
    branchId: live.branchId,
    classIds: live.classes.map((c) => c.classeId),
    schoolYearId: live.schoolYearId,
  });

  const sends: Array<Promise<unknown>> = [];

  // Élèves : lien direct vers la salle.
  for (const t of targets) {
    const phone = t.studentUser?.telephone?.trim();
    if (!phone) continue;
    sends.push(
      sendNotice(notice, phone, {
        intro:
          phase === "started"
            ? `Bonjour ${t.studentName}, le live a commencé. Rejoignez-le et signalez votre présence.`
            : `Bonjour ${t.studentName}, un live est prévu pour votre classe${t.className ? ` (${t.className})` : ""}.`,
        rows: [
          ...baseRows,
          t.className ? { label: "Classe", value: t.className } : null,
        ],
        note: "Pensez à cliquer sur « Je suis présent » pendant le live.",
        cta: { label: "Rejoindre le live", href: notice.liveUrl },
      }),
    );
  }

  // Parents : un message regroupant leurs enfants concernés.
  const byParent = new Map<
    string,
    { phone: string; name: string | null; children: string[] }
  >();
  for (const t of targets) {
    const phone = t.parentUser?.telephone?.trim();
    if (!t.parentId || !phone) continue;
    if (phone === t.studentUser?.telephone?.trim()) continue;
    const entry = byParent.get(t.parentId) ?? {
      phone,
      name: t.parentName,
      children: [],
    };
    entry.children.push(
      t.className ? `${t.studentName} (${t.className})` : t.studentName,
    );
    byParent.set(t.parentId, entry);
  }
  for (const parent of byParent.values()) {
    const kids = parent.children.join(", ");
    sends.push(
      sendNotice(notice, parent.phone, {
        intro:
          phase === "started"
            ? `Bonjour${parent.name ? ` ${parent.name}` : ""}, le live de ${kids} vient de commencer.`
            : `Bonjour${parent.name ? ` ${parent.name}` : ""}, un live est programmé pour ${kids}.`,
        rows: [...baseRows, { label: "Élève(s)", value: kids }],
        note: "La présence de l'élève est relevée par l'enseignant pendant le live.",
      }),
    );
  }

  await Promise.allSettled(sends);
}

/**
 * Invités : messagerie école et email, chacun selon les réglages de
 * Paramètres → Notifications. Un canal coupé ou absent n'arrête pas l'autre.
 */
async function notifyGuests(notice: LiveNotice, userIds?: string[]) {
  const { live, phase, what, allow } = notice;
  if (!allow.whatsapp && !allow.email) return;

  const guests = await prisma.onlineLiveGuest.findMany({
    where: {
      liveId: live.id,
      ...(userIds ? { userId: { in: userIds } } : {}),
      user: { OR: [{ banned: false }, { banned: null }] },
    },
    select: {
      id: true,
      userId: true,
      role: true,
      notifiedAt: true,
      user: {
        select: {
          name: true,
          prenom: true,
          postnom: true,
          telephone: true,
          email: true,
        },
      },
    },
  });
  if (guests.length === 0) return;

  const noun = live.kind === "MEETING" ? "à une réunion" : "à suivre un cours";
  const introFor = (name: string) =>
    phase === "started"
      ? `Bonjour ${name}, ${live.kind === "MEETING" ? "la réunion" : "le cours"} en ligne a commencé. Vous êtes invité(e) à rejoindre la salle.`
      : `Bonjour ${name}, vous êtes invité(e) ${noun} en ligne.`;
  const note =
    "Connectez-vous avec votre compte pour entrer. Levez la main pour demander la parole.";

  const sends: Array<Promise<unknown>> = [];
  if (allow.whatsapp) {
    for (const guest of guests) {
      const phone = guest.user.telephone?.trim();
      if (!phone) continue;
      sends.push(
        sendNotice(notice, phone, {
          intro: introFor(formatMessagingPersonName(guest.user)),
          rows: notice.rows,
          note,
          cta: { label: "Rejoindre", href: notice.liveUrl },
        }),
      );
    }
    // La messagerie Klambo n'est pas ouverte aux élèves : prévenir le parent,
    // sauf s'il est lui-même invité (il vient de recevoir son invitation).
    const invitedPhones = new Set(
      guests.map((g) => g.user.telephone?.trim()).filter(Boolean),
    );
    const studentGuests = guests.filter((g) => g.role === "STUDENT");
    for (const parent of await listGuestParents(live.branchId, studentGuests)) {
      if (invitedPhones.has(parent.phone)) continue;
      const kids = parent.children.join(", ");
      sends.push(
        sendNotice(notice, parent.phone, {
          intro:
            phase === "started"
              ? `Bonjour ${parent.name}, la réunion en ligne à laquelle ${kids} est invité(e) a commencé.`
              : `Bonjour ${parent.name}, ${kids} est invité(e) à une réunion en ligne.`,
          rows: [...notice.rows, { label: "Élève(s)", value: kids }],
          note: "L'élève rejoint la réunion avec son propre compte.",
        }),
      );
    }
  }

  if (allow.email) {
    for (const guest of guests) {
      const email = guest.user.email?.trim();
      if (!email || !isDeliverableMailbox(email)) continue;
      const wanted = shouldEmailGuest({
        phase,
        alreadyNotified: guest.notifiedAt != null,
        hasPhone: allow.whatsapp && Boolean(guest.user.telephone?.trim()),
      });
      if (!wanted) continue;
      sends.push(
        sendOnlineLiveInvitationEmail({
          to: email,
          subject:
            phase === "started"
              ? `${what} en direct : ${live.title}`
              : `Invitation — ${what} : ${live.title}`,
          title: phase === "started" ? `${what} en direct` : `Invitation : ${what}`,
          intro: introFor(formatMessagingPersonName(guest.user)),
          rows: [
            { label: "École", value: live.branch.name },
            ...notice.rows,
            ...(live.description
              ? [{ label: "Consignes", value: live.description }]
              : []),
          ],
          note,
          href: notice.liveUrl,
          organizationId: live.organizationId,
          branch: live.branch,
        }),
      );
    }
  }

  await Promise.allSettled(sends);
  await prisma.onlineLiveGuest.updateMany({
    where: { id: { in: guests.map((g) => g.id) } },
    data: { notifiedAt: new Date() },
  });
}

/** Parents des élèves invités, un par famille, avec leur numéro. */
async function listGuestParents(
  branchId: string,
  guests: Array<{ userId: string; user: { telephone: string | null } }>,
) {
  if (guests.length === 0) return [];
  const person = {
    select: { name: true, prenom: true, postnom: true, telephone: true },
  } as const;
  const students = await prisma.student.findMany({
    where: {
      branchMember: {
        branchId,
        member: { userId: { in: guests.map((g) => g.userId) } },
      },
    },
    select: {
      parentId: true,
      branchMember: { select: { member: { select: { user: person } } } },
      parent: {
        select: {
          branchMember: { select: { member: { select: { user: person } } } },
        },
      },
    },
  });
  const parents = new Map<
    string,
    { phone: string; name: string; children: string[] }
  >();
  for (const student of students) {
    const child = student.branchMember.member.user;
    const parent = student.parent.branchMember?.member.user;
    const phone = parent?.telephone?.trim();
    // Même numéro que l'élève : il a déjà reçu l'invitation.
    if (!parent || !phone || phone === child.telephone?.trim()) continue;
    const entry = parents.get(student.parentId) ?? {
      phone,
      name: formatMessagingPersonName(parent),
      children: [],
    };
    entry.children.push(formatMessagingPersonName(child));
    parents.set(student.parentId, entry);
  }
  return [...parents.values()];
}
