import { createHash } from 'node:crypto';
import { Pool } from 'pg';
import { createLogger } from '@/utils/logger';

/**
 * Shared fixed-window rate-limit counters in Postgres.
 *
 * The in-memory store in `src/utils/rateLimit.ts` is per serverless instance:
 * each instance counts on its own and starts from zero after a cold start. This
 * keeps one counter per key in the Postgres database the site already uses for
 * submissions, so every instance sees the same count.
 *
 * It never blocks a request on its own failure: with no connection string, or
 * when the database is slow or down, `hitSharedBucket` returns `null` and the
 * caller falls back to its in-memory count.
 */

export interface SharedBucket {
  count: number;
  resetAt: number;
}

const logger = createLogger({ component: 'RateLimitStore' });

// UNLOGGED: counters are throwaway, so skip the WAL write on every hit.
const SCHEMA_SQL = `
  CREATE UNLOGGED TABLE IF NOT EXISTS rate_limit_buckets (
    key TEXT PRIMARY KEY,
    count INTEGER NOT NULL,
    reset_at TIMESTAMPTZ NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_rate_limit_buckets_reset_at
    ON rate_limit_buckets(reset_at);
`;

// One atomic statement: start a new window when the old one has ended,
// otherwise count this hit in the current one.
const HIT_SQL = `
  INSERT INTO rate_limit_buckets AS b (key, count, reset_at)
  VALUES ($1, 1, NOW() + make_interval(secs => $2::double precision / 1000))
  ON CONFLICT (key) DO UPDATE SET
    count = CASE WHEN b.reset_at <= NOW() THEN 1 ELSE b.count + 1 END,
    reset_at = CASE WHEN b.reset_at <= NOW() THEN EXCLUDED.reset_at ELSE b.reset_at END
  RETURNING count, (EXTRACT(EPOCH FROM reset_at) * 1000)::double precision AS reset_at_ms
`;

const SWEEP_SQL = `DELETE FROM rate_limit_buckets WHERE reset_at < NOW() - INTERVAL '1 hour'`;
const SWEEP_INTERVAL_MS = 15 * 60 * 1000;

// A rate limiter must not hold up the request it guards: give up quickly and
// let the caller use its in-memory count instead.
const TIMEOUT_MS = 1_500;

let pool: Pool | null = null;
let initPromise: Promise<void> | null = null;
let lastSweep = 0;

function getConnectionString(): string | null {
  if (process.env.RATE_LIMIT_STORE?.trim().toLowerCase() === 'memory') return null;
  return (
    process.env.RATE_LIMIT_POSTGRES_URL?.trim() ||
    process.env.SUBMISSIONS_POSTGRES_URL?.trim() ||
    process.env.DATABASE_URL?.trim() ||
    process.env.POSTGRES_URL?.trim() ||
    null
  );
}

/** Whether a shared store is configured for this process. */
export function isSharedRateLimitStoreConfigured(): boolean {
  return getConnectionString() !== null;
}

function getPool(connectionString: string): Pool {
  if (!pool) {
    pool = new Pool({
      connectionString,
      max: 3,
      ssl: process.env.PGSSLMODE === 'disable' ? false : undefined,
      connectionTimeoutMillis: TIMEOUT_MS,
      query_timeout: TIMEOUT_MS,
      statement_timeout: TIMEOUT_MS,
    });
  }
  return pool;
}

async function ensureSchema(db: Pool): Promise<void> {
  if (!initPromise) {
    initPromise = db
      .query(SCHEMA_SQL)
      .then(() => undefined)
      .catch((error: unknown) => {
        // Let the next request try again instead of caching the failure.
        initPromise = null;
        throw error;
      });
  }
  await initPromise;
}

function maybeSweep(db: Pool): void {
  const now = Date.now();
  if (now - lastSweep < SWEEP_INTERVAL_MS) return;
  lastSweep = now;
  db.query(SWEEP_SQL).catch((error: unknown) => {
    logger.warn('Rate-limit bucket sweep failed', {
      error: error instanceof Error ? error.message : String(error),
    });
  });
}

/**
 * Keys carry the client IP. Store a hash so the table never holds raw IPs.
 */
function hashKey(key: string): string {
  return createHash('sha256').update(key).digest('hex');
}

/**
 * Count one hit for `key` in the shared store.
 *
 * @returns the bucket after this hit, or `null` when no shared store is
 *   configured or it could not be reached.
 */
export async function hitSharedBucket(key: string, windowMs: number): Promise<SharedBucket | null> {
  const connectionString = getConnectionString();
  if (!connectionString) return null;

  try {
    const db = getPool(connectionString);
    await ensureSchema(db);
    const result = await db.query<{ count: number | string; reset_at_ms: number | string }>(
      HIT_SQL,
      [hashKey(key), windowMs]
    );
    const row = result.rows[0];
    if (!row) return null;

    const count = Number(row.count);
    const resetAt = Number(row.reset_at_ms);
    if (!Number.isFinite(count) || !Number.isFinite(resetAt)) return null;

    maybeSweep(db);
    return { count, resetAt };
  } catch (error) {
    logger.warn('Shared rate-limit store unavailable; using in-memory count', {
      error: error instanceof Error ? error.message : String(error),
    });
    return null;
  }
}

export async function resetRateLimitStoreForTests(): Promise<void> {
  const current = pool;
  pool = null;
  initPromise = null;
  lastSweep = 0;
  if (current) await current.end();
}
