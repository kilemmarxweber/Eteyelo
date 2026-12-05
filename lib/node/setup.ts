import "server-only";

import { Pool } from "pg";

import { PULL_CURSOR_KEY } from "@/lib/node/agent-core";
import { readMigrations, type Query } from "@/lib/node/catalog";
import { isNodeMode, normalizeUpstreamUrl } from "@/lib/node/config";
import { httpUpstream, upstreamFetch, UpstreamError, type NodeCredentials } from "@/lib/node/http-upstream";
import { importOrganization, localDatabaseIsEmpty, type ImportProgress } from "@/lib/node/importer";
import { schemaHashOf } from "@/lib/node/schema-hash";
import { prisma } from "@/lib/prisma";

/**
 * Premier lancement d'un nœud local : appairage avec le VPS puis copie
 * initiale de l'organisation. L'état est gardé dans SyncMeta (clés node.*)
 * pour survivre à un redémarrage du conteneur.
 */

const CREDENTIALS_KEY = "node.credentials";
const STATE_KEY = "node.state";

export type NodeSetupState =
  | { phase: "unpaired" }
  | { phase: "importing"; organizationName: string; progress: ImportProgress | null }
  | { phase: "failed"; organizationName: string; error: string; progress: ImportProgress | null }
  | {
      phase: "ready";
      organizationName: string;
      importedAt: string;
      rows: number;
      tables: number;
      upstreamCursor: string | null;
    };

async function getMeta<T>(key: string): Promise<T | null> {
  const row = await prisma.syncMeta.findUnique({ where: { key } });
  if (!row) return null;
  try {
    return JSON.parse(row.value) as T;
  } catch {
    return null;
  }
}

async function setMeta(key: string, value: unknown) {
  const json = JSON.stringify(value);
  await prisma.syncMeta.upsert({ where: { key }, create: { key, value: json }, update: { value: json } });
}

export async function getNodeCredentials() {
  return getMeta<NodeCredentials>(CREDENTIALS_KEY);
}

export async function getNodeSetupState(): Promise<NodeSetupState> {
  const state = await getMeta<NodeSetupState>(STATE_KEY);
  if (state) {
    // Import interrompu par un redémarrage : il sera repris.
    if (state.phase === "importing" && !running) {
      return { ...state, phase: "failed", error: "Import interrompu. Reprenez-le." } as NodeSetupState;
    }
    return state;
  }
  return { phase: "unpaired" };
}

/** Le nœud a-t-il terminé son premier lancement ? (sinon : rediriger vers /setup) */
export async function nodeNeedsSetup() {
  if (!isNodeMode()) return false;
  const state = await getMeta<NodeSetupState>(STATE_KEY);
  return state?.phase !== "ready";
}

const localQuery: Query = (sql, params = []) => prisma.$queryRawUnsafe(sql, ...params);

async function localSchemaHash() {
  return schemaHashOf(await readMigrations(localQuery));
}

export type PairResponse =
  | { ok: true; kind: "paired" }
  | { ok: true; kind: "choose"; organizations: Array<{ id: string; name: string }> }
  | { ok: false; message: string };

/** Étape 1 : identifiants du propriétaire → clé du nœud, puis import en tâche de fond. */
export async function pairAndImport(input: {
  upstream: string;
  email: string;
  password: string;
  organizationId?: string;
  label?: string;
}): Promise<PairResponse> {
  if (!isNodeMode()) return { ok: false, message: "Cette instance n'est pas un serveur local." };
  const upstream = normalizeUpstreamUrl(input.upstream);
  if (!upstream) return { ok: false, message: "Adresse du serveur central invalide." };

  const existing = await getNodeCredentials();
  if (existing) return { ok: false, message: "Ce serveur local est déjà appairé." };
  if (!(await localDatabaseIsEmpty(localQuery))) {
    return {
      ok: false,
      message: "La base locale contient déjà des données. Le premier lancement exige une base vide.",
    };
  }

  const schemaHash = await localSchemaHash();
  type Body =
    | { kind: "choose"; organizations: Array<{ id: string; name: string }> }
    | {
        kind: "paired";
        node: { id: string; key: string; organizationId: string; organizationName: string; idBlock: number };
      };
  let body: Body;
  try {
    body = await upstreamFetch<Body>(upstream, "/api/node/v1/pair", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        email: input.email,
        password: input.password,
        organizationId: input.organizationId,
        label: input.label,
        schemaHash,
        appVersion: process.env.npm_package_version,
      }),
    });
  } catch (error) {
    return { ok: false, message: error instanceof UpstreamError ? error.message : "Serveur central injoignable." };
  }
  if (body.kind === "choose") return { ok: true, kind: "choose", organizations: body.organizations };

  const creds: NodeCredentials = {
    nodeId: body.node.id,
    key: body.node.key,
    upstream,
    organizationId: body.node.organizationId,
    organizationName: body.node.organizationName,
    idBlock: body.node.idBlock,
  };
  await setMeta(CREDENTIALS_KEY, creds);
  startImport();
  return { ok: true, kind: "paired" };
}

let running: Promise<void> | null = null;

/** Lance (ou reprend) l'import en tâche de fond. Sans effet s'il tourne déjà. */
export function startImport() {
  if (running) return;
  running = runImport().finally(() => {
    running = null;
  });
}

async function runImport() {
  const creds = await getNodeCredentials();
  if (!creds) return;
  const organizationName = creds.organizationName ?? "Organisation";
  const previous = await getMeta<NodeSetupState>(STATE_KEY);
  const prevProgress = previous && "progress" in previous ? previous.progress : null;

  let last: ImportProgress | null = prevProgress;
  let lastSave = 0;
  const save = async (p: ImportProgress, force = false) => {
    last = p;
    if (!force && Date.now() - lastSave < 1000) return;
    lastSave = Date.now();
    await setMeta(STATE_KEY, { phase: "importing", organizationName, progress: p });
  };
  await setMeta(STATE_KEY, { phase: "importing", organizationName, progress: prevProgress });

  // Connexion dédiée : le réglage session_replication_role reste sur cette connexion.
  const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 1 });
  const client = await pool.connect();
  try {
    const result = await importOrganization(
      { query: async (sql, params) => (await client.query(sql, params as unknown[])).rows },
      httpUpstream(creds, await localSchemaHash()),
      {
        onProgress: (p) => save(p, p.phase !== "copying"),
        resume: prevProgress?.snapshotId
          ? { snapshotId: prevProgress.snapshotId, completed: prevProgress.completed }
          : undefined,
        idBlock: creds.idBlock,
      },
    );
    if (result.mismatches.length > 0) {
      const list = result.mismatches.map((m) => `${m.table} ${m.actual}/${m.expected}`).join(", ");
      throw new Error(`Copie incomplète : ${list}`);
    }
    // Synchro continue : reprend au curseur noté par le VPS avant la copie.
    if (result.headCursor) {
      await prisma.syncMeta.upsert({
        where: { key: PULL_CURSOR_KEY },
        create: { key: PULL_CURSOR_KEY, value: result.headCursor },
        update: { value: result.headCursor },
      });
    }
    await setMeta(STATE_KEY, {
      phase: "ready",
      organizationName,
      importedAt: new Date().toISOString(),
      rows: result.rows,
      tables: result.tables,
      upstreamCursor: result.headCursor,
    });
  } catch (error) {
    console.error("[node] import", error);
    await setMeta(STATE_KEY, {
      phase: "failed",
      organizationName,
      error: error instanceof Error ? error.message : "Erreur inconnue",
      progress: last,
    });
  } finally {
    client.release();
    await pool.end();
  }
}
