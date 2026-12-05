/**
 * Tests d'intégration — synchronisation continue nœud local ↔ VPS (étape 2).
 *
 *   DATABASE_URL=…/eteyelo_sync_test NODE_DATABASE_URL=…/eteyelo_node_test pnpm test:node-sync
 *
 * Le nœud est recréé vide, appairé, copié, puis les deux bases sont modifiées
 * et synchronisées avec les vraies fonctions de l'agent et du VPS (sans HTTP).
 */
import "../src/workers/stub-server-only";

import assert from "node:assert/strict";
import { execSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import test, { after, before } from "node:test";

import { Client } from "pg";

import { auth } from "../lib/auth";
import { resetAgentCatalog, syncOnce, PULL_CURSOR_KEY, setMeta, type LocalDb, type ReplicationUpstream } from "../lib/node/agent-core";
import { readMigrations, type Query } from "../lib/node/catalog";
import { ID_BLOCK_SIZE } from "../lib/node/id-blocks";
import { importOrganization, type Upstream } from "../lib/node/importer";
import { applyPush, readChanges, type PushBatch } from "../lib/node/replication";
import { schemaHashOf } from "../lib/node/schema-hash";
import {
  buildSnapshot,
  deleteSnapshot,
  getSnapshot,
  pairNode,
  readSnapshotRows,
  syncCatalog,
  txQuery,
  type NodeContext,
} from "../lib/node/server";
import { prisma } from "../lib/prisma";

function dbNameOf(url: string | undefined) {
  try {
    return new URL(url ?? "").pathname.replace(/^\//, "");
  } catch {
    return "";
  }
}
const SOURCE_URL = process.env.DATABASE_URL ?? "";
const NODE_URL = process.env.NODE_DATABASE_URL ?? "";
if (!dbNameOf(SOURCE_URL).endsWith("_test") || !dbNameOf(NODE_URL).endsWith("_test") || SOURCE_URL === NODE_URL) {
  console.error("Refus : DATABASE_URL et NODE_DATABASE_URL doivent être deux bases distinctes finissant par _test.");
  process.exit(1);
}

const tag = randomUUID().slice(0, 8);
const PASSWORD = `Mot-de-passe-${tag}`;

let nodeClient: Client;
let local: LocalDb;
const nq: Query = (sql, params) => local.query(sql, params);
let ctx: NodeContext;
let idBlock = 0;

const ids = { orgA: "", orgB: "", branchA: "", branchB: "", owner: "", shared: "", convA: "", msgA: "" };

async function newUser(name: string, email: string | null, withPassword: boolean) {
  const u = await prisma.user.create({ data: { name, email, username: `${name}-${tag}-${randomUUID().slice(0, 4)}` } });
  if (withPassword) {
    await prisma.account.create({
      data: {
        id: randomUUID(),
        accountId: u.id,
        providerId: "credential",
        userId: u.id,
        password: await (await auth.$context).password.hash(PASSWORD),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });
  }
  return u.id;
}

async function newOrg(name: string) {
  const o = await prisma.organization.create({
    data: { id: randomUUID(), name: `${name} ${tag}`, slug: `${name.toLowerCase()}-s-${tag}`, createdAt: new Date() },
  });
  const b = await prisma.branch.create({
    data: { name: `École ${name}`, latitude: 0, longitude: 0, attendanceRadius: 100, organizationId: o.id, typebranch: "PRIMAIRE" },
  });
  return { orgId: o.id, branchId: b.id };
}

async function newMember(orgId: string, branchId: string, userId: string, role: string) {
  const m = await prisma.member.create({
    data: { id: randomUUID(), organizationId: orgId, userId, role, createdAt: new Date() },
  });
  await prisma.branchMember.create({ data: { branchId, memberId: m.id, role: "CAISSIER" } });
  return m.id;
}

/** VPS en direct (mêmes fonctions que les routes /api/node/v1/push et /changes). */
function replication(): ReplicationUpstream {
  return {
    push: async (batch) => {
      const cat = await syncCatalog();
      return prisma.$transaction((tx) => applyPush(txQuery(tx), cat, ctx, batch), { timeout: 60_000 });
    },
    changes: async (cursor, limit) => {
      const cat = await syncCatalog();
      return prisma.$transaction((tx) => readChanges(txQuery(tx), cat, ctx, cursor, limit), { timeout: 60_000 });
    },
  };
}

function snapshotUpstream(): Upstream {
  return {
    async createSnapshot() {
      const snap = await prisma.syncNodeSnapshot.create({ data: { nodeId: ctx.nodeId, organizationId: ctx.organizationId } });
      await buildSnapshot(snap.id, ctx.organizationId);
      return snap.id;
    },
    async snapshot(id) {
      const s = await getSnapshot(ctx, id);
      return { state: s.state as "ready", error: s.error, headCursor: s.headCursor, tables: s.tables as never };
    },
    rows: (id, table, after, limit) => readSnapshotRows(ctx, id, table, after, limit),
    finish: (id) => deleteSnapshot(ctx, id),
  };
}

const one = async (q: Query, sql: string, params: unknown[] = []) => (await q<Record<string, unknown>>(sql, params))[0];

before(async () => {
  const admin = new Client({ connectionString: NODE_URL.replace(/\/[^/?]+(\?|$)/, "/postgres$1") });
  await admin.connect();
  const name = dbNameOf(NODE_URL);
  await admin.query(`drop database if exists "${name}" with (force)`);
  await admin.query(`create database "${name}"`);
  await admin.end();
  execSync("npx prisma migrate deploy", { env: { ...process.env, DATABASE_URL: NODE_URL }, stdio: "pipe" });
  nodeClient = new Client({ connectionString: NODE_URL });
  await nodeClient.connect();
  local = { query: (async (sql, params) => (await nodeClient.query(sql, params as unknown[])).rows) as Query };
  resetAgentCatalog();

  const a = await newOrg("Alpha");
  const b = await newOrg("Bravo");
  Object.assign(ids, { orgA: a.orgId, orgB: b.orgId, branchA: a.branchId, branchB: b.branchId });
  const email = `owner-s-${tag}@test.local`;
  ids.owner = await newUser("Owner", email, true);
  await newMember(a.orgId, a.branchId, ids.owner, "owner");
  ids.shared = await newUser("Shared", null, false);
  await newMember(a.orgId, a.branchId, ids.shared, "teacher");
  await newMember(b.orgId, b.branchId, ids.shared, "teacher");
  ids.convA = (await prisma.conversation.create({ data: { organizationId: a.orgId, createdById: ids.owner } })).id;
  ids.msgA = (await prisma.message.create({ data: { conversationId: ids.convA, senderId: ids.owner, body: "Bonjour" } })).id;

  // Appairage + copie initiale, comme la page /setup.
  const schemaHash = schemaHashOf(await readMigrations((sql, p = []) => prisma.$queryRawUnsafe(sql, ...p)));
  const paired = await pairNode({ email, password: PASSWORD, schemaHash });
  if (paired.kind !== "paired") throw new Error("appairage");
  ctx = { nodeId: paired.node.id, organizationId: paired.node.organizationId };
  idBlock = paired.node.idBlock;
  const result = await importOrganization({ query: nq }, snapshotUpstream(), { idBlock });
  assert.deepEqual(result.mismatches, []);
  await setMeta(local, PULL_CURSOR_KEY, result.headCursor!);
});

after(async () => {
  await nodeClient?.end();
  await prisma.$disconnect();
});

test("après la copie : rien à renvoyer au VPS (la copie n'est pas capturée)", async () => {
  const [{ n }] = await nq<{ n: number }>(`select count(*)::int n from "NodeChange"`);
  assert.equal(n, 0);
  const r = await syncOnce(local, replication());
  assert.equal(r.sent, 0);
});

test("nœud → VPS : modification, création (id dans la plage du nœud), suppression", async () => {
  await nq(`update "Branch" set name = $1 where id = $2`, [`Modifiée hors ligne ${tag}`, ids.branchA]);
  const [sem] = await nq<{ id: number }>(
    `insert into "semester" (label, "startDate", "endDate", cycle, "branchId")
     values ($1, now(), now(), 'PRIMAIRE', $2) returning id`,
    [`Local ${tag}`, ids.branchA],
  );
  assert.ok(sem.id >= idBlock * ID_BLOCK_SIZE && sem.id < (idBlock + 1) * ID_BLOCK_SIZE, `id ${sem.id} dans la plage`);
  await nq(`delete from "Message" where id = $1`, [ids.msgA]);

  const r = await syncOnce(local, replication());
  assert.ok(r.sent >= 3, `envoyés : ${r.sent}`);
  assert.equal(r.conflicts, 0);
  assert.equal(r.received, 0, "pas d'écho : les changements envoyés ne reviennent pas au nœud");

  const branch = await prisma.branch.findUniqueOrThrow({ where: { id: ids.branchA } });
  assert.equal(branch.name, `Modifiée hors ligne ${tag}`);
  assert.ok(await prisma.semester.findUnique({ where: { id: sem.id } }), "semestre créé sur le VPS");
  assert.equal(await prisma.message.count({ where: { id: ids.msgA } }), 0, "message supprimé sur le VPS");
  const origin = await one(
    (sql, p = []) => prisma.$queryRawUnsafe(sql, ...p),
    `select origin from "NodeChange" where tbl = 'Branch' and "rowKey" = $1 order by id desc limit 1`,
    [ids.branchA],
  );
  assert.equal(origin.origin, ctx.nodeId, "changement marqué comme venant du nœud");
});

test("pas d'écho : ce qui vient du nœud ne lui revient pas, ce qui vient du VPS n'y repart pas", async () => {
  const r = await syncOnce(local, replication());
  assert.equal(r.sent, 0);
  assert.equal(r.received, 0);
});

test("VPS → nœud : changements de l'organisation (avec nouvel utilisateur et son compte), rien d'une autre", async () => {
  await prisma.organization.update({ where: { id: ids.orgA }, data: { name: `Alpha renommée ${tag}` } });
  const newcomer = await newUser("Newcomer", `newcomer-${tag}@test.local`, true);
  await newMember(ids.orgA, ids.branchA, newcomer, "teacher");
  const msg = await prisma.message.create({ data: { conversationId: ids.convA, senderId: newcomer, body: "Du VPS" } });
  await prisma.branch.update({ where: { id: ids.branchB }, data: { name: `B secret ${tag}` } });
  const outsider = await newUser("Outsider", null, false);
  await newMember(ids.orgB, ids.branchB, outsider, "teacher");

  const r = await syncOnce(local, replication());
  assert.ok(r.received >= 5, `reçus : ${r.received}`);

  assert.equal((await one(nq, `select name from "organization" where id = $1`, [ids.orgA])).name, `Alpha renommée ${tag}`);
  assert.ok(await one(nq, `select 1 as x from "user" where id = $1`, [newcomer]), "nouvel utilisateur");
  assert.ok(
    await one(nq, `select 1 as x from "account" where "userId" = $1 and "providerId" = 'credential'`, [newcomer]),
    "son compte (connexion hors ligne)",
  );
  assert.ok(await one(nq, `select 1 as x from "Message" where id = $1`, [msg.id]), "message");
  assert.equal(await one(nq, `select 1 as x from "Branch" where id = $1`, [ids.branchB]), undefined, "rien de B");
  assert.equal(await one(nq, `select 1 as x from "user" where id = $1`, [outsider]), undefined, "utilisateur de B");

  // Appliqué localement avec origin = upstream : rien ne repart.
  const again = await syncOnce(local, replication());
  assert.equal(again.sent, 0);
});

test("suppression VPS → nœud", async () => {
  const msg = await prisma.message.create({ data: { conversationId: ids.convA, senderId: ids.owner, body: "À effacer" } });
  await syncOnce(local, replication());
  assert.ok(await one(nq, `select 1 as x from "Message" where id = $1`, [msg.id]));
  await prisma.message.delete({ where: { id: msg.id } });
  await syncOnce(local, replication());
  assert.equal(await one(nq, `select 1 as x from "Message" where id = $1`, [msg.id]), undefined);
});

test("conflit : la modification la plus récente l'emporte, dans les deux sens", async () => {
  // Nœud d'abord, VPS ensuite → le VPS gagne, le nœud reprend sa version.
  await nq(`update "Branch" set name = $1 where id = $2`, ["version nœud (ancienne)", ids.branchA]);
  await new Promise((r) => setTimeout(r, 20));
  await prisma.branch.update({ where: { id: ids.branchA }, data: { name: "version VPS (récente)" } });
  const r1 = await syncOnce(local, replication());
  assert.equal(r1.conflicts, 1);
  assert.equal((await one(nq, `select name from "Branch" where id = $1`, [ids.branchA])).name, "version VPS (récente)");
  assert.equal((await prisma.branch.findUniqueOrThrow({ where: { id: ids.branchA } })).name, "version VPS (récente)");
  assert.equal(
    await prisma.nodeConflict.count({ where: { source: ctx.nodeId, tbl: "Branch", rowKey: ids.branchA, reason: "stale" } }),
    1,
    "conflit gardé pour revue",
  );

  // VPS d'abord, nœud ensuite → le nœud gagne.
  await prisma.branch.update({ where: { id: ids.branchA }, data: { name: "VPS (ancienne)" } });
  await new Promise((r) => setTimeout(r, 20));
  await nq(`update "Branch" set name = $1 where id = $2`, ["nœud (récente)", ids.branchA]);
  const r2 = await syncOnce(local, replication());
  assert.equal(r2.conflicts, 0);
  assert.equal((await prisma.branch.findUniqueOrThrow({ where: { id: ids.branchA } })).name, "nœud (récente)");
  assert.equal((await one(nq, `select name from "Branch" where id = $1`, [ids.branchA])).name, "nœud (récente)");
});

test("sécurité : un nœud ne peut rien écrire hors de son organisation", async () => {
  const branchB = await prisma.branch.findUniqueOrThrow({ where: { id: ids.branchB } });
  const memberB = {
    id: randomUUID(),
    organizationId: ids.orgB,
    userId: ids.owner,
    role: "owner",
    createdAt: new Date().toISOString(),
  };
  const fullMember = await prisma.$queryRawUnsafe<Array<{ j: string }>>(
    `select row_to_json(m)::text as j from json_populate_record(null::"member", $1::json) m`,
    JSON.stringify(memberB),
  );
  const batch: PushBatch = {
    upTo: "999999999.1",
    clientNow: new Date().toISOString(),
    changes: [
      {
        tbl: "Branch",
        key: ids.branchB,
        op: "U",
        row: JSON.stringify({ ...branchB, name: "piratée" }),
        at: new Date().toISOString(),
      },
      { tbl: "Branch", key: ids.branchB, op: "D", row: null, at: new Date().toISOString() },
      { tbl: "member", key: memberB.id, op: "U", row: fullMember[0].j, at: new Date().toISOString() },
    ],
  };
  const res = await replication().push(batch);
  assert.deepEqual(
    res.results.map((r) => [r.status, r.reason]),
    [
      ["rejected", "out_of_scope"],
      ["rejected", "out_of_scope"],
      ["rejected", "out_of_scope"],
    ],
  );
  assert.equal((await prisma.branch.findUniqueOrThrow({ where: { id: ids.branchB } })).name, branchB.name);
  assert.equal(await prisma.member.count({ where: { id: memberB.id } }), 0);

  // Même lot renvoyé (réponse perdue) : jamais appliqué deux fois.
  const dup = await replication().push(batch);
  assert.equal(dup.duplicate, true);
});
