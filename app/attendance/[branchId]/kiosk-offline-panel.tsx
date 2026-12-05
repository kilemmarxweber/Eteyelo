"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { IconCamera, IconCloudOff, IconSearch } from "@tabler/icons-react";

import { AttendanceScanner } from "@/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/attendance/components/attendance-scanner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { getCurrentGeoCoords } from "@/lib/browser-geolocation";
import {
  listLocalPeople,
  localDayState,
  resolveLocalCode,
  searchLocalPeople,
  type LocalPerson,
} from "@/lib/sync/client/attendance-local";
import { getMeta, setMeta, type OutboxRow } from "@/lib/sync/client/db";
import type { SyncEngine, SyncStatus } from "@/lib/sync/client/engine";
import { cn } from "@/lib/utils";

const PERSON_TYPE_LABEL: Record<LocalPerson["personType"], string> = {
  student: "Élève",
  teacher: "Enseignant",
  personnel: "Personnel",
};

const EXIT_REASONS = [
  { code: "MALADIE", label: "Maladie" },
  { code: "URGENCE", label: "Urgence" },
  { code: "AUTORISE", label: "Sortie autorisée" },
  { code: "AUTRE", label: "Autre motif" },
] as const;

type ExitReason = (typeof EXIT_REASONS)[number]["code"];

type Coords = { latitude: number; longitude: number; accuracy?: number };

type Feedback = { tone: "ok" | "warn" | "error"; text: string } | null;

const GEO_TIMEOUT_MS = 8_000;

function hhmm(iso: string) {
  return new Date(iso).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
}

/**
 * Position pour le contrôle de rayon côté serveur. Un kiosque est fixe : si le
 * GPS ne répond pas (souvent hors ligne), on réutilise la dernière position
 * obtenue sur cet appareil.
 */
async function resolveCoords(engine: SyncEngine): Promise<Coords | null> {
  try {
    const coords = await Promise.race([
      getCurrentGeoCoords(),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("timeout")), GEO_TIMEOUT_MS),
      ),
    ]);
    await setMeta(engine.db, "lastCoords", coords);
    return coords;
  } catch {
    return getMeta<Coords>(engine.db, "lastCoords");
  }
}

function outboxLabel(row: OutboxRow) {
  const name = (row.local?.personName as string | undefined) ?? (row.local?.code as string | undefined) ?? "—";
  const action = row.type === "attendance.checkOut" ? "Sortie" : "Arrivée";
  return `${action} · ${name}`;
}

function OutboxStateChip({ row }: { row: OutboxRow }) {
  const map = {
    pending: { text: "En attente", cls: "bg-amber-500/15 text-amber-700 dark:text-amber-400" },
    applied: { text: "Synchronisé", cls: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400" },
    rejected: { text: "Refusé", cls: "bg-destructive/15 text-destructive" },
    conflict: { text: "À vérifier", cls: "bg-destructive/15 text-destructive" },
  } as const;
  const s = map[row.state];
  return (
    <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-medium", s.cls)}>{s.text}</span>
  );
}

export function KioskOfflinePanel({
  engine,
  status,
}: {
  engine: SyncEngine;
  status: SyncStatus;
}) {
  const [people, setPeople] = useState<LocalPerson[]>([]);
  const [code, setCode] = useState("");
  const [query, setQuery] = useState("");
  const [cameraOpen, setCameraOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [recent, setRecent] = useState<OutboxRow[]>([]);
  const [checkout, setCheckout] = useState<LocalPerson | null>(null);
  const codeRef = useRef<HTMLInputElement>(null);

  // L'annuaire change avec la synchro (bootstrap / pull).
  useEffect(() => {
    void listLocalPeople(engine.db).then(setPeople);
  }, [engine, status.bootstrapped, status.lastSyncAt]);

  const refreshRecent = useCallback(async () => {
    const rows = await engine.db.outbox.orderBy("seq").reverse().limit(15).toArray();
    setRecent(rows);
  }, [engine]);

  useEffect(() => {
    void refreshRecent();
  }, [refreshRecent, status.pending, status.needsReview, status.lastSyncAt]);

  const enqueueCheckIn = useCallback(
    async (person: LocalPerson | null, rawCode: string | null) => {
      const coords = await resolveCoords(engine);
      if (!coords) {
        setFeedback({
          tone: "error",
          text: "Position GPS indisponible : autorisez la localisation sur cet appareil.",
        });
        return;
      }
      const occurredAt = new Date();
      await engine.enqueue({
        type: "attendance.checkIn",
        occurredAt,
        payload: person
          ? { via: "person", personType: person.personType, personId: person.id, coords }
          : { via: "scan", code: rawCode, coords },
        local: person
          ? { personType: person.personType, personId: person.id, personName: person.name }
          : { code: rawCode },
      });
      setFeedback(
        person
          ? { tone: "ok", text: `${person.name} : arrivée enregistrée à ${hhmm(occurredAt.toISOString())}.` }
          : { tone: "warn", text: `Code « ${rawCode} » inconnu sur cet appareil : enregistré, il sera vérifié à la reconnexion.` },
      );
      await refreshRecent();
    },
    [engine, refreshRecent],
  );

  const handlePerson = useCallback(
    async (person: LocalPerson) => {
      const state = await localDayState(engine.db, person);
      if (state.kind === "open") {
        setCheckout(person);
        return;
      }
      if (state.kind === "closed") {
        setFeedback({
          tone: "warn",
          text: `${person.name} : déjà pointé(e) aujourd'hui (sortie à ${hhmm(state.at)}).`,
        });
        return;
      }
      await enqueueCheckIn(person, null);
    },
    [engine, enqueueCheckIn],
  );

  const handleCode = useCallback(
    async (raw: string) => {
      const value = raw.trim();
      if (!value || busy) return;
      setBusy(true);
      setFeedback(null);
      try {
        const person = resolveLocalCode(people, value);
        if (person) await handlePerson(person);
        else await enqueueCheckIn(null, value);
      } finally {
        setBusy(false);
        setCode("");
        codeRef.current?.focus();
      }
    },
    [busy, people, handlePerson, enqueueCheckIn],
  );

  const results = searchLocalPeople(people, query);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-900 dark:text-amber-200">
        <IconCloudOff className="mt-0.5 size-5 shrink-0" />
        <div>
          <p className="font-semibold">
            {status.online === false ? "Hors ligne" : "Synchronisation en cours"}
          </p>
          <p>
            Les pointages sont enregistrés sur cet appareil et envoyés dès le retour de la
            connexion, à l&apos;heure où ils ont été faits.
            {status.pending > 0 && ` ${status.pending} en attente.`}
          </p>
          {people.length === 0 && (
            <p className="mt-1 font-medium">
              Aucune donnée locale : la recherche par nom sera disponible après la première
              synchronisation. Les codes scannés sont tout de même enregistrés.
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm">
          <h2 className="font-semibold">Scanner un code</h2>
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              void handleCode(code);
            }}
          >
            <Input
              ref={codeRef}
              autoFocus
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Code ou matricule (lecteur ou clavier)"
              disabled={busy}
            />
            <Button type="submit" disabled={busy || !code.trim()}>
              Valider
            </Button>
          </form>
          <Button
            type="button"
            variant="outline"
            onClick={() => setCameraOpen((v) => !v)}
            className="w-fit"
          >
            <IconCamera className="size-4" />
            {cameraOpen ? "Fermer la caméra" : "Scanner avec la caméra"}
          </Button>
          {cameraOpen && (
            <AttendanceScanner autoStart hideToggle disabled={busy} onScan={(v) => void handleCode(v)} />
          )}
          {feedback && (
            <p
              role="status"
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium",
                feedback.tone === "ok" && "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300",
                feedback.tone === "warn" && "bg-amber-500/15 text-amber-800 dark:text-amber-300",
                feedback.tone === "error" && "bg-destructive/15 text-destructive",
              )}
            >
              {feedback.text}
            </p>
          )}
          <p className="text-xs text-muted-foreground">
            La reconnaissance faciale n&apos;est pas disponible hors ligne.
          </p>
        </section>

        <section className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm">
          <h2 className="font-semibold">Rechercher une personne</h2>
          <div className="relative">
            <IconSearch className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Nom ou matricule (2 caractères min.)"
              className="pl-8"
              // Données partielles (bootstrap interrompu) : déjà utilisables.
              disabled={people.length === 0}
            />
          </div>
          <ul className="flex max-h-72 flex-col divide-y overflow-y-auto">
            {results.map((p) => (
              <li key={`${p.personType}:${p.id}`}>
                <button
                  type="button"
                  disabled={busy}
                  onClick={async () => {
                    setBusy(true);
                    setFeedback(null);
                    try {
                      await handlePerson(p);
                    } finally {
                      setBusy(false);
                    }
                  }}
                  className="flex w-full items-center justify-between gap-2 px-1 py-2 text-left hover:bg-muted/60"
                >
                  <span className="min-w-0">
                    <span className="block truncate font-medium">{p.name}</span>
                    <span className="block text-xs text-muted-foreground">
                      {PERSON_TYPE_LABEL[p.personType]} · {p.matricule}
                    </span>
                  </span>
                  <span className="text-xs text-primary">Pointer</span>
                </button>
              </li>
            ))}
            {query.trim().length >= 2 && results.length === 0 && (
              <li className="py-2 text-sm text-muted-foreground">Aucun résultat.</li>
            )}
          </ul>
        </section>
      </div>

      <section className="rounded-xl border bg-card p-4 shadow-sm">
        <h2 className="mb-2 font-semibold">Derniers pointages de cet appareil</h2>
        {recent.length === 0 ? (
          <p className="text-sm text-muted-foreground">Aucun pointage enregistré.</p>
        ) : (
          <ul className="divide-y text-sm">
            {recent.map((row) => (
              <li key={row.mutationId} className="flex items-center justify-between gap-3 py-2">
                <span className="min-w-0">
                  <span className="block truncate">{outboxLabel(row)}</span>
                  <span className="block text-xs text-muted-foreground">
                    {hhmm(row.occurredAt)}
                    {row.reason && row.state !== "applied" ? ` · ${row.reason}` : ""}
                  </span>
                </span>
                <OutboxStateChip row={row} />
              </li>
            ))}
          </ul>
        )}
      </section>

      <OfflineCheckoutDialog
        person={checkout}
        onClose={() => setCheckout(null)}
        onConfirm={async (mode, reasonCode, reasonNote) => {
          const person = checkout;
          if (!person) return;
          const occurredAt = new Date();
          await engine.enqueue({
            type: "attendance.checkOut",
            occurredAt,
            payload: {
              personType: person.personType,
              personId: person.id,
              mode,
              ...(mode === "early" ? { reasonCode, reasonNote: reasonNote || undefined } : {}),
            },
            local: { personType: person.personType, personId: person.id, personName: person.name },
          });
          setCheckout(null);
          setFeedback({
            tone: "ok",
            text: `${person.name} : sortie ${mode === "early" ? "anticipée " : ""}enregistrée à ${hhmm(occurredAt.toISOString())}.`,
          });
          await refreshRecent();
          codeRef.current?.focus();
        }}
      />
    </div>
  );
}

function OfflineCheckoutDialog({
  person,
  onClose,
  onConfirm,
}: {
  person: LocalPerson | null;
  onClose: () => void;
  onConfirm: (mode: "normal" | "early", reason: ExitReason | null, note: string) => Promise<void>;
}) {
  const [mode, setMode] = useState<"normal" | "early">("normal");
  const [reason, setReason] = useState<ExitReason | null>(null);
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (person) {
      setMode("normal");
      setReason(null);
      setNote("");
    }
  }, [person]);

  const canSave = mode === "normal" || reason !== null;

  return (
    <Dialog open={person !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Sortie · {person?.name}</DialogTitle>
          <DialogDescription>
            Arrivée déjà pointée aujourd&apos;hui. Le serveur vérifiera à la reconnexion
            qu&apos;une sortie normale était permise à cette heure ; sinon, elle apparaîtra
            comme refusée.
          </DialogDescription>
        </DialogHeader>
        <div className="flex gap-2">
          <Button
            type="button"
            variant={mode === "normal" ? "default" : "outline"}
            onClick={() => setMode("normal")}
          >
            Sortie normale
          </Button>
          <Button
            type="button"
            variant={mode === "early" ? "default" : "outline"}
            onClick={() => setMode("early")}
          >
            Sortie anticipée
          </Button>
        </div>
        {mode === "early" && (
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap gap-2">
              {EXIT_REASONS.map((r) => (
                <Button
                  key={r.code}
                  type="button"
                  size="sm"
                  variant={reason === r.code ? "default" : "outline"}
                  onClick={() => setReason(r.code)}
                >
                  {r.label}
                </Button>
              ))}
            </div>
            <Textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={500}
              placeholder="Précision (facultatif)"
            />
          </div>
        )}
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={onClose}>
            Annuler
          </Button>
          <Button
            type="button"
            disabled={!canSave || saving}
            onClick={async () => {
              setSaving(true);
              try {
                await onConfirm(mode, reason, note.trim());
              } finally {
                setSaving(false);
              }
            }}
          >
            Enregistrer la sortie
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
