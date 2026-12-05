-- Nœud local (serveur Docker hors ligne) : appairage et copie initiale d'une organisation.

CREATE TABLE "SyncNode" (
    "id" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "label" TEXT,
    "keyHash" TEXT NOT NULL,
    "createdById" TEXT NOT NULL,
    "schemaHash" TEXT,
    "appVersion" TEXT,
    "lastSeenAt" TIMESTAMP(3),
    "revokedAt" TIMESTAMP(3),
    "revokedById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "SyncNode_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "SyncNode_organizationId_idx" ON "SyncNode"("organizationId");

CREATE TABLE "SyncNodeSnapshot" (
    "id" TEXT NOT NULL,
    "nodeId" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "state" TEXT NOT NULL DEFAULT 'computing',
    "error" TEXT,
    "headCursor" TEXT,
    "tables" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "readyAt" TIMESTAMP(3),
    CONSTRAINT "SyncNodeSnapshot_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "SyncNodeSnapshot_nodeId_idx" ON "SyncNodeSnapshot"("nodeId");
CREATE INDEX "SyncNodeSnapshot_createdAt_idx" ON "SyncNodeSnapshot"("createdAt");

-- Périmètre temporaire, volumineux et jetable : UNLOGGED (pas de WAL).
CREATE UNLOGGED TABLE "SyncNodeScope" (
    "snapshotId" TEXT NOT NULL,
    "tbl" TEXT NOT NULL,
    "rowKey" TEXT NOT NULL,
    CONSTRAINT "SyncNodeScope_pkey" PRIMARY KEY ("snapshotId", "tbl", "rowKey")
);
