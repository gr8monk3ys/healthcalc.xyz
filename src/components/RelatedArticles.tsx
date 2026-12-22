'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';

interface Article {
  title: string;
  description: string;
  slug: string;
  category: string;
  date: string;
  readTime: string;
}

interface RelatedArticlesProps {
  currentSlug: string;
  articles: Article[];
  title?: string;
  maxArticles?: number;
  className?: string;
}

/**
 * Related Articles component for blog posts
 * Displays a list of related articles, excluding the current one
 * Improves internal linking and user engagement
 */
export default function RelatedArticles({
  currentSlug,
  articles,
  title,
  maxArticles = 3,
  className = '',
}: RelatedArticlesProps) {
  const { localizePath, t } = useLocale();
  const resolvedTitle = title ?? t('calculator.relatedArticles.title');

  // Filter out the current article and limit to maxArticles
  const relatedArticles = articles
    .filter(article => article.slug !== currentSlug)
    .slice(0, maxArticles);

  if (relatedArticles.length === 0) {
    return null;
  }

  return (
    <section className={className}>
      <h2 className="facts-title mb-2">{resolvedTitle}</h2>
      <ul className="facts-list">
        {relatedArticles.map(article => (
          <li key={article.slug}>
            <Link href={localizePath(`/blog/${article.slug}`)} className="facts-link">
              <span className="min-w-0">
                <span className="block font-bold">{article.title}</span>
                <span className="block text-sm text-ink-2">
                  {article.category}, {article.readTime}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={localizePath('/blog')}
        className="text-accent mt-3 inline-flex min-h-11 items-center text-sm"
      >
        {t('calculator.relatedArticles.viewAll')}
      </Link>
    </section>
  );
}

// Helper function to get related articles based on category
export function getRelatedArticlesByCategory(
  articles: Article[],
  currentSlug: string,
  currentCategory: string,
  maxArticles = 3
): Article[] {
  // First try to find articles in the same category
  const sameCategory = articles.filter(
    article => article.slug !== currentSlug && article.category === currentCategory
  );

  // If we have enough articles in the same category, return those
  if (sameCategory.length >= maxArticles) {
    return sameCategory.slice(0, maxArticles);
  }

  // Otherwise, add other articles to fill up to maxArticles
  const otherArticles = articles.filter(
    article => article.slug !== currentSlug && article.category !== currentCategory
  );

  return [...sameCategory, ...otherArticles].slice(0, maxArticles);
}
