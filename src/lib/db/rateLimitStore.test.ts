/**
 * @vitest-environment node
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

type StoreModule = typeof import('./rateLimitStore');

async function loadStore(options: {
  env?: Record<string, string>;
  query?: (sql: string, params?: unknown[]) => Promise<{ rows: unknown[] }>;
}): Promise<{
  store: StoreModule;
  poolCtor: ReturnType<typeof vi.fn>;
  query: ReturnType<typeof vi.fn>;
}> {
  vi.resetModules();
  for (const [name, value] of Object.entries(options.env ?? {})) {
    vi.stubEnv(name, value);
  }

  type QueryImpl = (sql: string, params?: unknown[]) => Promise<{ rows: unknown[] }>;
  const defaultQuery: QueryImpl = async sql => {
    if (sql.includes('INSERT INTO rate_limit_buckets')) {
      return { rows: [{ count: 3, reset_at_ms: 1_800_000_060_000 }] };
    }
    return { rows: [] };
  };
  const query = vi.fn(options.query ?? defaultQuery);
  const end = vi.fn(async () => undefined);
  const poolCtor = vi.fn(function MockPool() {
    return { query, end };
  });

  vi.doMock('pg', () => ({ Pool: poolCtor }));
  vi.doMock('@/utils/logger', () => ({
    createLogger: () => ({ debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn() }),
  }));

  const store = await import('./rateLimitStore');
  return { store, poolCtor, query };
}

describe('shared rate-limit store (Postgres)', () => {
  beforeEach(() => {
    vi.unstubAllEnvs();
    // Make the tests independent of whatever the developer's shell exports.
    for (const name of [
      'RATE_LIMIT_STORE',
      'RATE_LIMIT_POSTGRES_URL',
      'SUBMISSIONS_POSTGRES_URL',
      'DATABASE_URL',
      'POSTGRES_URL',
    ]) {
      vi.stubEnv(name, '');
    }
  });

  afterEach(async () => {
    try {
      const store = await import('./rateLimitStore');
      await store.resetRateLimitStoreForTests();
    } catch {
      // Ignore module-load errors in teardown.
    }
    vi.unstubAllEnvs();
  });

  it('returns null and opens no connection when no database is configured', async () => {
    const { store, poolCtor } = await loadStore({});

    expect(store.isSharedRateLimitStoreConfigured()).toBe(false);
    expect(await store.hitSharedBucket('1.2.3.4:newsletter', 60_000)).toBeNull();
    expect(poolCtor).not.toHaveBeenCalled();
  });

  it('returns null when RATE_LIMIT_STORE=memory, even with a database configured', async () => {
    const { store, poolCtor } = await loadStore({
      env: { DATABASE_URL: 'postgres://u:p@localhost:5432/db', RATE_LIMIT_STORE: 'memory' },
    });

    expect(await store.hitSharedBucket('1.2.3.4:newsletter', 60_000)).toBeNull();
    expect(poolCtor).not.toHaveBeenCalled();
  });

  it('counts the hit in Postgres and returns the shared bucket', async () => {
    const { store, poolCtor, query } = await loadStore({
      env: { DATABASE_URL: 'postgres://u:p@localhost:5432/db' },
    });

    const bucket = await store.hitSharedBucket('1.2.3.4:newsletter', 60_000);

    expect(bucket).toEqual({ count: 3, resetAt: 1_800_000_060_000 });
    expect(poolCtor).toHaveBeenCalledTimes(1);
    expect(query).toHaveBeenCalledWith(
      expect.stringContaining('CREATE UNLOGGED TABLE IF NOT EXISTS rate_limit_buckets')
    );

    const hit = query.mock.calls.find(([sql]) => String(sql).includes('INSERT INTO'));
    expect(hit?.[1]).toHaveLength(2);
    const [storedKey, windowMs] = hit?.[1] as [string, number];
    // The raw IP never reaches the database.
    expect(storedKey).toMatch(/^[0-9a-f]{64}$/);
    expect(storedKey).not.toContain('1.2.3.4');
    expect(windowMs).toBe(60_000);
  });

  it('creates the table once per instance', async () => {
    const { store, query } = await loadStore({
      env: { DATABASE_URL: 'postgres://u:p@localhost:5432/db' },
    });

    await store.hitSharedBucket('a', 60_000);
    await store.hitSharedBucket('b', 60_000);

    const schemaCalls = query.mock.calls.filter(([sql]) => String(sql).includes('CREATE'));
    expect(schemaCalls).toHaveLength(1);
  });

  it('returns null instead of throwing when the database fails', async () => {
    const { store } = await loadStore({
      env: { DATABASE_URL: 'postgres://u:p@localhost:5432/db' },
      query: async () => {
        throw new Error('connection timeout');
      },
    });

    await expect(store.hitSharedBucket('1.2.3.4:contact', 60_000)).resolves.toBeNull();
  });

  it('retries creating the table after a failed first attempt', async () => {
    let calls = 0;
    const { store } = await loadStore({
      env: { DATABASE_URL: 'postgres://u:p@localhost:5432/db' },
      query: async (sql: string) => {
        calls += 1;
        if (calls === 1) throw new Error('database waking up');
        if (sql.includes('INSERT INTO')) {
          return { rows: [{ count: '1', reset_at_ms: '1800000060000' }] };
        }
        return { rows: [] };
      },
    });

    expect(await store.hitSharedBucket('k', 60_000)).toBeNull();
    expect(await store.hitSharedBucket('k', 60_000)).toEqual({
      count: 1,
      resetAt: 1_800_000_060_000,
    });
  });
});
