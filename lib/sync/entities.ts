import "server-only";

import { prisma } from "@/lib/prisma";
import { syncConfig } from "@/lib/sync/config";

/**
 * Registre des entités synchronisées.
 *
 * Chaque entité définit une **projection** : seuls les champs listés ici
 * quittent le serveur. Ajouter une entité demande aussi un trigger
 * (voir la migration offline_sync_foundation) avec le même nom d'entité.
 *
 * - `load(branchId, ids)`     : lignes courantes pour un pull incrémental.
 * - `page(branchId, after, n)`: pagination par id pour le bootstrap.
 */

export type SyncRow = { id: string; updatedAt: string | null } & Record<
  string,
  unknown
>;

type EntityDef = {
  load(branchId: string, ids: string[]): Promise<SyncRow[]>;
  page(branchId: string, afterId: string | null, limit: number): Promise<SyncRow[]>;
};

const iso = (d: Date | null | undefined) => (d ? d.toISOString() : null);

function historySince() {
  return new Date(Date.now() - syncConfig.bootstrapHistoryDays * 86_400_000);
}

function pageArgs(afterId: string | null, limit: number) {
  return {
    take: limit,
    orderBy: { id: "asc" as const },
    ...(afterId ? { cursor: { id: afterId }, skip: 1 } : {}),
  };
}

// ─── Personnes (élève / enseignant / personnel) ─────────────────────────────

const personSelect = {
  id: true,
  updatedAt: true,
  branchMember: {
    select: {
      branchId: true,
      isActive: true,
      member: {
        select: {
          user: {
            select: {
              name: true,
              prenom: true,
              postnom: true,
              username: true,
              image: true,
            },
          },
        },
      },
    },
  },
} as const;

type PersonRecord = {
  id: string;
  updatedAt: Date;
  branchMember: {
    branchId: string;
    isActive: boolean;
    member: {
      user: {
        name: string;
        prenom: string | null;
        postnom: string | null;
        username: string | null;
        image: string | null;
      } | null;
    } | null;
  } | null;
};

function mapPerson(row: PersonRecord, extra: Record<string, unknown>): SyncRow {
  const user = row.branchMember?.member?.user ?? null;
  return {
    id: row.id,
    updatedAt: iso(row.updatedAt),
    branchId: row.branchMember?.branchId ?? null,
    isActive: (row.branchMember?.isActive ?? false) && extra.isActive !== false,
    name: user?.name ?? null,
    prenom: user?.prenom ?? null,
    postnom: user?.postnom ?? null,
    matricule: user?.username ?? row.id.slice(-8).toUpperCase(),
    image: user?.image ?? null,
  };
}

const student: EntityDef = {
  async load(branchId, ids) {
    const rows = await prisma.student.findMany({
      where: { id: { in: ids }, branchMember: { branchId } },
      select: { ...personSelect, statusStudent: true },
    });
    return rows.map((r) =>
      mapPerson(r as PersonRecord, { isActive: r.statusStudent !== false }),
    );
  },
  async page(branchId, afterId, limit) {
    const rows = await prisma.student.findMany({
      where: { branchMember: { branchId } },
      select: { ...personSelect, statusStudent: true },
      ...pageArgs(afterId, limit),
    });
    return rows.map((r) =>
      mapPerson(r as PersonRecord, { isActive: r.statusStudent !== false }),
    );
  },
};

const teacher: EntityDef = {
  async load(branchId, ids) {
    const rows = await prisma.teacher.findMany({
      where: { id: { in: ids }, branchMember: { branchId } },
      select: { ...personSelect, isActive: true },
    });
    return rows.map((r) => mapPerson(r as PersonRecord, { isActive: r.isActive }));
  },
  async page(branchId, afterId, limit) {
    const rows = await prisma.teacher.findMany({
      where: { branchMember: { branchId } },
      select: { ...personSelect, isActive: true },
      ...pageArgs(afterId, limit),
    });
    return rows.map((r) => mapPerson(r as PersonRecord, { isActive: r.isActive }));
  },
};

const personnel: EntityDef = {
  async load(branchId, ids) {
    const rows = await prisma.personnel.findMany({
      where: { id: { in: ids }, branchMember: { branchId } },
      select: { ...personSelect, isActive: true },
    });
    return rows.map((r) => mapPerson(r as PersonRecord, { isActive: r.isActive }));
  },
  async page(branchId, afterId, limit) {
    const rows = await prisma.personnel.findMany({
      where: { branchMember: { branchId } },
      select: { ...personSelect, isActive: true },
      ...pageArgs(afterId, limit),
    });
    return rows.map((r) => mapPerson(r as PersonRecord, { isActive: r.isActive }));
  },
};

// ─── Structure ──────────────────────────────────────────────────────────────

const classeSelect = {
  id: true,
  updatedAt: true,
  branchId: true,
  codeClasse: true,
  nameClasse: true,
  level: true,
  parallel: true,
  cycle: true,
  horaireType: true,
  statusClasse: true,
} as const;

const classe: EntityDef = {
  async load(branchId, ids) {
    const rows = await prisma.classe.findMany({
      where: { id: { in: ids }, branchId },
      select: classeSelect,
    });
    return rows.map((r) => ({ ...r, updatedAt: iso(r.updatedAt) }));
  },
  async page(branchId, afterId, limit) {
    const rows = await prisma.classe.findMany({
      where: { branchId },
      select: classeSelect,
      ...pageArgs(afterId, limit),
    });
    return rows.map((r) => ({ ...r, updatedAt: iso(r.updatedAt) }));
  },
};

const enrollmentSelect = {
  id: true,
  updatedAt: true,
  branchId: true,
  schoolYearId: true,
  classeId: true,
  studentId: true,
  statusEnrollment: true,
} as const;

const classEnrollment: EntityDef = {
  async load(branchId, ids) {
    const rows = await prisma.classEnrollment.findMany({
      where: { id: { in: ids }, branchId },
      select: enrollmentSelect,
    });
    return rows.map((r) => ({ ...r, updatedAt: iso(r.updatedAt) }));
  },
  async page(branchId, afterId, limit) {
    const rows = await prisma.classEnrollment.findMany({
      where: { branchId, schoolYear: { isCurrentYear: true } },
      select: enrollmentSelect,
      ...pageArgs(afterId, limit),
    });
    return rows.map((r) => ({ ...r, updatedAt: iso(r.updatedAt) }));
  },
};

// ─── Présences ──────────────────────────────────────────────────────────────

const sessionSelect = {
  id: true,
  updatedAt: true,
  branchId: true,
  teachingId: true,
  validatedByTeacherId: true,
  schoolYearId: true,
  date: true,
  startTime: true,
  endTime: true,
  isClosed: true,
  closedAt: true,
} as const;

type SessionRecord = {
  id: string;
  updatedAt: Date;
  date: Date;
  startTime: Date;
  endTime: Date;
  closedAt: Date | null;
} & Record<string, unknown>;

function mapSession(r: SessionRecord): SyncRow {
  return {
    ...r,
    updatedAt: iso(r.updatedAt),
    date: iso(r.date),
    startTime: iso(r.startTime),
    endTime: iso(r.endTime),
    closedAt: iso(r.closedAt),
  };
}

const attendanceSession: EntityDef = {
  async load(branchId, ids) {
    const rows = await prisma.attendanceSession.findMany({
      where: { id: { in: ids }, branchId },
      select: sessionSelect,
    });
    return rows.map(mapSession);
  },
  async page(branchId, afterId, limit) {
    const rows = await prisma.attendanceSession.findMany({
      where: { branchId, date: { gte: historySince() } },
      select: sessionSelect,
      ...pageArgs(afterId, limit),
    });
    return rows.map(mapSession);
  },
};

const attendanceCommon = {
  id: true,
  updatedAt: true,
  branchId: true,
  status: true,
  remark: true,
  checkIn: true,
  checkOut: true,
  earlyExit: true,
  exitReasonCode: true,
} as const;

type AttendanceRecord = {
  id: string;
  updatedAt: Date;
  checkIn: Date | null;
  checkOut: Date | null;
} & Record<string, unknown>;

function mapAttendance(r: AttendanceRecord): SyncRow {
  const out: SyncRow = {
    ...r,
    updatedAt: iso(r.updatedAt),
    checkIn: iso(r.checkIn),
    checkOut: iso(r.checkOut),
  };
  if (r.date instanceof Date) out.date = iso(r.date);
  return out;
}

const studentAttendance: EntityDef = {
  async load(branchId, ids) {
    const rows = await prisma.studentAttendance.findMany({
      where: { id: { in: ids }, branchId },
      select: { ...attendanceCommon, sessionId: true, studentId: true },
    });
    return rows.map(mapAttendance);
  },
  async page(branchId, afterId, limit) {
    const rows = await prisma.studentAttendance.findMany({
      where: { branchId, recordedAt: { gte: historySince() } },
      select: { ...attendanceCommon, sessionId: true, studentId: true },
      ...pageArgs(afterId, limit),
    });
    return rows.map(mapAttendance);
  },
};

const teacherAttendance: EntityDef = {
  async load(branchId, ids) {
    const rows = await prisma.teacherAttendance.findMany({
      where: { id: { in: ids }, branchId },
      select: { ...attendanceCommon, sessionId: true, teacherId: true, date: true },
    });
    return rows.map(mapAttendance);
  },
  async page(branchId, afterId, limit) {
    const rows = await prisma.teacherAttendance.findMany({
      where: { branchId, date: { gte: historySince() } },
      select: { ...attendanceCommon, sessionId: true, teacherId: true, date: true },
      ...pageArgs(afterId, limit),
    });
    return rows.map(mapAttendance);
  },
};

const personnelAttendance: EntityDef = {
  async load(branchId, ids) {
    const rows = await prisma.personnelAttendance.findMany({
      where: { id: { in: ids }, branchId },
      select: { ...attendanceCommon, personnelId: true, date: true },
    });
    return rows.map(mapAttendance);
  },
  async page(branchId, afterId, limit) {
    const rows = await prisma.personnelAttendance.findMany({
      where: { branchId, date: { gte: historySince() } },
      select: { ...attendanceCommon, personnelId: true, date: true },
      ...pageArgs(afterId, limit),
    });
    return rows.map(mapAttendance);
  },
};

export const SYNC_ENTITIES = {
  student,
  teacher,
  personnel,
  classe,
  classEnrollment,
  attendanceSession,
  studentAttendance,
  teacherAttendance,
  personnelAttendance,
} satisfies Record<string, EntityDef>;

export type SyncEntityName = keyof typeof SYNC_ENTITIES;

/** Ordre conseillé pour le bootstrap (parents avant enfants). */
export const SYNC_BOOTSTRAP_ORDER: SyncEntityName[] = [
  "classe",
  "student",
  "teacher",
  "personnel",
  "classEnrollment",
  "attendanceSession",
  "studentAttendance",
  "teacherAttendance",
  "personnelAttendance",
];

export function isSyncEntity(name: string): name is SyncEntityName {
  return Object.prototype.hasOwnProperty.call(SYNC_ENTITIES, name);
}
