-- Nœud local, étape 2 : synchronisation continue dans les deux sens.

ALTER TABLE "SyncNode" ADD COLUMN "idBlock" INTEGER;
ALTER TABLE "SyncNode" ADD COLUMN "pushedCursor" TEXT;
ALTER TABLE "SyncNode" ADD COLUMN "pullCursor" TEXT;
ALTER TABLE "SyncNode" ADD COLUMN "lastPushAt" TIMESTAMP(3);
ALTER TABLE "SyncNode" ADD COLUMN "lastPullAt" TIMESTAMP(3);
CREATE UNIQUE INDEX "SyncNode_idBlock_key" ON "SyncNode"("idBlock");

CREATE TABLE "NodeChange" (
    "id" BIGSERIAL NOT NULL,
    "txid" BIGINT NOT NULL,
    "tbl" TEXT NOT NULL,
    "rowKey" TEXT NOT NULL,
    "op" CHAR(1) NOT NULL,
    "origin" TEXT,
    "at" TIMESTAMPTZ(3) NOT NULL DEFAULT clock_timestamp(),
    CONSTRAINT "NodeChange_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "NodeChange_txid_id_idx" ON "NodeChange"("txid", "id");
CREATE INDEX "NodeChange_tbl_rowKey_idx" ON "NodeChange"("tbl", "rowKey");
CREATE INDEX "NodeChange_at_idx" ON "NodeChange"("at");

CREATE TABLE "NodeConflict" (
    "id" BIGSERIAL NOT NULL,
    "source" TEXT NOT NULL,
    "tbl" TEXT NOT NULL,
    "rowKey" TEXT NOT NULL,
    "op" CHAR(1) NOT NULL,
    "reason" TEXT NOT NULL,
    "detail" TEXT,
    "incoming" JSONB,
    "current" JSONB,
    "at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "resolvedAt" TIMESTAMP(3),
    CONSTRAINT "NodeConflict_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "NodeConflict_source_at_idx" ON "NodeConflict"("source", "at");
CREATE INDEX "NodeConflict_resolvedAt_idx" ON "NodeConflict"("resolvedAt");

-- ═══════════════════════════════════════════════════════════════════════════
-- Capture des changements de lignes (toutes les tables copiées)
-- ═══════════════════════════════════════════════════════════════════════════
-- TG_ARGV = colonnes de la clé primaire (clé de ligne = valeurs jointes par « | »).
-- Réglages de session lus par le trigger :
--   eteyelo.sync_origin  : d'où vient le changement appliqué (nœud, "upstream")
--   eteyelo.node_capture : 'off' pendant la copie initiale (rien à renvoyer)
-- Les triggers sont ENABLE ALWAYS : ils tournent aussi quand les changements
-- distants sont appliqués avec session_replication_role = replica.

CREATE OR REPLACE FUNCTION eteyelo_node_row_key(p_row JSONB, p_cols TEXT[])
RETURNS TEXT
LANGUAGE plpgsql IMMUTABLE AS $$
DECLARE
  v_parts TEXT[] := '{}';
  c TEXT;
BEGIN
  FOREACH c IN ARRAY p_cols LOOP
    v_parts := v_parts || (p_row ->> c);
  END LOOP;
  RETURN array_to_string(v_parts, '|');
END;
$$;

CREATE OR REPLACE FUNCTION eteyelo_node_capture()
RETURNS TRIGGER
LANGUAGE plpgsql AS $$
DECLARE
  v_origin TEXT := NULLIF(current_setting('eteyelo.sync_origin', true), '');
  v_new_key TEXT;
  v_old_key TEXT;
  v_txid BIGINT := pg_current_xact_id()::text::bigint;
BEGIN
  IF current_setting('eteyelo.node_capture', true) = 'off' THEN
    RETURN NULL;
  END IF;
  IF TG_OP IN ('UPDATE', 'DELETE') THEN
    v_old_key := eteyelo_node_row_key(to_jsonb(OLD), TG_ARGV);
  END IF;
  IF TG_OP IN ('INSERT', 'UPDATE') THEN
    v_new_key := eteyelo_node_row_key(to_jsonb(NEW), TG_ARGV);
  END IF;

  IF TG_OP = 'DELETE' OR (TG_OP = 'UPDATE' AND v_old_key IS DISTINCT FROM v_new_key) THEN
    INSERT INTO "NodeChange" ("txid", "tbl", "rowKey", "op", "origin")
    VALUES (v_txid, TG_TABLE_NAME, v_old_key, 'D', v_origin);
  END IF;
  IF TG_OP <> 'DELETE' THEN
    INSERT INTO "NodeChange" ("txid", "tbl", "rowKey", "op", "origin")
    VALUES (v_txid, TG_TABLE_NAME, v_new_key, 'U', v_origin);
  END IF;
  -- Dédupliqué par Postgres dans une même transaction.
  PERFORM pg_notify('eteyelo_node', '');
  RETURN NULL;
END;
$$;

-- Installe les triggers sur toute table copiable qui n'en a pas encore
-- (idempotent : rappelé au démarrage, couvre les tables ajoutées plus tard).
CREATE OR REPLACE FUNCTION eteyelo_node_install_capture()
RETURNS INTEGER
LANGUAGE plpgsql AS $$
DECLARE
  t RECORD;
  v_cols TEXT;
  v_count INTEGER := 0;
BEGIN
  FOR t IN
    SELECT c.oid, c.relname,
           (SELECT array_agg(a.attname::text ORDER BY array_position(i.indkey::int2[], a.attnum))
              FROM pg_index i
              JOIN pg_attribute a ON a.attrelid = i.indrelid AND a.attnum = ANY (i.indkey)
             WHERE i.indrelid = c.oid AND i.indisprimary) AS pk
      FROM pg_class c
     WHERE c.relnamespace = 'public'::regnamespace
       AND c.relkind = 'r'
       AND c.relname NOT IN (
         '_prisma_migrations', 'session', 'verification', 'platformSupportAgent',
         'SyncChange', 'SyncMeta', 'SyncMutation', 'SyncDevice',
         'SyncNode', 'SyncNodeSnapshot', 'SyncNodeScope', 'NodeChange', 'NodeConflict'
       )
  LOOP
    IF t.pk IS NULL THEN
      CONTINUE;
    END IF;
    IF EXISTS (SELECT 1 FROM pg_trigger WHERE tgrelid = t.oid AND tgname = 'eteyelo_node_capture') THEN
      CONTINUE;
    END IF;
    SELECT string_agg(quote_literal(x), ', ') INTO v_cols FROM unnest(t.pk) AS x;
    EXECUTE format(
      'CREATE TRIGGER eteyelo_node_capture AFTER INSERT OR DELETE ON %I FOR EACH ROW EXECUTE FUNCTION eteyelo_node_capture(%s)',
      t.relname, v_cols);
    EXECUTE format(
      'CREATE TRIGGER eteyelo_node_capture_upd AFTER UPDATE ON %I FOR EACH ROW WHEN (OLD.* IS DISTINCT FROM NEW.*) EXECUTE FUNCTION eteyelo_node_capture(%s)',
      t.relname, v_cols);
    EXECUTE format('ALTER TABLE %I ENABLE ALWAYS TRIGGER eteyelo_node_capture', t.relname);
    EXECUTE format('ALTER TABLE %I ENABLE ALWAYS TRIGGER eteyelo_node_capture_upd', t.relname);
    v_count := v_count + 1;
  END LOOP;

  -- Journal des appareils (phase 1) : aussi pour les changements venus d'un nœud.
  FOR t IN
    SELECT c.relname, tg.tgname
      FROM pg_trigger tg
      JOIN pg_class c ON c.oid = tg.tgrelid
      JOIN pg_proc p ON p.oid = tg.tgfoid
     WHERE NOT tg.tgisinternal AND tg.tgenabled <> 'A' AND p.proname LIKE 'eteyelo\_sync\_%'
  LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ALWAYS TRIGGER %I', t.relname, t.tgname);
  END LOOP;

  RETURN v_count;
END;
$$;

SELECT eteyelo_node_install_capture();
