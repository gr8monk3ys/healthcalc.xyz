import React from 'react';
import Link from 'next/link';
import AdBlock from '@/components/AdBlock';

const SleepRecoverySciencePageContent = (
  <div className="max-w-4xl mx-auto">
    <div className="mb-8">
      <span className="text-sm font-bold">Recovery Science</span>
      <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
        Sleep and Recovery: What the Research Says About Optimizing Rest
      </h1>
      <p className="text-gray-500 italic">
        Published: January 24, 2026 • Updated December 26, 2026 • 7 min read
      </p>
    </div>

    <div className="prose prose-lg max-w-none">
      <div className="neumorph p-6 rounded-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="space-y-2">
          <li>Adults are advised to get 7 or more hours of sleep a night.</li>
          <li>Short sleep can increase hunger and eating.</li>
          <li>
            In one lab study, sleeping in at the weekend did not undo the effects of short sleep
            during the week.
          </li>
          <li>Stop coffee about 9 hours before bed. Stop larger doses of caffeine earlier.</li>
          <li>Many people sleep better in a cool room. The best temperature varies.</li>
        </ul>
      </div>

      <p>
        This article covers what happens during sleep, how much adults need, and which changes have
        evidence behind them.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">What Happens During Sleep</h2>

      <p>
        Sleep runs in cycles of about 90 minutes. Each cycle moves through lighter and deeper
        stages.
      </p>

      <ul className="list-disc list-outside pl-5 space-y-2 my-4">
        <li>
          <strong>N1:</strong> a few minutes of light sleep as you drift off.
        </li>
        <li>
          <strong>N2:</strong> light sleep that takes up about half the night.
        </li>
        <li>
          <strong>N3:</strong> deep sleep. Most of it comes in the first half of the night.
        </li>
        <li>
          <strong>REM:</strong> the stage with the most vivid dreams. REM periods get longer toward
          morning, so a short night cuts REM most.
        </li>
      </ul>

      <p>Sleep after practice helps motor learning. Some of that seems to happen in N2 sleep.</p>
      <p>
        In a 2013 mouse study, sleeping mice cleared beta-amyloid about twice as fast as awake mice.
        That was not shown to be a REM effect.
      </p>

      <AdBlock format="horizontal" />

      <h2 className="text-2xl font-bold mt-8 mb-4">How Much Sleep Do You Need?</h2>

      <p>
        The American Academy of Sleep Medicine and the Sleep Research Society recommend 7 or more
        hours a night for adults.
      </p>
      <p>
        In a 2003 study by Van Dongen and colleagues, two weeks of 6 hours or less a night caused
        deficits equal to up to two nights without sleep. People were largely unaware of it.
      </p>
      <p>A few people do well on less sleep because of a gene variant. They are rare.</p>
      <p>
        In a 2011 Stanford study, 11 basketball players spent more time in bed for 5 to 7 weeks.
        They slept about 8.5 hours a night, and their sprint times and shooting improved. The study
        had no control group, so practice may explain some of the change.
      </p>
      <p>
        Our{' '}
        <Link href="/sleep" className="text-accent hover:underline">
          sleep calculator
        </Link>{' '}
        suggests bedtimes from your wake time. Pick an option with at least 7 hours.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Can You Catch Up at the Weekend?</h2>

      <p>
        Not fully. A 2019 study by Depner and colleagues compared three groups: up to 9 hours a
        night, 5 hours a night, and 5 hours on weekdays with free sleep at the weekend. The weekend
        group averaged only 66 extra minutes.
      </p>
      <p>
        Both short-sleep groups snacked more after dinner and gained about 3 pounds. Insulin
        sensitivity fell 13% in the short-sleep group and 27% in the weekend group.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Sleep, Hunger and Fat Loss</h2>

      <p>
        Short sleep can increase hunger and eating. Hormone changes were seen in one small study but
        not consistently since.
      </p>
      <p>
        In a 2010 study, 10 people ate the same reduced-calorie diet for two 14-day periods. They
        lost about 0.6 kg of fat with 5.5 hours in bed and 1.4 kg with 8.5 hours in bed.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Sleep and Muscle Recovery</h2>

      <p>
        Sleep loss blunts the night-time growth hormone pulse, but the 24-hour total is about the
        same. One sleepless night cut muscle protein synthesis by 18% in a small study.
      </p>
      <p>
        In a study of 10 young men, a week of 5-hour nights lowered daytime testosterone by 10 to
        15%.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Habits That May Help</h2>

      <h3 className="text-xl font-semibold mt-6 mb-3">A cool room</h3>
      <p>
        Many people sleep better in a cool room. The best temperature varies. Older adults may sleep
        better at 68 to 77F (20 to 25C).
      </p>

      <h3 className="text-xl font-semibold mt-6 mb-3">Daylight, then dim light</h3>
      <p>
        In a small 2014 study, office workers with windows slept 46 minutes longer on work nights
        than those without.
      </p>
      <p>
        In a 2011 lab study, room light before bed suppressed melatonin by a median of 71% compared
        with very dim light. Dim the lights in the evening, not only your screens.
      </p>

      <h3 className="text-xl font-semibold mt-6 mb-3">A regular schedule</h3>
      <p>
        A 2017 study of students linked irregular sleep to lower grades. That is an association, not
        proof of cause.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Caffeine</h2>

      <p>
        Caffeine’s half-life averages about 5 hours but ranges from about 1.5 to 9.5. Pregnancy,
        oral contraceptives, smoking and genes all affect it.
      </p>
      <p>
        A 2023 review suggested a cup of coffee (107 mg) at least 8.8 hours before bed, and a
        pre-workout (217.5 mg) at least 13.2 hours before.
      </p>
      <p>
        In a 2013 study of 12 adults, 400 mg of caffeine taken 6 hours before bed cut sleep by more
        than an hour, as measured by a sleep monitor.
      </p>
      <p>
        Our{' '}
        <Link href="/caffeine-calculator" className="text-accent hover:underline">
          caffeine calculator
        </Link>{' '}
        shows your estimated half-life and how long caffeine takes to clear.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Alcohol</h2>

      <p>Large amounts can make you fall asleep faster. The sleep that follows is worse.</p>
      <p>
        A 2025 meta-analysis of 27 studies found that about two standard drinks delayed and
        shortened REM sleep. More alcohol made it worse.
      </p>

      <AdBlock format="horizontal" />

      <h2 className="text-2xl font-bold mt-8 mb-4">Naps</h2>

      <p>
        In a 2007 study, a 30-minute nap after a short night improved alertness and sprint times in
        ten healthy men. NASA found better alertness in pilots after a nap of about 26 minutes.
      </p>
      <p>
        Keep naps short. Longer naps can leave you groggy, and a late nap can make it harder to fall
        asleep at night.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Sleep Trackers</h2>

      <p>
        Trackers are better at total sleep time than at sleep stages. In a 2019 study of the Oura
        Ring, the ring agreed with a sleep lab on deep sleep only 51% of the time.
      </p>
      <p>
        Use a tracker for trends over a week or two. Do not read much into one night’s deep sleep
        score.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">A Simple Plan</h2>

      <ol className="list-decimal list-outside pl-5 space-y-2 my-4">
        <li>
          Aim for at least 7 hours of actual sleep. That usually means spending longer than that in
          bed.
        </li>
        <li>Keep your sleep and wake times regular.</li>
        <li>Get daylight during the day and dim the lights in the evening.</li>
        <li>Keep the bedroom cool.</li>
        <li>Stop coffee about 9 hours before bed. Stop larger doses earlier.</li>
        <li>Drink less alcohol, or skip it.</li>
      </ol>

      <div className="neumorph p-6 rounded-lg mt-8">
        <h3 className="text-xl font-semibold mb-4">Related Calculators</h3>
        <ul className="list-disc list-outside pl-5 space-y-2">
          <li>
            <Link href="/sleep" className="text-accent hover:underline">
              Sleep Calculator
            </Link>{' '}
            - Bedtimes based on your wake time
          </li>
          <li>
            <Link href="/caffeine-calculator" className="text-accent hover:underline">
              Caffeine Calculator
            </Link>{' '}
            - Your estimated half-life and how long caffeine takes to clear
          </li>
          <li>
            <Link href="/bmr" className="text-accent hover:underline">
              BMR Calculator
            </Link>{' '}
            - Calories your body uses at rest
          </li>
          <li>
            <Link href="/calories-burned" className="text-accent hover:underline">
              Calories Burned Calculator
            </Link>{' '}
            - Calories used by activity
          </li>
        </ul>
      </div>

      <div className="mt-12 border-t pt-8">
        <h3 className="text-xl font-semibold mb-4">References</h3>
        <ul className="space-y-3 text-sm text-gray-600">
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4434546/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Watson NF, et al. Recommended amount of sleep for a healthy adult. American Academy of
              Sleep Medicine and Sleep Research Society. 2015.
            </a>
          </li>
          <li>
            <a
              href="https://ntrs.nasa.gov/citations/20040087752"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Van Dongen HPA, et al. The cumulative cost of additional wakefulness. Sleep. 2003.
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3119836"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Mah CD, et al. The effects of sleep extension on the athletic performance of
              collegiate basketball players. Sleep. 2011.
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3880190"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Xie L, et al. Sleep drives metabolite clearance from the adult brain. Science. 2013.
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4816304/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Laventure S, et al. NREM2 and sleep spindles are instrumental to the consolidation of
              motor sequence memories. PLoS Biol. 2016;14(3):e1002429.
            </a>
          </li>
          <li>
            <a
              href="https://www.nih.gov/news-events/nih-research-matters/weekend-catch-cant-counter-chronic-sleep-deprivation"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              National Institutes of Health. Weekend catch-up can’t counter chronic sleep
              deprivation. 2019.
            </a>
          </li>
          <li>
            <a
              href="https://www.colorado.edu/today/2019/02/28/catching-sleep-weekend-doesnt-work"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              University of Colorado Boulder. Report on the 2019 weekend catch-up sleep study.
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4098122/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Chaput JP, St-Onge MP. Increased food intake by insufficient sleep in humans: are we
              jumping the gun on the hormonal explanation? Front Endocrinol. 2014;5:116.
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2951287"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Nedeltcheva AV, et al. Insufficient sleep undermines dietary efforts to reduce
              adiposity. Ann Intern Med. 2010.
            </a>
          </li>
          <li>
            <a
              href="https://pubmed.ncbi.nlm.nih.gov/11052586/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Effect of sleep deprivation on overall 24 h growth-hormone secretion. Lancet.
              2000;356(9239):1408.
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7785053"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Lamon S, et al. The effect of acute sleep deprivation on skeletal muscle protein
              synthesis and the hormonal environment. Physiol Rep. 2021;9(1):e14660.
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4445839/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Leproult R, Van Cauter E. Effect of 1 week of sleep restriction on testosterone levels
              in young healthy men. JAMA. 2011.
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10529213/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Baniassadi A, et al. Nighttime ambient temperature and sleep in community-dwelling
              older adults. Sci Total Environ. 2023;899:165623.
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4031400"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Boubekri M, et al. Impact of windows and daylight exposure on overall health and sleep
              quality of office workers: a case-control pilot study. J Clin Sleep Med.
              2014;10(6):603-611.
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3047226"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Gooley JJ, et al. Exposure to room light before bedtime suppresses melatonin onset and
              shortens melatonin duration in humans. J Clin Endocrinol Metab. 2011;96(3):E463-E472.
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5468315"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Phillips AJK, et al. Irregular sleep/wake patterns are associated with poorer academic
              performance and delayed circadian and sleep/wake timing. Sci Rep. 2017.
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10930107/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Antonio J, et al. Common questions and misconceptions about caffeine supplementation:
              what does the scientific evidence really show? J Int Soc Sports Nutr.
              2024;21(1):2323919.
            </a>
          </li>
          <li>
            <a
              href="https://eprints.leedsbeckett.ac.uk/id/eprint/9625"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Review and meta-analysis of caffeine and sleep. 2023.
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3805807"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Drake C, et al. Caffeine effects on sleep taken 0, 3, or 6 hours before going to bed.
              J Clin Sleep Med. 2013.
            </a>
          </li>
          <li>
            <a
              href="https://research.monash.edu/en/publications/the-effect-of-alcohol-on-subsequent-sleep-in-healthy-adults-a-sys/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Gardiner C, et al. The effect of alcohol on subsequent sleep in healthy adults: a
              systematic review and meta-analysis. Sleep Med Rev. 2025;80:102030.
            </a>
          </li>
          <li>
            <a
              href="https://sponet.de/sponet/Record/4013375"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Waterhouse J, et al. The role of a short post-lunch nap in improving cognitive, motor,
              and sprint performance in participants with partial sleep deprivation. J Sports Sci.
              2007;25(14):1557-1566.
            </a>
          </li>
          <li>
            <a
              href="https://ntrs.nasa.gov/citations/19950006379"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              NASA report on planned rest for pilots on long flights.
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6095823"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              de Zambotti M, et al. The Sleep of the Ring: Comparison of the OURA Sleep Tracker
              Against Polysomnography. Behav Sleep Med. 2019.
            </a>
          </li>
        </ul>
      </div>
    </div>
  </div>
);

export default function SleepRecoverySciencePage() {
  return SleepRecoverySciencePageContent;
}
