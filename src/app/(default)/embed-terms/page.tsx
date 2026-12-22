import React from 'react';
import { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';
import { CONTACT_EMAIL } from '@/constants/contact';

export const metadata: Metadata = {
  alternates: { canonical: './' },
  title: 'Embed Terms | HealthCalc',
  description: 'Terms for embedding HealthCalc calculators on external websites.',
};

export default function EmbedTermsPage() {
  return (
    <div className="facts-doc mx-auto max-w-[44rem]">
      <Breadcrumb
        customItems={[
          { name: 'Home', path: '/' },
          { name: 'Embed Terms', path: '/embed-terms' },
        ]}
      />

      <h1 className="mb-6 text-4xl font-black md:text-5xl">Embed Terms</h1>

      <div className="space-y-6 text-sm text-gray-600">
        <section>
          <h2 className="text-xl font-semibold mb-2">Attribution Required</h2>
          <p>
            All embedded calculators must display the “Powered by HealthCalc” attribution link
            directly beneath the widget. Removing or obscuring attribution is not permitted.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">Allowed Modifications</h2>
          <p>
            You may adjust iframe width and height to fit your layout. You may not alter calculator
            content, branding, or functionality, or remove tracking parameters.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">Accuracy & Context</h2>
          <p>
            Embed calculators in relevant content so users understand inputs and outputs. Avoid
            misleading placement or claims that imply medical advice.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">Revocation</h2>
          <p>
            We reserve the right to revoke embed access if placements are misleading, violate terms,
            or damage user trust. We may also update widgets or attribution requirements at any
            time.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">Contact</h2>
          <p>Questions about embeds or partnerships? Email us at {CONTACT_EMAIL}.</p>
        </section>
      </div>
    </div>
  );
}
