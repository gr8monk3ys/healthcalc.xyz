/**
 * @vitest-environment node
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { proxy } from './proxy';

function makeRequest(url: string, headers: Record<string, string> = {}): NextRequest {
  return new NextRequest(url, { headers: new Headers(headers) });
}

describe('proxy', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe('canonical host redirects', () => {
    it('301-redirects the legacy domain to the canonical host', () => {
      vi.stubEnv('NEXT_PUBLIC_CANONICAL_HOST', 'www.healthcalc.xyz');
      const response = proxy(makeRequest('https://heathcheck.info/bmi'));

      expect(response.status).toBe(301);
      expect(response.headers.get('location')).toBe('https://www.healthcalc.xyz/bmi');
    });

    it('308-redirects apex to the canonical www host', () => {
      vi.stubEnv('NEXT_PUBLIC_CANONICAL_HOST', 'www.healthcalc.xyz');
      const response = proxy(makeRequest('https://healthcalc.xyz/tdee'));

      expect(response.status).toBe(308);
      expect(response.headers.get('location')).toBe('https://www.healthcalc.xyz/tdee');
    });

    it('301-redirects the legacy www host too, keeping path and query', () => {
      vi.stubEnv('NEXT_PUBLIC_CANONICAL_HOST', 'www.healthcalc.xyz');
      const response = proxy(makeRequest('http://www.heathcheck.info/tdee?unit=metric'));

      expect(response.status).toBe(301);
      expect(response.headers.get('location')).toBe('https://www.healthcalc.xyz/tdee?unit=metric');
    });

    it('does not redirect localhost or unrelated hosts', () => {
      vi.stubEnv('NEXT_PUBLIC_CANONICAL_HOST', 'www.healthcalc.xyz');

      expect(proxy(makeRequest('http://localhost:3000/bmi')).status).toBe(200);
      expect(proxy(makeRequest('https://example.com/bmi')).status).toBe(200);
    });

    it('does not redirect the apex when no canonical host is configured', () => {
      vi.stubEnv('NEXT_PUBLIC_CANONICAL_HOST', '');
      const response = proxy(makeRequest('https://healthcalc.xyz/bmi'));

      expect(response.status).toBe(200);
    });

    it('does not redirect vercel preview hosts', () => {
      vi.stubEnv('NEXT_PUBLIC_CANONICAL_HOST', 'www.healthcalc.xyz');
      const response = proxy(makeRequest('https://preview-abc.vercel.app/bmi'));

      expect(response.status).toBe(200);
    });
  });

  describe('trailing slash removal', () => {
    it('301-redirects paths with a trailing slash', () => {
      const response = proxy(makeRequest('https://www.healthcalc.xyz/bmi/'));

      expect(response.status).toBe(301);
      expect(new URL(response.headers.get('location') ?? '').pathname).toBe('/bmi');
    });

    it('resolves repeated trailing slashes in a single hop', () => {
      const response = proxy(makeRequest('https://www.healthcalc.xyz/bmi//'));

      expect(response.status).toBe(301);
      expect(new URL(response.headers.get('location') ?? '').pathname).toBe('/bmi');
    });

    it('preserves query parameters when stripping the trailing slash', () => {
      const response = proxy(makeRequest('https://www.healthcalc.xyz/bmi/?embed=1'));

      const location = new URL(response.headers.get('location') ?? '');
      expect(location.pathname).toBe('/bmi');
      expect(location.searchParams.get('embed')).toBe('1');
    });

    it('does not redirect the root path', () => {
      const response = proxy(makeRequest('https://www.healthcalc.xyz/'));

      expect(response.status).toBe(200);
    });
  });

  describe('locale routing', () => {
    it('308-redirects explicit default-locale prefix to the unprefixed path', () => {
      const response = proxy(makeRequest('https://www.healthcalc.xyz/en/bmi'));

      expect(response.status).toBe(308);
      expect(new URL(response.headers.get('location') ?? '').pathname).toBe('/bmi');
    });

    it('302-redirects non-default locales to English until translations ship', () => {
      const response = proxy(makeRequest('https://www.healthcalc.xyz/es/bmi'));

      expect(response.status).toBe(302);
      expect(new URL(response.headers.get('location') ?? '').pathname).toBe('/bmi');
    });

    it('pins the English locale cookie on locale redirects', () => {
      for (const path of ['/en/bmi', '/es/bmi']) {
        const cookie = proxy(makeRequest(`https://www.healthcalc.xyz${path}`)).cookies.get(
          'hc_locale'
        );
        expect(cookie?.value, path).toBe('en');
        expect(cookie?.path, path).toBe('/');
      }
    });

    it('serves unprefixed paths without redirecting', () => {
      const response = proxy(makeRequest('https://www.healthcalc.xyz/bmi'));

      expect(response.status).toBe(200);
      expect(response.headers.get('x-middleware-request-x-hc-locale')).toBe('en');
    });

    it('serves API routes, auth routes and look-alike prefixes without a locale redirect', () => {
      for (const path of ['/api/health', '/sign-in', '/es-not-a-locale']) {
        const response = proxy(makeRequest(`https://www.healthcalc.xyz${path}`));
        expect(response.status, path).toBe(200);
        expect(response.headers.get('x-middleware-request-x-hc-locale'), path).toBe('en');
      }
    });
  });

  describe('security headers', () => {
    it('sets the full security header set on normal pages', () => {
      const response = proxy(makeRequest('https://www.healthcalc.xyz/bmi'));

      expect(response.headers.get('X-Frame-Options')).toBe('DENY');
      expect(response.headers.get('X-Content-Type-Options')).toBe('nosniff');
      expect(response.headers.get('Referrer-Policy')).toBe('strict-origin');
      expect(response.headers.get('Permissions-Policy')).toContain('camera=()');
      const csp = response.headers.get('Content-Security-Policy') ?? '';
      expect(csp).toContain("default-src 'self'");
      expect(csp).toContain("frame-ancestors 'self'");
      expect(csp).toContain("object-src 'none'");
      expect(csp).toContain("base-uri 'self'");
      expect(csp).toContain("form-action 'self'");
    });

    it('blocks inline event handlers and eval while pages stay static (#74)', () => {
      const csp =
        proxy(makeRequest('https://www.healthcalc.xyz/bmi')).headers.get(
          'Content-Security-Policy'
        ) ?? '';

      expect(csp).toContain("script-src-attr 'none'");
      expect(csp).not.toContain("'unsafe-eval'");
    });

    it('allows eval only in development, for React dev tooling', () => {
      vi.stubEnv('NODE_ENV', 'development');
      const csp =
        proxy(makeRequest('https://www.healthcalc.xyz/bmi')).headers.get(
          'Content-Security-Policy'
        ) ?? '';

      expect(csp).toMatch(/script-src [^;]*'unsafe-eval'/);
    });

    it('allows the Google hosts AdSense creatives and consent messages load from', () => {
      const csp =
        proxy(makeRequest('https://www.healthcalc.xyz/bmi')).headers.get(
          'Content-Security-Policy'
        ) ?? '';
      const sources = (directive: string) =>
        csp
          .split('; ')
          .find(entry => entry.startsWith(`${directive} `))
          ?.split(' ') ?? [];

      expect(sources('script-src')).toEqual(
        expect.arrayContaining([
          'https://tpc.googlesyndication.com',
          'https://fundingchoicesmessages.google.com',
        ])
      );
      expect(sources('frame-src')).toEqual(
        expect.arrayContaining([
          'https://*.safeframe.googlesyndication.com',
          'https://tpc.googlesyndication.com',
          'https://fundingchoicesmessages.google.com',
        ])
      );
      expect(sources('connect-src')).toContain('https://fundingchoicesmessages.google.com');
    });

    it('sets security headers on redirects too', () => {
      const response = proxy(makeRequest('https://www.healthcalc.xyz/es/bmi'));

      expect(response.status).toBe(302);
      expect(response.headers.get('X-Frame-Options')).toBe('DENY');
      expect(response.headers.get('Content-Security-Policy')).toBeTruthy();
    });

    it('allows framing for the embed API', () => {
      const response = proxy(makeRequest('https://www.healthcalc.xyz/api/embed/bmi'));

      expect(response.headers.get('X-Frame-Options')).toBeNull();
      const csp = response.headers.get('Content-Security-Policy') ?? '';
      expect(csp).not.toContain("frame-ancestors 'self';");
    });

    it('allows framing for calculator pages requested with ?embed=1', () => {
      const response = proxy(makeRequest('https://www.healthcalc.xyz/bmi?embed=1'));

      expect(response.headers.get('X-Frame-Options')).toBeNull();
    });

    it('keeps frame protection for non-calculator pages even with ?embed=1', () => {
      const response = proxy(makeRequest('https://www.healthcalc.xyz/about?embed=1'));

      expect(response.headers.get('X-Frame-Options')).toBe('DENY');
    });

    it('honors EMBED_FRAME_ANCESTORS for embeddable routes', () => {
      vi.stubEnv('EMBED_FRAME_ANCESTORS', 'https://partner.example');
      const response = proxy(makeRequest('https://www.healthcalc.xyz/api/embed/bmi'));

      const csp = response.headers.get('Content-Security-Policy') ?? '';
      expect(csp).toContain('frame-ancestors https://partner.example');
    });
  });
});
