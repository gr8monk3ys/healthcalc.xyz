'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';

const RELATED_GUIDES = [
  {
    title: 'Calorie Basics',
    description: 'Learn how calories drive maintenance, loss, and gain.',
    url: '/learn/calorie-basics',
  },
  {
    title: 'Macro Planning',
    description: 'Set protein, carb, and fat targets with confidence.',
    url: '/learn/macro-planning',
  },
  {
    title: 'Body Composition Guide',
    description: 'Understand BMI, body fat, and lean mass metrics.',
    url: '/learn/body-composition-guide',
  },
  {
    title: 'Heart Rate Training',
    description: 'Use heart-rate zones to train smarter.',
    url: '/learn/heart-rate-training',
  },
];

interface RelatedGuidesProps {
  title?: string;
  className?: string;
}

export default function RelatedGuides({ title, className = '' }: RelatedGuidesProps) {
  const { localizePath, t } = useLocale();
  const resolvedTitle = title ?? t('calculator.relatedGuides.title');

  return (
    <section className={className}>
      <h2 className="facts-title mb-2">{resolvedTitle}</h2>
      <ul className="facts-list">
        {RELATED_GUIDES.map(guide => (
          <li key={guide.url}>
            <Link href={localizePath(guide.url)} className="facts-link">
              <span className="min-w-0">
                <span className="block font-bold">{guide.title}</span>
                <span className="block text-sm text-ink-2">{guide.description}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
