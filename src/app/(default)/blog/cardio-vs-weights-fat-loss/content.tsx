import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import StructuredData from '@/components/StructuredData';

export const metadata: Metadata = {
  title: 'Cardio vs Weights for Fat Loss: What Science Actually Says | HealthCalc',
  description:
    'Cardio versus resistance training for fat loss: what trials found about weight, muscle and afterburn, plus training splits.',
  keywords:
    'cardio vs weights, fat loss, resistance training, EPOC, muscle mass, metabolism, training split, body composition',
  openGraph: {
    title: 'Cardio vs Weights for Fat Loss: What Science Actually Says',
    description:
      'Cardio versus resistance training for fat loss: what trials found about weight, muscle and afterburn, plus training splits.',
    type: 'article',
    publishedTime: '2026-02-08T00:00:00Z',
    authors: ['HealthCalc'],
    images: [
      {
        url: '/images/blog/cardio-vs-weights-fat-loss.jpg',
        width: 1200,
        height: 630,
        alt: 'Cardio vs weights for fat loss comparison',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cardio vs Weights for Fat Loss: What Science Actually Says',
    description:
      'Cardio versus resistance training for fat loss: what trials found about weight, muscle and afterburn, plus training splits.',
    images: ['/images/blog/cardio-vs-weights-fat-loss.jpg'],
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Cardio vs Weights for Fat Loss: What Science Actually Says',
  description:
    'Cardio versus resistance training for fat loss: what trials found about weight, muscle and afterburn, plus training splits.',
  image: '/images/blog/cardio-vs-weights-fat-loss.jpg',
  datePublished: '2026-02-08T00:00:00Z',
  dateModified: '2026-12-26T00:00:00Z',
  author: {
    '@type': 'Organization',
    name: 'HealthCalc',
  },
  publisher: {
    '@type': 'Organization',
    name: 'HealthCalc',
    logo: {
      '@type': 'ImageObject',
      url: '/logo.png',
    },
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://healthcalc.xyz/blog/cardio-vs-weights-fat-loss',
  },
};

const CardioVsWeightsFatLossContentContent = (
  <article className="max-w-4xl mx-auto px-4 py-12">
    <StructuredData data={structuredData} />

    <header className="mb-8">
      <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
        Cardio vs Weights for Fat Loss: What Science Actually Says
      </h1>
      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
        <time dateTime="2026-02-08">February 8, 2026</time>
        <span>•</span>
        <span>Updated December 26, 2026</span>
        <span>•</span>
        <span>5 min read</span>
        <span>•</span>
        <span>Training</span>
      </div>
    </header>

    <div className="neumorph-card rounded-2xl p-8 mb-8">
      <Image
        src="/images/blog/cardio-vs-weights-fat-loss.jpg"
        alt="Cardio vs weights for fat loss comparison"
        width={1200}
        height={630}
        className="rounded-xl w-full"
        priority
      />
    </div>

    <div className="prose prose-lg dark:prose-invert max-w-none">
      <p className="text-xl text-gray-700 dark:text-gray-300 mb-6">
        Cardio burns more during the workout. Weights do more for muscle. The best mix depends on
        your goal and on what you will keep doing.
      </p>

      <h2 className="text-3xl font-bold mt-12 mb-6 text-gray-900 dark:text-white">
        Calories Burned During the Workout
      </h2>

      <p>Minute for minute, cardio usually burns more calories than lifting.</p>

      <div className="my-8 border-t-4 border-ink pt-2">
        <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
          Quick Comparison
        </h3>
        <div className="space-y-2 text-gray-700 dark:text-gray-300">
          <p>
            <strong>Cardio:</strong> Usually burns more calories during exercise
          </p>
          <p>
            <strong>Weights:</strong> Usually burns fewer calories during exercise, but builds and
            protects muscle better
          </p>
        </div>
      </div>

      <h2 className="text-3xl font-bold mt-12 mb-6 text-gray-900 dark:text-white">
        The Afterburn Effect Is Small
      </h2>

      <p>
        EPOC (excess post-exercise oxygen consumption), or the “afterburn effect,” is the extra
        energy your body uses after a workout.
      </p>

      <p>
        A 2002 study of seven men found oxygen use still raised 38 hours after a hard lifting
        circuit. That does not mean many extra calories.
      </p>

      <p>
        A 2006 review put the afterburn at 6 to 15% of the cost of the exercise and concluded that
        it matters little for weight loss. Most of the calories are burned during the workout.
      </p>

      <h2 className="text-3xl font-bold mt-12 mb-6 text-gray-900 dark:text-white">
        The Muscle Mass and Metabolism Connection
      </h2>

      <p>
        You’ve probably heard that building muscle will “rev up your metabolism.” It does, by a
        small amount.
      </p>

      <p>
        A pound of muscle burns about 6 calories per day at rest. Ten pounds of added muscle burns
        about 60 calories a day at rest.
      </p>

      <div className="my-8 border-t-4 border-ink pt-2">
        <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
          Calculate Your Baseline
        </h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Want to know how many calories you burn at rest and with activity? Use our calculators to
          get personalized numbers.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/tdee"
            className="neumorph-button px-4 py-2 rounded-lg text-sm font-medium hover:scale-105 transition-transform"
          >
            TDEE Calculator
          </Link>
          <Link
            href="/lean-body-mass"
            className="neumorph-button px-4 py-2 rounded-lg text-sm font-medium hover:scale-105 transition-transform"
          >
            Lean Body Mass Calculator
          </Link>
        </div>
      </div>

      <h2 className="text-3xl font-bold mt-12 mb-6 text-gray-900 dark:text-white">
        Why Resistance Training Matters During a Deficit
      </h2>

      <p>
        The bigger reason to lift is what happens in a{' '}
        <Link href="/calorie-deficit" className="text-blue-600 dark:text-blue-400 hover:underline">
          calorie deficit
        </Link>
        .
      </p>

      <p>
        People who diet usually lose some lean tissue. Adding exercise of either kind tends to shift
        the loss toward fat. Lifting is the better choice for building muscle.
      </p>

      <p>
        A 2017 study in Obesity followed 249 older adults with obesity for 18 months. All of them
        dieted. The groups that added walking or weights each lost about 19 pounds.
      </p>

      <p>
        The walking group lost about 3.5 pounds of lean mass. The weights group lost about 1.8
        pounds.
      </p>

      <p>
        The scale does not show that difference. Check your{' '}
        <Link href="/body-fat" className="text-blue-600 dark:text-blue-400 hover:underline">
          body fat percentage
        </Link>{' '}
        too.
      </p>

      <h2 className="text-3xl font-bold mt-12 mb-6 text-gray-900 dark:text-white">
        For Most Goals, Do Both
      </h2>

      <p>
        For fat loss alone, cardio did better than weights in an 8-month trial without dieting.
        Weights did better for adding lean mass. Doing both did both.
      </p>

      <p>
        Cardio trains your heart and endurance. It also gives you some room to eat more, up to about
        what the session burned.
      </p>

      <p>
        Constant hunger makes a diet hard to keep. It can be a sign that the deficit is too large.
      </p>

      <p>
        Adding cardio lets you keep a deficit while eating a little more. That can make a diet
        easier to follow.
      </p>

      <p>
        The best fat loss program is one you can stick to for months. If you hate cardio, do mostly
        weights and rely more on your diet. If you hate weights, do mostly cardio and expect to
        build less muscle.
      </p>

      <h2 className="text-3xl font-bold mt-12 mb-6 text-gray-900 dark:text-white">
        Practical Training Splits Based on Goals
      </h2>

      <p>These splits are starting points, not prescriptions.</p>

      <h3 className="text-2xl font-semibold mt-8 mb-4 text-gray-900 dark:text-white">
        Lose Fat, Keep Muscle
      </h3>

      <ul className="space-y-2">
        <li>3-4 resistance training sessions per week (full body or upper/lower split)</li>
        <li>2-3 cardio sessions (30-45 minutes, moderate intensity)</li>
        <li>Prioritize compound movements: squats, deadlifts, presses, rows</li>
        <li>Keep cardio moderate to avoid interfering with recovery</li>
      </ul>

      <h3 className="text-2xl font-semibold mt-8 mb-4 text-gray-900 dark:text-white">
        Time-Constrained, Need Efficiency
      </h3>

      <ul className="space-y-2">
        <li>3 full-body resistance sessions with short rest periods</li>
        <li>Add 10-15 minutes of cardio at the end of each session</li>
        <li>One longer 30-45 minute cardio session on the weekend</li>
        <li>Focus on metabolic resistance training (circuits, complexes)</li>
      </ul>

      <h3 className="text-2xl font-semibold mt-8 mb-4 text-gray-900 dark:text-white">
        Building Muscle While Losing Fat (Recomp)
      </h3>

      <ul className="space-y-2">
        <li>4-5 resistance sessions (body part split or push/pull/legs)</li>
        <li>1-2 low-intensity cardio sessions (walking, cycling)</li>
        <li>Smaller calorie deficit (200-300 below maintenance)</li>
        <li>Keep cardio low-impact to maximize recovery for lifting</li>
      </ul>

      <h3 className="text-2xl font-semibold mt-8 mb-4 text-gray-900 dark:text-white">
        Just Starting Out, Need Sustainability
      </h3>

      <ul className="space-y-2">
        <li>2-3 resistance sessions (simple full-body routines)</li>
        <li>2-3 cardio sessions (whatever you enjoy most)</li>
        <li>Focus on building the habit, not optimizing the details</li>
        <li>Gradually increase volume as fitness improves</li>
      </ul>

      <div className="neumorph-card rounded-xl p-6 my-8 bg-purple-50 dark:bg-purple-900/20">
        <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
          Track Your Activity Burn
        </h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Curious how many calories your workouts burn? Get an estimate based on your stats and
          activity type.
        </p>
        <Link
          href="/calories-burned"
          className="neumorph-button inline-block px-4 py-2 rounded-lg text-sm font-medium hover:scale-105 transition-transform"
        >
          Calories Burned Calculator
        </Link>
      </div>

      <h2 className="text-3xl font-bold mt-12 mb-6 text-gray-900 dark:text-white">
        The Best Exercise Is the One You’ll Actually Do
      </h2>

      <p>If you love running and hate weights, do mostly running. You can still lose fat.</p>

      <p>
        If you love lifting and hate cardio, do mostly lifting. You will have less endurance and
        will rely more on your diet, but you will build strength.
      </p>

      <p>Many people do well with some of each. Variety also keeps training from getting dull.</p>

      <h2 className="text-3xl font-bold mt-12 mb-6 text-gray-900 dark:text-white">
        Final Thoughts
      </h2>

      <p>Three things to remember:</p>

      <ol className="space-y-3">
        <li>
          <strong>Lifting is the better choice for building and protecting muscle.</strong>
        </li>
        <li>
          <strong>Cardio usually burns more calories per session.</strong> That can make a deficit
          easier to reach.
        </li>
        <li>
          <strong>Consistency matters most.</strong> Pick a plan you can follow for six months.
        </li>
      </ol>

      <p>
        Start with what you enjoy. Add the other when you’re ready. Track your progress and adjust.
      </p>

      <div className="neumorph-card rounded-xl p-6 my-8 bg-gray-50 dark:bg-gray-800">
        <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
          Related Calculators
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Link
            href="/calorie-deficit"
            className="neumorph-button px-4 py-3 rounded-lg text-sm font-medium hover:scale-105 transition-transform text-center"
          >
            Calorie Deficit Calculator
          </Link>
          <Link
            href="/tdee"
            className="neumorph-button px-4 py-3 rounded-lg text-sm font-medium hover:scale-105 transition-transform text-center"
          >
            TDEE Calculator
          </Link>
          <Link
            href="/body-fat"
            className="neumorph-button px-4 py-3 rounded-lg text-sm font-medium hover:scale-105 transition-transform text-center"
          >
            Body Fat Calculator
          </Link>
          <Link
            href="/calories-burned"
            className="neumorph-button px-4 py-3 rounded-lg text-sm font-medium hover:scale-105 transition-transform text-center"
          >
            Calories Burned Calculator
          </Link>
        </div>
      </div>
      <div className="mt-12 border-t pt-8">
        <h3 className="text-xl font-semibold mb-4">References</h3>
        <ul className="space-y-3 text-sm text-gray-600">
          <li>
            Schuenke MD, Mikat RP, McBride JM. Effect of an acute period of resistance exercise on
            excess post-exercise oxygen consumption: implications for body mass management. Eur J
            Appl Physiol. 2002;86(5):411-417.{' '}
            <a
              href="https://doi.org/10.1007/s00421-001-0568-y"
              className="text-accent hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              doi.org
            </a>
          </li>
          <li>
            LaForgia J, Withers RT, Gore CJ. Effects of exercise intensity and duration on the
            excess post-exercise oxygen consumption. J Sports Sci. 2006;24(12):1247-1264.
          </li>
          <li>
            Wang Z, et al. Specific metabolic rates of major organs and tissues across adulthood. Am
            J Clin Nutr. 2010;92(6):1369-1377.{' '}
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2980962/"
              className="text-accent hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              pmc.ncbi.nlm.nih.gov
            </a>
          </li>
          <li>
            Heymsfield SB, et al. Weight loss composition is one-fourth fat-free mass: a critical
            review and critique of this widely cited rule. Obes Rev. 2014;15(4):310-321.{' '}
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3970209/"
              className="text-accent hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              pmc.ncbi.nlm.nih.gov
            </a>
          </li>
          <li>
            Beavers KM, et al. Effect of exercise type during intentional weight loss on body
            composition in older adults with obesity. Obesity. 2017;25(11):1823-1829.{' '}
            <a
              href="https://pubmed.ncbi.nlm.nih.gov/29086504/"
              className="text-accent hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              pubmed.ncbi.nlm.nih.gov
            </a>
          </li>
          <li>
            Willis LH, et al. Effects of aerobic and/or resistance training on body mass and fat
            mass in overweight or obese adults. J Appl Physiol. 2012;113(12):1831-1837.{' '}
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3544497/"
              className="text-accent hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              pmc.ncbi.nlm.nih.gov
            </a>
          </li>
        </ul>
      </div>
    </div>
  </article>
);

export default function CardioVsWeightsFatLossContent() {
  return CardioVsWeightsFatLossContentContent;
}
