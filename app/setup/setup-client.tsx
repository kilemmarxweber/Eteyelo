"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import type { NodeSetupState } from "@/lib/node/setup";

import { nodeSetupStateAction, pairNodeAction, resumeImportAction } from "./setup.action";

type Org = { id: string; name: string };

function percent(state: NodeSetupState) {
  if (state.phase !== "importing" && state.phase !== "failed") return 0;
  const p = state.progress;
  if (!p || p.totalRows === 0) return 0;
  return Math.min(100, Math.round((p.rows / p.totalRows) * 100));
}

function ProgressView({ state }: { state: Extract<NodeSetupState, { phase: "importing" | "failed" }> }) {
  const p = state.progress;
  const label =
    !p || p.phase === "computing"
      ? "Préparation de la copie sur le serveur central…"
      : p.phase === "finishing"
        ? "Vérification des données…"
        : `Copie ${p.doneTables}/${p.totalTables} tables · ${p.rows.toLocaleString()} / ${p.totalRows.toLocaleString()} lignes`;
  return (
    <div className="space-y-3">
      <Progress value={percent(state)} />
      <p className="text-sm text-muted-foreground">{label}</p>
      {p?.table && p.phase === "copying" ? (
        <p className="font-mono text-xs text-muted-foreground">{p.table}</p>
      ) : null}
    </div>
  );
}

export function SetupClient({
  initialState,
  defaultUpstream,
}: {
  initialState: NodeSetupState;
  defaultUpstream: string;
}) {
  const [state, setState] = useState<NodeSetupState>(initialState);
  const [upstream, setUpstream] = useState(defaultUpstream);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [label, setLabel] = useState("Serveur local");
  const [orgs, setOrgs] = useState<Org[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  // Suivi de l'import.
  useEffect(() => {
    if (state.phase !== "importing") return;
    const id = window.setInterval(async () => {
      const next = await nodeSetupStateAction().catch(() => null);
      if (next && next.phase !== "disabled") setState(next);
    }, 1500);
    return () => window.clearInterval(id);
  }, [state.phase]);

  async function pair(organizationId?: string) {
    setBusy(true);
    setMessage(null);
    const res = await pairNodeAction({ upstream, email, password, organizationId, label });
    setBusy(false);
    if (!res.ok) {
      setMessage(res.message);
      return;
    }
    if (res.kind === "choose") {
      setOrgs(res.organizations);
      return;
    }
    setPassword("");
    setState({ phase: "importing", organizationName: "", progress: null });
  }

  async function resume() {
    setBusy(true);
    await resumeImportAction();
    setBusy(false);
    setState((s) => (s.phase === "failed" ? { ...s, phase: "importing" } : s) as NodeSetupState);
  }

  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/30 p-4">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Premier lancement du serveur local</CardTitle>
          <CardDescription>
            Ce serveur démarre avec une base vide. Il récupère toutes les données de votre
            organisation depuis le serveur central, puis fonctionne même sans internet.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {state.phase === "unpaired" && !orgs ? (
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                void pair();
              }}
            >
              <div className="space-y-1.5">
                <Label htmlFor="upstream">Adresse du serveur central</Label>
                <Input
                  id="upstream"
                  value={upstream}
                  onChange={(e) => setUpstream(e.target.value)}
                  placeholder="https://votre-domaine.com"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email du propriétaire de l&apos;organisation</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password">Mot de passe</Label>
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="label">Nom de ce serveur</Label>
                <Input id="label" value={label} onChange={(e) => setLabel(e.target.value)} maxLength={100} />
              </div>
              <Button type="submit" className="w-full" disabled={busy}>
                {busy ? "Connexion au serveur central…" : "Connecter et récupérer les données"}
              </Button>
            </form>
          ) : null}

          {state.phase === "unpaired" && orgs ? (
            <div className="space-y-3">
              <p className="text-sm">Choisissez l&apos;organisation à installer sur ce serveur :</p>
              {orgs.map((o) => (
                <Button
                  key={o.id}
                  variant="outline"
                  className="w-full justify-start"
                  disabled={busy}
                  onClick={() => void pair(o.id)}
                >
                  {o.name}
                </Button>
              ))}
              <Button variant="ghost" onClick={() => setOrgs(null)} disabled={busy}>
                Retour
              </Button>
            </div>
          ) : null}

          {state.phase === "importing" ? (
            <div className="space-y-3">
              <p className="text-sm font-medium">
                Récupération des données{state.organizationName ? ` de ${state.organizationName}` : ""}…
              </p>
              <ProgressView state={state} />
              <p className="text-xs text-muted-foreground">
                Gardez la connexion internet. En cas de coupure, l&apos;import reprend là où il
                s&apos;est arrêté.
              </p>
            </div>
          ) : null}

          {state.phase === "failed" ? (
            <div className="space-y-3">
              <p className="text-sm font-medium text-destructive">Import interrompu</p>
              <p className="text-sm text-muted-foreground">{state.error}</p>
              <ProgressView state={state} />
              <Button onClick={() => void resume()} disabled={busy}>
                Reprendre l&apos;import
              </Button>
            </div>
          ) : null}

          {state.phase === "ready" ? (
            <div className="space-y-3">
              <p className="text-sm font-medium">
                {state.organizationName} est installée : {state.rows.toLocaleString()} lignes copiées.
              </p>
              <Button asChild className="w-full">
                <a href="/auth/sign-in">Se connecter</a>
              </Button>
            </div>
          ) : null}

          {message ? <p className="text-sm text-destructive">{message}</p> : null}
        </CardContent>
      </Card>
    </div>
  );
}
