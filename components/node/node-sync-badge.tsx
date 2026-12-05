"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

type Status = {
  phase: string;
  sync: {
    connected: boolean;
    realtime: boolean;
    syncing: boolean;
    pending: number;
    conflicts: number;
    lastSyncAt: string | null;
    lastError: string | null;
    updatedAt: string;
  } | null;
};

const AGENT_SILENT_MS = 3 * 60_000;

/**
 * Serveur local : pastille « Connecté au serveur central / Hors ligne · n en attente ».
 * Lit l'état écrit par l'agent de synchro (toutes les 5 s).
 */
export function NodeSyncBadge() {
  const [status, setStatus] = useState<Status | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const res = await fetch("/api/node/status", { cache: "no-store" });
        if (res.ok && alive) setStatus((await res.json()) as Status);
      } catch {
        // serveur local redémarré : prochain essai
      }
    };
    void load();
    const id = window.setInterval(load, 5_000);
    return () => {
      alive = false;
      window.clearInterval(id);
    };
  }, []);

  if (!status || status.phase !== "ready") return null;
  const s = status.sync;
  const agentDown = !s || Date.now() - new Date(s.updatedAt).getTime() > AGENT_SILENT_MS;

  let text: string;
  let tone: "ok" | "warn" | "error" | "info";
  if (agentDown) {
    text = "Synchronisation arrêtée";
    tone = "error";
  } else if (!s.connected) {
    text = s.pending > 0 ? `Hors ligne · ${s.pending} en attente` : "Hors ligne";
    tone = "warn";
  } else if (s.syncing || s.pending > 0) {
    text = s.pending > 0 ? `Synchronisation · ${s.pending}` : "Synchronisation";
    tone = "info";
  } else {
    text = s.realtime ? "Connecté · en direct" : "Connecté";
    tone = "ok";
  }

  return (
    <div className="fixed bottom-3 left-3 z-50 print:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium shadow-sm backdrop-blur",
          tone === "ok" && "border-success/30 bg-success/10 text-success-ink",
          tone === "info" && "border-info/30 bg-info/10 text-info-ink",
          tone === "warn" && "border-warning/40 bg-warning/10 text-warning-ink",
          tone === "error" && "border-destructive/40 bg-destructive/10 text-destructive",
        )}
      >
        <span className="size-2 rounded-full bg-current" />
        {text}
        {s && s.conflicts > 0 ? <span className="opacity-80">· {s.conflicts} à revoir</span> : null}
      </button>
      {open && s ? (
        <div className="mt-2 w-72 rounded-lg border bg-popover p-3 text-xs text-popover-foreground shadow-md">
          <p className="font-medium">Serveur local</p>
          <p className="mt-1 text-muted-foreground">
            Dernière synchronisation :{" "}
            {s.lastSyncAt ? new Date(s.lastSyncAt).toLocaleString() : "jamais"}
          </p>
          <p className="text-muted-foreground">Changements en attente d&apos;envoi : {s.pending}</p>
          <p className="text-muted-foreground">Conflits à revoir : {s.conflicts}</p>
          {s.lastError ? <p className="mt-1 text-destructive">{s.lastError}</p> : null}
          <p className="mt-2 text-muted-foreground">
            Sans connexion, tout continue de fonctionner : les changements partent dès le retour
            du réseau.
          </p>
        </div>
      ) : null}
    </div>
  );
}
