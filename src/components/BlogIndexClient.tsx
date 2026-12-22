'use client';

import React, { useMemo, useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLocale } from '@/context/LocaleContext';
import { useUrlSearchParam } from '@/hooks/useUrlSearchParam';
import type { SupportedLocale } from '@/i18n/config';
import { getCategoryType, getCategorySortPriority } from '@/constants/blogCategories';

type BlogStrings = {
  searchPlaceholder: string;
  searchAria: string;
  clearSearchAria: string;
  allLabel: string;
  featuredSectionAria: string;
  featuredTitle: string;
  resultsCount: (shown: number, total: number) => string;
  resultsForPrefix: string;
  emptyTitle: string;
  emptyBody: string;
  clearAllFilters: string;
  guidesTitle: string;
  reviewsTitle: string;
};

function getBlogStrings(locale: SupportedLocale): BlogStrings {
  switch (locale) {
    case 'es':
      return {
        searchPlaceholder: 'Buscar artículos…',
        searchAria: 'Buscar artículos',
        clearSearchAria: 'Borrar búsqueda',
        allLabel: 'Todas',
        featuredSectionAria: 'Artículos destacados',
        featuredTitle: 'Artículos destacados',
        resultsCount: (shown, total) => `Mostrando ${shown} de ${total} artículos`,
        resultsForPrefix: 'para',
        emptyTitle: 'No se encontraron artículos',
        emptyBody: 'Prueba ajustando tu búsqueda o seleccionando otra categoría.',
        clearAllFilters: 'Limpiar filtros',
        guidesTitle: 'Guías e Investigación',
        reviewsTitle: 'Reseñas de Productos',
      };
    case 'fr':
      return {
        searchPlaceholder: 'Rechercher des articles…',
        searchAria: 'Rechercher des articles',
        clearSearchAria: 'Effacer la recherche',
        allLabel: 'Tous',
        featuredSectionAria: 'Articles à la une',
        featuredTitle: 'Articles à la une',
        resultsCount: (shown, total) => `Affichage de ${shown} sur ${total} articles`,
        resultsForPrefix: 'pour',
        emptyTitle: 'Aucun article trouvé',
        emptyBody: 'Essayez de modifier votre recherche ou de choisir une autre catégorie.',
        clearAllFilters: 'Réinitialiser les filtres',
        guidesTitle: 'Guides et Recherche',
        reviewsTitle: 'Avis sur les Produits',
      };
    case 'de':
      return {
        searchPlaceholder: 'Artikel suchen…',
        searchAria: 'Artikel suchen',
        clearSearchAria: 'Suche löschen',
        allLabel: 'Alle',
        featuredSectionAria: 'Empfohlene Artikel',
        featuredTitle: 'Empfohlene Artikel',
        resultsCount: (shown, total) => `Zeige ${shown} von ${total} Artikeln`,
        resultsForPrefix: 'für',
        emptyTitle: 'Keine Artikel gefunden',
        emptyBody: 'Versuchen Sie eine andere Suche oder wählen Sie eine andere Kategorie.',
        clearAllFilters: 'Alle Filter zurücksetzen',
        guidesTitle: 'Ratgeber und Forschung',
        reviewsTitle: 'Produktbewertungen',
      };
    case 'pt':
      return {
        searchPlaceholder: 'Buscar artigos…',
        searchAria: 'Buscar artigos',
        clearSearchAria: 'Limpar busca',
        allLabel: 'Todos',
        featuredSectionAria: 'Artigos em destaque',
        featuredTitle: 'Artigos em destaque',
        resultsCount: (shown, total) => `Mostrando ${shown} de ${total} artigos`,
        resultsForPrefix: 'para',
        emptyTitle: 'Nenhum artigo encontrado',
        emptyBody: 'Tente ajustar a busca ou selecionar outra categoria.',
        clearAllFilters: 'Limpar filtros',
        guidesTitle: 'Guias e Pesquisa',
        reviewsTitle: 'Avaliações de Produtos',
      };
    case 'zh':
      return {
        searchPlaceholder: '搜索文章…',
        searchAria: '搜索文章',
        clearSearchAria: '清除搜索',
        allLabel: '全部',
        featuredSectionAria: '精选文章',
        featuredTitle: '精选文章',
        resultsCount: (shown, total) => `显示 ${shown}/${total} 篇文章`,
        resultsForPrefix: '关于',
        emptyTitle: '未找到文章',
        emptyBody: '请调整搜索关键词或选择其他分类。',
        clearAllFilters: '清除筛选',
        guidesTitle: '指南与研究',
        reviewsTitle: '产品评测',
      };
    case 'en':
    default:
      return {
        searchPlaceholder: 'Search articles…',
        searchAria: 'Search articles',
        clearSearchAria: 'Clear search',
        allLabel: 'All',
        featuredSectionAria: 'Featured articles',
        featuredTitle: 'Featured Articles',
        resultsCount: (shown, total) => `Showing ${shown} of ${total} articles`,
        resultsForPrefix: 'for',
        emptyTitle: 'No articles found',
        emptyBody: 'Try adjusting your search or selecting a different category.',
        clearAllFilters: 'Clear all filters',
        guidesTitle: 'Guides & Research',
        reviewsTitle: 'Product Reviews',
      };
  }
}

const ALL_CATEGORY = 'All';

interface BlogPost {
  title: string;
  description: string;
  slug: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  featured?: boolean;
}

interface BlogIndexClientProps {
  posts: BlogPost[];
}

function FeaturedPost({ post }: { post: BlogPost }): React.ReactElement {
  const { localizePath } = useLocale();
  return (
    <Link href={localizePath(`/blog/${post.slug}`)} className="group block">
      <div className="hc-aspect-og relative overflow-hidden border border-ink">
        <Image
          src={post.image}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 320px"
          priority
          className="object-cover"
        />
      </div>
      <h3 className="mt-3 text-lg font-extrabold leading-snug underline-offset-4 group-hover:underline">
        {post.title}
      </h3>
      <p className="mt-1 text-sm text-ink-2">{post.description}</p>
    </Link>
  );
}

function PostList({ posts }: { posts: BlogPost[] }): React.ReactElement {
  const { localizePath } = useLocale();
  return (
    <ul className="facts-list">
      {posts.map(post => (
        <li key={post.slug}>
          <Link
            href={localizePath(`/blog/${post.slug}`)}
            className="facts-link facts-link--split [--facts-cols:minmax(0,1fr)_9rem]"
          >
            <span>
              <h3 className="text-lg font-extrabold leading-snug">{post.title}</h3>
              <span className="mt-0.5 hidden text-sm text-ink-2 md:block">{post.description}</span>
            </span>
            <span className="text-sm text-ink-2 md:text-right">
              {post.category}, {post.readTime}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function BlogIndexClient({ posts }: BlogIndexClientProps): React.ReactElement {
  const { locale } = useLocale();
  const strings = getBlogStrings(locale);
  // Filters live in the URL (?category=&q=) so a filtered view can be shared
  // and survives Back/Forward.
  const [searchQuery, setSearchQuery] = useUrlSearchParam<string>('q', '');
  const [activeCategory, setActiveCategory] = useUrlSearchParam<string>('category', ALL_CATEGORY);
  // What the user is typing; the debounced value goes to the URL.
  const [draftQuery, setInputValue] = useState<string | null>(null);
  const inputValue = draftQuery ?? searchQuery;
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSearchChange = (value: string): void => {
    setInputValue(value);
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    debounceRef.current = setTimeout(() => {
      setSearchQuery(value);
    }, 300);
  };

  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  // Sort categories: educational first, then comparisons, then reviews
  const categories = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const post of posts) {
      counts[post.category] = (counts[post.category] || 0) + 1;
    }
    return Object.entries(counts).sort(([a], [b]) => {
      const priorityA = getCategorySortPriority(a);
      const priorityB = getCategorySortPriority(b);
      if (priorityA !== priorityB) return priorityA - priorityB;
      return a.localeCompare(b);
    });
  }, [posts]);

  const featuredPosts = useMemo(() => {
    return posts.filter(p => p.featured).slice(0, 3);
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return posts.filter(post => {
      const matchesCategory = activeCategory === ALL_CATEGORY || post.category === activeCategory;
      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.description.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [posts, activeCategory, searchQuery]);

  const showFeatured = activeCategory === ALL_CATEGORY && !searchQuery.trim() && !inputValue.trim();

  const mainPosts = useMemo(() => {
    if (!showFeatured) return filteredPosts;
    const featuredSlugs = new Set(featuredPosts.map(p => p.slug));
    return filteredPosts.filter(p => !featuredSlugs.has(p.slug));
  }, [filteredPosts, featuredPosts, showFeatured]);

  // Split posts into guides (educational) and reviews/comparisons for sectioned view
  const showSectioned =
    activeCategory === ALL_CATEGORY && !searchQuery.trim() && !inputValue.trim();

  const { guidePosts, reviewPosts } = useMemo(() => {
    const guides: BlogPost[] = [];
    const reviews: BlogPost[] = [];
    const featuredSlugs = new Set(featuredPosts.map(p => p.slug));
    for (const post of mainPosts) {
      if (showFeatured && featuredSlugs.has(post.slug)) continue;
      const type = getCategoryType(post.category);
      if (type === 'educational') {
        guides.push(post);
      } else {
        reviews.push(post);
      }
    }
    return { guidePosts: guides, reviewPosts: reviews };
  }, [mainPosts, featuredPosts, showFeatured]);

  return renderBlogIndexClientView({
    activeCategory,
    categories,
    debounceRef,
    featuredPosts,
    guidePosts,
    handleSearchChange,
    inputValue,
    mainPosts,
    posts,
    reviewPosts,
    setActiveCategory,
    setInputValue,
    setSearchQuery,
    showFeatured,
    showSectioned,
    strings,
  });
}

type BlogIndexClientViewProps = {
  activeCategory: string;
  categories: Array<[string, number]>;
  debounceRef: React.MutableRefObject<ReturnType<typeof setTimeout> | null>;
  featuredPosts: BlogPost[];
  guidePosts: BlogPost[];
  handleSearchChange: (value: string) => void;
  inputValue: string;
  mainPosts: BlogPost[];
  posts: BlogPost[];
  reviewPosts: BlogPost[];
  setActiveCategory: (category: string) => void;
  setInputValue: (value: string) => void;
  setSearchQuery: (query: string) => void;
  showFeatured: boolean;
  showSectioned: boolean;
  strings: BlogStrings;
};

function renderBlogIndexClientView({
  activeCategory,
  categories,
  debounceRef,
  featuredPosts,
  guidePosts,
  handleSearchChange,
  inputValue,
  mainPosts,
  posts,
  reviewPosts,
  setActiveCategory,
  setInputValue,
  setSearchQuery,
  showFeatured,
  showSectioned,
  strings,
}: BlogIndexClientViewProps) {
  return (
    <>
      {/* Search */}
      <div className="mb-6">
        <div className="flex items-center border border-ink px-4 focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-2 focus-within:outline-ink">
          <input
            name="q"
            autoComplete="off"
            type="text"
            placeholder={strings.searchPlaceholder}
            value={inputValue}
            onChange={e => handleSearchChange(e.target.value)}
            className="min-h-12 w-full bg-transparent outline-none placeholder:text-ink-2"
            aria-label={strings.searchAria}
          />
          {inputValue && (
            <button
              type="button"
              onClick={() => {
                setInputValue('');
                setSearchQuery('');
                if (debounceRef.current) {
                  clearTimeout(debounceRef.current);
                }
              }}
              className="-mr-2 inline-flex h-11 w-11 shrink-0 items-center justify-center hover:bg-mark hover:text-[var(--on-mark)]"
              aria-label={strings.clearSearchAria}
            >
              <svg
                aria-hidden="true"
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Category Filters */}
      <div className="-mx-4 mb-10 overflow-x-auto px-4">
        <div className="flex min-w-max gap-2 pb-1 md:min-w-0 md:flex-wrap">
          <button
            type="button"
            onClick={() => setActiveCategory(ALL_CATEGORY)}
            aria-pressed={activeCategory === ALL_CATEGORY}
            className="facts-toggle whitespace-nowrap text-sm"
          >
            {strings.allLabel} ({posts.length})
          </button>
          {categories.map(([category, count]: [string, number]) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className="facts-toggle whitespace-nowrap text-sm"
            >
              {category} ({count})
            </button>
          ))}
        </div>
      </div>

      {showFeatured && featuredPosts.length > 0 && (
        <section className="mb-14" aria-label={strings.featuredSectionAria}>
          <h2 className="facts-title mb-4 border-b-[10px] border-ink pb-2">
            {strings.featuredTitle}
          </h2>
          <div className="grid gap-8 md:grid-cols-3 md:gap-6">
            {featuredPosts.map(post => (
              <FeaturedPost key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* Results Count (announced as filters change) */}
      <p className="mb-4 text-sm text-ink-2" aria-live="polite">
        {strings.resultsCount(mainPosts.length, posts.length)}
        {inputValue.trim() && (
          <span>
            {' '}
            {strings.resultsForPrefix} &ldquo;
            <span className="font-bold text-ink">{inputValue.trim()}</span>
            &rdquo;
          </span>
        )}
      </p>

      {mainPosts.length > 0 ? (
        showSectioned ? (
          <div className="space-y-14">
            {guidePosts.length > 0 && (
              <section aria-label={strings.guidesTitle}>
                <h2 className="facts-title mb-3">{strings.guidesTitle}</h2>
                <PostList posts={guidePosts} />
              </section>
            )}
            {reviewPosts.length > 0 && (
              <section aria-label={strings.reviewsTitle}>
                <h2 className="facts-title mb-3">{strings.reviewsTitle}</h2>
                <PostList posts={reviewPosts} />
              </section>
            )}
          </div>
        ) : (
          <PostList posts={mainPosts} />
        )
      ) : (
        <div className="border-t-4 border-ink pt-4">
          <p className="text-lg font-extrabold">{strings.emptyTitle}</p>
          <p className="mt-1 text-ink-2">{strings.emptyBody}</p>
          <button
            type="button"
            onClick={() => {
              setInputValue('');
              setSearchQuery('');
              setActiveCategory(ALL_CATEGORY);
              if (debounceRef.current) {
                clearTimeout(debounceRef.current);
              }
            }}
            className="ui-btn-soft mt-4"
          >
            {strings.clearAllFilters}
          </button>
        </div>
      )}
    </>
  );
}
