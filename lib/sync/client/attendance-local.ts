import type { OutboxRow, SyncDatabase } from "@/lib/sync/client/db";

/**
 * Vue locale du pointage pour le kiosque hors ligne : annuaire, résolution
 * d'un code scanné et état du jour d'une personne (données synchronisées +
 * actions encore en file d'attente).
 */

export type LocalPersonType = "student" | "teacher" | "personnel";

export type LocalPerson = {
  personType: LocalPersonType;
  id: string;
  name: string;
  matricule: string;
  image: string | null;
};

export type LocalDayState =
  | { kind: "none" }
  | { kind: "open"; since: string; pending: boolean }
  | { kind: "closed"; at: string; pending: boolean };

const PERSON_ENTITIES: Record<LocalPersonType, string> = {
  student: "student",
  teacher: "teacher",
  personnel: "personnel",
};

const ATTENDANCE: Record<LocalPersonType, { entity: string; key: string }> = {
  student: { entity: "studentAttendance", key: "studentId" },
  teacher: { entity: "teacherAttendance", key: "teacherId" },
  personnel: { entity: "personnelAttendance", key: "personnelId" },
};

function str(v: unknown) {
  return typeof v === "string" ? v : "";
}

export function personDisplayName(data: Record<string, unknown>) {
  return (
    [str(data.name), str(data.postnom), str(data.prenom)]
      .filter(Boolean)
      .join(" ")
      .trim() || str(data.matricule)
  );
}

export async function listLocalPeople(db: SyncDatabase): Promise<LocalPerson[]> {
  const out: LocalPerson[] = [];
  for (const personType of Object.keys(PERSON_ENTITIES) as LocalPersonType[]) {
    const rows = await db.records.where("entity").equals(PERSON_ENTITIES[personType]).toArray();
    for (const row of rows) {
      if (row.data.isActive === false) continue;
      out.push({
        personType,
        id: row.id,
        name: personDisplayName(row.data),
        matricule: str(row.data.matricule),
        image: (row.data.image as string | null) ?? null,
      });
    }
  }
  return out.sort((a, b) => a.name.localeCompare(b.name, "fr"));
}

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

export function searchLocalPeople(people: LocalPerson[], query: string, limit = 20) {
  const q = normalize(query);
  if (q.length < 2) return [];
  const terms = q.split(/\s+/);
  return people
    .filter((p) => {
      const hay = normalize(`${p.name} ${p.matricule}`);
      return terms.every((t) => hay.includes(t));
    })
    .slice(0, limit);
}

/**
 * Même ordre de résolution que le serveur (parseScanCode / resolvePersonFromScan) :
 * id explicite (QR JSON), puis matricule, puis suffixe d'id unique.
 * null = inconnu localement : la commande part quand même, le serveur tranchera.
 */
export function resolveLocalCode(people: LocalPerson[], raw: string): LocalPerson | null {
  const value = raw.trim();
  if (!value) return null;

  let target: LocalPersonType | "any" = "any";
  let entityId: string | undefined;
  let matricule: string | undefined = value;
  let idSuffix: string | undefined;

  if (value.startsWith("{")) {
    try {
      const p = JSON.parse(value) as Record<string, string | undefined>;
      const type = (p.type ?? "").toLowerCase();
      matricule = p.matricule;
      if (p.teacherId || type.includes("teacher")) {
        target = "teacher";
        entityId = p.teacherId;
      } else if (p.personnelId || type.includes("personnel")) {
        target = "personnel";
        entityId = p.personnelId;
      } else if (p.studentId || type.includes("student")) {
        target = "student";
        entityId = p.studentId;
      }
    } catch {
      // code brut
    }
  } else {
    const prefix = value.slice(0, 4).toUpperCase();
    const byPrefix: Record<string, LocalPersonType> = {
      "ENS-": "teacher",
      "PRS-": "personnel",
      "ELV-": "student",
    };
    if (byPrefix[prefix]) {
      target = byPrefix[prefix];
      idSuffix = value.split("-")[1]?.toLowerCase();
    }
  }

  const types: LocalPersonType[] =
    target === "any" ? ["student", "teacher", "personnel"] : [target];

  for (const type of types) {
    const pool = people.filter((p) => p.personType === type);
    if (entityId) {
      const hit = pool.find((p) => p.id === entityId);
      if (hit) return hit;
      continue;
    }
    if (matricule) {
      const m = matricule.toLowerCase();
      const hit = pool.find((p) => p.matricule.toLowerCase() === m);
      if (hit) return hit;
    }
    if (idSuffix) {
      const hits = pool.filter((p) => p.id.toLowerCase().endsWith(idSuffix!));
      if (hits.length === 1) return hits[0];
    }
  }
  return null;
}

function isSameLocalDay(iso: string, ref: Date) {
  const d = new Date(iso);
  return (
    d.getFullYear() === ref.getFullYear() &&
    d.getMonth() === ref.getMonth() &&
    d.getDate() === ref.getDate()
  );
}

/** Commandes encore en attente qui visent cette personne aujourd'hui. */
function pendingFor(outbox: OutboxRow[], person: LocalPerson, now: Date) {
  return outbox.filter(
    (r) =>
      r.state === "pending" &&
      r.local?.personType === person.personType &&
      r.local?.personId === person.id &&
      isSameLocalDay(r.occurredAt, now),
  );
}

export async function localDayState(
  db: SyncDatabase,
  person: LocalPerson,
  now = new Date(),
): Promise<LocalDayState> {
  const { entity, key } = ATTENDANCE[person.personType];
  const rows = await db.records
    .where("entity")
    .equals(entity)
    .filter((r) => r.data[key] === person.id && typeof r.data.checkIn === "string")
    .toArray();

  let state: LocalDayState = { kind: "none" };
  const today = rows
    .map((r) => r.data)
    .filter((d) => isSameLocalDay(d.checkIn as string, now))
    .sort((a, b) => String(a.checkIn).localeCompare(String(b.checkIn)));
  for (const d of today) {
    state =
      d.checkOut || d.earlyExit
        ? { kind: "closed", at: String(d.checkOut ?? d.checkIn), pending: false }
        : { kind: "open", since: String(d.checkIn), pending: false };
  }

  const outbox = await db.outbox.where("state").equals("pending").toArray();
  for (const r of pendingFor(outbox, person, now).sort((a, b) => (a.seq ?? 0) - (b.seq ?? 0))) {
    if (r.type === "attendance.checkIn" && state.kind === "none") {
      state = { kind: "open", since: r.occurredAt, pending: true };
    } else if (r.type === "attendance.checkOut" && state.kind === "open") {
      state = { kind: "closed", at: r.occurredAt, pending: true };
    }
  }
  return state;
}
