import {
  getMeta,
  setMeta,
  type OutboxRow,
  type SyncDatabase,
} from "@/lib/sync/client/db";

/**
 * Moteur de synchro côté navigateur (kiosque, puis PWA en phase 3).
 *
 * Cycle : ping → (bootstrap si pas de curseur) → push de l'outbox → pull.
 * Déclencheurs : enqueue, retour du réseau, onglet visible, `sync.poke` du
 * WebSocket, intervalle de secours. Un seul cycle à la fois ; une demande
 * pendant un cycle en relance un juste après.
 *
 * Aucune commande n'est jamais supprimée sans réponse définitive du serveur.
 */

export type SyncCredentials = { deviceId: string; deviceKey: string };

export type SyncStatus = {
  ready: boolean;
  registered: boolean;
  /** null tant qu'aucun échange n'a eu lieu. */
  online: boolean | null;
  syncing: boolean;
  bootstrapped: boolean;
  pending: number;
  /** Commandes refusées ou en conflit, pas encore vues. */
  needsReview: number;
  lastSyncAt: string | null;
  lastError: string | null;
  /** Heure serveur − heure de l'appareil (ms). */
  serverOffsetMs: number;
  wsConnected: boolean;
  /** Appareil révoqué ou inconnu : il faut le réactiver. */
  revoked: boolean;
};

export type EnqueueInput = {
  type: string;
  payload: unknown;
  occurredAt?: Date;
  baseVersion?: string | null;
  local?: Record<string, unknown>;
};

type Hints = {
  backoff: { baseMs: number; maxMs: number; jitter: number };
  fallbackPullMs: number;
  wsPullMs: number;
  pingIntervalMs: number;
  pingTimeoutMs: number;
};

const DEFAULT_HINTS: Hints = {
  backoff: { baseMs: 1_000, maxMs: 60_000, jitter: 0.3 },
  fallbackPullMs: 30_000,
  wsPullMs: 300_000,
  pingIntervalMs: 15_000,
  pingTimeoutMs: 5_000,
};

const SCHEMA_VERSION = 1;
const REQUEST_TIMEOUT_MS = 15_000;
const PUSH_BATCH = 50;
const APPLIED_RETENTION_MS = 3 * 24 * 3600_000;

export class SyncApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

class NetworkError extends Error {}

export function newMutationId(): string {
  const c = globalThis.crypto;
  if (typeof c?.randomUUID === "function") return c.randomUUID();
  // Contexte non sécurisé (http sur le réseau local) : UUID v4 manuel.
  const b = c.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

/** Lit `hints` de /ping (clés de `syncClientHints` côté serveur). */
function readHints(raw: unknown): Hints {
  const h = (raw ?? {}) as Record<string, unknown>;
  const num = (v: unknown, d: number) =>
    typeof v === "number" && Number.isFinite(v) && v > 0 ? v : d;
  return {
    backoff: {
      baseMs: num(h.backoffBaseMs, DEFAULT_HINTS.backoff.baseMs),
      maxMs: num(h.backoffMaxMs, DEFAULT_HINTS.backoff.maxMs),
      jitter: num(h.backoffJitter, DEFAULT_HINTS.backoff.jitter),
    },
    fallbackPullMs: num(h.fallbackPullIntervalMs, DEFAULT_HINTS.fallbackPullMs),
    wsPullMs: num(h.wsPullIntervalMs, DEFAULT_HINTS.wsPullMs),
    pingIntervalMs: num(h.pingIntervalMs, DEFAULT_HINTS.pingIntervalMs),
    pingTimeoutMs: num(h.pingTimeoutMs, DEFAULT_HINTS.pingTimeoutMs),
  };
}

export type SyncEngineOptions = {
  /** Préfixe des URLs (vide = même origine). */
  baseUrl?: string;
  /** Connexion WebSocket en mode kiosque (`sync.hello`). */
  kioskSocket?: boolean;
};

export class SyncEngine {
  private creds: SyncCredentials | null = null;
  private cursor: string | null = null;
  private gen = 0;
  private hints = DEFAULT_HINTS;
  private wsUrl: string | null = null;
  private status: SyncStatus = {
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
  private listeners = new Set<(s: SyncStatus) => void>();
  private running: Promise<void> | null = null;
  private again = false;
  private failures = 0;
  private started = false;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private kickTimer: ReturnType<typeof setTimeout> | null = null;
  private ws: WebSocket | null = null;
  private wsFailures = 0;
  private wsTimer: ReturnType<typeof setTimeout> | null = null;
  private wsPing: ReturnType<typeof setInterval> | null = null;
  private readonly baseUrl: string;

  constructor(
    readonly db: SyncDatabase,
    private readonly options: SyncEngineOptions = {},
  ) {
    this.baseUrl = options.baseUrl ?? "";
  }

  // ─── État ────────────────────────────────────────────────────────────────

  getStatus() {
    return this.status;
  }

  subscribe(listener: (s: SyncStatus) => void) {
    this.listeners.add(listener);
    listener(this.status);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private patch(next: Partial<SyncStatus>) {
    this.status = { ...this.status, ...next };
    for (const l of this.listeners) l(this.status);
  }

  private async refreshCounts() {
    const [pending, needsReview] = await Promise.all([
      this.db.outbox.where("state").equals("pending").count(),
      this.db.outbox
        .where("state")
        .anyOf("rejected", "conflict")
        .filter((r) => !r.local?.acknowledged)
        .count(),
    ]);
    this.patch({ pending, needsReview });
  }

  async init() {
    this.creds = await getMeta<SyncCredentials>(this.db, "credentials");
    this.cursor = await getMeta<string>(this.db, "cursor");
    this.gen = (await getMeta<number>(this.db, "gen")) ?? 0;
    this.patch({
      ready: true,
      registered: Boolean(this.creds),
      bootstrapped: Boolean(this.cursor),
      lastSyncAt: await getMeta<string>(this.db, "lastSyncAt"),
      revoked: Boolean(await getMeta<boolean>(this.db, "revoked")),
    });
    await this.refreshCounts();
  }

  getCredentials(): SyncCredentials | null {
    return this.creds ? { ...this.creds } : null;
  }

  async setCredentials(creds: SyncCredentials) {
    await this.db.transaction("rw", this.db.meta, async () => {
      await setMeta(this.db, "credentials", creds);
      await setMeta(this.db, "revoked", false);
      // Nouvel appareil : on repart d'un bootstrap complet.
      await this.db.meta.delete("cursor");
    });
    this.creds = creds;
    this.cursor = null;
    this.patch({ registered: true, revoked: false, bootstrapped: false, lastError: null });
    this.connectSocket();
    this.kick(0);
  }

  // ─── Cycle de vie ────────────────────────────────────────────────────────

  start() {
    if (this.started || typeof window === "undefined") return;
    this.started = true;
    window.addEventListener("online", this.onOnline);
    window.addEventListener("offline", this.onOffline);
    document.addEventListener("visibilitychange", this.onVisible);
    this.connectSocket();
    this.kick(0);
  }

  stop() {
    if (!this.started) return;
    this.started = false;
    window.removeEventListener("online", this.onOnline);
    window.removeEventListener("offline", this.onOffline);
    document.removeEventListener("visibilitychange", this.onVisible);
    if (this.timer) clearTimeout(this.timer);
    if (this.kickTimer) clearTimeout(this.kickTimer);
    this.closeSocket();
  }

  private onOnline = () => {
    this.failures = 0;
    this.connectSocket();
    this.kick(0);
  };

  private onOffline = () => {
    this.patch({ online: false });
    this.closeSocket();
  };

  private onVisible = () => {
    if (document.visibilityState === "visible") this.kick(0);
  };

  /** Demande un cycle (regroupé si plusieurs demandes rapprochées). */
  kick(delayMs = 300) {
    if (!this.started) return;
    if (this.kickTimer) clearTimeout(this.kickTimer);
    this.kickTimer = setTimeout(() => {
      this.kickTimer = null;
      void this.syncNow();
    }, delayMs);
  }

  private scheduleNext() {
    if (!this.started) return;
    if (this.timer) clearTimeout(this.timer);
    let delay: number;
    if (this.failures > 0) {
      const { baseMs, maxMs, jitter } = this.hints.backoff;
      const raw = Math.min(maxMs, baseMs * 2 ** Math.min(this.failures - 1, 16));
      delay = raw * (1 - jitter + Math.random() * jitter * 2);
    } else {
      delay = this.status.wsConnected ? this.hints.wsPullMs : this.hints.fallbackPullMs;
    }
    this.timer = setTimeout(() => void this.syncNow(), delay);
  }

  // ─── Outbox ──────────────────────────────────────────────────────────────

  async enqueue(input: EnqueueInput): Promise<OutboxRow> {
    const row: OutboxRow = {
      mutationId: newMutationId(),
      type: input.type,
      payload: input.payload,
      occurredAt: (input.occurredAt ?? new Date()).toISOString(),
      baseVersion: input.baseVersion ?? null,
      state: "pending",
      attempts: 0,
      local: input.local,
    };
    row.seq = await this.db.outbox.add(row);
    await this.refreshCounts();
    this.kick();
    return row;
  }

  async acknowledge(seqs: number[]) {
    await this.db.transaction("rw", this.db.outbox, async () => {
      for (const seq of seqs) {
        const row = await this.db.outbox.get(seq);
        if (row) {
          await this.db.outbox.update(seq, {
            local: { ...(row.local ?? {}), acknowledged: true },
          });
        }
      }
    });
    await this.refreshCounts();
  }

  // ─── Réseau ──────────────────────────────────────────────────────────────

  private async request<T>(
    path: string,
    init: RequestInit & { timeoutMs?: number; auth?: boolean } = {},
  ): Promise<T> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), init.timeoutMs ?? REQUEST_TIMEOUT_MS);
    const headers = new Headers(init.headers);
    headers.set("x-sync-schema", String(SCHEMA_VERSION));
    if (init.auth !== false && this.creds) {
      headers.set("x-sync-device-id", this.creds.deviceId);
      headers.set("x-sync-device-key", this.creds.deviceKey);
    }
    let res: Response;
    try {
      res = await fetch(`${this.baseUrl}${path}`, {
        ...init,
        headers,
        cache: "no-store",
        credentials: "omit",
        signal: controller.signal,
      });
    } catch (error) {
      throw new NetworkError(error instanceof Error ? error.message : "Réseau indisponible");
    } finally {
      clearTimeout(timeout);
    }
    let body: Record<string, unknown> = {};
    try {
      body = (await res.json()) as Record<string, unknown>;
    } catch {
      if (res.ok) throw new NetworkError("Réponse illisible");
    }
    if (!res.ok) {
      // Proxy / page d'erreur HTML (502, 504…) : on traite comme une coupure.
      if (res.status >= 500 || !body.code) {
        throw new NetworkError(`HTTP ${res.status}`);
      }
      throw new SyncApiError(
        res.status,
        String(body.code),
        String(body.message ?? body.code),
      );
    }
    return body as T;
  }

  private async ping() {
    const t0 = Date.now();
    const res = await this.request<{
      serverTime: string;
      hints?: unknown;
      wsUrl?: string | null;
    }>("/api/sync/v1/ping", { auth: false, timeoutMs: this.hints.pingTimeoutMs });
    const t1 = Date.now();
    const server = Date.parse(res.serverTime);
    if (Number.isFinite(server)) {
      this.patch({ serverOffsetMs: Math.round(server - (t0 + t1) / 2) });
    }
    this.hints = readHints(res.hints);
    const wsUrl = res.wsUrl || null;
    if (wsUrl !== this.wsUrl) {
      this.wsUrl = wsUrl;
      this.closeSocket();
      this.connectSocket();
    }
  }

  // ─── Synchro ─────────────────────────────────────────────────────────────

  syncNow(): Promise<void> {
    if (this.running) {
      this.again = true;
      return this.running;
    }
    this.running = (async () => {
      do {
        this.again = false;
        await this.cycle();
      } while (this.again && this.started);
    })().finally(() => {
      this.running = null;
      this.scheduleNext();
    });
    return this.running;
  }

  private async cycle() {
    if (!this.creds || this.status.revoked) return;
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      this.patch({ online: false });
      return;
    }
    this.patch({ syncing: true });
    try {
      await this.ping();
      this.patch({ online: true });
      if (!this.cursor) await this.bootstrap();
      const pushOk = await this.push();
      await this.pull();
      await this.pruneOutbox();
      const now = new Date().toISOString();
      await setMeta(this.db, "lastSyncAt", now);
      this.failures = pushOk ? 0 : this.failures + 1;
      this.patch({ lastSyncAt: now, lastError: pushOk ? null : this.status.lastError });
    } catch (error) {
      await this.handleError(error);
    } finally {
      await this.refreshCounts();
      this.patch({ syncing: false });
    }
  }

  private async handleError(error: unknown) {
    this.failures += 1;
    if (error instanceof NetworkError) {
      this.patch({ online: false, lastError: null });
      return;
    }
    if (error instanceof SyncApiError) {
      if (
        error.status === 401 ||
        (error.status === 403 && error.code === "device_revoked")
      ) {
        await setMeta(this.db, "revoked", true);
        this.closeSocket();
        this.patch({ revoked: true, lastError: error.message });
        return;
      }
      if (error.status === 410) {
        // Journal purgé : bootstrap complet au prochain cycle.
        this.cursor = null;
        await this.db.meta.delete("cursor");
        this.failures = 0;
        this.again = true;
        return;
      }
      this.patch({ lastError: error.message });
      return;
    }
    this.patch({ lastError: error instanceof Error ? error.message : String(error) });
  }

  private async bootstrap() {
    const start = await this.request<{ cursor: string; entities: string[] }>(
      "/api/sync/v1/bootstrap",
    );
    const gen = this.gen + 1;
    for (const entity of start.entities) {
      let after: string | null = null;
      do {
        const qs = new URLSearchParams({ entity });
        if (after) qs.set("after", after);
        const page: {
          rows: Array<{ id: string } & Record<string, unknown>>;
          nextAfter: string | null;
        } = await this.request(`/api/sync/v1/bootstrap?${qs}`);
        await this.db.records.bulkPut(
          page.rows.map((data) => ({ entity, id: data.id, gen, data })),
        );
        after = page.nextAfter;
      } while (after);
    }
    await this.db.transaction("rw", this.db.records, this.db.meta, async () => {
      await this.db.records.filter((r) => r.gen !== gen).delete();
      await setMeta(this.db, "gen", gen);
      await setMeta(this.db, "cursor", start.cursor);
      await setMeta(this.db, "bootstrappedAt", new Date().toISOString());
    });
    this.gen = gen;
    this.cursor = start.cursor;
    this.patch({ bootstrapped: true });
  }

  /** Renvoie false si des commandes doivent être réessayées plus tard. */
  private async push(): Promise<boolean> {
    for (;;) {
      const batch = await this.db.outbox
        .orderBy("seq")
        .filter((r) => r.state === "pending")
        .limit(PUSH_BATCH)
        .toArray();
      if (batch.length === 0) return true;

      const res = await this.request<{
        results: Array<{
          mutationId: string;
          status: string;
          code?: string;
          reason?: string;
          result?: unknown;
          flagged?: boolean;
        }>;
      }>("/api/sync/v1/push", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          clientSentAt: new Date().toISOString(),
          mutations: batch.map((r) => ({
            mutationId: r.mutationId,
            type: r.type,
            payload: r.payload,
            occurredAt: r.occurredAt,
            baseVersion: r.baseVersion ?? null,
          })),
        }),
      });

      let blocked = false;
      let settled = 0;
      const settledAt = new Date().toISOString();
      await this.db.transaction("rw", this.db.outbox, async () => {
        for (const result of res.results) {
          const row = batch.find((r) => r.mutationId === result.mutationId);
          if (!row?.seq) continue;
          if (
            result.status === "applied" ||
            result.status === "rejected" ||
            result.status === "conflict"
          ) {
            await this.db.outbox.update(row.seq, {
              state: result.status,
              code: result.code ?? null,
              reason: result.reason ?? null,
              result: result.result,
              flagged: Boolean(result.flagged),
              settledAt,
              lastError: null,
            });
            settled += 1;
          } else {
            blocked = true;
            await this.db.outbox.update(row.seq, {
              attempts: row.attempts + 1,
              lastError: result.reason ?? result.status,
            });
          }
        }
      });
      await this.refreshCounts();
      if (blocked || settled === 0) {
        this.patch({ lastError: "Certaines actions seront renvoyées plus tard." });
        return false;
      }
    }
  }

  private async pull() {
    for (;;) {
      const qs = new URLSearchParams({ cursor: this.cursor ?? "0.0" });
      const res = await this.request<{
        changes: Array<
          | { entity: string; op: "upsert"; id: string; data: Record<string, unknown> }
          | { entity: string; op: "delete"; id: string }
        >;
        cursor: string;
        hasMore: boolean;
      }>(`/api/sync/v1/pull?${qs}`);

      await this.db.transaction("rw", this.db.records, this.db.meta, async () => {
        for (const change of res.changes) {
          if (change.op === "upsert") {
            await this.db.records.put({
              entity: change.entity,
              id: change.id,
              gen: this.gen,
              data: change.data,
            });
          } else {
            await this.db.records.delete([change.entity, change.id]);
          }
        }
        // Curseur écrit dans la MÊME transaction que les changements.
        await setMeta(this.db, "cursor", res.cursor);
      });
      this.cursor = res.cursor;
      if (!res.hasMore) return;
    }
  }

  private async pruneOutbox() {
    const limit = new Date(Date.now() - APPLIED_RETENTION_MS).toISOString();
    await this.db.outbox
      .where("state")
      .equals("applied")
      .filter((r) => (r.settledAt ?? "") < limit)
      .delete();
  }

  // ─── WebSocket (signal seulement) ────────────────────────────────────────

  private connectSocket() {
    if (!this.started || !this.options.kioskSocket || !this.wsUrl || !this.creds) return;
    if (this.status.revoked || this.ws || this.wsTimer) return;
    if (typeof WebSocket === "undefined") return;

    const url = new URL(this.wsUrl);
    url.searchParams.set("kiosk", "1");
    let ws: WebSocket;
    try {
      ws = new WebSocket(url.toString());
    } catch {
      this.scheduleSocketRetry();
      return;
    }
    this.ws = ws;
    const creds = this.creds;

    ws.onopen = () => {
      ws.send(JSON.stringify({ type: "sync.hello", ...creds }));
    };
    ws.onmessage = (event) => {
      let msg: { type?: string };
      try {
        msg = JSON.parse(String(event.data));
      } catch {
        return;
      }
      if (msg.type === "connected") {
        this.wsFailures = 0;
        this.patch({ wsConnected: true });
        this.wsPing = setInterval(() => {
          if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ type: "ping" }));
        }, this.hints.pingIntervalMs);
        // Rattrape ce qui a pu changer pendant la coupure.
        this.kick(0);
      } else if (msg.type === "sync.poke") {
        this.kick();
      }
    };
    ws.onclose = (event) => {
      if (this.wsPing) clearInterval(this.wsPing);
      this.wsPing = null;
      if (this.ws === ws) this.ws = null;
      this.patch({ wsConnected: false });
      if (event.code === 4401) this.wsFailures = Math.max(this.wsFailures, 6);
      this.scheduleSocketRetry();
    };
    ws.onerror = () => {
      // onclose suit toujours.
    };
  }

  private scheduleSocketRetry() {
    if (!this.started) return;
    this.wsFailures += 1;
    const { baseMs, maxMs, jitter } = this.hints.backoff;
    const raw = Math.min(maxMs, baseMs * 2 ** Math.min(this.wsFailures - 1, 16));
    const delay = raw * (1 - jitter + Math.random() * jitter * 2);
    this.wsTimer = setTimeout(() => {
      this.wsTimer = null;
      this.connectSocket();
    }, delay);
  }

  private closeSocket() {
    if (this.wsTimer) clearTimeout(this.wsTimer);
    this.wsTimer = null;
    if (this.wsPing) clearInterval(this.wsPing);
    this.wsPing = null;
    const ws = this.ws;
    this.ws = null;
    if (ws) {
      ws.onclose = null;
      ws.close();
    }
    if (this.status.wsConnected) this.patch({ wsConnected: false });
  }
}
