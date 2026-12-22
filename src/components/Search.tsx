'use client';

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { createLogger } from '@/utils/logger';
import { useLocale } from '@/context/LocaleContext';
import { getSearchStrings } from '@/i18n/search';
import type { SearchIndex } from '@/lib/searchIndex';
import { scoreSearchResults, type SearchResult } from '@/utils/searchScoring';
import { SearchAutocompleteView } from '@/components/SearchAutocompleteView';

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

interface SearchProps {
  placeholder?: string;
  maxResults?: number;
  className?: string;
  showIcon?: boolean;
  shouldAutoFocus?: boolean;
  onSearch?: (query: string, results: SearchResult[]) => void;
  initialQuery?: string; // Initial query value
  /** Off where the page lists the results itself, so nothing covers them. */
  showDropdown?: boolean;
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
  showDropdown = true,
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
      showResults={showDropdown && showResults}
      results={results}
      onResultClick={closeResults}
      localizePath={localizePath}
      onViewAllResultsClick={closeResults}
    />
  );
}
