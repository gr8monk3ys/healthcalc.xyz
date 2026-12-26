import React from 'react';
import Link from 'next/link';
import AdBlock from '@/components/AdBlock';

const EVENT_TRAINING = [
  {
    name: 'Deadlift',
    items: [
      'Weeks 1 to 3: hex bar deadlift, 4 sets of 5 at a weight that leaves you a few repetitions in reserve. On a second day, Romanian deadlifts, 3 sets of 8.',
      'Weeks 4 to 6: work up to a heavy set of 3, then 3 lighter sets of 3. Add weight only while your form holds.',
      'Week 7: test three repetitions. Week 8: a few light sets only.',
    ],
  },
  {
    name: 'Hand-release push-ups',
    items: [
      'Weeks 1 to 3: 3 sets of push-ups that stop well short of failure, plus a bench or overhead press for strength.',
      'Weeks 4 to 6: add a set and shorten the rest. Once a week, do timed one-minute sets.',
      'Week 7: a full two-minute test. Week 8: two easy sets.',
    ],
  },
  {
    name: 'Sprint-drag-carry',
    items: [
      'Weeks 1 to 3: practice the parts alone. Drag the sled, carry the kettlebells, shuffle sideways, and run short sprints with full rest.',
      'Weeks 4 to 6: run the full event once a week and time it. Practice the changeovers.',
      'Week 7: a full effort. Week 8: one easy run-through.',
    ],
  },
  {
    name: 'Plank',
    items: [
      'Weeks 1 to 3: 3 holds that end before your form breaks, plus dead bugs or bird dogs.',
      'Weeks 4 to 6: make the holds a little longer each week.',
      'Week 7: a maximum hold. Week 8: one short hold.',
    ],
  },
  {
    name: 'Two-mile run',
    items: [
      'Weeks 1 to 3: three runs a week. Two are easy enough to talk through. One is a steady run at a comfortably hard pace.',
      'Weeks 4 to 6: swap one easy run for intervals, such as 6 x 400 meters at your goal pace with rest between. Your goal 400-meter split is your goal time divided by 8, so 18:00 is 2:15.',
      'Week 7: a two-mile time trial. Week 8: two short, easy runs.',
    ],
  },
];

const SAMPLE_WEEK = [
  ['Monday', 'Presses, push-up sets and dead bugs'],
  ['Tuesday', 'Warm-up, run intervals and an easy cooldown'],
  ['Wednesday', 'Heavy deadlift sets, lighter sets and plank holds'],
  ['Thursday', 'Rest or a walk'],
  ['Friday', 'Sprint-drag-carry practice, then a short easy run'],
  ['Saturday', 'Steady run at a comfortably hard pace'],
  ['Sunday', 'Rest'],
] as const;

const CELL = 'border border-gray-300 dark:border-gray-600 px-4 py-2 text-left';

const ACFTTrainingPlanPageContent = (
  <div className="max-w-4xl mx-auto">
    <div className="mb-8">
      <span className="text-sm font-bold">Military Fitness</span>
      <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
        Army Fitness Test Training: A Sample 8-Week Plan
      </h1>
      <p className="text-gray-500 italic">
        Published: January 15, 2026 &bull; Updated December 26, 2026 &bull; 3 min read
      </p>
    </div>

    <div className="prose prose-lg max-w-none">
      <div className="neumorph p-6 rounded-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="space-y-2">
          <li>
            This plan covers the five events of the Army Fitness Test (AFT), which replaced the ACFT
            on June 1, 2025. The standing power throw is no longer tested.
          </li>
          <li>
            Every event needs 60 points, so your weakest event comes first. Find it with the{' '}
            <Link href="/acft-calculator" className="text-accent hover:underline">
              AFT calculator
            </Link>
            .
          </li>
          <li>Three weeks build a base, three add intensity, and two test and rest.</li>
          <li>
            It is a sample, not a program written for you. Change it to fit your fitness, your
            duties and any profile.
          </li>
        </ul>
      </div>

      <div className="neumorph p-6 rounded-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Before you start</h2>
        <p>
          See a clinician first if you are injured, have a heart, lung or metabolic condition, or
          are coming back from pregnancy or surgery. Stop an exercise that causes pain. If the pain
          does not settle, get it checked. Get medical help for chest pain, fainting or unusual
          shortness of breath.
        </p>
      </div>

      <AdBlock format="horizontal" />

      <h2 className="text-2xl font-bold mt-8 mb-4">The three phases</h2>
      <ul className="list-disc list-outside pl-5 space-y-2">
        <li>
          <strong>Weeks 1 to 3, base:</strong> learn the movements with moderate weights and easy
          runs.
        </li>
        <li>
          <strong>Weeks 4 to 6, build:</strong> lift heavier, run intervals, and practice events
          back to back so you get used to running on tired legs.
        </li>
        <li>
          <strong>Weeks 7 and 8, test and taper:</strong> do a full practice test in week 7, then
          cut the volume and rest in week 8.
        </li>
      </ul>

      <h2 className="text-2xl font-bold mt-8 mb-4">Training for each event</h2>
      {EVENT_TRAINING.map(event => (
        <div key={event.name} className="neumorph p-6 rounded-lg my-4">
          <h3 className="text-xl font-semibold mb-3">{event.name}</h3>
          <ul className="list-disc list-outside pl-5 space-y-1">
            {event.items.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}

      <h2 className="text-2xl font-bold mt-8 mb-4">A sample week in the build phase</h2>
      <div className="overflow-x-auto my-6">
        <table className="min-w-full border-collapse border border-gray-300 dark:border-gray-600 text-sm">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800">
              <th className={CELL}>Day</th>
              <th className={CELL}>Training</th>
            </tr>
          </thead>
          <tbody>
            {SAMPLE_WEEK.map(([day, training]) => (
              <tr key={day}>
                <th scope="row" className={`${CELL} font-semibold`}>
                  {day}
                </th>
                <td className={CELL}>{training}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-bold mt-8 mb-4">Recovery</h2>
      <p>
        Sleep and food matter as much as the sessions. The American Academy of Sleep Medicine and
        the Sleep Research Society recommend 7 or more hours a night for adults. If you are losing
        weight without meaning to, eat more. Take the rest days.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">The last week</h2>
      <p>
        Cut the amount of training, but keep a few short, faster efforts so you do not feel flat. Do
        no heavy lifting or hard running in the last two or three days. Eat and drink what you
        normally do.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Track your progress</h2>
      <p>
        Score a practice test at the start, in week 4 and in week 7. Compare events, not only the
        total, because one event under 60 fails the test.
      </p>
      <p className="mt-4">
        <Link
          href="/acft-calculator"
          className="inline-block bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors"
        >
          Open the AFT Calculator
        </Link>
      </p>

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
            . Events and standards.
          </li>
          <li>
            Watson, N. F., et al. (2015).{' '}
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4434546/"
              className="text-accent hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Recommended amount of sleep for a healthy adult
            </a>
            . Sleep, 38(6), 843-844.
          </li>
          <li>
            Mujika, I., & Padilla, S. (2003). Scientific bases for precompetition tapering
            strategies. Medicine and Science in Sports and Exercise, 35(7), 1182-1187.
          </li>
        </ul>
      </div>
    </div>
  </div>
);

export default function ACFTTrainingPlanPage() {
  return ACFTTrainingPlanPageContent;
}
