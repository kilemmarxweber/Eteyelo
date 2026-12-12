/**
 * Tests d'intégration — invités des cours et réunions en ligne.
 *
 * ⚠️ Écrit dans la base : refuse de tourner si son nom ne finit pas par `_test`
 * (migrations déjà appliquées). Aucun message ne sort de la machine : le mail
 * va à un faux serveur SMTP local, la messagerie à l'inbox Klambo de la base.
 *
 *   DATABASE_URL=postgresql://…/eteyelo_sync_test pnpm test:online-live
 */
import "../src/workers/stub-server-only";

import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { createServer, type AddressInfo } from "node:net";
import test, { after, before } from "node:test";

import { resetMailTransporter } from "../lib/email/mailer";
import { prisma } from "../lib/prisma";
import {
  audienceError,
  guestsError,
  resolveLiveSeat,
  shouldEmailGuest,
} from "../lib/online-live/guest-policy";
import { hasOnlineLiveInvitation } from "../lib/online-live/guests";
import { notifyOnlineLive, notifyOnlineLiveGuests } from "../lib/online-live/notify";
import {
  createOnlineLive,
  getOnlineLiveFormOptions,
  getOnlineLiveState,
  invalidateOnlineLiveState,
  inviteOnlineLiveGuests,
  leaveStage,
  listOnlineLiveInvitees,
  listOnlineLives,
  markAttendance,
  pingOnlineLive,
  postOnlineLiveMessage,
  removeOnlineLiveGuest,
  selfReportPresence,
  setGuestSpeak,
  setHandRaised,
  startOnlineLive,
  type OnlineLiveViewer,
} from "../lib/online-live/service";
import { resetRedisConnection } from "../src/redis/redis";

const dbName = (() => {
  try {
    return new URL(process.env.DATABASE_URL ?? "").pathname.replace(/^\//, "");
  } catch {
    return "";
  }
})();
if (!dbName.endsWith("_test")) {
  console.error(`Refus : base « ${dbName || "?"} » (le nom doit finir par _test).`);
  process.exit(1);
}

// Rien ne sort : ni Redis (file mail du worker), ni SFU, ni vrai SMTP.
process.env.REDIS_URL = "redis://127.0.0.1:1";
process.env.LIVEKIT_URL = "";
process.env.SMTP_HOST = "127.0.0.1";
process.env.SMTP_SECURE = "false";
process.env.SMTP_USER = "ecole@ecole-demo.cd";
process.env.SMTP_PASS = "test";
process.env.KLAMBO_NOTIFY_GAP_MS = "0";

/** Faux serveur SMTP : garde destinataire et contenu de chaque message. */
const mails: Array<{ to: string; data: string }> = [];
const smtp = createServer((socket) => {
  let buffer = "";
  let inData = false;
  let to = "";
  socket.on("error", () => {});
  socket.write("220 test\r\n");
  socket.on("data", (chunk) => {
    buffer += chunk.toString("utf8");
    for (;;) {
      if (inData) {
        const end = buffer.indexOf("\r\n.\r\n");
        if (end < 0) return;
        mails.push({ to, data: buffer.slice(0, end) });
        buffer = buffer.slice(end + 5);
        inData = false;
        socket.write("250 ok\r\n");
        continue;
      }
      const eol = buffer.indexOf("\r\n");
      if (eol < 0) return;
      const line = buffer.slice(0, eol);
      buffer = buffer.slice(eol + 2);
      if (/^EHLO/i.test(line)) socket.write("250-test\r\n250 AUTH PLAIN\r\n");
      else if (/^AUTH/i.test(line)) socket.write("235 ok\r\n");
      else if (/^RCPT TO:/i.test(line)) {
        to = line.replace(/^RCPT TO:\s*<?/i, "").replace(/>.*$/, "");
        socket.write("250 ok\r\n");
      } else if (/^DATA/i.test(line)) {
        inData = true;
        socket.write("354 go\r\n");
      } else if (/^QUIT/i.test(line)) socket.end("221 bye\r\n");
      else socket.write("250 ok\r\n");
    }
  });
});

async function waitForMails(count: number) {
  for (let i = 0; i < 100 && mails.length < count; i += 1) {
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  // Laisse passer un éventuel envoi en trop.
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mails.map((m) => m.to).sort();
}

const tag = randomUUID().slice(0, 6);
const mail = (who: string) => `${who}.${tag}@ecole-demo.cd`;
let phoneSeq = Math.floor(Math.random() * 900_000) + 100_000;
const phone = () => `+243810${String((phoneSeq += 1)).padStart(6, "0")}`;

type Role = "TEACHER" | "CAISSIER" | "DIRECTOR" | "STUDENT" | "PARENT";
const org = { id: randomUUID(), branchId: "", otherBranchId: "", yearId: "" };

async function person(
  name: string,
  orgRole: string,
  branchRole: Role,
  options: { branchId?: string; email?: boolean; phone?: boolean } = {},
) {
  const user = await prisma.user.create({
    data: {
      name,
      prenom: "P",
      username: `${name}-${tag}`.toLowerCase(),
      email: options.email === false ? null : mail(name.toLowerCase()),
      telephone: options.phone === false ? null : phone(),
      statusUser: true,
    },
  });
  const member = await prisma.member.create({
    data: {
      id: randomUUID(),
      organizationId: org.id,
      userId: user.id,
      role: orgRole,
      createdAt: new Date(),
    },
  });
  const branchMember = await prisma.branchMember.create({
    data: {
      branchId: options.branchId ?? org.branchId,
      memberId: member.id,
      role: branchRole,
    },
  });
  return { userId: user.id, branchMemberId: branchMember.id };
}

const ids: Record<string, string> = {};
let director: OnlineLiveViewer;
let host: OnlineLiveViewer;
let guestTeacher: OnlineLiveViewer;
let otherTeacher: OnlineLiveViewer;
let cashier: OnlineLiveViewer;
let classStudent: OnlineLiveViewer;
let outsideStudent: OnlineLiveViewer;

function viewer(userId: string, extra: Partial<OnlineLiveViewer>): OnlineLiveViewer {
  return {
    userId,
    organizationId: org.id,
    branchId: org.branchId,
    isAdmin: false,
    mode: "manage",
    teacherId: null,
    student: null,
    ...extra,
  };
}

async function newTeacher(name: string, branchId?: string) {
  const p = await person(name, "teacher", "TEACHER", { branchId });
  const teacher = await prisma.teacher.create({
    data: { branchMemberId: p.branchMemberId },
  });
  return { userId: p.userId, teacherId: teacher.id };
}

async function newStudent(name: string, classeId: string, parentName: string) {
  const parentUser = await person(parentName, "parent", "PARENT");
  const parent = await prisma.parent.create({
    data: { branchMemberId: parentUser.branchMemberId },
  });
  const p = await person(name, "student", "STUDENT");
  const student = await prisma.student.create({
    data: { branchMemberId: p.branchMemberId, parentId: parent.id },
  });
  await prisma.classEnrollment.create({
    data: {
      branchId: org.branchId,
      schoolYearId: org.yearId,
      classeId,
      studentId: student.id,
      statusEnrollment: true,
    },
  });
  ids[parentName] = parentUser.userId;
  return viewer(p.userId, {
    mode: "student",
    student: { id: student.id, classId: classeId },
  });
}

const rejects = (promise: Promise<unknown>, pattern: RegExp, status?: number) =>
  assert.rejects(promise, (error: Error & { status?: number }) => {
    assert.match(error.message, pattern);
    if (status) assert.equal(error.status, status);
    return true;
  });

const meetingInput = (
  guests: Array<{ userId: string; role: "TEACHER" | "STAFF" | "STUDENT" | "PARENT" }>,
) => ({
  title: "Conseil de classe",
  kind: "MEETING" as const,
  classIds: [],
  scheduledAt: new Date(Date.now() + 3600_000),
  guests,
});

before(async () => {
  await new Promise<void>((resolve) => smtp.listen(0, "127.0.0.1", resolve));
  process.env.SMTP_PORT = String((smtp.address() as AddressInfo).port);

  await prisma.organization.create({
    data: {
      id: org.id,
      name: `École Live ${tag}`,
      slug: `ecole-live-${tag}`,
      createdAt: new Date(),
      whatsappProvider: "inbox",
    },
  });
  const branch = (name: string) =>
    prisma.branch.create({
      data: {
        name,
        latitude: 0,
        longitude: 0,
        organizationId: org.id,
        typebranch: "PRIMAIRE",
      },
    });
  org.branchId = (await branch("Campus A")).id;
  org.otherBranchId = (await branch("Campus B")).id;
  org.yearId = (
    await prisma.schoolYear.create({
      data: {
        nameYear: "2026-2027",
        startYear: new Date("2026-09-01"),
        endYear: new Date("2027-07-01"),
        isCurrentYear: true,
        branchId: org.branchId,
      },
    })
  ).id;
  const classe = (name: string) =>
    prisma.classe.create({
      data: { codeClasse: name, nameClasse: name, branchId: org.branchId },
    });
  ids.classA = (await classe("5e A")).id;
  ids.classB = (await classe("6e B")).id;
  ids.course = (
    await prisma.cours.create({
      data: { codeCours: "MATH", nameCours: "Mathématiques", branchId: org.branchId },
    })
  ).id;

  const d = await person("Directrice", "directeur", "DIRECTOR");
  director = viewer(d.userId, { isAdmin: true });
  const t1 = await newTeacher("Hote");
  host = viewer(t1.userId, { teacherId: t1.teacherId });
  const t2 = await newTeacher("Collegue");
  guestTeacher = viewer(t2.userId, { teacherId: t2.teacherId });
  const t3 = await newTeacher("Tiers");
  otherTeacher = viewer(t3.userId, { teacherId: t3.teacherId });
  ids.foreignTeacher = (await newTeacher("Ailleurs", org.otherBranchId)).userId;

  const c = await person("Caissiere", "caissier", "CAISSIER");
  await prisma.personnel.create({ data: { branchMemberId: c.branchMemberId } });
  cashier = viewer(c.userId, {});
  const gone = await person("Parti", "caissier", "CAISSIER");
  await prisma.personnel.create({
    data: { branchMemberId: gone.branchMemberId, isActive: false },
  });
  ids.goneStaff = gone.userId;

  await prisma.teaching.create({
    data: {
      teacherId: t1.teacherId,
      classeId: ids.classA,
      coursId: ids.course,
      schoolYearId: org.yearId,
      branchId: org.branchId,
      statusTeaching: true,
    },
  });
  classStudent = await newStudent("Eleve1", ids.classA, "Parent1");
  outsideStudent = await newStudent("Eleve2", ids.classB, "Parent2");
});

after(async () => {
  await prisma.organization.delete({ where: { id: org.id } }).catch(() => {});
  resetMailTransporter();
  resetRedisConnection();
  smtp.close();
  await prisma.$disconnect();
});

test("règles : public d'un live, place sur le live, envoi du mail", () => {
  const teacher = { userId: "t", role: "TEACHER" as const };
  const staff = { userId: "s", role: "STAFF" as const };
  assert.match(audienceError({ kind: "COURSE", classCount: 0, guests: [teacher] })!, /classe/);
  assert.match(audienceError({ kind: "MEETING", classCount: 0, guests: [] })!, /inviter/);
  assert.equal(audienceError({ kind: "MEETING", classCount: 0, guests: [staff] }), null);
  assert.match(guestsError("COURSE", [teacher, staff])!, /enseignants/);

  const seat = { userId: "u", liveClassIds: ["A"], guestUserIds: ["u"] };
  assert.equal(resolveLiveSeat({ ...seat, studentClassId: "A" }), "student");
  assert.equal(resolveLiveSeat({ ...seat, studentClassId: "B" }), "guest");
  assert.equal(resolveLiveSeat({ ...seat, studentClassId: null, guestUserIds: [] }), null);

  assert.equal(shouldEmailGuest({ phase: "started", alreadyNotified: true, hasPhone: true }), false);
  assert.equal(shouldEmailGuest({ phase: "started", alreadyNotified: true, hasPhone: false }), true);
  assert.equal(shouldEmailGuest({ phase: "started", alreadyNotified: false, hasPhone: true }), true);
});

test("sélecteur : branche et comptes actifs seulement, élèves limités aux classes de l'enseignant", async () => {
  const teachers = (await listOnlineLiveInvitees(director, "TEACHER")).items;
  assert.deepEqual(
    teachers.map((t) => t.userId).sort(),
    [host.userId, guestTeacher.userId, otherTeacher.userId].sort(),
  );
  assert.ok(!JSON.stringify(teachers).includes("ecole-demo.cd"), "aucune adresse exposée");

  const staff = (await listOnlineLiveInvitees(host, "STAFF")).items.map((s) => s.userId);
  assert.ok(staff.includes(cashier.userId) && staff.includes(director.userId));
  assert.ok(!staff.includes(ids.goneStaff), "personnel inactif exclu");

  assert.equal((await listOnlineLiveInvitees(director, "STUDENT")).items.length, 2);
  const own = (await listOnlineLiveInvitees(host, "STUDENT")).items;
  assert.deepEqual(own.map((s) => s.userId), [classStudent.userId]);
  assert.equal(own[0].detail, "5e A");
  assert.equal((await listOnlineLiveInvitees(director, "TEACHER", "colleg")).items.length, 1);

  await rejects(listOnlineLiveInvitees(cashier, "TEACHER"), /enseignants/, 403);
  await rejects(listOnlineLiveInvitees(classStudent, "TEACHER"), /enseignants/, 403);
  assert.equal(await getOnlineLiveFormOptions(cashier), null, "un invité ne programme pas");
});

test("cours : un enseignant invité suit sans gérer, les autres restent dehors", async () => {
  const input = {
    title: "Les fractions",
    kind: "COURSE" as const,
    courseId: ids.course,
    classIds: [ids.classA],
    scheduledAt: new Date(),
  };
  const teacherGuest = { userId: guestTeacher.userId, role: "TEACHER" as const };
  await rejects(
    createOnlineLive(host, { ...input, guests: [{ userId: cashier.userId, role: "STAFF" }] }),
    /enseignants invités/,
  );
  await rejects(
    createOnlineLive(host, { ...input, guests: [{ userId: ids.foreignTeacher, role: "TEACHER" }] }),
    /ne peut pas être invitée/,
  );

  const { id } = await createOnlineLive(host, {
    ...input,
    // L'organisateur s'est coché lui-même : ignoré.
    guests: [teacherGuest, { userId: host.userId, role: "TEACHER" }],
  });
  ids.courseLive = id;
  assert.equal(await prisma.onlineLiveGuest.count({ where: { liveId: id } }), 1);

  const state = await getOnlineLiveState(guestTeacher, id);
  assert.equal(state.canManage, false);
  assert.equal(state.me?.as, "guest");
  assert.equal(state.roster, undefined, "pas d'accès à la feuille de présence");
  assert.equal(state.guests, undefined);

  await rejects(startOnlineLive(guestTeacher, id), /enseignant du live/, 403);
  await rejects(markAttendance(guestTeacher, id, [classStudent.student!.id], "PRESENT"), /enseignant du live/, 403);
  await rejects(
    inviteOnlineLiveGuests(guestTeacher, id, [{ userId: otherTeacher.userId, role: "TEACHER" }]),
    /enseignant du live/,
    403,
  );
  await rejects(getOnlineLiveState(otherTeacher, id), /ne vous concerne pas/, 403);

  const listed = (await listOnlineLives(guestTeacher)).find((l) => l.id === id);
  assert.equal(listed?.invited, true);
  assert.equal(listed?.canManage, false);
  assert.equal((await listOnlineLives(otherTeacher)).length, 0);

  await startOnlineLive(host, id);
  invalidateOnlineLiveState(id);
  await postOnlineLiveMessage(guestTeacher, id, "Bonjour");
  // Le registre officiel ne connaît que la classe.
  const attendance = await prisma.onlineLiveAttendance.findMany({ where: { liveId: id } });
  assert.deepEqual(attendance.map((a) => a.studentId), [classStudent.student!.id]);
});

test("réunion sans classe : personnel et élève invités, présence, main levée, parole", async () => {
  await rejects(createOnlineLive(director, meetingInput([])), /inviter/);
  await rejects(
    createOnlineLive(director, meetingInput([{ userId: director.userId, role: "STAFF" }])),
    /autre personne/,
  );
  await rejects(
    createOnlineLive(host, meetingInput([{ userId: outsideStudent.userId, role: "STUDENT" }])),
    /ne peut pas être invitée/,
  );
  await rejects(
    createOnlineLive(director, meetingInput([{ userId: cashier.userId, role: "TEACHER" }])),
    /ne peut pas être invitée/,
  );

  const { id } = await createOnlineLive(
    director,
    meetingInput([
      { userId: cashier.userId, role: "STAFF" },
      { userId: outsideStudent.userId, role: "STUDENT" },
    ]),
  );
  ids.meeting = id;
  const who = { userId: cashier.userId, branchId: org.branchId };
  assert.equal(await hasOnlineLiveInvitation({ ...who, upcomingOnly: true }), true);
  assert.equal(await hasOnlineLiveInvitation({ ...who, branchId: org.otherBranchId }), false);
  assert.deepEqual((await listOnlineLives(outsideStudent)).map((l) => l.id), [id]);
  await rejects(getOnlineLiveState(classStudent, id), /ne vous concerne pas/, 403);

  await rejects(setHandRaised(cashier, id, true), /pas en cours/);
  await startOnlineLive(director, id);
  invalidateOnlineLiveState(id);
  await pingOnlineLive(cashier, id);
  await setHandRaised(cashier, id, true);
  await rejects(selfReportPresence(outsideStudent, id), /élèves de la classe/, 403);
  assert.equal(await prisma.onlineLiveAttendance.count({ where: { liveId: id } }), 0);

  invalidateOnlineLiveState(id);
  const state = await getOnlineLiveState(director, id);
  assert.equal(state.guestCount, 2);
  assert.equal(state.guestJoinedCount, 1);
  assert.equal(state.onlineCount, 1);
  assert.equal(state.guests?.[0].userId, cashier.userId, "main levée en premier");
  assert.ok(state.guests?.[0].handRaisedAt && state.guests[0].online);

  await rejects(setGuestSpeak(cashier, id, cashier.userId, true), /enseignant du live/, 403);
  await setGuestSpeak(director, id, cashier.userId, true);
  invalidateOnlineLiveState(id);
  const mine = (await getOnlineLiveState(cashier, id)).me;
  assert.equal(mine?.canSpeak, true);
  assert.equal(mine?.handRaisedAt, null);
  await leaveStage(cashier, id);
  const row = await prisma.onlineLiveGuest.findFirstOrThrow({
    where: { liveId: id, userId: cashier.userId },
  });
  assert.equal(row.canSpeak, false);
});

test("scène pleine : élèves et invités comptent ensemble", async () => {
  const extra = await Promise.all(
    Array.from({ length: 6 }, (_, i) => newTeacher(`Scene${i}`)),
  );
  await inviteOnlineLiveGuests(
    director,
    ids.meeting,
    extra.map((t) => ({ userId: t.userId, role: "TEACHER" as const })),
  );
  for (const t of extra) await setGuestSpeak(director, ids.meeting, t.userId, true);
  await rejects(setGuestSpeak(director, ids.meeting, cashier.userId, true), /Scène pleine/);
});

test("envois : mail et messagerie Klambo, une seule invitation par mail", async () => {
  const { id } = await createOnlineLive(
    director,
    meetingInput([
      { userId: guestTeacher.userId, role: "TEACHER" },
      { userId: cashier.userId, role: "STAFF" },
      { userId: outsideStudent.userId, role: "STUDENT" },
    ]),
  );
  mails.length = 0;
  await notifyOnlineLive(id, "scheduled");
  assert.deepEqual(
    await waitForMails(3),
    [mail("caissiere"), mail("collegue"), mail("eleve2")].sort(),
  );
  assert.match(mails[0].data, /\/live\/c[a-z0-9]+/);

  const received = async (userId: string) =>
    prisma.message.count({
      where: {
        body: { contains: "Conseil de classe" },
        conversation: { participants: { some: { userId } } },
      },
    });
  assert.equal(await received(guestTeacher.userId), 1);
  assert.equal(await received(cashier.userId), 1);
  assert.equal(await received(ids.Parent2), 1, "parent de l'élève invité");
  assert.equal(await received(ids.Parent1), 0, "parent d'un élève non invité");

  // Démarrage : rappel par la messagerie, pas de second mail.
  mails.length = 0;
  await startOnlineLive(director, id);
  await notifyOnlineLive(id, "started");
  assert.deepEqual(await waitForMails(1), []);
  assert.equal(await received(cashier.userId), 2);

  // Ajout en cours de réunion : seul le nouveau est prévenu.
  const added = await inviteOnlineLiveGuests(director, id, [
    { userId: otherTeacher.userId, role: "TEACHER" },
    { userId: cashier.userId, role: "STAFF" },
  ]);
  assert.deepEqual(added, { userIds: [otherTeacher.userId], phase: "started" });
  await notifyOnlineLiveGuests(id, added.phase, added.userIds);
  assert.deepEqual(await waitForMails(1), [mail("tiers")]);
  assert.equal(await received(cashier.userId), 2);
});

test("parents : réunion seulement, parents des classes de l'enseignant, sans doublon", async () => {
  const parentGuest = { userId: "p", role: "PARENT" as const };
  assert.match(guestsError("COURSE", [parentGuest])!, /parents/);
  assert.equal(guestsError("MEETING", [parentGuest]), null);

  // Sélecteur : tous les parents (direction), ceux de ses classes (enseignant).
  const all = (await listOnlineLiveInvitees(director, "PARENT")).items;
  assert.deepEqual(all.map((p) => p.userId).sort(), [ids.Parent1, ids.Parent2].sort());
  const own = (await listOnlineLiveInvitees(host, "PARENT")).items;
  assert.deepEqual(own.map((p) => p.userId), [ids.Parent1]);
  assert.match(own[0].detail ?? "", /^Parent de .*Eleve1 \(5e A\)$/);
  // Recherche par classe ou par enfant (inviter les parents d'une classe).
  const search = async (role: "PARENT" | "STUDENT", q: string) =>
    (await listOnlineLiveInvitees(director, role, q)).items.map((p) => p.userId);
  assert.deepEqual(await search("PARENT", "6e B"), [ids.Parent2]);
  assert.deepEqual(await search("PARENT", "eleve1"), [ids.Parent1]);
  assert.deepEqual(await search("STUDENT", "6e B"), [outsideStudent.userId]);

  await rejects(
    createOnlineLive(host, meetingInput([{ userId: ids.Parent2, role: "PARENT" }])),
    /ne peut pas être invitée/,
  );

  const { id } = await createOnlineLive(director, {
    ...meetingInput([
      { userId: ids.Parent2, role: "PARENT" },
      { userId: outsideStudent.userId, role: "STUDENT" },
    ]),
    title: "Réunion des parents",
  });

  // Le parent invité entre comme invité (vue « personnel invité »).
  const parent = viewer(ids.Parent2, {});
  assert.equal(
    await hasOnlineLiveInvitation({ userId: ids.Parent2, branchId: org.branchId, upcomingOnly: true }),
    true,
  );
  assert.ok((await listOnlineLives(parent)).some((l) => l.id === id && l.invited));
  assert.equal((await getOnlineLiveState(parent, id)).me?.as, "guest");

  // Mail aux deux ; messagerie : une seule carte pour le parent, pas en plus
  // « votre enfant est invité ».
  mails.length = 0;
  await notifyOnlineLive(id, "scheduled");
  assert.deepEqual(await waitForMails(2), [mail("eleve2"), mail("parent2")].sort());
  const cards = await prisma.message.count({
    where: {
      body: { contains: "Réunion des parents" },
      conversation: { participants: { some: { userId: ids.Parent2 } } },
    },
  });
  assert.equal(cards, 1);
});

test("canaux indépendants : mail seul quand la messagerie est coupée pour ce flux", async () => {
  await prisma.organization.update({
    where: { id: org.id },
    data: { notificationChannels: { liveCourse: { email: true, whatsapp: false } } },
  });
  const before = await prisma.message.count();
  const { id } = await createOnlineLive(
    director,
    meetingInput([{ userId: cashier.userId, role: "STAFF" }]),
  );
  mails.length = 0;
  await notifyOnlineLive(id, "scheduled");
  assert.deepEqual(await waitForMails(1), [mail("caissiere")]);
  assert.equal(await prisma.message.count(), before);
  ids.lastGuest = id;
});

test("retrait : l'accès tombe tout de suite, une réunion garde au moins un invité", async () => {
  await rejects(
    removeOnlineLiveGuest(director, ids.lastGuest, cashier.userId),
    /dernier invité/,
  );
  await getOnlineLiveState(cashier, ids.meeting);
  await removeOnlineLiveGuest(director, ids.meeting, cashier.userId);
  invalidateOnlineLiveState(ids.meeting);
  await rejects(getOnlineLiveState(cashier, ids.meeting), /invitation a été retirée/, 403);
});
