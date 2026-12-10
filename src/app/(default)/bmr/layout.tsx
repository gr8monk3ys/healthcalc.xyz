import type { Metadata } from 'next';
import { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'BMR Calculator: Calories Burned at Rest | HealthCalc',
  description:
    'Calculate your basal metabolic rate, the calories your body burns at rest, using the Mifflin-St Jeor or Katch-McArdle formula, in metric or imperial units.',
  keywords:
    'BMR calculator, basal metabolic rate, Mifflin-St Jeor, Katch-McArdle, calories at rest',
  alternates: {
    canonical: './',
  },
  openGraph: {
    title: 'BMR Calculator: Calories Burned at Rest | HealthCalc',
    description:
      'Calculate your basal metabolic rate, the calories your body burns at rest, using the Mifflin-St Jeor or Katch-McArdle formula, in metric or imperial units.',
    type: 'website',
    url: './',
    images: [
      {
        url: '/images/calculators/bmr-calculator.jpg',
        width: 1200,
        height: 630,
        alt: 'BMR Calculator',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BMR Calculator: Calories Burned at Rest | HealthCalc',
    description:
      'Calculate your basal metabolic rate, the calories your body burns at rest, using the Mifflin-St Jeor or Katch-McArdle formula, in metric or imperial units.',
    images: ['/images/calculators/bmr-calculator.jpg'],
  },
};

export default function BMRLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
