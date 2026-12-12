import type { Metadata } from 'next';
import { ReactNode } from 'react';
import { buildLanguageAlternates } from '@/i18n/alternates';

export const metadata: Metadata = {
  title: 'TDEE Calculator: Daily Calorie Needs | HealthCalc',
  description:
    'Estimate your total daily energy expenditure from BMR and activity level with Mifflin-St Jeor, Harris-Benedict or Katch-McArdle, then set calories for your goal.',
  keywords:
    'TDEE calculator, total daily energy expenditure, calorie calculator, BMR calculator, daily calorie needs',
  alternates: {
    ...buildLanguageAlternates('/tdee'),
  },
  openGraph: {
    title: 'TDEE Calculator: Daily Calorie Needs | HealthCalc',
    description:
      'Estimate your total daily energy expenditure from BMR and activity level with Mifflin-St Jeor, Harris-Benedict or Katch-McArdle, then set calories for your goal.',
    type: 'website',
    url: './',
    images: [
      {
        url: '/images/calculators/tdee-calculator.jpg',
        width: 1200,
        height: 630,
        alt: 'TDEE Calculator',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TDEE Calculator: Daily Calorie Needs | HealthCalc',
    description:
      'Estimate your total daily energy expenditure from BMR and activity level with Mifflin-St Jeor, Harris-Benedict or Katch-McArdle, then set calories for your goal.',
    images: ['/images/calculators/tdee-calculator.jpg'],
  },
};

export default function TDEELayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
