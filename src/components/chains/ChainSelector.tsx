'use client';

import React from 'react';
import Link from 'next/link';
import type { CalculatorChain } from '@/constants/calculatorChains';

interface ChainSelectorProps {
  chains: CalculatorChain[];
  /** Heading level for each card title, so it nests under the page's outline. */
  headingLevel?: 2 | 3 | 4;
}

export default function ChainSelector({
  chains,
  headingLevel = 4,
}: ChainSelectorProps): React.JSX.Element {
  const Heading = `h${headingLevel}` as const;
  return (
    <ul className="facts-list">
      {chains.map(chain => (
        <li key={chain.id}>
          <Link
            href={`/chains?start=${chain.id}`}
            className="facts-link facts-link--split [--facts-cols:17rem_minmax(0,1fr)_auto]"
          >
            <Heading className="text-lg font-extrabold">{chain.name}</Heading>
            <p className="text-ink-2">{chain.description}</p>
            <span className="text-sm font-bold tabular-nums">{chain.steps.length} steps</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
