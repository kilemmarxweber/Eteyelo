import "server-only";

import { getSignInUrl } from "@/lib/email/email-layout";
import { resolveNotificationChannels } from "@/lib/notification-channels";
import { prepareNotifyDelivery } from "@/lib/notify/notify-message-card";
import { prisma } from "@/lib/prisma";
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

/**
 * Alerte les élèves des classes ciblées et leurs parents via le canal école
 * configuré (inbox messagerie Klambo ou WhatsApp, cf. deliverSchoolNotify).
 * Un parent avec plusieurs enfants concernés reçoit un seul message.
 */
export async function notifyOnlineLive(
  liveId: string,
  phase: OnlineLiveNotifyPhase,
) {
  const live = await prisma.onlineLive.findUnique({
    where: { id: liveId },
    select: {
      id: true,
      organizationId: true,
      branchId: true,
      schoolYearId: true,
      title: true,
      kind: true,
      scheduledAt: true,
      branch: { select: { name: true } },
      cours: { select: { nameCours: true } },
      host: { select: { name: true, prenom: true } },
      classes: { select: { classeId: true } },
    },
  });
  if (!live) return { students: 0, parents: 0 };

  const allow = await resolveNotificationChannels(
    live.organizationId,
    "liveCourse",
  );
  if (!allow.whatsapp) return { students: 0, parents: 0 };

  const targets = await listOnlineLiveTargets({
    branchId: live.branchId,
    classIds: live.classes.map((c) => c.classeId),
    schoolYearId: live.schoolYearId,
  });

  const brand = live.branch.name;
  const what = live.kind === "MEETING" ? "Réunion en ligne" : "Cours en ligne";
  const hostName =
    [live.host.prenom, live.host.name].filter(Boolean).join(" ") || null;
  const when = formatWhen(live.scheduledAt, APP_TIMEZONE);
  const liveUrl = getSignInUrl(
    `/admin/organizations/${live.organizationId}/branches/${live.branchId}/cours-en-ligne/${live.id}`,
  );
  const title =
    phase === "started" ? `🔴 ${what} en direct` : `${what} programmé`;

  const baseRows = [
    { label: "Sujet", value: live.title },
    live.cours ? { label: "Cours", value: live.cours.nameCours } : null,
    hostName ? { label: "Animé par", value: hostName } : null,
    phase === "scheduled" ? { label: "Début", value: when } : null,
  ];

  let students = 0;
  let parents = 0;
  const sends: Array<Promise<unknown>> = [];

  // Élèves : lien direct vers la salle.
  for (const t of targets) {
    const phone = t.studentUser?.telephone?.trim();
    if (!phone) continue;
    const { parts, richBody } = prepareNotifyDelivery({
      tone: "navy", // rose déclencherait un SMS critique
      brand,
      title,
      intro:
        phase === "started"
          ? `Bonjour ${t.studentName}, le live a commencé. Rejoignez-le et signalez votre présence.`
          : `Bonjour ${t.studentName}, un live est prévu pour votre classe${t.className ? ` (${t.className})` : ""}.`,
      rows: [...baseRows, t.className ? { label: "Classe", value: t.className } : null],
      note: "Pensez à cliquer sur « Je suis présent » pendant le live.",
      cta: { label: "Rejoindre le live", href: liveUrl },
    });
    students += 1;
    sends.push(
      sendTransactionalWhatsApp({
        to: phone,
        organizationId: live.organizationId,
        branchId: live.branchId,
        queueKind: "schedule",
        parts,
        richBody,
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
    // Tone navy : un live n'est pas une alerte critique (pas de SMS).
    const { parts, richBody } = prepareNotifyDelivery({
      tone: "navy",
      brand,
      title,
      intro:
        phase === "started"
          ? `Bonjour${parent.name ? ` ${parent.name}` : ""}, le live de ${kids} vient de commencer.`
          : `Bonjour${parent.name ? ` ${parent.name}` : ""}, un live est programmé pour ${kids}.`,
      rows: [...baseRows, { label: "Élève(s)", value: kids }],
      note: "La présence de l'élève est relevée par l'enseignant pendant le live.",
    });
    parents += 1;
    sends.push(
      sendTransactionalWhatsApp({
        to: parent.phone,
        organizationId: live.organizationId,
        branchId: live.branchId,
        queueKind: "schedule",
        parts,
        richBody,
      }),
    );
  }

  await Promise.allSettled(sends);
  await prisma.onlineLive.update({
    where: { id: live.id },
    data: { notifiedAt: new Date() },
  });
  return { students, parents };
}
