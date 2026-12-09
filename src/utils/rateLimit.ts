import { MemoryStore } from '@gr8monk3ys/next-kit/rate-limit';
import { NextRequest } from 'next/server';
import { hitSharedBucket } from '@/lib/db/rateLimitStore';

interface RateLimitOptions {
  /** Maximum requests per window (default: 10). */
  limit?: number;
  /** Window duration in milliseconds (default: 60000 = 1 minute). */
  windowMs?: number;
  /**
   * Route identifier for per-route limiting (default: 'global').
   *
   * Using a route key means that one route's request count does not affect
   * another. For example, hitting the newsletter endpoint will not consume
   * quota for the contact endpoint, even from the same IP.
   */
  routeKey?: string;
}

interface RateLimitResult {
  /** Whether the request is allowed through. */
  success: boolean;
  /** Number of requests remaining in the current window. */
  remaining: number;
  /**
   * Standard rate-limit response headers. Callers should spread these into
   * their `NextResponse` headers so clients can observe their quota state.
   *
   * Always includes:
   *   - `X-RateLimit-Limit`  -- the configured maximum
   *   - `X-RateLimit-Remaining` -- requests left in the window
   *   - `X-RateLimit-Reset` -- Unix timestamp (seconds) when the window resets
   *
   * When `success` is `false` (HTTP 429), also includes:
   *   - `Retry-After` -- seconds until the client should retry
   */
  headers: Record<string, string>;
}

const DEFAULT_LIMIT = 10;
const DEFAULT_WINDOW_MS = 60_000;

/**
 * Per-instance fixed-window counters, from `@gr8monk3ys/next-kit/rate-limit`.
 *
 * Every hit is counted here too, so this store is ready the moment the shared
 * Postgres store (`@/lib/db/rateLimitStore`) is missing or unreachable. On its
 * own it only sees the hits that reach this warm instance.
 */
const store = new MemoryStore();

/**
 * Extract the client IP address from the incoming request.
 *
 * Preference order:
 *   1. `request.ip` -- set by trusted reverse proxies (Vercel, Cloudflare).
 *   2. Last value in `X-Forwarded-For` -- appended by the closest trusted
 *      proxy. Earlier entries are attacker-controlled and trivially spoofed.
 *   3. `'unknown'` -- safe fallback; all unknown clients share one bucket.
 *
 * Deliberately NOT the kit's `getClientId`: that helper also trusts
 * `cf-connecting-ip`, which is fully client-controlled on this Vercel
 * deployment and would let a caller mint a fresh bucket per request.
 */
function getClientIp(request: NextRequest): string {
  const ip = (request as NextRequest & { ip?: string }).ip;
  if (ip) {
    return ip;
  }

  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',').at(-1)?.trim() ?? 'unknown';
  }

  return 'unknown';
}

/**
 * Build the composite key used to look up a client's rate-limit bucket.
 *
 * The key combines the client IP with an optional route identifier so that
 * per-route limits are independent of each other. An IP that exhausts its
 * newsletter quota can still use the contact endpoint.
 */
function buildKey(ip: string, routeKey: string): string {
  return `${ip}:${routeKey}`;
}

/**
 * Build the standard rate-limit headers for a given state.
 */
function buildHeaders(
  limit: number,
  remaining: number,
  resetTimeMs: number,
  blocked: boolean
): Record<string, string> {
  const resetTimeSec = Math.ceil(resetTimeMs / 1000);
  const headers: Record<string, string> = {
    'X-RateLimit-Limit': String(limit),
    'X-RateLimit-Remaining': String(Math.max(0, remaining)),
    'X-RateLimit-Reset': String(resetTimeSec),
  };

  if (blocked) {
    const retryAfterSec = Math.max(1, Math.ceil((resetTimeMs - Date.now()) / 1000));
    headers['Retry-After'] = String(retryAfterSec);
  }

  return headers;
}

/**
 * Rate limiter for Next.js API routes, shared across serverless instances.
 *
 * **Features**
 * - Composite key: limits are tracked per IP **and** per route, so one
 *   endpoint's usage does not affect another.
 * - Standard headers: returns `X-RateLimit-*` and `Retry-After` headers
 *   that callers can attach to their responses.
 *
 * **Storage**
 *
 * Counts live in Postgres (`rate_limit_buckets`, via `@/lib/db/rateLimitStore`)
 * when a connection string is set (`RATE_LIMIT_POSTGRES_URL`,
 * `SUBMISSIONS_POSTGRES_URL`, `DATABASE_URL` or `POSTGRES_URL`), so every
 * instance enforces the same limit and a cold start does not reset it. With no
 * connection string, `RATE_LIMIT_STORE=memory`, or when the database cannot be
 * reached in time, it falls back to this instance's in-memory count: the
 * limiter never fails a request because its store is down.
 *
 * @example
 * ```ts
 * const result = await rateLimit(request, {
 *   limit: 5,
 *   windowMs: 60_000,
 *   routeKey: 'newsletter',
 * })
 *
 * if (!result.success) {
 *   return NextResponse.json(
 *     { error: 'Too many requests' },
 *     { status: 429, headers: result.headers },
 *   )
 * }
 *
 * return NextResponse.json(data, { headers: result.headers })
 * ```
 */
export async function rateLimit(
  request: NextRequest,
  options?: RateLimitOptions
): Promise<RateLimitResult> {
  const limit = options?.limit ?? DEFAULT_LIMIT;
  const windowMs = options?.windowMs ?? DEFAULT_WINDOW_MS;
  const routeKey = options?.routeKey ?? 'global';

  const key = buildKey(getClientIp(request), routeKey);
  const local = store.hit(key, windowMs);
  const { count, resetAt } = (await hitSharedBucket(key, windowMs)) ?? local;

  const blocked = count > limit;
  const remaining = Math.max(0, limit - count);

  return {
    success: !blocked,
    remaining,
    headers: buildHeaders(limit, remaining, resetAt, blocked),
  };
}
