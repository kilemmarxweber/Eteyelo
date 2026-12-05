import "server-only";

import { AsyncLocalStorage } from "node:async_hooks";

import { setClockProvider } from "@/lib/timezone";

/**
 * Horloge de rejeu : pendant `runAtTime(at, fn)`, `nowLocal()` renvoie `at`
 * pour tout le code appelé par `fn` (y compris les promesses lancées sans
 * attendre). Hors de ce contexte, rien ne change.
 *
 * Sert aux commandes de synchro : un pointage fait hors ligne à 7 h 52 est
 * évalué (présent / retard, séance du jour, fenêtre de sortie) à 7 h 52,
 * et non à l'heure où la connexion revient.
 */
const replayClock = new AsyncLocalStorage<Date>();

setClockProvider(() => replayClock.getStore() ?? null);

export function runAtTime<T>(at: Date, fn: () => Promise<T>): Promise<T> {
  return replayClock.run(new Date(at.getTime()), fn);
}
