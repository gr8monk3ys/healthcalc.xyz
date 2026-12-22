import React from 'react';
import Link from 'next/link';
import NotFoundTracker from '@/components/NotFoundTracker';

const CALCULATORS = [
  { name: 'BMI Calculator', path: '/bmi' },
  { name: 'Body Fat Calculator', path: '/body-fat' },
  { name: 'TDEE Calculator', path: '/tdee' },
  { name: 'Calorie Deficit Calculator', path: '/calorie-deficit' },
  { name: 'Sleep Calculator', path: '/sleep' },
  { name: 'Blood Pressure Calculator', path: '/blood-pressure' },
];

// Structured data for breadcrumb — rendered in the server HTML so crawlers
// see it without JavaScript.
const breadcrumbSchemaJson = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://www.healthcalc.xyz/',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Page Not Found',
      item: 'https://www.healthcalc.xyz/404',
    },
  ],
}).replace(/</g, '\\u003c');

export default function NotFound() {
  return (
    <div className="mx-auto grid max-w-5xl gap-x-16 gap-y-12 md:grid-cols-2">
      {/* Track 404 errors for SEO analysis */}
      <NotFoundTracker />
      <div>
        <h1 className="text-4xl font-black md:text-6xl">Page Not Found</h1>
        <p className="mt-4 text-lg">
          The page you are looking for doesn’t exist or has been moved. Error 404.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/" className="ui-btn-primary">
            Go to Homepage
          </Link>
          <Link href="/search" className="ui-btn-soft">
            Search
          </Link>
        </div>
        <p className="mt-6">
          Followed a link on this site to get here?{' '}
          <Link href="/contact" className="font-bold underline">
            Tell us
          </Link>{' '}
          and we will fix it.
        </p>
      </div>

      <div>
        <h2 className="facts-title mb-3">Try One of These</h2>
        <ul className="facts-list">
          {CALCULATORS.map(calculator => (
            <li key={calculator.path}>
              <Link href={calculator.path} className="facts-link font-bold">
                {calculator.name}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex gap-6">
          <Link href="/calculators" className="font-bold underline">
            All calculators
          </Link>
          <Link href="/blog" className="font-bold underline">
            All articles
          </Link>
        </p>
      </div>

      <script
        type="application/ld+json"
        data-schema-type="BreadcrumbList"
        dangerouslySetInnerHTML={{ __html: breadcrumbSchemaJson }}
      />
    </div>
  );
}
