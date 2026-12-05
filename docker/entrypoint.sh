#!/bin/sh
# Démarrage du conteneur : attend la base, applique les migrations, lance l'app.
# Une base neuve (premier lancement) ressort de cette étape VIDE mais au bon schéma.
set -e

if [ -z "$DATABASE_URL" ]; then
  echo "DATABASE_URL manquant (lancez d'abord : node scripts/node-init.mjs)" >&2
  exit 1
fi

echo "Attente de la base de données…"
i=0
until pg_isready -d "$DATABASE_URL" >/dev/null 2>&1; do
  i=$((i + 1))
  if [ "$i" -gt 120 ]; then
    echo "Base de données injoignable après 2 minutes." >&2
    exit 1
  fi
  sleep 1
done

echo "Application des migrations…"
pnpm exec prisma migrate deploy

exec "$@"
