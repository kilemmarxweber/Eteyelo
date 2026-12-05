"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { OutboxRow } from "@/lib/sync/client/db";
import { cn } from "@/lib/utils";

import type { KioskSync } from "./use-kiosk-sync";

function badge(sync: KioskSync) {
  const { status } = sync;
  if (!status.ready) return { text: "…", tone: "muted" as const };
  if (!status.registered) {
    return sync.access === "session"
      ? { text: "Session responsable · hors ligne non activé", tone: "muted" as const }
      : { text: "Non activé", tone: "muted" as const };
  }
  if (status.revoked) return { text: "Appareil révoqué", tone: "error" as const };
  if (status.online === false) {
    return {
      text: status.pending > 0 ? `Hors ligne · ${status.pending} en attente` : "Hors ligne",
      tone: "warn" as const,
    };
  }
  if (status.syncing || status.pending > 0) {
    return {
      text: status.pending > 0 ? `Synchronisation · ${status.pending}` : "Synchronisation",
      tone: "info" as const,
    };
  }
  return { text: status.wsConnected ? "En direct" : "En ligne", tone: "ok" as const };
}

const TONES = {
  ok: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  info: "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-400",
  warn: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  error: "border-destructive/30 bg-destructive/10 text-destructive",
  muted: "border-border bg-muted text-muted-foreground",
};

const DOT = {
  ok: "bg-emerald-500",
  info: "bg-sky-500",
  warn: "bg-amber-500",
  error: "bg-destructive",
  muted: "bg-muted-foreground",
};

export function KioskSyncStatus({ sync }: { sync: KioskSync }) {
  const [open, setOpen] = useState(false);
  const b = badge(sync);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium",
          TONES[b.tone],
        )}
      >
        <span className="relative flex size-2">
          {b.tone === "ok" && (
            <span className={cn("absolute inline-flex size-full animate-ping rounded-full opacity-60", DOT.ok)} />
          )}
          <span className={cn("relative inline-flex size-2 rounded-full", DOT[b.tone])} />
        </span>
        {b.text}
        {sync.status.needsReview > 0 && (
          <span className="rounded-full bg-destructive px-1.5 text-[10px] text-white">
            {sync.status.needsReview}
          </span>
        )}
      </button>
      <KioskSyncDialog sync={sync} open={open} onOpenChange={setOpen} />
    </>
  );
}

function KioskSyncDialog({
  sync,
  open,
  onOpenChange,
}: {
  sync: KioskSync;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { status, engine } = sync;
  const [message, setMessage] = useState<string | null>(null);
  const [working, setWorking] = useState(false);
  const [review, setReview] = useState<OutboxRow[]>([]);

  useEffect(() => {
    if (!open || !engine) return;
    void engine.db.outbox
      .where("state")
      .anyOf("rejected", "conflict")
      .filter((r) => !r.local?.acknowledged)
      .toArray()
      .then(setReview);
  }, [open, engine, status.needsReview]);

  const needsActivation = status.ready && (!status.registered || status.revoked);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Synchronisation du kiosque</DialogTitle>
          <DialogDescription>
            Activé, ce kiosque continue de pointer sans connexion et envoie les pointages
            dès qu&apos;elle revient.
          </DialogDescription>
        </DialogHeader>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
          <dt className="text-muted-foreground">Connexion</dt>
          <dd>
            {status.online === null ? "—" : status.online ? "En ligne" : "Hors ligne"}
            {status.wsConnected ? " (temps réel)" : ""}
          </dd>
          <dt className="text-muted-foreground">En attente d&apos;envoi</dt>
          <dd>{status.pending}</dd>
          <dt className="text-muted-foreground">Dernière synchro</dt>
          <dd>{status.lastSyncAt ? new Date(status.lastSyncAt).toLocaleString() : "Jamais"}</dd>
          {Math.abs(status.serverOffsetMs) > 120_000 && (
            <>
              <dt className="text-muted-foreground">Horloge</dt>
              <dd className="text-amber-700 dark:text-amber-400">
                Décalée de {Math.round(status.serverOffsetMs / 60_000)} min : corrigez l&apos;heure de
                l&apos;appareil.
              </dd>
            </>
          )}
        </dl>

        {status.lastError && <p className="text-sm text-destructive">{status.lastError}</p>}
        {message && <p className="text-sm">{message}</p>}

        <div className="flex flex-wrap gap-2">
          {needsActivation ? (
            <Button
              disabled={working}
              onClick={async () => {
                setWorking(true);
                setMessage(null);
                const res = await sync.activate();
                setMessage(res.ok ? "Mode hors ligne activé. Première synchronisation en cours…" : res.message);
                setWorking(false);
              }}
            >
              {status.revoked ? "Réactiver le mode hors ligne" : "Activer le mode hors ligne"}
            </Button>
          ) : (
            <Button
              variant="outline"
              disabled={!engine || status.syncing}
              onClick={() => void engine?.syncNow()}
            >
              Synchroniser maintenant
            </Button>
          )}
        </div>
        {needsActivation && (
          <p className="text-xs text-muted-foreground">
            L&apos;activation demande qu&apos;un responsable des présences soit connecté dans ce
            navigateur, sur cet établissement.
          </p>
        )}

        {review.length > 0 && (
          <div className="flex flex-col gap-2">
            <h3 className="text-sm font-semibold">Pointages refusés par le serveur</h3>
            <ul className="max-h-60 divide-y overflow-y-auto text-sm">
              {review.map((row) => (
                <li key={row.mutationId} className="py-1.5">
                  <span className="font-medium">
                    {(row.local?.personName as string) ?? (row.local?.code as string) ?? "—"}
                  </span>{" "}
                  · {row.type === "attendance.checkOut" ? "sortie" : "arrivée"} à{" "}
                  {new Date(row.occurredAt).toLocaleTimeString(undefined, {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                  <span className="block text-xs text-muted-foreground">{row.reason ?? row.code}</span>
                </li>
              ))}
            </ul>
            <Button
              size="sm"
              variant="outline"
              className="w-fit"
              onClick={() =>
                void engine?.acknowledge(review.map((r) => r.seq!).filter(Boolean))
              }
            >
              Marquer comme vus
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
