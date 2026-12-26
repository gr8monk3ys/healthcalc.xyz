import type { Metadata } from 'next';
import { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Army Fitness Test (AFT) Calculator, formerly ACFT | HealthCalc',
  description:
    'Score all five Army Fitness Test (AFT) events on the official tables by age and sex, for the general or combat standard. The AFT replaced the ACFT in June 2025.',
  keywords:
    'AFT calculator, army fitness test calculator, AFT score chart, ACFT calculator, AFT standards, army PT test',
  alternates: {
    canonical: './',
  },
  openGraph: {
    title: 'Army Fitness Test (AFT) Calculator, formerly ACFT | HealthCalc',
    description:
      'Score all five Army Fitness Test (AFT) events on the official tables by age and sex, for the general or combat standard. The AFT replaced the ACFT in June 2025.',
    type: 'website',
    url: './',
    images: [
      {
        url: '/images/calculators/acft-calculator.jpg',
        width: 1200,
        height: 630,
        alt: 'Army Fitness Test calculator',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Army Fitness Test (AFT) Calculator, formerly ACFT | HealthCalc',
    description:
      'Score all five Army Fitness Test (AFT) events on the official tables by age and sex, for the general or combat standard. The AFT replaced the ACFT in June 2025.',
    images: ['/images/calculators/acft-calculator.jpg'],
  },
};

export default function ACFTCalculatorLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
