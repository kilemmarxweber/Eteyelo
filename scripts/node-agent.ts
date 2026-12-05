/**
 * Agent de synchronisation d'un serveur local Eteyelo (service « sync-agent »
 * de docker-compose.node.yml). Voir lib/node/agent.ts.
 */
import "dotenv/config";

import { runNodeAgent } from "../lib/node/agent";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL manquant.");
  process.exit(1);
}

runNodeAgent(url).catch((error) => {
  console.error("[node-agent] arrêt :", error);
  process.exit(1);
});
