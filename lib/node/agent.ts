/**
 * Agent de synchronisation du nœud local (processus séparé : scripts/node-agent.ts).
 *
 * Synchronise dès que :
 *  - une ligne change localement (LISTEN eteyelo_node, regroupé sur 1 s) ;
 *  - le VPS signale un changement (WebSocket node.poke) ;
 *  - toutes les 30 s (filet de sécurité), et au retour de la connexion.
 * En cas d'échec : nouvel essai avec un délai croissant (max 2 min).
 * L'état (connecté, en attente, conflits, erreur) est écrit dans SyncMeta
 * « node.sync » et affiché par l'application.
 */
import { Client } from "pg";

import { pendingCount, PUSH_CURSOR_KEY, setMeta, syncOnce, type LocalDb } from "@/lib/node/agent-core";
import { readMigrations, type Query } from "@/lib/node/catalog";
import { httpReplication, type NodeCredentials } from "@/lib/node/http-upstream";
import { parseCursor } from "@/lib/node/rows";
import { schemaHashOf } from "@/lib/node/schema-hash";

export const SYNC_STATUS_KEY = "node.sync";

export type NodeSyncStatus = {
  connected: boolean;
  realtime: boolean;
  syncing: boolean;
  pending: number;
  conflicts: number;
  lastSyncAt: string | null;
  lastError: string | null;
  serverOffsetMs: number;
  updatedAt: string;
};

const FALLBACK_INTERVAL_MS = 30_000;
const LOCAL_DEBOUNCE_MS = 1_000;
const MAX_BACKOFF_MS = 120_000;
const PURGE_INTERVAL_MS = 6 * 3600_000;

const log = (...args: unknown[]) => console.log(new Date().toISOString(), "[node-agent]", ...args);

export async function runNodeAgent(databaseUrl: string) {
  const db = new Client({ connectionString: databaseUrl });
  await db.connect();
  const local: LocalDb = { query: (async (sql, params) => (await db.query(sql, params as unknown[])).rows) as Query };

  // Tables ajoutées par une mise à jour : capture des changements installée.
  await local.query(`select eteyelo_node_install_capture()`);

  const status: NodeSyncStatus = {
    connected: false,
    realtime: false,
    syncing: false,
    pending: 0,
    conflicts: 0,
    lastSyncAt: null,
    lastError: null,
    serverOffsetMs: 0,
    updatedAt: new Date().toISOString(),
  };
  const save = async () => {
    status.updatedAt = new Date().toISOString();
    status.pending = await pendingCount(local).catch(() => status.pending);
    const [c] = await local.query<{ n: number }>(
      `select count(*)::int as n from "NodeConflict" where "resolvedAt" is null`,
    );
    status.conflicts = Number(c?.n ?? 0);
    await setMeta(local, SYNC_STATUS_KEY, JSON.stringify(status));
  };

  const readJson = async <T>(key: string) => {
    const rows = await local.query<{ value: string }>(`select value from "SyncMeta" where key = $1`, [key]);
    try {
      return rows[0] ? (JSON.parse(rows[0].value) as T) : null;
    } catch {
      return null;
    }
  };

  // Attendre la fin du premier lancement (page /setup).
  let creds: NodeCredentials | null = null;
  for (;;) {
    const state = await readJson<{ phase: string }>("node.state");
    creds = await readJson<NodeCredentials>("node.credentials");
    if (state?.phase === "ready" && creds) break;
    await new Promise((r) => setTimeout(r, 5_000));
  }
  log(`organisation ${creds.organizationName ?? creds.organizationId}, serveur central ${creds.upstream}`);

  const schemaHash = schemaHashOf(await readMigrations(local.query));
  const upstream = httpReplication(creds, schemaHash);

  let timer: NodeJS.Timeout | null = null;
  let running = false;
  let again = false;
  let failures = 0;

  const schedule = (delay: number) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => void cycle(), delay);
  };

  const cycle = async () => {
    if (running) {
      again = true;
      return;
    }
    running = true;
    status.syncing = true;
    try {
      const t0 = Date.now();
      const ping = await upstream.ping();
      status.serverOffsetMs = new Date(ping.serverTime).getTime() - Math.round((t0 + Date.now()) / 2);
      status.connected = true;
      if (ping.schemaHash !== schemaHash) {
        throw new Error("Versions différentes entre ce serveur et le serveur central : mettez à jour.");
      }
      ensureSocket(ping.wsUrl);
      const r = await syncOnce(local, upstream);
      if (r.sent || r.received) log(`envoyés ${r.sent}, reçus ${r.received}, conflits ${r.conflicts}`);
      status.lastSyncAt = new Date().toISOString();
      status.lastError = null;
      failures = 0;
      schedule(FALLBACK_INTERVAL_MS);
    } catch (error) {
      failures += 1;
      const message = error instanceof Error ? error.message : String(error);
      status.connected = !/injoignable|fetch failed|ECONN|ETIMEDOUT|ENOTFOUND|network/i.test(message);
      status.lastError = message;
      const delay = Math.min(MAX_BACKOFF_MS, 2_000 * 2 ** Math.min(failures, 6)) * (0.8 + Math.random() * 0.4);
      log(`échec (${message}), nouvel essai dans ${Math.round(delay / 1000)} s`);
      schedule(delay);
    } finally {
      running = false;
      status.syncing = false;
      await save().catch(() => {});
      if (again) {
        again = false;
        schedule(0);
      }
    }
  };

  // ─── Temps réel VPS → nœud (WebSocket) ────────────────────────────────────
  let socket: WebSocket | null = null;
  let socketUrl: string | null = null;
  let socketRetry = 0;
  function ensureSocket(wsUrl: string | null) {
    if (!wsUrl || typeof WebSocket === "undefined") return;
    if (socket && socketUrl === wsUrl) return;
    socketUrl = wsUrl;
    const url = new URL(wsUrl);
    url.searchParams.set("node", "1");
    const ws = new WebSocket(url.toString());
    socket = ws;
    ws.addEventListener("open", () => {
      ws.send(JSON.stringify({ type: "node.hello", nodeId: creds!.nodeId, nodeKey: creds!.key }));
    });
    ws.addEventListener("message", (event) => {
      try {
        const msg = JSON.parse(String(event.data)) as { type?: string };
        if (msg.type === "connected") {
          socketRetry = 0;
          status.realtime = true;
          void save();
          schedule(0);
        } else if (msg.type === "node.poke") {
          schedule(200);
        }
      } catch {
        // ignoré
      }
    });
    ws.addEventListener("close", () => {
      status.realtime = false;
      socket = null;
      const delay = Math.min(60_000, 2_000 * 2 ** socketRetry++);
      setTimeout(() => ensureSocket(socketUrl), delay);
    });
    ws.addEventListener("error", () => ws.close());
  }

  // ─── Changements locaux (LISTEN) ──────────────────────────────────────────
  const listener = new Client({ connectionString: databaseUrl });
  await listener.connect();
  await listener.query("LISTEN eteyelo_node");
  let localTimer: NodeJS.Timeout | null = null;
  listener.on("notification", () => {
    if (localTimer) return;
    localTimer = setTimeout(() => {
      localTimer = null;
      schedule(0);
    }, LOCAL_DEBOUNCE_MS);
  });

  // ─── Ménage du journal local ──────────────────────────────────────────────
  // Changements reçus : inutiles après 1 jour. Changements locaux : seulement
  // une fois envoyés au VPS (jamais ceux en attente, même après une longue coupure).
  setInterval(() => {
    void (async () => {
      const [meta] = await local.query<{ value: string }>(
        `select value from "SyncMeta" where key = $1`,
        [PUSH_CURSOR_KEY],
      );
      const pushed = parseCursor(meta?.value);
      await local.query(`delete from "NodeChange" where origin is not null and at < now() - interval '1 day'`);
      if (pushed) {
        await local.query(
          `delete from "NodeChange"
            where origin is null and (txid, id) <= ($1::bigint, $2::bigint) and at < now() - interval '7 days'`,
          [pushed.txid.toString(), pushed.id.toString()],
        );
      }
    })().catch(() => {});
  }, PURGE_INTERVAL_MS);

  await save();
  schedule(0);
  log("démarré");
}
