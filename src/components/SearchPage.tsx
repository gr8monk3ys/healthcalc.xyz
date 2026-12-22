'use client';

import React, { useCallback, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { formatResultsSummary, getSearchStrings } from '@/i18n/search';
import type { SearchResult } from '@/utils/searchScoring';
import Search from '@/components/Search';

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

  const popularCalculators = (
    <>
      <h2 className="facts-title mb-3 mt-8">{strings.popularTitle}</h2>
      <ul className="facts-list">
        {strings.popularCalculators.map(calc => (
          <li key={calc.href}>
            <Link href={localizePath(calc.href)} className="facts-link font-bold">
              {calc.label}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-6 text-4xl font-black md:text-6xl">{strings.pageTitle}</h1>

      <div className="mb-8">
        <Search
          key={urlQuery}
          maxResults={100}
          shouldAutoFocus={true}
          showDropdown={false}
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
        <div>
          <p>{strings.initialStateMessage}</p>
          {popularCalculators}
        </div>
      ) : (
        <>
          <p className="mb-4" role="status">
            {formatResultsSummary(locale, results.length, query)}
          </p>

          {results.length > 0 ? (
            <ul className="facts-list">
              {results.map(result => (
                <li
                  key={`${result.type}-${result.url}`}
                  // Up to 100 results: skip layout/paint for off-screen ones.
                  className="[contain-intrinsic-size:auto_5rem] [content-visibility:auto]"
                >
                  <Link
                    href={result.url.startsWith('/') ? localizePath(result.url) : result.url}
                    className="block py-3 hover:bg-mark hover:text-[var(--on-mark)] focus-visible:bg-mark focus-visible:text-[var(--on-mark)]"
                  >
                    <h2 className="text-lg font-extrabold leading-snug">{result.title}</h2>
                    <p className="mt-0.5">{result.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div>
              <p className="text-lg font-extrabold">{strings.noResultsPanelTitle}</p>
              <p className="mt-1">{strings.noResultsPanelBody(query)}</p>
              {popularCalculators}
            </div>
          )}
        </>
      )}
    </div>
  );
}
