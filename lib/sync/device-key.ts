import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

/**
 * Clés d'appareil de synchro. Sans `server-only` : importé aussi par le
 * serveur WebSocket autonome (scripts/mobile-ws-server.ts).
 */

export function generateDeviceKey() {
  return randomBytes(32).toString("base64url");
}

export function hashDeviceKey(key: string) {
  return createHash("sha256").update(key, "utf8").digest("hex");
}

export function deviceKeyMatches(keyHash: string, key: string) {
  const expected = Buffer.from(keyHash, "hex");
  const actual = Buffer.from(hashDeviceKey(key), "hex");
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
