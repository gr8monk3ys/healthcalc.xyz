import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';
import {
  CALCULATOR_CATALOG,
  CALCULATOR_HUBS,
  getCalculatorsForHub,
} from '@/constants/calculatorCatalog';

export const metadata: Metadata = {
  alternates: { canonical: './' },
  title: 'Calculator Categories | HealthCalc',
  description:
    'Browse HealthCalc calculator categories for weight loss, body composition, nutrition, performance, wellness, pregnancy, and more.',
};

const HUBS = CALCULATOR_HUBS.map(hub => ({
  ...hub,
  calculators: getCalculatorsForHub(hub.slug),
})).filter(hub => hub.calculators.length > 0);

export default function CalculatorCategoriesPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <Breadcrumb
        customItems={[
          { name: 'Home', path: '/' },
          { name: 'Calculators', path: '/calculators' },
        ]}
      />

      <h1 className="text-4xl font-black md:text-6xl">
        All {CALCULATOR_CATALOG.length} Calculators
      </h1>

      <div className="mt-8 space-y-12">
        {HUBS.map(hub => (
          <section
            key={hub.slug}
            aria-labelledby={hub.slug}
            className="grid gap-x-10 gap-y-4 md:grid-cols-[17rem_minmax(0,1fr)]"
          >
            <div>
              <h2 id={hub.slug} className="facts-title">
                <Link href={`/calculators/${hub.slug}`} className="hover:underline">
                  {hub.title}
                </Link>
              </h2>
              <p className="mt-2 text-ink-2">{hub.description}</p>
            </div>
            <ul className="facts-list sm:columns-2 sm:gap-x-8">
              {hub.calculators.map(calculator => (
                <li key={calculator.slug} className="break-inside-avoid">
                  <Link href={`/${calculator.slug}`} className="facts-link font-bold">
                    {calculator.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
