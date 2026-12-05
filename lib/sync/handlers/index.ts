import "server-only";

/**
 * Point d'entrée des handlers de commandes de synchro.
 * Chaque domaine s'enregistre ici par import à effet de bord.
 *
 * Les routes /api/sync/v1/* importent ce module (et non mutations.ts
 * directement) pour garantir que tous les handlers sont déclarés.
 */

import "@/lib/sync/handlers/attendance";

export {
  listSyncHandlerTypes,
  processPush,
  checkPushRateLimit,
  pushBodySchema,
} from "@/lib/sync/mutations";
