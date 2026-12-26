import React from 'react';
import Link from 'next/link';
import AdBlock from '@/components/AdBlock';

const CompleteGuideGLP1WeightLossPageContent = (
  <div className="max-w-4xl mx-auto">
    <div className="mb-8">
      <span className="text-sm font-bold">GLP-1 &amp; Weight Loss</span>
      <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
        GLP-1 Medications for Weight Loss: What the Research Actually Shows
      </h1>
      <p className="text-gray-500 italic">
        Published: January 5, 2026 &bull; Updated December 26, 2026 &bull; 12 min read
      </p>
    </div>

    <div className="prose prose-lg max-w-none">
      <div className="neumorph p-6 rounded-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="space-y-2">
          <li>
            GLP-1 receptor agonists work by mimicking a gut hormone that signals fullness to your
            brain, slowing gastric emptying, and reducing appetite at a neurological level
          </li>
          <li>
            Semaglutide 2.4 mg (Wegovy) averaged about 15% weight loss over 68 weeks in STEP 1.
            Tirzepatide (Zepbound) averaged 15% to 21% over 72 weeks in SURMOUNT-1, depending on the
            dose.
          </li>
          <li>
            Weight regain is real: the STEP 1 extension trial showed participants regained roughly
            two-thirds of lost weight within one year of stopping the medication
          </li>
          <li>
            The makers’ self-pay prices for Wegovy and Zepbound start at $149 to $299 a month for
            the lowest doses (December 2026)
          </li>
          <li>Protein and resistance training may help limit muscle loss</li>
        </ul>
      </div>

      <p>
        GLP-1 medications can produce a lot of weight loss. They also cause side effects, cost a
        lot, and much of the weight tends to come back when people stop. This guide covers what the
        trials found.
      </p>

      <AdBlock format="horizontal" />

      <h2 className="text-2xl font-bold mt-10 mb-4">What GLP-1 Receptor Agonists Actually Are</h2>

      <p>
        GLP-1 stands for glucagon-like peptide-1. It is a hormone your gut naturally produces after
        you eat. When food hits your small intestine, specialized L-cells release GLP-1 into your
        bloodstream. That GLP-1 does several things at once.
      </p>

      <p>
        First, it tells your pancreas to release insulin. This is why GLP-1 drugs were originally
        developed for type 2 diabetes. Second, it slows gastric emptying, meaning food sits in your
        stomach longer. You feel full faster and stay full longer. Third, and this is the part that
        matters most for weight loss, it acts on receptors in the hypothalamus and brainstem to
        reduce appetite.
      </p>

      <p>
        Natural GLP-1 breaks down in your body within about 2 minutes. The pharmaceutical versions
        are engineered to last much longer. Semaglutide has a half-life of roughly 7 days, which is
        why it works as a weekly injection. The drug attaches to albumin in your blood, which
        shields it from the enzymes that would normally chew it up.
      </p>

      <p>
        Tirzepatide goes a step further. It is a dual agonist, hitting both the GLP-1 receptor and
        the GIP (glucose-dependent insulinotropic polypeptide) receptor. GIP is another gut hormone
        involved in satiety. By targeting both pathways, tirzepatide produces stronger appetite
        suppression and greater weight loss in clinical trials.
      </p>

      <p>
        Some people on these medications report that “food noise,” the constant background thoughts
        about what to eat next, goes quiet.
      </p>

      <div className="my-8 border-t-4 border-ink pt-2">
        <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
          Estimate Your Targets
        </h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          If you are taking or considering a GLP-1 medication, our calculator can give you
          personalized calorie and protein targets based on your medication, body stats, and
          activity level.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/glp1-calculator"
            className="neumorph-button px-4 py-2 rounded-lg text-sm font-medium hover:scale-105 transition-transform"
          >
            GLP-1 Nutrition Calculator
          </Link>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        The Clinical Trial Data: What the Numbers Say
      </h2>

      <h3 className="text-xl font-semibold mt-8 mb-3">Semaglutide: The STEP Trial Program</h3>

      <p>
        The STEP (Semaglutide Treatment Effect in People with Obesity) trials are the foundation of
        everything we know about semaglutide for weight loss. STEP 1 was the big one. Published in
        the New England Journal of Medicine in 2021, it enrolled 1,961 adults with a BMI of 30 or
        higher (or 27+ with at least one weight-related condition). None had diabetes.
      </p>

      <p>
        Participants received either weekly semaglutide 2.4 mg or placebo, plus lifestyle
        counseling. After 68 weeks, the semaglutide group lost an average of 14.9% of their body
        weight, compared to 2.4% in the placebo group. For a 220-pound person, that is about 33
        pounds versus 5 pounds.
      </p>

      <p>
        But averages hide a lot of variation. Roughly one-third of participants lost more than 20%
        of their body weight. About 14% lost less than 5%.
      </p>

      <p>
        STEP 2 looked at semaglutide in people with type 2 diabetes. Weight loss was lower (about
        9.6% at 68 weeks), and other trials show the same pattern in people with diabetes.
      </p>

      <p>
        STEP 3 combined semaglutide with intensive behavioral therapy (meal replacements, exercise
        coaching, 30 counseling sessions). Weight loss was 16%, slightly better than medication
        alone.
      </p>

      <p>
        STEP 5 extended the treatment to 104 weeks (2 years). Average weight loss at two years was
        15.2%.
      </p>

      <h3 className="text-xl font-semibold mt-8 mb-3">Tirzepatide: The SURMOUNT Trial Program</h3>

      <p>
        The SURMOUNT trials tested tirzepatide (Eli Lilly’s dual GLP-1/GIP agonist) for weight loss.
        SURMOUNT-1, published in the New England Journal of Medicine in 2022, enrolled 2,539 adults
        without diabetes.
      </p>

      <p>
        At the highest dose (15 mg), participants lost an average of 20.9% of their body weight over
        72 weeks. At 10 mg it was 19.5%. At 5 mg it was 15.0%.
      </p>

      <p>
        SURMOUNT-2 looked at tirzepatide in people with type 2 diabetes and found 12.8% to 14.7%
        weight loss, again confirming that diabetes blunts the weight loss effect somewhat.
      </p>

      <div className="overflow-x-auto my-8">
        <table className="min-w-full text-sm border border-gray-200 dark:border-gray-700">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800">
              <th className="px-4 py-3 text-left font-semibold">Trial</th>
              <th className="px-4 py-3 text-left font-semibold">Drug</th>
              <th className="px-4 py-3 text-left font-semibold">Population</th>
              <th className="px-4 py-3 text-left font-semibold">Duration</th>
              <th className="px-4 py-3 text-left font-semibold">Avg Weight Loss</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            <tr>
              <td className="px-4 py-3">STEP 1</td>
              <td className="px-4 py-3">Semaglutide 2.4 mg</td>
              <td className="px-4 py-3">Non-diabetic, BMI 30+</td>
              <td className="px-4 py-3">68 weeks</td>
              <td className="px-4 py-3 font-semibold">14.9%</td>
            </tr>
            <tr>
              <td className="px-4 py-3">STEP 2</td>
              <td className="px-4 py-3">Semaglutide 2.4 mg</td>
              <td className="px-4 py-3">Type 2 diabetes, BMI 27+</td>
              <td className="px-4 py-3">68 weeks</td>
              <td className="px-4 py-3 font-semibold">9.6%</td>
            </tr>
            <tr>
              <td className="px-4 py-3">STEP 3</td>
              <td className="px-4 py-3">Semaglutide 2.4 mg + IBT</td>
              <td className="px-4 py-3">Non-diabetic, BMI 30+</td>
              <td className="px-4 py-3">68 weeks</td>
              <td className="px-4 py-3 font-semibold">16.0%</td>
            </tr>
            <tr>
              <td className="px-4 py-3">STEP 5</td>
              <td className="px-4 py-3">Semaglutide 2.4 mg</td>
              <td className="px-4 py-3">Non-diabetic, BMI 30+</td>
              <td className="px-4 py-3">104 weeks</td>
              <td className="px-4 py-3 font-semibold">15.2%</td>
            </tr>
            <tr>
              <td className="px-4 py-3">SURMOUNT-1</td>
              <td className="px-4 py-3">Tirzepatide 15 mg</td>
              <td className="px-4 py-3">Non-diabetic, BMI 30+</td>
              <td className="px-4 py-3">72 weeks</td>
              <td className="px-4 py-3 font-semibold">20.9%</td>
            </tr>
            <tr>
              <td className="px-4 py-3">SURMOUNT-1</td>
              <td className="px-4 py-3">Tirzepatide 10 mg</td>
              <td className="px-4 py-3">Non-diabetic, BMI 30+</td>
              <td className="px-4 py-3">72 weeks</td>
              <td className="px-4 py-3 font-semibold">19.5%</td>
            </tr>
            <tr>
              <td className="px-4 py-3">SURMOUNT-2</td>
              <td className="px-4 py-3">Tirzepatide 15 mg</td>
              <td className="px-4 py-3">Type 2 diabetes, BMI 27+</td>
              <td className="px-4 py-3">72 weeks</td>
              <td className="px-4 py-3 font-semibold">14.7%</td>
            </tr>
          </tbody>
        </table>
      </div>

      <AdBlock format="horizontal" />

      <h2 className="text-2xl font-bold mt-10 mb-4">How Much Response Varies</h2>

      <p>
        Not everyone loses the same amount. In the trials above, people with type 2 diabetes lost
        less on average.
      </p>

      <p>
        Early response is a clue. In a STEP 4 analysis, 96% of people who had lost at least 5% by
        week 20 and stayed on semaglutide were at or above 5% at week 68. Missing that mark early
        did not reliably predict failure.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Weight Regain After Stopping</h2>

      <p>
        The STEP 1 trial extension study, published in the journal Diabetes, Obesity and Metabolism
        in 2022, followed participants for one year after they stopped taking semaglutide.
        Participants regained approximately two-thirds of the weight they had lost within 52 weeks
        of discontinuation. They also lost the cardiometabolic improvements they had achieved
        (improvements in blood pressure, blood sugar, and lipids partially reversed).
      </p>

      <p>
        SURMOUNT-4 showed a similar pattern with tirzepatide. Participants who switched from
        tirzepatide to placebo regained about half their lost weight in 52 weeks.
      </p>

      <p>
        This is not a failure of the medication. It is biology. Obesity, for most people, is a
        chronic condition driven by hormonal and neurological factors that the medication corrects.
        Remove the medication and those factors come back. Blood pressure rises again when you stop
        taking blood pressure medication. Same idea.
      </p>

      <p>
        For most people, GLP-1 medications work best as a long-term treatment, not a short course.
        Ask your prescriber before you stop.
      </p>

      <p>
        SURMOUNT-MAINTAIN tested lower doses after a year of treatment. People who stayed on
        tirzepatide 10 or 15 mg kept about 97% of their weight loss a year later. Those cut to 5 mg
        kept 68%, and those switched to placebo kept 43%. Your prescriber decides whether to change
        a dose.
      </p>

      <div className="my-8 border-t-4 border-ink pt-2">
        <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
          Plan for the Long Term
        </h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Our{' '}
          <Link
            href="/glp1-calculator"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            GLP-1 calculator
          </Link>{' '}
          gives rough calorie and protein targets to discuss with your prescriber or dietitian.
        </p>
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4">The Muscle Loss Problem</h2>

      <p>
        When you lose weight, you lose lean mass as well as fat, however you do it. A low appetite
        can also make it hard to eat enough protein.
      </p>

      <p>
        In SURMOUNT-1, about a quarter of the weight lost on tirzepatide was lean mass, the same
        share as with placebo. Lean mass includes water and organs as well as muscle.
      </p>

      <p>Muscle helps you stay strong and mobile as you age, so it is worth protecting.</p>

      <p>
        A 2025 joint advisory reports proposed protein targets of 1.2 to 1.6 g/kg a day during
        weight loss, or 80 to 120 g a day. It says extra protein is probably not enough without
        strength training. Ask your clinician first if you have kidney disease.
      </p>

      <p>If you fill up quickly, eating the protein on your plate first can help.</p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Who Should Consider GLP-1 Medications</h2>

      <p>
        For weight loss in adults, the FDA-approved criteria for Wegovy are: BMI of 30 or greater,
        or BMI of 27 or greater with at least one weight-related comorbidity (type 2 diabetes, high
        blood pressure, high cholesterol, or obstructive sleep apnea).
      </p>

      <p>
        Wegovy is also approved to lower the risk of major cardiovascular events in adults with
        heart disease and obesity or overweight, and for a liver disease called MASH with moderate
        to advanced scarring. Zepbound is also approved for moderate to severe obstructive sleep
        apnea in adults with obesity.
      </p>

      <h3 className="text-xl font-semibold mt-8 mb-3">
        Who Should Not Take Them, or Should Ask First
      </h3>

      <ul className="space-y-2 mb-6">
        <li>
          <strong>Personal or family history of medullary thyroid carcinoma (MTC).</strong> People
          with this history should not take these drugs. Semaglutide and tirzepatide caused thyroid
          C-cell tumors in rodents. It is not known whether they cause them in people.
        </li>
        <li>
          <strong>
            Personal or family history of Multiple Endocrine Neoplasia syndrome type 2 (MEN2).
          </strong>{' '}
          The same warning applies.
        </li>
        <li>
          <strong>History of pancreatitis.</strong> GLP-1 medications can increase the risk of
          pancreatitis, so tell your prescriber about any prior history.
        </li>
        <li>
          <strong>Pregnancy or planning pregnancy.</strong> Semaglutide labels say to stop at least
          2 months before a planned pregnancy. The Zepbound label gives no set time, so ask your
          prescriber. If you become pregnant, contact your prescriber right away.
        </li>
        <li>
          <strong>Severe gastroparesis.</strong> Since GLP-1s slow gastric emptying, they can worsen
          pre-existing motility disorders.
        </li>
        <li>
          <strong>Active eating disorders.</strong> Appetite suppression can mask or worsen
          disordered eating. Tell your prescriber.
        </li>
      </ul>

      <h3 className="text-xl font-semibold mt-8 mb-3">Warnings to Know Before You Start</h3>
      <ul className="space-y-2 mb-6">
        <li>
          <strong>Sudden vision loss.</strong> In November 2026 the FDA required GLP-1 labels to
          warn about a potential risk of NAION, a rare eye condition. A causal link has not been
          established. If you have sudden vision loss or change, contact a health care professional
          right away.
        </li>
        <li>
          <strong>Low blood sugar.</strong> The risk is higher if you also take insulin or a
          sulfonylurea. Your prescriber may need to lower those doses. Do not change them yourself.
        </li>
        <li>
          <strong>Birth control pills.</strong> Tirzepatide may make them less reliable. The
          Zepbound label says to switch to a non-oral method, or add a barrier method, for 4 weeks
          after starting and 4 weeks after each dose increase.
        </li>
      </ul>

      <AdBlock format="horizontal" />

      <h2 className="text-2xl font-bold mt-10 mb-4">What It Costs</h2>

      <p>
        Prices change often. These are the makers’ own self-pay prices, checked on December 26,
        2026. They apply when you buy without insurance.
      </p>
      <div className="overflow-x-auto my-8">
        <table className="min-w-full text-sm border border-gray-200 dark:border-gray-700">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800">
              <th className="px-4 py-3 text-left font-semibold">Medication</th>
              <th className="px-4 py-3 text-left font-semibold">
                Self-pay price per month from the maker
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            <tr>
              <td className="px-4 py-3">Wegovy tablets</td>
              <td className="px-4 py-3">$149 (1.5 mg), $199 (4 mg), $299 (9 mg and 25 mg)</td>
            </tr>
            <tr>
              <td className="px-4 py-3">Wegovy pens</td>
              <td className="px-4 py-3">$349 (up to 2.4 mg), $399 (7.2 mg)</td>
            </tr>
            <tr>
              <td className="px-4 py-3">Zepbound</td>
              <td className="px-4 py-3">
                $299 (2.5 mg), $399 (5 mg), $449 (7.5 mg to 15 mg, if you refill within 45 days)
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Insurance coverage varies. Since July 1, 2026, the temporary Medicare GLP-1 Bridge covers
        Wegovy, Foundayo and the Zepbound KwikPen for $50 a month for people who qualify. Many
        private insurers cover Wegovy or Zepbound but require prior authorization and evidence of
        failed lifestyle interventions. Some employers explicitly exclude obesity medications from
        their plans.
      </p>

      <p>
        Compounded versions are not FDA-approved. The FDA declared both shortages over by February
        2025. By October 31, 2026 it had received more than 1,150 adverse event reports for
        compounded semaglutide and more than 900 for compounded tirzepatide. Dosing errors have put
        people in the hospital.
      </p>

      <p>
        At $299 to $449 a month, a year costs about $3,600 to $5,400. Weigh that before you start,
        since you may need the drug for a long time.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Beyond Weight: Other Benefits the Trials Found
      </h2>

      <p>
        The SELECT trial, published in the New England Journal of Medicine in 2023, studied
        semaglutide specifically for cardiovascular outcomes in overweight and obese adults without
        diabetes but with established cardiovascular disease. Participants taking semaglutide had a
        20% reduction in major adverse cardiovascular events (heart attack, stroke, or
        cardiovascular death) compared to placebo.
      </p>

      <p>
        The trials also documented: lower hemoglobin A1c (even in non-diabetic patients), blood
        pressure reductions averaging 4-6 mmHg systolic, better triglycerides and HDL cholesterol,
        lower C-reactive protein (a marker of systemic inflammation), and reduced liver fat content
        (relevant for people with fatty liver disease).
      </p>

      <p>
        In FLOW, semaglutide 1 mg cut major kidney events by 24% in people with type 2 diabetes and
        chronic kidney disease.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Practical Points</h2>

      <p>
        <strong>Protein.</strong> Our{' '}
        <Link href="/glp1-calculator" className="text-blue-600 dark:text-blue-400 hover:underline">
          GLP-1 calculator
        </Link>{' '}
        estimates a protein range within the 2025 advisory’s proposed targets.
      </p>

      <p>
        <strong>Resistance training.</strong> Two to three sessions a week may help limit muscle
        loss. Research on training together with GLP-1 drugs is still limited.
      </p>

      <p>
        <strong>Fluids.</strong> Vomiting and diarrhea can dehydrate you. Contact your prescriber if
        you cannot keep fluids down. Follow your doctor’s advice on fluids if you have heart or
        kidney disease.
      </p>

      <p>
        <strong>Dose schedule.</strong> The labels raise the dose in steps to limit side effects.
        Take questions about timing to your prescriber, and do not change the dose yourself.
      </p>

      <p>
        <strong>More than the scale.</strong> The scale does not show whether you are losing fat or
        muscle. Waist measurements and how strong you feel can add to the picture.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">The Bottom Line</h2>

      <p>
        GLP-1 medications can produce large weight loss. In people with existing cardiovascular
        disease, semaglutide also lowered the risk of major cardiovascular events.
      </p>

      <p>
        They are also expensive, require long-term use, and cause real side effects in many people.
        They do not replace good nutrition and exercise.
      </p>

      <p>
        If you are considering a GLP-1 medication, talk to your doctor about your specific
        situation. Use our{' '}
        <Link href="/glp1-calculator" className="text-blue-600 dark:text-blue-400 hover:underline">
          GLP-1 calculator
        </Link>{' '}
        for a rough idea of calorie and protein targets.
      </p>

      <div className="neumorph p-6 rounded-lg mt-8">
        <h2 className="text-xl font-semibold mb-4">Sources</h2>
        <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
          <li>
            <a
              href="https://discovery.ucl.ac.uk/id/eprint/10127569/1/nejmoa2032183.pdf"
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
            Davies M, et al. “Semaglutide 2.4 mg once a week in adults with overweight or obesity,
            and type 2 diabetes.” Lancet, 2021. (STEP 2)
          </li>
          <li>
            Wadden TA, et al. “Effect of Subcutaneous Semaglutide vs Placebo as an Adjunct to
            Intensive Behavioral Therapy on Body Weight.” JAMA, 2021. (STEP 3)
          </li>
          <li>
            Garvey WT, et al. “Two-year effects of semaglutide in adults with overweight or
            obesity.” Nature Medicine, 2022. (STEP 5)
          </li>
          <li>
            Jastreboff AM, et al. “Tirzepatide Once Weekly for the Treatment of Obesity.” NEJM,
            2022. (SURMOUNT-1)
          </li>
          <li>
            Garvey WT, et al. “Tirzepatide once weekly for the treatment of obesity in people with
            type 2 diabetes.” Lancet, 2023. (SURMOUNT-2)
          </li>
          <li>
            Wilding JPH, et al. “Weight regain and cardiometabolic effects after withdrawal of
            semaglutide.” Diabetes, Obesity and Metabolism, 2022. (STEP 1 extension)
          </li>
          <li>
            Lincoff AM, et al. “Semaglutide and Cardiovascular Outcomes in Obesity without
            Diabetes.” NEJM, 2023. (SELECT)
          </li>
          <li>
            <a
              href="https://www.acc.org/Latest-in-Cardiology/Clinical-Trials/2024/05/29/17/23/flow"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Perkovic V, et al. Effects of Semaglutide on Chronic Kidney Disease in Patients with
              Type 2 Diabetes. NEJM, 2024. American College of Cardiology summary
            </a>{' '}
            (FLOW)
          </li>
          <li>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8265765/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Mosenzon O, et al. Early response analysis of STEP 4. J Endocr Soc, 2021
            </a>
          </li>
          <li>
            <a
              href="https://www.eurekalert.org/news-releases/1127798"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              SURMOUNT-MAINTAIN results, research news release, 2026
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
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12125019/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Mozaffarian D, et al. Nutritional priorities to support GLP-1 therapy for obesity: a
              joint advisory. 2025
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
              href="https://www.novocare.com/delivery/wegovy.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Wegovy self-pay prices, NovoCare
            </a>{' '}
            (checked December 26, 2026)
          </li>
          <li>
            <a
              href="https://www.lilly.com/lillydirect/medicines/zepbound"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Zepbound self-pay prices, LillyDirect
            </a>{' '}
            (checked December 26, 2026)
          </li>
          <li>
            <a
              href="https://www.medicare.gov/publications/12234-medicare-glp-1-bridge-glp-1-drugs-for-50-a-month.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Medicare GLP-1 Bridge fact sheet
            </a>
          </li>
          <li>
            <a
              href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              FDA. Concerns with unapproved GLP-1 drugs used for weight loss
            </a>
          </li>
          <li>
            <a
              href="https://www.fda.gov/drugs/drug-alerts-and-statements/fda-clarifies-policies-compounders-national-glp-1-supply-begins-stabilize"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              FDA. Policies for compounders as the GLP-1 supply stabilizes
            </a>
          </li>
        </ul>
      </div>
    </div>
  </div>
);

export default function CompleteGuideGLP1WeightLossPage() {
  return CompleteGuideGLP1WeightLossPageContent;
}
