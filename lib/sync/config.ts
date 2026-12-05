/**
 * Paramètres de la synchronisation hors ligne (option A).
 * Chaque valeur peut être surchargée par une variable d'environnement.
 * Les valeurs utiles au client sont exposées par GET /api/sync/v1/ping.
 */

function intEnv(name: string, fallback: number, min = 0): number {
  const raw = process.env[name];
  if (raw == null || raw.trim() === "") return fallback;
  const value = Number.parseInt(raw, 10);
  return Number.isFinite(value) && value >= min ? value : fallback;
}

export const SYNC_API_VERSION = 1;

export const syncConfig = {
  /** Nombre max de changements renvoyés par un pull. */
  pullPageSize: intEnv("SYNC_PULL_PAGE_SIZE", 500, 1),
  /** Nombre max de lignes par page de bootstrap. */
  bootstrapPageSize: intEnv("SYNC_BOOTSTRAP_PAGE_SIZE", 2000, 1),
  /** Historique de présences envoyé au bootstrap (jours). */
  bootstrapHistoryDays: intEnv("SYNC_BOOTSTRAP_HISTORY_DAYS", 14, 1),
  /** Nombre max de commandes par push. */
  pushMaxBatch: intEnv("SYNC_PUSH_MAX_BATCH", 100, 1),
  /** Taille max du corps d'un push (octets). */
  pushMaxBytes: intEnv("SYNC_PUSH_MAX_BYTES", 1_000_000, 1024),
  /**
   * En dessous, l'heure de l'appareil est gardée telle quelle : l'écart mesuré
   * contient surtout le temps de transfert du lot, pas une erreur d'horloge.
   */
  clockSkewToleranceMs: intEnv("SYNC_CLOCK_SKEW_TOLERANCE_MS", 5_000),
  /** Au-delà, la commande est acceptée mais marquée « à vérifier ». */
  maxClockSkewMs: intEnv("SYNC_MAX_CLOCK_SKEW_MS", 5 * 60_000),
  /** Âge max d'une commande hors ligne (occurredAt → réception). */
  maxOfflineAgeHours: intEnv("SYNC_MAX_OFFLINE_AGE_HOURS", 72, 1),
  /** Tolérance pour un octroi temporaire expiré entre l'action et la synchro. */
  grantGraceHours: intEnv("SYNC_GRANT_GRACE_HOURS", 24),
  /** Rétention du journal SyncChange ; un curseur plus ancien reçoit 410. */
  changelogRetentionDays: intEnv("SYNC_CHANGELOG_RETENTION_DAYS", 30, 1),
  /** Rétention du journal d'idempotence SyncMutation. */
  mutationRetentionDays: intEnv("SYNC_MUTATION_RETENTION_DAYS", 60, 1),
  /** Une commande PROCESSING plus vieille que ce délai peut être retraitée. */
  processingStaleMs: intEnv("SYNC_PROCESSING_STALE_MS", 2 * 60_000, 1000),
  /** Regroupement des pokes WebSocket par branche. */
  pokeDebounceMs: intEnv("SYNC_POKE_DEBOUNCE_MS", 300),
  /** Version minimale du schéma local client ; en dessous : 426. */
  minClientSchema: intEnv("SYNC_MIN_CLIENT_SCHEMA", 1, 1),
  /** Push max par minute et par appareil. */
  pushRateLimitPerMinute: intEnv("SYNC_RATE_LIMIT", 60, 1),
} as const;

/** Paramètres recommandés côté client, renvoyés par /ping. */
export const syncClientHints = {
  pingIntervalMs: 15_000,
  pingTimeoutMs: 5_000,
  backoffBaseMs: 1_000,
  backoffMaxMs: 60_000,
  backoffJitter: 0.3,
  fallbackPullIntervalMs: 30_000,
  wsPullIntervalMs: 5 * 60_000,
  outboxMaxRetries: 10,
  staleWarningHours: 12,
  storageQuotaWarnPct: 80,
} as const;

/** Canal Postgres NOTIFY émis par les triggers (payload = branchId). */
export const SYNC_PG_CHANNEL = "eteyelo_sync";
