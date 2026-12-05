import "server-only";

/** Taille de lot par défaut : assez grande pour limiter les allers-retours DB. */
export const DEFAULT_BATCH_SIZE = 5000;

type BatchPageArgs = {
  take: number;
  skip?: number;
  cursor?: { id: string };
  orderBy: { id: "asc" };
};

/**
 * Parcourt une table par lots (pagination par curseur sur `id`) sans jamais
 * charger plus de `batchSize` lignes en mémoire à la fois.
 *
 * `fetchPage` doit transmettre `take`, `skip`, `cursor` et `orderBy` à
 * `findMany`, et sélectionner `id`. Utiliser pour les agrégations de rapports
 * (sommes, comptages par mois…) au lieu d'un `findMany` sans limite.
 *
 * @example
 * await forEachBatch(
 *   (page) => prisma.familyPayment.findMany({ where, select: { id: true, amount: true }, ...page }),
 *   (rows) => { for (const row of rows) total += Number(row.amount); },
 * );
 */
export async function forEachBatch<T extends { id: string }>(
  fetchPage: (args: BatchPageArgs) => Promise<T[]>,
  onBatch: (rows: T[]) => void | Promise<void>,
  batchSize: number = DEFAULT_BATCH_SIZE,
): Promise<number> {
  let cursor: string | null = null;
  let seen = 0;

  for (;;) {
    const rows: T[] = await fetchPage({
      take: batchSize,
      orderBy: { id: "asc" },
      ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
    });
    if (rows.length === 0) break;

    await onBatch(rows);
    seen += rows.length;

    if (rows.length < batchSize) break;
    cursor = rows[rows.length - 1].id;
  }

  return seen;
}
