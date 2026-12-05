#!/usr/bin/env node
/**
 * Génère la configuration d'un serveur local Eteyelo : `.env.node`.
 *
 *   node scripts/node-init.mjs --upstream https://votre-vps.example [--port 3000] [--force]
 *
 * Seule l'adresse du VPS est demandée. Tout le reste est propre à ce serveur
 * et généré ici (mots de passe, secrets) : rien n'est copié du VPS.
 * Les adresses réseau du poste sont ajoutées aux origines autorisées, pour
 * que les autres postes de l'école (kiosques, secrétariat) puissent se connecter.
 */
import { randomBytes } from "node:crypto";
import { existsSync, writeFileSync } from "node:fs";
import { networkInterfaces } from "node:os";
import { resolve } from "node:path";

function arg(name, fallback = undefined) {
  const i = process.argv.indexOf(`--${name}`);
  if (i === -1) return fallback;
  const value = process.argv[i + 1];
  return value && !value.startsWith("--") ? value : true;
}

const target = resolve(process.cwd(), ".env.node");
if (existsSync(target) && !arg("force")) {
  console.error(".env.node existe déjà (secrets en place). Utilisez --force pour le régénérer :");
  console.error("⚠️  régénérer change le mot de passe de la base : à faire seulement avant le premier lancement.");
  process.exit(1);
}

const upstreamRaw = arg("upstream", "");
let upstream = "";
if (typeof upstreamRaw === "string" && upstreamRaw) {
  try {
    const url = new URL(upstreamRaw);
    if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error();
    upstream = url.origin;
  } catch {
    console.error(`Adresse du VPS invalide : ${upstreamRaw}`);
    process.exit(1);
  }
}

const port = Number(arg("port", "3000")) || 3000;
const secret = (bytes = 32) => randomBytes(bytes).toString("base64url");
const dbPassword = randomBytes(24).toString("hex");

const lanIps = Object.values(networkInterfaces())
  .flat()
  .filter((n) => n && n.family === "IPv4" && !n.internal)
  .map((n) => n.address);
const origins = [`http://localhost:${port}`, ...lanIps.map((ip) => `http://${ip}:${port}`)];

const lines = [
  "# Serveur local Eteyelo — généré par scripts/node-init.mjs. NE PAS COMMITER.",
  `# ${new Date().toISOString()}`,
  "",
  "# Mode serveur local + adresse du serveur central (modifiable à l'appairage)",
  "ETEYELO_NODE_MODE=1",
  `ETEYELO_UPSTREAM_URL=${upstream}`,
  `ETEYELO_PORT=${port}`,
  "",
  "# Base locale (conteneur postgres de docker-compose.node.yml)",
  `POSTGRES_PASSWORD=${dbPassword}`,
  `DATABASE_URL=postgresql://eteyelo:${dbPassword}@postgres:5432/eteyelo_node`,
  "REDIS_URL=redis://redis:6379",
  "",
  "# Authentification propre à ce serveur (sessions locales)",
  `BETTER_AUTH_SECRET=${secret()}`,
  `NEXTAUTH_SECRET=${secret()}`,
  `BETTER_AUTH_URL=http://localhost:${port}`,
  `NEXTAUTH_URL=http://localhost:${port}`,
  `BETTER_AUTH_TRUSTED_ORIGINS=${origins.join(",")}`,
  `NEXT_PUBLIC_APP_URL=http://localhost:${port}`,
  "# HTTP sur le réseau de l'école (pas de certificat) : cookies non « Secure »",
  "AUTH_INSECURE_COOKIES=1",
  "",
  "APP_TIMEZONE=Africa/Kinshasa",
  "UPLOAD_DIR=/data/uploads",
  "NEXT_PUBLIC_UPLOAD_URL=/uploads",
  "",
];

writeFileSync(target, lines.join("\n"), { mode: 0o600 });
console.log(`✔ ${target} créé.`);
if (!upstream) console.log("  (adresse du VPS à saisir sur la page de premier lancement)");
console.log(`  Accès depuis le réseau : ${origins.join(", ")}`);
console.log("");
console.log("Ensuite :");
console.log("  docker compose -f docker-compose.node.yml --env-file .env.node up -d --build");
console.log(`  puis ouvrez http://localhost:${port}`);
