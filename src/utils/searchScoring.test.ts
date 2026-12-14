import { describe, it, expect } from 'vitest';
import type { SearchIndex, SearchIndexEntry } from '@/lib/searchIndex';
import { scoreSearchResults } from '@/utils/searchScoring';

function entry(overrides: Partial<SearchIndexEntry> & { title: string }): SearchIndexEntry {
  return { description: '', url: '/x', type: 'page', ...overrides };
}

function ranked(index: SearchIndex, query: string, max = 10) {
  return scoreSearchResults(index, query, max).map(r => [r.url, r.score]);
}

describe('scoreSearchResults', () => {
  it('scores exact and prefix title matches alike, and above a substring match', () => {
    const index: SearchIndex = {
      sub: entry({ title: 'Advanced BMI Guide', url: '/sub' }),
      prefix: entry({ title: 'BMI Guide', url: '/prefix' }),
      exact: entry({ title: 'bmi', url: '/exact' }),
    };
    expect(ranked(index, 'bmi')).toEqual([
      ['/prefix', 25],
      ['/exact', 25],
      ['/sub', 10],
    ]);
  });

  it('scores each field with its own weight', () => {
    const index: SearchIndex = {
      title: entry({ title: 'zed', url: '/a' }),
      description: entry({ title: 'n', description: 'zed', url: '/b' }),
      tag: entry({ title: 'n', tags: ['big zed'], url: '/c' }),
      exactTag: entry({ title: 'n', tags: ['zed'], url: '/d' }),
      category: entry({ title: 'n', category: 'Zed', url: '/e' }),
      url: entry({ title: 'n', url: '/zed' }),
      content: entry({ title: 'n', content: 'zed zed zed', url: '/g' }),
    };
    expect(ranked(index, 'zed')).toEqual([
      ['/a', 25],
      ['/d', 13],
      ['/c', 8],
      ['/e', 7],
      ['/b', 5],
      ['/zed', 3],
      ['/g', 1.5],
    ]);
  });

  it('adds up every term of a multi-word query', () => {
    const index: SearchIndex = {
      both: entry({ title: 'Body Fat Guide', url: '/both' }),
      one: entry({ title: 'Body Guide', url: '/one' }),
    };
    expect(ranked(index, '  Body   FAT ')).toEqual([
      ['/both', 35],
      ['/one', 25],
    ]);
  });

  it('boosts calculators by 1.2 over equal-scoring other types', () => {
    const index: SearchIndex = {
      article: entry({ title: 'tdee', type: 'article', url: '/article' }),
      calculator: entry({ title: 'tdee', type: 'calculator', url: '/calculator' }),
    };
    expect(ranked(index, 'tdee')).toEqual([
      ['/calculator', 30],
      ['/article', 25],
    ]);
  });

  it('keeps index order for tied scores', () => {
    const index: SearchIndex = {
      first: entry({ title: 'a tie', url: '/first' }),
      second: entry({ title: 'a tie', url: '/second' }),
      third: entry({ title: 'a tie', url: '/third' }),
    };
    expect(ranked(index, 'tie').map(([url]) => url)).toEqual(['/first', '/second', '/third']);
  });

  it('drops entries with no match and honours maxResults', () => {
    const index: SearchIndex = {
      hit1: entry({ title: 'protein', url: '/1' }),
      hit2: entry({ title: 'protein', url: '/2' }),
      miss: entry({ title: 'water', url: '/3' }),
    };
    expect(ranked(index, 'protein', 1)).toEqual([['/1', 25]]);
    expect(ranked(index, 'zzz')).toEqual([]);
  });

  it('matches every entry for an empty query', () => {
    const index: SearchIndex = {
      a: entry({ title: 'alpha', url: '/a' }),
      b: entry({ title: 'beta', url: '/b', type: 'calculator' }),
    };
    expect(ranked(index, '').map(([url]) => url)).toEqual(['/b', '/a']);
  });

  it('carries the entry fields through to the result', () => {
    const index: SearchIndex = {
      bmi: {
        title: 'BMI',
        description: 'd',
        url: '/bmi',
        type: 'calculator',
        category: 'c',
        tags: ['t'],
        content: 'long text',
      },
    };
    expect(scoreSearchResults(index, 'bmi', 5)[0]).toEqual({
      title: 'BMI',
      description: 'd',
      url: '/bmi',
      type: 'calculator',
      category: 'c',
      tags: ['t'],
      score: expect.any(Number),
    });
  });
});
