import { expect, test } from '@playwright/test';

// The built site must run under its own Content-Security-Policy (#74): pages
// stay prerendered, and nothing the site ships may be blocked by the header.
const PAGES = [
  '/',
  '/bmi',
  '/tdee',
  '/calculators',
  '/blog',
  '/bmi?embed=1',
  '/api/embed/bmi',
  '/no-such-page',
];

test.describe('Content-Security-Policy', () => {
  for (const path of PAGES) {
    test(`${path} loads without CSP violations`, async ({ page }) => {
      await page.addInitScript(() => {
        const violations: string[] = [];
        (window as unknown as { __cspViolations: string[] }).__cspViolations = violations;
        document.addEventListener('securitypolicyviolation', event => {
          violations.push(`${event.violatedDirective} ${event.blockedURI}`);
        });
      });
      const consoleViolations: string[] = [];
      page.on('console', message => {
        if (/Content Security Policy/i.test(message.text())) {
          consoleViolations.push(message.text());
        }
      });

      const response = await page.goto(path, { waitUntil: 'load' });
      const csp = response?.headers()['content-security-policy'] ?? '';
      expect(csp).toContain("script-src-attr 'none'");
      expect(csp).toContain("object-src 'none'");

      // Let hydration and any lazily loaded chunks run.
      await page.waitForLoadState('networkidle');

      const violations = await page.evaluate(
        () => (window as unknown as { __cspViolations: string[] }).__cspViolations
      );
      expect(violations).toEqual([]);
      expect(consoleViolations).toEqual([]);
    });
  }

  test('applies saved preferences from a plain inline script', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('dark-mode-preferences:v1', JSON.stringify({ darkMode: true }));
      localStorage.setItem(
        'unit-system-preferences:v1',
        JSON.stringify({ unitSystem: 'imperial' })
      );
    });

    // next/script's beforeInteractive would queue it in self.__next_s and run
    // it only once Next's bundle has loaded, after first paint.
    const response = await page.goto('/bmi', { waitUntil: 'domcontentloaded' });
    expect(await response?.text()).not.toContain('self.__next_s');

    const html = page.locator('html');
    await expect(html).toHaveClass(/\bdark\b/);
    await expect(html).toHaveAttribute('data-units', 'imperial');
  });
});
