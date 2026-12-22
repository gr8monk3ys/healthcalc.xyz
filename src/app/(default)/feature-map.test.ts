import { globSync, readFileSync } from 'node:fs';
import path from 'node:path';

import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';

import { GET } from './api/embed/[calculator]/route';

const map = readFileSync(path.resolve('docs/feature-map.md'), 'utf8');
const routes = globSync('**/page.tsx', { cwd: path.resolve('src/app/(default)') }).map(
  file => `/${path.dirname(file).replace(/^\.$/, '')}`
);

describe('docs/feature-map.md', () => {
  it('lists every page without a dynamic segment', () => {
    const pages = routes.filter(route => !route.includes('['));
    expect(pages.length).toBeGreaterThan(50);
    // Guides are listed by name in the /learn row.
    const missing = pages.filter(
      route => !map.includes(`\`${route}\``) && !map.includes(route.replace('/learn/', ' ').trim())
    );
    expect(missing, 'add a row to docs/feature-map.md for each of these pages').toEqual([]);
  });

  it('names exactly the calculators the embed route serves', async () => {
    const row = map.split('\n').find(line => line.startsWith('| Embed a calculator'));
    const named = [...(row?.matchAll(/`([a-z0-9-]+)`/g) ?? [])].map(match => match[1]);
    const served: string[] = [];
    for (const route of routes) {
      const calculator = route.slice(1);
      if (calculator.includes('/') || calculator.includes('[')) continue;
      const response = await GET(new NextRequest(`http://localhost/api/embed/${calculator}`), {
        params: Promise.resolve({ calculator }),
      });
      if (response.status === 200) served.push(calculator);
    }
    expect(
      named.sort(),
      'fix the "Embed a calculator" row to match src/app/(default)/api/embed'
    ).toEqual(served.sort());
  });
});
