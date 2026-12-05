/**
 * Tests d'intégration — fondations de la synchro hors ligne (phase 1).
 *
 * ⚠️ Écrit dans la base : refuse de tourner si le nom de la base ne finit pas
 * par `_test`. Exemple :
 *   DATABASE_URL=postgresql://…/eteyelo_sync_test pnpm prisma migrate deploy
 *   DATABASE_URL=postgresql://…/eteyelo_sync_test pnpm test:sync-foundation
 */
import "../src/workers/stub-server-only";

import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test, { after, before } from "node:test";
import { Client } from "pg";

import { prisma } from "../lib/prisma";
import { bootstrapPage, bootstrapStart, pullChanges } from "../lib/sync/changes";
import { authenticateSyncRequest, type SyncDeviceContext } from "../lib/sync/device-auth";
import { generateDeviceKey, hashDeviceKey } from "../lib/sync/device-key";
import { cursorToString, parseCursor, SyncHttpError, type SyncCursor } from "../lib/sync/http";
import { purgeSyncJournals } from "../lib/sync/maintenance";
import {
  processPush,
  registerSyncHandler,
  unregisterSyncHandler,
} from "../lib/sync/mutations";
import { z } from "zod";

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
let branchId = "";
let otherBranchId = "";
let studentId = "";
let studentUserId = "";
let classeId = "";
let device: SyncDeviceContext;
let deviceKey = "";
let deviceId = "";

async function seedPerson(orgId: string, bId: string, role: "STUDENT" | "PARENT", name: string) {
  const user = await prisma.user.create({
    data: { name, prenom: name, username: `${role}-${tag}-${randomUUID().slice(0, 4)}` },
  });
  const member = await prisma.member.create({
    data: { id: randomUUID(), organizationId: orgId, userId: user.id, role: role.toLowerCase(), createdAt: new Date() },
  });
  const bm = await prisma.branchMember.create({
    data: { branchId: bId, memberId: member.id, role },
  });
  return { user, bm };
}

async function pullAll(cursor: SyncCursor, limit?: number) {
  const all: Awaited<ReturnType<typeof pullChanges>>["changes"] = [];
  let current = cursor;
  for (let i = 0; i < 100; i++) {
    const page = await pullChanges({ branchId, cursor: current, limit });
    all.push(...page.changes);
    current = page.nextCursor;
    if (!page.hasMore) break;
  }
  return { changes: all, cursor: current };
}

before(async () => {
  const org = await prisma.organization.create({
    data: { id: randomUUID(), name: `Sync ${tag}`, slug: `sync-${tag}`, createdAt: new Date() },
  });
  const branch = await prisma.branch.create({
    data: { name: `École ${tag}`, latitude: 0, longitude: 0, organizationId: org.id, typebranch: "PRIMAIRE" },
  });
  const other = await prisma.branch.create({
    data: { name: `Autre ${tag}`, latitude: 0, longitude: 0, organizationId: org.id, typebranch: "PRIMAIRE" },
  });
  branchId = branch.id;
  otherBranchId = other.id;

  const parent = await seedPerson(org.id, branchId, "PARENT", "Parent");
  const parentRow = await prisma.parent.create({ data: { branchMemberId: parent.bm.id } });
  const student = await seedPerson(org.id, branchId, "STUDENT", "Eleve");
  const studentRow = await prisma.student.create({
    data: { branchMemberId: student.bm.id, parentId: parentRow.id },
  });
  studentId = studentRow.id;
  studentUserId = student.user.id;

  const classe = await prisma.classe.create({
    data: { branchId, codeClasse: `C1-${tag}`, nameClasse: `1ère A ${tag}` },
  });
  classeId = classe.id;

  deviceKey = generateDeviceKey();
  const created = await prisma.syncDevice.create({
    data: {
      kind: "KIOSK",
      keyHash: hashDeviceKey(deviceKey),
      branchId,
      organizationId: org.id,
      createdById: student.user.id,
      label: "Kiosque test",
    },
  });
  deviceId = created.id;
  device = { deviceId, kind: "KIOSK", branchId, organizationId: org.id, userId: null };
});

after(async () => {
  await prisma.$disconnect();
});

test("curseur : sérialisation aller-retour et rejet des valeurs invalides", () => {
  const c = { txid: BigInt(42), id: BigInt(7) };
  assert.deepEqual(parseCursor(cursorToString(c)), c);
  assert.throws(() => parseCursor(null), SyncHttpError);
  assert.throws(() => parseCursor("12"), SyncHttpError);
  assert.throws(() => parseCursor("a.b"), SyncHttpError);
});

test("bootstrap : la classe et l'élève sont servis, projection sans champ sensible", async () => {
  const start = await bootstrapStart();
  assert.ok(start.entities.includes("classe"));

  const classes = await bootstrapPage({ branchId, entity: "classe", after: null });
  assert.ok(classes.rows.some((r) => r.id === classeId));

  const students = await bootstrapPage({ branchId, entity: "student", after: null });
  const s = students.rows.find((r) => r.id === studentId);
  assert.ok(s, "élève présent");
  assert.equal(s.prenom, "Eleve");
  assert.equal(s.branchId, branchId);
  assert.equal("allergies" in s, false, "champ médical non exposé");

  // Rien de ce qui précède le curseur de départ ne revient au pull.
  const pulled = await pullAll(start.cursor);
  assert.equal(pulled.changes.filter((c) => c.id === classeId).length, 0);

  await assert.rejects(
    () => bootstrapPage({ branchId, entity: "user", after: null }),
    SyncHttpError,
  );
});

test("triggers : mise à jour, suppression, fan-out du nom, isolation des branches", async () => {
  const { cursor } = await bootstrapStart();

  await prisma.classe.update({ where: { id: classeId }, data: { nameClasse: `1ère B ${tag}` } });
  const gone = await prisma.classe.create({
    data: { branchId, codeClasse: `TMP-${tag}`, nameClasse: `Temp ${tag}` },
  });
  await prisma.classe.delete({ where: { id: gone.id } });
  await prisma.user.update({ where: { id: studentUserId }, data: { prenom: "Elève renommé" } });
  await prisma.classe.create({
    data: { branchId: otherBranchId, codeClasse: `X-${tag}`, nameClasse: `Autre ${tag}` },
  });

  const { changes } = await pullAll(cursor);

  const updated = changes.find((c) => c.entity === "classe" && c.id === classeId);
  assert.ok(updated && updated.op === "upsert");
  assert.equal(updated.data.nameClasse, `1ère B ${tag}`);

  // Créée puis supprimée dans la fenêtre : seul le dernier état (delete) est servi.
  const deleted = changes.filter((c) => c.id === gone.id);
  assert.equal(deleted.length, 1);
  assert.equal(deleted[0].op, "delete");

  const renamed = changes.find((c) => c.entity === "student" && c.id === studentId);
  assert.ok(renamed && renamed.op === "upsert", "fan-out user → student");
  assert.equal(renamed.data.prenom, "Elève renommé");

  assert.equal(
    changes.some((c) => c.op === "upsert" && c.data.branchId === otherBranchId),
    false,
    "aucune donnée d'une autre branche",
  );
});

test("xmin : une transaction en cours n'est jamais sautée par le curseur", async () => {
  const { cursor } = await bootstrapStart();
  const slowId = `slow-${randomUUID()}`;

  const slow = new Client({ connectionString: dbUrl });
  await slow.connect();
  try {
    await slow.query("BEGIN");
    // Réserve un id SyncChange ANTÉRIEUR, sans valider.
    await slow.query(
      `INSERT INTO "Classe" ("id", "branchId", "codeClasse", "nameClasse", "updatedAt")
       VALUES ($1, $2, $3, $4, NOW())`,
      [slowId, branchId, `SLOW-${tag}`, `Lente ${tag}`],
    );

    // Une autre transaction valide APRÈS, avec un id plus grand.
    await prisma.classe.update({ where: { id: classeId }, data: { level: "1" } });

    const first = await pullChanges({ branchId, cursor });
    assert.equal(
      first.changes.some((c) => c.id === classeId),
      false,
      "le changement validé derrière une transaction ouverte est retenu",
    );

    await slow.query("COMMIT");

    const { changes } = await pullAll(first.nextCursor);
    assert.ok(changes.some((c) => c.id === slowId && c.op === "upsert"), "ligne lente reçue");
    assert.ok(changes.some((c) => c.id === classeId && c.op === "upsert"), "ligne rapide reçue");
  } finally {
    await slow.end().catch(() => undefined);
  }
});

test("pull paginé : hasMore jusqu'à épuisement, sans perte", async () => {
  const { cursor } = await bootstrapStart();
  const ids: string[] = [];
  for (let i = 0; i < 5; i++) {
    const c = await prisma.classe.create({
      data: { branchId, codeClasse: `P${i}-${tag}`, nameClasse: `Page ${i} ${tag}` },
    });
    ids.push(c.id);
  }
  const first = await pullChanges({ branchId, cursor, limit: 2 });
  assert.equal(first.hasMore, true);
  const { changes } = await pullAll(cursor, 2);
  for (const id of ids) assert.ok(changes.some((c) => c.id === id), `classe ${id}`);
});

test("push : idempotence, refus, horloge, reprise après erreur", async () => {
  let applied = 0;
  registerSyncHandler("test.echo", {
    schema: z.object({ value: z.number() }),
    deviceKinds: ["KIOSK"],
    async handle(ctx, payload) {
      applied += 1;
      return { status: "applied", result: { value: payload.value, at: ctx.occurredAt.toISOString() } };
    },
  });
  registerSyncHandler("test.userOnly", {
    schema: z.object({}),
    deviceKinds: ["USER"],
    async handle() {
      return { status: "applied" };
    },
  });
  let boomCalls = 0;
  registerSyncHandler("test.boom", {
    schema: z.object({}),
    deviceKinds: ["KIOSK"],
    async handle() {
      boomCalls += 1;
      if (boomCalls === 1) throw new Error("panne simulée");
      return { status: "applied" };
    },
  });

  try {
    const now = new Date();
    const m1 = randomUUID();
    const batch = {
      clientSentAt: now.toISOString(),
      mutations: [{ mutationId: m1, type: "test.echo", payload: { value: 1 }, occurredAt: now.toISOString() }],
    };

    const [r1] = await processPush(device, batch);
    assert.equal(r1.status, "applied");
    const [r1bis] = await processPush(device, batch);
    assert.equal(r1bis.status, "applied");
    assert.equal(r1bis.duplicate, true);
    assert.equal(applied, 1, "rejouer un lot n'applique pas deux fois");

    const old = new Date(now.getTime() - 80 * 3_600_000).toISOString();
    const results = await processPush(device, {
      clientSentAt: now.toISOString(),
      mutations: [
        { mutationId: randomUUID(), type: "inconnu", payload: {}, occurredAt: now.toISOString() },
        { mutationId: randomUUID(), type: "test.echo", payload: { value: 2 }, occurredAt: old },
        { mutationId: randomUUID(), type: "test.echo", payload: { value: "x" }, occurredAt: now.toISOString() },
        { mutationId: randomUUID(), type: "test.userOnly", payload: {}, occurredAt: now.toISOString() },
      ],
    });
    assert.deepEqual(
      results.map((r) => r.code),
      ["unknown_type", "too_old", "invalid_payload", "device_kind_forbidden"],
    );

    // Horloge de l'appareil en retard de 10 min : l'heure est corrigée et marquée.
    const late = new Date(now.getTime() - 10 * 60_000).toISOString();
    const [skewed] = await processPush(device, {
      clientSentAt: late,
      mutations: [{ mutationId: randomUUID(), type: "test.echo", payload: { value: 3 }, occurredAt: late }],
    });
    assert.equal(skewed.status, "applied");
    assert.equal(skewed.flagged, true);
    const at = new Date((skewed.result as { at: string }).at).getTime();
    assert.ok(Math.abs(at - Date.now()) < 60_000, "occurredAt recalé sur l'heure serveur");

    // Erreur serveur : retry, le reste du lot est sauté ; le rejeu passe.
    const boomId = randomUUID();
    const afterId = randomUUID();
    const crashBatch = {
      clientSentAt: new Date().toISOString(),
      mutations: [
        { mutationId: boomId, type: "test.boom", payload: {}, occurredAt: new Date().toISOString() },
        { mutationId: afterId, type: "test.echo", payload: { value: 4 }, occurredAt: new Date().toISOString() },
      ],
    };
    const crashed = await processPush(device, crashBatch);
    assert.deepEqual(crashed.map((r) => r.status), ["retry", "skipped"]);
    const replay = await processPush(device, { ...crashBatch, clientSentAt: new Date().toISOString() });
    assert.deepEqual(replay.map((r) => r.status), ["applied", "applied"]);
  } finally {
    unregisterSyncHandler("test.echo");
    unregisterSyncHandler("test.userOnly");
    unregisterSyncHandler("test.boom");
  }
});

test("authentification d'appareil : clé, révocation, version client", async () => {
  const req = (headers: Record<string, string>) =>
    new Request("http://localhost/api/sync/v1/pull", { headers });

  const ok = await authenticateSyncRequest(
    req({ "x-sync-device-id": deviceId, "x-sync-device-key": deviceKey }),
  );
  assert.equal(ok.branchId, branchId);
  assert.equal(ok.kind, "KIOSK");

  await assert.rejects(
    () => authenticateSyncRequest(req({ "x-sync-device-id": deviceId, "x-sync-device-key": "faux" })),
    (e: unknown) => e instanceof SyncHttpError && e.status === 401,
  );
  await assert.rejects(
    () => authenticateSyncRequest(req({})),
    (e: unknown) => e instanceof SyncHttpError && e.status === 401,
  );
  await assert.rejects(
    () =>
      authenticateSyncRequest(
        req({ "x-sync-device-id": deviceId, "x-sync-device-key": deviceKey, "x-sync-schema": "0" }),
      ),
    (e: unknown) => e instanceof SyncHttpError && e.status === 426,
  );

  const revokedKey = generateDeviceKey();
  const revoked = await prisma.syncDevice.create({
    data: {
      kind: "KIOSK",
      keyHash: hashDeviceKey(revokedKey),
      branchId,
      organizationId: device.organizationId,
      createdById: studentUserId,
      revokedAt: new Date(),
    },
  });
  await assert.rejects(
    () => authenticateSyncRequest(req({ "x-sync-device-id": revoked.id, "x-sync-device-key": revokedKey })),
    (e: unknown) => e instanceof SyncHttpError && e.status === 403,
  );
});

test("purge : un curseur derrière le point de purge reçoit 410", async () => {
  const { cursor } = await bootstrapStart();
  await prisma.classe.update({ where: { id: classeId }, data: { level: "2" } });
  const stale: SyncCursor = { txid: BigInt(0), id: BigInt(0) };

  await prisma.syncChange.updateMany({ data: { changedAt: new Date(Date.now() - 400 * 86_400_000) } });
  const result = await purgeSyncJournals();
  assert.ok(result.purgedUpTo != null);

  await assert.rejects(
    () => pullChanges({ branchId, cursor: stale }),
    (e: unknown) => e instanceof SyncHttpError && e.status === 410,
  );
  // Un curseur récent (pris avant la modification purgée) est lui aussi trop vieux.
  await assert.rejects(
    () => pullChanges({ branchId, cursor }),
    (e: unknown) => e instanceof SyncHttpError && e.code === "cursor_expired",
  );
  // Le curseur tête redevient valide.
  const fresh = await bootstrapStart();
  const page = await pullChanges({ branchId, cursor: fresh.cursor });
  assert.equal(page.changes.length, 0);
});
