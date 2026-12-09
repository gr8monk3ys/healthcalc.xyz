import '../globals.css';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { createOrganizationSchema, createWebsiteSchema } from '@/utils/schema';
import React, { ReactNode } from 'react';
import SkipToMainLink from '@/components/SkipToMainLink';
import { getPublicSiteUrl } from '@/lib/site';
import VercelAnalyticsGate from '@/components/VercelAnalyticsGate';
import LayoutProviders from '@/components/LayoutProviders';
import { fontVariables } from '@/lib/fonts';
import { getAdSensePublisherId } from '@/lib/adsense';

const siteUrl = getPublicSiteUrl();

// Runs before first paint. Each step is isolated so a bad value in one key
// cannot skip the others.
const preferencesBootstrapScript = `(function(){var h=document.documentElement;function read(k,l){try{var ls=window.localStorage;return JSON.parse(ls.getItem(k)||ls.getItem(l))}catch(e){return null}}var d=read('dark-mode-preferences:v1','dark-mode-preferences');if(d&&d.darkMode===true)h.classList.add('dark');var u=read('unit-system-preferences:v1','unit-system-preferences');if(u&&u.unitSystem==='imperial')h.dataset.units='imperial';try{if(new URLSearchParams(location.search).get('embed')==='1')h.dataset.embed='1'}catch(e){}})()`;
const organizationSchemaJson = JSON.stringify(createOrganizationSchema()).replace(/</g, '\\u003c');
const websiteSchemaJson = JSON.stringify(createWebsiteSchema()).replace(/</g, '\\u003c');

export const metadata: Metadata = {
  title: 'HealthCalc - Health and Fitness Calculators',
  description:
    'Your go-to resource for health and fitness calculators. Calculate body fat, BMI, calorie needs, and more.',
  keywords: 'health calculator, fitness calculator, weight management, body fat, BMI, TDEE',
  authors: [{ name: 'HealthCalc Team' }],
  creator: 'HealthCalc',
  publisher: 'HealthCalc',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: 'HealthCalc - Health and Fitness Calculators',
    description:
      'Your go-to resource for health and fitness calculators. Calculate body fat, BMI, calorie needs, and more.',
    url: siteUrl,
    siteName: 'HealthCalc',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'HealthCalc - Health and Fitness Calculators',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HealthCalc - Health and Fitness Calculators',
    description:
      'Your go-to resource for health and fitness calculators. Calculate body fat, BMI, calorie needs, and more.',
    images: ['/images/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  category: 'health',
  // Lets AdSense verify site ownership without loading its script, which
  // only happens after advertising consent.
  other: { 'google-adsense-account': getAdSensePublisherId() },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        {/* Core Web Vitals optimizations */}
        {/* PWA and app settings */}
        <link rel="manifest" href="/manifest.json" />
        {/* A <link>, not metadata.alternates: any page that sets its own
            alternates (a canonical) would replace the inherited RSS entry. */}
        <link rel="alternate" type="application/rss+xml" title="HealthCalc" href="/feed.xml" />
        {/* The header bar is black in both themes. */}
        <meta name="theme-color" content="#0b0b0b" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />

        {/* Mobile web app settings - updated for modern standards */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="HealthCalc" />

        {/* Applies dark mode and unit preference before first paint (prevents
            FOUC). A plain inline script runs as the parser reaches it;
            next/script's beforeInteractive only queues inline code until
            Next's client bundle has loaded, which is after first paint. */}
        <script
          id="preferences-bootstrap"
          dangerouslySetInnerHTML={{ __html: preferencesBootstrapScript }}
        />
      </head>
      <body>
        <LayoutProviders>
          <SkipToMainLink />
          <div className="min-h-screen flex flex-col">
            <Header />
            {/*
              No loading.tsx for this segment on purpose. Every route here is
              prerendered, and a loading boundary makes Next ship the spinner
              first with the real page hidden at the end of the HTML, swapped in
              by script. That swap is a race against first paint and produced a
              0.32 layout shift on the footer (min-h-screen flex column pins it
              to the first screen while the fallback is up). Without the
              boundary the page content is in the server HTML directly.
            */}
            <main id="main-content" className="flex-grow container mx-auto px-4 py-8">
              {children}
            </main>
            <Footer />
          </div>

          {/* Analytics component for tracking */}
          <VercelAnalyticsGate />
        </LayoutProviders>

        {/* Global structured data — SSR so crawlers see it in initial HTML */}
        <script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: organizationSchemaJson }}
        />
        <script
          id="website-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: websiteSchemaJson }}
        />
      </body>
    </html>
  );
}
