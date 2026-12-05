"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

import type { KioskSync } from "./use-kiosk-sync";

/**
 * Affiché quand ce poste n'a pas le droit d'utiliser le kiosque en ligne :
 * ni appareil activé, ni responsable des présences connecté sur la branche.
 */
export function KioskActivationGate({ sync }: { sync: KioskSync }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  if (sync.access === "checking") {
    return (
      <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
        Vérification du kiosque…
      </div>
    );
  }

  if (sync.access === "unreachable") {
    return (
      <div className="mx-auto flex max-w-md flex-1 flex-col items-center justify-center gap-4 text-center">
        <p className="text-base font-medium">Serveur injoignable</p>
        <p className="text-sm text-muted-foreground">
          Vérifiez la connexion du poste. Le pointage hors ligne n&apos;est possible que sur un
          kiosque déjà activé.
        </p>
        <Button variant="outline" onClick={() => void sync.refreshAccess()}>
          Réessayer
        </Button>
      </div>
    );
  }

  const revoked = sync.status.revoked;

  async function activate() {
    setBusy(true);
    setMessage(null);
    const res = await sync.activate();
    setBusy(false);
    if (!res.ok) setMessage(res.message);
  }

  return (
    <div className="mx-auto flex max-w-md flex-1 flex-col items-center justify-center gap-4 text-center">
      <p className="text-lg font-semibold">
        {revoked ? "Ce kiosque a été révoqué" : "Kiosque non activé"}
      </p>
      <p className="text-sm text-muted-foreground">
        Pour protéger les présences de l&apos;établissement, seul un poste activé peut pointer.
        Un responsable des présences doit se connecter dans ce navigateur, choisir cet
        établissement, puis activer le kiosque. Il peut ensuite se déconnecter : le poste reste
        activé jusqu&apos;à sa révocation.
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <Button onClick={() => void activate()} disabled={busy || !sync.engine}>
          {busy ? "Activation…" : revoked ? "Réactiver ce kiosque" : "Activer ce kiosque"}
        </Button>
        <Button variant="outline" asChild>
          <a href="/auth/sign-in" target="_blank" rel="noreferrer">
            Se connecter
          </a>
        </Button>
      </div>
      {message ? <p className="text-sm text-destructive">{message}</p> : null}
    </div>
  );
}
