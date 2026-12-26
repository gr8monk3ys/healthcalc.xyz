import React from 'react';
import Link from 'next/link';
import AdBlock from '@/components/AdBlock';

const EVENTS = [
  {
    name: '3 Repetition Maximum Deadlift',
    what: 'You lift a hex bar for three continuous repetitions, as heavy as you can. You have at most two attempts.',
    tips: [
      'Stand in the middle of the bar with your feet about hip to shoulder width apart.',
      'Keep your back flat and push through the floor.',
      'Stand up fully on each repetition and lower the bar under control.',
    ],
  },
  {
    name: 'Hand-Release Push-Up',
    what: 'You do as many correct repetitions as you can in two minutes. Your hands leave the ground at the bottom of each one.',
    tips: [
      'Keep your body in a straight line. A repetition that loses it does not count.',
      'The only authorized rest position is the front leaning rest, which is the top of the push-up.',
      'Start at a pace you can hold. An early sprint tends to cost repetitions later.',
    ],
  },
  {
    name: 'Sprint-Drag-Carry',
    what: 'You do five 50-meter shuttles for time: sprint, drag a 90 lb sled, move sideways, carry two 40 lb kettlebells, then sprint again.',
    tips: [
      'Practice the changeovers. Fumbling with the sled straps or the kettlebells costs time.',
      'Stay low on the drag and take short, quick steps.',
      'Leave something for the last sprint.',
    ],
  },
  {
    name: 'Plank',
    what: 'You hold a plank for as long as you can, in a straight line from head to heels.',
    tips: [
      'Keep breathing. Holding your breath makes it harder.',
      'You get one verbal warning to fix your position.',
      'The event ends if anything but your feet, forearms or fists and palms touches the ground.',
    ],
  },
  {
    name: 'Two-Mile Run',
    what: 'You run two miles for time on a measured course.',
    tips: [
      'Run even splits. Going out too fast usually costs more than it gains.',
      'Practice running on tired legs, because this event comes last.',
    ],
  },
];

const CompleteACFTGuidePageContent = (
  <div className="max-w-4xl mx-auto">
    <div className="mb-8">
      <span className="text-sm font-bold">Military Fitness</span>
      <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
        Army Fitness Test (AFT) Guide: The Five Events and How to Pass
      </h1>
      <p className="text-gray-500 italic">
        Published: January 8, 2026 &bull; Updated December 26, 2026 &bull; 3 min read
      </p>
    </div>

    <div className="prose prose-lg max-w-none">
      <div className="neumorph p-6 rounded-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="space-y-2">
          <li>
            The Army Fitness Test replaced the Army Combat Fitness Test (ACFT) as the test of record
            on June 1, 2025.
          </li>
          <li>
            It has five events. The standing power throw was dropped, and the rest of the ACFT
            events stayed.
          </li>
          <li>
            You need 60 points in every event. The general standard also needs 300 in total, and the
            combat standard needs 350.
          </li>
          <li>
            The{' '}
            <Link href="/acft-calculator" className="text-accent hover:underline">
              AFT calculator
            </Link>{' '}
            scores your practice results on the official tables.
          </li>
        </ul>
      </div>

      <AdBlock format="horizontal" />

      <h2 className="text-2xl font-bold mt-8 mb-4">Why the test changed</h2>
      <p>
        The Army removed the standing power throw in 2025. It said the event was not building
        fitness and readiness effectively and carried a higher risk of overuse injury. The new test
        also added a separate standard for combat specialties.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">The five events</h2>
      <p>The Army lists them in this order. The tips are general advice, not official rules.</p>
      {EVENTS.map((event, index) => (
        <div key={event.name} className="neumorph p-6 rounded-lg my-4">
          <h3 className="text-xl font-semibold mb-3">
            {index + 1}. {event.name}
          </h3>
          <p>{event.what}</p>
          <ul className="list-disc list-outside pl-5 mt-3 space-y-1">
            {event.tips.map(tip => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      ))}

      <h2 className="text-2xl font-bold mt-8 mb-4">How it is scored</h2>
      <p>
        Each event is worth up to 100 points, so the maximum is 500. The general standard has
        separate tables for men and women. The combat standard has one table for everyone in a
        designated combat specialty. Both change with age.
      </p>
      <p>
        For example, a man aged 22 to 26 needs these results for 60 points: a 150 lb deadlift, 14
        push-ups, 2:31 on the sprint-drag-carry, a 1:25 plank and a 19:45 two-mile run. A woman the
        same age on the general standard needs 120 lb, 11 push-ups, 3:15, 1:25 and 22:45.
      </p>
      <p>
        The{' '}
        <Link
          href="/blog/acft-scoring-standards-what-you-need"
          className="text-accent hover:underline"
        >
          scoring guide
        </Link>{' '}
        has the pass and maximum standards for every age group.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Test day</h2>
      <ul className="list-disc list-outside pl-5 space-y-2">
        <li>Eat something you have eaten before training. Test day is a bad day for new food.</li>
        <li>Warm up before the deadlift with lighter lifts.</li>
        <li>Keep moving and sip water between events.</li>
        <li>
          Know your 60 point standard for each event, so you know what you have to reach first.
        </li>
        <li>
          If you are injured, ill or on a profile, talk to your medical provider and your unit
          before you test. Stop if you have chest pain, faintness or unusual shortness of breath,
          and get medical help.
        </li>
      </ul>

      <div className="neumorph p-6 rounded-lg my-8">
        <h2 className="text-xl font-semibold mb-4">See where you stand</h2>
        <p>
          Score a practice test, find your lowest event and train that one first. The{' '}
          <Link
            href="/blog/acft-training-plan-event-breakdown"
            className="text-accent hover:underline"
          >
            sample training plan
          </Link>{' '}
          covers each event.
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
            . Events, equipment, standards and dates.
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
        </ul>
      </div>
    </div>
  </div>
);

export default function CompleteACFTGuidePage() {
  return CompleteACFTGuidePageContent;
}
