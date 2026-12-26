import React from 'react';
import Link from 'next/link';
import AdBlock from '@/components/AdBlock';

const GLP1SideEffectsWhatToExpectPageContent = (
  <div className="max-w-4xl mx-auto">
    <div className="mb-8">
      <span className="text-sm font-bold">GLP-1 &amp; Weight Loss</span>
      <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
        GLP-1 Side Effects: What Actually Happens and How to Manage Them
      </h1>
      <p className="text-gray-500 italic">
        Published: January 12, 2026 &bull; Updated December 26, 2026 &bull; 11 min read
      </p>
    </div>

    <div className="prose prose-lg max-w-none">
      <div className="neumorph p-6 rounded-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="space-y-2">
          <li>
            Nausea was the most common side effect. In STEP 1 it affected 44% of people on
            semaglutide 2.4 mg and 17% on placebo.
          </li>
          <li>
            Stomach side effects are most common while the dose is rising. Smaller meals may help.
          </li>
          <li>
            “Ozempic face” is not a drug side effect per se. It is what rapid weight loss looks like
            on anyone’s face, especially over age 40.
          </li>
          <li>
            The labels warn about thyroid tumors seen in rodents. Human studies so far have not
            shown a substantial increase in thyroid cancer, but a small one cannot be ruled out.
          </li>
          <li>
            In November 2026 the FDA required a warning about a potential risk of sudden vision
            loss. Get care right away if your vision changes suddenly.
          </li>
        </ul>
      </div>

      <p>
        Every medication has side effects. Some are common and usually mild. A few need attention
        quickly.
      </p>

      <p>This breakdown uses clinical trial data and the FDA prescribing information.</p>

      <AdBlock format="horizontal" />

      <h2 className="text-2xl font-bold mt-10 mb-4">Nausea: The Most Common Side Effect</h2>

      <p>
        Nausea was the most common side effect in the main semaglutide and tirzepatide weight loss
        trials.
      </p>

      <p>
        In STEP 1 (semaglutide 2.4 mg), 44.2% of people in the drug group reported nausea, compared
        to 17.4% on placebo. In SURMOUNT-1 (tirzepatide), it was 25% to 33% depending on the dose,
        and 9.5% on placebo.
      </p>

      <p>
        Most nausea was mild to moderate. In STEP 1, 4.5% of people on semaglutide stopped because
        of GI side effects, versus 0.8% on placebo.
      </p>

      <p>Nausea was reported most often while the dose was being raised.</p>

      <h3 className="text-xl font-semibold mt-8 mb-3">What May Help</h3>

      <ul className="space-y-2 mb-6">
        <li>
          <strong>Eat smaller meals.</strong> Your stomach empties more slowly on these drugs, so a
          full-size meal can make you feel sick.
        </li>
        <li>
          <strong>Avoid high-fat foods.</strong> Fat delays gastric emptying further.
        </li>
        <li>
          <strong>Do not lie down after eating.</strong> Staying upright for a while can help with
          nausea and reflux.
        </li>
        <li>
          <strong>Ginger is unproven here.</strong> Ginger may help nausea in pregnancy. No good
          evidence was found for GLP-1 nausea. Check with your doctor if you take other medicines.
        </li>
        <li>
          <strong>Stay hydrated.</strong> Sip water throughout the day rather than drinking large
          amounts at once.
        </li>
        <li>
          <strong>Tell your prescriber.</strong> If side effects are hard to live with, ask about
          the dose schedule. Do not change it yourself.
        </li>
      </ul>

      <h2 className="text-2xl font-bold mt-10 mb-4">The Full GI Side Effect Spectrum</h2>

      <p>
        GLP-1 medications affect the whole gut. These rates are from the main weight loss trial of
        each drug. Each cell shows the drug first, then placebo.
      </p>

      <div className="overflow-x-auto my-8">
        <table className="min-w-full text-sm border border-gray-200 dark:border-gray-700">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800">
              <th className="px-4 py-3 text-left font-semibold">Side Effect</th>
              <th className="px-4 py-3 text-left font-semibold">
                Semaglutide 2.4 mg / placebo (STEP 1)
              </th>
              <th className="px-4 py-3 text-left font-semibold">
                Tirzepatide 15 mg / placebo (SURMOUNT-1)
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            <tr>
              <td className="px-4 py-3">Nausea</td>
              <td className="px-4 py-3">44.2% / 17.4%</td>
              <td className="px-4 py-3">31.0% / 9.5%</td>
            </tr>
            <tr>
              <td className="px-4 py-3">Diarrhea</td>
              <td className="px-4 py-3">31.5% / 15.9%</td>
              <td className="px-4 py-3">23.0% / 7.3%</td>
            </tr>
            <tr>
              <td className="px-4 py-3">Vomiting</td>
              <td className="px-4 py-3">24.8% / 6.6%</td>
              <td className="px-4 py-3">12.2% / 1.7%</td>
            </tr>
            <tr>
              <td className="px-4 py-3">Constipation</td>
              <td className="px-4 py-3">23.4% / 9.5%</td>
              <td className="px-4 py-3">11.7% / 5.8%</td>
            </tr>
            <tr>
              <td className="px-4 py-3">Abdominal pain</td>
              <td className="px-4 py-3">10.0% / 5.5%</td>
              <td className="px-4 py-3">4.9% / 3.3%</td>
            </tr>
            <tr>
              <td className="px-4 py-3">Dyspepsia (indigestion)</td>
              <td className="px-4 py-3">10.3% / 3.5%</td>
              <td className="px-4 py-3">11.3% / 4.2%</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Some people on placebo had these symptoms too, because stomach complaints are common in
        general.
      </p>

      <p>
        The two columns come from different trials, so compare them with care. In SURMOUNT-5, which
        compared the two drugs directly, nausea was similar (44% each). Vomiting was lower with
        tirzepatide (15% vs 21%), and fewer people stopped because of GI effects (2.7% vs 5.6%).
      </p>

      <h3 className="text-xl font-semibold mt-8 mb-3">Managing Constipation</h3>

      <p>GLP-1 medications slow the gut, which can cause constipation.</p>

      <p>
        Add fiber gradually, drink enough, and walk after meals. If that does not work, ask a doctor
        or pharmacist about an over-the-counter laxative. The MiraLAX label says not to use it for
        more than 7 days, and to ask a doctor first if you have nausea, vomiting, abdominal pain or
        kidney disease.
      </p>

      <p>
        Call your doctor if constipation does not improve. Get care right away if it comes with
        severe belly pain or vomiting.
      </p>

      <AdBlock format="horizontal" />

      <h2 className="text-2xl font-bold mt-10 mb-4">“Ozempic Face” and Muscle Loss</h2>

      <p>
        The term “Ozempic face” went viral in 2023 and has caused a lot of worry. What people call
        “Ozempic face” is not a drug-specific side effect. It is what happens when anyone loses
        15-25% of their body weight relatively quickly: the fat pads in the face deflate, and the
        skin (especially in people over 40 whose skin has less elasticity) sags.
      </p>

      <p>
        The same thing happens after bariatric surgery. It happens after aggressive dieting. It
        happens anytime you lose a lot of weight fast. The fact that it has a catchy name attached
        to a specific drug makes it seem unique to that drug, but it is not.
      </p>

      <p>
        In SURMOUNT-1, about a quarter of the weight lost on tirzepatide was lean mass, the same
        share as with placebo. Lean mass includes water and organs as well as muscle.
      </p>

      <p>
        Protein and resistance training may help limit muscle loss. Research on resistance training
        together with GLP-1 drugs is still limited. Our{' '}
        <Link href="/glp1-calculator" className="text-blue-600 dark:text-blue-400 hover:underline">
          GLP-1 calculator
        </Link>{' '}
        gives a rough protein range to discuss with your prescriber or dietitian.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Gallbladder Issues</h2>

      <p>
        Rapid weight loss raises the risk of gallstones, and GLP-1 medications may add to that risk.
      </p>

      <p>
        In the STEP 1 trial, gallbladder-related disorders (gallstones, cholecystitis, biliary
        colic) occurred in 2.6% of the semaglutide group versus 1.2% in the placebo group.
      </p>

      <p>Some cases need surgery to remove the gallbladder.</p>

      <p>
        Warning signs include: sudden sharp pain in the right upper abdomen (especially after eating
        fatty foods), pain that radiates to the right shoulder or back, nausea and vomiting that
        feel different from your baseline GLP-1 nausea, and fever. If you experience these, contact
        your doctor promptly.
      </p>

      <p>
        The risk is higher if you are female, over 40, losing weight quickly, or have had gallstones
        before.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Pancreatitis</h2>

      <p>
        A 2025 meta-analysis of 62 randomized trials found a slightly higher risk of pancreatitis
        with GLP-1 drugs. The authors said the difference is likely small. FDA labels carry a
        warning about acute pancreatitis, including fatal cases.
      </p>

      <p>In STEP 1, 3 people on semaglutide (0.2%) and none on placebo had acute pancreatitis.</p>

      <p>
        Tell your prescriber if you have ever had pancreatitis. It is not a listed contraindication,
        but it matters to the decision.
      </p>

      <p>
        If you have severe abdominal pain that does not go away, go to the emergency room and say
        that you take a GLP-1 drug. The pain may spread to your back and may come with vomiting.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">The Thyroid Cancer Question</h2>

      <p>
        The weight loss drugs semaglutide, tirzepatide and liraglutide carry a boxed warning about
        thyroid C-cell tumors.
      </p>

      <p>
        In rodents, these drugs caused thyroid C-cell tumors, including medullary thyroid carcinoma
        (MTC). The Wegovy label says these tumors occurred in rodents at clinically relevant
        exposures. It is not known whether the drugs cause them in people.
      </p>

      <p>
        A 2024 Scandinavian study in The BMJ followed 145,410 GLP-1 users for a mean of 3.9 years.
        It found no substantial increase in thyroid cancer (hazard ratio 0.93, 95% CI 0.66 to 1.31).
        The authors could not rule out a small increase. Most users took liraglutide, and medullary
        cancers were too few to judge (1.19, 0.37 to 3.86).
      </p>

      <p>
        People with a personal or family history of MTC, or with MEN2, should not take these drugs.
      </p>

      <AdBlock format="horizontal" />

      <h2 className="text-2xl font-bold mt-10 mb-4">Other Side Effects Worth Knowing About</h2>

      <h3 className="text-xl font-semibold mt-8 mb-3">Injection Site Reactions</h3>

      <p>
        Reported by 1.4% of people on Wegovy 2.4 mg and 6% to 8% on Zepbound in trials. Changing
        where you inject each week can help.
      </p>

      <h3 className="text-xl font-semibold mt-8 mb-3">Headache</h3>

      <p>
        In STEP 1, 15.2% of people on semaglutide reported headaches, versus 12.2% on placebo.
        Drinking or eating too little can cause headaches.
      </p>

      <h3 className="text-xl font-semibold mt-8 mb-3">Fatigue</h3>

      <p>
        Some people feel tired, especially when they are eating much less or feeling sick. Tell your
        prescriber if it does not improve.
      </p>

      <h3 className="text-xl font-semibold mt-8 mb-3">Hair Loss</h3>

      <p>
        In trials it was reported by 3.3% on Wegovy 2.4 mg (1% on placebo), 5.8% on 7.2 mg, and 7.1%
        of women on Zepbound (1.3% on placebo). Rapid weight loss of any kind can cause temporary
        shedding. Talk to your doctor if it worries you.
      </p>

      <h3 className="text-xl font-semibold mt-8 mb-3">Mental Health Effects</h3>

      <p>
        In January 2026 the FDA reviewed 91 trials, found no increased risk of suicidal thoughts or
        behavior, and asked companies to remove the warning from Saxenda, Wegovy and Zepbound. If
        you notice new or worsening depression, anxiety, or suicidal thoughts, tell a doctor right
        away.
      </p>

      <h3 className="text-xl font-semibold mt-8 mb-3">Slow Stomach Emptying and Anesthesia</h3>

      <p>
        GLP-1 medications slow stomach emptying by design. In rare cases it becomes severe
        (gastroparesis). A 2023 study in JAMA linked GLP-1 drugs used for weight loss to a higher
        risk of gastroparesis than another weight loss drug.
      </p>

      <p>
        Food can stay in the stomach during anesthesia. Guidance from several medical societies in
        2024 says most patients can keep taking their GLP-1 drug before elective surgery. Some need
        a liquid diet for 24 hours, or a delay while the dose is still rising. Do not decide this
        yourself. Tell your surgeon, anesthesiologist and prescriber well before any procedure with
        anesthesia or deep sedation.
      </p>

      <h3 className="text-xl font-semibold mt-8 mb-3">Sudden Vision Loss</h3>
      <p>
        In November 2026 the FDA required GLP-1 labels to warn about a rare eye condition called
        NAION. The risk is described as potential, and a causal link has not been established. It
        can cause sudden, painless vision loss in one eye, often noticed on waking. Contact a health
        care professional right away if this happens. People with type 2 diabetes can also have
        worsening diabetic retinopathy.
      </p>
      <h3 className="text-xl font-semibold mt-8 mb-3">Low Blood Sugar</h3>
      <p>
        The risk is higher if you also take insulin or a sulfonylurea. Your prescriber may need to
        lower those doses. Do not change them yourself.
      </p>
      <h3 className="text-xl font-semibold mt-8 mb-3">Birth Control Pills</h3>
      <p>
        Tirzepatide may make birth control pills less reliable. The Zepbound label says to switch to
        a non-oral method, or add a barrier method, for 4 weeks after starting and 4 weeks after
        each dose increase.
      </p>
      <h2 className="text-2xl font-bold mt-10 mb-4">Quick Reference: What May Help</h2>

      <div className="overflow-x-auto my-8">
        <table className="min-w-full text-sm border border-gray-200 dark:border-gray-700">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800">
              <th className="px-4 py-3 text-left font-semibold">Side Effect</th>

              <th className="px-4 py-3 text-left font-semibold">What Helps</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            <tr>
              <td className="px-4 py-3">Nausea</td>

              <td className="px-4 py-3">
                Small meals, less fatty food, staying upright after eating
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3">Vomiting</td>

              <td className="px-4 py-3">
                Smaller portions, bland foods. Call your prescriber if you cannot keep fluids down
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3">Constipation</td>

              <td className="px-4 py-3">
                Fiber, fluids, walking, and a laxative if your doctor or pharmacist agrees
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3">Diarrhea</td>

              <td className="px-4 py-3">
                Fluids, less fatty food. Call your doctor if it does not stop
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3">Headache</td>

              <td className="px-4 py-3">
                Drinking and eating enough. Ask a pharmacist about pain relief
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3">Fatigue</td>

              <td className="px-4 py-3">Eating enough, rest</td>
            </tr>
            <tr>
              <td className="px-4 py-3">Hair loss</td>

              <td className="px-4 py-3">Often temporary. Talk to your doctor if it worries you</td>
            </tr>
            <tr>
              <td className="px-4 py-3">Injection site reactions</td>

              <td className="px-4 py-3">Changing where you inject</td>
            </tr>
            <tr>
              <td className="px-4 py-3">GERD/reflux</td>

              <td className="px-4 py-3">Small meals, not eating close to bedtime</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4">When to Call Your Doctor</h2>

      <p>Many side effects are mild. These situations need medical attention quickly.</p>

      <div className="neumorph-card rounded-xl p-6 my-8 bg-red-50 dark:bg-red-900/20">
        <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
          Red Flags: Seek Medical Attention
        </h3>
        <ul className="space-y-2 text-gray-700 dark:text-gray-300">
          <li>
            <strong>Severe abdominal pain that does not resolve</strong> (especially pain radiating
            to the back). Could indicate pancreatitis.
          </li>
          <li>
            <strong>Persistent vomiting for more than 24 hours</strong> or inability to keep fluids
            down. This can cause dehydration.
          </li>
          <li>
            <strong>Signs of allergic reaction:</strong> difficulty breathing, facial swelling,
            rapid heartbeat, severe rash.
          </li>
          <li>
            <strong>Sharp right upper abdominal pain after eating,</strong> especially with fever.
            Could indicate gallbladder problems.
          </li>
          <li>
            <strong>Sudden vision loss or change,</strong> often painless and in one eye. Contact a
            health care professional right away.
          </li>
          <li>
            <strong>Signs of severe dehydration:</strong> dark urine, dizziness when standing, rapid
            heartbeat, confusion.
          </li>
          <li>
            <strong>Signs of low blood sugar:</strong> shaking, sweating, confusion, fast heartbeat.
          </li>
          <li>
            <strong>New or worsening depression, anxiety, or suicidal thoughts.</strong> In the US
            you can call or text 988 at any time.
          </li>
          <li>
            <strong>A lump or swelling in your neck,</strong> difficulty swallowing, or persistent
            hoarseness (thyroid concern).
          </li>
        </ul>
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4">Other Changes People Report</h2>

      <p>These come up in daily life more than in trial tables.</p>

      <p>
        <strong>Your relationship with food may change.</strong> Eating can be a source of pleasure,
        comfort or company. Some people miss that when the drug takes away their appetite.
      </p>

      <p>
        <strong>Eating with others may feel different.</strong> You may finish much less than the
        people you eat with.
      </p>

      <p>
        <strong>Alcohol.</strong> In a 9-week trial of 48 adults with alcohol use disorder, low-dose
        semaglutide reduced craving and drinks per drinking day, but not the number of drinking
        days. Larger trials are needed.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Putting It All in Context</h2>

      <p>
        The question is whether the benefits are worth it for you. In adults without diabetes,
        average weight loss was about 15% with semaglutide 2.4 mg and 15% to 21% with tirzepatide.
        In people with existing cardiovascular disease, semaglutide cut major cardiovascular events
        by 20%. Talk it through with your prescriber.
      </p>

      <p>
        For a rough idea of calorie and protein targets on your medication, use our{' '}
        <Link href="/glp1-calculator" className="text-blue-600 dark:text-blue-400 hover:underline">
          GLP-1 calculator
        </Link>
        .
      </p>

      <p>
        If side effects become hard to live with, tell your prescriber. There may be other options.
        Do not change or stop a dose on your own.
      </p>

      <div className="neumorph p-6 rounded-lg mt-8">
        <h2 className="text-xl font-semibold mb-4">Sources</h2>
        <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
          <li>
            <a
              href="https://discovery.ucl.ac.uk/10127569/1/nejmoa2032183.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Wilding JPH, et al. Once-Weekly Semaglutide in Adults with Overweight or Obesity.
              NEJM, 2021
            </a>{' '}
            (STEP 1)
          </li>
          <li>
            Jastreboff AM, et al. “Tirzepatide Once Weekly for the Treatment of Obesity.” NEJM,
            2022. (SURMOUNT-1 safety data)
          </li>
          <li>
            <a
              href="https://ecommons.cornell.edu/server/api/core/bitstreams/7cf94f75-cce1-45a1-9575-894cf339774b/content"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Tirzepatide as Compared with Semaglutide for the Treatment of Obesity. NEJM, 2025
            </a>{' '}
            (SURMOUNT-5)
          </li>
          <li>
            <a
              href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Wegovy (semaglutide) prescribing information, DailyMed
            </a>
          </li>
          <li>
            <a
              href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Zepbound (tirzepatide) prescribing information, DailyMed
            </a>
          </li>
          <li>
            <a
              href="https://www.fda.gov/drugs/drug-safety-communications/fda-requires-safety-labeling-changes-glucagon-peptide-1-receptor-agonists-glp-1-ras-due-potential"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              FDA. Safety labeling changes for GLP-1 receptor agonists (NAION), November 2026
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10557026/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Sodhi M, et al. Risk of Gastrointestinal Adverse Events Associated With GLP-1 Receptor
              Agonists for Weight Loss. JAMA, 2023
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12457091/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Wen J, et al. Meta-analysis of pancreatitis risk with GLP-1 drugs in 62 randomized
              trials. Endocrinol Diabetes Metab, 2025
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11004669/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              GLP-1 receptor agonist use and risk of thyroid cancer: Scandinavian cohort study. BMJ,
              2024
            </a>
          </li>
          <li>
            <a
              href="https://www.fda.gov/drugs/drug-safety-communications/fda-requests-removal-suicidal-behavior-and-ideation-warning-glucagon-peptide-1-receptor-agonist-glp"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              FDA. Request to remove the suicidal behavior and ideation warning, January 2026
            </a>
          </li>
          <li>
            <a
              href="https://www.eurekalert.org/news-releases/1063110"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Multi-society guidance on GLP-1 drugs before surgery, 2024
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11965027/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Look M, et al. Body composition substudy of SURMOUNT-1. Diabetes Obes Metab, 2025
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11450469/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Tinsley GM, Heymsfield SB. Review of lean mass loss with GLP-1 drugs, protein and
              resistance training. J Endocr Soc, 2024
            </a>
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11822619/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Hendershot CS, et al. Once-weekly semaglutide in adults with alcohol use disorder.
              JAMA Psychiatry, 2025
            </a>
          </li>
          <li>
            <a
              href="https://www.nccih.nih.gov/health/ginger"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              NCCIH. Ginger
            </a>
          </li>
          <li>
            <a
              href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1771d3bf-954d-49ea-b260-3d356e5dcfa5"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              MiraLAX label, DailyMed
            </a>
          </li>
          <li>
            Lincoff AM, et al. “Semaglutide and Cardiovascular Outcomes in Obesity without
            Diabetes.” NEJM, 2023. (SELECT)
          </li>
        </ul>
      </div>
    </div>
  </div>
);

export default function GLP1SideEffectsWhatToExpectPage() {
  return GLP1SideEffectsWhatToExpectPageContent;
}
