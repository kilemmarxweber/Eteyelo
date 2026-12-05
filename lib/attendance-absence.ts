import { prisma } from "@/lib/prisma";
import { isDeliverableMailbox } from "@/lib/email/deliverable-mailbox";
import { getBranchAbsenceReviewers } from "@/lib/email/get-branch-manager-emails";
import {
  sendAbsenceLifecycleEmail,
  type AbsenceEmailAudience,
} from "@/lib/email/send-absence-notification-email";
import {
  ensureAttendanceSessionForSchedule,
  findTeacherDayArrivalSession,
  getBranchCourseDurationMinutes,
  getTeacherDayCreneauEnd,
  groupConsecutiveScheduleBlocks,
  teacherUsesDayLevelPunch,
  type ConsecutiveScheduleBlock,
} from "@/lib/attendance-teacher-session";
import { formatExpectedSessionLabel } from "@/lib/attendance-schedule-label";
import { isBranchClosedOn } from "@/lib/branch-closed-days";
import { notifyTeacherPayrollImpact } from "@/lib/payroll/teacher-payroll-notifications";
import {
  getParisWeekday,
  nowLocal,
  scheduleHourToMinutes,
  startOfTodayParis,
  toMinutes,
} from "@/lib/timezone";
import { Day } from "@/prisma/generated/prisma/client";
import type {
  AbsenceCase,
  AbsenceCaseStatus,
  AppNotificationType,
  AttendanceStatus,
  AttendanceSubjectType,
} from "@/prisma/generated/prisma/client";
import { MAX_ABSENCE_JUSTIFICATION_IMAGES } from "@/lib/absence-justification-shared";

export { MAX_ABSENCE_JUSTIFICATION_IMAGES };

export const ABSENCE_GRACE_MINUTES = 15;
const DASHBOARD_SIGNAL_INTERVAL_MS = 2 * 60 * 1000;
const lastSignalByBranch = new Map<string, number>();

const DAY_BY_WEEKDAY = {
  0: Day.Dimanche,
  1: Day.Lundi,
  2: Day.Mardi,
  3: Day.Mercredi,
  4: Day.Jeudi,
  5: Day.Vendredi,
  6: Day.Samedi,
} as const;

const userContactSelect = {
  id: true,
  email: true,
  telephone: true,
  name: true,
  prenom: true,
  postnom: true,
} as const;

type UserContact = {
  id: string;
  email: string | null;
  telephone: string | null;
  name: string;
  prenom: string | null;
  postnom: string | null;
};

export type AbsenceCaseView = {
  id: string;
  status: AbsenceCaseStatus;
  subjectType: AttendanceSubjectType;
  contextLabel: string;
  occurredOn: string;
  personName: string;
  justification: string | null;
  justificationImageUrls: string[];
  reviewComment: string | null;
  reviewerName: string | null;
  justifiedAt: string | null;
  reviewedAt: string | null;
};

const absenceCaseViewInclude = {
  user: { select: userContactSelect },
  reviewedBy: { select: userContactSelect },
} as const;

function formatPersonName(user: UserContact | null | undefined) {
  if (!user) return "Utilisateur";
  return (
    [user.prenom, user.name, user.postnom].filter(Boolean).join(" ").trim() ||
    user.name ||
    "Utilisateur"
  );
}

function subjectLabel(type: AttendanceSubjectType) {
  if (type === "TEACHER") return "Enseignant";
  if (type === "PERSONNEL") return "Personnel";
  return "Élève";
}

function isDeliverableEmail(email: string | null | undefined) {
  return isDeliverableMailbox(email);
}

async function getParentContactForStudent(
  studentId: string | null | undefined,
): Promise<UserContact | null> {
  if (!studentId) return null;
  const student = await prisma.student.findUnique({
    where: { id: studentId },
    select: {
      parent: {
        select: {
          branchMember: {
            select: {
              member: {
                select: { user: { select: userContactSelect } },
              },
            },
          },
        },
      },
    },
  });
  return student?.parent?.branchMember?.member?.user ?? null;
}

async function getStudentIdsForParentUser(userId: string): Promise<string[]> {
  const parents = await prisma.parent.findMany({
    where: { branchMember: { member: { userId } } },
    select: { students: { select: { id: true } } },
  });
  return parents.flatMap((parent) => parent.students.map((student) => student.id));
}

async function resolveAbsenceSubjectMail(params: {
  subjectType: AttendanceSubjectType;
  studentId?: string | null;
  subjectUser: UserContact;
}): Promise<{
  to: string | null;
  phone: string | null;
  recipientName: string;
  audience: AbsenceEmailAudience;
  parentUserId: string | null;
}> {
  if (params.subjectType === "STUDENT") {
    const parent = await getParentContactForStudent(params.studentId);
    if (parent) {
      const parentEmail = isDeliverableEmail(parent.email) ? parent.email : null;
      const parentPhone = parent.telephone?.trim() || null;
      if (parentEmail || parentPhone) {
        return {
          to: parentEmail,
          phone: parentPhone,
          recipientName: formatPersonName(parent),
          audience: "parent",
          parentUserId: parent.id,
        };
      }
      return {
        to: params.subjectUser.email,
        phone: params.subjectUser.telephone,
        recipientName: formatPersonName(params.subjectUser),
        audience: "subject",
        parentUserId: parent.id,
      };
    }
  }

  return {
    to: params.subjectUser.email,
    phone: params.subjectUser.telephone,
    recipientName: formatPersonName(params.subjectUser),
    audience: "subject",
    parentUserId: null,
  };
}

async function notifyAbsenceAudienceInApp(params: {
  caseRow: AbsenceCase;
  subjectUserId: string;
  parentUserId: string | null;
  type: AppNotificationType;
  title: string;
  body: string;
}) {
  const userIds = new Set<string>([params.subjectUserId]);
  if (params.parentUserId) userIds.add(params.parentUserId);
  await Promise.all(
    Array.from(userIds).map((userId) =>
      createAppNotification({
        branchId: params.caseRow.branchId,
        userId,
        type: params.type,
        title: params.title,
        body: params.body,
        absenceCaseId: params.caseRow.id,
      }),
    ),
  );
}

function isPresentLike(status: AttendanceStatus, checkIn?: Date | null) {
  return status === "PRESENT" || status === "LATE" || Boolean(checkIn);
}

async function getBranchContact(branchId: string) {
  return prisma.branch.findUnique({
    where: { id: branchId },
    select: { id: true, name: true, organizationId: true },
  });
}

async function createAppNotification(input: {
  branchId: string;
  userId: string;
  type: AppNotificationType;
  title: string;
  body: string;
  absenceCaseId: string;
}) {
  return prisma.appNotification.create({
    data: input,
  });
}

async function markRelatedNotificationsRead(params: {
  absenceCaseId: string;
  userId: string;
  types?: AppNotificationType[];
}) {
  await prisma.appNotification.updateMany({
    where: {
      absenceCaseId: params.absenceCaseId,
      userId: params.userId,
      readAt: null,
      ...(params.types ? { type: { in: params.types } } : {}),
    },
    data: { readAt: nowLocal() },
  });
}

async function notifyAbsenceOpened(params: {
  caseRow: AbsenceCase;
  user: UserContact;
  branchName: string;
}) {
  const personName = formatPersonName(params.user);
  const mail = await resolveAbsenceSubjectMail({
    subjectType: params.caseRow.subjectType,
    studentId: params.caseRow.studentId,
    subjectUser: params.user,
  });

  await notifyAbsenceAudienceInApp({
    caseRow: params.caseRow,
    subjectUserId: params.user.id,
    parentUserId: mail.parentUserId,
    type: "ABSENCE",
    title: "Absence signalée",
    body: `${params.caseRow.contextLabel} — cliquez pour justifier.`,
  });

  void sendAbsenceLifecycleEmail({
    kind: "absence",
    to: mail.to,
    phone: mail.phone,
    recipientName: mail.recipientName,
    audience: mail.audience,
    personName,
    branchName: params.branchName,
    contextLabel: params.caseRow.contextLabel,
    occurredOn: params.caseRow.occurredOn,
    subjectLabel: subjectLabel(params.caseRow.subjectType),
    subjectType: params.caseRow.subjectType,
    organizationId: params.caseRow.organizationId,
    branchId: params.caseRow.branchId,
  });
}

async function notifyJustificationToReviewers(params: {
  caseRow: AbsenceCase;
  personName: string;
  branchName: string;
  organizationId: string;
}) {
  const reviewers = await getBranchAbsenceReviewers({
    branchId: params.caseRow.branchId,
    organizationId: params.organizationId,
  });

  await Promise.all(
    reviewers.map(async (reviewer) => {
      await createAppNotification({
        branchId: params.caseRow.branchId,
        userId: reviewer.userId,
        type: "JUSTIFICATION_SUBMITTED",
        title: "Justification d'absence à examiner",
        body: `${params.personName} · ${params.caseRow.contextLabel}`,
        absenceCaseId: params.caseRow.id,
      });
      void sendAbsenceLifecycleEmail({
        kind: "justification_received",
        to: reviewer.email,
        phone: reviewer.telephone,
        recipientName: reviewer.name,
        personName: params.personName,
        branchName: params.branchName,
        contextLabel: params.caseRow.contextLabel,
        occurredOn: params.caseRow.occurredOn,
        subjectLabel: subjectLabel(params.caseRow.subjectType),
        subjectType: params.caseRow.subjectType,
        justification: params.caseRow.justification,
        organizationId: params.organizationId,
        branchId: params.caseRow.branchId,
      });
    }),
  );
}

async function openAbsenceCase(input: {
  branchId: string;
  organizationId: string;
  user: UserContact;
  subjectType: AttendanceSubjectType;
  sourceKey: string;
  occurredOn: Date;
  contextLabel: string;
  studentId?: string;
  teacherId?: string;
  personnelId?: string;
  sessionId?: string;
  studentAttendanceId?: string;
  teacherAttendanceId?: string;
  personnelAttendanceId?: string;
}) {
  const existing = await prisma.absenceCase.findUnique({
    where: {
      branchId_sourceKey: {
        branchId: input.branchId,
        sourceKey: input.sourceKey,
      },
    },
  });

  if (existing) {
    if (existing.status === "CLEARED" || existing.status === "ACCEPTED") {
      return existing;
    }
    if (!existing.absenceNotifiedAt) {
      const branch = await getBranchContact(input.branchId);
      if (branch) {
        await notifyAbsenceOpened({
          caseRow: existing,
          user: input.user,
          branchName: branch.name,
        });
        return prisma.absenceCase.update({
          where: { id: existing.id },
          data: { absenceNotifiedAt: nowLocal() },
        });
      }
    }
    return existing;
  }

  try {
    const created = await prisma.absenceCase.create({
      data: {
        branchId: input.branchId,
        organizationId: input.organizationId,
        userId: input.user.id,
        subjectType: input.subjectType,
        sourceKey: input.sourceKey,
        occurredOn: input.occurredOn,
        contextLabel: input.contextLabel,
        studentId: input.studentId,
        teacherId: input.teacherId,
        personnelId: input.personnelId,
        sessionId: input.sessionId,
        studentAttendanceId: input.studentAttendanceId,
        teacherAttendanceId: input.teacherAttendanceId,
        personnelAttendanceId: input.personnelAttendanceId,
        absenceNotifiedAt: nowLocal(),
      },
    });

    const branch = await getBranchContact(input.branchId);
    if (branch) {
      await notifyAbsenceOpened({
        caseRow: created,
        user: input.user,
        branchName: branch.name,
      });
    }
    return created;
  } catch (error) {
    const code = (error as { code?: string }).code;
    if (code === "P2002") {
      return prisma.absenceCase.findUnique({
        where: {
          branchId_sourceKey: {
            branchId: input.branchId,
            sourceKey: input.sourceKey,
          },
        },
      });
    }
    throw error;
  }
}

export async function resolveAbsenceIfPresent(params: {
  branchId: string;
  sourceKey: string;
}) {
  const existing = await prisma.absenceCase.findUnique({
    where: {
      branchId_sourceKey: {
        branchId: params.branchId,
        sourceKey: params.sourceKey,
      },
    },
  });

  if (!existing) return null;
  if (
    existing.status === "ACCEPTED" ||
    existing.status === "CLEARED" ||
    existing.status === "REJECTED"
  ) {
    return existing;
  }

  return prisma.absenceCase.update({
    where: { id: existing.id },
    data: {
      status: "CLEARED",
      reviewedAt: nowLocal(),
    },
  });
}

export async function syncStudentAttendanceAbsence(params: {
  branchId: string;
  organizationId: string;
  studentId: string;
  sessionId: string;
  attendanceId: string;
  status: AttendanceStatus;
  checkIn?: Date | null;
  contextLabel: string;
  occurredOn: Date;
  user: UserContact;
}) {
  const sourceKey = `student:${params.sessionId}:${params.studentId}`;
  if (isPresentLike(params.status, params.checkIn) || params.status === "EXCUSED") {
    return resolveAbsenceIfPresent({ branchId: params.branchId, sourceKey });
  }
  if (params.status !== "ABSENT") return null;

  return openAbsenceCase({
    branchId: params.branchId,
    organizationId: params.organizationId,
    user: params.user,
    subjectType: "STUDENT",
    sourceKey,
    occurredOn: params.occurredOn,
    contextLabel: params.contextLabel,
    studentId: params.studentId,
    sessionId: params.sessionId,
    studentAttendanceId: params.attendanceId,
  });
}

export async function syncTeacherAttendanceAbsence(params: {
  branchId: string;
  organizationId: string;
  teacherId: string;
  sessionId: string;
  attendanceId: string;
  status: AttendanceStatus;
  checkIn?: Date | null;
  contextLabel: string;
  occurredOn: Date;
  user: UserContact;
}) {
  const sourceKey = `teacher:${params.sessionId}:${params.teacherId}`;
  if (isPresentLike(params.status, params.checkIn) || params.status === "EXCUSED") {
    return resolveAbsenceIfPresent({ branchId: params.branchId, sourceKey });
  }
  if (params.status !== "ABSENT") return null;

  const result = await openAbsenceCase({
    branchId: params.branchId,
    organizationId: params.organizationId,
    user: params.user,
    subjectType: "TEACHER",
    sourceKey,
    occurredOn: params.occurredOn,
    contextLabel: params.contextLabel,
    teacherId: params.teacherId,
    sessionId: params.sessionId,
    teacherAttendanceId: params.attendanceId,
  });
  await notifyTeacherPayrollImpact({
    branchId: params.branchId,
    organizationId: params.organizationId,
    teacherId: params.teacherId,
    sessionId: params.sessionId,
    status: "ABSENT",
  });
  return result;
}

export async function syncPersonnelAttendanceAbsence(params: {
  branchId: string;
  organizationId: string;
  personnelId: string;
  attendanceId: string;
  date: Date;
  status: AttendanceStatus;
  checkIn?: Date | null;
  user: UserContact;
}) {
  const dayKey = startOfTodayParis(params.date).toISOString().slice(0, 10);
  const sourceKey = `personnel:${dayKey}:${params.personnelId}`;
  if (isPresentLike(params.status, params.checkIn) || params.status === "EXCUSED") {
    return resolveAbsenceIfPresent({ branchId: params.branchId, sourceKey });
  }
  if (params.status !== "ABSENT") return null;

  return openAbsenceCase({
    branchId: params.branchId,
    organizationId: params.organizationId,
    user: params.user,
    subjectType: "PERSONNEL",
    sourceKey,
    occurredOn: startOfTodayParis(params.date),
    contextLabel: "Présence journalière",
    personnelId: params.personnelId,
    personnelAttendanceId: params.attendanceId,
  });
}

async function loadStudentUser(studentId: string, branchId: string) {
  const student = await prisma.student.findFirst({
    where: { id: studentId, branchMember: { branchId } },
    select: {
      id: true,
      branchMember: {
        select: {
          member: { select: { user: { select: userContactSelect } } },
        },
      },
    },
  });
  return student?.branchMember?.member?.user ?? null;
}

async function loadTeacherUser(teacherId: string, branchId: string) {
  const teacher = await prisma.teacher.findFirst({
    where: { id: teacherId, branchMember: { branchId } },
    select: {
      id: true,
      branchMember: {
        select: {
          member: { select: { user: { select: userContactSelect } } },
        },
      },
    },
  });
  return teacher?.branchMember?.member?.user ?? null;
}

async function loadPersonnelUser(personnelId: string, branchId: string) {
  const personnel = await prisma.personnel.findFirst({
    where: { id: personnelId, branchMember: { branchId } },
    select: {
      id: true,
      branchMember: {
        select: {
          member: { select: { user: { select: userContactSelect } } },
        },
      },
    },
  });
  return personnel?.branchMember?.member?.user ?? null;
}

async function signalEndedSessionAbsences(
  branchId: string,
  options?: { skipStudents?: boolean; skipTeachers?: boolean },
) {
  const skipStudents = Boolean(options?.skipStudents);
  const skipTeachers = Boolean(options?.skipTeachers);
  if (skipStudents && skipTeachers) return 0;

  const now = nowLocal();
  const today = startOfTodayParis(now);
  const currentMinutes = toMinutes(now);
  const weekday = getParisWeekday(now);
  const day = DAY_BY_WEEKDAY[weekday as keyof typeof DAY_BY_WEEKDAY];
  const courseDurationMinutes = await getBranchCourseDurationMinutes(branchId);
  const branch = await getBranchContact(branchId);
  if (!branch) return 0;

  const schedules = await prisma.schedule.findMany({
    where: {
      day,
      isArchived: false,
      teaching: {
        OR: [{ branchId }, { branchId: null, classe: { branchId } }],
        schoolYear: { branchId, isCurrentYear: true },
      },
    },
    include: {
      teaching: {
        include: {
          cours: { select: { nameCours: true } },
          classe: { select: { id: true, codeClasse: true, nameClasse: true, creneau: { select: { startTime: true, endTime: true } } } },
        },
      },
    },
  });

  let created = 0;
  const dayLevelTeacherIds = new Set<string>();
  const firstScheduleByClasse = new Map<string, { id: string; startMinutes: number }>();
  for (const schedule of schedules) {
    const classeId = schedule.teaching?.classeId;
    if (!classeId || !schedule.hour) continue;
    const startMinutes = scheduleHourToMinutes(schedule.hour);
    const existing = firstScheduleByClasse.get(classeId);
    if (!existing || startMinutes < existing.startMinutes) {
      firstScheduleByClasse.set(classeId, { id: schedule.id, startMinutes });
    }
  }

  const blockByScheduleId = new Map<string, ConsecutiveScheduleBlock>();
  {
    const slots = schedules
      .filter(
        (
          row,
        ): row is typeof row & {
          teachingId: string;
          hour: Date;
        } => Boolean(row.teachingId && row.hour),
      )
      .map((row) => ({
        teachingId: row.teachingId,
        scheduleId: row.id,
        startMinutes: scheduleHourToMinutes(row.hour),
      }));
    for (const block of groupConsecutiveScheduleBlocks(
      slots,
      courseDurationMinutes,
    )) {
      for (const scheduleId of block.scheduleIds) {
        blockByScheduleId.set(scheduleId, block);
      }
    }
  }

  const studentsPresentToday = await prisma.studentAttendance.findMany({
    where: {
      branchId,
      checkIn: { not: null },
      session: { date: today },
    },
    select: { studentId: true },
  });
  const presentStudentIds = new Set(
    studentsPresentToday.map((row) => row.studentId),
  );

  for (const schedule of schedules) {
    if (!schedule.teachingId || !schedule.hour || !schedule.teaching) continue;
    const block = blockByScheduleId.get(schedule.id) ?? {
      teachingId: schedule.teachingId,
      scheduleIds: [schedule.id],
      startMinutes: scheduleHourToMinutes(schedule.hour),
      endMinutes:
        scheduleHourToMinutes(schedule.hour) + courseDurationMinutes,
      durationMinutes: courseDurationMinutes,
      firstScheduleId: schedule.id,
    };
    const isBlockHead = block.firstScheduleId === schedule.id;
    const blockEnded =
      currentMinutes > block.endMinutes + ABSENCE_GRACE_MINUTES;

    const contextLabel = formatExpectedSessionLabel(
      schedule.hour,
      schedule.teaching,
      block.durationMinutes > courseDurationMinutes
        ? new Date(
            new Date(schedule.hour).getTime() +
              block.durationMinutes * 60 * 1000,
          )
        : null,
    );

    const teacherId = schedule.teaching.teacherId;
    if (
      teacherId &&
      !skipTeachers &&
      isBlockHead &&
      blockEnded
    ) {
      const session = await ensureAttendanceSessionForSchedule(
        schedule.teachingId,
        schedule.id,
        branchId,
        courseDurationMinutes,
        { requireCheckInWindow: false },
      );
      if (session) {
        if (await teacherUsesDayLevelPunch(teacherId, branchId, now)) {
          dayLevelTeacherIds.add(teacherId);
        } else {
          const existingTeacher = await prisma.teacherAttendance.findUnique({
            where: {
              teacherId_sessionId_branchId: {
                teacherId,
                sessionId: session.id,
                branchId,
              },
            },
          });

          if (
            !existingTeacher ||
            (existingTeacher.status === "ABSENT" && !existingTeacher.checkIn)
          ) {
            const attendance =
              existingTeacher ??
              (await prisma.teacherAttendance.create({
                data: {
                  teacherId,
                  sessionId: session.id,
                  status: "ABSENT",
                  date: today,
                  branchId,
                },
              }));
            const user = await loadTeacherUser(teacherId, branchId);
            if (user) {
              await syncTeacherAttendanceAbsence({
                branchId,
                organizationId: branch.organizationId,
                teacherId,
                sessionId: session.id,
                attendanceId: attendance.id,
                status: "ABSENT",
                contextLabel,
                occurredOn: today,
                user,
              });
              created += 1;
            }
          }
        }
      }
    }

    if (skipStudents) continue;

    const classeId = schedule.teaching.classeId;
    if (!classeId) continue;
    if (firstScheduleByClasse.get(classeId)?.id !== schedule.id) continue;

    const creneauEnd = schedule.teaching.classe?.creneau?.endTime;
    if (creneauEnd) {
      const vacationEnd = scheduleHourToMinutes(creneauEnd);
      if (currentMinutes <= vacationEnd + ABSENCE_GRACE_MINUTES) continue;
    } else if (!blockEnded) {
      continue;
    }

    const studentSession = await ensureAttendanceSessionForSchedule(
      schedule.teachingId,
      schedule.id,
      branchId,
      courseDurationMinutes,
      { requireCheckInWindow: false },
    );
    if (!studentSession) continue;

    const enrollments = await prisma.classEnrollment.findMany({
      where: {
        classeId,
        branchId,
        statusEnrollment: { not: false },
        schoolYear: { branchId, isCurrentYear: true },
      },
      select: {
        studentId: true,
        student: {
          select: {
            branchMember: {
              select: {
                member: { select: { user: { select: userContactSelect } } },
              },
            },
          },
        },
      },
    });

    const existingStudentRows = await prisma.studentAttendance.findMany({
      where: { sessionId: studentSession.id, branchId },
      select: { studentId: true, status: true, checkIn: true, id: true },
    });
    const byStudentId = new Map(
      existingStudentRows.map((row) => [row.studentId, row]),
    );

    for (const enrollment of enrollments) {
      if (presentStudentIds.has(enrollment.studentId)) continue;
      const existing = byStudentId.get(enrollment.studentId);
      if (existing && isPresentLike(existing.status, existing.checkIn)) continue;
      if (existing?.status === "EXCUSED") continue;

      const attendance =
        existing ??
        (await prisma.studentAttendance.create({
          data: {
            studentId: enrollment.studentId,
            sessionId: studentSession.id,
            status: "ABSENT",
            branchId,
          },
        }));

      const user = enrollment.student?.branchMember?.member?.user;
      if (!user) continue;

      await syncStudentAttendanceAbsence({
        branchId,
        organizationId: branch.organizationId,
        studentId: enrollment.studentId,
        sessionId: studentSession.id,
        attendanceId: attendance.id,
        status: "ABSENT",
        contextLabel,
        occurredOn: today,
        user,
      });
      created += 1;
    }
  }

  if (!skipTeachers) {
  // Enseignants déjà pointés aujourd'hui : une requête au lieu d'une par enseignant.
  const teacherIdsToCheck = Array.from(dayLevelTeacherIds);
  const punchedTeacherIds = new Set(
    teacherIdsToCheck.length > 0
      ? (
          await prisma.teacherAttendance.findMany({
            where: {
              branchId,
              teacherId: { in: teacherIdsToCheck },
              date: today,
              checkIn: { not: null },
            },
            select: { teacherId: true },
            distinct: ["teacherId"],
          })
        ).map((row) => row.teacherId)
      : [],
  );
  for (const teacherId of dayLevelTeacherIds) {
    if (punchedTeacherIds.has(teacherId)) continue;

    const creneauEnd = await getTeacherDayCreneauEnd(teacherId, branchId, now);
    if (creneauEnd) {
      if (currentMinutes <= scheduleHourToMinutes(creneauEnd) + ABSENCE_GRACE_MINUTES) {
        continue;
      }
    }

    const session = await findTeacherDayArrivalSession(teacherId, branchId);
    if (!session) continue;

    const existingTeacher = await prisma.teacherAttendance.findUnique({
      where: {
        teacherId_sessionId_branchId: {
          teacherId,
          sessionId: session.id,
          branchId,
        },
      },
    });
    if (existingTeacher?.checkIn) continue;
    if (existingTeacher?.status === "EXCUSED") continue;

    const attendance =
      existingTeacher ??
      (await prisma.teacherAttendance.create({
        data: {
          teacherId,
          sessionId: session.id,
          status: "ABSENT",
          date: today,
          branchId,
        },
      }));
    const user = await loadTeacherUser(teacherId, branchId);
    if (!user) continue;
    await syncTeacherAttendanceAbsence({
      branchId,
      organizationId: branch.organizationId,
      teacherId,
      sessionId: session.id,
      attendanceId: attendance.id,
      status: "ABSENT",
      contextLabel: "Vacation du jour",
      occurredOn: today,
      user,
    });
    created += 1;
  }
  }

  return created;
}

async function signalPersonnelDayAbsences(branchId: string) {
  const now = nowLocal();
  if (getParisWeekday(now) === 0) return 0;

  const currentMinutes = toMinutes(now);
  const creneaux = await prisma.creneau.findMany({
    where: { branchId, isArchived: false },
    select: { endTime: true },
  });
  const lastEnd =
    creneaux.length > 0
      ? Math.max(...creneaux.map((row) => scheduleHourToMinutes(row.endTime)))
      : 16 * 60;
  if (currentMinutes <= lastEnd + ABSENCE_GRACE_MINUTES) return 0;

  const branch = await getBranchContact(branchId);
  if (!branch) return 0;

  const today = startOfTodayParis(now);
  const personnelRows = await prisma.personnel.findMany({
    where: {
      branchMember: {
        branchId,
        member: { isArchived: false, organizationId: branch.organizationId },
      },
    },
    select: {
      id: true,
      branchMember: {
        select: {
          member: { select: { user: { select: userContactSelect } } },
        },
      },
    },
  });

  // Pointages du jour en une requête (évite une lecture par membre du personnel).
  const existingPersonnelRows =
    personnelRows.length > 0
      ? await prisma.personnelAttendance.findMany({
          where: {
            branchId,
            date: today,
            personnelId: { in: personnelRows.map((row) => row.id) },
          },
        })
      : [];
  const existingByPersonnelId = new Map(
    existingPersonnelRows.map((row) => [row.personnelId, row]),
  );

  let created = 0;
  for (const row of personnelRows) {
    const existing = existingByPersonnelId.get(row.id) ?? null;
    if (existing && isPresentLike(existing.status, existing.checkIn)) continue;
    if (existing?.status === "EXCUSED") continue;

    const attendance =
      existing ??
      (await prisma.personnelAttendance.create({
        data: {
          personnelId: row.id,
          date: today,
          status: "ABSENT",
          branchId,
        },
      }));

    const user = row.branchMember?.member?.user;
    if (!user) continue;

    await syncPersonnelAttendanceAbsence({
      branchId,
      organizationId: branch.organizationId,
      personnelId: row.id,
      attendanceId: attendance.id,
      date: today,
      status: "ABSENT",
      user,
    });
    created += 1;
  }

  return created;
}

export async function signalEndedAbsencesForBranch(branchId: string) {
  const [studentsClosed, teachersClosed, personnelClosed] = await Promise.all([
    isBranchClosedOn(branchId, undefined, "students"),
    isBranchClosedOn(branchId, undefined, "teachers"),
    isBranchClosedOn(branchId, undefined, "personnel"),
  ]);

  if (studentsClosed && teachersClosed && personnelClosed) {
    return { created: 0 };
  }

  const [sessions, personnel] = await Promise.all([
    studentsClosed && teachersClosed
      ? Promise.resolve(0)
      : signalEndedSessionAbsences(branchId, {
          skipStudents: studentsClosed,
          skipTeachers: teachersClosed,
        }),
    personnelClosed
      ? Promise.resolve(0)
      : signalPersonnelDayAbsences(branchId),
  ]);
  return { created: sessions + personnel };
}

export async function signalEndedAbsencesForBranchDebounced(branchId: string) {
  const last = lastSignalByBranch.get(branchId) ?? 0;
  if (Date.now() - last < DASHBOARD_SIGNAL_INTERVAL_MS) {
    return { created: 0, skipped: true as const };
  }
  lastSignalByBranch.set(branchId, Date.now());
  const result = await signalEndedAbsencesForBranch(branchId);
  return { ...result, skipped: false as const };
}

export async function signalEndedAbsencesForAllBranches() {
  const branches = await prisma.branch.findMany({
    where: { isActive: true },
    select: { id: true },
  });
  let created = 0;
  for (const branch of branches) {
    const result = await signalEndedAbsencesForBranch(branch.id);
    created += result.created;
  }
  return { created, branches: branches.length };
}

export async function ensureTeacherAttendanceAbsenceCase(params: {
  attendanceId: string;
  branchId: string;
  organizationId: string;
  userId: string;
  canManageTeachers: boolean;
}): Promise<AbsenceCaseView> {
  const attendance = await prisma.teacherAttendance.findFirst({
    where: {
      id: params.attendanceId,
      branchId: params.branchId,
    },
    include: {
      absenceCase: { include: absenceCaseViewInclude },
      session: {
        include: {
          teaching: {
            include: {
              cours: { select: { nameCours: true } },
              classe: { select: { nameClasse: true, codeClasse: true } },
            },
          },
        },
      },
      teacher: {
        select: {
          branchMember: {
            select: {
              member: {
                select: {
                  userId: true,
                  user: { select: userContactSelect },
                },
              },
            },
          },
        },
      },
    },
  });

  if (!attendance) throw new Error("Présence introuvable.");

  const ownerUserId = attendance.teacher.branchMember?.member?.userId;
  const isSelf = ownerUserId === params.userId;
  if (!isSelf && !params.canManageTeachers) {
    throw new Error("Vous n'êtes pas habilité à justifier cette absence.");
  }

  if (attendance.absenceCase) {
    return toView(attendance.absenceCase);
  }

  if (attendance.status !== "ABSENT") {
    throw new Error("Seules les absences peuvent être justifiées.");
  }

  const user = attendance.teacher.branchMember?.member?.user;
  if (!user) throw new Error("Compte enseignant introuvable.");

  await syncTeacherAttendanceAbsence({
    branchId: params.branchId,
    organizationId: params.organizationId,
    teacherId: attendance.teacherId,
    sessionId: attendance.sessionId,
    attendanceId: attendance.id,
    status: "ABSENT",
    checkIn: attendance.checkIn,
    contextLabel: formatExpectedSessionLabel(
      attendance.session.startTime,
      attendance.session.teaching,
    ),
    occurredOn: attendance.date,
    user,
  });

  const opened = await prisma.absenceCase.findFirst({
    where: {
      branchId: params.branchId,
      teacherAttendanceId: attendance.id,
    },
    include: absenceCaseViewInclude,
  });
  if (!opened) {
    throw new Error("Impossible d'ouvrir le dossier d'absence.");
  }
  return toView(opened);
}

export async function submitAbsenceJustification(params: {
  caseId: string;
  userId: string;
  branchId: string;
  justification: string;
  imageUrls?: string[];
  canManageTeachers?: boolean;
}) {
  const text = params.justification.trim();
  if (text.length < 8) {
    throw new Error("Expliquez le motif de l'absence (au moins 8 caractères).");
  }
  const imageUrls = normalizeJustificationImageUrls(params.imageUrls);

  const parentStudentIds = await getStudentIdsForParentUser(params.userId);
  const caseRow = await prisma.absenceCase.findFirst({
    where: {
      id: params.caseId,
      branchId: params.branchId,
      OR: [
        { userId: params.userId },
        ...(parentStudentIds.length
          ? [{ studentId: { in: parentStudentIds } }]
          : []),
        ...(params.canManageTeachers
          ? [{ subjectType: "TEACHER" as const }]
          : []),
      ],
    },
    include: {
      user: { select: userContactSelect },
      branch: { select: { name: true, organizationId: true } },
    },
  });

  if (!caseRow) throw new Error("Absence introuvable.");
  if (caseRow.status !== "OPEN" && caseRow.status !== "REJECTED") {
    throw new Error("Cette absence n'attend plus de justification.");
  }

  const updated = await prisma.absenceCase.update({
    where: { id: caseRow.id },
    data: {
      status: "PENDING_REVIEW",
      justification: text,
      justificationImageUrls: imageUrls,
      justifiedAt: nowLocal(),
    },
    include: {
      user: { select: userContactSelect },
      branch: { select: { name: true, organizationId: true } },
    },
  });

  if (updated.studentAttendanceId) {
    await prisma.studentAttendance.update({
      where: { id: updated.studentAttendanceId },
      data: { justification: text },
    });
  }

  const relatedUserIds = Array.from(
    new Set([params.userId, updated.userId]),
  );
  await Promise.all(
    relatedUserIds.map((userId) =>
      markRelatedNotificationsRead({
        absenceCaseId: updated.id,
        userId,
        types: ["ABSENCE", "JUSTIFICATION_DECISION"],
      }),
    ),
  );

  const personName = formatPersonName(updated.user);
  const mail = await resolveAbsenceSubjectMail({
    subjectType: updated.subjectType,
    studentId: updated.studentId,
    subjectUser: updated.user,
  });

  await notifyAbsenceAudienceInApp({
    caseRow: updated,
    subjectUserId: updated.userId,
    parentUserId: mail.parentUserId,
    type: "JUSTIFICATION_SUBMITTED",
    title: "Justification envoyée",
    body: `${updated.contextLabel} — en attente de décision.`,
  });

  void sendAbsenceLifecycleEmail({
    kind: "justification_submitted",
    to: mail.to,
    phone: mail.phone,
    recipientName: mail.recipientName,
    audience: mail.audience,
    personName,
    branchName: updated.branch.name,
    contextLabel: updated.contextLabel,
    occurredOn: updated.occurredOn,
    subjectLabel: subjectLabel(updated.subjectType),
    subjectType: updated.subjectType,
    justification: text,
    organizationId: updated.branch.organizationId,
    branchId: updated.branchId,
  });

  await notifyJustificationToReviewers({
    caseRow: updated,
    personName,
    branchName: updated.branch.name,
    organizationId: updated.branch.organizationId,
  });

  return updated;
}

export async function reviewAbsenceJustification(params: {
  caseId: string;
  branchId: string;
  reviewerId: string;
  decision: "ACCEPTED" | "REJECTED";
  comment?: string;
}) {
  const caseRow = await prisma.absenceCase.findFirst({
    where: { id: params.caseId, branchId: params.branchId },
    include: {
      user: { select: userContactSelect },
      branch: { select: { name: true, organizationId: true } },
    },
  });

  if (!caseRow) throw new Error("Dossier d'absence introuvable.");
  if (caseRow.status !== "PENDING_REVIEW") {
    throw new Error("Cette justification a déjà été traitée.");
  }

  const comment = params.comment?.trim() || null;
  const updated = await prisma.absenceCase.update({
    where: { id: caseRow.id },
    data: {
      status: params.decision,
      reviewComment: comment,
      reviewedById: params.reviewerId,
      reviewedAt: nowLocal(),
      returnNotifiedAt:
        params.decision === "ACCEPTED" ? nowLocal() : caseRow.returnNotifiedAt,
    },
    include: {
      user: { select: userContactSelect },
      branch: { select: { name: true, organizationId: true } },
    },
  });

  if (params.decision === "ACCEPTED") {
    if (updated.studentAttendanceId) {
      await prisma.studentAttendance.update({
        where: { id: updated.studentAttendanceId },
        data: { status: "EXCUSED", justification: updated.justification },
      });
    }
    if (updated.teacherAttendanceId) {
      await prisma.teacherAttendance.update({
        where: { id: updated.teacherAttendanceId },
        data: { status: "EXCUSED" },
      });
    }
    if (updated.personnelAttendanceId) {
      await prisma.personnelAttendance.update({
        where: { id: updated.personnelAttendanceId },
        data: { status: "EXCUSED" },
      });
    }
  }

  await prisma.appNotification.updateMany({
    where: {
      absenceCaseId: updated.id,
      type: "JUSTIFICATION_SUBMITTED",
      readAt: null,
    },
    data: { readAt: nowLocal() },
  });

  const personName = formatPersonName(updated.user);
  const accepted = params.decision === "ACCEPTED";
  const mail = await resolveAbsenceSubjectMail({
    subjectType: updated.subjectType,
    studentId: updated.studentId,
    subjectUser: updated.user,
  });

  await notifyAbsenceAudienceInApp({
    caseRow: updated,
    subjectUserId: updated.userId,
    parentUserId: mail.parentUserId,
    type: "JUSTIFICATION_DECISION",
    title: accepted
      ? "Justification acceptée"
      : "Justification refusée",
    body: accepted
      ? `${updated.contextLabel} — un retour a été signalé dans votre compte.`
      : `${updated.contextLabel}${comment ? ` — ${comment}` : ""}`,
  });

  void sendAbsenceLifecycleEmail({
    kind: accepted ? "accepted" : "rejected",
    to: mail.to,
    phone: mail.phone,
    recipientName: mail.recipientName,
    audience: mail.audience,
    personName,
    branchName: updated.branch.name,
    contextLabel: updated.contextLabel,
    occurredOn: updated.occurredOn,
    subjectLabel: subjectLabel(updated.subjectType),
    subjectType: updated.subjectType,
    justification: updated.justification,
    reviewComment: comment,
    organizationId: updated.branch.organizationId,
    branchId: updated.branchId,
  });

  if (accepted) {
    await notifyAbsenceAudienceInApp({
      caseRow: updated,
      subjectUserId: updated.userId,
      parentUserId: mail.parentUserId,
      type: "RETURN",
      title: "Retour signalé",
      body: `Retour enregistré après absence · ${updated.contextLabel}`,
    });
    void sendAbsenceLifecycleEmail({
      kind: "return",
      to: mail.to,
      phone: mail.phone,
      recipientName: mail.recipientName,
      audience: mail.audience,
      personName,
      branchName: updated.branch.name,
      contextLabel: updated.contextLabel,
      occurredOn: updated.occurredOn,
      subjectLabel: subjectLabel(updated.subjectType),
      subjectType: updated.subjectType,
      organizationId: updated.branch.organizationId,
      branchId: updated.branchId,
    });
  }

  return updated;
}

function toIsoDate(value: Date | string | null | undefined) {
  if (!value) return null;
  try {
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return null;
    return date.toISOString();
  } catch {
    return null;
  }
}

function normalizeJustificationImageUrls(urls: string[] | undefined) {
  const unique = [
    ...new Set((urls ?? []).map((url) => url.trim()).filter(Boolean)),
  ];
  if (unique.length > MAX_ABSENCE_JUSTIFICATION_IMAGES) {
    throw new Error(
      `Cinq images maximum (${MAX_ABSENCE_JUSTIFICATION_IMAGES}).`,
    );
  }
  for (const url of unique) {
    const ok =
      url.startsWith("/uploads/") ||
      url.startsWith("https://") ||
      url.startsWith("http://");
    if (!ok) {
      throw new Error("Image de preuve invalide.");
    }
  }
  return unique;
}

function toView(
  row: AbsenceCase & {
    user?: UserContact | null;
    reviewedBy?: UserContact | null;
    justificationImageUrls?: string[];
  },
): AbsenceCaseView {
  return {
    id: row.id,
    status: row.status,
    subjectType: row.subjectType,
    contextLabel: row.contextLabel,
    occurredOn: toIsoDate(row.occurredOn) ?? new Date(0).toISOString(),
    personName: formatPersonName(row.user),
    justification: row.justification,
    justificationImageUrls: row.justificationImageUrls ?? [],
    reviewComment: row.reviewComment,
    reviewerName: row.reviewedBy ? formatPersonName(row.reviewedBy) : null,
    justifiedAt: toIsoDate(row.justifiedAt),
    reviewedAt: toIsoDate(row.reviewedAt),
  };
}

export async function listMyAbsenceCases(params: {
  branchId: string;
  userId: string;
}): Promise<AbsenceCaseView[]> {
  const since = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000);
  const parentStudentIds = await getStudentIdsForParentUser(params.userId);
  const rows = await prisma.absenceCase.findMany({
    where: {
      branchId: params.branchId,
      OR: [
        { userId: params.userId },
        ...(parentStudentIds.length
          ? [{ studentId: { in: parentStudentIds } }]
          : []),
      ],
      AND: [
        {
          OR: [
            { status: { in: ["OPEN", "PENDING_REVIEW"] } },
            {
              status: { in: ["ACCEPTED", "REJECTED"] },
              reviewedAt: { gte: since },
            },
          ],
        },
      ],
    },
    include: absenceCaseViewInclude,
    orderBy: { occurredOn: "desc" },
    take: 20,
  });
  return rows.map(toView);
}

export async function listStudentAbsenceCases(params: {
  branchId: string;
  studentId: string;
}): Promise<AbsenceCaseView[]> {
  const rows = await prisma.absenceCase.findMany({
    where: {
      branchId: params.branchId,
      studentId: params.studentId,
      subjectType: "STUDENT",
    },
    include: absenceCaseViewInclude,
    orderBy: { occurredOn: "desc" },
    take: 50,
  });
  return rows.map(toView);
}

export async function listPendingAbsenceReviews(params: {
  branchId: string;
}): Promise<AbsenceCaseView[]> {
  const rows = await prisma.absenceCase.findMany({
    where: { branchId: params.branchId, status: "PENDING_REVIEW" },
    include: absenceCaseViewInclude,
    orderBy: { justifiedAt: "desc" },
    take: 30,
  });
  return rows.map(toView);
}

export async function getAbsenceCaseForUser(params: {
  caseId: string;
  branchId: string;
  userId: string;
  asReviewer: boolean;
}): Promise<AbsenceCaseView | null> {
  const parentStudentIds = params.asReviewer
    ? []
    : await getStudentIdsForParentUser(params.userId);
  const row = await prisma.absenceCase.findFirst({
    where: {
      id: params.caseId,
      branchId: params.branchId,
      ...(params.asReviewer
        ? {}
        : {
            OR: [
              { userId: params.userId },
              ...(parentStudentIds.length
                ? [{ studentId: { in: parentStudentIds } }]
                : []),
            ],
          }),
    },
    include: absenceCaseViewInclude,
  });
  return row ? toView(row) : null;
}

export async function listUnreadAppNotifications(params: {
  branchId: string;
  userId: string;
  organizationId?: string;
}) {
  const rows = await prisma.appNotification.findMany({
    where: {
      userId: params.userId,
      readAt: null,
      branchId: params.branchId,
      type: { not: "MESSAGE" },
    },
    include: {
      absenceCase: {
        include: absenceCaseViewInclude,
      },
      gradeModificationRequest: {
        select: {
          id: true,
          status: true,
          contextLabel: true,
          justification: true,
          evidenceUrl: true,
          reviewComment: true,
          requestedById: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
    take: 40,
  });

  // L'enseignant ne voit pas sa propre « demande envoyée », seulement la décision.
  return rows
    .filter((row) => {
      if (row.type !== "GRADE_MODIFICATION_SUBMITTED") return true;
      return row.gradeModificationRequest?.requestedById !== params.userId;
    })
    .slice(0, 30);
}

export async function countUnreadAppNotifications(params: {
  branchId: string;
  userId: string;
  organizationId?: string;
}) {
  const rows = await prisma.appNotification.findMany({
    where: {
      userId: params.userId,
      readAt: null,
      branchId: params.branchId,
      type: { not: "MESSAGE" },
    },
    select: {
      type: true,
      gradeModificationRequest: { select: { requestedById: true } },
    },
  });
  return rows.filter((row) => {
    if (row.type !== "GRADE_MODIFICATION_SUBMITTED") return true;
    return row.gradeModificationRequest?.requestedById !== params.userId;
  }).length;
}

export async function countUnreadMessageNotifications(params: {
  userId: string;
  organizationId: string;
}) {
  return prisma.appNotification.count({
    where: {
      userId: params.userId,
      organizationId: params.organizationId,
      type: "MESSAGE",
      readAt: null,
    },
  });
}

export async function markAppNotificationRead(params: {
  notificationId: string;
  userId: string;
  branchId: string;
}) {
  return prisma.appNotification.updateMany({
    where: {
      id: params.notificationId,
      userId: params.userId,
    },
    data: { readAt: nowLocal() },
  });
}

async function sessionContextLabel(sessionId: string, branchId: string) {
  const session = await prisma.attendanceSession.findFirst({
    where: { id: sessionId, branchId },
    include: {
      teaching: {
        include: {
          cours: { select: { nameCours: true } },
          classe: { select: { codeClasse: true, nameClasse: true } },
        },
      },
    },
  });
  if (!session) return "Séance";
  return formatExpectedSessionLabel(session.startTime, session.teaching);
}

export async function afterStudentAttendanceWrite(params: {
  branchId: string;
  organizationId: string;
  studentId: string;
  sessionId: string;
  attendanceId: string;
  status: AttendanceStatus;
  checkIn?: Date | null;
}) {
  const [user, contextLabel] = await Promise.all([
    loadStudentUser(params.studentId, params.branchId),
    sessionContextLabel(params.sessionId, params.branchId),
  ]);
  if (!user) return null;
  return syncStudentAttendanceAbsence({
    ...params,
    contextLabel,
    occurredOn: startOfTodayParis(),
    user,
  });
}

export async function afterTeacherAttendanceWrite(params: {
  branchId: string;
  organizationId: string;
  teacherId: string;
  sessionId: string;
  attendanceId: string;
  status: AttendanceStatus;
  checkIn?: Date | null;
}) {
  const [user, contextLabel] = await Promise.all([
    loadTeacherUser(params.teacherId, params.branchId),
    sessionContextLabel(params.sessionId, params.branchId),
  ]);
  if (!user) return null;
  const result = await syncTeacherAttendanceAbsence({
    ...params,
    contextLabel,
    occurredOn: startOfTodayParis(),
    user,
  });
  if (params.status === "LATE") {
    await notifyTeacherPayrollImpact({
      branchId: params.branchId,
      organizationId: params.organizationId,
      teacherId: params.teacherId,
      sessionId: params.sessionId,
      status: "LATE",
    });
  }
  return result;
}

export async function afterPersonnelAttendanceWrite(params: {
  branchId: string;
  organizationId: string;
  personnelId: string;
  attendanceId: string;
  date: Date;
  status: AttendanceStatus;
  checkIn?: Date | null;
}) {
  const user = await loadPersonnelUser(params.personnelId, params.branchId);
  if (!user) return null;
  return syncPersonnelAttendanceAbsence({
    ...params,
    user,
  });
}
