'use client';

import React from 'react';
import Link from 'next/link';
import type { SearchStrings } from '@/i18n/search';
import type { SearchResult } from '@/utils/searchScoring';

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

export function SearchAutocompleteView({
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
                className="h-5 w-5 text-ink"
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
            className={`ui-input block min-h-12 w-full py-2 ${showIcon ? '!pl-10' : '!pl-4'} !pr-4`}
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
        <div className="absolute z-10 mt-1 w-full overflow-hidden border border-ink bg-paper">
          <div className="max-h-80 overflow-y-auto">
            {results.length > 0 ? (
              <ul className="divide-y divide-ink">
                {results.map(result => (
                  <li key={`${result.type}-${result.url}`}>
                    <Link
                      href={result.url.startsWith('/') ? localizePath(result.url) : result.url}
                      className="block w-full px-4 py-2.5 text-left hover:bg-mark hover:text-[var(--on-mark)] focus-visible:bg-mark focus-visible:text-[var(--on-mark)]"
                      onClick={onResultClick}
                    >
                      <span className="flex items-baseline justify-between gap-4">
                        <span className="truncate font-extrabold">{result.title}</span>
                        {result.category && (
                          <span className="hidden shrink-0 text-sm sm:block">
                            {result.category}
                          </span>
                        )}
                      </span>
                      <span className="block truncate text-sm">{result.description}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-4 py-3">{strings.dropdownNoResults}</p>
            )}
          </div>

          {results.length > 0 && (
            <div className="border-t-4 border-ink px-4 py-2.5">
              <Link
                href={`${localizePath('/search')}?q=${encodeURIComponent(query)}`}
                className="font-bold underline"
                onClick={onViewAllResultsClick}
              >
                {strings.dropdownViewAllResults}
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
