/**
 * Serveur WebSocket messagerie mobile Klambo.
 * Partage Redis pub/sub avec Next (publishMobileEvent).
 *
 * Run: pnpm mobile:ws
 * Env: MOBILE_WS_PORT=3010 DATABASE_URL REDIS_URL BETTER_AUTH_SECRET
 */
import { createServer } from "node:http";
import { Client as PgClient } from "pg";
import { WebSocketServer, type WebSocket } from "ws";
import { prisma } from "../lib/prisma";
import {
  isCallSignalType,
  shouldMarkBusy,
} from "../lib/mobile/call-signaling-policy";
import {
  MOBILE_WS_CHANNEL,
  realtimeAudience,
  type MobileRealtimeEvent,
} from "../lib/mobile/realtime";
import {
  ensureRedisReady,
  getRedisConnection,
} from "../src/redis/redis";
import { SYNC_PG_CHANNEL, syncConfig } from "../lib/sync/config";
import { deviceKeyMatches } from "../lib/sync/device-key";

type ClientState = {
  ws: WebSocket;
  userId: string;
  organizationId: string | null;
  /** Branches dont ce client reçoit les `sync.poke` (synchro hors ligne). */
  syncBranchIds: Set<string>;
  /** Kiosque authentifié par clé d'appareil : pas de présence ni de messagerie. */
  deviceOnly: boolean;
};

const clients = new Set<ClientState>();
const port = Number(process.env.MOBILE_WS_PORT ?? 3010);

/** Connexion jugée vivante si lastSeen < 120s (ping/heartbeat ~25–30s). */
const ONLINE_TTL_MS = 120_000;

async function authByToken(token: string) {
  const session = await prisma.session.findUnique({
    where: { token },
    select: {
      userId: true,
      expiresAt: true,
      activeOrganizationId: true,
      user: { select: { banned: true } },
    },
  });
  if (!session || session.expiresAt < new Date()) return null;
  if (session.user.banned) return null;
  return session;
}

async function membershipOrgIds(userId: string) {
  const rows = await prisma.member.findMany({
    where: { userId, isArchived: false },
    select: { organizationId: true },
  });
  return rows.map((r) => r.organizationId);
}

/** Appareil de synchro (clé valide, non révoqué, branche active). */
async function authSyncDevice(deviceId: string, deviceKey: string) {
  const device = await prisma.syncDevice.findUnique({
    where: { id: deviceId },
    select: {
      id: true,
      kind: true,
      keyHash: true,
      branchId: true,
      userId: true,
      revokedAt: true,
      branch: { select: { isActive: true } },
    },
  });
  if (!device || device.revokedAt || !device.branch.isActive) return null;
  if (!deviceKeyMatches(device.keyHash, deviceKey)) return null;
  return device;
}

// ─── Serveurs locaux (nœuds) : NOTIFY eteyelo_node → node.poke ──────────────
// Tout changement de ligne sur le VPS émet NOTIFY eteyelo_node. Les nœuds
// connectés sont prévenus (regroupé sur 500 ms) et font un pull : chacun ne
// reçoit que ce qui concerne son organisation.

const NODE_PG_CHANNEL = "eteyelo_node";
const nodeSockets = new Set<WebSocket>();
let nodePokeTimer: NodeJS.Timeout | null = null;

function scheduleNodePoke() {
  if (nodePokeTimer || nodeSockets.size === 0) return;
  nodePokeTimer = setTimeout(() => {
    nodePokeTimer = null;
    const event = JSON.stringify({ type: "node.poke", at: Date.now() });
    for (const ws of nodeSockets) if (ws.readyState === ws.OPEN) ws.send(event);
  }, 500);
}

async function authSyncNode(nodeId: string, nodeKey: string) {
  const node = await prisma.syncNode.findUnique({
    where: { id: nodeId },
    select: { id: true, keyHash: true, revokedAt: true, organizationId: true },
  });
  if (!node || node.revokedAt || !deviceKeyMatches(node.keyHash, nodeKey)) return null;
  return node;
}

// ─── Synchro hors ligne : NOTIFY Postgres → sync.poke ───────────────────────
// Les triggers SyncChange émettent NOTIFY eteyelo_sync '<branchId>'.
// On regroupe par branche (pokeDebounceMs) puis on prévient les clients
// abonnés, qui font un pull. Aucune donnée ne transite par le WebSocket.

const pendingPokes = new Map<string, NodeJS.Timeout>();

function broadcastSyncPoke(branchId: string) {
  const event = { type: "sync.poke", branchId, at: Date.now() };
  for (const client of clients) {
    if (client.syncBranchIds.has(branchId)) send(client.ws, event);
  }
}

function scheduleSyncPoke(branchId: string) {
  if (!branchId || pendingPokes.has(branchId)) return;
  pendingPokes.set(
    branchId,
    setTimeout(() => {
      pendingPokes.delete(branchId);
      broadcastSyncPoke(branchId);
    }, syncConfig.pokeDebounceMs),
  );
}

async function startSyncListener() {
  const connectionString =
    process.env.SYNC_LISTEN_DATABASE_URL || process.env.DATABASE_URL;
  if (!connectionString) {
    console.warn("[mobile-ws] DATABASE_URL absent : sync.poke désactivé.");
    return;
  }
  let attempt = 0;

  const connect = async () => {
    // Connexion dédiée et directe (LISTEN ne passe pas par un pooler en mode transaction).
    const pg = new PgClient({ connectionString });
    const retry = () => {
      pg.removeAllListeners();
      pg.end().catch(() => undefined);
      const delay = Math.min(30_000, 1_000 * 2 ** attempt++);
      setTimeout(() => void connect(), delay);
    };
    pg.on("error", (error) => {
      console.warn("[mobile-ws] écoute synchro interrompue", error.message);
      retry();
    });
    pg.on("notification", (msg) => {
      if (msg.channel === SYNC_PG_CHANNEL && msg.payload) {
        scheduleSyncPoke(msg.payload);
      } else if (msg.channel === NODE_PG_CHANNEL) {
        scheduleNodePoke();
      }
    });
    try {
      await pg.connect();
      await pg.query(`LISTEN ${SYNC_PG_CHANNEL}`);
      await pg.query(`LISTEN ${NODE_PG_CHANNEL}`);
      attempt = 0;
      scheduleNodePoke();
      console.log(`[mobile-ws] écoute synchro active (${SYNC_PG_CHANNEL})`);
      // Des NOTIFY ont pu être perdus pendant la coupure : on prévient tout le monde.
      const branches = new Set<string>();
      for (const client of clients) client.syncBranchIds.forEach((b) => branches.add(b));
      branches.forEach((b) => scheduleSyncPoke(b));
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.warn(`[mobile-ws] LISTEN impossible (${message}), nouvel essai.`);
      retry();
    }
  };

  await connect();
}

function send(ws: WebSocket, data: unknown) {
  if (ws.readyState === ws.OPEN) {
    ws.send(JSON.stringify(data));
  }
}

function isUserLive(userId: string) {
  for (const client of clients) {
    if (client.userId === userId && client.ws.readyState === client.ws.OPEN) {
      return true;
    }
  }
  return false;
}

function broadcastToUsers(
  userIds: string[],
  event: MobileRealtimeEvent,
  except?: WebSocket,
) {
  const set = new Set(userIds);
  for (const client of clients) {
    if (client.ws === except) continue;
    if (!set.has(client.userId)) continue;
    send(client.ws, event);
  }
}

function broadcastPresence(
  event: Extract<MobileRealtimeEvent, { type: "presence" }>,
) {
  // Diffuse à tous les clients de l’org OU qui n’ont pas encore d’org liée.
  for (const client of clients) {
    if (client.deviceOnly) continue;
    if (
      !client.organizationId ||
      client.organizationId === event.organizationId
    ) {
      send(client.ws, event);
    }
  }
}

async function publishPresence(
  organizationId: string,
  userId: string,
  status: "ONLINE" | "OFFLINE",
) {
  const event: MobileRealtimeEvent = {
    type: "presence",
    organizationId,
    userId,
    status,
  };
  broadcastPresence(event);
  try {
    const redis = getRedisConnection();
    await redis.publish(MOBILE_WS_CHANNEL, JSON.stringify(event));
  } catch {
    // ignore
  }
}

async function setPresence(
  userId: string,
  organizationId: string,
  status: "ONLINE" | "OFFLINE",
) {
  await prisma.userPresence.upsert({
    where: {
      userId_organizationId: { userId, organizationId },
    },
    create: {
      userId,
      organizationId,
      status,
      lastSeenAt: new Date(),
    },
    update: { status, lastSeenAt: new Date() },
  });
  await publishPresence(organizationId, userId, status);
}

/** Marque ONLINE sur toutes les orgs du membre (évite faux hors-ligne cross-org). */
async function setPresenceAllOrgs(
  userId: string,
  status: "ONLINE" | "OFFLINE",
  preferredOrgId?: string | null,
) {
  const orgIds = await membershipOrgIds(userId);
  const targets =
    orgIds.length > 0
      ? orgIds
      : preferredOrgId
        ? [preferredOrgId]
        : [];
  await Promise.all(
    targets.map((orgId) => setPresence(userId, orgId, status)),
  );
}

async function touchPresenceAll(userId: string, preferredOrgId?: string | null) {
  const orgIds = await membershipOrgIds(userId);
  const targets =
    orgIds.length > 0
      ? orgIds
      : preferredOrgId
        ? [preferredOrgId]
        : [];
  if (targets.length === 0) return;
  const now = new Date();
  await prisma.userPresence.updateMany({
    where: { userId, organizationId: { in: targets } },
    data: { lastSeenAt: now, status: "ONLINE" },
  });
}

async function main() {
  const server = createServer((_req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("klambo-mobile-ws ok");
  });

  // maxPayload : un message entrant > 1 Mo coupe la connexion (défaut ws : 100 Mo).
  const wss = new WebSocketServer({
    server,
    path: "/api/mobile/ws",
    maxPayload: 1024 * 1024,
  });

  const KIOSK_HELLO_TIMEOUT_MS = 10_000;

  function handleKioskConnection(ws: WebSocket) {
    let kiosk: ClientState | null = null;
    const timer = setTimeout(() => {
      if (!kiosk) ws.close(4401, "hello timeout");
    }, KIOSK_HELLO_TIMEOUT_MS);

    ws.on("message", async (raw) => {
      let msg: { type?: string; deviceId?: unknown; deviceKey?: unknown };
      try {
        msg = JSON.parse(String(raw));
      } catch {
        return;
      }
      if (kiosk) {
        if (msg.type === "ping") send(ws, { type: "pong", at: Date.now() });
        return;
      }
      if (
        msg.type !== "sync.hello" ||
        typeof msg.deviceId !== "string" ||
        typeof msg.deviceKey !== "string"
      ) {
        ws.close(4401, "hello required");
        return;
      }
      const device = await authSyncDevice(msg.deviceId, msg.deviceKey).catch(() => null);
      if (!device || device.kind !== "KIOSK") {
        ws.close(4401, "unauthorized");
        return;
      }
      if (ws.readyState !== ws.OPEN) return;
      clearTimeout(timer);
      kiosk = {
        ws,
        userId: `device:${device.id}`,
        organizationId: null,
        syncBranchIds: new Set([device.branchId]),
        deviceOnly: true,
      };
      clients.add(kiosk);
      send(ws, { type: "connected", deviceId: device.id, syncBranchId: device.branchId });
    });

    ws.on("close", () => {
      clearTimeout(timer);
      if (kiosk) clients.delete(kiosk);
    });
  }

  // Serveur local : { type: "node.hello", nodeId, nodeKey } en premier message.
  function handleNodeConnection(ws: WebSocket) {
    let authed = false;
    const timer = setTimeout(() => {
      if (!authed) ws.close(4401, "hello timeout");
    }, KIOSK_HELLO_TIMEOUT_MS);
    ws.on("message", async (raw) => {
      let msg: { type?: string; nodeId?: unknown; nodeKey?: unknown };
      try {
        msg = JSON.parse(String(raw));
      } catch {
        return;
      }
      if (authed) {
        if (msg.type === "ping") send(ws, { type: "pong", at: Date.now() });
        return;
      }
      if (msg.type !== "node.hello" || typeof msg.nodeId !== "string" || typeof msg.nodeKey !== "string") {
        ws.close(4401, "hello required");
        return;
      }
      const node = await authSyncNode(msg.nodeId, msg.nodeKey).catch(() => null);
      if (!node) {
        ws.close(4401, "unauthorized");
        return;
      }
      if (ws.readyState !== ws.OPEN) return;
      clearTimeout(timer);
      authed = true;
      nodeSockets.add(ws);
      send(ws, { type: "connected", nodeId: node.id });
    });
    ws.on("close", () => {
      clearTimeout(timer);
      nodeSockets.delete(ws);
    });
  }

  wss.on("connection", async (ws, req) => {
    try {
      const url = new URL(req.url ?? "/", "http://localhost");
      const token = url.searchParams.get("token");

      // Kiosque de pointage : authentifié par sa clé d'appareil, envoyée dans
      // le PREMIER message (jamais dans l'URL, qui finit dans les journaux).
      //   → { type: "sync.hello", deviceId, deviceKey }
      if (!token && url.searchParams.get("kiosk") === "1") {
        handleKioskConnection(ws);
        return;
      }
      if (!token && url.searchParams.get("node") === "1") {
        handleNodeConnection(ws);
        return;
      }

      if (!token) {
        ws.close(4401, "token required");
        return;
      }
      const session = await authByToken(token);
      if (!session) {
        ws.close(4401, "unauthorized");
        return;
      }

      const state: ClientState = {
        ws,
        userId: session.userId,
        organizationId: session.activeOrganizationId,
        syncBranchIds: new Set(),
        deviceOnly: false,
      };
      clients.add(state);
      send(ws, { type: "connected", userId: session.userId });

      await setPresenceAllOrgs(
        session.userId,
        "ONLINE",
        session.activeOrganizationId,
      ).catch((e) => console.warn("[mobile-ws] presence on connect", e));

      ws.on("message", async (raw) => {
        try {
          const msg = JSON.parse(String(raw)) as {
            type?: string;
            deviceId?: string;
            deviceKey?: string;
            organizationId?: string;
            conversationId?: string;
            callId?: string;
            toUserId?: string;
            userIds?: string[];
            payload?: unknown;
          };

          if (msg.type === "ping") {
            await touchPresenceAll(state.userId, state.organizationId).catch(
              () => undefined,
            );
            send(ws, { type: "pong", at: Date.now() });
            return;
          }

          // Appareil USER : s'abonne aux pokes de la branche de son appareil.
          if (msg.type === "sync.subscribe" && msg.deviceId && msg.deviceKey) {
            const device = await authSyncDevice(msg.deviceId, msg.deviceKey);
            if (!device || device.kind !== "USER" || device.userId !== state.userId) {
              send(ws, { type: "sync.subscribe.error", deviceId: msg.deviceId });
              return;
            }
            state.syncBranchIds.add(device.branchId);
            send(ws, { type: "sync.subscribed", deviceId: device.id, branchId: device.branchId });
            return;
          }

          if (msg.type === "presence.subscribe" && msg.organizationId) {
            // Seulement une organisation dont l'utilisateur est membre actif.
            if (!(await membershipOrgIds(state.userId)).includes(msg.organizationId)) {
              send(ws, { type: "presence.error", organizationId: msg.organizationId });
              return;
            }
            state.organizationId = msg.organizationId;
            await setPresenceAllOrgs(
              state.userId,
              "ONLINE",
              msg.organizationId,
            );
            return;
          }

          if (
            msg.type === "presence.query" &&
            msg.organizationId &&
            Array.isArray(msg.userIds)
          ) {
            // Présence visible uniquement entre membres d'une même organisation.
            if (!(await membershipOrgIds(state.userId)).includes(msg.organizationId)) {
              send(ws, { type: "presence.error", organizationId: msg.organizationId });
              return;
            }
            const requested = msg.userIds
              .filter((id): id is string => typeof id === "string")
              .slice(0, 500);
            const members = await prisma.member.findMany({
              where: {
                organizationId: msg.organizationId,
                userId: { in: requested },
                isArchived: false,
              },
              select: { userId: true },
            });
            const ids = members.map((m) => m.userId);
            const rows = await prisma.userPresence.findMany({
              where: { userId: { in: ids } },
              select: {
                userId: true,
                status: true,
                lastSeenAt: true,
              },
              orderBy: { lastSeenAt: "desc" },
            });
            const cutoff = Date.now() - ONLINE_TTL_MS;
            const best = new Map<
              string,
              { status: string; lastSeenAt: Date }
            >();
            for (const r of rows) {
              if (!best.has(r.userId)) {
                best.set(r.userId, {
                  status: r.status,
                  lastSeenAt: r.lastSeenAt,
                });
              }
            }

            send(ws, {
              type: "presence.snapshot",
              organizationId: msg.organizationId,
              items: ids.map((userId) => {
                const live = isUserLive(userId);
                const row = best.get(userId);
                const fresh =
                  row != null && row.lastSeenAt.getTime() >= cutoff;
                const online =
                  live || (row?.status === "ONLINE" && fresh);
                return {
                  userId,
                  status: online ? "ONLINE" : "OFFLINE",
                  lastSeenAt: row?.lastSeenAt.toISOString() ?? null,
                  online,
                };
              }),
            });
            return;
          }

          if (msg.type === "typing" && msg.organizationId && msg.conversationId) {
            const participants = await prisma.conversationParticipant.findMany({
              where: {
                conversationId: msg.conversationId,
                leftAt: null,
              },
              select: { userId: true },
            });
            // Indicateur de saisie : réservé aux participants de la conversation.
            if (!participants.some((p) => p.userId === state.userId)) return;
            const event: MobileRealtimeEvent = {
              type: "typing",
              organizationId: msg.organizationId,
              conversationId: msg.conversationId,
              userId: state.userId,
              recipientUserIds: participants
                .map((p) => p.userId)
                .filter((id) => id !== state.userId),
            };
            await broadcastAndPublish(event, ws);
            return;
          }

          if (
            msg.type &&
            isCallSignalType(msg.type) &&
            msg.organizationId &&
            msg.callId &&
            msg.toUserId
          ) {
            if (msg.type === "call.busy") {
              const call = await prisma.callSession.findUnique({
                where: { id: msg.callId },
                select: { id: true, calleeId: true, status: true },
              });
              if (
                call &&
                shouldMarkBusy({
                  type: msg.type,
                  senderId: state.userId,
                  calleeId: call.calleeId,
                  status: call.status,
                })
              ) {
                // WHERE status=RINGING : évite d’écraser ACTIVE si un pair a déjà répondu.
                await prisma.callSession.updateMany({
                  where: {
                    id: call.id,
                    status: "RINGING",
                    calleeId: state.userId,
                  },
                  data: {
                    status: "REJECTED",
                    endedAt: new Date(),
                    endReason: "busy",
                  },
                });
              }
            }
            const event = {
              type: msg.type,
              organizationId: msg.organizationId,
              callId: msg.callId,
              fromUserId: state.userId,
              toUserId: msg.toUserId,
              payload: msg.payload,
            } as MobileRealtimeEvent;
            await broadcastAndPublish(event, ws);
          }
        } catch (error) {
          console.warn("[mobile-ws] bad message", error);
        }
      });

      ws.on("close", async () => {
        clients.delete(state);
        // Ne passe OFFLINE que s’il n’existe plus aucune autre socket pour ce user.
        if (!isUserLive(state.userId)) {
          try {
            await setPresenceAllOrgs(
              state.userId,
              "OFFLINE",
              state.organizationId,
            );
          } catch {
            // ignore
          }
        }
      });
    } catch (error) {
      console.error("[mobile-ws] connection error", error);
      ws.close(1011, "error");
    }
  });

  try {
    await ensureRedisReady();
    const sub = getRedisConnection().duplicate();
    await sub.connect();
    await sub.subscribe(MOBILE_WS_CHANNEL);
    sub.on("message", (_channel, message) => {
      try {
        const event = JSON.parse(message) as MobileRealtimeEvent;
        if ("recipientUserIds" in event && Array.isArray(event.recipientUserIds)) {
          broadcastToUsers(realtimeAudience(event), event);
          return;
        }
        if ("toUserId" in event && typeof event.toUserId === "string") {
          broadcastToUsers([event.toUserId], event);
          return;
        }
        if (event.type === "presence") {
          broadcastPresence(event);
        }
      } catch {
        // ignore
      }
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn(
      `[mobile-ws] Redis indisponible (${message}). Relais local uniquement.`,
    );
  }

  async function broadcastAndPublish(
    event: MobileRealtimeEvent,
    except?: WebSocket,
  ) {
    if ("recipientUserIds" in event) {
      broadcastToUsers(realtimeAudience(event), event, except);
    } else if ("toUserId" in event) {
      broadcastToUsers([event.toUserId], event, except);
    }
    try {
      const redis = getRedisConnection();
      await redis.publish(MOBILE_WS_CHANNEL, JSON.stringify(event));
    } catch {
      // ignore
    }
  }

  await startSyncListener();

  server.listen(port, () => {
    console.log(`[mobile-ws] listening on :${port}/api/mobile/ws`);
  });
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
