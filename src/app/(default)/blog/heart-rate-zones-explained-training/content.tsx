import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import AdBlock from '@/components/AdBlock';
import RelatedCalculatorLinks from '@/components/RelatedCalculatorLinks';
import RelatedGuides from '@/components/RelatedGuides';
import StructuredData from '@/components/StructuredData';

export const metadata: Metadata = {
  title: 'Heart Rate Zones Explained: How to Train Smarter | HealthCalc Blog',
  description:
    'Learn what heart rate zones are, when to push hard vs stay in Zone 2, and how to find your max heart rate for better training results.',
  keywords:
    'heart rate zones, zone 2 training, max heart rate, Karvonen method, VO2 max, cardio training, heart rate training, target heart rate, exercise intensity, aerobic threshold',
  openGraph: {
    title: 'Heart Rate Zones Explained: How to Train Smarter | HealthCalc Blog',
    description:
      'Learn what heart rate zones are, when to push hard vs stay in Zone 2, and how to find your max heart rate for better training results.',
    type: 'article',
    url: 'https://www.healthcalc.xyz/blog/heart-rate-zones-explained-training',
    images: [
      {
        url: '/images/blog/heart-rate-zones-explained-training.jpg',
        width: 1200,
        height: 630,
        alt: 'Heart Rate Zones Explained',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Heart Rate Zones Explained: How to Train Smarter | HealthCalc Blog',
    description:
      'Learn what heart rate zones are, when to push hard vs stay in Zone 2, and how to find your max heart rate for better training results.',
    images: ['/images/blog/heart-rate-zones-explained-training.jpg'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Heart Rate Zones Explained: How to Train Smarter',
  description:
    'Learn what heart rate zones are, when to push hard vs stay in Zone 2, and how to find your max heart rate for better training results.',
  image: '/images/blog/heart-rate-zones-explained-training.jpg',
  datePublished: '2026-02-08',
  dateModified: '2026-12-26',
  author: {
    '@type': 'Organization',
    name: 'HealthCalc',
  },
  publisher: {
    '@type': 'Organization',
    name: 'HealthCalc',
    logo: {
      '@type': 'ImageObject',
      url: 'https://www.healthcalc.xyz/logo.png',
    },
  },
};

const HeartRateZonesExplainedPageContent = (
  <div className="max-w-4xl mx-auto">
    <StructuredData data={jsonLd} />

    <div className="mb-8">
      <span className="text-sm font-bold">Training</span>
      <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
        Heart Rate Zones Explained: How to Train Smarter
      </h1>
      <p className="text-gray-500 italic">
        Published: February 8, 2026 • Updated December 26, 2026 • 12 min read
      </p>
    </div>

    <div className="prose prose-lg max-w-none">
      <div className="neumorph p-6 rounded-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="space-y-2">
          <li>
            Heart rate zones divide exercise intensity into five distinct training zones, each with
            specific physiological benefits
          </li>
          <li>
            Easy training is useful because you can do more of it, but harder training builds
            fitness too
          </li>
          <li>
            The Karvonen method also uses your resting heart rate, so its zones are harder than the
            same percentages of max HR
          </li>
          <li>
            Formulas like 220-age only estimate your max heart rate. The talk test works without one
          </li>
          <li>Some medicines and heart conditions change your safe range, so ask your clinician</li>
        </ul>
      </div>
      <AdBlock format="horizontal" />
      <p>
        Running every session at whatever pace feels “hard” is a common way to plateau. Heart rate
        zones give each run a job: easy days stay easy, hard days are hard, and you can check which
        one you did.
      </p>
      <p>
        This article explains what heart rate zones are, what each zone trains, and how to use them
        in your own training.
      </p>
      <h2 className="text-2xl font-bold mt-8 mb-4">What Are Heart Rate Zones?</h2>
      <p>
        Heart rate zones are ranges of heartbeats per minute that correspond to different exercise
        intensities and trigger different physiological adaptations. Think of them as gears on a
        bike. Each gear serves a purpose. You wouldn’t ride uphill in your highest gear, and you
        wouldn’t ride on flat ground in your lowest.
      </p>
      <p>
        Most training systems divide heart rate into five zones, though some use three or seven. The
        five-zone model is the most practical for most people because it balances simplicity with
        specificity. Here’s what matters: each zone targets different energy systems, recruits
        different muscle fibers, and produces different training adaptations.
      </p>
      <div className="neumorph p-6 rounded-lg my-6">
        <p>
          Your heart rate is a direct measure of exercise intensity because your heart pumps faster
          to deliver more oxygen to working muscles. The harder you work, the more oxygen your
          muscles need, and the faster your heart beats. By controlling your heart rate, you control
          the intensity and thus the training stimulus.
        </p>
      </div>
      <p>
        The zones are rough guides to two thresholds your body has: your aerobic threshold (where
        lactate first rises above resting level) and your anaerobic threshold (where lactate builds
        up quickly). These thresholds determine how long you can sustain different intensities and
        what adaptations occur.
      </p>
      <h2 className="text-2xl font-bold mt-8 mb-4">
        The Five Heart Rate Zones: What Each One Does
      </h2>
      <h3 className="text-xl font-semibold mt-6 mb-3">Zone 1: Recovery (50-60% of Max HR)</h3>
      <div className="neumorph p-6 rounded-lg my-4">
        <p className="font-semibold mb-2">What it feels like:</p>
        <p>
          You could carry on a full conversation without any difficulty. Your breathing is barely
          elevated. It feels almost too easy. If you’re a runner, this is slower than your normal
          easy pace.
        </p>

        <p className="font-semibold mt-4 mb-2">What it trains:</p>
        <ul className="list-disc list-outside pl-5 mt-2 space-y-1">
          <li>Active recovery and blood flow to promote healing</li>
          <li>Fat oxidation at very low intensities</li>
          <li>Movement patterns and technique without fatigue</li>
        </ul>

        <p className="font-semibold mt-4 mb-2">When to use it:</p>
        <p>
          Recovery days after hard training sessions. Warm-ups and cool-downs. Days when you’re
          tired but want to move. Zone 1 isn’t about building fitness. It’s about not interfering
          with recovery while staying active.
        </p>
      </div>
      <h3 className="text-xl font-semibold mt-6 mb-3">Zone 2: Base Building (60-70% of Max HR)</h3>
      <div className="neumorph p-6 rounded-lg my-4">
        <p className="font-semibold mb-2">What it feels like:</p>
        <p>
          You can talk in full sentences but you’d rather not have long conversations. Your
          breathing is noticeable but controlled. You could sustain this pace for hours.
          Importantly, you should feel like you’re holding yourself back. If you let your mind
          wander, you’ll naturally drift faster.
        </p>

        <p className="font-semibold mt-4 mb-2">What it trains:</p>
        <ul className="list-disc list-outside pl-5 mt-2 space-y-1">
          <li>Mitochondrial density (your cellular “engines” for aerobic energy)</li>
          <li>Capillary density (blood vessel networks in muscles)</li>
          <li>Fat oxidation capacity (using fat for fuel)</li>
          <li>Aerobic enzyme activity</li>
          <li>Cardiac stroke volume (how much blood your heart pumps per beat)</li>
        </ul>

        <p className="font-semibold mt-4 mb-2">When to use it:</p>
        <p>
          Long runs, easy rides and other steady sessions. It builds fitness without much fatigue,
          so you can do a lot of it.
        </p>
      </div>
      <h3 className="text-xl font-semibold mt-6 mb-3">Zone 3: Tempo (70-80% of Max HR)</h3>
      <div className="neumorph p-6 rounded-lg my-4">
        <p className="font-semibold mb-2">What it feels like:</p>
        <p>
          You can speak in short sentences only. Your breathing is labored but controlled. This pace
          feels “moderately hard.” You could hold it for maybe 30-60 minutes if you really pushed.
          It’s not quite comfortable but not quite hard.
        </p>

        <p className="font-semibold mt-4 mb-2">What it trains:</p>
        <ul className="list-disc list-outside pl-5 mt-2 space-y-1">
          <li>Lactate clearance at moderate intensities</li>
          <li>Some aerobic capacity improvements</li>
          <li>Mental toughness for sustained discomfort</li>
        </ul>

        <p className="font-semibold mt-4 mb-2">When to use it:</p>
        <p>
          Tempo runs (sustained efforts at a “comfortably hard” pace). Race-pace work for events
          lasting 30-90 minutes.
        </p>
      </div>
      <h3 className="text-xl font-semibold mt-6 mb-3">Zone 4: Threshold (80-90% of Max HR)</h3>
      <div className="neumorph p-6 rounded-lg my-4">
        <p className="font-semibold mb-2">What it feels like:</p>
        <p>
          You can only speak a few words at a time. Your breathing is heavy. This is hard but
          sustainable. You’re right at the edge of your lactate threshold. You could hold this for
          maybe 20-30 minutes maximum. Every minute requires mental focus to maintain the pace.
        </p>

        <p className="font-semibold mt-4 mb-2">What it trains:</p>
        <ul className="list-disc list-outside pl-5 mt-2 space-y-1">
          <li>Lactate threshold (the pace you can sustain at steady state)</li>
          <li>Buffering capacity (ability to tolerate acidosis)</li>
          <li>Aerobic power</li>
          <li>Mental toughness for sustained hard efforts</li>
        </ul>

        <p className="font-semibold mt-4 mb-2">When to use it:</p>
        <p>
          Interval workouts with work periods of 5-20 minutes. Threshold runs or rides. Race-pace
          work for events lasting 20-60 minutes. This zone produces significant fitness gains but
          also significant fatigue. Use it once or twice per week at most.
        </p>
      </div>
      <h3 className="text-xl font-semibold mt-6 mb-3">Zone 5: VO2 Max (90-100% of Max HR)</h3>
      <div className="neumorph p-6 rounded-lg my-4">
        <p className="font-semibold mb-2">What it feels like:</p>
        <p>
          You can’t speak. Your breathing is maximal. This is very hard. You can only hold it for a
          few minutes at a time.
        </p>

        <p className="font-semibold mt-4 mb-2">What it trains:</p>
        <ul className="list-disc list-outside pl-5 mt-2 space-y-1">
          <li>VO2 max (maximum oxygen uptake capacity)</li>
          <li>Anaerobic capacity</li>
          <li>Fast-twitch muscle fiber recruitment</li>
          <li>Neuromuscular power</li>
          <li>Mental toughness for maximum efforts</li>
        </ul>

        <p className="font-semibold mt-4 mb-2">When to use it:</p>
        <p>
          Short intervals of 30 seconds to 5 minutes with adequate recovery. Hill repeats. Sprint
          work. This zone is very tiring. Use it once per week, or twice if you are already fit.
        </p>
      </div>
      <h2 className="text-2xl font-bold mt-8 mb-4">Zone 2 Cardio: What the Research Says</h2>
      <p>
        Zone 2 training has become popular. It is useful, but it is not the only way to get fit.
      </p>
      <h3 className="text-xl font-semibold mt-6 mb-3">What Zone 2 Does</h3>
      <p>
        Easy training increases mitochondria and capillaries in your muscles. Harder training builds
        these too, often in less time. Easy training is useful because you can do more of it.
      </p>
      <h3 className="text-xl font-semibold mt-6 mb-3">What Zone 2 Doesn’t Do</h3>
      <div className="neumorph p-6 rounded-lg my-6">
        <ul className="list-disc list-outside pl-5 space-y-3">
          <li>
            <strong>It’s not sufficient by itself.</strong> Elite endurance athletes do about 80% of
            their training at low intensity, but they also do harder work.
          </li>
          <li>
            <strong>It’s not better than all other training.</strong> For improving VO2 max,
            high-intensity interval training is more time-efficient than Zone 2 work.
          </li>
          <li>
            <strong>It’s not the only way to burn fat.</strong> Yes, the percentage of calories from
            fat is highest at low intensities. But total calorie burn matters more for body
            composition than fuel source during exercise. Higher intensity work burns more total
            calories.
          </li>
        </ul>
      </div>
      <AdBlock format="horizontal" />
      <h2 className="text-2xl font-bold mt-8 mb-4">
        Karvonen Method vs Percentage of Max HR: Which to Use
      </h2>
      <p>
        There are two main ways to calculate heart rate zones: simple percentage of maximum heart
        rate, and the Karvonen method (heart rate reserve). They produce different numbers. Karvonen
        also uses your resting heart rate.
      </p>
      <h3 className="text-xl font-semibold mt-6 mb-3">Simple Percentage of Max HR</h3>
      <p>
        This method multiplies your max heart rate by a percentage. If your max heart rate is 180
        bpm, Zone 2 (60-70%) would be 108-126 bpm. It does not use your resting heart rate.
      </p>
      <h3 className="text-xl font-semibold mt-6 mb-3">Karvonen Method (Heart Rate Reserve)</h3>
      <p>The Karvonen method takes three steps:</p>
      <div className="neumorph p-6 rounded-lg my-6">
        <ol className="list-decimal list-outside pl-5 space-y-2">
          <li>Calculate your heart rate reserve: Max HR minus Resting HR</li>
          <li>Multiply heart rate reserve by the target percentage</li>
          <li>Add your resting heart rate back to the result</li>
        </ol>

        <p className="mt-4 font-semibold">Example:</p>
        <ul className="list-disc list-outside pl-5 mt-2 space-y-1">
          <li>Max HR: 180 bpm</li>
          <li>Resting HR: 60 bpm</li>
          <li>Heart Rate Reserve: 180 - 60 = 120 bpm</li>
          <li>Zone 2 (60-70% of HRR): (120 × 0.6) + 60 = 132 bpm to (120 × 0.7) + 60 = 144 bpm</li>
        </ul>
      </div>
      <p>
        The simple percentage method gave 108-126 bpm for Zone 2. The Karvonen method gives 132-144
        bpm. These are not the same effort. ACSM counts 60% or more of heart rate reserve as
        vigorous. If you use Karvonen and want an easy session, aim for about 40 to 59% of reserve,
        and check that you can still talk.
      </p>
      <h3 className="text-xl font-semibold mt-6 mb-3">Which Method Should You Use?</h3>
      <p>
        Either one works. Pick one method and stay with it, because the same zone number means a
        different effort in each.
      </p>
      <p>
        Both methods are estimates. Your actual physiological thresholds might differ from
        calculated zones. Lab testing with lactate measurement or gas exchange analysis provides
        more accuracy, but it’s expensive and unnecessary for most people.
      </p>
      <h2 className="text-2xl font-bold mt-8 mb-4">
        How to Find Your Max Heart Rate: Formulas vs Field Testing
      </h2>
      <p>
        Heart rate zones depend on your max heart rate. The classic formula (220 minus age) is often
        off by 10 bpm or more. That error shifts all your zones.
      </p>
      <h3 className="text-xl font-semibold mt-6 mb-3">The Formula Approach</h3>
      <p>The most common formulas are:</p>
      <div className="neumorph p-6 rounded-lg my-6">
        <ul className="list-disc list-outside pl-5 space-y-2">
          <li>
            <strong>220 minus age</strong>: The oldest formula. Standard deviation of about 10-12
            bpm.
          </li>
          <li>
            <strong>208 minus (0.7 × age)</strong>: A newer formula. In a 2020 study it was about as
            imprecise as 220 minus age.
          </li>
          <li>
            <strong>211 minus (0.64 × age)</strong>: Developed from healthy adults aged 19 to 89.
          </li>
        </ul>
      </div>
      <p>
        These formulas give you a starting point. If you’re 30 years old, the classic formula gives
        you 190 bpm. The newer formulas give you 187-192 bpm. Close enough for a ballpark estimate,
        but your actual max could be 175 or 205.
      </p>
      <h3 className="text-xl font-semibold mt-6 mb-3">Field Testing (Optional)</h3>
      <p>
        A field test means pushing yourself to maximum effort. Do not do this test if you are new to
        exercise. Get medical clearance first if you have heart, metabolic or kidney disease. If you
        get chest pain, unusual breathlessness or dizziness, see a doctor before exercising.{' '}
      </p>{' '}
      <p>
        {' '}
        Some medicines lower your maximum heart rate. If you take one or have a heart condition, ask
        your clinician what range is right.
      </p>
      <div className="neumorph p-6 rounded-lg my-6">
        <p className="font-semibold mb-4">Max Heart Rate Test Protocol:</p>
        <ol className="list-decimal list-outside pl-5 space-y-3">
          <li>
            <strong>Warm up thoroughly</strong> for at least 15 minutes with gradually increasing
            intensity
          </li>
          <li>
            <strong>Perform a 3-minute hard effort</strong> at about 90% of your estimated max heart
            rate
          </li>
          <li>
            <strong>Recover for 3 minutes</strong> at an easy pace
          </li>
          <li>
            <strong>Perform a 1-minute all-out effort</strong> at the hardest pace you can hold.
          </li>
          <li>
            <strong>Check your heart rate monitor</strong> during the final 30 seconds and
            immediately after stopping. The highest number you see is very close to your true max.
          </li>
          <li>
            <strong>Cool down</strong> for at least 10 minutes at an easy pace
          </li>
        </ol>

        <p className="mt-4">
          You can do this test running, cycling, rowing, or with any sustained cardio activity.
          Choose the activity you’ll be training with. Your max heart rate can vary slightly between
          activities.
        </p>
      </div>
      <h3 className="text-xl font-semibold mt-6 mb-3">Finding Your Resting Heart Rate</h3>
      <p>
        For the Karvonen method, you also need your resting heart rate. The best measurement is
        first thing in the morning before getting out of bed. Take your pulse for 60 seconds or use
        a heart rate monitor. Do this for 3-5 consecutive mornings and average the results.
      </p>
      <p>
        Your resting heart rate changes with fitness level, stress, sleep quality, and illness.
        Track it over time. A rising resting heart rate often indicates overtraining, inadequate
        recovery, or impending illness.
      </p>
      <h2 className="text-2xl font-bold mt-8 mb-4">When to Push Hard vs Stay in Zone 2</h2>
      <p>Keep easy days easy so that you have the energy for harder sessions.</p>
      <h3 className="text-xl font-semibold mt-6 mb-3">
        How Endurance Athletes Split Their Training
      </h3>
      <p>
        Elite endurance athletes do about 80% of their training at low intensity. Most then do some
        moderate and a little hard work. No single split is proven best. These studies set zones by
        lactate or breathing, so they don’t line up with the percentages here.
      </p>
      <h3 className="text-xl font-semibold mt-6 mb-3">Practical Weekly Structure</h3>
      <p>Here is one way to split a week with mostly easy sessions:</p>
      <div className="neumorph p-6 rounded-lg my-6">
        <p className="font-semibold mb-3">3 Days Per Week:</p>
        <ul className="list-disc list-outside pl-5 space-y-1">
          <li>2 Zone 2 sessions (easy aerobic work)</li>
          <li>1 Zone 4-5 session (intervals or threshold work)</li>
        </ul>

        <p className="font-semibold mt-6 mb-3">5 Days Per Week:</p>
        <ul className="list-disc list-outside pl-5 space-y-1">
          <li>3 Zone 2 sessions</li>
          <li>1 Zone 4 session (threshold work)</li>
          <li>1 Zone 5 session (VO2 max intervals)</li>
        </ul>

        <p className="font-semibold mt-6 mb-3">6-7 Days Per Week (Advanced):</p>
        <ul className="list-disc list-outside pl-5 space-y-1">
          <li>4-5 Zone 1-2 sessions (with one long session)</li>
          <li>1 Zone 4 session</li>
          <li>1 Zone 5 session</li>
          <li>Optional: 1 Zone 1 recovery session</li>
        </ul>
      </div>
      <h3 className="text-xl font-semibold mt-6 mb-3">How to Know If You’re Training Right</h3>
      <p>Signs you’re doing it correctly:</p>
      <ul className="list-disc list-outside pl-5 space-y-2 my-4">
        <li>Your easy days feel easy, and you can talk</li>
        <li>You finish most runs feeling like you could do more</li>
        <li>Your hard sessions feel hard</li>
        <li>You’re recovering well between hard sessions</li>
        <li>Your fitness is improving over weeks and months</li>
      </ul>
      <p>Signs your easy days are too hard:</p>
      <ul className="list-disc list-outside pl-5 space-y-2 my-4">
        <li>Your easy days feel moderately challenging</li>
        <li>You’re always somewhat tired but never fully recovered</li>
        <li>Your hard sessions don’t feel much harder than your easy sessions</li>
        <li>Your fitness has plateaued</li>
        <li>You’re frequently getting minor injuries or illnesses</li>
      </ul>
      <h2 className="text-2xl font-bold mt-8 mb-4">Common Mistakes in Heart Rate Training</h2>
      <h3 className="text-xl font-semibold mt-6 mb-3">1. Using Inaccurate Max Heart Rate</h3>
      <div className="neumorph p-6 rounded-lg my-4">
        <p>
          Zones based on 220 minus age can be off, because some people have a max heart rate 20 bpm
          higher or lower than the formula predicts. A field test is optional. The talk test works
          without one.
        </p>
      </div>
      <h3 className="text-xl font-semibold mt-6 mb-3">2. Making Easy Runs Too Hard</h3>
      <div className="neumorph p-6 rounded-lg my-4">
        <p>
          An easy run should feel slow enough that you can talk in full sentences. If you can’t,
          slow down.
        </p>
      </div>
      <h3 className="text-xl font-semibold mt-6 mb-3">3. Not Going Hard Enough on Hard Days</h3>
      <div className="neumorph p-6 rounded-lg my-4">
        <p>
          If you’re accumulating fatigue from running too hard on easy days, you won’t have the
          energy to truly push on hard days. Interval sessions should feel hard.
        </p>
      </div>
      <h3 className="text-xl font-semibold mt-6 mb-3">4. Ignoring Other Indicators</h3>
      <div className="neumorph p-6 rounded-lg my-4">
        <p>
          Heart rate zones are useful but not perfect. Factors like heat, humidity, stress,
          caffeine, and fatigue all affect heart rate. Sometimes your heart rate will be higher than
          expected for a given effort. Sometimes lower. Use perceived exertion and pace as secondary
          indicators.
        </p>
      </div>
      <h3 className="text-xl font-semibold mt-6 mb-3">5. Expecting Instant Results</h3>
      <div className="neumorph p-6 rounded-lg my-4">
        <p>
          Aerobic adaptation takes time. You won’t see dramatic changes in two weeks. Most people
          need 8-12 weeks of consistent training to see significant improvements in aerobic
          capacity. Look for trends over months, not days.
        </p>
      </div>
      <h3 className="text-xl font-semibold mt-6 mb-3">6. Training Only in Zone 2</h3>
      <div className="neumorph p-6 rounded-lg my-4">
        <p>Mostly easy training works well, but add some harder work if you can.</p>
      </div>
      <h3 className="text-xl font-semibold mt-6 mb-3">7. Forgetting About Progressive Overload</h3>
      <div className="neumorph p-6 rounded-lg my-4">
        <p>
          Training in the right zones is important, but you also need to progressively increase
          training load over time. This means gradually increasing duration, frequency, or
          intensity. Your body adapts to the stimulus you give it. If the stimulus stays the same,
          adaptation plateaus.
        </p>
      </div>
      <h2 className="text-2xl font-bold mt-8 mb-4">Putting It All Together</h2>
      <p>Zones are guidelines. Use them with how you feel and how you recover.</p>
      <div className="neumorph p-6 rounded-lg my-6">
        <ol className="list-decimal list-outside pl-5 space-y-3">
          <li>
            <strong>Estimate your max heart rate.</strong> Formulas are starting points. A field
            test is optional.
          </li>
          <li>
            <strong>Calculate your zones using a consistent method.</strong> Do not mix Karvonen
            zones with simple percentage zones.
          </li>
          <li>
            <strong>Keep your easy days easy.</strong> You should be able to talk.
          </li>
          <li>
            <strong>Make your hard days hard.</strong> Zone 4-5 work should feel hard.
          </li>

          <li>
            <strong>Be patient with progress.</strong> Aerobic adaptations take weeks to months, not
            days.
          </li>
          <li>
            <strong>Use heart rate as one indicator among many.</strong> Also pay attention to
            perceived exertion, pace, recovery quality, and overall fatigue.
          </li>
        </ol>
      </div>
      <div className="neumorph p-6 rounded-lg mt-8">
        <h3 className="text-xl font-semibold mb-4">Calculate Your Personal Heart Rate Zones</h3>
        <p className="mb-4">Use our heart rate calculators to estimate your zones:</p>
        <ul className="list-disc list-outside pl-5 space-y-2">
          <li>
            <Link href="/heart-rate-zones" className="text-accent hover:underline">
              Heart Rate Zones Calculator
            </Link>{' '}
            - Estimate all five training zones from your age
          </li>
          <li>
            <Link href="/target-heart-rate" className="text-accent hover:underline">
              Target Heart Rate Calculator
            </Link>{' '}
            - Find your target heart rate for specific training intensities
          </li>
          <li>
            <Link href="/max-heart-rate" className="text-accent hover:underline">
              Max Heart Rate Calculator
            </Link>{' '}
            - Estimate your maximum heart rate using multiple formulas
          </li>
          <li>
            <Link href="/resting-heart-rate" className="text-accent hover:underline">
              Resting Heart Rate Calculator
            </Link>{' '}
            - Track your resting heart rate and assess cardiovascular fitness
          </li>
          <li>
            <Link href="/vo2-max" className="text-accent hover:underline">
              VO2 Max Calculator
            </Link>{' '}
            - Estimate your aerobic capacity and fitness level
          </li>
        </ul>
      </div>
      <RelatedCalculatorLinks
        slugs={['heart-rate-zones', 'target-heart-rate', 'max-heart-rate', 'resting-heart-rate']}
      />
      <RelatedGuides />
      <div className="mt-12 border-t pt-8">
        <h3 className="text-xl font-semibold mb-4">References</h3>
        <ul className="space-y-3 text-sm text-gray-600">
          <li>
            <a
              href="https://sportsci.org/2009/ss.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Seiler S, Tønnessen E. Intervals, Thresholds, and Long Slow Distance: the Role of
              Intensity and Duration in Endurance Training. Sportscience. 2009;13:32-53.
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4621419/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Stöggl TL, Sperlich B. The training intensity distribution among well-trained and
              elite endurance athletes. Front Physiol. 2015;6:295.
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11787188/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Mølmen KS, Almquist NW, Skattebo Ø. Effects of exercise training on mitochondrial and
              capillary growth in human skeletal muscle: a systematic review and meta-regression.
              Sports Med. 2025;55(1):115-144.
            </a>
          </li>
          <li>
            <a
              href="https://pubmed.ncbi.nlm.nih.gov/40560504/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Much ado about Zone 2: a narrative review. Sports Med. 2025;55(7):1611-1624.
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8581515/table/T1"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              ACSM exercise intensity levels: moderate is 40-59% of heart rate reserve or 64-76% of
              max heart rate.
            </a>
          </li>
          <li>
            <a
              href="https://digitalcommons.uri.edu/kinesiology_facpubs/180"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Riebe D, et al. Updating ACSM’s recommendations for exercise preparticipation health
              screening. Med Sci Sports Exerc. 2015;47(11):2473-2479.
            </a>
          </li>
          <li>
            <a
              href="https://www.heart.org/en/healthy-living/exercise-and-physical-activity/fitness-basics/target-heart-rates"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              American Heart Association. Target heart rates.
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7523886"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Shookster D, et al. Accuracy of commonly used age-predicted maximal heart rate
              equations. Int J Exerc Sci. 2020;13(7):1242-1250.
            </a>
          </li>
          <li>
            <a
              href="https://www.ntnu.edu/cerg/hrmax-info"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              NTNU Cardiac Exercise Research Group. About the 211 minus 0.64 × age formula.
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3912323"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Stöggl TL, Sperlich B. Polarized training has greater impact on key endurance
              variables than threshold, high intensity, or high volume training. Frontiers in
              Physiology. 2014;5:33.
            </a>
          </li>
          <li>
            Robergs RA, Landwehr R. The surprising history of the “HRmax=220-age” equation. Journal
            of Exercise Physiology. 2002;5(2):1-10.
          </li>
          <li>
            Tanaka H, Monahan KD, Seals DR. Age-predicted maximal heart rate revisited. Journal of
            the American College of Cardiology. 2001;37(1):153-156.
          </li>
          <li>
            Joyner MJ, Coyle EF. Endurance exercise performance: the physiology of champions.
            Journal of Physiology. 2008;586(1):35-44.
          </li>
          <li>
            Laursen PB, Jenkins DG. The scientific basis for high-intensity interval training:
            optimising training programmes and maximising performance in highly trained endurance
            athletes. Sports Medicine. 2002;32(1):53-73.
          </li>
        </ul>
      </div>
    </div>
  </div>
);

export default function HeartRateZonesExplainedPage() {
  return HeartRateZonesExplainedPageContent;
}
