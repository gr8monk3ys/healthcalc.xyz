'use client';

import React from 'react';
import Link from 'next/link';
import { getRelatedCalculators } from '@/constants/relatedCalculators';
import { useLocale } from '@/context/LocaleContext';

interface RelatedCalculatorsProps {
  currentSlug: string;
  title?: string;
}

export default function RelatedCalculators({ currentSlug, title }: RelatedCalculatorsProps) {
  const { localizePath, t } = useLocale();
  const resolvedTitle = title ?? t('calculator.relatedCalculators.title');
  const calculators = getRelatedCalculators(currentSlug);

  if (calculators.length === 0) {
    return null;
  }

  return (
    <section>
      <h2 className="facts-title mb-2">{resolvedTitle}</h2>
      <ul className="facts-list">
        {calculators.map(calculator => (
          <li key={calculator.slug}>
            <Link href={localizePath(`/${calculator.slug}`)} className="facts-link">
              <span className="min-w-0">
                <span className="block font-bold">{calculator.title}</span>
                <span className="block text-sm text-ink-2">{calculator.description}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
