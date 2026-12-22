'use client';

import React from 'react';
import Link from 'next/link';
import { CALCULATOR_CATALOG } from '@/constants/calculatorCatalog';

interface RelatedCalculatorLinksProps {
  title?: string;
  slugs: string[];
  className?: string;
}

export default function RelatedCalculatorLinks({
  title = 'Related Calculators',
  slugs,
  className = '',
}: RelatedCalculatorLinksProps) {
  const calculators = CALCULATOR_CATALOG.filter(calculator => slugs.includes(calculator.slug));

  if (calculators.length === 0) return null;

  return (
    <section className={`my-8 ${className}`}>
      <h2 className="facts-title mb-3">{title}</h2>
      <ul className="facts-list">
        {calculators.map(calculator => (
          <li key={calculator.slug}>
            <Link href={`/${calculator.slug}`} className="facts-link facts-link--split">
              <span className="font-extrabold">{calculator.title}</span>
              <span className="text-ink-2">{calculator.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
