/**
 * Clé d'idempotence côté navigateur : une par intention d'opération.
 * Réutiliser la même clé pour les réessais ; en générer une nouvelle après un
 * succès. `crypto.getRandomValues` fonctionne aussi en HTTP simple (serveur
 * local de l'école), contrairement à `crypto.randomUUID`.
 */
export function newIdempotencyKey(): string {
  const bytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}
