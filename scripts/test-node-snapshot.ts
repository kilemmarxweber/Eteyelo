/**
 * Tests d'intégration — premier lancement d'un serveur local (nœud).
 *
 * Deux bases :
 *  - « VPS »  : DATABASE_URL (doit finir par _test), contient plusieurs organisations ;
 *  - « nœud » : NODE_DATABASE_URL (doit finir par _test), recréée VIDE à chaque
 *    lancement puis migrée — exactement comme un conteneur neuf.
 *
 *   DATABASE_URL=…/eteyelo_sync_test NODE_DATABASE_URL=…/eteyelo_node_test pnpm test:node-snapshot
 *
 * Vérifie : appairage (propriétaire seulement, mot de passe, version du
 * schéma), copie de l'organisation SANS rien des autres, intégrité des clés
 * étrangères sur le nœud, comptes copiés (connexion hors ligne), sessions non
 * copiées, compteurs auto-incrémentés recalés, reprise sans doublon.
 */
import "../src/workers/stub-server-only";

import assert from "node:assert/strict";
import { execSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import test, { after, before } from "node:test";

import { Client } from "pg";

import { auth } from "../lib/auth";
import { readCatalog, readMigrations, type Query } from "../lib/node/catalog";
import { importOrganization, localDatabaseIsEmpty, type Upstream } from "../lib/node/importer";
import { schemaHashOf } from "../lib/node/schema-hash";
import {
  authenticateNode,
  buildSnapshot,
  deleteSnapshot,
  getSnapshot,
  pairNode,
  readSnapshotRows,
  type NodeContext,
} from "../lib/node/server";
import { prisma } from "../lib/prisma";
import { SyncHttpError } from "../lib/sync/http";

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

let node: Client;
const nodeQuery: Query = async (sql, params) => (await node.query(sql, params as unknown[])).rows;
const sourceQuery: Query = (sql, params = []) => prisma.$queryRawUnsafe(sql, ...params);

const ids = {
  orgA: "",
  orgB: "",
  branchA: "",
  branchB: "",
  owner: "",
  ownerEmail: "",
  teacherA: "",
  sharedUser: "",
  onlyB: "",
  memberSharedB: "",
  semesterA: 0,
};

async function hashPassword(pw: string) {
  return (await auth.$context).password.hash(pw);
}

async function user(name: string, email: string | null, withPassword: boolean) {
  const u = await prisma.user.create({ data: { name, email, username: `${name}-${tag}` } });
  if (withPassword) {
    await prisma.account.create({
      data: {
        id: randomUUID(),
        accountId: u.id,
        providerId: "credential",
        userId: u.id,
        password: await hashPassword(PASSWORD),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });
  }
  return u.id;
}

async function org(name: string) {
  const o = await prisma.organization.create({
    data: { id: randomUUID(), name: `${name} ${tag}`, slug: `${name.toLowerCase()}-${tag}`, createdAt: new Date() },
  });
  const b = await prisma.branch.create({
    data: {
      name: `École ${name} ${tag}`,
      latitude: 0,
      longitude: 0,
      attendanceRadius: 100,
      organizationId: o.id,
      typebranch: "PRIMAIRE",
    },
  });
  return { orgId: o.id, branchId: b.id };
}

async function member(orgId: string, branchId: string, userId: string, role: string) {
  const m = await prisma.member.create({
    data: { id: randomUUID(), organizationId: orgId, userId, role, createdAt: new Date() },
  });
  const bm = await prisma.branchMember.create({ data: { branchId, memberId: m.id, role: "CAISSIER" } });
  return { memberId: m.id, branchMemberId: bm.id };
}

/** Accès « VPS » en direct (mêmes fonctions que les routes HTTP). */
function directUpstream(ctx: NodeContext): Upstream {
  return {
    async createSnapshot() {
      const snap = await prisma.syncNodeSnapshot.create({
        data: { nodeId: ctx.nodeId, organizationId: ctx.organizationId },
      });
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

let ctx: NodeContext;
let nodeKey = "";
let firstSnapshotId = "";

before(async () => {
  // Nœud neuf : base vide puis migrations, comme au démarrage du conteneur.
  const admin = new Client({ connectionString: NODE_URL.replace(/\/[^/?]+(\?|$)/, "/postgres$1") });
  await admin.connect();
  const name = dbNameOf(NODE_URL);
  await admin.query(`drop database if exists "${name}" with (force)`);
  await admin.query(`create database "${name}"`);
  await admin.end();
  execSync("npx prisma migrate deploy", { env: { ...process.env, DATABASE_URL: NODE_URL }, stdio: "pipe" });
  node = new Client({ connectionString: NODE_URL });
  await node.connect();

  // Organisation A (à copier) et B (ne doit jamais apparaître sur le nœud).
  const a = await org("Alpha");
  const b = await org("Bravo");
  ids.orgA = a.orgId;
  ids.orgB = b.orgId;
  ids.branchA = a.branchId;
  ids.branchB = b.branchId;

  ids.ownerEmail = `owner-${tag}@test.local`;
  ids.owner = await user("Owner", ids.ownerEmail, true);
  await member(a.orgId, a.branchId, ids.owner, "owner");

  ids.teacherA = await user("Teacher", `teacher-${tag}@test.local`, true);
  const t = await member(a.orgId, a.branchId, ids.teacherA, "teacher");
  await prisma.teacher.create({ data: { branchMemberId: t.branchMemberId } });

  // Parent + élève (chaîne Student → Parent → BranchMember).
  const parentUser = await user("Parent", null, false);
  const pm = await member(a.orgId, a.branchId, parentUser, "parent");
  const parent = await prisma.parent.create({ data: { branchMemberId: pm.branchMemberId } });
  const studentUser = await user("Student", null, false);
  const sm = await member(a.orgId, a.branchId, studentUser, "student");
  await prisma.student.create({ data: { branchMemberId: sm.branchMemberId, parentId: parent.id } });

  // Utilisateur membre des DEUX organisations : copié, mais pas son appartenance à B.
  ids.sharedUser = await user("Shared", `shared-${tag}@test.local`, true);
  await member(a.orgId, a.branchId, ids.sharedUser, "teacher");
  ids.memberSharedB = (await member(b.orgId, b.branchId, ids.sharedUser, "teacher")).memberId;

  ids.onlyB = await user("OnlyB", `onlyb-${tag}@test.local`, true);
  await member(b.orgId, b.branchId, ids.onlyB, "owner");

  // Messagerie A (expéditeur = utilisateur partagé) et B.
  const conv = await prisma.conversation.create({ data: { organizationId: a.orgId, createdById: ids.owner } });
  await prisma.conversationParticipant.create({ data: { conversationId: conv.id, userId: ids.sharedUser } });
  await prisma.message.create({ data: { conversationId: conv.id, senderId: ids.sharedUser, body: "Bonjour A" } });
  const convB = await prisma.conversation.create({ data: { organizationId: b.orgId, createdById: ids.onlyB } });
  await prisma.message.create({ data: { conversationId: convB.id, senderId: ids.onlyB, body: "Secret B" } });

  // Table à identifiant auto-incrémenté.
  ids.semesterA = (
    await prisma.semester.create({
      data: { label: `S1 ${tag}`, startDate: new Date(), endDate: new Date(), cycle: "PRIMAIRE", branchId: a.branchId },
    })
  ).id;

  // Session du propriétaire sur le VPS : ne doit pas être copiée.
  await prisma.session.create({
    data: {
      id: randomUUID(),
      token: `tok-${tag}`,
      userId: ids.owner,
      expiresAt: new Date(Date.now() + 86_400_000),
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  });
});

after(async () => {
  await node?.end();
  await prisma.$disconnect();
});

const schemaHash = async () => schemaHashOf(await readMigrations(sourceQuery));

test("appairage : mauvais mot de passe, non-propriétaire, schéma différent → refusé", async () => {
  await assert.rejects(
    pairNode({ email: ids.ownerEmail, password: "faux", schemaHash: await schemaHash() }),
    (e: unknown) => e instanceof SyncHttpError && e.status === 401,
  );
  await assert.rejects(
    pairNode({ email: `teacher-${tag}@test.local`, password: PASSWORD, schemaHash: await schemaHash() }),
    (e: unknown) => e instanceof SyncHttpError && e.status === 403,
  );
  await assert.rejects(
    pairNode({ email: ids.ownerEmail, password: PASSWORD, schemaHash: "0".repeat(64) }),
    (e: unknown) => e instanceof SyncHttpError && e.code === "schema_mismatch",
  );
  // Propriétaire d'une seule organisation : appairé directement, clé fournie une fois.
  const ok = await pairNode({ email: ids.ownerEmail, password: PASSWORD, schemaHash: await schemaHash() });
  assert.equal(ok.kind, "paired");
  if (ok.kind !== "paired") return;
  assert.equal(ok.node.organizationId, ids.orgA);
  ctx = { nodeId: ok.node.id, organizationId: ok.node.organizationId };
  nodeKey = ok.node.key;
});

test("nœud neuf : base vide, même schéma que le VPS", async () => {
  assert.equal(await localDatabaseIsEmpty(nodeQuery), true);
  assert.deepEqual(await readMigrations(nodeQuery), await readMigrations(sourceQuery));
});

test("copie initiale : l'organisation entière, rien des autres", async () => {
  const result = await importOrganization({ query: nodeQuery }, directUpstream(ctx), {
    onProgress: (p) => {
      if (p.snapshotId) firstSnapshotId = p.snapshotId;
    },
  });
  assert.deepEqual(result.mismatches, []);
  assert.ok(result.rows > 10, `lignes copiées : ${result.rows}`);
  assert.ok(result.headCursor, "curseur de reprise de la synchro");

  const one = async (sql: string, params: unknown[] = []) => (await nodeQuery<{ n: number }>(sql, params))[0].n;
  assert.equal(await one(`select count(*)::int n from "organization"`), 1, "une seule organisation");
  assert.equal(await one(`select count(*)::int n from "organization" where id = $1`, [ids.orgA]), 1);
  assert.equal(await one(`select count(*)::int n from "Branch" where id = $1`, [ids.branchB]), 0);
  assert.equal(await one(`select count(*)::int n from "user" where id = $1`, [ids.onlyB]), 0, "utilisateur de B");
  assert.equal(await one(`select count(*)::int n from "user" where id = $1`, [ids.sharedUser]), 1, "utilisateur partagé");
  assert.equal(await one(`select count(*)::int n from "member" where id = $1`, [ids.memberSharedB]), 0, "adhésion à B");
  assert.equal(await one(`select count(*)::int n from "Message" where body = 'Secret B'`), 0, "message de B");
  assert.equal(await one(`select count(*)::int n from "Message" where body = 'Bonjour A'`), 1);
  assert.equal(await one(`select count(*)::int n from "Student"`), 1);
  assert.equal(await one(`select count(*)::int n from "Parent"`), 1);

  // Garde-fou général : toute ligne ayant organizationId appartient à A.
  const cat = await readCatalog(nodeQuery);
  for (const t of cat.tables.values()) {
    if (!t.columns.includes("organizationId")) continue;
    const n = await one(
      `select count(*)::int n from "${t.name}" where "organizationId" is not null and "organizationId" <> $1`,
      [ids.orgA],
    );
    assert.equal(n, 0, `${t.name} : lignes d'une autre organisation`);
  }
});

test("intégrité : aucune clé étrangère orpheline sur le nœud", async () => {
  const cat = await readCatalog(nodeQuery);
  const orphans: string[] = [];
  for (const fk of cat.fks) {
    const [{ n }] = await nodeQuery<{ n: number }>(
      `select count(*)::int n from "${fk.child}" c
        where c."${fk.column}" is not null
          and not exists (select 1 from "${fk.parent}" p where p."${fk.parentColumn}" = c."${fk.column}")`,
    );
    if (n > 0) orphans.push(`${fk.child}.${fk.column} → ${fk.parent} (${n})`);
  }
  assert.deepEqual(orphans, []);
});

test("connexion hors ligne : comptes copiés avec le mot de passe, sessions non copiées", async () => {
  const [acc] = await nodeQuery<{ password: string }>(
    `select password from "account" where "userId" = $1 and "providerId" = 'credential'`,
    [ids.owner],
  );
  assert.ok(acc?.password, "compte du propriétaire copié");
  assert.equal(await (await auth.$context).password.verify({ hash: acc.password, password: PASSWORD }), true);
  const [s] = await nodeQuery<{ n: number }>(`select count(*)::int n from "session"`);
  assert.equal(s.n, 0);
  const [o] = await nodeQuery<{ n: number }>(`select count(*)::int n from "account" where "userId" = $1`, [ids.onlyB]);
  assert.equal(o.n, 0, "compte d'un utilisateur de B");
});

test("compteurs auto-incrémentés recalés : une création locale ne réutilise pas un id copié", async () => {
  const [row] = await nodeQuery<{ id: number }>(
    `insert into "semester" (label, "startDate", "endDate", cycle, "branchId")
     values ($1, now(), now(), 'MATERNELLE', $2) returning id`,
    [`Local ${tag}`, ids.branchA],
  );
  assert.ok(row.id > ids.semesterA, `${row.id} > ${ids.semesterA}`);
  await nodeQuery(`delete from "semester" where id = $1`, [row.id]);
});

test("reprise : relancer l'import ne crée aucun doublon, copie VPS libérée", async () => {
  const before = await nodeQuery<{ n: number }>(`select count(*)::int n from "member"`);
  const again = await importOrganization({ query: nodeQuery }, directUpstream(ctx));
  assert.deepEqual(again.mismatches, []);
  const afterRows = await nodeQuery<{ n: number }>(`select count(*)::int n from "member"`);
  assert.equal(afterRows[0].n, before[0].n);
  assert.equal(await prisma.syncNodeSnapshot.count({ where: { id: firstSnapshotId } }), 0);
  const [scope] = await sourceQuery<{ n: number }>(
    `select count(*)::int n from "SyncNodeScope" where "snapshotId" = $1`,
    [firstSnapshotId],
  );
  assert.equal(scope.n, 0);
});

test("nœud révoqué : sa clé est refusée immédiatement", async () => {
  const request = () =>
    new Request("http://x", { headers: { "x-node-id": ctx.nodeId, "x-node-key": nodeKey } });
  assert.equal((await authenticateNode(request())).organizationId, ids.orgA, "clé valide avant révocation");
  await prisma.syncNode.update({ where: { id: ctx.nodeId }, data: { revokedAt: new Date() } });
  await assert.rejects(
    authenticateNode(request()),
    (e: unknown) => e instanceof SyncHttpError && e.code === "device_revoked",
  );
});
