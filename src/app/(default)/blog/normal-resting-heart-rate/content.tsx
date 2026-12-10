import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import AdBlock from '@/components/AdBlock';
import RelatedCalculatorLinks from '@/components/RelatedCalculatorLinks';
import RelatedGuides from '@/components/RelatedGuides';
import { MedicalDisclaimer } from '@/components/MedicalDisclaimer';

const TITLE =
  'What Is a Normal Resting Heart Rate? Where 60 to 100 Comes From and What It Misses | HealthCalc Blog';
const DESCRIPTION =
  'Where the 60 to 100 bpm range for resting heart rate comes from, why one cardiologist argued for 50 to 90, and what large studies link to a resting rate above 80.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    'normal resting heart rate, resting heart rate, resting pulse, 60 to 100 bpm, resting heart rate chart, low resting heart rate, high resting heart rate, bradycardia, tachycardia, resting heart rate calculator',
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    url: 'https://www.healthcalc.xyz/blog/normal-resting-heart-rate',
    images: [
      {
        url: '/images/blog/normal-resting-heart-rate.jpg',
        width: 1200,
        height: 630,
        alt: 'What Is a Normal Resting Heart Rate?',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/images/blog/normal-resting-heart-rate.jpg'],
  },
};

const linkClass = 'text-accent hover:underline';

const SOURCES = {
  aha: 'https://www.heart.org/en/health-topics/high-blood-pressure/the-facts-about-high-blood-pressure/all-about-heart-rate-pulse',
  medline: 'https://medlineplus.gov/ency/article/003399.htm',
  nhlbi: 'https://www.nhlbi.nih.gov/health/arrhythmias/types',
  spodick: 'https://pubmed.ncbi.nlm.nih.gov/8685750/',
  zhang: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4754196/',
  jensen: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3664385/',
  quer: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7001906/',
  reimers: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6306777/',
} as const;

const NormalRestingHeartRatePageContent = (
  <div className="max-w-4xl mx-auto">
    <div className="mb-8">
      <span className="inline-block bg-accent/10 text-accent text-sm px-3 py-1 rounded-full">
        Health &amp; Science
      </span>
      <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
        What is a normal resting heart rate? Where 60 to 100 comes from and what it misses
      </h1>
      <p className="text-gray-500 italic">7 min read</p>
    </div>

    <div className="prose prose-lg max-w-none">
      <div className="neumorph p-6 rounded-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Key takeaways</h2>
        <ul className="space-y-2">
          <li>
            The American Heart Association and the NIH put a normal adult resting heart rate at 60
            to 100 beats per minute. Well-trained athletes often sit between 40 and 60.
          </li>
          <li>
            Those two cutoffs were set by consensus. A cardiologist who tested them on 500 healthy
            people in the 1990s proposed 50 to 90 instead.
          </li>
          <li>
            In a 2016 meta-analysis of more than 1.2 million people, a resting rate above 80 was
            linked to a 45% higher risk of death from any cause than the lowest group.
          </li>
          <li>
            In a wearable dataset of 92,457 adults, one person&rsquo;s normal differed from
            another&rsquo;s by as much as 70 bpm, so your own trend tells you more than the range.
          </li>
        </ul>
      </div>

      <AdBlock format="horizontal" />

      <p>
        Ask what a normal resting heart rate is and nearly every source gives the same answer: 60 to
        100 beats per minute. Our{' '}
        <Link href="/resting-heart-rate" className={linkClass}>
          Resting Heart Rate Calculator
        </Link>{' '}
        draws a line inside that range, at 80, so a result of 85 comes back as elevated even though
        the American Heart Association calls it normal. The answer is in where the two numbers come
        from. One describes the edges of healthy. The other comes from studies that followed large
        groups of people for years.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">The standard range</h2>

      <p>
        The American Heart Association&rsquo;s page{' '}
        <a href={SOURCES.aha} className={linkClass} target="_blank" rel="noopener noreferrer">
          &ldquo;All About Heart Rate (Pulse)&rdquo;
        </a>{' '}
        says a normal resting heart rate is between 60 and 100 beats per minute &ldquo;if you are
        sitting or lying and you are calm and feeling well.&rdquo; That condition is part of the
        definition, and it is easy to skip. A pulse taken right after climbing stairs, or during an
        argument, is not a resting heart rate.
      </p>

      <p>
        The NIH&rsquo;s MedlinePlus{' '}
        <a href={SOURCES.medline} className={linkClass} target="_blank" rel="noopener noreferrer">
          pulse reference
        </a>{' '}
        gives the same 60 to 100 for children 10 and older and for adults, seniors included, and a
        separate band of 40 to 60 for well-trained athletes. Younger children run faster: 80 to 130
        at ages 1 to 2, 70 to 110 at ages 7 to 9. The calculator uses adult cutoffs and is not meant
        for children.
      </p>

      <p>
        The edges have names. The National Heart, Lung, and Blood Institute{' '}
        <a href={SOURCES.nhlbi} className={linkClass} target="_blank" rel="noopener noreferrer">
          defines
        </a>{' '}
        bradycardia as a resting rate slower than 60 and tachycardia as one faster than 100. It also
        says that some people, especially young or physically fit people, may normally have slower
        heart rates. The AHA makes the same point from the other side: a rate under 60 can come from
        fitness or from a drug such as a beta blocker, and a rate over 100 can be a sign of
        something temporary. Neither label is a diagnosis on its own.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Why 60 and 100, and the case for 50 and 90</h2>

      <p>
        Round numbers invite the question of who chose them. David Spodick, a cardiologist at St.
        Vincent Hospital in Worcester, Massachusetts, spent much of the early 1990s asking it. In a{' '}
        <a href={SOURCES.spodick} className={linkClass} target="_blank" rel="noopener noreferrer">
          1996 paper in the <em>Southern Medical Journal</em>
        </a>
        , he wrote that the 100 and 60 thresholds &ldquo;were established by consensus and never
        formally examined.&rdquo; He measured 500 healthy people, found the results consistent with
        normal data from the Framingham Study and from a second cohort of more than 18,000, and
        proposed rounded limits of 50 and 90.
      </p>

      <p>
        His argument was that both of the old cutoffs sit too high. Lowering the top to 90 would
        flag more true fast rhythms, and lowering the bottom to 50 would stop labeling healthy slow
        hearts as bradycardia. The proposal did not replace the textbook range. The AHA and NIH
        pages above still use 60 to 100, and you should read any claim that &ldquo;normal is really
        50 to 90&rdquo; as one researcher&rsquo;s well-argued case, not as a guideline.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">What happens above 80</h2>

      <p>
        The stronger reason to look closely at the upper part of the range comes from long-term
        studies. Dongfeng Zhang and colleagues at Qingdao University pooled 46 prospective studies
        covering 1,246,203 people and 78,349 deaths in a{' '}
        <a href={SOURCES.zhang} className={linkClass} target="_blank" rel="noopener noreferrer">
          2016 meta-analysis in the <em>Canadian Medical Association Journal</em>
        </a>
        . Each 10 bpm increase in resting heart rate came with a 9% higher risk of death from any
        cause and an 8% higher risk of cardiovascular death.
      </p>

      <p>
        Compared with the lowest heart-rate group in each study, people at 60 to 80 bpm had a 12%
        higher risk of death from any cause. Above 80, the risk was 45% higher, and cardiovascular
        death 33% higher. The all-cause risk climbed in a straight line from 45 bpm upward, while
        the cardiovascular risk became significant at around 90. The authors also reported
        substantial heterogeneity between studies and signs of publication bias, so treat any one of
        these figures as approximate.
      </p>

      <p>
        A fair objection is that a low heart rate might just be a sign of fitness, and fitness is
        what protects you. Magnus Jensen and colleagues tested that in the{' '}
        <a href={SOURCES.jensen} className={linkClass} target="_blank" rel="noopener noreferrer">
          Copenhagen Male Study (<em>Heart</em>, 2013)
        </a>
        , which had measured both resting heart rate and VO2 max in 2,798 healthy middle-aged men
        and followed them for 16 years. After adjusting for fitness, leisure-time activity and the
        usual cardiovascular risk factors, the risk of death still rose 16% per 10 bpm. Men above 90
        had about three times the risk of men at 50 or below. That is one cohort, of men only, and
        it shows an association rather than a cause.
      </p>

      <p>
        The calculator&rsquo;s cutoffs line up with this research. It labels under 60
        &ldquo;Athletic / Low,&rdquo; 60 to 79 &ldquo;Normal,&rdquo; 80 to 100
        &ldquo;Elevated&rdquo; and over 100 &ldquo;High.&rdquo; The 80 line matches the top category
        in Zhang&rsquo;s analysis. An &ldquo;Elevated&rdquo; result means your number sits in the
        band where population risk was higher in those studies. It does not mean something is wrong
        with your heart, and the AHA would still call it normal.
      </p>

      <AdBlock format="rectangle" />

      <h2 className="text-2xl font-bold mt-8 mb-4">Your normal is not the population&rsquo;s</h2>

      <p>
        The most useful dataset on this question came from wrist trackers. Giorgio Quer and
        colleagues at the Scripps Research Translational Institute analyzed{' '}
        <a href={SOURCES.quer} className={linkClass} target="_blank" rel="noopener noreferrer">
          about 33 million daily resting heart rate readings from 92,457 U.S. adults
        </a>{' '}
        who wore a tracker for at least 35 weeks between 2016 and 2018 (<em>PLOS ONE</em>, 2020).
        The average was 65 bpm. Individual averages ranged from 40 to 109, and the authors concluded
        that one person&rsquo;s normal can differ from another&rsquo;s by as much as 70 bpm.
      </p>

      <p>
        Within a person, the number was far steadier. It drifted with the seasons, lowest in July
        and highest in January, and 20% of people had at least one week where it moved by 10 bpm or
        more. If you track your own rate, that is the more useful signal: a sustained change from
        your baseline says more than where the baseline falls on a chart.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Can you lower it?</h2>

      <p>
        Usually, yes, though by how much varies. Anne Reimers and colleagues reviewed 191 studies of
        exercise and resting heart rate in healthy people in a{' '}
        <a href={SOURCES.reimers} className={linkClass} target="_blank" rel="noopener noreferrer">
          2018 meta-analysis in the <em>Journal of Clinical Medicine</em>
        </a>
        . Every type of exercise they looked at lowered it, but only endurance training and yoga did
        so significantly in both men and women. People who started with a higher rate saw larger
        drops, and older participants saw smaller ones. The AHA adds that a low amount of physical
        activity doesn&rsquo;t usually change the resting rate much.
      </p>

      <p>
        If you want to see where training fits in more detail, our posts on{' '}
        <Link href="/blog/heart-rate-training-science" className={linkClass}>
          heart rate training
        </Link>{' '}
        and{' '}
        <Link href="/blog/vo2-max-longevity-biomarker" className={linkClass}>
          VO2 max as a longevity marker
        </Link>{' '}
        go further.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Taking a reading that means something</h2>

      <p>
        The AHA&rsquo;s method is simple: find the pulse on the inside of your wrist with your index
        and middle fingers and count the beats for a full 60 seconds, sitting or lying down and
        calm. It lists what moves the number in the meantime. A higher body temperature raises it,
        as do stress, anxiety and pain. Standing up gives a brief bump that settles within a few
        minutes. Beta blockers and calcium channel blockers slow it, and people with obesity may run
        higher. Our calculator&rsquo;s own advice is to measure first thing in the morning, before
        caffeine or activity, which removes most of those variables. Taking it on several mornings
        and averaging beats any single reading.
      </p>

      <p>
        On when to act, the AHA is specific. Tell a healthcare professional if your heart rate has
        been slower or faster than usual, or if you have felt weak, dizzy or faint. Call 911 if your
        heart rate is suddenly very high or very low for you, especially with chest pain, shortness
        of breath, dizziness or fainting. Both of those are measured against your own usual rate,
        not the 60 to 100 range.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Reading your result</h2>

      <p>
        The{' '}
        <Link href="/resting-heart-rate" className={linkClass}>
          Resting Heart Rate Calculator
        </Link>{' '}
        takes one number and returns a category. It cannot tell an endurance athlete at 48 from
        someone whose rate is slow because of a medication, and it cannot see a week-long rise from
        your usual 58 to 70, which is still &ldquo;Normal&rdquo; on its scale. The research above
        links a lower resting rate with a lower risk of death, and that fitness explains only part
        of the link. How much of your own number you can move, and what moving it would buy you, the
        studies leave open.
      </p>

      <MedicalDisclaimer variant="full" className="mt-8" />

      <RelatedCalculatorLinks slugs={['resting-heart-rate', 'heart-rate-zones', 'vo2-max']} />
      <RelatedGuides />

      <div className="mt-12 border-t pt-8">
        <h3 className="text-xl font-semibold mb-4">References</h3>
        <ul className="space-y-3 text-sm text-gray-600">
          <li>
            American Heart Association. All About Heart Rate (Pulse).{' '}
            <a href={SOURCES.aha} className={linkClass} target="_blank" rel="noopener noreferrer">
              heart.org
            </a>
          </li>
          <li>
            MedlinePlus, U.S. National Library of Medicine. Pulse.{' '}
            <a
              href={SOURCES.medline}
              className={linkClass}
              target="_blank"
              rel="noopener noreferrer"
            >
              medlineplus.gov
            </a>
          </li>
          <li>
            National Heart, Lung, and Blood Institute. Arrhythmias: Types.{' '}
            <a href={SOURCES.nhlbi} className={linkClass} target="_blank" rel="noopener noreferrer">
              nhlbi.nih.gov
            </a>
          </li>
          <li>
            Spodick DH. Normal sinus heart rate: appropriate rate thresholds for sinus tachycardia
            and bradycardia. South Med J. 1996;89(7):666-667.{' '}
            <a
              href={SOURCES.spodick}
              className={linkClass}
              target="_blank"
              rel="noopener noreferrer"
            >
              PMID 8685750
            </a>
          </li>
          <li>
            Zhang D, Shen X, Qi X. Resting heart rate and all-cause and cardiovascular mortality in
            the general population: a meta-analysis. CMAJ. 2016;188(3):E53-E63.{' '}
            <a href={SOURCES.zhang} className={linkClass} target="_blank" rel="noopener noreferrer">
              PMC4754196
            </a>
          </li>
          <li>
            Jensen MT, Suadicani P, Hein HO, Gyntelberg F. Elevated resting heart rate, physical
            fitness and all-cause mortality: a 16-year follow-up in the Copenhagen Male Study.
            Heart. 2013;99(12):882-887.{' '}
            <a
              href={SOURCES.jensen}
              className={linkClass}
              target="_blank"
              rel="noopener noreferrer"
            >
              PMC3664385
            </a>
          </li>
          <li>
            Quer G, Gouda P, Galarnyk M, Topol EJ, Steinhubl SR. Inter- and intraindividual
            variability in daily resting heart rate and its associations with age, sex, sleep, BMI,
            and time of year. PLoS One. 2020;15(2):e0227709.{' '}
            <a href={SOURCES.quer} className={linkClass} target="_blank" rel="noopener noreferrer">
              PMC7001906
            </a>
          </li>
          <li>
            Reimers AK, Knapp G, Reimers CD. Effects of exercise on the resting heart rate: a
            systematic review and meta-analysis of interventional studies. J Clin Med.
            2018;7(12):503.{' '}
            <a
              href={SOURCES.reimers}
              className={linkClass}
              target="_blank"
              rel="noopener noreferrer"
            >
              PMC6306777
            </a>
          </li>
        </ul>
      </div>
    </div>
  </div>
);

export default function NormalRestingHeartRatePage() {
  return NormalRestingHeartRatePageContent;
}
