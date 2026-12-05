-- CreateEnum
CREATE TYPE "SyncDeviceKind" AS ENUM ('USER', 'KIOSK');

-- CreateEnum
CREATE TYPE "SyncMutationStatus" AS ENUM ('PROCESSING', 'APPLIED', 'REJECTED', 'CONFLICT');

-- CreateEnum
CREATE TYPE "SyncChangeOp" AS ENUM ('UPSERT', 'DELETE');

-- AlterTable
ALTER TABLE "AttendanceSession" ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "StudentAttendance" ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "TeacherAttendance" ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "PersonnelAttendance" ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- CreateTable
CREATE TABLE "SyncDevice" (
    "id" TEXT NOT NULL,
    "kind" "SyncDeviceKind" NOT NULL,
    "label" TEXT,
    "platform" TEXT,
    "keyHash" TEXT NOT NULL,
    "branchId" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "userId" TEXT,
    "createdById" TEXT NOT NULL,
    "appVersion" TEXT,
    "schemaVersion" INTEGER NOT NULL DEFAULT 1,
    "lastPullCursor" TEXT,
    "lastPullAt" TIMESTAMP(3),
    "lastSeenAt" TIMESTAMP(3),
    "revokedAt" TIMESTAMP(3),
    "revokedById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SyncDevice_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SyncMutation" (
    "id" TEXT NOT NULL,
    "mutationId" TEXT NOT NULL,
    "deviceId" TEXT NOT NULL,
    "userId" TEXT,
    "branchId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "status" "SyncMutationStatus" NOT NULL DEFAULT 'PROCESSING',
    "occurredAt" TIMESTAMP(3) NOT NULL,
    "clockSkewMs" INTEGER NOT NULL DEFAULT 0,
    "flagged" BOOLEAN NOT NULL DEFAULT false,
    "result" JSONB,
    "error" TEXT,
    "attempts" INTEGER NOT NULL DEFAULT 1,
    "receivedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "processedAt" TIMESTAMP(3),

    CONSTRAINT "SyncMutation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SyncChange" (
    "id" BIGSERIAL NOT NULL,
    "txid" BIGINT NOT NULL,
    "branchId" TEXT,
    "entity" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "op" "SyncChangeOp" NOT NULL,
    "changedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SyncChange_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SyncMeta" (
    "key" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SyncMeta_pkey" PRIMARY KEY ("key")
);

-- CreateIndex
CREATE INDEX "SyncDevice_branchId_idx" ON "SyncDevice"("branchId");

-- CreateIndex
CREATE INDEX "SyncDevice_userId_idx" ON "SyncDevice"("userId");

-- CreateIndex
CREATE INDEX "SyncDevice_organizationId_idx" ON "SyncDevice"("organizationId");

-- CreateIndex
CREATE UNIQUE INDEX "SyncMutation_mutationId_key" ON "SyncMutation"("mutationId");

-- CreateIndex
CREATE INDEX "SyncMutation_deviceId_receivedAt_idx" ON "SyncMutation"("deviceId", "receivedAt");

-- CreateIndex
CREATE INDEX "SyncMutation_branchId_status_idx" ON "SyncMutation"("branchId", "status");

-- CreateIndex
CREATE INDEX "SyncMutation_receivedAt_idx" ON "SyncMutation"("receivedAt");

-- CreateIndex
CREATE INDEX "SyncChange_branchId_txid_id_idx" ON "SyncChange"("branchId", "txid", "id");

-- CreateIndex
CREATE INDEX "SyncChange_txid_id_idx" ON "SyncChange"("txid", "id");

-- CreateIndex
CREATE INDEX "SyncChange_changedAt_idx" ON "SyncChange"("changedAt");

-- AddForeignKey
ALTER TABLE "SyncDevice" ADD CONSTRAINT "SyncDevice_branchId_fkey" FOREIGN KEY ("branchId") REFERENCES "Branch"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SyncDevice" ADD CONSTRAINT "SyncDevice_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SyncMutation" ADD CONSTRAINT "SyncMutation_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "SyncDevice"("id") ON DELETE CASCADE ON UPDATE CASCADE;



-- ═══════════════════════════════════════════════════════════════════════════
-- Synchro hors ligne : capture des changements par triggers
-- ═══════════════════════════════════════════════════════════════════════════
-- Chaque INSERT / UPDATE / DELETE sur une table synchronisée ajoute une ligne
-- dans "SyncChange" (curseur = id, txid = transaction) puis émet
-- NOTIFY eteyelo_sync '<branchId>' (dédupliqué par Postgres dans une même
-- transaction). Le serveur WS relaie ce signal aux appareils (sync.poke).
--
-- TG_ARGV[0] = nom d'entité exposé aux clients
-- TG_ARGV[1] = 'branch'        → la ligne porte "branchId"
--              'branch_member' → branche résolue via "BranchMember"

CREATE OR REPLACE FUNCTION eteyelo_sync_log(p_branch TEXT, p_entity TEXT, p_id TEXT, p_op "SyncChangeOp")
RETURNS VOID
LANGUAGE plpgsql AS $$
BEGIN
  -- Une création/mise à jour sans branche n'intéresse aucun appareil.
  IF p_branch IS NULL AND p_op = 'UPSERT' THEN
    RETURN;
  END IF;
  INSERT INTO "SyncChange" ("txid", "branchId", "entity", "entityId", "op")
  VALUES (pg_current_xact_id()::text::bigint, p_branch, p_entity, p_id, p_op);
  IF p_branch IS NOT NULL THEN
    PERFORM pg_notify('eteyelo_sync', p_branch);
  END IF;
END;
$$;

CREATE OR REPLACE FUNCTION eteyelo_sync_capture()
RETURNS TRIGGER
LANGUAGE plpgsql AS $$
DECLARE
  v_entity TEXT := TG_ARGV[0];
  v_mode   TEXT := TG_ARGV[1];
  v_row    RECORD;
  v_branch TEXT;
  v_old_branch TEXT;
BEGIN
  IF TG_OP = 'DELETE' THEN
    v_row := OLD;
  ELSE
    v_row := NEW;
  END IF;

  IF v_mode = 'branch' THEN
    v_branch := v_row."branchId";
    IF TG_OP = 'UPDATE' THEN
      v_old_branch := OLD."branchId";
    END IF;
  ELSE
    SELECT bm."branchId" INTO v_branch
    FROM "BranchMember" bm
    WHERE bm."id" = v_row."branchMemberId";
  END IF;

  -- Ligne déplacée vers une autre branche : elle disparaît de l'ancienne.
  IF v_old_branch IS NOT NULL AND v_old_branch IS DISTINCT FROM v_branch THEN
    PERFORM eteyelo_sync_log(v_old_branch, v_entity, v_row."id", 'DELETE');
  END IF;

  IF TG_OP = 'DELETE' THEN
    PERFORM eteyelo_sync_log(v_branch, v_entity, v_row."id", 'DELETE');
  ELSE
    PERFORM eteyelo_sync_log(v_branch, v_entity, v_row."id", 'UPSERT');
  END IF;
  RETURN NULL;
END;
$$;

-- Fan-out : un changement sur BranchMember (activation, branche) ou sur le
-- nom / matricule d'un utilisateur modifie la projection des personnes.
CREATE OR REPLACE FUNCTION eteyelo_sync_fanout_branch_member(p_branch_member_id TEXT, p_branch TEXT)
RETURNS VOID
LANGUAGE plpgsql AS $$
DECLARE
  r RECORD;
BEGIN
  FOR r IN SELECT "id" FROM "Student" WHERE "branchMemberId" = p_branch_member_id LOOP
    PERFORM eteyelo_sync_log(p_branch, 'student', r."id", 'UPSERT');
  END LOOP;
  FOR r IN SELECT "id" FROM "Teacher" WHERE "branchMemberId" = p_branch_member_id LOOP
    PERFORM eteyelo_sync_log(p_branch, 'teacher', r."id", 'UPSERT');
  END LOOP;
  FOR r IN SELECT "id" FROM "Personnel" WHERE "branchMemberId" = p_branch_member_id LOOP
    PERFORM eteyelo_sync_log(p_branch, 'personnel', r."id", 'UPSERT');
  END LOOP;
END;
$$;

CREATE OR REPLACE FUNCTION eteyelo_sync_branch_member_changed()
RETURNS TRIGGER
LANGUAGE plpgsql AS $$
BEGIN
  IF OLD."branchId" IS DISTINCT FROM NEW."branchId" THEN
    -- Retrait de l'ancienne branche.
    PERFORM eteyelo_sync_log(OLD."branchId", 'student', s."id", 'DELETE') FROM "Student" s WHERE s."branchMemberId" = NEW."id";
    PERFORM eteyelo_sync_log(OLD."branchId", 'teacher', t."id", 'DELETE') FROM "Teacher" t WHERE t."branchMemberId" = NEW."id";
    PERFORM eteyelo_sync_log(OLD."branchId", 'personnel', p."id", 'DELETE') FROM "Personnel" p WHERE p."branchMemberId" = NEW."id";
  END IF;
  PERFORM eteyelo_sync_fanout_branch_member(NEW."id", NEW."branchId");
  RETURN NULL;
END;
$$;

CREATE OR REPLACE FUNCTION eteyelo_sync_user_changed()
RETURNS TRIGGER
LANGUAGE plpgsql AS $$
DECLARE
  r RECORD;
BEGIN
  FOR r IN
    SELECT bm."id", bm."branchId"
    FROM "BranchMember" bm
    JOIN "member" m ON m."id" = bm."memberId"
    WHERE m."userId" = NEW."id"
  LOOP
    PERFORM eteyelo_sync_fanout_branch_member(r."id", r."branchId");
  END LOOP;
  RETURN NULL;
END;
$$;

-- Triggers par table (INSERT/DELETE toujours, UPDATE seulement si la ligne change).
DO $$
DECLARE
  t RECORD;
BEGIN
  FOR t IN
    SELECT * FROM (VALUES
      ('Student',             'student',             'branch_member'),
      ('Teacher',             'teacher',             'branch_member'),
      ('Personnel',           'personnel',           'branch_member'),
      ('Classe',              'classe',              'branch'),
      ('ClassEnrollment',     'classEnrollment',     'branch'),
      ('AttendanceSession',   'attendanceSession',   'branch'),
      ('StudentAttendance',   'studentAttendance',   'branch'),
      ('TeacherAttendance',   'teacherAttendance',   'branch'),
      ('PersonnelAttendance', 'personnelAttendance', 'branch')
    ) AS v(tbl, entity, mode)
  LOOP
    EXECUTE format(
      'CREATE TRIGGER %I AFTER INSERT OR DELETE ON %I FOR EACH ROW EXECUTE FUNCTION eteyelo_sync_capture(%L, %L)',
      'sync_capture_ins_del_' || t.tbl, t.tbl, t.entity, t.mode
    );
    EXECUTE format(
      'CREATE TRIGGER %I AFTER UPDATE ON %I FOR EACH ROW WHEN (OLD.* IS DISTINCT FROM NEW.*) EXECUTE FUNCTION eteyelo_sync_capture(%L, %L)',
      'sync_capture_upd_' || t.tbl, t.tbl, t.entity, t.mode
    );
  END LOOP;
END;
$$;

CREATE TRIGGER "sync_fanout_BranchMember"
AFTER UPDATE OF "isActive", "branchId" ON "BranchMember"
FOR EACH ROW
WHEN (OLD."isActive" IS DISTINCT FROM NEW."isActive" OR OLD."branchId" IS DISTINCT FROM NEW."branchId")
EXECUTE FUNCTION eteyelo_sync_branch_member_changed();

CREATE TRIGGER "sync_fanout_user"
AFTER UPDATE OF "name", "prenom", "postnom", "username", "image" ON "user"
FOR EACH ROW
WHEN (
  OLD."name" IS DISTINCT FROM NEW."name"
  OR OLD."prenom" IS DISTINCT FROM NEW."prenom"
  OR OLD."postnom" IS DISTINCT FROM NEW."postnom"
  OR OLD."username" IS DISTINCT FROM NEW."username"
  OR OLD."image" IS DISTINCT FROM NEW."image"
)
EXECUTE FUNCTION eteyelo_sync_user_changed();

-- Point de purge du journal (voir lib/sync/maintenance.ts).
INSERT INTO "SyncMeta" ("key", "value", "updatedAt") VALUES ('purgedUpTo', '0', CURRENT_TIMESTAMP)
ON CONFLICT ("key") DO NOTHING;
