import React from 'react';
import Link from 'next/link';
import AdBlock from '@/components/AdBlock';
import AftStandardsTable from '@/components/calculators/acftCalculator/AftStandardsTable';

const ACFTScoringStandardsPageContent = (
  <div className="max-w-4xl mx-auto">
    <div className="mb-8">
      <span className="text-sm font-bold">Military Fitness</span>
      <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
        Army Fitness Test Scoring: Standards by Age and Sex
      </h1>
      <p className="text-gray-500 italic">
        Published: January 22, 2026 &bull; Updated December 26, 2026 &bull; 3 min read
      </p>
    </div>

    <div className="prose prose-lg max-w-none">
      <div className="neumorph p-6 rounded-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="space-y-2">
          <li>
            The Army Fitness Test (AFT) replaced the ACFT on June 1, 2025. It has five events, for a
            maximum of 500 points.
          </li>
          <li>You need at least 60 points in every event, on either standard.</li>
          <li>The general standard needs 300 points in total. The combat standard needs 350.</li>
          <li>
            Use the{' '}
            <Link href="/acft-calculator" className="text-accent hover:underline">
              AFT calculator
            </Link>{' '}
            to score your own numbers for your age group.
          </li>
        </ul>
      </div>

      <AdBlock format="horizontal" />

      <h2 className="text-2xl font-bold mt-8 mb-4">How scoring works</h2>
      <p>
        Each event scores 0 to 100 points from the Army’s tables. The five scores are added up. If
        your result falls between two rows, you get the score of the last standard you met.
      </p>
      <p>
        A high total does not make up for a weak event. Four scores of 100 and one of 59 is a failed
        test.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">General and combat standards</h2>
      <ul className="list-disc list-outside pl-5 space-y-2">
        <li>
          <strong>General:</strong> 300 points in total. Men and women have separate tables, and
          both change with age.
        </li>
        <li>
          <strong>Combat:</strong> 350 points in total, for Soldiers in designated combat
          specialties. Men and women share one table, which changes with age. It is the same as the
          men’s table.
        </li>
      </ul>
      <p>
        The combat standard took effect on January 1, 2026 for the active component and on June 1,
        2026 for the Reserve and National Guard. Your unit can tell you which standard applies to
        you.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">What it takes to pass and to max each event</h2>
      <p>
        These are the 60 and 100 point standards in the tables that took effect on June 1, 2025.
      </p>
      <AftStandardsTable event="deadlift" />
      <AftStandardsTable event="handReleasePushups" />
      <AftStandardsTable event="sprintDragCarry" />
      <AftStandardsTable event="plank" />
      <AftStandardsTable event="twoMileRun" />
      <p>
        The full tables, with every score in between, are in the{' '}
        <a
          href="https://www.army.mil/e2/downloads/rv7/aft/AFT_Scoring_Scales_250601.pdf"
          className="text-accent hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Army’s scoring PDF
        </a>
        .
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">What changed from the ACFT</h2>
      <ul className="list-disc list-outside pl-5 space-y-2">
        <li>The standing power throw is gone, so there are five events instead of six.</li>
        <li>The maximum is 500 points instead of 600.</li>
        <li>There is a separate, higher standard for combat specialties.</li>
        <li>
          An old ACFT total does not convert to an AFT total. Score each event again on the new
          tables.
        </li>
      </ul>

      <h2 className="text-2xl font-bold mt-8 mb-4">Scores and promotion</h2>
      <p>
        The Army says the general standard applies to promotion actions from October 1, 2025, and
        the combat standard from January 1, 2026. Check the current rules with your S-1 before you
        rely on a score.
      </p>

      <div className="neumorph p-6 rounded-lg my-8">
        <h2 className="text-xl font-semibold mb-4">Score your own numbers</h2>
        <p>
          Enter your five results, your age group and your standard. The calculator shows the points
          for each event and what 60 points takes in any event you miss.
        </p>
        <p className="mt-4">
          <Link
            href="/acft-calculator"
            className="inline-block bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors"
          >
            Open the AFT Calculator
          </Link>
        </p>
      </div>

      <div className="mt-12 border-t pt-8">
        <h3 className="text-xl font-semibold mb-4">References</h3>
        <ul className="space-y-3 text-sm text-gray-600">
          <li>
            U.S. Army.{' '}
            <a
              href="https://www.army.mil/aft/"
              className="text-accent hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Army Fitness Test
            </a>
            . Events, standards and dates.
          </li>
          <li>
            U.S. Army.{' '}
            <a
              href="https://www.army.mil/e2/downloads/rv7/aft/AFT_Scoring_Scales_250601.pdf"
              className="text-accent hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              AFT Scoring Tables
            </a>
            , effective June 1, 2025.
          </li>
          <li>
            U.S. Army.{' '}
            <a
              href="https://www.army.mil/article/285501/army_introduces_new_fitness_test_for_2025"
              className="text-accent hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Army introduces new fitness test for 2025
            </a>
            . May 14, 2025.
          </li>
        </ul>
      </div>
    </div>
  </div>
);

export default function ACFTScoringStandardsPage() {
  return ACFTScoringStandardsPageContent;
}
