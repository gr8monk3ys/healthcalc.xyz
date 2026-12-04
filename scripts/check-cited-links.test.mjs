import { describe, expect, it } from 'vitest';
import { citedUrls, finalUrl, isCitation, movedTo } from './check-cited-links.mjs';

const respond = routes => async url => {
  const location = routes[url];
  return new Response(null, {
    status: location ? 302 : 200,
    headers: location ? { location } : {},
  });
};

describe('check-cited-links', () => {
  it('extracts each cited URL once', () => {
    const source = `a: 'https://a.test/x', href="https://a.test/x" b: "https://b.test/y/"`;
    expect(citedUrls(source)).toEqual(['https://a.test/x', 'https://b.test/y/']);
  });

  it('skips URLs that are not citations', () => {
    expect(isCitation('https://doi.org/10.1000/x')).toBe(false);
    expect(isCitation('https://www.healthcalc.xyz/blog/x')).toBe(false);
    expect(isCitation('https://www.acog.org/clinical/x')).toBe(true);
  });

  it('flags a redirect to a different path', async () => {
    const url = 'https://a.test/clinical/opinion-462';
    const final = await finalUrl(url, respond({ [url]: '/clinical/' }));
    expect(movedTo(url, final)).toBe('https://a.test/clinical/');
  });

  it('accepts a direct answer and a trailing-slash redirect', async () => {
    const url = 'https://a.test/page';
    expect(movedTo(url, await finalUrl(url, respond({})))).toBeNull();
    const final = await finalUrl(url, respond({ [url]: `${url}/` }));
    expect(movedTo(url, final)).toBeNull();
  });
});
