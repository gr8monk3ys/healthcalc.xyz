import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import AdBlock from '@/components/AdBlock';
import RelatedCalculatorLinks from '@/components/RelatedCalculatorLinks';
import RelatedGuides from '@/components/RelatedGuides';
import StructuredData from '@/components/StructuredData';

export const metadata: Metadata = {
  title: 'How Fast Can You Build Muscle? Realistic Expectations | HealthCalc Blog',
  description:
    'Learn realistic muscle gain rates based on the Alan Aragon model. Understand why newbie gains are real and what to expect as you advance.',
  keywords:
    'muscle building, muscle gain rate, Alan Aragon model, newbie gains, progressive overload, muscle growth timeline, hypertrophy, natural muscle building',
  openGraph: {
    title: 'How Fast Can You Build Muscle? Realistic Expectations | HealthCalc Blog',
    description:
      'Learn realistic muscle gain rates based on the Alan Aragon model. Understand why newbie gains are real and what to expect as you advance.',
    type: 'article',
    url: 'https://www.healthcalc.xyz/blog/how-fast-can-you-build-muscle',
    images: [
      {
        url: '/images/blog/how-fast-can-you-build-muscle.jpg',
        width: 1200,
        height: 630,
        alt: 'How Fast Can You Build Muscle? Realistic Expectations',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Fast Can You Build Muscle? Realistic Expectations | HealthCalc Blog',
    description:
      'Learn realistic muscle gain rates based on the Alan Aragon model. Understand why newbie gains are real and what to expect as you advance.',
    images: ['/images/blog/how-fast-can-you-build-muscle.jpg'],
  },
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'How Fast Can You Build Muscle? Realistic Expectations',
  description:
    'Learn realistic muscle gain rates based on the Alan Aragon model. Understand why newbie gains are real and what to expect as you advance.',
  image: 'https://www.healthcalc.xyz/images/blog/how-fast-can-you-build-muscle.jpg',
  author: {
    '@type': 'Organization',
    name: 'HealthCalc',
    url: 'https://www.healthcalc.xyz',
  },
  publisher: {
    '@type': 'Organization',
    name: 'HealthCalc',
    logo: {
      '@type': 'ImageObject',
      url: 'https://www.healthcalc.xyz/icon-512x512.png',
    },
  },
  datePublished: '2026-02-08',
  dateModified: '2026-02-08',
};

const HowFastCanYouBuildMusclePageContent = (
  <>
    <StructuredData data={articleSchema} />
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <span className="text-sm font-bold">Training</span>
        <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
          How Fast Can You Build Muscle? Realistic Expectations
        </h1>
        <p className="text-gray-500 italic">Published: February 8, 2026 • 12 min read</p>
      </div>

      <div className="prose prose-lg max-w-none">
        <div className="neumorph p-6 rounded-lg mb-8">
          <h2 className="text-xl font-semibold mb-4">Key Takeaways</h2>
          <ul className="space-y-2">
            <li>
              Beginners can gain 1-2 lbs of muscle per month (12-24 lbs in the first year) with
              proper training and nutrition
            </li>
            <li>
              Intermediate lifters (1-2 years of training) see gains slow to 0.5-1 lb per month
            </li>
            <li>
              Advanced lifters are lucky to gain 0.25-0.5 lb of muscle monthly, often requiring
              years for noticeable progress
            </li>
            <li>
              Progressive overload is the only training principle that truly matters for muscle
              growth
            </li>
            <li>
              Most social media transformations are misleading due to lighting, angles, flexing, and
              sometimes pharmaceuticals
            </li>
          </ul>
        </div>

        <AdBlock format="horizontal" />

        <p>
          Building muscle is slower than social media makes it look. If you expect a magazine cover
          after three months, you’re likely to quit just as the training starts to work.
        </p>

        <p>
          This guide gives realistic rates for each training level, what changes them, and how to
          track your own.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">
          The Alan Aragon Model: What to Actually Expect
        </h2>

        <p>
          Alan Aragon, one of the most respected figures in evidence-based nutrition, developed a
          simple model for realistic muscle gain expectations. It’s based on your training
          experience level, not your age or genetics (though those matter too, as covered below).
        </p>

        <div className="neumorph p-6 rounded-lg my-6">
          <h3 className="text-xl font-semibold mb-4">The Aragon Model for Natural Muscle Gain</h3>
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">Training Level</th>
                <th className="text-left py-2">Monthly Gain</th>
                <th className="text-left py-2">Annual Potential</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-2">Beginner (Year 1)</td>
                <td className="py-2">1-2 lbs/month</td>
                <td className="py-2">12-24 lbs</td>
              </tr>
              <tr className="border-b">
                <td className="py-2">Intermediate (Years 2-3)</td>
                <td className="py-2">0.5-1 lb/month</td>
                <td className="py-2">6-12 lbs</td>
              </tr>
              <tr>
                <td className="py-2">Advanced (Year 4+)</td>
                <td className="py-2">0.25-0.5 lb/month</td>
                <td className="py-2">3-6 lbs</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          These numbers assume you’re doing everything right: training consistently with progressive
          overload, eating adequate protein and calories, sleeping well, and recovering properly.
          Most people aren’t doing everything right, so their actual gains will be on the lower end
          of these ranges or below them.
        </p>

        <p>
          Notice something important: the numbers get dramatically smaller as you advance. This
          isn’t a failure of your training program. It’s biology. Your body has a genetic ceiling
          for muscle mass, and the closer you get to it, the harder your body fights to stay there.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">
          Newbie Gains Are Real (But They Won’t Last)
        </h2>

        <p>
          If you’re brand new to lifting, you’re in the best position you’ll ever be in for building
          muscle. Seriously. Your first year of proper training is a one-time opportunity that you
          can never get back.
        </p>

        <p>
          When you’re untrained, your muscles are extremely sensitive to the stimulus of resistance
          training. Your body is so far below its genetic potential that it responds to almost any
          reasonable program. You could probably gain muscle doing bodyweight squats in your living
          room for the first few months.
        </p>

        <div className="neumorph p-6 rounded-lg my-6">
          <h3 className="text-xl font-semibold mb-2">Why Beginners Gain Muscle Faster</h3>
          <ul className="list-disc list-outside pl-5 mt-4">
            <li>
              <strong>Neural adaptations happen quickly:</strong> Your nervous system learns to
              recruit muscle fibers more efficiently, allowing you to lift heavier weights faster
            </li>
            <li>
              <strong>Muscle protein synthesis stays elevated longer:</strong> After a workout,
              beginners maintain elevated protein synthesis for 48+ hours versus 24-36 hours for
              trained individuals
            </li>
            <li>
              <strong>You’re far from your genetic ceiling:</strong> Your body has plenty of “room”
              to grow without hitting biological resistance
            </li>
            <li>
              <strong>Recovery is faster:</strong> You’re not generating as much muscle damage or
              systemic fatigue as advanced lifters
            </li>
          </ul>
        </div>

        <p>
          The first year of serious training usually brings the most visible change you will see.
        </p>

        <p>
          Those newbie gains don’t last. Progress slows as the first year ends. That doesn’t mean
          your program got worse. It means you’re no longer a beginner.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">
          The Intermediate Plateau: Welcome to the Grind
        </h2>

        <p>
          After your first year of training, you enter the intermediate phase. This is where most
          people’s enthusiasm dies. Progress becomes slow enough that you can’t see month-to-month
          changes in the mirror. You might look exactly the same in March as you did in January,
          even though you’ve been consistent with training and nutrition.
        </p>

        <p>
          During years two and three of training, you’re looking at roughly 6-12 pounds of muscle
          gain per year if everything goes well. That’s 0.5-1 lb per month. Consider that a pound of
          muscle spread across your entire body is basically invisible. You need several months of
          consistent gains before you’ll notice a visible difference.
        </p>

        <div className="neumorph p-6 rounded-lg my-6">
          <h3 className="text-xl font-semibold mb-2">Why the Intermediate Phase Is Brutal</h3>
          <p className="mt-4">
            This is where most people quit or start looking for shortcuts. The psychological
            challenge of training hard for months with minimal visible progress is real. Here’s what
            makes it difficult:
          </p>
          <ul className="list-disc list-outside pl-5 mt-4">
            <li>Progress is slow enough that motivation from visible results disappears</li>
            <li>
              You can no longer make progress by just “trying harder” or adding random exercises
            </li>
            <li>Small mistakes in programming, nutrition, or recovery have bigger consequences</li>
            <li>Your training needs to become more sophisticated to drive adaptation</li>
          </ul>
        </div>

        <p>
          The intermediate phase is where you learn whether you actually enjoy training or if you
          were just chasing the rapid changes of being a beginner. Slower progress makes this an
          easy point to quit.
        </p>

        <p>
          But if you can push through it, if you can find satisfaction in small strength gains and
          trust the process even when the mirror isn’t showing much, you’ll come out the other side
          with a level of muscle development that puts you well above average.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">
          Advanced Lifters: Years of Work for Pounds of Muscle
        </h2>

        <p>
          Once you’ve been training seriously for four or more years, you enter the advanced phase.
          At this point, you’re looking at 3-6 pounds of muscle per year. That’s 0.25-0.5 lbs per
          month. Half a pound per month. You could go an entire quarter of the year and gain maybe
          1.5 pounds of muscle.
        </p>

        <p>
          This is why advanced bodybuilders and powerlifters talk about “making a small improvement
          to their squat over the off-season” or “adding a bit of thickness to their back this
          year.” They’re not being humble. They’re being realistic about what’s actually achievable.
        </p>

        <div className="neumorph p-6 rounded-lg my-6">
          <h3 className="text-xl font-semibold mb-2">The Advanced Lifter Reality</h3>
          <p className="mt-4">
            At this level, muscle building becomes more art than science. The general principles
            still apply, but the margin for error is razor thin:
          </p>
          <ul className="list-disc list-outside pl-5 mt-4">
            <li>You might need to gain 10-15 pounds of body weight to add 3 pounds of muscle</li>
            <li>A single bad week of sleep can kill weeks of potential progress</li>
            <li>
              Your training needs to be precisely periodized with attention to volume, intensity,
              and recovery
            </li>
            <li>
              Protein timing, nutrient partitioning, and other details that don’t matter for
              beginners start to matter
            </li>
          </ul>
        </div>

        <p>
          At this stage a bulking phase can add more fat than muscle, and some years bring no clear
          progress at all.
        </p>

        <p>
          Small gains still add up. A few pounds a year is hard to see month to month and easy to
          see over three years.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">
          Factors That Affect Your Rate of Muscle Gain
        </h2>

        <p>
          The Aragon model gives you baseline expectations, but individual results vary widely. Some
          people gain muscle faster than predicted. Others gain slower. Here are the main factors
          that determine where you’ll fall:
        </p>

        <div className="neumorph p-6 rounded-lg my-6">
          <h3 className="text-xl font-semibold mb-4">Genetics</h3>
          <p>
            Some people respond to resistance training much more than others. Your muscle fiber type
            distribution, hormone levels, myostatin production, and dozens of other genetic factors
            influence how quickly you build muscle.
          </p>
          <p className="mt-4">
            You can’t change this. You can optimize what you’ve been given, but you can’t become a
            genetic outlier through effort alone. The sooner you accept your individual response
            rate, the sooner you can stop comparing yourself to people who might have very different
            genetic advantages.
          </p>
        </div>

        <div className="neumorph p-6 rounded-lg my-6">
          <h3 className="text-xl font-semibold mb-4">Age</h3>
          <p>
            If you’re in your teens or twenties, you have naturally higher testosterone and growth
            hormone levels. You recover faster. You build muscle more easily.
          </p>
          <p className="mt-4">
            That doesn’t mean you can’t build muscle after 30, 40, or 50. You absolutely can. But
            the rate will likely be on the lower end of the ranges above. Someone starting at 45
            might gain 8-10 pounds in their first year instead of 18-20.
          </p>
        </div>

        <div className="neumorph p-6 rounded-lg my-6">
          <h3 className="text-xl font-semibold mb-4">Sleep</h3>
          <p>
            This is probably the most underrated factor in muscle growth. If you’re not sleeping 7-9
            hours per night consistently, you’re leaving gains on the table. Period.
          </p>
          <p className="mt-4">
            Your body doesn’t build muscle in the gym. It builds muscle while you sleep.
          </p>
        </div>

        <div className="neumorph p-6 rounded-lg my-6">
          <h3 className="text-xl font-semibold mb-4">Protein Intake</h3>
          <p>
            You need roughly 0.7-1.0 grams of protein per pound of body weight for optimal muscle
            growth. Less than that and you’re limiting your progress. More than that doesn’t provide
            additional benefits (despite what supplement companies tell you).
          </p>
          <p className="mt-4">
            At 180 pounds, that’s 125-180 grams daily. That’s not hard to hit if you’re eating whole
            foods with decent protein content at each meal. Our{' '}
            <Link href="/protein" className="text-accent hover:underline">
              Protein Calculator
            </Link>{' '}
            can help you determine your specific needs.
          </p>
        </div>

        <div className="neumorph p-6 rounded-lg my-6">
          <h3 className="text-xl font-semibold mb-4">Training Quality</h3>
          <p>
            Not all training is created equal. You can spend hours in the gym and build minimal
            muscle if your program sucks. Effective training has a few non-negotiable
            characteristics:
          </p>
          <ul className="list-disc list-outside pl-5 mt-4">
            <li>Progressive overload (more on this below)</li>
            <li>Sufficient volume (generally 10-20 hard sets per muscle group per week)</li>
            <li>Intensity close to failure (within 1-3 reps of failure on most sets)</li>
            <li>Frequency of 2-3 times per week per muscle group</li>
            <li>Proper exercise selection targeting all major movement patterns</li>
          </ul>
        </div>

        <h2 className="text-2xl font-bold mt-8 mb-4">
          Progressive Overload: The Only Principle That Actually Matters
        </h2>

        <p>
          Training splits, exercise selection, tempo and time under tension all matter less than one
          principle: progressive overload.
        </p>

        <p>
          Progressive overload means gradually increasing the demands on your muscles over time. If
          you’re not getting stronger (lifting more weight, doing more reps, or doing more volume)
          over the weeks and months, you’re not building muscle. Simple as that.
        </p>

        <div className="neumorph p-6 rounded-lg my-6">
          <h3 className="text-xl font-semibold mb-4">How to Apply Progressive Overload</h3>
          <p className="mt-4">
            There are several ways to progressively overload your muscles. Pick one or two and apply
            them consistently:
          </p>
          <ul className="list-disc list-outside pl-5 mt-4">
            <li>
              <strong>Add weight:</strong> If you benched 135 lbs for 8 reps last week, try 140 lbs
              for 8 reps this week
            </li>
            <li>
              <strong>Add reps:</strong> If you did 135 lbs for 8 reps last week, try for 9 or 10
              reps this week
            </li>
            <li>
              <strong>Add sets:</strong> If you did 3 sets last week, try 4 sets this week with the
              same weight and reps
            </li>
            <li>
              <strong>Improve form:</strong> If you were doing partial reps, go deeper or control
              the eccentric better
            </li>
            <li>
              <strong>Reduce rest time:</strong> If you rested 3 minutes between sets, try 2.5
              minutes with the same performance
            </li>
          </ul>
        </div>

        <p>
          Keep a training log, even a plain notebook, with every set, rep and weight. Before each
          workout, look at what you did last time and try to beat it in some small way: 5 more
          pounds, one extra rep, or the same numbers with better form.
        </p>

        <p>
          Over months and years, those tiny improvements compound into significant strength and
          muscle gains. But you have to track it. If you’re just “going to the gym and lifting,”
          you’re probably not applying progressive overload consistently.
        </p>

        <p>
          For strength-focused training, our{' '}
          <Link href="/one-rep-max" className="text-accent hover:underline">
            One Rep Max Calculator
          </Link>{' '}
          can help you program appropriate weights for progressive overload.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">
          Why Social Media Transformations Are Mostly Bullshit
        </h2>

        <p>
          Let’s talk about the elephant in the room: those 12-week transformation posts you see on
          Instagram. The ones where someone goes from average to shredded and jacked in three
          months. Many of them are misleading.
        </p>

        <p>Here’s what’s usually happening in those posts:</p>

        <div className="neumorph p-6 rounded-lg my-6">
          <h3 className="text-xl font-semibold mb-4">The Transformation Photo Playbook</h3>
          <ul className="list-disc list-outside pl-5 space-y-4">
            <li>
              <strong>The “before” photo is deliberately bad:</strong> Bad lighting, relaxed
              posture, no pump, sometimes after a large meal or during a period of intentional
              weight gain
            </li>
            <li>
              <strong>The “after” photo is optimized:</strong> Perfect lighting, flexed muscles,
              post-workout pump, possibly after a water cut, professional photography
            </li>
            <li>
              <strong>They were already trained:</strong> Many “transformations” are people who
              previously lifted, stopped for a few months, and regained their muscle quickly through
              muscle memory
            </li>
            <li>
              <strong>Pharmaceuticals:</strong> Some people are using anabolic steroids, SARMs, or
              other performance-enhancing drugs but claim to be natural
            </li>
            <li>
              <strong>Fat loss, not muscle gain:</strong> Many impressive transformations are
              primarily fat loss revealing existing muscle, not actual muscle growth
            </li>
          </ul>
        </div>

        <p>
          Dramatic natural transformations do happen, especially for complete beginners who are also
          overweight. Losing 20 pounds of fat while gaining 10 pounds of muscle in your first year
          can create a striking visual change.
        </p>

        <p>
          But those 12-week transformations where someone gains 25 pounds of muscle and gets
          shredded? That’s not happening naturally. The math doesn’t work. Even a beginner with
          perfect genetics might gain 6-8 pounds of muscle in 12 weeks, and that’s while gaining
          some fat too.
        </p>

        <p>
          The danger of these misleading posts is that they set unrealistic expectations. When you
          don’t match that progress after three months of hard work, you feel like a failure. You
          start looking for the “secret” program or supplement or technique. But there is no secret.
          There’s just consistent training, adequate nutrition, and time.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">
          How to Track Muscle Gain Accurately (Not Just Scale Weight)
        </h2>

        <p>
          If you’re trying to build muscle, stepping on the scale every day and freaking out about
          the number is pointless. Scale weight includes muscle, fat, water, glycogen, digestive
          contents, and more. A 2-pound increase could be entirely water retention from a high-carb
          meal or sodium intake.
        </p>

        <p>A practical way to track muscle gain:</p>

        <div className="neumorph p-6 rounded-lg my-6">
          <h3 className="text-xl font-semibold mb-4">Effective Muscle Gain Tracking Methods</h3>
          <ul className="list-disc list-outside pl-5 space-y-4">
            <li>
              <strong>Body measurements:</strong> Measure arms, chest, shoulders, thighs, and calves
              monthly. Increasing measurements with stable or decreasing waist circumference
              suggests muscle gain. Our{' '}
              <Link href="/lean-body-mass" className="text-accent hover:underline">
                Lean Body Mass Calculator
              </Link>{' '}
              can help track these changes.
            </li>
            <li>
              <strong>Progress photos:</strong> Take photos monthly in the same lighting, same pose,
              same time of day. Visual changes are more meaningful than scale fluctuations.
            </li>
            <li>
              <strong>Strength progress:</strong> If your lifts are going up consistently, you’re
              probably building muscle. Track your key compound movements (squat, deadlift, bench,
              overhead press).
            </li>
            <li>
              <strong>Scale weight trends:</strong> Weigh yourself daily and look at the weekly
              average. If you’re trying to gain muscle, that average should increase by roughly
              0.5-1 lb per week for beginners, less for advanced lifters.
            </li>
            <li>
              <strong>Body fat percentage estimates:</strong> Use calipers or DEXA scans (if
              available) quarterly. Increasing scale weight with stable body fat percentage means
              you’re gaining muscle.
            </li>
          </ul>
        </div>

        <p>
          Weigh yourself every morning after using the bathroom and before eating, and track the
          weekly average. Take measurements on the first of each month and progress photos every
          eight weeks.
        </p>

        <p>
          This might sound obsessive, but it’s the only way to know if you’re actually making
          progress or just spinning your wheels. Without data, you’re guessing. And guessing leads
          to either eating too little (limiting muscle growth) or eating too much (gaining excessive
          fat).
        </p>

        <p>
          For tracking your overall calorie and macro needs during a muscle-building phase, use our{' '}
          <Link href="/tdee" className="text-accent hover:underline">
            TDEE Calculator
          </Link>{' '}
          to establish your maintenance calories, then add 200-300 calories for a controlled bulk.
          Our{' '}
          <Link href="/macro" className="text-accent hover:underline">
            Macro Calculator
          </Link>{' '}
          can help you set appropriate protein, carb, and fat targets.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">
          The Bottom Line: Patience Is the Real Secret
        </h2>

        <p>
          Building muscle naturally is slow. If you’re a beginner, you might gain 15-20 pounds in
          your first year. If you’re intermediate, maybe 6-10 pounds per year. If you’re advanced,
          you’ll be lucky to add 3-5 pounds annually.
        </p>

        <p>
          Those numbers are disappointing compared to the marketing claims of supplement companies
          and the transformation posts on social media. But they’re real. They’re achievable. And
          over the course of several years, they add up to a significant amount of muscle.
        </p>

        <p>
          The people who succeed at building muscle aren’t the ones with the perfect program or the
          most expensive supplements. They’re the ones who show up consistently, apply progressive
          overload, eat adequate protein and calories, sleep well, and stay patient through the
          inevitable plateaus.
        </p>

        <p>
          Some years will be better than others, and some will bring mostly fat that you have to
          diet back off. What counts is the trend over several years.
        </p>

        <p>
          If you give up in year two, when progress slows, you miss the years of smaller gains that
          follow. Track your data and give it time.
        </p>

        <div className="neumorph p-6 rounded-lg mt-8">
          <h3 className="text-xl font-semibold mb-4">
            Tools to Support Your Muscle Building Journey
          </h3>
          <p className="mb-4">
            HealthCalc offers several calculators to help you set realistic targets and track
            progress:
          </p>
          <ul className="list-disc list-outside pl-5 space-y-2">
            <li>
              <Link href="/lean-body-mass" className="text-accent hover:underline">
                Lean Body Mass Calculator
              </Link>{' '}
              - Estimate your muscle mass and track changes over time
            </li>
            <li>
              <Link href="/protein" className="text-accent hover:underline">
                Protein Calculator
              </Link>{' '}
              - Determine optimal protein intake for muscle growth
            </li>
            <li>
              <Link href="/one-rep-max" className="text-accent hover:underline">
                One Rep Max Calculator
              </Link>{' '}
              - Plan progressive overload for strength training
            </li>
            <li>
              <Link href="/tdee" className="text-accent hover:underline">
                TDEE Calculator
              </Link>{' '}
              - Calculate maintenance calories and plan your bulk
            </li>
            <li>
              <Link href="/macro" className="text-accent hover:underline">
                Macro Calculator
              </Link>{' '}
              - Set protein, carb, and fat targets for optimal body composition
            </li>
          </ul>
        </div>

        <RelatedCalculatorLinks
          slugs={['lean-body-mass', 'protein', 'one-rep-max', 'tdee', 'macro']}
        />
        <RelatedGuides />

        <div className="mt-12 border-t pt-8">
          <h3 className="text-xl font-semibold mb-4">References</h3>
          <ul className="space-y-3 text-sm text-gray-600">
            <li>
              Aragon AA, et al. International society of sports nutrition position stand: diets and
              body composition. J Int Soc Sports Nutr. 2017;14:16.
            </li>
            <li>
              Schoenfeld BJ, et al. Effects of resistance training frequency on measures of muscle
              hypertrophy: a systematic review and meta-analysis. Sports Med. 2016;46(11):1689-1697.
            </li>
            <li>
              Morton RW, et al. A systematic review, meta-analysis and meta-regression of the effect
              of protein supplementation on resistance training-induced gains in muscle mass and
              strength in healthy adults. Br J Sports Med. 2018;52(6):376-384.
            </li>
            <li>
              Schoenfeld BJ, et al. Dose-response relationship between weekly resistance training
              volume and increases in muscle mass: a systematic review and meta-analysis. J Sports
              Sci. 2017;35(11):1073-1082.
            </li>
            <li>
              Damas F, et al. Early resistance training-induced increases in muscle cross-sectional
              area are concomitant with edema-induced muscle swelling. Eur J Appl Physiol.
              2016;116(1):49-56.
            </li>
            <li>
              Phillips SM, Van Loon LJ. Dietary protein for athletes: from requirements to optimum
              adaptation. J Sports Sci. 2011;29 Suppl 1:S29-38.
            </li>
          </ul>
        </div>
      </div>
    </div>
  </>
);

export default function HowFastCanYouBuildMusclePage() {
  return HowFastCanYouBuildMusclePageContent;
}
