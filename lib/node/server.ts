import "server-only";

import { auth } from "@/lib/auth";
import { readCatalog, readMigrations, copyOrder, type Catalog, type Query } from "@/lib/node/catalog";
import { SNAPSHOT_TTL_MS } from "@/lib/node/maintenance";
import { schemaHashOf } from "@/lib/node/schema-hash";
import { MAX_ID_BLOCKS } from "@/lib/node/id-blocks";
import { mergeSnapshotScope } from "@/lib/node/replication";
import { computeScope, rowsPageSql, scopeCounts, type Exec } from "@/lib/node/scope";
import { ORG_ROLE } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";
import { headCursor } from "@/lib/sync/changes";
import { deviceKeyMatches, generateDeviceKey, hashDeviceKey } from "@/lib/sync/device-key";
import { cursorToString, SyncHttpError } from "@/lib/sync/http";

/**
 * Côté VPS : appairage des nœuds locaux et copie initiale d'une organisation.
 */

export const NODE_ID_HEADER = "x-node-id";
export const NODE_KEY_HEADER = "x-node-key";
export const NODE_SCHEMA_HEADER = "x-node-schema";

export const ROWS_PAGE_MAX = 1000;

const query: Query = (sql, params = []) => prisma.$queryRawUnsafe(sql, ...params);
const exec: Exec = (sql, params = []) => prisma.$executeRawUnsafe(sql, ...params);

let catalogCache: { at: number; catalog: Catalog } | null = null;
async function catalog() {
  if (!catalogCache || Date.now() - catalogCache.at > 10 * 60_000) {
    // Tables ajoutées par une migration récente : capture des changements installée.
    await query(`select eteyelo_node_install_capture()`);
    catalogCache = { at: Date.now(), catalog: await readCatalog(query) };
  }
  return catalogCache.catalog;
}


export async function serverSchema() {
  const migrations = await readMigrations(query);
  return { migrations, hash: schemaHashOf(migrations) };
}

/** Refuse un nœud dont le schéma (liste des migrations) diffère du VPS. */
export async function assertSameSchema(nodeHash: string | null | undefined) {
  const server = await serverSchema();
  if (nodeHash !== server.hash) {
    throw new SyncHttpError(
      409,
      "schema_mismatch",
      "Le serveur local et le VPS n'ont pas la même version de l'application. Mettez le serveur local à jour.",
    );
  }
  return server;
}

// ─── Appairage ──────────────────────────────────────────────────────────────

const failures = new Map<string, { n: number; until: number }>();
const MAX_FAILURES = 5;
const LOCK_MS = 15 * 60_000;

function splitRoles(value: string | null | undefined) {
  return (value ?? "")
    .split(",")
    .map((r) => r.trim().toLowerCase())
    .filter(Boolean);
}

async function verifyPassword(email: string, password: string) {
  const user = await prisma.user.findFirst({
    where: { email },
    select: { id: true, name: true, accounts: { where: { providerId: "credential" }, select: { password: true } } },
  });
  const hash = user?.accounts[0]?.password;
  if (!user || !hash) return null;
  const ctx = await auth.$context;
  return (await ctx.password.verify({ hash, password })) ? user : null;
}

export type PairInput = {
  email: string;
  password: string;
  organizationId?: string;
  label?: string;
  schemaHash: string;
  appVersion?: string;
};

export type PairResult =
  | { kind: "choose"; organizations: Array<{ id: string; name: string }> }
  | {
      kind: "paired";
      node: { id: string; key: string; organizationId: string; organizationName: string; idBlock: number };
    };

/**
 * Crée un nœud pour une organisation dont l'utilisateur est PROPRIÉTAIRE
 * (la copie contient toute l'organisation, mots de passe chiffrés compris).
 */
export async function pairNode(input: PairInput): Promise<PairResult> {
  const email = input.email.trim().toLowerCase();
  const lock = failures.get(email);
  if (lock && lock.until > Date.now() && lock.n >= MAX_FAILURES) {
    throw new SyncHttpError(429, "rate_limited", "Trop d'essais. Réessayez dans 15 minutes.");
  }

  const user = await verifyPassword(email, input.password);
  if (!user) {
    const prev = failures.get(email);
    const n = prev && prev.until > Date.now() ? prev.n + 1 : 1;
    failures.set(email, { n, until: Date.now() + LOCK_MS });
    throw new SyncHttpError(401, "unauthorized", "Email ou mot de passe incorrect.");
  }
  failures.delete(email);

  await assertSameSchema(input.schemaHash);

  const memberships = await prisma.member.findMany({
    where: { userId: user.id, isArchived: false, organization: { isArchived: false } },
    select: { role: true, organization: { select: { id: true, name: true } } },
  });
  const owned = memberships
    .filter((m) => splitRoles(m.role).includes(ORG_ROLE.OWNER))
    .map((m) => m.organization);
  if (owned.length === 0) {
    throw new SyncHttpError(
      403,
      "forbidden",
      "Seul le propriétaire d'une organisation peut installer un serveur local.",
    );
  }

  const org = input.organizationId
    ? owned.find((o) => o.id === input.organizationId)
    : owned.length === 1
      ? owned[0]
      : null;
  if (!org) {
    if (input.organizationId) {
      throw new SyncHttpError(403, "forbidden", "Vous n'êtes pas propriétaire de cette organisation.");
    }
    return { kind: "choose", organizations: owned };
  }

  const key = generateDeviceKey();
  // Plage d'identifiants auto-incrémentés propre au nœud (jamais réattribuée, même révoqué).
  let node: { id: string; idBlock: number | null } | null = null;
  for (let attempt = 0; attempt < 5 && !node; attempt += 1) {
    const used = new Set(
      (await prisma.syncNode.findMany({ where: { idBlock: { not: null } }, select: { idBlock: true } })).map(
        (n) => n.idBlock,
      ),
    );
    let block = 0;
    for (let k = 1; k <= MAX_ID_BLOCKS; k += 1) {
      if (!used.has(k)) {
        block = k;
        break;
      }
    }
    if (!block) {
      throw new SyncHttpError(409, "forbidden", "Nombre maximal de serveurs locaux atteint.");
    }
    node = await prisma.syncNode
      .create({
        data: {
          organizationId: org.id,
          label: input.label?.slice(0, 100) || "Serveur local",
          keyHash: hashDeviceKey(key),
          createdById: user.id,
          schemaHash: input.schemaHash,
          appVersion: input.appVersion?.slice(0, 50),
          lastSeenAt: new Date(),
          idBlock: block,
        },
        select: { id: true, idBlock: true },
      })
      .catch(() => null); // plage prise entre-temps par un autre appairage : on réessaie
  }
  if (!node) throw new SyncHttpError(503, "internal", "Appairage impossible, réessayez.");
  return {
    kind: "paired",
    node: {
      id: node.id,
      key,
      organizationId: org.id,
      organizationName: org.name,
      idBlock: node.idBlock!,
    },
  };
}

// ─── Authentification d'un nœud ─────────────────────────────────────────────

export type NodeContext = { nodeId: string; organizationId: string };

export async function authenticateNode(request: Request): Promise<NodeContext> {
  const nodeId = request.headers.get(NODE_ID_HEADER)?.trim();
  const key = request.headers.get(NODE_KEY_HEADER)?.trim();
  if (!nodeId || !key) throw new SyncHttpError(401, "unauthorized", "Serveur local non identifié.");

  const node = await prisma.syncNode.findUnique({
    where: { id: nodeId },
    select: { id: true, keyHash: true, organizationId: true, revokedAt: true },
  });
  if (!node || !deviceKeyMatches(node.keyHash, key)) {
    throw new SyncHttpError(401, "device_unknown", "Serveur local inconnu.");
  }
  if (node.revokedAt) throw new SyncHttpError(403, "device_revoked", "Serveur local révoqué.");
  const org = await prisma.organization.findUnique({
    where: { id: node.organizationId },
    select: { isArchived: true },
  });
  if (!org || org.isArchived) throw new SyncHttpError(403, "forbidden", "Organisation archivée.");

  await prisma.syncNode.update({ where: { id: node.id }, data: { lastSeenAt: new Date() } });
  return { nodeId: node.id, organizationId: node.organizationId };
}

// ─── Copie initiale ─────────────────────────────────────────────────────────

const computing = new Map<string, Promise<void>>();

/** Démarre le calcul du périmètre (en tâche de fond) et renvoie l'identifiant de la copie. */
export async function createSnapshot(node: NodeContext) {
  const snapshot = await prisma.syncNodeSnapshot.create({
    data: { nodeId: node.nodeId, organizationId: node.organizationId },
    select: { id: true },
  });
  const job = buildSnapshot(snapshot.id, node.organizationId).finally(() => computing.delete(snapshot.id));
  computing.set(snapshot.id, job);
  return snapshot.id;
}

/** Calcul complet (exporté pour les tests, qui l'attendent directement). */
export async function buildSnapshot(snapshotId: string, organizationId: string) {
  try {
    // Curseur noté AVANT le calcul : rien de ce qui change pendant la copie n'est perdu.
    const head = cursorToString(await headCursor());
    const cat = await catalog();
    await computeScope(exec, cat, snapshotId, organizationId);
    // Périmètre persistant de l'organisation : base de la synchro continue.
    await mergeSnapshotScope(query, snapshotId, organizationId);
    const counts = await scopeCounts(query, snapshotId);
    const tables = copyOrder(cat).map((table) => ({ table, count: counts.get(table) ?? 0 }));
    await prisma.syncNodeSnapshot.update({
      where: { id: snapshotId },
      data: { state: "ready", headCursor: head, tables, readyAt: new Date() },
    });
  } catch (error) {
    console.error("[node] copie", snapshotId, error);
    await prisma.syncNodeSnapshot
      .update({
        where: { id: snapshotId },
        data: { state: "failed", error: error instanceof Error ? error.message.slice(0, 500) : "Erreur" },
      })
      .catch(() => {});
  }
}

export async function getSnapshot(node: NodeContext, snapshotId: string) {
  const snap = await prisma.syncNodeSnapshot.findUnique({ where: { id: snapshotId } });
  if (!snap || snap.nodeId !== node.nodeId) throw new SyncHttpError(404, "not_found", "Copie introuvable.");
  if (Date.now() - snap.createdAt.getTime() > SNAPSHOT_TTL_MS) {
    await deleteSnapshot(node, snapshotId);
    throw new SyncHttpError(410, "cursor_expired", "Copie expirée : recommencez.");
  }
  return snap;
}

export async function readSnapshotRows(
  node: NodeContext,
  snapshotId: string,
  table: string,
  after: string,
  limit: number,
) {
  const snap = await getSnapshot(node, snapshotId);
  if (snap.state !== "ready") throw new SyncHttpError(409, "bad_request", "Copie pas encore prête.");
  const cat = await catalog();
  let sql: string;
  try {
    sql = rowsPageSql(cat, table);
  } catch {
    throw new SyncHttpError(400, "bad_request", "Table inconnue.");
  }
  const n = Math.min(Math.max(1, Math.floor(limit) || 500), ROWS_PAGE_MAX);
  const rows = await query<{ k: string; j: string }>(sql, [snapshotId, after, n]);
  return { rows: rows.map((r) => r.j), next: rows.length === n ? rows[rows.length - 1].k : null };
}

export async function deleteSnapshot(node: NodeContext, snapshotId: string) {
  await prisma.$executeRawUnsafe(`delete from "SyncNodeScope" where "snapshotId" = $1`, snapshotId);
  await prisma.syncNodeSnapshot.deleteMany({ where: { id: snapshotId, nodeId: node.nodeId } });
}

// ─── Synchro continue ───────────────────────────────────────────────────────

/** Requête sur la connexion d'une transaction Prisma interactive. */
export function txQuery(tx: { $queryRawUnsafe: (sql: string, ...values: unknown[]) => Promise<unknown> }): Query {
  return async (sql, params = []) => (await tx.$queryRawUnsafe(sql, ...params)) as never;
}

export async function syncCatalog() {
  return catalog();
}
