'use client';

import React from 'react';
import Link from 'next/link';
import type { SearchStrings } from '@/i18n/search';
import type { SearchResult } from '@/utils/searchScoring';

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
