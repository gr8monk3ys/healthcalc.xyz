import directives from './contentSecurityPolicy.json';

/**
 * The site's Content-Security-Policy, shared by `src/proxy.ts` (pages and API
 * routes) and `next.config.js` (everything the proxy skips, such as
 * `/offline.html`). The directives live in `contentSecurityPolicy.json` so the
 * CommonJS config can read the same list.
 *
 * Why `script-src` still has 'unsafe-inline' (#74): every App Router page
 * carries inline `self.__next_f.push(...)` scripts with that page's RSC
 * payload. Allowing them without 'unsafe-inline' takes a per-request nonce,
 * which makes every page render on demand instead of being served prerendered,
 * or a hash of each page's own payload, which a header shared by all pages
 * cannot carry. The pages stay static, so the policy limits what an injected
 * script could do instead:
 * - `script-src-attr 'none'` blocks inline event handlers (`onerror=`,
 *   `onclick=`), the usual way markup injection runs script. Neither React nor
 *   Google's tags use them.
 * - scripts load only from this origin and the hosts GA4, AdSense, its consent
 *   message and Vercel Analytics serve them from; 'unsafe-eval' is development
 *   only (React's dev build needs it).
 * - `object-src 'none'`, `base-uri 'self'`, `form-action 'self'` and
 *   `frame-ancestors` close plugin, base-tag, form-hijack and clickjacking
 *   routes.
 */
export function buildContentSecurityPolicy({
  frameAncestors = "'self'",
  development = false,
}: { frameAncestors?: string; development?: boolean } = {}): string {
  return Object.entries(directives)
    .map(([directive, sources]) => {
      if (directive === 'frame-ancestors') return `${directive} ${frameAncestors}`;
      if (directive === 'script-src' && development) {
        return `${directive} ${[...sources, "'unsafe-eval'"].join(' ')}`;
      }
      return `${directive} ${sources.join(' ')}`;
    })
    .join('; ');
}
