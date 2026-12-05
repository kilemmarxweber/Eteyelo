/**
 * Bout en bout — kiosque hors ligne dans un vrai navigateur (Playwright).
 *
 * Prérequis : l'application tourne sur une base `_test`, par exemple
 *   DATABASE_URL=…/eteyelo_sync_test pnpm next dev -p 3123
 * puis :
 *   DATABASE_URL=…/eteyelo_sync_test E2E_BASE_URL=http://localhost:3123 pnpm e2e:kiosk-offline
 *
 * Scénario : kiosque activé → bootstrap → coupure réseau → pointage par nom
 * → attente → retour du réseau → l'arrivée est envoyée, avec l'heure du clic
 * (et non celle de la synchro).
 */
import "../src/workers/stub-server-only";

import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium, type Page } from "playwright";

import { prisma } from "../lib/prisma";
import { generateDeviceKey, hashDeviceKey } from "../lib/sync/device-key";

const BASE = process.env.E2E_BASE_URL ?? "http://localhost:3123";
const OFFLINE_WAIT_MS = Number(process.env.E2E_OFFLINE_WAIT_MS ?? 15_000);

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
const wall = (h: number, m: number) => new Date(Date.UTC(1970, 0, 1, h, m));

async function seed() {
  const org = await prisma.organization.create({
    data: { id: randomUUID(), name: `E2E ${tag}`, slug: `e2e-${tag}`, createdAt: new Date() },
  });
  const branch = await prisma.branch.create({
    data: {
      name: `Kiosque ${tag}`,
      latitude: 0,
      longitude: 0,
      attendanceRadius: 100,
      organizationId: org.id,
      typebranch: "PRIMAIRE",
    },
  });
  // Créneau sur toute la journée : le pointage est permis à toute heure.
  await prisma.creneau.create({
    data: {
      branchId: branch.id,
      nameCreneau: `Journée ${tag}`,
      startTime: wall(0, 0),
      endTime: wall(23, 59),
      durationCourse: 45,
      recreationHour: wall(10, 0),
      recreationDuration: 15,
      workingDays: ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"],
    },
  });
  const user = await prisma.user.create({
    data: { name: `Alpha${tag}`, username: `PRS-E2E-${tag}` },
  });
  const member = await prisma.member.create({
    data: { id: randomUUID(), organizationId: org.id, userId: user.id, role: "personnel", createdAt: new Date() },
  });
  const bm = await prisma.branchMember.create({
    data: { branchId: branch.id, memberId: member.id, role: "CAISSIER" },
  });
  const personnel = await prisma.personnel.create({ data: { branchMemberId: bm.id } });
  const deviceKey = generateDeviceKey();
  const device = await prisma.syncDevice.create({
    data: {
      kind: "KIOSK",
      keyHash: hashDeviceKey(deviceKey),
      branchId: branch.id,
      organizationId: org.id,
      createdById: user.id,
      label: "E2E",
    },
  });
  return { branchId: branch.id, personnelId: personnel.id, name: `Alpha${tag}`, deviceId: device.id, deviceKey };
}

/** Lit un store IndexedDB de la page (base créée par Dexie). */
function idbAll(page: Page, dbName: string, store: string) {
  return page.evaluate(
    ([name, storeName]) =>
      new Promise<unknown[]>((resolve, reject) => {
        const req = indexedDB.open(name);
        req.onerror = () => reject(req.error);
        req.onsuccess = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(storeName)) {
            db.close();
            resolve([]);
            return;
          }
          const all = db.transaction(storeName).objectStore(storeName).getAll();
          all.onsuccess = () => {
            db.close();
            resolve(all.result);
          };
          all.onerror = () => reject(all.error);
        };
      }),
    [dbName, store] as const,
  );
}

async function waitFor<T>(label: string, fn: () => Promise<T | null | undefined | false>, timeoutMs = 60_000) {
  const start = Date.now();
  for (;;) {
    const value = await fn();
    if (value) return value;
    if (Date.now() - start > timeoutMs) throw new Error(`Délai dépassé : ${label}`);
    await new Promise((r) => setTimeout(r, 500));
  }
}

/** En dev, chaque route est compilée à sa première requête : on les préchauffe. */
async function warmUp() {
  for (const path of ["ping", "bootstrap", "pull", "push", "devices"]) {
    await fetch(`${BASE}/api/sync/v1/${path}`, { signal: AbortSignal.timeout(240_000) }).catch(() => {});
  }
}

async function main() {
  await warmUp();
  const s = await seed();
  const idbName = `eteyelo-sync:kiosk:${s.branchId}`;
  console.log(`branche ${s.branchId}, personnel ${s.name}`);

  // E2E_CHROMIUM_PATH : utiliser un Chromium déjà installé.
  const browser = await chromium.launch({ executablePath: process.env.E2E_CHROMIUM_PATH || undefined });
  const context = await browser.newContext({
    geolocation: { latitude: 0, longitude: 0, accuracy: 5 },
    permissions: ["geolocation"],
  });
  const page = await context.newPage();
  page.on("pageerror", (e) => console.log("[page error]", e.message));
  if (process.env.E2E_DEBUG) {
    page.on("console", (m) => console.log(`[console.${m.type()}]`, m.text()));
    page.on("requestfinished", async (r) => {
      if (r.url().includes("/api/sync/")) {
        console.log("[req]", r.method(), r.url().replace(BASE, ""), (await r.response())?.status());
      }
    });
    page.on("requestfailed", (r) => {
      if (r.url().includes("/api/sync/")) console.log("[req failed]", r.url().replace(BASE, ""), r.failure()?.errorText);
    });
  }

  try {
    await page.goto(`${BASE}/attendance/${s.branchId}`, { timeout: 240_000 });
    await waitFor("création de la base locale", async () =>
      (await page.evaluate(async () => (await indexedDB.databases()).map((d) => d.name))).includes(idbName),
    );

    // Activation simulée : identifiants de l'appareil créé en base.
    await page.evaluate(
      ([name, creds]) =>
        new Promise<void>((resolve, reject) => {
          const req = indexedDB.open(name);
          req.onsuccess = () => {
            const tx = req.result.transaction("meta", "readwrite");
            tx.objectStore("meta").put({ key: "credentials", value: creds });
            tx.oncomplete = () => {
              req.result.close();
              resolve();
            };
            tx.onerror = () => reject(tx.error);
          };
          req.onerror = () => reject(req.error);
        }),
      [idbName, { deviceId: s.deviceId, deviceKey: s.deviceKey }] as const,
    );
    await page.reload();

    // Fin du bootstrap = curseur écrit dans la base locale.
    await waitFor("bootstrap", async () => {
      const meta = (await idbAll(page, idbName, "meta")) as Array<{ key: string }>;
      return meta.some((m) => m.key === "cursor");
    });
    const records = (await idbAll(page, idbName, "records")) as Array<{ entity: string; id: string }>;
    assert.ok(records.some((r) => r.entity === "personnel" && r.id === s.personnelId));
    console.log(`✔ bootstrap : ${records.length} lignes locales`);

    await context.setOffline(true);
    await page.getByText("Hors ligne", { exact: false }).first().waitFor({ timeout: 15_000 });
    console.log("✔ coupure détectée, panneau hors ligne affiché");

    await page.getByPlaceholder("Nom ou matricule (2 caractères min.)").fill(s.name);
    const clickedAt = Date.now();
    await page.getByRole("button", { name: new RegExp(s.name) }).click();
    await page.getByText("arrivée enregistrée", { exact: false }).waitFor({ timeout: 15_000 });
    await page.getByText("En attente", { exact: true }).first().waitFor({ timeout: 5_000 });
    console.log("✔ arrivée mise en file d'attente hors ligne");

    await new Promise((r) => setTimeout(r, OFFLINE_WAIT_MS));
    const reconnectedAt = Date.now();
    await context.setOffline(false);

    const settled = (await waitFor("envoi de la file", async () => {
      const rows = (await idbAll(page, idbName, "outbox")) as Array<{
        state: string;
        code?: string;
        reason?: string;
      }>;
      return rows.length > 0 && rows.every((r) => r.state !== "pending") ? rows : null;
    })) as Array<{ state: string; code?: string; reason?: string }>;
    console.log(`✔ file envoyée au retour du réseau : ${settled.map((r) => r.state).join(", ")}`);
    assert.equal(settled[0].state, "applied", `${settled[0].code} ${settled[0].reason}`);

    const row = await prisma.personnelAttendance.findFirstOrThrow({ where: { personnelId: s.personnelId } });
    const delta = Math.abs((row.checkIn?.getTime() ?? 0) - clickedAt);
    assert.ok(delta < 3_000, `heure d'arrivée = heure du clic (écart ${delta} ms)`);
    assert.ok(reconnectedAt - (row.checkIn?.getTime() ?? 0) >= OFFLINE_WAIT_MS - 1_000);
    console.log(
      `✔ arrivée en base à ${row.checkIn?.toISOString()} (clic ${new Date(clickedAt).toISOString()}, reconnexion ${new Date(reconnectedAt).toISOString()})`,
    );

    await page.getByText(/En direct|En ligne/).first().waitFor({ timeout: 30_000 });
    console.log("✔ retour à l'écran en ligne");
  } finally {
    await page.screenshot({ path: process.env.E2E_SCREENSHOT ?? join(tmpdir(), "e2e-kiosk-offline.png") }).catch(() => {});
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
