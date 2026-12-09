import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { NextRequest } from 'next/server';

describe('rateLimit', () => {
  let rateLimit: typeof import('./rateLimit').rateLimit;
  let hitSharedBucket: ReturnType<typeof vi.fn>;

  function makeRequest(ip?: string): NextRequest {
    const headers: Record<string, string> = {};
    if (ip) {
      headers['x-forwarded-for'] = ip;
    }
    return new NextRequest('http://localhost/api/test', {
      method: 'POST',
      headers: new Headers(headers),
    });
  }

  beforeEach(async () => {
    vi.useFakeTimers();
    vi.resetModules();
    // No shared store by default: these tests pin the in-memory fallback.
    hitSharedBucket = vi.fn(async () => null);
    vi.doMock('@/lib/db/rateLimitStore', () => ({ hitSharedBucket }));
    const mod = await import('./rateLimit');
    rateLimit = mod.rateLimit;
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should allow first request with correct remaining count', async () => {
    const result = await rateLimit(makeRequest('1.2.3.4'));
    expect(result.success).toBe(true);
    expect(result.remaining).toBe(9);
  });

  it('should allow requests within the limit', async () => {
    for (let i = 0; i < 10; i++) {
      const result = await rateLimit(makeRequest('1.2.3.4'));
      expect(result.success).toBe(true);
      expect(result.remaining).toBe(9 - i);
    }
  });

  it('should reject request exceeding the limit', async () => {
    for (let i = 0; i < 10; i++) {
      await rateLimit(makeRequest('1.2.3.4'));
    }
    const result = await rateLimit(makeRequest('1.2.3.4'));
    expect(result.success).toBe(false);
    expect(result.remaining).toBe(0);
  });

  it('should include standard rate limit headers', async () => {
    const result = await rateLimit(makeRequest('1.2.3.4'));
    expect(result.headers['X-RateLimit-Limit']).toBe('10');
    expect(result.headers['X-RateLimit-Remaining']).toBe('9');
    expect(result.headers['X-RateLimit-Reset']).toBeDefined();
  });

  it('should include Retry-After header when rate limited', async () => {
    for (let i = 0; i < 10; i++) {
      await rateLimit(makeRequest('1.2.3.4'));
    }
    const result = await rateLimit(makeRequest('1.2.3.4'));
    expect(result.headers['Retry-After']).toBeDefined();
    expect(Number(result.headers['Retry-After'])).toBeGreaterThan(0);
  });

  it('should use custom limit and windowMs', async () => {
    const opts = { limit: 3, windowMs: 30_000 };
    for (let i = 0; i < 3; i++) {
      expect((await rateLimit(makeRequest('1.2.3.4'), opts)).success).toBe(true);
    }
    expect((await rateLimit(makeRequest('1.2.3.4'), opts)).success).toBe(false);
  });

  it('should track different routeKeys independently', async () => {
    for (let i = 0; i < 3; i++) {
      await rateLimit(makeRequest('1.2.3.4'), { limit: 3, routeKey: 'newsletter' });
    }
    expect(
      (await rateLimit(makeRequest('1.2.3.4'), { limit: 3, routeKey: 'newsletter' })).success
    ).toBe(false);

    // Contact route should still work for the same IP
    expect(
      (await rateLimit(makeRequest('1.2.3.4'), { limit: 3, routeKey: 'contact' })).success
    ).toBe(true);
  });

  it('should track different IPs independently', async () => {
    const opts = { limit: 2 };
    for (let i = 0; i < 2; i++) {
      await rateLimit(makeRequest('10.0.0.1'), opts);
    }
    expect((await rateLimit(makeRequest('10.0.0.1'), opts)).success).toBe(false);
    expect((await rateLimit(makeRequest('10.0.0.2'), opts)).success).toBe(true);
  });

  it('should reset after window expires', async () => {
    const opts = { limit: 2, windowMs: 60_000 };
    for (let i = 0; i < 2; i++) {
      await rateLimit(makeRequest('1.2.3.4'), opts);
    }
    expect((await rateLimit(makeRequest('1.2.3.4'), opts)).success).toBe(false);

    vi.advanceTimersByTime(61_000);
    expect((await rateLimit(makeRequest('1.2.3.4'), opts)).success).toBe(true);
  });

  it('gives a repeat violator a fresh window of the SAME base length', async () => {
    // The removed exponential-backoff branch was unreachable: `cleanupExpired()`
    // deleted the expired entry -- and its `violations` counter -- before the
    // lookup that would have read it, so the multiplier was always 1. This pins
    // the behaviour that actually shipped, so nobody reintroduces the branch
    // believing it did something.
    const opts = { limit: 2, windowMs: 60_000 };
    for (let i = 0; i < 10; i++) {
      await rateLimit(makeRequest('1.2.3.4'), opts);
    }

    vi.advanceTimersByTime(61_000);

    const first = await rateLimit(makeRequest('1.2.3.4'), opts);
    expect(first.success).toBe(true);

    const windowLenMs = Number(first.headers['X-RateLimit-Reset']) * 1000 - Date.now();
    // A working 8x backoff would have made this 480_000.
    expect(windowLenMs).toBeGreaterThan(59_000);
    expect(windowLenMs).toBeLessThan(61_000);
  });

  it('keys on the right-most x-forwarded-for hop, not the caller-supplied left-most', async () => {
    // Every request in this suite sets a single-value `x-forwarded-for`, which
    // cannot tell the two ends of the list apart. A multi-hop value can:
    // 'evil, 1.2.3.4' must resolve to 1.2.3.4 -- the hop our own edge appended --
    // so a caller that rotates the left-most entry stays in ONE bucket instead of
    // minting a fresh one per request.
    const opts = { limit: 2, routeKey: 'xff-hop' };

    expect((await rateLimit(makeRequest('1.2.3.4'), opts)).success).toBe(true);
    expect((await rateLimit(makeRequest('evil, 1.2.3.4'), opts)).success).toBe(true);

    // Third request from the same real hop, however the caller dresses it up.
    expect((await rateLimit(makeRequest('203.0.113.99, 1.2.3.4'), opts)).success).toBe(false);
    expect((await rateLimit(makeRequest('1.2.3.4'), opts)).success).toBe(false);

    // A different right-most hop is still a different bucket.
    expect((await rateLimit(makeRequest('1.2.3.4, 5.6.7.8'), opts)).success).toBe(true);
  });

  it('should fall back to unknown when no IP info available', async () => {
    const req = new NextRequest('http://localhost/api/test', {
      method: 'POST',
    });
    const result = await rateLimit(req);
    expect(result.success).toBe(true);
  });

  describe('with a shared store', () => {
    it('uses the shared count, so hits on other instances count too', async () => {
      const resetAt = Date.now() + 30_000;
      hitSharedBucket.mockResolvedValue({ count: 11, resetAt });

      // First hit on THIS instance, but the shared bucket is already over the limit.
      const result = await rateLimit(makeRequest('1.2.3.4'), { routeKey: 'newsletter' });

      expect(hitSharedBucket).toHaveBeenCalledWith('1.2.3.4:newsletter', 60_000);
      expect(result.success).toBe(false);
      expect(result.remaining).toBe(0);
      expect(result.headers['X-RateLimit-Reset']).toBe(String(Math.ceil(resetAt / 1000)));
      expect(result.headers['Retry-After']).toBe('30');
    });

    it('allows the request when the shared count is under the limit', async () => {
      hitSharedBucket.mockResolvedValue({ count: 4, resetAt: Date.now() + 60_000 });

      const result = await rateLimit(makeRequest('1.2.3.4'));

      expect(result.success).toBe(true);
      expect(result.remaining).toBe(6);
    });

    it('falls back to the in-memory count while the shared store is unreachable', async () => {
      const opts = { limit: 2, routeKey: 'outage' };
      hitSharedBucket.mockResolvedValue({ count: 1, resetAt: Date.now() + 60_000 });
      expect((await rateLimit(makeRequest('1.2.3.4'), opts)).success).toBe(true);

      // Store goes down: the local counter has still been counting every hit.
      hitSharedBucket.mockResolvedValue(null);
      expect((await rateLimit(makeRequest('1.2.3.4'), opts)).success).toBe(true);
      expect((await rateLimit(makeRequest('1.2.3.4'), opts)).success).toBe(false);
    });
  });
});
