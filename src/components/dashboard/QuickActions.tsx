'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { CALCULATOR_CATALOG } from '@/constants/calculatorCatalog';
import { getChainCalculatorSlugs, CALCULATOR_CHAINS } from '@/constants/calculatorChains';
import type { SavedResult } from '@/context/SavedResultsContext';
import ChainSelector from '@/components/chains/ChainSelector';

interface QuickActionsProps {
  savedResults: SavedResult[];
}

const FALLBACK_SLUGS = ['bmi', 'tdee', 'body-fat', 'macro'];

export default function QuickActions({ savedResults }: QuickActionsProps): React.JSX.Element {
  const usedSlugs = useMemo(() => new Set(savedResults.map(r => r.calculatorType)), [savedResults]);

  const suggestions = useMemo(() => {
    const chainSlugs = getChainCalculatorSlugs();

    // Find untried calculators, prioritize chain members
    const untried = CALCULATOR_CATALOG.filter(c => !usedSlugs.has(c.slug))
      .sort((a, b) => {
        const aInChain = chainSlugs.has(a.slug) ? 0 : 1;
        const bInChain = chainSlugs.has(b.slug) ? 0 : 1;
        return aInChain - bInChain;
      })
      .slice(0, 4);

    if (untried.length >= 2) return untried;

    // Fallback if user has tried almost everything
    return CALCULATOR_CATALOG.filter(c => FALLBACK_SLUGS.includes(c.slug)).slice(0, 4);
  }, [usedSlugs]);

  // Empty state — show chain selector
  if (savedResults.length === 0) {
    return (
      <div>
        <h3 className="facts-title mb-3">Get Started with a Guided Workflow</h3>
        <ChainSelector chains={CALCULATOR_CHAINS} />
      </div>
    );
  }

  return (
    <div>
      <h3 className="facts-title mb-3">Try Next</h3>
      <ul className="facts-list">
        {[
          ...suggestions.map(calc => ({
            href: `/${calc.slug}`,
            title: calc.title,
            description: calc.description,
          })),
          {
            href: '/fitness-age',
            title: 'Fitness Age Quiz',
            description: 'Combine your saved metrics into one age-style score.',
          },
          {
            href: '/report',
            title: 'Printable Health Report',
            description: 'A summary you can save as a PDF for a clinician or coach.',
          },
        ].map(item => (
          <li key={item.href}>
            <Link href={item.href} className="facts-link facts-link--split">
              <span className="font-extrabold">{item.title}</span>
              <span className="text-ink-2">{item.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
