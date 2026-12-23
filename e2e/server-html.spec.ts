import { test, expect } from '@playwright/test';

/**
 * Every page must carry its content inside <main> in the HTML the server
 * sends. A Suspense boundary around a page (loading.tsx, <Suspense>, or
 * next/dynamic with a `loading` option) ships its fallback there instead and
 * hides the real page at the end of the document until a script moves it.
 */
test('sitemap pages have their content in the server HTML', async ({ request }) => {
  test.setTimeout(600_000);

  const sitemap = await (await request.get('/sitemap.xml')).text();
  const paths = (sitemap.match(/(?<=<loc>)[^<]+/g) ?? []).map(url => new URL(url).pathname);
  expect(paths.length).toBeGreaterThan(100);

  const pending = [...paths, '/dashboard', '/report'];
  const broken: string[] = [];
  const checkNext = async () => {
    for (let path = pending.shift(); path; path = pending.shift()) {
      const html = await (await request.get(path)).text();
      const main = html.match(/<main\b[\s\S]*?<\/main>/)?.[0] ?? '';
      if (!/<h1\b/.test(main) || /<div hidden="" id="S:/.test(html)) broken.push(path);
    }
  };
  await Promise.all(Array.from({ length: 8 }, checkNext));

  expect(
    broken,
    'These pages hide their content behind a page-level Suspense boundary. Remove the loading.tsx, <Suspense>, or `loading` option around the page content.'
  ).toEqual([]);
});

test('an unknown blog post is a 404', async ({ request }) => {
  expect((await request.get('/blog/no-such-post')).status()).toBe(404);
});
