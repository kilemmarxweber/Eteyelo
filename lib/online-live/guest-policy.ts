/**
 * Règles des invités d'un live (pures, sans base ni serveur) :
 * - COURS : la classe suit ; on peut inviter d'autres enseignants ;
 * - RÉUNION : enseignants, personnel, élèves et parents, avec ou sans classe.
 * Un invité suit, écrit et peut recevoir la parole ; il ne gère jamais le live
 * et ne figure pas dans le registre de présence des élèves.
 */
import type {
  OnlineLiveGuestRoleValue,
  OnlineLiveKindValue,
} from "@/lib/online-live/types";

export const ONLINE_LIVE_MAX_GUESTS = 200;

const GUEST_ROLES_BY_KIND: Record<
  OnlineLiveKindValue,
  readonly OnlineLiveGuestRoleValue[]
> = {
  COURSE: ["TEACHER"],
  MEETING: ["TEACHER", "STAFF", "STUDENT", "PARENT"],
};

export function guestRolesForKind(kind: OnlineLiveKindValue) {
  return GUEST_ROLES_BY_KIND[kind];
}

export type OnlineLiveGuestInput = {
  userId: string;
  role: OnlineLiveGuestRoleValue;
};

/** Une personne = une invitation, même si elle a deux profils dans l'école. */
export function uniqueGuests(guests: OnlineLiveGuestInput[]) {
  const byUser = new Map<string, OnlineLiveGuestInput>();
  for (const guest of guests) {
    if (guest.userId && !byUser.has(guest.userId)) byUser.set(guest.userId, guest);
  }
  return [...byUser.values()];
}

/** Message d'erreur si le public du live est invalide, sinon null. */
export function audienceError(input: {
  kind: OnlineLiveKindValue;
  classCount: number;
  guests: OnlineLiveGuestInput[];
}): string | null {
  if (input.kind === "COURSE" && input.classCount === 0) {
    return "Choisissez au moins une classe.";
  }
  if (input.classCount === 0 && input.guests.length === 0) {
    return "Choisissez au moins une classe ou une personne à inviter.";
  }
  return guestsError(input.kind, input.guests);
}

export function guestsError(
  kind: OnlineLiveKindValue,
  guests: OnlineLiveGuestInput[],
): string | null {
  if (guests.length > ONLINE_LIVE_MAX_GUESTS) {
    return `${ONLINE_LIVE_MAX_GUESTS} invités au maximum.`;
  }
  const allowed = guestRolesForKind(kind);
  if (guests.some((g) => !allowed.includes(g.role))) {
    return "Un cours n'accepte que des enseignants invités : créez une réunion pour le personnel, des élèves ou des parents.";
  }
  return null;
}

/**
 * Place d'un compte sur un live : élève d'une classe ciblée (feuille de
 * présence), invité nominatif, ou aucune. La classe l'emporte.
 */
export type OnlineLiveSeat = "student" | "guest" | null;

export function resolveLiveSeat(input: {
  userId: string;
  studentClassId: string | null;
  liveClassIds: string[];
  guestUserIds: string[];
}): OnlineLiveSeat {
  if (
    input.studentClassId != null &&
    input.liveClassIds.includes(input.studentClassId)
  ) {
    return "student";
  }
  return input.guestUserIds.includes(input.userId) ? "guest" : null;
}

/**
 * L'email porte l'invitation : il part une fois. Au démarrage, le rappel passe
 * par la messagerie, sauf pour qui n'a pas encore été invité ou n'a pas de numéro.
 */
export function shouldEmailGuest(input: {
  phase: "scheduled" | "started";
  alreadyNotified: boolean;
  hasPhone: boolean;
}) {
  return input.phase === "scheduled" || !input.alreadyNotified || !input.hasPhone;
}
