"use client";

/**
 * Alertes navigateur / Windows (barre des tâches) pour les nouveaux messages
 * et notifications de l'utilisateur connecté.
 *
 * Repris du système RealTime : permission demandée au clic (Firefox exige un
 * geste), `new Notification` en priorité, repli service worker (Android,
 * Chrome quand le constructeur est refusé), titre d'onglet clignotant et
 * pastille d'application (`setAppBadge`, PWA installée).
 *
 * Activé par défaut : l'utilisateur peut le couper depuis la cloche
 * (préférence conservée dans le navigateur).
 */

export type DeskPermission = NotificationPermission | "unsupported";

export type DeskNotifyPayload = {
  /** Identifiant unique : évite d'alerter deux fois (onglets, cloches multiples). */
  id: string;
  title: string;
  body?: string;
  /** Regroupe les alertes d'une même conversation sous Windows. */
  tag?: string;
  onClick?: () => void;
};

const PREF_KEY = "eteyelo.desktop-notify";
const SEEN_KEY = "eteyelo.desktop-notify.seen";
const SEEN_MAX = 300;
const SW_URL = "/sw-notify.js";
const TITLE_MARK = "● ";
export const DESK_NOTIFY_PREF_EVENT = "eteyelo-desktop-notify-pref";

let swReady: Promise<ServiceWorkerRegistration | null> | null = null;
let permissionInFlight: Promise<DeskPermission> | null = null;
let originalTitle: string | null = null;
let titleTimer: number | null = null;
const clickHandlers = new Map<string, () => void>();

export function isFirefox() {
  if (typeof navigator === "undefined") return false;
  return /firefox\/\d/i.test(navigator.userAgent);
}

export function currentPermission(): DeskPermission {
  if (typeof window === "undefined" || typeof Notification === "undefined") {
    return "unsupported";
  }
  return Notification.permission;
}

/* ---------- Préférence (activée par défaut) ---------- */

export function isDeskNotifyEnabled() {
  try {
    return localStorage.getItem(PREF_KEY) !== "off";
  } catch {
    return true;
  }
}

export function setDeskNotifyEnabled(enabled: boolean) {
  try {
    localStorage.setItem(PREF_KEY, enabled ? "on" : "off");
  } catch {
    /* navigation privée */
  }
  window.dispatchEvent(new Event(DESK_NOTIFY_PREF_EVENT));
}

/* ---------- Déduplication entre onglets ---------- */

function readSeen(): string[] {
  try {
    const raw = localStorage.getItem(SEEN_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === "string") : [];
  } catch {
    return [];
  }
}

export function hasSeen(id: string) {
  return readSeen().includes(id);
}

export function markSeen(ids: string[]) {
  if (ids.length === 0) return;
  try {
    const next = [...readSeen().filter((v) => !ids.includes(v)), ...ids];
    localStorage.setItem(SEEN_KEY, JSON.stringify(next.slice(-SEEN_MAX)));
  } catch {
    /* ignore */
  }
}

/* ---------- Service worker (repli) ---------- */

export async function registerNotifyServiceWorker() {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) {
    return null;
  }
  if (!swReady) {
    swReady = navigator.serviceWorker
      .register(SW_URL, { scope: "/", updateViaCache: "none" })
      .then((reg) => {
        try {
          reg.waiting?.postMessage({ type: "skipWaiting" });
          void reg.update();
        } catch {
          /* ignore */
        }
        return reg;
      })
      .catch(() => {
        swReady = null;
        return null;
      });
  }
  return swReady;
}

/** Clic sur une alerte affichée par le service worker. */
export function listenServiceWorkerClicks() {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) {
    return () => undefined;
  }
  const onMessage = (event: MessageEvent) => {
    const data = event.data as { type?: string; id?: string } | null;
    if (data?.type !== "notification-click" || !data.id) return;
    const handler = clickHandlers.get(data.id);
    clickHandlers.delete(data.id);
    handler?.();
  };
  navigator.serviceWorker.addEventListener("message", onMessage);
  return () => navigator.serviceWorker.removeEventListener("message", onMessage);
}

/* ---------- Permission ---------- */

export function requestDeskPermission(): Promise<DeskPermission> {
  if (typeof Notification === "undefined") return Promise.resolve("unsupported");
  if (Notification.permission !== "default") {
    return Promise.resolve(Notification.permission);
  }
  if (permissionInFlight) return permissionInFlight;
  permissionInFlight = new Promise<DeskPermission>((resolve) => {
    let settled = false;
    const done = (value: NotificationPermission) => {
      if (settled) return;
      settled = true;
      resolve(value);
    };
    try {
      // Callback (anciens Safari/Firefox) + Promise (Chromium).
      const result = Notification.requestPermission(done) as
        | Promise<NotificationPermission>
        | undefined;
      if (result && typeof result.then === "function") {
        void result.then(done, () => done(Notification.permission));
      }
    } catch {
      done(Notification.permission);
    }
  }).finally(() => {
    window.setTimeout(() => {
      permissionInFlight = null;
    }, 400);
  });
  return permissionInFlight;
}

export function watchNotifyPermission(onChange: (p: DeskPermission) => void) {
  if (typeof navigator === "undefined" || !navigator.permissions?.query) {
    return () => undefined;
  }
  let status: PermissionStatus | null = null;
  const onPerm = () => onChange(currentPermission());
  void navigator.permissions
    .query({ name: "notifications" as PermissionName })
    .then((result) => {
      status = result;
      result.addEventListener("change", onPerm);
      onChange(currentPermission());
    })
    .catch(() => undefined);
  return () => status?.removeEventListener("change", onPerm);
}

/* ---------- Affichage ---------- */

function iconUrl() {
  return `${window.location.origin}/favicon.ico`;
}

async function showViaServiceWorker(payload: DeskNotifyPayload) {
  const reg =
    (await Promise.race([
      navigator.serviceWorker?.ready ?? Promise.resolve(null),
      new Promise<null>((resolve) => window.setTimeout(() => resolve(null), 1500)),
    ])) ?? (await registerNotifyServiceWorker());
  if (!reg) return false;
  if (payload.onClick) clickHandlers.set(payload.id, payload.onClick);
  await reg.showNotification(payload.title, {
    body: payload.body,
    icon: iconUrl(),
    badge: iconUrl(),
    tag: payload.tag ?? payload.id,
    lang: "fr",
    data: { id: payload.id, url: window.location.href },
  });
  return true;
}

/** Affiche l'alerte Windows / navigateur. Retourne false si non affichée. */
export async function showDeskNotification(payload: DeskNotifyPayload) {
  if (!isDeskNotifyEnabled() || currentPermission() !== "granted") return false;
  const options: NotificationOptions = isFirefox()
    ? { body: payload.body, icon: iconUrl() }
    : {
        body: payload.body,
        icon: iconUrl(),
        badge: iconUrl(),
        tag: payload.tag ?? payload.id,
        lang: "fr",
        silent: false,
        data: { id: payload.id },
      };
  try {
    const n = new Notification(payload.title, options);
    n.onclick = () => {
      window.focus();
      n.close();
      payload.onClick?.();
    };
    return true;
  } catch {
    try {
      return await showViaServiceWorker(payload);
    } catch {
      return false;
    }
  }
}

/* ---------- Onglet & barre des tâches ---------- */

export function flashDocumentTitle(text: string) {
  if (typeof document === "undefined") return;
  if (originalTitle === null) originalTitle = document.title;
  document.title = `${TITLE_MARK}${text}`;
  if (titleTimer) window.clearTimeout(titleTimer);
  titleTimer = window.setTimeout(() => restoreDocumentTitle(), 12_000);
}

export function restoreDocumentTitle() {
  if (typeof document === "undefined") return;
  if (originalTitle !== null) {
    if (document.title.startsWith(TITLE_MARK)) document.title = originalTitle;
    originalTitle = null;
  }
  if (titleTimer) {
    window.clearTimeout(titleTimer);
    titleTimer = null;
  }
}

/** Pastille sur l'icône de l'application (PWA installée, Windows/macOS). */
export function setAppBadge(count: number) {
  const nav = navigator as Navigator & {
    setAppBadge?: (n?: number) => Promise<void>;
    clearAppBadge?: () => Promise<void>;
  };
  try {
    if (count > 0) void nav.setAppBadge?.(count)?.catch(() => undefined);
    else void nav.clearAppBadge?.()?.catch(() => undefined);
  } catch {
    /* ignore */
  }
}
