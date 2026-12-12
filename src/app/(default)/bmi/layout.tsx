import type { Metadata } from 'next';
import { ReactNode } from 'react';
import { buildLanguageAlternates } from '@/i18n/alternates';

export const metadata: Metadata = {
  title: 'BMI Calculator for Adults and Children | HealthCalc',
  description:
    'Calculate your body mass index in metric or imperial units, see your BMI category and healthy weight range, with age-based BMI percentiles for children.',
  keywords: 'BMI calculator, body mass index, healthy weight, weight calculator, BMI chart',
  alternates: {
    ...buildLanguageAlternates('/bmi'),
  },
  openGraph: {
    title: 'BMI Calculator for Adults and Children | HealthCalc',
    description:
      'Calculate your body mass index in metric or imperial units, see your BMI category and healthy weight range, with age-based BMI percentiles for children.',
    type: 'website',
    url: './',
    images: [
      {
        url: '/images/calculators/bmi-calculator.jpg',
        width: 1200,
        height: 630,
        alt: 'BMI Calculator',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BMI Calculator for Adults and Children | HealthCalc',
    description:
      'Calculate your body mass index in metric or imperial units, see your BMI category and healthy weight range, with age-based BMI percentiles for children.',
    images: ['/images/calculators/bmi-calculator.jpg'],
  },
};

export default function BMILayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
