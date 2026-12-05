/**
 * Client HTTP du nœud local vers le VPS (/api/node/v1/*).
 * Réessaie les erreurs réseau et 5xx (connexion instable) avec un délai croissant.
 */
import type { SnapshotState, Upstream } from "@/lib/node/importer";

export type NodeCredentials = {
  nodeId: string;
  key: string;
  upstream: string;
  organizationId: string;
  organizationName?: string;
  /** Plage d'identifiants auto-incrémentés attribuée par le VPS. */
  idBlock?: number;
};

export class UpstreamError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = "UpstreamError";
  }
}

const TIMEOUT_MS = 60_000;
const RETRIES = 5;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function upstreamFetch<T>(
  base: string,
  path: string,
  init: RequestInit & { headers?: Record<string, string> } = {},
): Promise<T> {
  let lastError: unknown = null;
  for (let attempt = 0; attempt < RETRIES; attempt += 1) {
    if (attempt > 0) await sleep(Math.min(30_000, 1000 * 2 ** attempt));
    let res: Response;
    try {
      res = await fetch(`${base}${path}`, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS) });
    } catch (error) {
      lastError = error;
      continue;
    }
    const body = (await res.json().catch(() => ({}))) as { code?: string; error?: string };
    if (res.ok) return body as T;
    if (res.status >= 500) {
      lastError = new UpstreamError(res.status, body.code ?? "internal", body.error ?? `Erreur ${res.status}`);
      continue;
    }
    throw new UpstreamError(res.status, body.code ?? "error", body.error ?? `Erreur ${res.status}`);
  }
  if (lastError instanceof UpstreamError) throw lastError;
  throw new UpstreamError(0, "network", "Serveur central injoignable. Vérifiez la connexion internet.");
}

export function httpUpstream(creds: NodeCredentials, schemaHash: string): Upstream {
  const headers = {
    "x-node-id": creds.nodeId,
    "x-node-key": creds.key,
    "x-node-schema": schemaHash,
  };
  const base = creds.upstream;
  return {
    async createSnapshot() {
      const body = await upstreamFetch<{ snapshotId: string }>(base, "/api/node/v1/snapshot", {
        method: "POST",
        headers,
      });
      return body.snapshotId;
    },
    async snapshot(id) {
      return upstreamFetch<SnapshotState>(base, `/api/node/v1/snapshot/${encodeURIComponent(id)}`, { headers });
    },
    async rows(id, table, after, limit) {
      const q = new URLSearchParams({ table, after, limit: String(limit) });
      return upstreamFetch<{ rows: string[]; next: string | null }>(
        base,
        `/api/node/v1/snapshot/${encodeURIComponent(id)}/rows?${q}`,
        { headers },
      );
    },
    async finish(id) {
      await upstreamFetch(base, `/api/node/v1/snapshot/${encodeURIComponent(id)}`, { method: "DELETE", headers });
    },
  };
}

export type UpstreamPing = { serverTime: string; wsUrl: string | null; schemaHash: string };

/** Synchro continue : envoi / réception / présence du VPS. */
export function httpReplication(creds: NodeCredentials, schemaHash: string) {
  const headers = {
    "content-type": "application/json",
    "x-node-id": creds.nodeId,
    "x-node-key": creds.key,
    "x-node-schema": schemaHash,
  };
  const base = creds.upstream;
  return {
    ping: () => upstreamFetch<UpstreamPing>(base, "/api/node/v1/ping", { headers }),
    push: (batch: import("@/lib/node/replication").PushBatch) =>
      upstreamFetch<{ duplicate: boolean; results: import("@/lib/node/replication").PushResult[] }>(
        base,
        "/api/node/v1/push",
        { method: "POST", headers, body: JSON.stringify(batch) },
      ),
    changes: (cursor: string, limit: number) =>
      upstreamFetch<{ changes: import("@/lib/node/replication").PulledChange[]; next: string; more: boolean }>(
        base,
        `/api/node/v1/changes?${new URLSearchParams({ cursor, limit: String(limit) })}`,
        { headers },
      ),
  };
}
