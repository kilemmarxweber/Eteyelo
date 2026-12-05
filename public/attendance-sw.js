/* Service worker du kiosque de pointage (portée /attendance/).
 *
 * But unique : que la page du kiosque se rouvre sans connexion.
 * - Pages /attendance/* : réseau d'abord, copie en cache si coupure.
 * - /_next/static/* (fichiers versionnés) : cache d'abord.
 * - Tout le reste (API, server actions, RSC) : réseau seulement.
 * La PWA complète (Serwist) viendra en phase 3.
 */
const VERSION = "kiosk-v1";
const PAGES = `${VERSION}-pages`;
const STATIC = `${VERSION}-static`;
const STATIC_MAX_ENTRIES = 400;
const NAV_TIMEOUT_MS = 6000;

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k)),
      );
      await self.clients.claim();
    })(),
  );
});

function isStatic(url) {
  return url.pathname.startsWith("/_next/static/") || /\.(woff2?|ttf|otf)$/.test(url.pathname);
}

async function trim(cacheName, max) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i += 1) await cache.delete(keys[i]);
}

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) {
    const cache = await caches.open(STATIC);
    await cache.put(request, response.clone());
    void trim(STATIC, STATIC_MAX_ENTRIES);
  }
  return response;
}

async function networkFirstPage(request) {
  const cache = await caches.open(PAGES);
  try {
    const response = await Promise.race([
      fetch(request),
      new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), NAV_TIMEOUT_MS)),
    ]);
    if (response.ok) await cache.put(request, response.clone());
    return response;
  } catch (error) {
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    throw error;
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate" && url.pathname.startsWith("/attendance/")) {
    event.respondWith(networkFirstPage(request));
    return;
  }
  if (isStatic(url)) {
    event.respondWith(cacheFirst(request));
  }
});

/* La page envoie la liste de ses ressources déjà chargées (avant que le
 * service worker ne la contrôle) pour qu'elles soient aussi en cache. */
self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type !== "kiosk.precache" || !Array.isArray(data.urls)) return;
  event.waitUntil(
    (async () => {
      const pages = await caches.open(PAGES);
      const statics = await caches.open(STATIC);
      for (const raw of data.urls.slice(0, 300)) {
        try {
          const url = new URL(raw, self.location.origin);
          if (url.origin !== self.location.origin) continue;
          if (url.pathname.startsWith("/attendance/")) {
            if (!(await pages.match(url.href, { ignoreSearch: true }))) {
              const res = await fetch(url.href, { credentials: "same-origin" });
              if (res.ok) await pages.put(url.href, res);
            }
          } else if (isStatic(url) && !(await statics.match(url.href))) {
            const res = await fetch(url.href);
            if (res.ok) await statics.put(url.href, res);
          }
        } catch {
          // ignorée : réessayé au prochain chargement
        }
      }
    })(),
  );
});
