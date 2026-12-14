import { describe, it, expect } from 'vitest';
import { supportedLocales } from '@/i18n/config';
import { formatResultsSummary, getSearchStrings } from '@/i18n/search';

const EXPECTED = {
  en: {
    placeholder: 'Search calculators, articles…',
    found1: 'Found 1 result for "q"',
    found2: 'Found 2 results for "q"',
    none: 'No results found for "q"',
    popular: 'Popular Calculators',
    types: ['calculator', 'article', 'page'],
  },
  es: {
    placeholder: 'Buscar calculadoras, artículos…',
    found1: 'Se encontraron 1 resultado para "q"',
    found2: 'Se encontraron 2 resultados para "q"',
    none: 'No se encontraron resultados para "q"',
    popular: 'Calculadoras populares',
    types: ['calculadora', 'artículo', 'página'],
  },
  fr: {
    placeholder: 'Rechercher des calculateurs, articles…',
    found1: 'Nous avons trouvé 1 résultat pour « q »',
    found2: 'Nous avons trouvé 2 résultats pour « q »',
    none: 'Aucun résultat pour « q »',
    popular: 'Calculateurs populaires',
    types: ['calculateur', 'article', 'page'],
  },
  de: {
    placeholder: 'Rechner, Artikel suchen…',
    found1: '1 Ergebnis für „q“ gefunden',
    found2: '2 Ergebnisse für „q“ gefunden',
    none: 'Keine Ergebnisse für „q“',
    popular: 'Beliebte Rechner',
    types: ['rechner', 'artikel', 'seite'],
  },
  pt: {
    placeholder: 'Buscar calculadoras, artigos…',
    found1: 'Encontramos 1 resultado para "q"',
    found2: 'Encontramos 2 resultados para "q"',
    none: 'Nenhum resultado para "q"',
    popular: 'Calculadoras populares',
    types: ['calculadora', 'artigo', 'página'],
  },
  zh: {
    placeholder: '搜索计算器、文章…',
    found1: '为“q”找到 1 条结果',
    found2: '为“q”找到 2 条结果',
    none: '未找到与“q”相关的结果',
    popular: '热门计算器',
    types: ['计算器', '文章', '页面'],
  },
} as const;

describe('search strings', () => {
  it('covers every supported locale', () => {
    expect(Object.keys(EXPECTED).sort()).toEqual([...supportedLocales].sort());
  });

  it.each(supportedLocales)('%s matches the pinned copy', locale => {
    const expected = EXPECTED[locale];
    const strings = getSearchStrings(locale);
    expect(strings.inputPlaceholder).toBe(expected.placeholder);
    expect(strings.popularTitle).toBe(expected.popular);
    expect([
      strings.typeLabels.calculator,
      strings.typeLabels.article,
      strings.typeLabels.page,
    ]).toEqual(expected.types);
    expect(strings.popularCalculators.map(c => c.href)).toEqual(['/bmi', '/body-fat', '/tdee']);
    expect(formatResultsSummary(locale, 1, 'q')).toBe(expected.found1);
    expect(formatResultsSummary(locale, 2, 'q')).toBe(expected.found2);
    expect(formatResultsSummary(locale, 0, 'q')).toBe(expected.none);
  });

  it.each(supportedLocales)('%s has no empty label', locale => {
    const {
      summaryFound,
      summaryNone,
      noResultsPanelBody,
      popularCalculators,
      typeLabels,
      ...text
    } = getSearchStrings(locale);
    for (const value of [
      ...Object.values(text),
      ...Object.values(typeLabels),
      ...popularCalculators.map(c => c.label),
      summaryFound(3, 'q'),
      summaryNone('q'),
      noResultsPanelBody('q'),
    ]) {
      expect(value.length).toBeGreaterThan(0);
    }
  });
});
