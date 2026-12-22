import React from 'react';
import Link from 'next/link';

export const metadata = {
  alternates: { canonical: './' },
  title: 'Health Guides | HealthCalc',
  description:
    'Guides to calories, macros, body composition, heart rate training, walking and running energy, and pregnancy, with the formulas behind each calculator.',
};

interface Guide {
  slug: string;
  title: string;
  description: string;
}

const guides: Guide[] = [
  {
    slug: 'calorie-basics',
    title: 'Calorie Basics',
    description:
      'Where maintenance calories come from, how big a deficit or surplus to set, and how to correct it.',
  },
  {
    slug: 'macro-planning',
    title: 'Macro Planning',
    description:
      'How to turn a calorie target into grams of protein, carbohydrate, and fat for your goal.',
  },
  {
    slug: 'heart-rate-training',
    title: 'Heart Rate Training',
    description:
      'How maximum heart rate is estimated, what the five zones are for, and how to train by them.',
  },
  {
    slug: 'body-composition-guide',
    title: 'Body Composition Guide',
    description:
      'What BMI, body fat, lean mass, and waist size each tell you, and what each one misses.',
  },
  {
    slug: 'walking-running-energy',
    title: 'Walking & Running Energy',
    description:
      'How pace, distance, and body weight turn into calories burned, with or without a tracker.',
  },
  {
    slug: 'pregnancy-health',
    title: 'Pregnancy Health',
    description:
      'How due dates are worked out and how much weight gain is recommended, by starting BMI.',
  },
];

export default function LearnIndexPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-4xl font-black md:text-6xl">Health Guides</h1>
      <p className="mt-3 max-w-2xl text-lg text-ink-2">
        Short explainers that unpack what each metric actually measures, then point you at the
        calculator that puts a number on it.
      </p>

      <ul className="facts-list mt-8">
        {guides.map(guide => (
          <li key={guide.slug}>
            <Link href={`/learn/${guide.slug}`} className="facts-link facts-link--split">
              <h2 className="text-lg font-extrabold">{guide.title}</h2>
              <p className="text-ink-2">{guide.description}</p>
            </Link>
          </li>
        ))}
      </ul>

      <section className="mt-14 max-w-[44rem] space-y-4">
        <h2 className="facts-title border-t-4 border-ink pt-3">What These Guides Cover</h2>
        <p>
          Each guide takes one area of health and fitness, explains the measurements involved, and
          shows the formulas our calculators use, with a worked example you can check by hand. The
          calorie and macro guides cover energy balance, the Mifflin-St Jeor equation, activity
          multipliers, and the accepted ranges for protein, carbohydrate, and fat. The body
          composition guide compares BMI, body fat percentage, lean mass, and waist measurements.
          The heart rate guide explains maximum heart rate formulas and training zones, the walking
          and running guide covers MET-based calorie estimates and step counts, and the pregnancy
          guide covers due dates and weight gain recommendations.
        </p>
        <h2 className="facts-title border-t-4 border-ink pt-3">How to Read a Calculator Result</h2>
        <p>
          Every calculator on this site turns a few inputs into an estimate using a published
          equation or guideline. Those equations describe averages from research groups, so a result
          tells you where a typical person with your inputs would land, not exactly where you are. A
          maintenance calorie estimate can be off by a few hundred calories for an individual, and a
          maximum heart rate formula can miss by ten beats per minute or more. Treat it as a
          starting point. Act on it, watch what actually happens over a few weeks, then adjust.
        </p>
        <p>
          How you measure matters as much as which formula you use. Weigh yourself at the same time
          of day, measure your waist the same way each time, and keep the same device or method when
          you compare results over time. Small changes in technique often look like real progress or
          setbacks.
        </p>
        <h2 className="facts-title border-t-4 border-ink pt-3">When to See a Clinician</h2>
        <p>
          These guides are general education, not medical advice. Talk to a doctor, midwife, or
          registered dietitian before acting on a result if you are pregnant, have a chronic
          condition such as diabetes, heart disease, or kidney disease, take medication that affects
          heart rate or blood sugar, or have a history of disordered eating. Seek prompt care for
          symptoms such as chest pain, fainting, or unexplained weight change. Each guide ends with
          the references it draws on, so you can read the original sources.
        </p>
      </section>

      <p className="mt-10">
        <Link href="/calculators" className="font-bold underline">
          Browse all calculators
        </Link>
      </p>
    </div>
  );
}
