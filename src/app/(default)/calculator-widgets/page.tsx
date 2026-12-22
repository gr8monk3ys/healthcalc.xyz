import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';
import EmbedWidgetPicker from '@/components/calculators/EmbedWidgetPicker';

export const metadata: Metadata = {
  alternates: { canonical: './' },
  title: 'Calculator Widgets | HealthCalc',
  description:
    'Embed HealthCalc calculators on your site with an attribution link. Request approval, copy the code, and go live.',
};

export default function CalculatorWidgetsPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <Breadcrumb
        customItems={[
          { name: 'Home', path: '/' },
          { name: 'Calculator Widgets', path: '/calculator-widgets' },
        ]}
      />

      <div className="mb-8">
        <h1 className="text-4xl font-black md:text-6xl">Calculator Widgets</h1>
        <p className="mt-3 max-w-2xl text-lg text-ink-2">
          Add HealthCalc calculators to your site and keep the attribution link included. We review
          embed requests to ensure quality placements and accurate context.
        </p>
      </div>

      <EmbedWidgetPicker />

      <div className="mt-12 max-w-[44rem]">
        <h2 className="facts-title mb-3 border-t-4 border-ink pt-3">Embed Guidelines</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>Keep the “Powered by HealthCalc” attribution link visible below the widget.</li>
          <li>Don’t modify the embed code beyond width/height adjustments.</li>
          <li>Use the calculator in context so readers understand the inputs and outputs.</li>
          <li>We reserve the right to revoke embed access for misleading use cases.</li>
        </ul>
        <p className="mt-4">
          By embedding a calculator, you agree to our{' '}
          <Link href="/embed-terms" className="font-bold underline">
            Embed Terms
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
