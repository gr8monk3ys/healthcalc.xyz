'use client';

import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
  useSyncExternalStore,
} from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createLogger } from '@/utils/logger';
import { useLocale } from '@/context/LocaleContext';
import { formatResultsSummary, getSearchStrings, type SearchStrings } from '@/i18n/search';
import type { SearchIndex } from '@/lib/searchIndex';
import { scoreSearchResults, type SearchResult } from '@/utils/searchScoring';

const logger = createLogger({ component: 'Search' });

async function loadSearchIndexData(): Promise<SearchIndex> {
  try {
    const response = await fetch('/search-index.json');
    const data = (await response.json()) as SearchIndex;
    return data;
  } catch (error) {
    logger.logError('Error loading search index', error);
    return {};
  }
}

function getSearchResultTypeIcon(type: string) {
  switch (type) {
    case 'calculator':
      return (
        <svg
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
          />
        </svg>
      );
    case 'article':
      return (
        <svg
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
          />
        </svg>
      );
    default:
      return (
        <svg
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      );
  }
}

interface SearchProps {
  placeholder?: string;
  maxResults?: number;
  className?: string;
  showIcon?: boolean;
  shouldAutoFocus?: boolean;
  onSearch?: (query: string, results: SearchResult[]) => void;
  initialQuery?: string; // Initial query value
}

const NO_RESULTS: SearchResult[] = [];

/**
 * Search component for implementing search functionality with proper indexing
 * Helps users find content and improves SEO by ensuring all content is indexed
 */
export default function Search({
  placeholder,
  maxResults = 10,
  className = '',
  showIcon = true,
  shouldAutoFocus = false,
  onSearch,
  initialQuery = '',
}: SearchProps) {
  const router = useRouter();
  const { locale, localizePath } = useLocale();
  const strings = getSearchStrings(locale);
  const resolvedPlaceholder = placeholder ?? strings.inputPlaceholder;
  const initialQueryRef = useRef(initialQuery);
  const [query, setQuery] = useState(initialQueryRef.current);
  const [showResults, setShowResults] = useState(() => initialQueryRef.current.trim().length >= 2);
  const [searchIndex, setSearchIndex] = useState<SearchIndex | null>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const onSearchRef = useRef(onSearch);

  useEffect(() => {
    onSearchRef.current = onSearch;
  }, [onSearch]);

  // Load search index
  useEffect(() => {
    let mounted = true;
    void loadSearchIndexData().then(data => {
      if (!mounted) {
        return;
      }
      setSearchIndex(data);
    });

    return () => {
      mounted = false;
    };
  }, []);

  // Handle click outside to close results
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Auto-focus input if specified
  useEffect(() => {
    // Desktop only: focusing on touch devices pops the on-screen keyboard.
    if (
      shouldAutoFocus &&
      inputRef.current &&
      (typeof window.matchMedia !== 'function' || window.matchMedia('(pointer: fine)').matches)
    ) {
      inputRef.current.focus();
    }
  }, [shouldAutoFocus]);

  // Results are derived from the query and the loaded index, not stored.
  const trimmedQuery = query.trim();
  const results = useMemo(
    () =>
      trimmedQuery.length < 2 || !searchIndex
        ? NO_RESULTS
        : scoreSearchResults(searchIndex, query, maxResults),
    [maxResults, query, searchIndex, trimmedQuery.length]
  );
  const isLoading = trimmedQuery.length >= 2 && !searchIndex;

  // Report results to the parent (the search page) once they are known.
  useEffect(() => {
    if (isLoading) return;
    onSearchRef.current?.(query, results);
  }, [isLoading, query, results]);

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    setShowResults(value.trim().length >= 2);
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (query.trim().length >= 2) {
      // Navigate to search results page
      router.push(`${localizePath('/search')}?q=${encodeURIComponent(query)}`);
      setShowResults(false);
    }
  };

  // Close the dropdown when a result or "view all" link is followed.
  const closeResults = useCallback(() => {
    setShowResults(false);
  }, []);

  const handleInputFocus = useCallback(() => {
    if (query.trim().length < 2) {
      return;
    }
    setShowResults(true);
  }, [query]);

  return (
    <SearchAutocompleteView
      className={className}
      searchRef={searchRef}
      handleSubmit={handleSubmit}
      showIcon={showIcon}
      inputRef={inputRef}
      resolvedPlaceholder={resolvedPlaceholder}
      query={query}
      handleInputChange={handleInputChange}
      onInputFocus={handleInputFocus}
      strings={strings}
      isLoading={isLoading}
      showResults={showResults}
      results={results}
      onResultClick={closeResults}
      localizePath={localizePath}
      onViewAllResultsClick={closeResults}
    />
  );
}

interface SearchAutocompleteViewProps {
  className: string;
  searchRef: React.RefObject<HTMLDivElement | null>;
  handleSubmit: (e: React.FormEvent) => void;
  showIcon: boolean;
  inputRef: React.RefObject<HTMLInputElement | null>;
  resolvedPlaceholder: string;
  query: string;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onInputFocus: () => void;
  strings: SearchStrings;
  isLoading: boolean;
  showResults: boolean;
  results: SearchResult[];
  onResultClick: () => void;
  localizePath: (path: string) => string;
  onViewAllResultsClick: () => void;
}

function SearchAutocompleteView({
  className,
  searchRef,
  handleSubmit,
  showIcon,
  inputRef,
  resolvedPlaceholder,
  query,
  handleInputChange,
  onInputFocus,
  strings,
  isLoading,
  showResults,
  results,
  onResultClick,
  localizePath,
  onViewAllResultsClick,
}: SearchAutocompleteViewProps) {
  return (
    <div className={`relative ${className}`} ref={searchRef}>
      <form onSubmit={handleSubmit} role="search">
        <div className="relative">
          {showIcon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-gray-400 dark:text-gray-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          )}

          <input
            name="q"
            ref={inputRef}
            type="search"
            className={`block w-full rounded-lg border border-gray-300 bg-white py-2 ${showIcon ? 'pl-10' : 'pl-4'} pr-4 text-gray-900 focus-visible:border-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100`}
            placeholder={resolvedPlaceholder}
            value={query}
            onChange={handleInputChange}
            onFocus={onInputFocus}
            aria-label={strings.ariaLabel}
            autoComplete="off"
          />

          {isLoading && (
            <div
              className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none"
              role="status"
            >
              <span className="sr-only">{strings.searching}</span>
              <span className="inline-flex animate-spin" aria-hidden="true">
                <svg
                  aria-hidden="true"
                  className="h-5 w-5 text-gray-400"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
              </span>
            </div>
          )}
        </div>
      </form>

      {showResults && (
        <div className="absolute z-10 mt-2 w-full rounded-lg bg-white shadow-lg ring-1 ring-black ring-opacity-5 overflow-hidden dark:bg-gray-800 dark:ring-gray-700">
          <div className="max-h-60 overflow-y-auto py-2">
            {results.length > 0 ? (
              <ul className="divide-y divide-gray-100 dark:divide-gray-700">
                {results.map(result => (
                  <li key={`${result.type}-${result.url}`}>
                    <Link
                      href={result.url.startsWith('/') ? localizePath(result.url) : result.url}
                      className="flex w-full items-start px-4 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-700"
                      onClick={onResultClick}
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-100 text-gray-500 mr-3 dark:bg-gray-700 dark:text-gray-400">
                        {getSearchResultTypeIcon(result.type)}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate dark:text-gray-100">
                          {result.title}
                        </p>
                        <p className="text-xs text-gray-500 truncate dark:text-gray-400">
                          {result.description}
                        </p>
                        {result.category && (
                          <span className="inline-flex items-center mt-1 px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200">
                            {result.category}
                          </span>
                        )}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-4 py-2 text-sm text-gray-500 dark:text-gray-400">
                {strings.dropdownNoResults}
              </p>
            )}
          </div>

          {results.length > 0 && (
            <div className="bg-gray-50 px-4 py-3 text-right dark:bg-gray-800">
              <Link
                href={`${localizePath('/search')}?q=${encodeURIComponent(query)}`}
                className="text-xs font-medium text-accent hover:text-accent-dark"
                onClick={onViewAllResultsClick}
              >
                {strings.dropdownViewAllResults}
                <svg
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  className="inline-block h-4 w-4 ml-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function subscribeToHistory(onChange: () => void): () => void {
  window.addEventListener('popstate', onChange);
  return () => window.removeEventListener('popstate', onChange);
}

function readUrlQuery(): string {
  return new URLSearchParams(window.location.search).get('q') ?? '';
}

function readServerQuery(): string {
  return '';
}

/**
 * SearchPage component for displaying search results page
 */
export function SearchPage() {
  const { locale, localizePath } = useLocale();
  const strings = getSearchStrings(locale);
  // Read ?q= without a hydration mismatch: the prerendered HTML (and the
  // hydration pass) use '', then the client snapshot takes over.
  const urlQuery = useSyncExternalStore(subscribeToHistory, readUrlQuery, readServerQuery);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Handle search results
  const handleSearchResults = useCallback((searchQuery: string, searchResults: SearchResult[]) => {
    setQuery(searchQuery);
    setResults(searchResults);
    setIsLoading(false);
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">{strings.pageTitle}</h1>

      <div className="mb-8">
        <Search
          key={urlQuery}
          maxResults={100}
          shouldAutoFocus={true}
          onSearch={handleSearchResults}
          initialQuery={urlQuery}
        />
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12" role="status">
          <span className="sr-only">{strings.searching}</span>
          <span className="inline-flex animate-spin" aria-hidden="true">
            <svg
              aria-hidden="true"
              className="h-8 w-8 text-accent"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
          </span>
        </div>
      ) : query.trim().length === 0 ? (
        <div className="neumorph p-6 rounded-lg text-center">
          <svg
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            className="h-12 w-12 mx-auto text-gray-400 mb-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <h2 className="text-xl font-semibold mb-2">{strings.initialStateMessage}</h2>
          <div className="mt-6">
            <h3 className="font-medium mb-3">{strings.popularTitle}</h3>
            <div className="flex flex-wrap justify-center gap-2">
              {strings.popularCalculators.map(calc => (
                <Link
                  key={calc.href}
                  href={localizePath(calc.href)}
                  className="inline-block px-4 py-2 bg-white rounded-lg hover:shadow-md transition-shadow dark:bg-gray-800"
                >
                  {calc.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <>
          <p className="text-gray-600 mb-6 dark:text-gray-400" role="status">
            {formatResultsSummary(locale, results.length, query)}
          </p>

          {results.length > 0 ? (
            <ul className="space-y-6">
              {results.map(result => (
                <li
                  key={`${result.type}-${result.url}`}
                  // Up to 100 results: skip layout/paint for off-screen ones.
                  className="neumorph p-4 rounded-lg [content-visibility:auto] [contain-intrinsic-size:auto_7rem]"
                >
                  <Link
                    href={result.url.startsWith('/') ? localizePath(result.url) : result.url}
                    className="block hover:no-underline"
                  >
                    <div className="flex items-start">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-accent mr-3">
                        {result.type === 'calculator' ? (
                          <svg
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                            />
                          </svg>
                        ) : result.type === 'article' ? (
                          <svg
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                            />
                          </svg>
                        ) : (
                          <svg
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                        )}
                      </span>
                      <div>
                        <h2 className="text-lg font-semibold text-gray-900 hover:text-accent dark:text-gray-100">
                          {result.title}
                        </h2>
                        <p className="mt-1 text-gray-600 dark:text-gray-400">
                          {result.description}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {result.category && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200">
                              {result.category}
                            </span>
                          )}
                          {result.tags &&
                            result.tags.slice(0, 3).map((tag, tagIndex) => (
                              <span
                                key={tagIndex}
                                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-accent/10 text-accent"
                              >
                                {tag}
                              </span>
                            ))}
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200">
                            {strings.typeLabels[result.type]}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="neumorph p-6 rounded-lg text-center">
              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 mx-auto text-gray-400 mb-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h2 className="text-xl font-semibold mb-2">{strings.noResultsPanelTitle}</h2>
              <p className="text-gray-600 mb-4 dark:text-gray-400">
                {strings.noResultsPanelBody(query)}
              </p>
              <div className="mt-6">
                <h3 className="font-medium mb-3">{strings.popularTitle}</h3>
                <div className="flex flex-wrap justify-center gap-2">
                  {strings.popularCalculators.map(calc => (
                    <Link
                      key={calc.href}
                      href={localizePath(calc.href)}
                      className="inline-block px-4 py-2 bg-white rounded-lg hover:shadow-md transition-shadow dark:bg-gray-800"
                    >
                      {calc.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
