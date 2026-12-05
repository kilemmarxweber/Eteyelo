/**
 * Tests d'intégration — accès aux actions en ligne du kiosque.
 *
 * ⚠️ Écrit dans la base : refuse de tourner si le nom de la base ne finit pas
 * par `_test`. Exemple :
 *   DATABASE_URL=postgresql://…/eteyelo_sync_test pnpm test:kiosk-access
 *
 * Vérifie la règle appliquée à chaque server action du kiosque
 * (verifyKioskCookie) et la route qui pose le cookie. Le parcours complet dans
 * un navigateur, avec rejeu d'une vraie server action, est dans
 * scripts/e2e-kiosk-access.ts.
 */
import "../src/workers/stub-server-only";

import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test, { after, before } from "node:test";

import { POST as kioskSessionPost } from "../app/api/sync/v1/kiosk-session/route";
import { KIOSK_COOKIE, kioskCookieValue, verifyKioskCookie } from "../lib/auth/kiosk-access";
import { prisma } from "../lib/prisma";
import { generateDeviceKey, hashDeviceKey } from "../lib/sync/device-key";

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

type Dev = { id: string; key: string; branchId: string };
let orgId = "";
let userId = "";
let branchA = "";
let branchB = "";
let kioskA: Dev;
let kioskB: Dev;
let userDevA: Dev;

async function branch(label: string) {
  const b = await prisma.branch.create({
    data: {
      name: `${label} ${tag}`,
      latitude: 0,
      longitude: 0,
      attendanceRadius: 100,
      organizationId: orgId,
      typebranch: "PRIMAIRE",
    },
  });
  return b.id;
}

async function device(branchId: string, kind: "KIOSK" | "USER"): Promise<Dev> {
  const key = generateDeviceKey();
  const d = await prisma.syncDevice.create({
    data: {
      kind,
      keyHash: hashDeviceKey(key),
      branchId,
      organizationId: orgId,
      createdById: userId,
      userId: kind === "USER" ? userId : null,
    },
  });
  return { id: d.id, key, branchId };
}

const cookieOf = (d: Dev) => kioskCookieValue(d.id, d.key);

before(async () => {
  orgId = (
    await prisma.organization.create({
      data: { id: randomUUID(), name: `KAcc ${tag}`, slug: `kacc-${tag}`, createdAt: new Date() },
    })
  ).id;
  userId = (await prisma.user.create({ data: { name: `Resp ${tag}`, username: `KACC-${tag}` } })).id;
  branchA = await branch("A");
  branchB = await branch("B");
  kioskA = await device(branchA, "KIOSK");
  kioskB = await device(branchB, "KIOSK");
  userDevA = await device(branchA, "USER");
});

after(async () => {
  await prisma.$disconnect();
});

test("cookie du kiosque de la branche : accepté", async () => {
  assert.equal(await verifyKioskCookie(branchA, cookieOf(kioskA)), true);
});

test("connaître le branchId ne suffit pas : sans cookie ou cookie mal formé → refusé", async () => {
  for (const raw of [undefined, null, "", "x", `${kioskA.id}`, `${kioskA.id}.`, `.${kioskA.key}`]) {
    assert.equal(await verifyKioskCookie(branchA, raw), false, String(raw));
  }
  assert.equal(await verifyKioskCookie("", cookieOf(kioskA)), false);
});

test("cookie d'un autre kiosque, fausse clé, appareil USER → refusé", async () => {
  assert.equal(await verifyKioskCookie(branchA, cookieOf(kioskB)), false, "autre branche");
  assert.equal(await verifyKioskCookie(branchA, kioskCookieValue(kioskA.id, generateDeviceKey())), false, "clé inventée");
  assert.equal(await verifyKioskCookie(branchA, kioskCookieValue(randomUUID(), kioskA.key)), false, "appareil inconnu");
  assert.equal(await verifyKioskCookie(branchA, cookieOf(userDevA)), false, "appareil USER");
});

test("révocation et branche désactivée : refusé immédiatement", async () => {
  const k = await device(branchA, "KIOSK");
  assert.equal(await verifyKioskCookie(branchA, cookieOf(k)), true);
  await prisma.syncDevice.update({ where: { id: k.id }, data: { revokedAt: new Date() } });
  assert.equal(await verifyKioskCookie(branchA, cookieOf(k)), false, "révoqué");

  const c = await branch("C");
  const kc = await device(c, "KIOSK");
  assert.equal(await verifyKioskCookie(c, cookieOf(kc)), true);
  await prisma.branch.update({ where: { id: c }, data: { isActive: false } });
  assert.equal(await verifyKioskCookie(c, cookieOf(kc)), false, "branche inactive");
});

function sessionRequest(d: Dev) {
  return new Request("http://localhost/api/sync/v1/kiosk-session", {
    method: "POST",
    headers: { "x-sync-device-id": d.id, "x-sync-device-key": d.key },
  });
}

test("route kiosk-session : cookie httpOnly, SameSite=Strict, limité au kiosque", async () => {
  const res = await kioskSessionPost(sessionRequest(kioskA));
  assert.equal(res.status, 200);
  const setCookie = res.headers.get("set-cookie") ?? "";
  assert.ok(setCookie.startsWith(`${KIOSK_COOKIE}=`), setCookie);
  assert.match(setCookie, /HttpOnly/i);
  assert.match(setCookie, /SameSite=strict/i);
  assert.match(setCookie, new RegExp(`Path=/attendance/${branchA}(;|$)`));
  assert.match(setCookie, /Max-Age=\d+/);

  // La valeur posée est bien acceptée par le contrôle des server actions.
  const value = decodeURIComponent(setCookie.split(";")[0].slice(KIOSK_COOKIE.length + 1));
  assert.equal(await verifyKioskCookie(branchA, value), true);
});

test("route kiosk-session : fausse clé ou appareil USER → pas de cookie", async () => {
  const forged = await kioskSessionPost(sessionRequest({ ...kioskA, key: generateDeviceKey() }));
  assert.equal(forged.status, 401);
  assert.equal(forged.headers.get("set-cookie"), null);

  const user = await kioskSessionPost(sessionRequest(userDevA));
  assert.ok(user.status === 401 || user.status === 403, String(user.status));
  assert.equal(user.headers.get("set-cookie"), null);
});
