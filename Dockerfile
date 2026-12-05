# Image de l'application Eteyelo (serveur local hors ligne ou VPS).
#   docker build -t eteyelo:local .
# Le schéma de la base est appliqué au démarrage (docker/entrypoint.sh).

FROM node:22-bookworm-slim AS base
ENV PNPM_HOME=/pnpm PATH=/pnpm:$PATH NEXT_TELEMETRY_DISABLED=1
RUN corepack enable && corepack prepare pnpm@10.32.1 --activate \
 && apt-get update \
 && apt-get install -y --no-install-recommends openssl ca-certificates postgresql-client \
 && rm -rf /var/lib/apt/lists/*
WORKDIR /app

# Dépendances (couche mise en cache tant que le lockfile ne change pas).
FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc prisma.config.ts ./
COPY prisma ./prisma
RUN pnpm install --frozen-lockfile

# Build Next.js. Valeurs factices : aucune connexion n'est ouverte pendant le build.
FROM deps AS build
COPY . .
RUN DATABASE_URL=postgresql://build:build@localhost:5432/build \
    BETTER_AUTH_SECRET=build-only \
    NEXTAUTH_SECRET=build-only \
    pnpm build

FROM base AS runner
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0
COPY --from=build /app ./
RUN chmod +x docker/entrypoint.sh && mkdir -p /data/uploads
EXPOSE 3000
ENTRYPOINT ["/app/docker/entrypoint.sh"]
CMD ["pnpm", "start"]
