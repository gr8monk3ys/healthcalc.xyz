import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// Nothing on this site collects ratings, so a star or score on a page is made up.
const RATINGS = [/[★☆]/, /&#973[34];/, /out of 5(?: stars)?\b/i];

function pageFiles(dir: string): string[] {
  return readdirSync(dir).flatMap(name => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return pageFiles(path);
    return /\.tsx$/.test(name) && !/\.test\.tsx$/.test(name) ? [path] : [];
  });
}

describe('page copy', () => {
  it('states no star ratings', () => {
    const offenders = pageFiles(__dirname).flatMap(path => {
      const source = readFileSync(path, 'utf8');
      return RATINGS.filter(claim => claim.test(source)).map(claim => `${path}: ${claim}`);
    });

    expect(offenders).toEqual([]);
  });
});
