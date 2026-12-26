import React from 'react';
import Link from 'next/link';
import { CALCULATOR_CATALOG } from '@/constants/calculatorCatalog';

export const metadata = {
  title: 'About Us | HealthCalc',
  description:
    'Learn about HealthCalc, our mission, and the science behind our health and fitness calculators.',
  alternates: {
    canonical: './',
  },
};

export default function AboutPage() {
  return (
    <div className="facts-doc mx-auto max-w-[44rem]">
      <h1 className="mb-6 text-4xl font-black md:text-5xl">About HealthCalc</h1>

      <div className="neumorph mb-10">
        <h2 className="text-2xl font-semibold mb-4">What We Do</h2>
        <p className="mb-4 text-gray-600 dark:text-gray-400">
          HealthCalc is a collection of {CALCULATOR_CATALOG.length} health and fitness calculators.
          Body fat, BMI, TDEE, macros, calorie deficit planning, and dozens more. Each one runs a
          published, peer-reviewed formula on the numbers you type in, and gives you a result you
          can actually use.
        </p>
        <p className="text-gray-600 dark:text-gray-400">
          That is the whole idea. No accounts required, no paywalls, no selling your data. The
          calculations happen in your browser. We built the site because most online health
          calculators are either buried in ads or use outdated equations, and we thought that was a
          solvable problem.
        </p>
      </div>

      <div className="neumorph mb-10">
        <h2 className="text-2xl font-semibold mb-4">How the Calculators Work</h2>
        <p className="mb-4 text-gray-600 dark:text-gray-400">
          Every calculator cites the specific formula it uses. Body fat estimation relies on the
          U.S. Navy circumference method, Jackson-Pollock skinfold equations, or BMI-derived
          correlations depending on what inputs you provide. Energy expenditure calculations use the
          Mifflin-St Jeor equation, which a 2005 meta-analysis in the{' '}
          <em>Journal of the American Dietetic Association</em> found to be the most accurate
          predictive equation for resting metabolic rate in healthy adults.
        </p>
        <p className="mb-4 text-gray-600 dark:text-gray-400">
          We pick formulas based on what the research actually supports, not what is easiest to
          implement. When a newer study supersedes an older method, we update. The Mifflin-St Jeor
          equation replaced Harris-Benedict here years ago for exactly that reason.
        </p>
        <p className="text-gray-600 dark:text-gray-400">
          These are still estimates. A DEXA scan will always beat a circumference formula. If you
          are making medical decisions, talk to a doctor who can order proper lab work. Our
          calculators are a good starting point, not a diagnosis.
        </p>
      </div>

      <div className="neumorph mb-10">
        <h2 className="text-2xl font-semibold mb-4">Who Writes the Content</h2>
        <p className="mb-4 text-gray-600 dark:text-gray-400">
          HealthCalc is built and written by one software engineer, not a medical team. Each
          calculator is checked against the published formula it cites, and its results are tested
          against hand-computed reference values.
        </p>
        <p className="text-gray-600 dark:text-gray-400">
          You can read more about how pages are checked on the{' '}
          <Link href="/about/editorial" className="font-bold underline">
            editorial standards
          </Link>{' '}
          page.
        </p>
      </div>

      <div className="neumorph mb-10">
        <h2 className="text-2xl font-semibold mb-4">Privacy</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Your numbers stay in your browser. Calculations run client-side. We do not send your
          height, weight, or any other inputs to a server unless you explicitly choose to save
          results to an account. If you do create an account, your saved data is protected by
          row-level security so only you can access it. We do not sell or share user data.
        </p>
      </div>

      <Link href="/calculators" className="ui-btn-primary">
        See All Calculators
      </Link>
    </div>
  );
}
