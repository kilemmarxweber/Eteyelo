/**
 * Plages d'identifiants auto-incrémentés (colonnes `integer`, max 2 147 483 647) :
 *  - VPS         : [1, 10^8)
 *  - nœud n° k   : [k × 10^8, (k+1) × 10^8), k = 1…20
 * Deux serveurs ne créent jamais le même identifiant, même hors ligne.
 */
export const ID_BLOCK_SIZE = 100_000_000;
export const MAX_ID_BLOCKS = 20;

export function idBlockRange(block: number) {
  return { start: block * ID_BLOCK_SIZE, end: (block + 1) * ID_BLOCK_SIZE };
}
