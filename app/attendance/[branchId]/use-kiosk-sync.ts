"use client";

import { useCallback, useEffect, useState } from "react";

import { openSyncDatabase } from "@/lib/sync/client/db";
import { SyncEngine, type SyncStatus } from "@/lib/sync/client/engine";

import { kioskAccessAction } from "./kiosk.action";

const engines = new Map<string, SyncEngine>();

function getKioskEngine(branchId: string) {
  let engine = engines.get(branchId);
  if (!engine) {
    engine = new SyncEngine(openSyncDatabase(`kiosk:${branchId}`), { kioskSocket: true });
    engines.set(branchId, engine);
  }
  return engine;
}

const INITIAL: SyncStatus = {
  ready: false,
  registered: false,
  online: null,
  syncing: false,
  bootstrapped: false,
  pending: 0,
  needsReview: 0,
  lastSyncAt: null,
  lastError: null,
  serverOffsetMs: 0,
  wsConnected: false,
  revoked: false,
};

/**
 * Droit d'utiliser le kiosque EN LIGNE (server actions) :
 * - device  : appareil activé (cookie httpOnly posé par /api/sync/v1/kiosk-session)
 * - session : responsable des présences connecté sur cette branche
 * - denied  : ni l'un ni l'autre → écran d'activation
 * - unreachable : serveur injoignable, vérification à refaire
 */
export type KioskAccessState = "checking" | "device" | "session" | "denied" | "unreachable";

const ACCESS_RECHECK_MS = 5 * 60_000;

export type KioskSync = {
  engine: SyncEngine | null;
  status: SyncStatus;
  access: KioskAccessState;
  refreshAccess: () => Promise<void>;
  /** Le kiosque doit travailler sur la base locale (coupure, ou file à vider). */
  offlineMode: boolean;
  activate: () => Promise<{ ok: true } | { ok: false; message: string }>;
};

/** Service worker du kiosque : la page se rouvre même sans connexion. */
function useKioskServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;
    let cancelled = false;
    void (async () => {
      try {
        await navigator.serviceWorker.register("/attendance-sw.js", { scope: "/attendance/" });
        const reg = await navigator.serviceWorker.ready;
        if (cancelled) return;
        const urls = [
          window.location.href,
          ...performance
            .getEntriesByType("resource")
            .map((e) => e.name)
            .filter((u) => u.includes("/_next/static/")),
        ];
        reg.active?.postMessage({ type: "kiosk.precache", urls });
      } catch (error) {
        console.warn("[kiosk] service worker", error);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);
}

export function useKioskSync(branchId: string): KioskSync {
  useKioskServiceWorker();

  const [engine, setEngine] = useState<SyncEngine | null>(null);
  const [status, setStatus] = useState<SyncStatus>(INITIAL);

  useEffect(() => {
    if (typeof indexedDB === "undefined") return;
    const e = getKioskEngine(branchId);
    setEngine(e);
    const unsubscribe = e.subscribe(setStatus);
    let cancelled = false;
    void e.init().then(() => {
      if (!cancelled) e.start();
    });
    return () => {
      cancelled = true;
      unsubscribe();
      e.stop();
    };
  }, [branchId]);

  const [access, setAccess] = useState<KioskAccessState>("checking");

  /** Renouvelle le cookie du kiosque (si activé) puis demande au serveur l'état d'accès. */
  const refreshAccess = useCallback(async () => {
    const creds = engine?.getCredentials();
    try {
      if (creds) {
        await fetch("/api/sync/v1/kiosk-session", {
          method: "POST",
          credentials: "same-origin",
          headers: {
            "x-sync-device-id": creds.deviceId,
            "x-sync-device-key": creds.deviceKey,
          },
        });
      }
      const result = await kioskAccessAction(branchId);
      setAccess(result.access ?? "denied");
    } catch {
      setAccess("unreachable");
    }
  }, [engine, branchId]);

  useEffect(() => {
    // Sans IndexedDB, pas d'appareil : seul l'accès par session reste possible.
    if (!status.ready && typeof indexedDB !== "undefined") return;
    void refreshAccess();
  }, [status.ready, status.registered, status.revoked, refreshAccess]);

  useEffect(() => {
    if (!status.ready) return;
    const onOnline = () => void refreshAccess();
    window.addEventListener("online", onOnline);
    const id = window.setInterval(() => void refreshAccess(), ACCESS_RECHECK_MS);
    return () => {
      window.removeEventListener("online", onOnline);
      window.clearInterval(id);
    };
  }, [status.ready, refreshAccess]);

  /**
   * Enregistre ce navigateur comme kiosque. Exige qu'un compte ayant le droit
   * d'écrire les présences soit connecté dans ce navigateur, sur cette branche.
   */
  const activate = useCallback(async () => {
    if (!engine) return { ok: false as const, message: "Stockage local indisponible." };
    try {
      const res = await fetch("/api/sync/v1/devices", {
        method: "POST",
        credentials: "include",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind: "KIOSK",
          branchId,
          label: "Kiosque de pointage",
          platform: navigator.userAgent.slice(0, 100),
          schemaVersion: 1,
        }),
      });
      const body = (await res.json().catch(() => ({}))) as {
        message?: string;
        device?: { id: string; key: string };
      };
      if (res.status === 401) {
        return {
          ok: false as const,
          message:
            "Connectez-vous dans ce navigateur avec un compte responsable des présences, puis réessayez.",
        };
      }
      if (!res.ok || !body.device) {
        return { ok: false as const, message: body.message ?? `Erreur ${res.status}.` };
      }
      await engine.setCredentials({ deviceId: body.device.id, deviceKey: body.device.key });
      await refreshAccess();
      return { ok: true as const };
    } catch {
      return { ok: false as const, message: "Connexion au serveur impossible." };
    }
  }, [engine, branchId, refreshAccess]);

  const offlineMode =
    status.ready &&
    status.registered &&
    !status.revoked &&
    (status.online === false || status.pending > 0);

  return { engine, status, access, refreshAccess, offlineMode, activate };
}
