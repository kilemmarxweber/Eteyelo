/**
 * Mode « serveur local » (nœud Docker hors ligne).
 *
 * ETEYELO_NODE_MODE=1        : cette instance est un nœud local (pas le VPS).
 * ETEYELO_UPSTREAM_URL=https://… : adresse du VPS (modifiable à l'appairage).
 */
export function isNodeMode() {
  return process.env.ETEYELO_NODE_MODE === "1" || process.env.ETEYELO_NODE_MODE === "true";
}

export function defaultUpstreamUrl() {
  return normalizeUpstreamUrl(process.env.ETEYELO_UPSTREAM_URL ?? "");
}

export function normalizeUpstreamUrl(raw: string) {
  const value = raw.trim().replace(/\/+$/, "");
  if (!value) return "";
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    return url.origin;
  } catch {
    return "";
  }
}
