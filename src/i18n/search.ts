import type { SupportedLocale } from '@/i18n/config';

export type SearchResultType = 'calculator' | 'article' | 'page';

export type SearchStrings = {
  inputPlaceholder: string;
  searching: string;
  ariaLabel: string;
  dropdownNoResults: string;
  dropdownViewAllResults: string;
  pageTitle: string;
  initialStateMessage: string;
  summaryFound: (count: number, query: string) => string;
  summaryNone: (query: string) => string;
  noResultsPanelTitle: string;
  noResultsPanelBody: (query: string) => string;
  popularTitle: string;
  popularCalculators: Array<{ href: string; label: string }>;
  typeLabels: Record<SearchResultType, string>;
};

export function getSearchStrings(locale: SupportedLocale): SearchStrings {
  switch (locale) {
    case 'es':
      return {
        inputPlaceholder: 'Buscar calculadoras, artículos…',
        searching: 'Buscando…',
        ariaLabel: 'Buscar',
        dropdownNoResults: 'No se encontraron resultados',
        dropdownViewAllResults: 'Ver todos los resultados',
        pageTitle: 'Resultados de búsqueda',
        initialStateMessage: 'Empieza a escribir para buscar',
        summaryFound: (count, query) =>
          `Se encontraron ${count} resultado${count === 1 ? '' : 's'} para "${query}"`,
        summaryNone: query => `No se encontraron resultados para "${query}"`,
        noResultsPanelTitle: 'No se encontraron resultados',
        noResultsPanelBody: query =>
          `No pudimos encontrar coincidencias para "${query}". Prueba con otra búsqueda.`,
        popularTitle: 'Calculadoras populares',
        popularCalculators: [
          { href: '/bmi', label: 'Calculadora de IMC' },
          { href: '/body-fat', label: 'Calculadora de grasa corporal' },
          { href: '/tdee', label: 'Calculadora de TDEE' },
        ],
        typeLabels: {
          calculator: 'calculadora',
          article: 'artículo',
          page: 'página',
        },
      };
    case 'fr':
      return {
        inputPlaceholder: 'Rechercher des calculateurs, articles…',
        searching: 'Recherche…',
        ariaLabel: 'Rechercher',
        dropdownNoResults: 'Aucun résultat',
        dropdownViewAllResults: 'Voir tous les résultats',
        pageTitle: 'Résultats de recherche',
        initialStateMessage: 'Commencez à taper pour rechercher',
        summaryFound: (count, query) =>
          `Nous avons trouvé ${count} résultat${count === 1 ? '' : 's'} pour « ${query} »`,
        summaryNone: query => `Aucun résultat pour « ${query} »`,
        noResultsPanelTitle: 'Aucun résultat',
        noResultsPanelBody: query =>
          `Aucune correspondance pour « ${query} ». Essayez une autre recherche.`,
        popularTitle: 'Calculateurs populaires',
        popularCalculators: [
          { href: '/bmi', label: 'Calculateur IMC' },
          { href: '/body-fat', label: 'Calculateur de masse grasse' },
          { href: '/tdee', label: 'Calculateur TDEE' },
        ],
        typeLabels: {
          calculator: 'calculateur',
          article: 'article',
          page: 'page',
        },
      };
    case 'de':
      return {
        inputPlaceholder: 'Rechner, Artikel suchen…',
        searching: 'Suche läuft…',
        ariaLabel: 'Suchen',
        dropdownNoResults: 'Keine Ergebnisse gefunden',
        dropdownViewAllResults: 'Alle Ergebnisse ansehen',
        pageTitle: 'Suchergebnisse',
        initialStateMessage: 'Eingeben, um zu suchen',
        summaryFound: (count, query) =>
          `${count} Ergebnis${count === 1 ? '' : 'se'} für „${query}“ gefunden`,
        summaryNone: query => `Keine Ergebnisse für „${query}“`,
        noResultsPanelTitle: 'Keine Ergebnisse gefunden',
        noResultsPanelBody: query =>
          `Wir konnten keine Treffer für „${query}“ finden. Bitte versuchen Sie eine andere Suche.`,
        popularTitle: 'Beliebte Rechner',
        popularCalculators: [
          { href: '/bmi', label: 'BMI-Rechner' },
          { href: '/body-fat', label: 'Körperfett-Rechner' },
          { href: '/tdee', label: 'TDEE-Rechner' },
        ],
        typeLabels: {
          calculator: 'rechner',
          article: 'artikel',
          page: 'seite',
        },
      };
    case 'pt':
      return {
        inputPlaceholder: 'Buscar calculadoras, artigos…',
        searching: 'Buscando…',
        ariaLabel: 'Buscar',
        dropdownNoResults: 'Nenhum resultado encontrado',
        dropdownViewAllResults: 'Ver todos os resultados',
        pageTitle: 'Resultados da busca',
        initialStateMessage: 'Comece a digitar para buscar',
        summaryFound: (count, query) =>
          `Encontramos ${count} resultado${count === 1 ? '' : 's'} para "${query}"`,
        summaryNone: query => `Nenhum resultado para "${query}"`,
        noResultsPanelTitle: 'Nenhum resultado encontrado',
        noResultsPanelBody: query =>
          `Não encontramos correspondências para "${query}". Tente outra busca.`,
        popularTitle: 'Calculadoras populares',
        popularCalculators: [
          { href: '/bmi', label: 'Calculadora de IMC' },
          { href: '/body-fat', label: 'Calculadora de gordura corporal' },
          { href: '/tdee', label: 'Calculadora de TDEE' },
        ],
        typeLabels: {
          calculator: 'calculadora',
          article: 'artigo',
          page: 'página',
        },
      };
    case 'zh':
      return {
        inputPlaceholder: '搜索计算器、文章…',
        searching: '搜索中…',
        ariaLabel: '搜索',
        dropdownNoResults: '未找到结果',
        dropdownViewAllResults: '查看全部结果',
        pageTitle: '搜索结果',
        initialStateMessage: '输入关键词开始搜索',
        summaryFound: (count, query) => `为“${query}”找到 ${count} 条结果`,
        summaryNone: query => `未找到与“${query}”相关的结果`,
        noResultsPanelTitle: '未找到结果',
        noResultsPanelBody: query => `没有找到与“${query}”匹配的内容。请尝试其他搜索。`,
        popularTitle: '热门计算器',
        popularCalculators: [
          { href: '/bmi', label: 'BMI 计算器' },
          { href: '/body-fat', label: '体脂计算器' },
          { href: '/tdee', label: 'TDEE 计算器' },
        ],
        typeLabels: {
          calculator: '计算器',
          article: '文章',
          page: '页面',
        },
      };
    case 'en':
    default:
      return {
        inputPlaceholder: 'Search calculators, articles…',
        searching: 'Searching…',
        ariaLabel: 'Search',
        dropdownNoResults: 'No results found',
        dropdownViewAllResults: 'View all results',
        pageTitle: 'Search Results',
        initialStateMessage: 'Start typing to search',
        summaryFound: (count, query) =>
          `Found ${count} result${count === 1 ? '' : 's'} for "${query}"`,
        summaryNone: query => `No results found for "${query}"`,
        noResultsPanelTitle: 'No results found',
        noResultsPanelBody: query =>
          `We couldn’t find any matches for “${query}”. Try a shorter or different search term.`,
        popularTitle: 'Popular Calculators',
        popularCalculators: [
          { href: '/bmi', label: 'BMI Calculator' },
          { href: '/body-fat', label: 'Body Fat Calculator' },
          { href: '/tdee', label: 'TDEE Calculator' },
        ],
        typeLabels: {
          calculator: 'calculator',
          article: 'article',
          page: 'page',
        },
      };
  }
}

export function formatResultsSummary(
  locale: SupportedLocale,
  count: number,
  query: string
): string {
  const strings = getSearchStrings(locale);
  return count > 0 ? strings.summaryFound(count, query) : strings.summaryNone(query);
}
