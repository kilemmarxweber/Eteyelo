import Dexie, { type Table } from "dexie";

/**
 * Base locale (IndexedDB) d'un appareil de synchro, une par branche.
 *
 * - `meta`    : identifiants de l'appareil, curseur, génération du bootstrap.
 * - `records` : copie locale des entités servies par /api/sync/v1 (lecture seule
 *               côté client : seules la synchro et le bootstrap y écrivent).
 * - `outbox`  : commandes métier en attente d'envoi, dans l'ordre (`seq`).
 */

export type SyncMetaRow = { key: string; value: unknown };

export type SyncRecordRow = {
  entity: string;
  id: string;
  /** Génération du bootstrap qui a écrit la ligne (purge des lignes disparues). */
  gen: number;
  data: Record<string, unknown>;
};

export type OutboxState = "pending" | "applied" | "rejected" | "conflict";

export type OutboxRow = {
  seq?: number;
  mutationId: string;
  type: string;
  payload: unknown;
  /** Heure de l'action sur l'appareil (ISO). */
  occurredAt: string;
  baseVersion?: string | null;
  state: OutboxState;
  attempts: number;
  lastError?: string | null;
  /** Réponse du serveur une fois la commande réglée. */
  code?: string | null;
  reason?: string | null;
  result?: unknown;
  flagged?: boolean;
  settledAt?: string | null;
  /** Données d'affichage locales (nom, type de personne…), jamais envoyées. */
  local?: Record<string, unknown>;
};

export class SyncDatabase extends Dexie {
  meta!: Table<SyncMetaRow, string>;
  records!: Table<SyncRecordRow, [string, string]>;
  outbox!: Table<OutboxRow, number>;

  constructor(name: string) {
    super(name);
    this.version(1).stores({
      meta: "&key",
      records: "&[entity+id], entity",
      outbox: "++seq, &mutationId, state",
    });
  }
}

const cache = new Map<string, SyncDatabase>();

export function openSyncDatabase(scope: string) {
  const name = `eteyelo-sync:${scope}`;
  let db = cache.get(name);
  if (!db) {
    db = new SyncDatabase(name);
    cache.set(name, db);
  }
  return db;
}

export async function getMeta<T>(db: SyncDatabase, key: string): Promise<T | null> {
  const row = await db.meta.get(key);
  return (row?.value as T | undefined) ?? null;
}

export function setMeta(db: SyncDatabase, key: string, value: unknown) {
  return db.meta.put({ key, value });
}
