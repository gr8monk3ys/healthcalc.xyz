import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Breadcrumb from '@/components/Breadcrumb';
import {
  CALCULATOR_HUBS,
  getCalculatorHub,
  getCalculatorsForHub,
} from '@/constants/calculatorCatalog';
import { CALCULATOR_HUB_GUIDES } from '@/constants/calculatorHubGuides';

interface CalculatorHubPageProps {
  params: Promise<{
    hub: string;
  }>;
}

export function generateStaticParams() {
  return CALCULATOR_HUBS.map(hub => ({ hub: hub.slug }));
}

export async function generateMetadata({ params }: CalculatorHubPageProps): Promise<Metadata> {
  const { hub: hubSlug } = await params;
  const hub = getCalculatorHub(hubSlug);

  if (!hub) {
    return {
      title: 'Calculator Category | HealthCalc',
      description: 'Browse HealthCalc calculators by category.',
    };
  }

  return {
    title: `${hub.title} Calculators | HealthCalc`,
    description: hub.description,
    alternates: {
      canonical: './',
    },
  };
}

export default async function CalculatorHubPage({ params }: CalculatorHubPageProps) {
  const { hub: hubSlug } = await params;
  const hub = getCalculatorHub(hubSlug);
  if (!hub) {
    notFound();
  }

  const calculators = getCalculatorsForHub(hub.slug);
  const guide = CALCULATOR_HUB_GUIDES[hub.slug];

  return (
    <div className="mx-auto max-w-5xl">
      <Breadcrumb
        customItems={[
          { name: 'Home', path: '/' },
          { name: 'Calculators', path: '/calculators' },
          { name: hub.title, path: `/calculators/${hub.slug}` },
        ]}
      />

      <h1 className="text-4xl font-black md:text-6xl">{hub.title} Calculators</h1>
      <p className="mt-3 max-w-2xl text-lg text-ink-2">{hub.description}</p>

      <ul className="facts-list mt-8">
        {calculators.map(calculator => (
          <li key={calculator.slug}>
            <Link href={`/${calculator.slug}`} className="facts-link facts-link--split">
              <h2 className="text-lg font-extrabold">{calculator.title}</h2>
              <p className="text-ink-2">{calculator.description}</p>
            </Link>
          </li>
        ))}
      </ul>

      {guide && (
        <article className="mt-14 max-w-[44rem] space-y-8">
          {guide.sections.map(section => (
            <section key={section.heading}>
              <h2 className="facts-title mb-3 border-t-4 border-ink pt-3">{section.heading}</h2>
              {section.paragraphs.map(paragraph => (
                <p key={paragraph.slice(0, 40)} className="mb-3">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
          <section>
            <h2 className="mb-3 border-t-4 border-ink pt-3 text-xl font-black">References</h2>
            <ul className="space-y-2 text-sm">
              {guide.references.map(reference => (
                <li key={reference}>{reference}</li>
              ))}
            </ul>
          </section>
        </article>
      )}

      <div className="mt-10">
        <Link href="/calculators" className="font-bold underline">
          All calculators
        </Link>
      </div>
    </div>
  );
}
