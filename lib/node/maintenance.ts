import { prisma } from "@/lib/prisma";

export const SNAPSHOT_TTL_MS = 24 * 3600_000;

/** Ménage côté VPS : copies d'organisation de plus de 24 h (import abandonné). */
export async function purgeOldSnapshots(now = new Date()) {
  const old = await prisma.syncNodeSnapshot.findMany({
    where: { createdAt: { lt: new Date(now.getTime() - SNAPSHOT_TTL_MS) } },
    select: { id: true },
  });
  for (const s of old) {
    await prisma.$executeRawUnsafe(`delete from "SyncNodeScope" where "snapshotId" = $1`, s.id);
    await prisma.syncNodeSnapshot.delete({ where: { id: s.id } }).catch(() => {});
  }
  return old.length;
}

/**
 * Ménage du journal NodeChange côté VPS : on ne supprime que ce que tous les
 * nœuds actifs ont déjà reçu (et plus vieux que 30 jours). Sans nœud : 1 jour.
 */
export async function purgeNodeJournal() {
  const nodes = await prisma.syncNode.findMany({
    where: { revokedAt: null },
    select: { pullCursor: true },
  });
  if (nodes.length === 0) {
    return prisma.$executeRawUnsafe(`delete from "NodeChange" where at < now() - interval '1 day'`);
  }
  let minTxid: bigint | null = null;
  for (const n of nodes) {
    const m = n.pullCursor?.match(/^(\d+)\./);
    const txid = m ? BigInt(m[1]) : BigInt(0);
    if (minTxid === null || txid < minTxid) minTxid = txid;
  }
  return prisma.$executeRawUnsafe(
    `delete from "NodeChange" where at < now() - interval '30 days' and txid < $1::bigint`,
    (minTxid ?? BigInt(0)).toString(),
  );
}
