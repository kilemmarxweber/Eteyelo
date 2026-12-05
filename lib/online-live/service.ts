import "server-only";

import { activeCoursStatusFilter } from "@/lib/active-cours";
import { listAccessibleCursusStudents } from "@/lib/auth/cursus-scope";
import { canManageOrganization } from "@/lib/auth/session-roles";
import { formatMessagingPersonName } from "@/lib/messaging/messaging-types";
import {
  enforceOnlineAssignmentAccess,
  listTeacherTeachingsForDevoirs,
  resolveTeacherIdForUser,
} from "@/lib/online-assignments/access";
import { hmToUtcTimeDate } from "@/lib/creneau-saturday";
import { prisma } from "@/lib/prisma";
import {
  calendarDateKeyInTimezone,
  startOfTodayInTimezone,
  toMinutes,
} from "@/lib/timezone";
import {
  closeOnlineLiveRoom,
  isOnlineLiveSfuConfigured,
  mintOnlineLiveToken,
  setOnlineLiveSpeaker,
} from "@/lib/online-live/sfu";
import { isOnlineLiveVideoFilterId } from "@/lib/online-live/video-filters";
import {
  ONLINE_LIVE_LATE_AFTER_MS,
  ONLINE_LIVE_MAX_ON_STAGE,
  ONLINE_LIVE_MESSAGE_MAX,
  ONLINE_LIVE_ONLINE_MS,
  type OnlineLiveAttendanceValue,
  type OnlineLiveKindValue,
  type OnlineLiveListItem,
  type OnlineLiveRosterRow,
  type OnlineLiveState,
} from "@/lib/online-live/types";

export class OnlineLiveError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.name = "OnlineLiveError";
    this.status = status;
  }
}

/* ------------------------------------------------------------------ */
/* Accès                                                               */
/* ------------------------------------------------------------------ */

export type OnlineLiveViewer = {
  userId: string;
  organizationId: string;
  branchId: string;
  isAdmin: boolean;
  mode: "manage" | "student";
  teacherId: string | null;
  student: { id: string; classId: string | null } | null;
};

/**
 * Même périmètre que les devoirs en ligne : admin école + enseignant + élève,
 * branches Primaire / Secondaire. Les parents sont alertés par messagerie.
 */
/*
 * Profil du spectateur (enseignant / élève + classe) : stable pendant un live,
 * mais relu à chaque appel de polling. Gardé 60 s en mémoire par compte et
 * branche ; la session, elle, est toujours vérifiée.
 */
const VIEWER_TTL_MS = 60_000;
const viewerProfiles = new Map<
  string,
  { at: number; teacherId: string | null; student: OnlineLiveViewer["student"] }
>();

function cachedViewerProfile(key: string) {
  const hit = viewerProfiles.get(key);
  if (hit && Date.now() - hit.at < VIEWER_TTL_MS) return hit;
  if (hit) viewerProfiles.delete(key);
  return null;
}

function storeViewerProfile(
  key: string,
  profile: { teacherId: string | null; student: OnlineLiveViewer["student"] },
) {
  if (viewerProfiles.size >= 5_000) {
    const now = Date.now();
    for (const [k, v] of viewerProfiles) {
      if (now - v.at >= VIEWER_TTL_MS) viewerProfiles.delete(k);
    }
    if (viewerProfiles.size >= 5_000) viewerProfiles.clear();
  }
  viewerProfiles.set(key, { at: Date.now(), ...profile });
}

export async function resolveOnlineLiveViewer(): Promise<OnlineLiveViewer> {
  const access = await enforceOnlineAssignmentAccess();
  const isAdmin = canManageOrganization(access.session);
  const profileKey = `${access.mode}|${access.userId}|${access.branchId}|${access.teacherId ?? ""}`;
  const cached = cachedViewerProfile(profileKey);
  if (access.mode === "manage") {
    let teacherId = cached ? cached.teacherId : undefined;
    if (teacherId === undefined) {
      teacherId = await resolveTeacherIdForUser(
        access.userId,
        access.branchId,
        access.teacherId,
      );
      storeViewerProfile(profileKey, { teacherId, student: null });
    }
    return {
      userId: access.userId,
      organizationId: access.organizationId,
      branchId: access.branchId,
      isAdmin,
      mode: "manage",
      teacherId,
      student: null,
    };
  }
  let student = cached ? cached.student : undefined;
  if (student === undefined) {
    const [row] = await listAccessibleCursusStudents({
      role: "student",
      userId: access.userId,
      branchId: access.branchId,
    });
    student = row ? { id: row.id, classId: row.classId } : null;
    storeViewerProfile(profileKey, { teacherId: null, student });
  }
  return {
    userId: access.userId,
    organizationId: access.organizationId,
    branchId: access.branchId,
    isAdmin: false,
    mode: "student",
    teacherId: null,
    student,
  };
}

type LiveAccessRow = {
  id: string;
  branchId: string;
  hostUserId: string;
  teacherId: string | null;
  status: string;
  classes: Array<{ classeId: string }>;
};

function canManageLive(viewer: OnlineLiveViewer, live: LiveAccessRow) {
  if (viewer.mode !== "manage") return false;
  return (
    viewer.isAdmin ||
    live.hostUserId === viewer.userId ||
    Boolean(viewer.teacherId && live.teacherId === viewer.teacherId)
  );
}

async function loadLiveForViewer(viewer: OnlineLiveViewer, liveId: string) {
  const live = await prisma.onlineLive.findFirst({
    where: { id: liveId, branchId: viewer.branchId },
    select: {
      id: true,
      branchId: true,
      organizationId: true,
      hostUserId: true,
      teacherId: true,
      status: true,
      startedAt: true,
      title: true,
      classes: { select: { classeId: true } },
    },
  });
  if (!live) throw new OnlineLiveError("Live introuvable.", 404);
  const canManage = canManageLive(viewer, live);
  if (!canManage) {
    const classId = viewer.student?.classId;
    const targeted =
      classId != null && live.classes.some((c) => c.classeId === classId);
    if (!targeted) {
      throw new OnlineLiveError("Ce live ne concerne pas votre classe.", 403);
    }
  }
  return { live, canManage, isHost: live.hostUserId === viewer.userId };
}

function assertManage(canManage: boolean) {
  if (!canManage) {
    throw new OnlineLiveError("Réservé à l'enseignant du live.", 403);
  }
}

/* ------------------------------------------------------------------ */
/* Élèves ciblés                                                       */
/* ------------------------------------------------------------------ */

const personSelect = {
  id: true,
  name: true,
  prenom: true,
  postnom: true,
  image: true,
  telephone: true,
} as const;

/** Élèves inscrits (année en cours) des classes ciblées + leur parent. */
export async function listOnlineLiveTargets(params: {
  branchId: string;
  classIds: string[];
  schoolYearId: string | null;
}) {
  if (params.classIds.length === 0) return [];
  const rows = await prisma.classEnrollment.findMany({
    where: {
      branchId: params.branchId,
      classeId: { in: params.classIds },
      ...(params.schoolYearId ? { schoolYearId: params.schoolYearId } : {}),
      OR: [{ statusEnrollment: true }, { statusEnrollment: null }],
    },
    select: {
      classeId: true,
      classe: { select: { nameClasse: true } },
      student: {
        select: {
          id: true,
          branchMember: {
            select: { member: { select: { user: { select: personSelect } } } },
          },
          parent: {
            select: {
              id: true,
              branchMember: {
                select: {
                  member: { select: { user: { select: personSelect } } },
                },
              },
            },
          },
        },
      },
    },
  });
  return rows
    .filter((row) => row.student)
    .map((row) => {
      const studentUser = row.student!.branchMember?.member?.user ?? null;
      const parentUser = row.student!.parent?.branchMember?.member?.user ?? null;
      return {
        studentId: row.student!.id,
        classeId: row.classeId,
        className: row.classe?.nameClasse ?? null,
        studentUser,
        studentName: formatMessagingPersonName(studentUser),
        parentId: row.student!.parent?.id ?? null,
        parentUser,
        parentName: parentUser ? formatMessagingPersonName(parentUser) : null,
      };
    });
}

async function currentSchoolYearId(branchId: string) {
  const year = await prisma.schoolYear.findFirst({
    where: { branchId, isCurrentYear: true, isArchived: false },
    select: { id: true },
  });
  return year?.id ?? null;
}

/** Crée / complète la feuille de présence (une ligne par élève ciblé). */
async function seedAttendance(liveId: string) {
  const live = await prisma.onlineLive.findUniqueOrThrow({
    where: { id: liveId },
    select: {
      branchId: true,
      schoolYearId: true,
      classes: { select: { classeId: true } },
    },
  });
  const targets = await listOnlineLiveTargets({
    branchId: live.branchId,
    classIds: live.classes.map((c) => c.classeId),
    schoolYearId: live.schoolYearId,
  });
  if (targets.length === 0) return 0;
  const created = await prisma.onlineLiveAttendance.createMany({
    data: targets.map((t) => ({
      liveId,
      studentId: t.studentId,
      userId: t.studentUser?.id ?? null,
      classeId: t.classeId,
    })),
    skipDuplicates: true,
  });
  return created.count;
}

/* ------------------------------------------------------------------ */
/* Création / cycle de vie                                             */
/* ------------------------------------------------------------------ */

export type CreateOnlineLiveInput = {
  title: string;
  description?: string | null;
  kind: OnlineLiveKindValue;
  courseId?: string | null;
  classIds: string[];
  scheduledAt: Date;
  chatEnabled?: boolean;
};

export async function createOnlineLive(
  viewer: OnlineLiveViewer,
  input: CreateOnlineLiveInput,
) {
  if (viewer.mode !== "manage") {
    throw new OnlineLiveError("Réservé aux enseignants.", 403);
  }
  const title = input.title.trim().slice(0, 140);
  if (!title) throw new OnlineLiveError("Le titre est obligatoire.");
  const classIds = Array.from(new Set(input.classIds.filter(Boolean)));
  if (classIds.length === 0) {
    throw new OnlineLiveError("Choisissez au moins une classe.");
  }
  if (Number.isNaN(input.scheduledAt.getTime())) {
    throw new OnlineLiveError("Date de début invalide.");
  }
  const courseId = input.kind === "COURSE" ? input.courseId || null : null;
  if (input.kind === "COURSE" && !courseId) {
    throw new OnlineLiveError("Choisissez le cours.");
  }

  const classes = await prisma.classe.findMany({
    where: { id: { in: classIds }, branchId: viewer.branchId },
    select: { id: true },
  });
  if (classes.length !== classIds.length) {
    throw new OnlineLiveError("Classe introuvable dans cette branche.");
  }

  // Enseignant : uniquement ses classes (et le cours affecté pour un cours).
  if (!viewer.isAdmin) {
    if (!viewer.teacherId) {
      throw new OnlineLiveError("Profil enseignant introuvable.", 403);
    }
    const teachings = await listTeacherTeachingsForDevoirs({
      branchId: viewer.branchId,
      teacherId: viewer.teacherId,
    });
    for (const classId of classIds) {
      const ok = teachings.some(
        (t) => t.classeId === classId && (!courseId || t.coursId === courseId),
      );
      if (!ok) {
        throw new OnlineLiveError(
          "Vous ne pouvez programmer un live que pour vos classes / cours affectés.",
          403,
        );
      }
    }
  }

  let teacherId = viewer.teacherId;
  if (viewer.isAdmin && courseId) {
    // Admin : rattacher l'enseignant affecté (il pourra animer le live).
    const teaching = await prisma.teaching.findFirst({
      where: {
        classeId: { in: classIds },
        coursId: courseId,
        OR: [{ statusTeaching: true }, { statusTeaching: null }],
      },
      select: { teacherId: true },
    });
    teacherId = teaching?.teacherId ?? teacherId;
  }

  if (courseId) {
    const cours = await prisma.cours.findFirst({
      where: { id: courseId, branchId: viewer.branchId },
      select: { id: true },
    });
    if (!cours) throw new OnlineLiveError("Cours introuvable.");
  }

  const live = await prisma.onlineLive.create({
    data: {
      organizationId: viewer.organizationId,
      branchId: viewer.branchId,
      schoolYearId: await currentSchoolYearId(viewer.branchId),
      kind: input.kind,
      title,
      description: input.description?.trim().slice(0, 2000) || null,
      courseId,
      teacherId,
      hostUserId: viewer.userId,
      scheduledAt: input.scheduledAt,
      chatEnabled: input.chatEnabled ?? true,
      classes: { create: classIds.map((classeId) => ({ classeId })) },
    },
    select: { id: true },
  });
  await seedAttendance(live.id);
  return live;
}

export async function startOnlineLive(viewer: OnlineLiveViewer, liveId: string) {
  const { live, canManage } = await loadLiveForViewer(viewer, liveId);
  assertManage(canManage);
  if (live.status === "ENDED" || live.status === "CANCELLED") {
    throw new OnlineLiveError("Ce live est terminé.");
  }
  if (live.status !== "LIVE") {
    await prisma.onlineLive.update({
      where: { id: liveId },
      data: {
        status: "LIVE",
        startedAt: live.startedAt ?? new Date(),
        // L'enseignant qui démarre devient l'hôte (caméra principale).
        hostUserId: viewer.userId,
      },
    });
  }
  await seedAttendance(liveId);
  return { started: live.status !== "LIVE" };
}

export async function endOnlineLive(viewer: OnlineLiveViewer, liveId: string) {
  const { live, canManage } = await loadLiveForViewer(viewer, liveId);
  assertManage(canManage);
  if (live.status === "ENDED") return;
  await prisma.$transaction([
    prisma.onlineLive.update({
      where: { id: liveId },
      data: {
        status: live.status === "LIVE" ? "ENDED" : "CANCELLED",
        endedAt: new Date(),
      },
    }),
    prisma.onlineLiveAttendance.updateMany({
      where: { liveId },
      data: { handRaisedAt: null, canSpeak: false },
    }),
  ]);
  await closeOnlineLiveRoom(liveId);
}

/* ------------------------------------------------------------------ */
/* Token SFU                                                           */
/* ------------------------------------------------------------------ */

export async function issueOnlineLiveToken(
  viewer: OnlineLiveViewer,
  liveId: string,
) {
  if (!isOnlineLiveSfuConfigured()) {
    throw new OnlineLiveError(
      "La diffusion vidéo n'est pas configurée sur ce serveur (LiveKit).",
      503,
    );
  }
  const { live, canManage } = await loadLiveForViewer(viewer, liveId);
  if (live.status !== "LIVE") {
    throw new OnlineLiveError("Le live n'a pas encore commencé.");
  }
  const user = await prisma.user.findUnique({
    where: { id: viewer.userId },
    select: { name: true, prenom: true, postnom: true },
  });
  let role: "host" | "speaker" | "viewer" = canManage ? "host" : "viewer";
  if (!canManage && viewer.student) {
    const row = await prisma.onlineLiveAttendance.findUnique({
      where: {
        liveId_studentId: { liveId, studentId: viewer.student.id },
      },
      select: { canSpeak: true },
    });
    if (row?.canSpeak) role = "speaker";
  }
  const minted = await mintOnlineLiveToken({
    liveId,
    identity: viewer.userId,
    name: formatMessagingPersonName(user),
    role,
  });
  return { ...minted, role };
}

/* ------------------------------------------------------------------ */
/* Présence élève                                                      */
/* ------------------------------------------------------------------ */

async function requireStudentRow(viewer: OnlineLiveViewer, liveId: string) {
  if (!viewer.student) {
    throw new OnlineLiveError("Réservé aux élèves de la classe.", 403);
  }
  const { live } = await loadLiveForViewer(viewer, liveId);
  const studentId = viewer.student.id;
  const row = await prisma.onlineLiveAttendance.upsert({
    where: { liveId_studentId: { liveId, studentId } },
    create: {
      liveId,
      studentId,
      userId: viewer.userId,
      classeId: viewer.student.classId,
    },
    update: {},
  });
  return { live, row };
}

/** Battement toutes les ~20 s : en ligne + temps suivi. */
export async function pingOnlineLive(viewer: OnlineLiveViewer, liveId: string) {
  if (viewer.mode !== "student" || !viewer.student) return;
  // Chemin rapide (appel le plus fréquent) : accès vérifié sur l'état partagé,
  // puis UNE requête. Les colonnes sont des timestamp sans fuseau, en UTC.
  const snapshot = await loadLiveSnapshot(liveId);
  const { live: shared } = assertSnapshotAccess(viewer, snapshot);
  if (shared.status !== "LIVE") return;
  const updated = await prisma.$executeRaw`
    update "OnlineLiveAttendance"
       set "watchedSeconds" = "watchedSeconds" + case
             when "lastSeenAt" is null then 0
             else round(least(30, greatest(0,
                    extract(epoch from (timezone('utc', now()) - "lastSeenAt")))))::int
           end,
           "firstJoinedAt" = coalesce("firstJoinedAt", timezone('utc', now())),
           "lastSeenAt" = timezone('utc', now()),
           "userId" = ${viewer.userId},
           "updatedAt" = timezone('utc', now())
     where "liveId" = ${liveId} and "studentId" = ${viewer.student.id}`;
  if (updated > 0) return;

  // Première connexion de l'élève à ce live : création de sa ligne.
  const { live, row } = await requireStudentRow(viewer, liveId);
  invalidateOnlineLiveState(liveId);
  if (live.status !== "LIVE") return;
  const now = new Date();
  const delta = row.lastSeenAt
    ? Math.min(30, Math.max(0, (now.getTime() - row.lastSeenAt.getTime()) / 1000))
    : 0;
  await prisma.onlineLiveAttendance.update({
    where: { id: row.id },
    data: {
      lastSeenAt: now,
      firstJoinedAt: row.firstJoinedAt ?? now,
      watchedSeconds: { increment: Math.round(delta) },
      userId: viewer.userId,
    },
  });
}

export async function leaveOnlineLive(viewer: OnlineLiveViewer, liveId: string) {
  if (!viewer.student) return;
  await prisma.onlineLiveAttendance.updateMany({
    where: { liveId, studentId: viewer.student.id },
    data: { lastSeenAt: new Date(Date.now() - ONLINE_LIVE_ONLINE_MS - 1000) },
  });
}

/** « Je suis présent » : présent, ou en retard après 10 min. */
export async function selfReportPresence(
  viewer: OnlineLiveViewer,
  liveId: string,
) {
  const { live, row } = await requireStudentRow(viewer, liveId);
  if (live.status !== "LIVE") {
    throw new OnlineLiveError("Le live n'est pas en cours.");
  }
  if (row.selfReportedAt) return row.status;
  const late =
    live.startedAt != null &&
    Date.now() - live.startedAt.getTime() > ONLINE_LIVE_LATE_AFTER_MS;
  // Ne pas écraser un statut déjà posé par l'enseignant.
  const status: OnlineLiveAttendanceValue = row.markedAt
    ? row.status
    : late
      ? "LATE"
      : "PRESENT";
  const now = new Date();
  await prisma.onlineLiveAttendance.update({
    where: { id: row.id },
    data: {
      status,
      selfReportedAt: now,
      lastSeenAt: now,
      firstJoinedAt: row.firstJoinedAt ?? now,
    },
  });
  return status;
}

export async function setHandRaised(
  viewer: OnlineLiveViewer,
  liveId: string,
  raised: boolean,
) {
  const { live, row } = await requireStudentRow(viewer, liveId);
  if (live.status !== "LIVE") {
    throw new OnlineLiveError("Le live n'est pas en cours.");
  }
  await prisma.onlineLiveAttendance.update({
    where: { id: row.id },
    data: { handRaisedAt: raised ? new Date() : null },
  });
}

/* ------------------------------------------------------------------ */
/* Enseignant : appel, parole                                          */
/* ------------------------------------------------------------------ */

export async function markAttendance(
  viewer: OnlineLiveViewer,
  liveId: string,
  studentIds: string[],
  status: OnlineLiveAttendanceValue,
) {
  const { canManage } = await loadLiveForViewer(viewer, liveId);
  assertManage(canManage);
  const ids = Array.from(new Set(studentIds)).slice(0, 500);
  if (ids.length === 0) return 0;
  const res = await prisma.onlineLiveAttendance.updateMany({
    where: { liveId, studentId: { in: ids } },
    data: { status, markedById: viewer.userId, markedAt: new Date() },
  });
  return res.count;
}

/** Marque présents tous les élèves actuellement connectés. */
export async function markOnlinePresent(
  viewer: OnlineLiveViewer,
  liveId: string,
) {
  const { canManage } = await loadLiveForViewer(viewer, liveId);
  assertManage(canManage);
  const res = await prisma.onlineLiveAttendance.updateMany({
    where: {
      liveId,
      lastSeenAt: { gte: new Date(Date.now() - ONLINE_LIVE_ONLINE_MS) },
      status: { in: ["ABSENT"] },
    },
    data: { status: "PRESENT", markedById: viewer.userId, markedAt: new Date() },
  });
  return res.count;
}

export async function setStudentSpeak(
  viewer: OnlineLiveViewer,
  liveId: string,
  studentId: string,
  canSpeak: boolean,
) {
  const { live, canManage } = await loadLiveForViewer(viewer, liveId);
  assertManage(canManage);
  if (live.status !== "LIVE") {
    throw new OnlineLiveError("Le live n'est pas en cours.");
  }
  const row = await prisma.onlineLiveAttendance.findUnique({
    where: { liveId_studentId: { liveId, studentId } },
    select: { id: true, userId: true },
  });
  if (!row) throw new OnlineLiveError("Élève introuvable sur ce live.", 404);
  if (canSpeak) {
    const onStage = await prisma.onlineLiveAttendance.count({
      where: { liveId, canSpeak: true, studentId: { not: studentId } },
    });
    if (onStage >= ONLINE_LIVE_MAX_ON_STAGE) {
      throw new OnlineLiveError(
        `Scène pleine (${ONLINE_LIVE_MAX_ON_STAGE} élèves) : faites descendre un élève d'abord.`,
      );
    }
  }
  await prisma.onlineLiveAttendance.update({
    where: { id: row.id },
    data: { canSpeak, handRaisedAt: null },
  });
  if (row.userId) {
    await setOnlineLiveSpeaker({ liveId, identity: row.userId, canSpeak });
  }
}

/** L'élève descend lui-même de scène. */
export async function leaveStage(viewer: OnlineLiveViewer, liveId: string) {
  const { row } = await requireStudentRow(viewer, liveId);
  await prisma.onlineLiveAttendance.update({
    where: { id: row.id },
    data: { canSpeak: false, handRaisedAt: null },
  });
  await setOnlineLiveSpeaker({ liveId, identity: viewer.userId, canSpeak: false });
}

/** Réglages hôte : filtre vidéo, ouverture des demandes de montée. */
export async function updateOnlineLiveSettings(
  viewer: OnlineLiveViewer,
  liveId: string,
  settings: { videoFilter?: string; stageRequestsEnabled?: boolean },
) {
  const { canManage } = await loadLiveForViewer(viewer, liveId);
  assertManage(canManage);
  if (
    settings.videoFilter !== undefined &&
    !isOnlineLiveVideoFilterId(settings.videoFilter)
  ) {
    throw new OnlineLiveError("Filtre inconnu.");
  }
  await prisma.$transaction(async (tx) => {
    await tx.onlineLive.update({
      where: { id: liveId },
      data: {
        ...(settings.videoFilter !== undefined
          ? { videoFilter: settings.videoFilter }
          : {}),
        ...(settings.stageRequestsEnabled !== undefined
          ? { stageRequestsEnabled: settings.stageRequestsEnabled }
          : {}),
      },
    });
    // Fermeture des montées : les demandes en attente tombent.
    if (settings.stageRequestsEnabled === false) {
      await tx.onlineLiveAttendance.updateMany({
        where: { liveId, canSpeak: false, handRaisedAt: { not: null } },
        data: { handRaisedAt: null },
      });
    }
  });
}

/* ------------------------------------------------------------------ */
/* Validation dans le registre de présences                            */
/* ------------------------------------------------------------------ */

function minutesToHm(total: number) {
  const m = ((Math.round(total) % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

export type RegisterWrite = {
  studentId: string;
  sessionId: string;
  attendanceId: string;
  status: OnlineLiveAttendanceValue;
  checkIn: Date | null;
};

/**
 * Reporte la présence du live dans le registre officiel : une séance
 * (AttendanceSession) par classe sur l'affectation classe + cours, et une
 * ligne StudentAttendance par élève. Idempotent (on peut revalider).
 * Les effets « absence » (dossier + alerte parent) sont déclenchés par
 * l'appelant via afterStudentAttendanceWrite, hors requête.
 */
export async function syncOnlineLiveToRegister(
  viewer: OnlineLiveViewer,
  liveId: string,
) {
  const { canManage } = await loadLiveForViewer(viewer, liveId);
  assertManage(canManage);

  const live = await prisma.onlineLive.findUniqueOrThrow({
    where: { id: liveId },
    select: {
      id: true,
      kind: true,
      status: true,
      courseId: true,
      teacherId: true,
      schoolYearId: true,
      startedAt: true,
      endedAt: true,
      classes: {
        select: { classe: { select: { id: true, nameClasse: true } } },
      },
    },
  });
  if (live.kind !== "COURSE" || !live.courseId) {
    throw new OnlineLiveError(
      "Seuls les cours (liés à un cours affecté) vont dans le registre.",
    );
  }
  if (!live.startedAt || (live.status !== "LIVE" && live.status !== "ENDED")) {
    throw new OnlineLiveError("Le live n'a pas eu lieu.");
  }
  // Les dossiers d'absence sont datés du jour : valider le jour même.
  if (
    calendarDateKeyInTimezone(live.startedAt) !==
    calendarDateKeyInTimezone(new Date())
  ) {
    throw new OnlineLiveError(
      "La validation dans le registre se fait le jour du live.",
    );
  }

  const date = startOfTodayInTimezone(live.startedAt);
  const startMin = toMinutes(live.startedAt);
  let endMin = toMinutes(live.endedAt ?? new Date());
  if (endMin <= startMin) endMin = startMin + 45;
  const startTime = hmToUtcTimeDate(minutesToHm(startMin));
  const endTime = hmToUtcTimeDate(minutesToHm(Math.min(endMin, 1439)));
  if (!startTime || !endTime) {
    throw new OnlineLiveError("Horaire du live invalide.");
  }
  const now = new Date();

  const writes: RegisterWrite[] = [];
  const skippedClasses: string[] = [];
  let sessions = 0;

  for (const { classe } of live.classes) {
    const teaching = await prisma.teaching.findFirst({
      where: {
        classeId: classe.id,
        coursId: live.courseId,
        ...(live.schoolYearId ? { schoolYearId: live.schoolYearId } : {}),
        OR: [{ statusTeaching: true }, { statusTeaching: null }],
      },
      select: { id: true, teacherId: true, schoolYearId: true },
    });
    if (!teaching) {
      skippedClasses.push(classe.nameClasse);
      continue;
    }

    const session = await prisma.attendanceSession.upsert({
      where: {
        teachingId_date_startTime: {
          teachingId: teaching.id,
          date,
          startTime,
        },
      },
      update: {
        endTime,
        branchId: viewer.branchId,
        isClosed: true,
        closedAt: now,
        validatedByTeacherId: live.teacherId ?? teaching.teacherId,
      },
      create: {
        teachingId: teaching.id,
        branchId: viewer.branchId,
        date,
        startTime,
        endTime,
        schoolYearId: teaching.schoolYearId,
        isClosed: true,
        closedAt: now,
        validatedByTeacherId: live.teacherId ?? teaching.teacherId,
      },
      select: { id: true },
    });
    sessions += 1;

    const rows = await prisma.onlineLiveAttendance.findMany({
      where: { liveId, classeId: classe.id },
      select: {
        studentId: true,
        status: true,
        selfReportedAt: true,
        firstJoinedAt: true,
      },
    });
    for (const row of rows) {
      const attended = row.status === "PRESENT" || row.status === "LATE";
      const checkIn = attended
        ? (row.selfReportedAt ?? row.firstJoinedAt ?? live.startedAt)
        : null;
      const saved = await prisma.studentAttendance.upsert({
        where: {
          branchId_sessionId_studentId: {
            branchId: viewer.branchId,
            sessionId: session.id,
            studentId: row.studentId,
          },
        },
        update: { status: row.status, checkIn, remark: "Cours en ligne (live)" },
        create: {
          branchId: viewer.branchId,
          sessionId: session.id,
          studentId: row.studentId,
          status: row.status,
          checkIn,
          remark: "Cours en ligne (live)",
        },
        select: { id: true },
      });
      writes.push({
        studentId: row.studentId,
        sessionId: session.id,
        attendanceId: saved.id,
        status: row.status,
        checkIn,
      });
    }
  }

  if (sessions === 0) {
    throw new OnlineLiveError(
      "Aucune affectation classe / cours trouvée : rien à enregistrer.",
    );
  }

  await prisma.onlineLive.update({
    where: { id: liveId },
    data: { registerSyncedAt: now, registerSyncedById: viewer.userId },
  });

  return {
    sessions,
    students: writes.length,
    absents: writes.filter((w) => w.status === "ABSENT").length,
    skippedClasses,
    writes,
  };
}

/* ------------------------------------------------------------------ */
/* Chat                                                                */
/* ------------------------------------------------------------------ */

export async function postOnlineLiveMessage(
  viewer: OnlineLiveViewer,
  liveId: string,
  rawBody: string,
) {
  const { live, canManage } = await loadLiveForViewer(viewer, liveId);
  if (live.status !== "LIVE") {
    throw new OnlineLiveError("Le live n'est pas en cours.");
  }
  const body = rawBody
    .replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "")
    .trim()
    .slice(0, ONLINE_LIVE_MESSAGE_MAX);
  if (!body) throw new OnlineLiveError("Message vide.");
  if (!canManage) {
    const full = await prisma.onlineLive.findUnique({
      where: { id: liveId },
      select: { chatEnabled: true },
    });
    if (!full?.chatEnabled) {
      throw new OnlineLiveError("L'enseignant a fermé les commentaires.");
    }
    const recent = await prisma.onlineLiveMessage.count({
      where: {
        liveId,
        userId: viewer.userId,
        createdAt: { gte: new Date(Date.now() - 10_000) },
      },
    });
    if (recent >= 4) {
      throw new OnlineLiveError("Doucement : patientez quelques secondes.");
    }
  }
  const message = await prisma.onlineLiveMessage.create({
    data: { liveId, userId: viewer.userId, body },
    select: { id: true },
  });
  return message;
}

export async function setChatEnabled(
  viewer: OnlineLiveViewer,
  liveId: string,
  enabled: boolean,
) {
  const { canManage } = await loadLiveForViewer(viewer, liveId);
  assertManage(canManage);
  await prisma.onlineLive.update({
    where: { id: liveId },
    data: { chatEnabled: enabled },
  });
}

/* ------------------------------------------------------------------ */
/* État (polling)                                                      */
/* ------------------------------------------------------------------ */

const CHAT_KEEP = 60;

/*
 * Plusieurs lives en parallèle, chacun avec des dizaines d'élèves qui
 * interrogent l'état toutes les quelques secondes : sans partage, chaque
 * appel relit toute la liste de la classe (N élèves × N lignes). On lit donc
 * l'état d'un live UNE fois pour tous ses spectateurs (cache court, appels
 * simultanés fusionnés), puis on en dérive la vue de chacun en mémoire.
 * Toute action (hors battement de présence) invalide le cache du live.
 */
const SNAPSHOT_TTL_MS = 1_500;
const SNAPSHOT_MAX_ENTRIES = 500;
const snapshots = new Map<string, { at: number; promise: Promise<LiveSnapshot> }>();

type LiveSnapshot = Awaited<ReturnType<typeof fetchLiveSnapshot>>;

async function fetchLiveSnapshot(liveId: string) {
  const [live, messages, attendance] = await Promise.all([
    prisma.onlineLive.findUnique({
      where: { id: liveId },
      select: {
        id: true,
        branchId: true,
        teacherId: true,
        title: true,
        kind: true,
        status: true,
        scheduledAt: true,
        startedAt: true,
        endedAt: true,
        chatEnabled: true,
        videoFilter: true,
        stageRequestsEnabled: true,
        registerSyncedAt: true,
        courseId: true,
        hostUserId: true,
        host: { select: personSelect },
        cours: { select: { nameCours: true } },
        classes: {
          select: { classeId: true, classe: { select: { id: true, nameClasse: true } } },
        },
      },
    }),
    prisma.onlineLiveMessage.findMany({
      where: { liveId },
      orderBy: { createdAt: "desc" },
      take: CHAT_KEEP,
      select: {
        id: true,
        body: true,
        createdAt: true,
        user: { select: personSelect },
      },
    }),
    prisma.onlineLiveAttendance.findMany({
      where: { liveId },
      select: {
        studentId: true,
        userId: true,
        status: true,
        selfReportedAt: true,
        markedAt: true,
        lastSeenAt: true,
        watchedSeconds: true,
        handRaisedAt: true,
        canSpeak: true,
        classeId: true,
        student: {
          select: {
            branchMember: {
              select: { member: { select: { user: { select: personSelect } } } },
            },
          },
        },
      },
    }),
  ]);
  return { live, messages, attendance };
}

function loadLiveSnapshot(liveId: string): Promise<LiveSnapshot> {
  const now = Date.now();
  const hit = snapshots.get(liveId);
  if (hit && now - hit.at < SNAPSHOT_TTL_MS) return hit.promise;
  if (snapshots.size >= SNAPSHOT_MAX_ENTRIES) {
    for (const [key, entry] of snapshots) {
      if (now - entry.at >= SNAPSHOT_TTL_MS) snapshots.delete(key);
    }
  }
  const promise = fetchLiveSnapshot(liveId);
  snapshots.set(liveId, { at: now, promise });
  promise.catch(() => {
    if (snapshots.get(liveId)?.promise === promise) snapshots.delete(liveId);
  });
  return promise;
}

/** À appeler après toute écriture sur un live : le prochain appel relit la base. */
export function invalidateOnlineLiveState(liveId: string) {
  snapshots.delete(liveId);
}

/** Mêmes règles que loadLiveForViewer, sur l'état partagé (sans requête). */
function assertSnapshotAccess(viewer: OnlineLiveViewer, snapshot: LiveSnapshot) {
  const live = snapshot.live;
  if (!live || live.branchId !== viewer.branchId) {
    throw new OnlineLiveError("Live introuvable.", 404);
  }
  const canManage = canManageLive(viewer, live);
  if (!canManage) {
    const classId = viewer.student?.classId;
    if (classId == null || !live.classes.some((c) => c.classeId === classId)) {
      throw new OnlineLiveError("Ce live ne concerne pas votre classe.", 403);
    }
  }
  return { live, canManage };
}

export async function getOnlineLiveState(
  viewer: OnlineLiveViewer,
  liveId: string,
): Promise<OnlineLiveState> {
  const snapshot = await loadLiveSnapshot(liveId);
  const { live, canManage } = assertSnapshotAccess(viewer, snapshot);
  const { messages, attendance } = snapshot;
  const onlineSince = new Date(Date.now() - ONLINE_LIVE_ONLINE_MS);

  const classNames = new Map(
    live.classes.map((c) => [c.classe.id, c.classe.nameClasse]),
  );
  const isOnline = (d: Date | null) => d != null && d >= onlineSince;
  const mine = viewer.student
    ? attendance.find((a) => a.studentId === viewer.student!.id)
    : undefined;

  const roster: OnlineLiveRosterRow[] | undefined = canManage
    ? attendance
        .map((a) => {
          const user = a.student.branchMember?.member?.user ?? null;
          return {
            studentId: a.studentId,
            userId: a.userId,
            name: formatMessagingPersonName(user),
            image: user?.image ?? null,
            className: a.classeId ? (classNames.get(a.classeId) ?? null) : null,
            status: a.status,
            selfReportedAt: a.selfReportedAt?.toISOString() ?? null,
            markedAt: a.markedAt?.toISOString() ?? null,
            online: isOnline(a.lastSeenAt),
            watchedSeconds: a.watchedSeconds,
            handRaisedAt: a.handRaisedAt?.toISOString() ?? null,
            canSpeak: a.canSpeak,
          };
        })
        .sort((a, b) => {
          // Mains levées d'abord, puis en ligne, puis alphabétique.
          if (Boolean(a.handRaisedAt) !== Boolean(b.handRaisedAt)) {
            return a.handRaisedAt ? -1 : 1;
          }
          if (a.online !== b.online) return a.online ? -1 : 1;
          return a.name.localeCompare(b.name, "fr");
        })
    : undefined;

  return {
    id: live.id,
    title: live.title,
    kind: live.kind,
    status: live.status,
    scheduledAt: live.scheduledAt.toISOString(),
    startedAt: live.startedAt?.toISOString() ?? null,
    endedAt: live.endedAt?.toISOString() ?? null,
    courseName: live.cours?.nameCours ?? null,
    classes: live.classes.map((c) => ({
      id: c.classe.id,
      name: c.classe.nameClasse,
    })),
    host: {
      userId: live.hostUserId,
      name: formatMessagingPersonName(live.host),
      image: live.host.image,
    },
    chatEnabled: live.chatEnabled,
    videoFilter: live.videoFilter ?? "natural",
    stageRequestsEnabled: live.stageRequestsEnabled,
    onStageCount: attendance.filter((a) => a.canSpeak).length,
    canSyncRegister: canManage && live.kind === "COURSE" && Boolean(live.courseId),
    registerSyncedAt: live.registerSyncedAt?.toISOString() ?? null,
    onlineCount: attendance.filter((a) => isOnline(a.lastSeenAt)).length,
    presentCount: attendance.filter(
      (a) => a.status === "PRESENT" || a.status === "LATE",
    ).length,
    studentCount: attendance.length,
    handsRaised: attendance.filter((a) => a.handRaisedAt).length,
    messages: messages
      .slice()
      .reverse()
      .map((m) => ({
        id: m.id,
        body: m.body,
        createdAt: m.createdAt.toISOString(),
        user: {
          id: m.user.id,
          name: formatMessagingPersonName(m.user),
          image: m.user.image,
        },
        isHost: m.user.id === live.hostUserId,
      })),
    me: mine
      ? {
          studentId: mine.studentId,
          status: mine.status,
          selfReportedAt: mine.selfReportedAt?.toISOString() ?? null,
          handRaisedAt: mine.handRaisedAt?.toISOString() ?? null,
          canSpeak: mine.canSpeak,
        }
      : null,
    canManage,
    ...(roster ? { roster } : {}),
  };
}

/* ------------------------------------------------------------------ */
/* Liste                                                               */
/* ------------------------------------------------------------------ */

export async function listOnlineLives(
  viewer: OnlineLiveViewer,
): Promise<OnlineLiveListItem[]> {
  const since = new Date(Date.now() - 30 * 24 * 3600_000);
  const where =
    viewer.mode === "student"
      ? {
          branchId: viewer.branchId,
          status: { not: "CANCELLED" as const },
          classes: {
            some: { classeId: viewer.student?.classId ?? "__none__" },
          },
          scheduledAt: { gte: since },
        }
      : {
          branchId: viewer.branchId,
          scheduledAt: { gte: since },
          ...(viewer.isAdmin
            ? {}
            : {
                OR: [
                  { hostUserId: viewer.userId },
                  { teacherId: viewer.teacherId ?? "__none__" },
                ],
              }),
        };

  const rows = await prisma.onlineLive.findMany({
    where,
    orderBy: [{ scheduledAt: "desc" }],
    take: 100,
    select: {
      id: true,
      title: true,
      kind: true,
      status: true,
      scheduledAt: true,
      startedAt: true,
      endedAt: true,
      hostUserId: true,
      teacherId: true,
      branchId: true,
      host: { select: personSelect },
      cours: { select: { nameCours: true } },
      classes: {
        select: {
          classeId: true,
          classe: { select: { id: true, nameClasse: true } },
        },
      },
      attendances: {
        select: { status: true, studentId: true },
      },
    },
  });

  return rows.map((row) => {
    const mine = viewer.student
      ? row.attendances.find((a) => a.studentId === viewer.student!.id)
      : undefined;
    return {
      id: row.id,
      title: row.title,
      kind: row.kind,
      status: row.status,
      scheduledAt: row.scheduledAt.toISOString(),
      startedAt: row.startedAt?.toISOString() ?? null,
      endedAt: row.endedAt?.toISOString() ?? null,
      courseName: row.cours?.nameCours ?? null,
      hostName: formatMessagingPersonName(row.host),
      classes: row.classes.map((c) => ({
        id: c.classe.id,
        name: c.classe.nameClasse,
      })),
      presentCount: row.attendances.filter(
        (a) => a.status === "PRESENT" || a.status === "LATE",
      ).length,
      studentCount: row.attendances.length,
      canManage: canManageLive(viewer, row),
      ...(viewer.student ? { myStatus: mine?.status ?? null } : {}),
    };
  });
}

/** Options du formulaire de création (classes + cours de l'enseignant). */
export async function getOnlineLiveFormOptions(viewer: OnlineLiveViewer) {
  if (viewer.mode !== "manage") return null;
  if (!viewer.isAdmin) {
    if (!viewer.teacherId) return { classes: [], courses: [], teachings: [] };
    const yearId = await currentSchoolYearId(viewer.branchId);
    const rows = await listTeacherTeachingsForDevoirs({
      branchId: viewer.branchId,
      teacherId: viewer.teacherId,
      ...(yearId ? { schoolYearId: yearId } : {}),
    });
    const classes = new Map<string, string>();
    const courses = new Map<string, string>();
    for (const t of rows) {
      classes.set(t.classeId, t.classe?.nameClasse ?? "");
      courses.set(t.coursId, t.cours?.nameCours ?? "");
    }
    return {
      classes: [...classes].map(([id, label]) => ({ id, label })),
      courses: [...courses].map(([id, label]) => ({ id, label })),
      teachings: rows.map((t) => ({ classId: t.classeId, courseId: t.coursId })),
    };
  }
  const [classes, courses] = await Promise.all([
    prisma.classe.findMany({
      where: { branchId: viewer.branchId },
      orderBy: { nameClasse: "asc" },
      select: { id: true, nameClasse: true },
    }),
    prisma.cours.findMany({
      where: { branchId: viewer.branchId, ...activeCoursStatusFilter },
      orderBy: { nameCours: "asc" },
      select: { id: true, nameCours: true },
    }),
  ]);
  return {
    classes: classes.map((c) => ({ id: c.id, label: c.nameClasse })),
    courses: courses.map((c) => ({ id: c.id, label: c.nameCours })),
    teachings: null,
  };
}
