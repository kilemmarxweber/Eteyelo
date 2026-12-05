/**
 * Bout en bout — contrôle d'accès des actions en ligne du kiosque.
 *
 * Prérequis : l'application tourne sur une base `_test` (voir e2e-kiosk-offline.ts) :
 *   DATABASE_URL=…/eteyelo_sync_test E2E_BASE_URL=http://localhost:3123 pnpm e2e:kiosk-access
 *
 * Scénario :
 *  1. poste non activé → écran « Kiosque non activé », aucune action appelée ;
 *  2. poste activé → cookie httpOnly limité au kiosque, écran de pointage ;
 *  3. une vraie requête de server action est capturée puis REJOUÉE comme le
 *     ferait un attaquant : sans cookie, avec le cookie d'un kiosque d'une
 *     autre branche, puis après révocation → refusée à chaque fois ;
 *  4. après révocation, la page repasse sur l'écran d'activation.
 */
import "../src/workers/stub-server-only";

import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium, type Page, type Request as PwRequest } from "playwright";

import { prisma } from "../lib/prisma";
import { generateDeviceKey, hashDeviceKey } from "../lib/sync/device-key";

const BASE = process.env.E2E_BASE_URL ?? "http://localhost:3123";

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

const tag = randomUUID().slice(0, 6);

async function seedBranch(orgId: string, userId: string, label: string) {
  const branch = await prisma.branch.create({
    data: {
      name: `${label} ${tag}`,
      latitude: 0,
      longitude: 0,
      attendanceRadius: 100,
      organizationId: orgId,
      typebranch: "PRIMAIRE",
    },
  });
  const deviceKey = generateDeviceKey();
  const device = await prisma.syncDevice.create({
    data: {
      kind: "KIOSK",
      keyHash: hashDeviceKey(deviceKey),
      branchId: branch.id,
      organizationId: orgId,
      createdById: userId,
    },
  });
  return { branchId: branch.id, deviceId: device.id, deviceKey };
}

function putCredentials(page: Page, idbName: string, creds: { deviceId: string; deviceKey: string }) {
  return page.evaluate(
    ([name, value]) =>
      new Promise<void>((resolve, reject) => {
        const req = indexedDB.open(name);
        req.onsuccess = () => {
          const tx = req.result.transaction("meta", "readwrite");
          tx.objectStore("meta").put({ key: "credentials", value });
          tx.oncomplete = () => {
            req.result.close();
            resolve();
          };
          tx.onerror = () => reject(tx.error);
        };
        req.onerror = () => reject(req.error);
      }),
    [idbName, creds] as const,
  );
}

async function waitFor<T>(label: string, fn: () => Promise<T | null | undefined | false>, timeoutMs = 240_000) {
  const start = Date.now();
  for (;;) {
    const value = await fn();
    if (value) return value;
    if (Date.now() - start > timeoutMs) throw new Error(`Délai dépassé : ${label}`);
    await new Promise((r) => setTimeout(r, 300));
  }
}

type Captured = { url: string; headers: Record<string, string>; body: string };

/** Rejoue la server action capturée, avec le cookie donné (ou aucun). */
async function replay(action: Captured, cookie: string | null) {
  const headers = { ...action.headers };
  delete headers.cookie;
  delete headers.host;
  delete headers["content-length"];
  if (cookie) headers.cookie = cookie;
  const res = await fetch(action.url, { method: "POST", headers, body: action.body });
  const text = await res.text();
  return { status: res.status, text };
}

const refused = (r: { status: number; text: string }) =>
  r.status >= 400 || r.text.includes("Kiosque non activé");

async function main() {
  for (const path of ["ping", "kiosk-session"]) {
    await fetch(`${BASE}/api/sync/v1/${path}`, { signal: AbortSignal.timeout(240_000) }).catch(() => {});
  }

  const org = await prisma.organization.create({
    data: { id: randomUUID(), name: `E2E acc ${tag}`, slug: `e2e-acc-${tag}`, createdAt: new Date() },
  });
  const user = await prisma.user.create({ data: { name: `Resp ${tag}`, username: `RESP-${tag}` } });
  const a = await seedBranch(org.id, user.id, "Kiosque A");
  const b = await seedBranch(org.id, user.id, "Kiosque B");
  const idbName = `eteyelo-sync:kiosk:${a.branchId}`;
  const pageUrl = `${BASE}/attendance/${a.branchId}`;

  const browser = await chromium.launch({ executablePath: process.env.E2E_CHROMIUM_PATH || undefined });
  const context = await browser.newContext({
    geolocation: { latitude: 0, longitude: 0, accuracy: 5 },
    permissions: ["geolocation"],
  });
  const page = await context.newPage();
  page.on("pageerror", (e) => console.log("[page error]", e.message));

  const actions: PwRequest[] = [];
  page.on("request", (r) => {
    if (r.method() === "POST" && r.headers()["next-action"]) actions.push(r);
  });

  try {
    // 1. Poste non activé.
    await page.goto(pageUrl, { timeout: 240_000 });
    await page.getByText("Kiosque non activé", { exact: true }).waitFor({ timeout: 240_000 });
    console.log("✔ poste non activé : écran d'activation");

    // 2. Activation (identifiants d'un appareil créé en base, comme après le bouton « Activer »).
    await putCredentials(page, idbName, { deviceId: a.deviceId, deviceKey: a.deviceKey });
    actions.length = 0;
    await page.reload({ timeout: 240_000 });

    const cookie = await waitFor("cookie du kiosque", async () =>
      (await context.cookies(pageUrl)).find((c) => c.name === "eteyelo_kiosk"),
    );
    assert.equal(cookie.httpOnly, true, "cookie httpOnly");
    assert.equal(cookie.path, `/attendance/${a.branchId}`, "cookie limité au kiosque");
    assert.equal(cookie.sameSite, "Strict");
    assert.equal(
      (await context.cookies(`${BASE}/admin`)).some((c) => c.name === "eteyelo_kiosk"),
      false,
      "cookie non envoyé hors du kiosque",
    );
    console.log("✔ cookie httpOnly, SameSite=Strict, limité à /attendance/<branche>");

    await page.getByText("Kiosque non activé", { exact: true }).waitFor({ state: "detached", timeout: 240_000 });

    // Première action non triviale du client en ligne (bootstrap du pointage).
    const req = await waitFor("server action du kiosque", async () => {
      for (const r of actions) {
        const resp = await r.response();
        if (resp && resp.status() === 200 && (r.postData() ?? "").includes(a.branchId)) return r;
      }
      return null;
    });
    const captured: Captured = {
      url: req.url(),
      headers: await req.allHeaders(),
      body: req.postData() ?? "",
    };
    console.log(`✔ poste activé : action ${captured.headers["next-action"].slice(0, 10)}… acceptée`);

    // 3. Rejeu « attaquant ».
    const cookieHeader = `eteyelo_kiosk=${cookie.value}`;
    const ok = await replay(captured, cookieHeader);
    assert.ok(!refused(ok), `rejeu avec le bon cookie accepté (${ok.status})`);

    const none = await replay(captured, null);
    assert.ok(refused(none), `rejeu sans cookie refusé (${none.status})`);

    const otherBranch = await replay(captured, `eteyelo_kiosk=${b.deviceId}.${b.deviceKey}`);
    assert.ok(refused(otherBranch), `cookie d'un autre kiosque refusé (${otherBranch.status})`);

    const forged = await replay(captured, `eteyelo_kiosk=${a.deviceId}.${generateDeviceKey()}`);
    assert.ok(refused(forged), `clé inventée refusée (${forged.status})`);
    console.log("✔ rejeu : sans cookie / autre branche / fausse clé → refusé ; bon cookie → accepté");

    await prisma.syncDevice.update({ where: { id: a.deviceId }, data: { revokedAt: new Date() } });
    const afterRevoke = await replay(captured, cookieHeader);
    assert.ok(refused(afterRevoke), `kiosque révoqué refusé (${afterRevoke.status})`);
    console.log("✔ kiosque révoqué : refusé immédiatement");

    // 4. La page révoquée revient à l'écran d'activation.
    await page.reload({ timeout: 240_000 });
    await page.getByText(/Kiosque non activé|Ce kiosque a été révoqué/).first().waitFor({ timeout: 240_000 });
    console.log("✔ page révoquée : écran d'activation");
  } finally {
    await page
      .screenshot({ path: process.env.E2E_SCREENSHOT ?? join(tmpdir(), "e2e-kiosk-access.png") })
      .catch(() => {});
    await browser.close();
    await prisma.$disconnect();
  }
}

main().then(
  () => console.log("OK"),
  (error) => {
    console.error("ÉCHEC :", error instanceof Error ? error.message : error);
    process.exit(1);
  },
);
