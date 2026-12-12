/** Types partagés client / serveur — cours en ligne (live). */

export type OnlineLiveKindValue = "COURSE" | "MEETING";
export type OnlineLiveStatusValue = "SCHEDULED" | "LIVE" | "ENDED" | "CANCELLED";
export type OnlineLiveAttendanceValue = "PRESENT" | "LATE" | "ABSENT" | "EXCUSED";
export const ONLINE_LIVE_GUEST_ROLES = [
  "TEACHER",
  "STAFF",
  "STUDENT",
  "PARENT",
] as const;
export type OnlineLiveGuestRoleValue = (typeof ONLINE_LIVE_GUEST_ROLES)[number];

export const ONLINE_LIVE_GUEST_ROLE_LABEL: Record<
  OnlineLiveGuestRoleValue,
  { one: string; many: string }
> = {
  TEACHER: { one: "Enseignant", many: "Enseignants" },
  STAFF: { one: "Personnel", many: "Personnel" },
  STUDENT: { one: "Élève", many: "Élèves" },
  PARENT: { one: "Parent", many: "Parents" },
};

/** Élève en ligne s'il a pingé récemment (comme les viewers ShipShop). */
export const ONLINE_LIVE_ONLINE_MS = 45_000;
/** Auto-signalement après ce délai depuis le démarrage → « En retard ». */
export const ONLINE_LIVE_LATE_AFTER_MS = 10 * 60_000;
export const ONLINE_LIVE_PING_MS = 20_000;
export const ONLINE_LIVE_POLL_MS = 3_000;
/** Élèves : moins souvent, les changements de l'enseignant arrivent par signal LiveKit. */
export const ONLINE_LIVE_STUDENT_POLL_MS = 5_000;
export const ONLINE_LIVE_MESSAGE_MAX = 500;
/** Élèves et invités sur scène en même temps (caméra + micro). */
export const ONLINE_LIVE_MAX_ON_STAGE = 6;

export type OnlineLiveListItem = {
  id: string;
  title: string;
  kind: OnlineLiveKindValue;
  status: OnlineLiveStatusValue;
  scheduledAt: string;
  startedAt: string | null;
  endedAt: string | null;
  courseName: string | null;
  hostName: string;
  classes: Array<{ id: string; name: string }>;
  presentCount: number;
  studentCount: number;
  /** Invités nominatifs, hors classes, et ceux qui ont rejoint le live. */
  guestCount: number;
  guestJoinedCount: number;
  /** Ce compte est invité à ce live. */
  invited: boolean;
  canManage: boolean;
  /** Élève : présence déjà signalée. */
  myStatus?: OnlineLiveAttendanceValue | null;
};

export type OnlineLiveChatRow = {
  id: string;
  body: string;
  createdAt: string;
  user: { id: string; name: string; image: string | null };
  isHost: boolean;
};

export type OnlineLiveRosterRow = {
  studentId: string;
  userId: string | null;
  name: string;
  image: string | null;
  className: string | null;
  status: OnlineLiveAttendanceValue;
  selfReportedAt: string | null;
  markedAt: string | null;
  online: boolean;
  watchedSeconds: number;
  handRaisedAt: string | null;
  canSpeak: boolean;
};

/** Personne proposée à l'invitation. */
export type OnlineLiveInvitee = {
  userId: string;
  role: OnlineLiveGuestRoleValue;
  name: string;
  image: string | null;
  /** Classe de l'élève, fonction du personnel ou enfants du parent. */
  detail: string | null;
  /** Joignable par la messagerie école (WhatsApp / Klambo). */
  hasPhone: boolean;
  /** Joignable par email. */
  hasEmail: boolean;
};

export type OnlineLiveGuestRow = {
  userId: string;
  role: OnlineLiveGuestRoleValue;
  name: string;
  image: string | null;
  notifiedAt: string | null;
  joined: boolean;
  online: boolean;
  watchedSeconds: number;
  handRaisedAt: string | null;
  canSpeak: boolean;
};

export type OnlineLiveMe = {
  /** Élève d'une classe ciblée (feuille de présence) ou invité. */
  as: "student" | "guest";
  /** Présence relevée : élèves des classes uniquement. */
  status: OnlineLiveAttendanceValue | null;
  selfReportedAt: string | null;
  handRaisedAt: string | null;
  canSpeak: boolean;
} | null;

export type OnlineLiveState = {
  id: string;
  title: string;
  kind: OnlineLiveKindValue;
  status: OnlineLiveStatusValue;
  scheduledAt: string;
  startedAt: string | null;
  endedAt: string | null;
  courseName: string | null;
  classes: Array<{ id: string; name: string }>;
  host: { userId: string; name: string; image: string | null };
  chatEnabled: boolean;
  /** Filtre vidéo de la caméra hôte (id de ONLINE_LIVE_VIDEO_FILTERS). */
  videoFilter: string;
  /** Les élèves peuvent demander à monter sur scène. */
  stageRequestsEnabled: boolean;
  /** Élèves et invités actuellement sur scène. */
  onStageCount: number;
  /** Cours lié à une affectation : présence reportable dans le registre. */
  canSyncRegister: boolean;
  registerSyncedAt: string | null;
  onlineCount: number;
  presentCount: number;
  studentCount: number;
  guestCount: number;
  guestJoinedCount: number;
  handsRaised: number;
  messages: OnlineLiveChatRow[];
  me: OnlineLiveMe;
  canManage: boolean;
  /** Enseignant / admin uniquement. */
  roster?: OnlineLiveRosterRow[];
  guests?: OnlineLiveGuestRow[];
};
