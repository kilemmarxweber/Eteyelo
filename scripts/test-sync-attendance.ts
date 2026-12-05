/**
 * Tests d'intégration — pointage hors ligne rejoué par la synchro (phase 2).
 *
 * ⚠️ Écrit dans la base : refuse de tourner si le nom de la base ne finit pas
 * par `_test`. Exemple :
 *   DATABASE_URL=postgresql://…/eteyelo_sync_test pnpm test:sync-attendance
 *
 * Établissement sans créneau → journée du personnel 08:00–16:00 (défaut).
 * Les actions sont rejouées « hier » pour être dans le passé quelle que soit
 * l'heure du test, et dans la fenêtre de 72 h.
 */
import "../src/workers/stub-server-only";

import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test, { after, before } from "node:test";

import { prisma } from "../lib/prisma";
import { runAtTime } from "../lib/sync/clock";
import type { SyncDeviceContext } from "../lib/sync/device-auth";
import { hashDeviceKey, generateDeviceKey } from "../lib/sync/device-key";
import { processPush } from "../lib/sync/handlers";
import { nowLocal, startOfTodayInTimezone } from "../lib/timezone";

const dbUrl = process.env.DATABASE_URL ?? "";
const dbName = (() => {
  try {
    return new URL(dbUrl).pathname.replace(/^\//, "");
  } catch {
    return "";
  }
})();
if (!dbName.endsWith("_test")) {
  console.error(`Refus : base « ${dbName || "?"} » (le nom doit finir par _test).`);
  process.exit(1);
}

const tag = randomUUID().slice(0, 8);
const HERE = { latitude: 0, longitude: 0, accuracy: 5 };
const FAR = { latitude: 5, longitude: 5, accuracy: 5 };

let kiosk: SyncDeviceContext;
let userDevice: SyncDeviceContext;
let p1 = "";
let p2 = "";
let p3 = "";
let p3Matricule = "";

/** Jour d'hier (clé stockée : minuit UTC du jour local) et heure locale de ce jour. */
const yesterday = new Date(startOfTodayInTimezone(new Date()).getTime() - 86_400_000);
function atYesterday(hh: number, mm: number) {
  const zoned = new Date(yesterday.getTime() + (hh * 60 + mm) * 60_000);
  // Instant réel correspondant à hh:mm dans le fuseau de l'application.
  const offsetMin =
    (new Date(zoned.toLocaleString("en-US", { timeZone: "UTC" })).getTime() -
      new Date(
        zoned.toLocaleString("en-US", { timeZone: process.env.APP_TIMEZONE ?? "Africa/Kinshasa" }),
      ).getTime()) /
    60_000;
  return new Date(zoned.getTime() + offsetMin * 60_000);
}

async function seedPersonnel(orgId: string, branchId: string, name: string) {
  const user = await prisma.user.create({
    data: { name, prenom: name, username: `PRS-${tag}-${randomUUID().slice(0, 4)}` },
  });
  const member = await prisma.member.create({
    data: { id: randomUUID(), organizationId: orgId, userId: user.id, role: "personnel", createdAt: new Date() },
  });
  const bm = await prisma.branchMember.create({
    data: { branchId, memberId: member.id, role: "CAISSIER" },
  });
  const personnel = await prisma.personnel.create({ data: { branchMemberId: bm.id } });
  return { user, personnel };
}

function push(device: SyncDeviceContext, mutations: Array<Record<string, unknown>>) {
  return processPush(device, {
    clientSentAt: new Date().toISOString(),
    mutations: mutations.map((m) => ({
      mutationId: randomUUID(),
      ...m,
    })) as never,
  });
}

before(async () => {
  const org = await prisma.organization.create({
    data: { id: randomUUID(), name: `SyncAtt ${tag}`, slug: `syncatt-${tag}`, createdAt: new Date() },
  });
  const branch = await prisma.branch.create({
    data: {
      name: `École ${tag}`,
      latitude: 0,
      longitude: 0,
      attendanceRadius: 100,
      organizationId: org.id,
      typebranch: "PRIMAIRE",
    },
  });
  const a = await seedPersonnel(org.id, branch.id, "Alpha");
  const b = await seedPersonnel(org.id, branch.id, "Bravo");
  const c = await seedPersonnel(org.id, branch.id, "Charlie");
  p1 = a.personnel.id;
  p2 = b.personnel.id;
  p3 = c.personnel.id;
  p3Matricule = c.user.username!;

  const k = await prisma.syncDevice.create({
    data: {
      kind: "KIOSK",
      keyHash: hashDeviceKey(generateDeviceKey()),
      branchId: branch.id,
      organizationId: org.id,
      createdById: a.user.id,
    },
  });
  kiosk = { deviceId: k.id, kind: "KIOSK", branchId: branch.id, organizationId: org.id, userId: null };

  const u = await prisma.syncDevice.create({
    data: {
      kind: "USER",
      keyHash: hashDeviceKey(generateDeviceKey()),
      branchId: branch.id,
      organizationId: org.id,
      userId: a.user.id,
      createdById: a.user.id,
    },
  });
  userDevice = { deviceId: u.id, kind: "USER", branchId: branch.id, organizationId: org.id, userId: a.user.id };
});

after(async () => {
  await prisma.$disconnect();
});

test("horloge de rejeu : nowLocal() suit occurredAt, y compris après un await", async () => {
  const at = atYesterday(7, 30);
  const seen = await runAtTime(at, async () => {
    const first = nowLocal();
    await new Promise((r) => setTimeout(r, 5));
    return [first, nowLocal(), startOfTodayInTimezone()];
  });
  assert.equal(seen[0].getTime(), at.getTime());
  assert.equal(seen[1].getTime(), at.getTime());
  assert.equal(seen[2].getTime(), yesterday.getTime());
  assert.ok(Math.abs(nowLocal().getTime() - Date.now()) < 1000, "hors rejeu : heure réelle");
});

test("arrivée rejouée : statut et heure calculés à l'heure de l'action", async () => {
  const early = atYesterday(7, 30);
  const late = atYesterday(9, 15);
  const [r1, r2] = await push(kiosk, [
    {
      type: "attendance.checkIn",
      occurredAt: early.toISOString(),
      payload: { via: "person", personType: "personnel", personId: p1, coords: HERE },
    },
    {
      type: "attendance.checkIn",
      occurredAt: late.toISOString(),
      payload: { via: "person", personType: "personnel", personId: p2, coords: HERE },
    },
  ]);
  assert.equal(r1.status, "applied", JSON.stringify(r1));
  assert.equal(r2.status, "applied", JSON.stringify(r2));

  const row1 = await prisma.personnelAttendance.findFirstOrThrow({ where: { personnelId: p1 } });
  assert.equal(row1.status, "PRESENT");
  assert.equal(row1.checkIn?.getTime(), early.getTime());
  assert.equal(row1.date.getTime(), yesterday.getTime(), "rangée au jour de l'action");

  const row2 = await prisma.personnelAttendance.findFirstOrThrow({ where: { personnelId: p2 } });
  assert.equal(row2.status, "LATE");
  assert.equal(row2.checkIn?.getTime(), late.getTime());
});

test("rejeu : même mutationId sans effet, nouvelle arrivée = déjà ouverte", async () => {
  const mutationId = randomUUID();
  const body = {
    clientSentAt: new Date().toISOString(),
    mutations: [
      {
        mutationId,
        type: "attendance.checkIn",
        occurredAt: atYesterday(7, 40).toISOString(),
        payload: { via: "person", personType: "personnel", personId: p1, coords: HERE },
      },
    ],
  };
  const [first] = await processPush(kiosk, body);
  const [again] = await processPush(kiosk, body);
  assert.equal(first.status, "applied");
  assert.equal((first.result as { alreadyCheckedIn?: boolean }).alreadyCheckedIn, true);
  assert.equal(again.duplicate, true);
  assert.equal(await prisma.personnelAttendance.count({ where: { personnelId: p1 } }), 1);
  const row = await prisma.personnelAttendance.findFirstOrThrow({ where: { personnelId: p1 } });
  assert.equal(row.checkIn?.getTime(), atYesterday(7, 30).getTime(), "heure d'arrivée inchangée");
});

test("sorties : normale refusée avant 16 h, anticipée acceptée, puis plus rien d'ouvert", async () => {
  const [normal, early, twice] = await push(kiosk, [
    {
      type: "attendance.checkOut",
      occurredAt: atYesterday(12, 0).toISOString(),
      payload: { personType: "personnel", personId: p1, mode: "normal" },
    },
    {
      type: "attendance.checkOut",
      occurredAt: atYesterday(12, 5).toISOString(),
      payload: { personType: "personnel", personId: p1, mode: "early", reasonCode: "MALADIE", reasonNote: "Fièvre" },
    },
    {
      type: "attendance.checkOut",
      occurredAt: atYesterday(12, 10).toISOString(),
      payload: { personType: "personnel", personId: p1, mode: "normal" },
    },
  ]);
  assert.equal(normal.status, "rejected");
  assert.equal(normal.code, "checkout_refused");
  assert.equal(early.status, "applied", JSON.stringify(early));
  assert.equal(twice.status, "rejected");
  assert.equal(twice.code, "no_open_arrival");

  const row = await prisma.personnelAttendance.findFirstOrThrow({ where: { personnelId: p1 } });
  assert.equal(row.earlyExit, true);
  assert.equal(row.status, "EXCUSED");
  assert.equal(row.checkOut?.getTime(), atYesterday(12, 5).getTime());

  const [p2Out] = await push(kiosk, [
    {
      type: "attendance.checkOut",
      occurredAt: atYesterday(16, 30).toISOString(),
      payload: { personType: "personnel", personId: p2, mode: "normal" },
    },
  ]);
  assert.equal(p2Out.status, "applied", JSON.stringify(p2Out));
  const row2 = await prisma.personnelAttendance.findFirstOrThrow({ where: { personnelId: p2 } });
  assert.equal(row2.checkOut?.getTime(), atYesterday(16, 30).getTime());
  assert.equal(row2.earlyExit, false);
});

test("scan : matricule résolu par le serveur, code inconnu refusé, hors zone refusé", async () => {
  const [byCode, unknown, far] = await push(kiosk, [
    {
      type: "attendance.checkIn",
      occurredAt: atYesterday(7, 55).toISOString(),
      payload: { via: "scan", code: p3Matricule, coords: HERE },
    },
    {
      type: "attendance.checkIn",
      occurredAt: atYesterday(7, 56).toISOString(),
      payload: { via: "scan", code: `INCONNU-${tag}`, coords: HERE },
    },
    {
      type: "attendance.checkIn",
      occurredAt: atYesterday(7, 57).toISOString(),
      payload: { via: "person", personType: "personnel", personId: p2, coords: FAR },
    },
  ]);
  assert.equal(byCode.status, "applied", JSON.stringify(byCode));
  assert.equal((byCode.result as { personId?: string }).personId, p3);
  assert.equal(unknown.status, "rejected");
  assert.equal(unknown.code, "person_not_found");
  assert.equal(far.status, "rejected");
  assert.equal(far.code, "checkin_refused");
});

test("garde-fous : réservé aux kiosques, payload validé", async () => {
  const [fromUser] = await push(userDevice, [
    {
      type: "attendance.checkIn",
      occurredAt: atYesterday(8, 0).toISOString(),
      payload: { via: "person", personType: "personnel", personId: p3, coords: HERE },
    },
  ]);
  assert.equal(fromUser.status, "rejected");
  assert.equal(fromUser.code, "device_kind_forbidden");

  const [noReason] = await push(kiosk, [
    {
      type: "attendance.checkOut",
      occurredAt: atYesterday(9, 0).toISOString(),
      payload: { personType: "personnel", personId: p3, mode: "early" },
    },
  ]);
  assert.equal(noReason.status, "rejected");
  assert.equal(noReason.code, "invalid_payload");
});
