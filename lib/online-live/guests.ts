import "server-only";

import { isDeliverableMailbox } from "@/lib/email/deliverable-mailbox";
import { formatMessagingPersonName } from "@/lib/messaging/messaging-types";
import { isSchoolNotifyBotEmail } from "@/lib/notify/school-notify-bot";
import { OnlineLiveError } from "@/lib/online-live/errors";
import {
  guestsError,
  uniqueGuests,
  type OnlineLiveGuestInput,
} from "@/lib/online-live/guest-policy";
import type {
  OnlineLiveGuestRoleValue,
  OnlineLiveInvitee,
  OnlineLiveKindValue,
} from "@/lib/online-live/types";
import { orgRoleLabel } from "@/lib/org-role-labels";
import { splitOrgRoles } from "@/lib/messaging/messaging-policy";
import { prisma } from "@/lib/prisma";
import type { Prisma } from "@/prisma/generated/prisma/client";

/** Élèves, parents : recherche au-delà ; équipe : liste complète en pratique. */
const PAGE_SIZE: Record<OnlineLiveGuestRoleValue, number> = {
  TEACHER: 200,
  STAFF: 200,
  STUDENT: 60,
  PARENT: 60,
};

/** Périmètre d'invitation de celui qui programme le live. */
export type InviteScope = {
  branchId: string;
  schoolYearId: string | null;
  /** Classes dont il peut inviter les élèves et leurs parents ; null = toute la branche (admin). */
  studentClassIds: string[] | null;
};

/**
 * Le compte a-t-il une invitation dans cette branche ? Ouvre l'espace « Cours
 * en ligne » au personnel et aux parents invités, sans ce droit par leur rôle.
 * `upcomingOnly` : live prévu ou en cours (entrée du menu).
 */
export async function hasOnlineLiveInvitation(params: {
  userId: string;
  branchId: string;
  upcomingOnly?: boolean;
}) {
  const row = await prisma.onlineLiveGuest.findFirst({
    where: {
      userId: params.userId,
      live: {
        branchId: params.branchId,
        status: params.upcomingOnly
          ? { in: ["SCHEDULED", "LIVE"] }
          : { not: "CANCELLED" },
      },
    },
    select: { id: true },
  });
  return Boolean(row);
}

function enrollmentFilter(scope: InviteScope): Prisma.ClassEnrollmentWhereInput {
  return {
    branchId: scope.branchId,
    ...(scope.schoolYearId ? { schoolYearId: scope.schoolYearId } : {}),
    ...(scope.studentClassIds ? { classeId: { in: scope.studentClassIds } } : {}),
    OR: [{ statusEnrollment: true }, { statusEnrollment: null }],
  };
}

/** Inscription dans le périmètre, dans une classe dont le nom contient `query`. */
function enrolledInClassNamed(
  scope: InviteScope,
  query: string,
): Prisma.ClassEnrollmentWhereInput {
  return {
    ...enrollmentFilter(scope),
    classe: { nameClasse: { contains: query, mode: "insensitive" } },
  };
}

const NAME_FIELDS = ["name", "prenom", "postnom"] as const;

/** Chaque mot dans le nom, le prénom ou le postnom. */
function nameMatches(words: string[]): Prisma.UserWhereInput {
  return {
    AND: words.map((word) => ({
      OR: NAME_FIELDS.map((field) => ({
        [field]: { contains: word, mode: "insensitive" as const },
      })),
    })),
  };
}

/**
 * Recherche : par nom ; élèves aussi par classe (« 6e A ») ; parents aussi par
 * nom ou classe de l'enfant, pour inviter les parents d'une classe d'un coup.
 */
function searchFilter(
  role: OnlineLiveGuestRoleValue,
  scope: InviteScope,
  query: string | undefined,
): Prisma.BranchMemberWhereInput | null {
  const text = (query ?? "").trim();
  const words = text.split(/\s+/).filter(Boolean).slice(0, 5);
  if (words.length === 0) return null;
  const byName: Prisma.BranchMemberWhereInput = {
    member: { user: nameMatches(words) },
  };
  if (role === "STUDENT") {
    return {
      OR: [
        byName,
        {
          student: {
            some: { classEnrollment: { some: enrolledInClassNamed(scope, text) } },
          },
        },
      ],
    };
  }
  if (role === "PARENT") {
    const child = (where: Prisma.StudentWhereInput) => ({
      parent: { some: { students: { some: where } } },
    });
    return {
      OR: [
        byName,
        child({
          classEnrollment: { some: enrollmentFilter(scope) },
          branchMember: { member: { user: nameMatches(words) } },
        }),
        child({ classEnrollment: { some: enrolledInClassNamed(scope, text) } }),
      ],
    };
  }
  return byName;
}

function profileFilter(
  role: OnlineLiveGuestRoleValue,
  scope: InviteScope,
): Prisma.BranchMemberWhereInput {
  if (role === "TEACHER") return { teacher: { some: { isActive: true } } };
  if (role === "STUDENT") {
    return {
      student: { some: { classEnrollment: { some: enrollmentFilter(scope) } } },
    };
  }
  // Parents d'au moins un élève inscrit dans le périmètre.
  if (role === "PARENT") {
    return {
      parent: {
        some: {
          students: {
            some: { classEnrollment: { some: enrollmentFilter(scope) } },
          },
        },
      },
    };
  }
  // Personnel, et direction / caisse enregistrées sans fiche du personnel.
  return {
    OR: [
      { personel: { some: { isActive: true } } },
      {
        role: { in: ["ADMIN", "DIRECTOR", "CAISSIER"] },
        personel: { none: {} },
      },
    ],
  };
}

async function findInvitees(
  scope: InviteScope,
  role: OnlineLiveGuestRoleValue,
  filter: { userIds?: string[]; query?: string; take?: number },
): Promise<OnlineLiveInvitee[]> {
  const search = searchFilter(role, scope, filter.query);
  const rows = await prisma.branchMember.findMany({
    where: {
      branchId: scope.branchId,
      isActive: true,
      AND: [
        profileFilter(role, scope),
        {
          member: {
            isArchived: false,
            ...(filter.userIds ? { userId: { in: filter.userIds } } : {}),
            user: {
              AND: [
                { OR: [{ banned: false }, { banned: null }] },
                { OR: [{ statusUser: true }, { statusUser: null }] },
              ],
            },
          },
        },
        ...(search ? [search] : []),
      ],
    },
    orderBy: [{ member: { user: { name: "asc" } } }, { id: "asc" }],
    ...(filter.take ? { take: filter.take } : {}),
    select: {
      member: {
        select: {
          role: true,
          user: {
            select: {
              id: true,
              name: true,
              prenom: true,
              postnom: true,
              image: true,
              telephone: true,
              email: true,
            },
          },
        },
      },
      student: {
        select: {
          classEnrollment: {
            where: enrollmentFilter(scope),
            take: 1,
            select: { classe: { select: { nameClasse: true } } },
          },
        },
      },
      parent: {
        select: {
          students: {
            where: { classEnrollment: { some: enrollmentFilter(scope) } },
            orderBy: { id: "asc" },
            select: {
              branchMember: {
                select: {
                  member: {
                    select: {
                      user: { select: { name: true, prenom: true, postnom: true } },
                    },
                  },
                },
              },
              classEnrollment: {
                where: enrollmentFilter(scope),
                take: 1,
                select: { classe: { select: { nameClasse: true } } },
              },
            },
          },
        },
      },
    },
  });

  return rows
    .filter((row) => !isSchoolNotifyBotEmail(row.member.user.email))
    .map((row) => {
      const { user } = row.member;
      const roles = splitOrgRoles(row.member.role);
      return {
        userId: user.id,
        role,
        name: formatMessagingPersonName(user),
        image: user.image,
        detail:
          role === "STUDENT"
            ? (row.student[0]?.classEnrollment[0]?.classe?.nameClasse ?? null)
            : role === "PARENT"
              ? parentDetail(row.parent.flatMap((p) => p.students))
              : role === "STAFF" && roles.length > 0
                ? orgRoleLabel(roles[0])
                : null,
        // Coordonnées jamais renvoyées au navigateur : seulement leur existence.
        hasPhone: Boolean(user.telephone?.trim()),
        hasEmail: isDeliverableMailbox(user.email),
      };
    });
}

/** « Parent de Junior M. (6e A), Grâce M. (4e B) +1 ». */
function parentDetail(
  children: Array<{
    branchMember: {
      member: {
        user: { name: string | null; prenom: string | null; postnom: string | null };
      };
    };
    classEnrollment: Array<{ classe: { nameClasse: string } | null }>;
  }>,
) {
  if (children.length === 0) return null;
  const names = children.map((child) => {
    const name = formatMessagingPersonName(child.branchMember.member.user);
    const classe = child.classEnrollment[0]?.classe?.nameClasse;
    return classe ? `${name} (${classe})` : name;
  });
  const more = names.length > 2 ? ` +${names.length - 2}` : "";
  return `Parent de ${names.slice(0, 2).join(", ")}${more}`;
}

/** Personnes que l'organisateur peut inviter (sélecteur du formulaire). */
export async function searchOnlineLiveInvitees(
  scope: InviteScope,
  role: OnlineLiveGuestRoleValue,
  query?: string,
) {
  const size = PAGE_SIZE[role];
  const rows = await findInvitees(scope, role, { query, take: size + 1 });
  return { items: rows.slice(0, size), hasMore: rows.length > size };
}

/**
 * Valide la liste reçue du navigateur : chaque compte doit être un membre actif
 * de la branche, au titre annoncé, dans le périmètre de l'organisateur.
 */
export async function resolveGuestsToInvite(
  scope: InviteScope,
  kind: OnlineLiveKindValue,
  requested: OnlineLiveGuestInput[],
): Promise<OnlineLiveGuestInput[]> {
  const guests = uniqueGuests(requested);
  const problem = guestsError(kind, guests);
  if (problem) throw new OnlineLiveError(problem);

  const roles = [...new Set(guests.map((g) => g.role))];
  const found = await Promise.all(
    roles.map(async (role) => {
      const userIds = guests.filter((g) => g.role === role).map((g) => g.userId);
      const rows = await findInvitees(scope, role, { userIds });
      return rows.map((row) => row.userId);
    }),
  );
  const valid = new Set(found.flat());
  if (guests.some((g) => !valid.has(g.userId))) {
    throw new OnlineLiveError(
      "Une des personnes choisies ne peut pas être invitée (compte inactif ou hors de votre périmètre).",
    );
  }
  return guests;
}
