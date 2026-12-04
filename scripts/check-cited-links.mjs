// Fails when a URL cited in a blog post redirects to a different path: publishers
// retire pages by redirecting to a generic one, which still answers 200.
// Needs the network, so it runs as its own CI job and not inside the test suite.
//
//   node scripts/check-cited-links.mjs <content.tsx> [...]
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export const citedUrls = source => [...new Set(source.match(/https?:\/\/[^'"`\s<>)]+/g) ?? [])];

// Not citations: DOI resolvers (redirecting is their job), schema identifiers,
// this site's own canonical URLs and shop links.
const NOT_CITATIONS = /(^|\.)(doi\.org|schema\.org|w3\.org|healthcalc\.xyz|amazon\.com)$/;

export const isCitation = url => !NOT_CITATIONS.test(new URL(url).hostname);

const path = url => new URL(url).pathname.replace(/\/+$/, '');

/** Follows redirects and returns the URL that finally answers. */
export async function finalUrl(url, fetchImpl = fetch) {
  let current = url;
  for (let hop = 0; hop < 10; hop++) {
    const res = await fetchImpl(current, {
      redirect: 'manual',
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; link-check)' },
      signal: AbortSignal.timeout(20_000),
    });
    const location = res.headers.get('location');
    if (res.status < 300 || res.status >= 400 || !location) return current;
    current = new URL(location, current).href;
  }
  return current;
}

export const movedTo = (url, final) => (path(url) === path(final) ? null : final);

async function main(files) {
  let failures = 0;
  for (const file of files) {
    for (const url of citedUrls(readFileSync(file, 'utf8')).filter(isCitation)) {
      try {
        const moved = movedTo(url, await finalUrl(url));
        if (!moved) continue;
        failures++;
        console.error(
          `${file}: ${url}\n  redirects to ${moved}\n  Open the source and cite the URL of the page that holds it, not one that redirects.`
        );
      } catch (error) {
        console.warn(`${file}: could not check ${url} (${error.message})`);
      }
    }
  }
  console.log(`cited links: ${failures} redirect to a different path (${files.length} files)`);
  if (failures) process.exitCode = 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  await main(process.argv.slice(2));
}
