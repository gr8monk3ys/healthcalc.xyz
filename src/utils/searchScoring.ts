import type { SearchIndex } from '@/lib/searchIndex';

export interface SearchResult {
  title: string;
  description: string;
  url: string;
  type: 'calculator' | 'article' | 'page';
  category?: string;
  tags?: string[];
  score: number;
}

/** Score every index entry against the query; pure, so it can be memoized. */
export function scoreSearchResults(
  searchIndex: SearchIndex,
  searchQuery: string,
  maxResults: number
): SearchResult[] {
  // Split query into terms
  const terms = searchQuery.toLowerCase().trim().split(/\s+/);

  // Search through index
  return Object.values(searchIndex)
    .map(item => {
      // Calculate score based on matches in title, description, content, tags
      let score = 0;

      // Title matches (highest weight)
      terms.forEach(term => {
        if (item.title.toLowerCase().includes(term)) {
          score += 10;
          // Exact title match or starts with term
          if (
            item.title.toLowerCase() === term ||
            item.title.toLowerCase().startsWith(`${term} `)
          ) {
            score += 15;
          }
        }
      });

      // Description matches
      terms.forEach(term => {
        if (item.description.toLowerCase().includes(term)) {
          score += 5;
        }
      });

      // Content matches
      if (item.content) {
        const contentLower = item.content.toLowerCase();
        terms.forEach(term => {
          if (!term) return;
          const contentMatches = contentLower.split(term).length - 1;
          score += contentMatches * 0.5; // Lower weight for content matches
        });
      }

      // Tag matches
      if (item.tags) {
        terms.forEach(term => {
          item.tags?.forEach(tag => {
            if (tag.toLowerCase().includes(term)) {
              score += 8;
              // Exact tag match
              if (tag.toLowerCase() === term) {
                score += 5;
              }
            }
          });
        });
      }

      // Category matches
      if (item.category) {
        terms.forEach(term => {
          if (item.category?.toLowerCase().includes(term)) {
            score += 7;
          }
        });
      }

      // URL matches (for direct page searches)
      terms.forEach(term => {
        if (item.url.toLowerCase().includes(term)) {
          score += 3;
        }
      });
      // Type-specific boosts
      if (item.type === 'calculator') {
        score *= 1.2; // Boost calculators
      }

      return {
        title: item.title,
        description: item.description,
        url: item.url,
        type: item.type,
        category: item.category,
        tags: item.tags,
        score,
      };
    })
    .filter(item => item.score > 0) // Only include items with matches
    .sort((a, b) => b.score - a.score) // Sort by score (descending)
    .slice(0, maxResults); // Limit results
}
