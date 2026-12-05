/**
 * Tests de sécurité — phase 1 (audit du 2026-12-05).
 *
 * ⚠️ Écrit dans la base : refuse de tourner si le nom de la base ne finit pas
 * par `_test`. Exemple :
 *   DATABASE_URL=postgresql://…/eteyelo_sync_test pnpm test:security
 *
 * Prouve :
 *  - SEC-01 force brute OTP : 5 essais ratés détruisent le code ;
 *  - SEC-04 double paiement : deux envois simultanés avec la même clé
 *    n'écrivent qu'une fois, la clé ne sert pas pour un autre contenu ;
 *  - SEC-04 verrou par ressource : deux transactions concurrentes sont sérialisées ;
 *  - SEC-02 upload vidéo anonyme refusé, upload anonyme limité par IP ;
 *  - IP client : X-Forwarded-For forgé par le navigateur ignoré.
 */
import "../src/workers/stub-server-only";

process.env.RATE_LIMIT_DRIVER = "memory";

import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test, { after, before } from "node:test";

import { prisma } from "../lib/prisma";
import { verifyMobileOtp } from "../lib/mobile/otp";
import { clientIpFromHeaders } from "../lib/security/client-ip";
import {
  findIdempotentReplay,
  hashRequest,
  IdempotencyConflictError,
  lockResource,
  withIdempotencyInTx,
  type IdempotencyClaim,
} from "../lib/security/idempotency";
import { hitRateLimit, RATE_LIMITS } from "../lib/security/rate-limit";
import { guardUpload } from "../lib/security/upload-guard";
import { newIdempotencyKey } from "../lib/idempotency-key";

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

const tag = randomUUID().slice(0, 8);
let orgId = "";
let branchId = "";
let userId = "";

before(async () => {
  orgId = (
    await prisma.organization.create({
      data: { id: randomUUID(), name: `Sec ${tag}`, slug: `sec-${tag}`, createdAt: new Date() },
    })
  ).id;
  userId = (await prisma.user.create({ data: { name: `Sec ${tag}`, username: `SEC-${tag}` } })).id;
  branchId = (
    await prisma.branch.create({
      data: {
        name: `Sec ${tag}`,
        latitude: 0,
        longitude: 0,
        attendanceRadius: 100,
        organizationId: orgId,
        typebranch: "PRIMAIRE",
      },
    })
  ).id;
});

after(async () => {
  await prisma.transaction.deleteMany({ where: { branchId } });
  await prisma.idempotencyRecord.deleteMany({ where: { branchId } });
  await prisma.branch.deleteMany({ where: { id: branchId } });
  await prisma.user.deleteMany({ where: { id: userId } });
  await prisma.organization.deleteMany({ where: { id: orgId } });
  await prisma.$disconnect();
});

// ── IP client ───────────────────────────────────────────────────────────────

test("IP : X-Real-IP posé par nginx prioritaire", () => {
  const h = new Headers({ "x-real-ip": "41.243.1.2", "x-forwarded-for": "1.1.1.1, 41.243.1.2" });
  assert.equal(clientIpFromHeaders(h), "41.243.1.2");
});

test("IP : la première valeur de X-Forwarded-For (forgeable) est ignorée", () => {
  const h = new Headers({ "x-forwarded-for": "6.6.6.6, 41.243.1.2" });
  assert.equal(clientIpFromHeaders(h), "41.243.1.2");
});

// ── Limiteur ────────────────────────────────────────────────────────────────

test("limiteur : refuse au-delà de la limite, compteurs séparés par identifiant", async () => {
  const rule = { bucket: `t-${tag}`, limit: 3, windowMs: 60_000 };
  for (let i = 0; i < 3; i++) assert.equal((await hitRateLimit(rule, "a")).allowed, true);
  const fourth = await hitRateLimit(rule, "a");
  assert.equal(fourth.allowed, false);
  assert.ok(fourth.retryAfterMs > 0);
  assert.equal((await hitRateLimit(rule, "b")).allowed, true, "autre identifiant non bloqué");
});

// ── SEC-01 OTP ──────────────────────────────────────────────────────────────

async function seedOtp(phone: string, code: string) {
  await prisma.verification.create({
    data: {
      id: randomUUID(),
      identifier: `mobile-otp:${phone}`,
      value: code,
      expiresAt: new Date(Date.now() + 5 * 60_000),
    },
  });
}

test("SEC-01 : bon code accepté une seule fois (usage unique)", async () => {
  const phone = `+24399${tag.replace(/\D/g, "0").slice(0, 7).padEnd(7, "0")}`;
  await seedOtp(phone, "123456");
  assert.equal(await verifyMobileOtp(phone, "123456"), true);
  await assert.rejects(verifyMobileOtp(phone, "123456"), /incorrect ou expiré/);
});

test("SEC-01 : après 5 essais ratés, même le bon code est refusé et le code est détruit", async () => {
  const phone = `+24398${tag.replace(/\D/g, "1").slice(0, 7).padEnd(7, "1")}`;
  await seedOtp(phone, "654321");
  for (let i = 0; i < RATE_LIMITS.otpVerifyPhone.limit; i++) {
    await assert.rejects(verifyMobileOtp(phone, String(100000 + i)), /incorrect ou expiré/);
  }
  await assert.rejects(verifyMobileOtp(phone, "654321"), /Trop d'essais/);
  const left = await prisma.verification.count({ where: { identifier: `mobile-otp:${phone}` } });
  assert.equal(left, 0, "le code en cours doit être supprimé");
});

// ── SEC-04 idempotence ──────────────────────────────────────────────────────

function claim(key: string, payload: unknown): IdempotencyClaim {
  return {
    key,
    branchId,
    actorId: userId,
    operationType: "test.paiement",
    requestHash: hashRequest(payload),
  };
}

/** Simule createPaiementAction : verrou + clé + écriture, puis rejeu si échec. */
async function pay(c: IdempotencyClaim) {
  try {
    return await prisma.$transaction(async (tx) => {
      await lockResource(tx, `paiement:${branchId}:parent-x`);
      return withIdempotencyInTx(tx, c, async () => {
        const t = await tx.transaction.create({
          data: { reference: `T-${randomUUID()}`, branchId },
        });
        await new Promise((r) => setTimeout(r, 150)); // fenêtre de course
        return { success: true, transactionId: t.id };
      });
    });
  } catch (error) {
    const replay = await findIdempotentReplay<{ success: boolean; transactionId: string }>(c);
    if (replay?.response) return replay.response;
    throw error;
  }
}

test("SEC-04 : 5 envois simultanés de la même clé → une seule écriture, même résultat", async () => {
  const key = newIdempotencyKey();
  const payload = { parentId: "p", amount: 50, fraisIds: ["f1"] };
  const before = await prisma.transaction.count({ where: { branchId } });
  const results = await Promise.all(Array.from({ length: 5 }, () => pay(claim(key, payload))));
  const after = await prisma.transaction.count({ where: { branchId } });
  assert.equal(after - before, 1, "une seule transaction écrite");
  assert.equal(new Set(results.map((r) => r.transactionId)).size, 1, "même résultat pour tous");
});

test("SEC-04 : réessai après succès → résultat initial, aucune nouvelle écriture", async () => {
  const key = newIdempotencyKey();
  const payload = { parentId: "p", amount: 20 };
  const first = await pay(claim(key, payload));
  const before = await prisma.transaction.count({ where: { branchId } });
  const again = await pay(claim(key, payload));
  assert.equal(await prisma.transaction.count({ where: { branchId } }), before);
  assert.equal(again.transactionId, first.transactionId);
});

test("SEC-04 : même clé avec un autre montant → refus explicite", async () => {
  const key = newIdempotencyKey();
  await pay(claim(key, { parentId: "p", amount: 30 }));
  await assert.rejects(pay(claim(key, { parentId: "p", amount: 300 })), IdempotencyConflictError);
});

test("SEC-04 : transaction annulée → la clé n'est pas consommée, le réessai s'exécute", async () => {
  const key = newIdempotencyKey();
  const c = claim(key, { parentId: "p", amount: 10 });
  await assert.rejects(
    prisma.$transaction(async (tx) =>
      withIdempotencyInTx(tx, c, async () => {
        throw new Error("panne simulée");
      }),
    ),
    /panne simulée/,
  );
  assert.equal(await findIdempotentReplay(c), null);
  const ok = await pay(c);
  assert.equal(ok.success, true);
});

test("SEC-04 : deux paiements différents d'un même parent sont sérialisés par le verrou", async () => {
  const order: string[] = [];
  const run = (name: string) =>
    prisma.$transaction(async (tx) => {
      await lockResource(tx, `paiement:${branchId}:parent-serial`);
      order.push(`${name}:start`);
      await new Promise((r) => setTimeout(r, 200));
      order.push(`${name}:end`);
    });
  await Promise.all([run("A"), run("B")]);
  // Jamais entrelacés : chaque début est suivi de sa propre fin.
  assert.equal(order[0].split(":")[0], order[1].split(":")[0]);
  assert.equal(order[2].split(":")[0], order[3].split(":")[0]);
});

test("clé d'idempotence navigateur : 32 hex, uniques", () => {
  const keys = new Set(Array.from({ length: 1000 }, newIdempotencyKey));
  assert.equal(keys.size, 1000);
  for (const k of keys) assert.match(k, /^[0-9a-f]{32}$/);
});

// ── SEC-02 uploads ──────────────────────────────────────────────────────────

test("SEC-02 : upload vidéo anonyme → 401", async () => {
  const res = await guardUpload(new Request("http://localhost/api/upload/video", { method: "POST" }), {
    allowAnonymous: false,
  });
  assert.equal(res?.status, 401);
});

test("SEC-02 : upload anonyme (formulaires publics) limité par IP → 429", async () => {
  const ip = `10.9.${tag.length}.${Math.floor(Math.random() * 250)}`;
  const req = () =>
    new Request("http://localhost/api/upload", { method: "POST", headers: { "x-real-ip": ip } });
  for (let i = 0; i < RATE_LIMITS.anonymousUploadIp.limit; i++) {
    assert.equal(await guardUpload(req(), { allowAnonymous: true }), null);
  }
  const denied = await guardUpload(req(), { allowAnonymous: true });
  assert.equal(denied?.status, 429);
  assert.ok(Number(denied?.headers.get("retry-after")) > 0);
});

test("IP inconnue (nginx sans en-tête) : pas de compteur commun qui bloquerait tout le monde", async () => {
  const req = () => new Request("http://localhost/api/upload", { method: "POST" });
  for (let i = 0; i < RATE_LIMITS.anonymousUploadIp.limit + 5; i++) {
    assert.equal(await guardUpload(req(), { allowAnonymous: true }), null);
  }
});
