import { test, expect, type Page } from '@playwright/test';

async function gotoPath(page: Page, path: string): Promise<void> {
  await page.goto(path, { waitUntil: 'domcontentloaded', timeout: 45_000 });
}

test.describe('Calculators Index', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    testInfo.setTimeout(90_000);
    await gotoPath(page, '/calculators');
  });

  test('page renders the calculator index heading', async ({ page }) => {
    await expect(page.getByRole('heading', { name: /All \d+ Calculators/ })).toBeVisible();
  });

  test('page groups the calculators under hub links', async ({ page }) => {
    const hubLinks = page.locator('main h2 a[href^="/calculators/"]');
    await expect(hubLinks.first()).toBeVisible();
    expect(await hubLinks.count()).toBeGreaterThan(1);
    await expect(
      page.locator('main').getByRole('link', { name: 'BMI Calculator' })
    ).toHaveAttribute('href', '/bmi');
  });

  test('clicking a hub link navigates to that hub page', async ({ page }) => {
    const firstCard = page.locator('a[href^="/calculators/"]').first();
    const href = await firstCard.getAttribute('href');
    await firstCard.click();

    await expect(page).not.toHaveURL('/calculators');

    if (href) {
      await expect.poll(() => new URL(page.url()).pathname).toBe(href);
    }
  });

  test('/bmi is reachable and functional', async ({ page }) => {
    await gotoPath(page, '/bmi');
    await expect(page.getByRole('heading', { name: /BMI Calculator/i })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Calculate', exact: true })).toBeVisible();
  });

  test('/tdee is reachable and functional', async ({ page }) => {
    await gotoPath(page, '/tdee');
    await expect(page.getByRole('heading', { name: /TDEE Calculator/i })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Calculate', exact: true })).toBeVisible();
  });

  test('/body-fat is reachable and functional', async ({ page }) => {
    await gotoPath(page, '/body-fat');
    await expect(page.getByRole('heading', { name: /Body Fat Calculator/i })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Calculate', exact: true })).toBeVisible();
  });
});
