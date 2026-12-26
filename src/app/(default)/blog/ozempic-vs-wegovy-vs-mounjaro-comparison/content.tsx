import React from 'react';
import Link from 'next/link';
import AdBlock from '@/components/AdBlock';

const OzempicVsWegovyVsMounjaroComparisonPageContent = (
  <div className="max-w-4xl mx-auto">
    <div className="mb-8">
      <span className="text-sm font-bold">GLP-1 &amp; Weight Loss</span>
      <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
        Ozempic vs Wegovy vs Mounjaro: How They Compare
      </h1>
      <p className="text-gray-500 italic">
        Published: January 19, 2026 &bull; Updated December 26, 2026 &bull; 11 min read
      </p>
    </div>

    <div className="prose prose-lg max-w-none">
      <div className="neumorph p-6 rounded-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="space-y-2">
          <li>
            Ozempic and Wegovy contain the exact same molecule (semaglutide) at different doses.
            Mounjaro contains a different molecule (tirzepatide) that hits two receptors instead of
            one.
          </li>
          <li>
            In SURMOUNT-5, a direct comparison in adults with obesity, average weight loss at 72
            weeks was 20.2% with tirzepatide and 13.7% with semaglutide
          </li>
          <li>
            Ozempic is approved for type 2 diabetes, not for weight loss. Using it for weight loss
            is off-label, which matters for insurance coverage.
          </li>
          <li>
            The makers’ self-pay prices for Wegovy and Zepbound start at $149 to $299 a month for
            the lowest doses (December 2026). Insurance coverage varies.
          </li>
          <li>
            Compounded versions are not FDA-approved. The FDA has received reports of dosing errors
            that put people in the hospital.
          </li>
        </ul>
      </div>

      <p>
        A common question about GLP-1 medications is “which one is best?” It depends on your
        situation. But that does not mean all three options are interchangeable. The differences are
        real, measurable, and worth understanding.
      </p>

      <p>
        This comparison uses clinical trial data, FDA labels, and prices checked on December 26,
        2026.
      </p>

      <AdBlock format="horizontal" />

      <h2 className="text-2xl font-bold mt-10 mb-4">What Each Drug Actually Is</h2>

      <h3 className="text-xl font-semibold mt-8 mb-3">
        Ozempic and Wegovy: Same Drug, Different Labels
      </h3>

      <p>
        This is the most common point of confusion. Ozempic and Wegovy both contain semaglutide,
        manufactured by Novo Nordisk. They are the same molecule injected subcutaneously once per
        week.
      </p>

      <p>The differences are dosing and FDA-approved indication.</p>

      <p>
        Ozempic is approved for type 2 diabetes management. It is also approved to lower
        cardiovascular and kidney risk in some adults with type 2 diabetes. Its maximum dose is 2.0
        mg per week (a 1.0 mg dose is also available). Wegovy is approved for weight loss, to lower
        cardiovascular risk in adults with heart disease and obesity or overweight, and for a liver
        disease called MASH with moderate to advanced scarring. Its recommended maintenance dose is
        2.4 mg a week. For weight loss, adults who tolerate that may go up to 7.2 mg. In trials, 22%
        of people on 7.2 mg reported abnormal skin sensations, versus 6% on 2.4 mg.
      </p>

      <p>
        Some doctors prescribe Ozempic off-label for weight loss. One reason is that diabetes drugs
        are often easier to get covered by insurance.
      </p>

      <p>
        The doses differ, so results from the Wegovy trials do not carry over directly to Ozempic at
        1.0 mg.
      </p>

      <h3 className="text-xl font-semibold mt-8 mb-3">
        Mounjaro and Zepbound: A Different Molecule Entirely
      </h3>

      <p>
        Mounjaro and Zepbound both contain tirzepatide, manufactured by Eli Lilly. Like the
        Ozempic/Wegovy split, these are the same molecule with different approved indications.
        Mounjaro is approved for type 2 diabetes. Zepbound is approved for weight loss and for
        moderate to severe obstructive sleep apnea in adults with obesity.
      </p>

      <p>
        Tirzepatide is fundamentally different from semaglutide. Where semaglutide is a GLP-1
        receptor agonist only, tirzepatide is a dual GIP/GLP-1 receptor agonist. It activates both
        the GLP-1 pathway (appetite reduction, slowed gastric emptying, insulin secretion) and the
        GIP pathway (additional effects on appetite, fat metabolism, and insulin sensitivity).
      </p>

      <p>
        Whether that dual mechanism explains the better weight loss or whether tirzepatide just
        happens to be a more potent molecule is still debated. Either way, tirzepatide produces more
        weight loss in clinical trials.
      </p>

      <div className="overflow-x-auto my-8">
        <table className="min-w-full text-sm border border-gray-200 dark:border-gray-700">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800">
              <th className="px-4 py-3 text-left font-semibold">Feature</th>
              <th className="px-4 py-3 text-left font-semibold">Ozempic</th>
              <th className="px-4 py-3 text-left font-semibold">Wegovy</th>
              <th className="px-4 py-3 text-left font-semibold">Mounjaro</th>
              <th className="px-4 py-3 text-left font-semibold">Zepbound</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            <tr>
              <td className="px-4 py-3 font-semibold">Active ingredient</td>
              <td className="px-4 py-3">Semaglutide</td>
              <td className="px-4 py-3">Semaglutide</td>
              <td className="px-4 py-3">Tirzepatide</td>
              <td className="px-4 py-3">Tirzepatide</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold">Manufacturer</td>
              <td className="px-4 py-3">Novo Nordisk</td>
              <td className="px-4 py-3">Novo Nordisk</td>
              <td className="px-4 py-3">Eli Lilly</td>
              <td className="px-4 py-3">Eli Lilly</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold">Mechanism</td>
              <td className="px-4 py-3">GLP-1 only</td>
              <td className="px-4 py-3">GLP-1 only</td>
              <td className="px-4 py-3">GLP-1 + GIP</td>
              <td className="px-4 py-3">GLP-1 + GIP</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold">FDA indication</td>
              <td className="px-4 py-3">Type 2 diabetes</td>
              <td className="px-4 py-3">Weight loss, heart risk, MASH</td>
              <td className="px-4 py-3">Type 2 diabetes</td>
              <td className="px-4 py-3">Weight loss, sleep apnea</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold">Max dose</td>
              <td className="px-4 py-3">2.0 mg/week</td>
              <td className="px-4 py-3">7.2 mg/week</td>
              <td className="px-4 py-3">15 mg/week</td>
              <td className="px-4 py-3">15 mg/week</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold">Administration</td>
              <td className="px-4 py-3">Weekly injection</td>
              <td className="px-4 py-3">Weekly injection or daily tablet</td>
              <td className="px-4 py-3">Weekly injection</td>
              <td className="px-4 py-3">Weekly injection</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4">Head-to-Head Efficacy: What the Data Shows</h2>

      <p>
        SURMOUNT-5 (NEJM, 2025) compared maximum tolerated doses of both drugs in 751 adults with
        obesity and without diabetes. It was open-label. At 72 weeks, mean weight loss was 20.2%
        with tirzepatide and 13.7% with semaglutide.
      </p>

      <p>
        An older trial, SURPASS-2 (NEJM, 2021), compared tirzepatide with semaglutide 1.0 mg, a
        diabetes dose, in people with type 2 diabetes.
      </p>

      <p>
        At 40 weeks, tirzepatide 15 mg produced 12.4 kg of weight loss versus 6.2 kg with
        semaglutide 1.0 mg. Tirzepatide at 10 mg produced 10.3 kg. Even tirzepatide at its lowest
        dose (5 mg) beat semaglutide 1.0 mg: 7.8 kg versus 6.2 kg.
      </p>

      <p>These are the results from each drug’s own main trial:</p>

      <div className="overflow-x-auto my-8">
        <table className="min-w-full text-sm border border-gray-200 dark:border-gray-700">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800">
              <th className="px-4 py-3 text-left font-semibold">Medication</th>
              <th className="px-4 py-3 text-left font-semibold">Trial</th>
              <th className="px-4 py-3 text-left font-semibold">Population</th>
              <th className="px-4 py-3 text-left font-semibold">Avg % Weight Loss</th>
              <th className="px-4 py-3 text-left font-semibold">% Losing &gt;20%</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            <tr>
              <td className="px-4 py-3">Semaglutide 2.4 mg (Wegovy)</td>
              <td className="px-4 py-3">STEP 1, 68 wks</td>
              <td className="px-4 py-3">Non-diabetic</td>
              <td className="px-4 py-3 font-semibold">14.9%</td>
              <td className="px-4 py-3">32%</td>
            </tr>
            <tr>
              <td className="px-4 py-3">Tirzepatide 5 mg (Mounjaro/Zepbound)</td>
              <td className="px-4 py-3">SURMOUNT-1, 72 wks</td>
              <td className="px-4 py-3">Non-diabetic</td>
              <td className="px-4 py-3 font-semibold">15.0%</td>
              <td className="px-4 py-3">30%</td>
            </tr>
            <tr>
              <td className="px-4 py-3">Tirzepatide 10 mg (Mounjaro/Zepbound)</td>
              <td className="px-4 py-3">SURMOUNT-1, 72 wks</td>
              <td className="px-4 py-3">Non-diabetic</td>
              <td className="px-4 py-3 font-semibold">19.5%</td>
              <td className="px-4 py-3">50%</td>
            </tr>
            <tr>
              <td className="px-4 py-3">Tirzepatide 15 mg (Mounjaro/Zepbound)</td>
              <td className="px-4 py-3">SURMOUNT-1, 72 wks</td>
              <td className="px-4 py-3">Non-diabetic</td>
              <td className="px-4 py-3 font-semibold">20.9%</td>
              <td className="px-4 py-3">57%</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        At the highest tirzepatide dose, more than half of participants lost over 20% of their body
        weight. With semaglutide, about a third did. For a 250-pound person, the averages work out
        to about 52 pounds with tirzepatide and 37 pounds with semaglutide.
      </p>

      <p>
        These trials had different participants and lengths, so the table is not a direct
        comparison. SURMOUNT-5 is.
      </p>

      <AdBlock format="horizontal" />

      <h2 className="text-2xl font-bold mt-10 mb-4">Dosing Schedules Compared</h2>

      <p>
        The doses rise in steps to limit side effects. This table follows the labels for the weekly
        injections.
      </p>

      <div className="overflow-x-auto my-8">
        <table className="min-w-full text-sm border border-gray-200 dark:border-gray-700">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800">
              <th className="px-4 py-3 text-left font-semibold">Weeks</th>
              <th className="px-4 py-3 text-left font-semibold">Ozempic</th>
              <th className="px-4 py-3 text-left font-semibold">Wegovy</th>
              <th className="px-4 py-3 text-left font-semibold">Mounjaro/Zepbound</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            <tr>
              <td className="px-4 py-3">Weeks 1-4</td>
              <td className="px-4 py-3">0.25 mg</td>
              <td className="px-4 py-3">0.25 mg</td>
              <td className="px-4 py-3">2.5 mg</td>
            </tr>
            <tr>
              <td className="px-4 py-3">Weeks 5-8</td>
              <td className="px-4 py-3">0.5 mg</td>
              <td className="px-4 py-3">0.5 mg</td>
              <td className="px-4 py-3">5 mg</td>
            </tr>
            <tr>
              <td className="px-4 py-3">Weeks 9-12</td>
              <td className="px-4 py-3">0.5 mg or 1.0 mg</td>
              <td className="px-4 py-3">1.0 mg</td>
              <td className="px-4 py-3">5 mg or 7.5 mg</td>
            </tr>
            <tr>
              <td className="px-4 py-3">Weeks 13-16</td>
              <td className="px-4 py-3">0.5 mg to 2.0 mg</td>
              <td className="px-4 py-3">1.7 mg</td>
              <td className="px-4 py-3">5 mg to 10 mg</td>
            </tr>
            <tr>
              <td className="px-4 py-3">Week 17+</td>
              <td className="px-4 py-3">0.5 mg to 2.0 mg</td>
              <td className="px-4 py-3">2.4 mg, or up to 7.2 mg for weight loss</td>
              <td className="px-4 py-3">5 mg to 15 mg</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold">Time to full dose</td>
              <td className="px-4 py-3 font-semibold">At least 12 weeks to reach 2.0 mg</td>
              <td className="px-4 py-3 font-semibold">16 weeks to reach 2.4 mg</td>
              <td className="px-4 py-3 font-semibold">At least 20 weeks to reach 15 mg</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        For tirzepatide, only the first step (2.5 mg to 5 mg) is set. After that, the prescriber may
        raise the dose by 2.5 mg after at least 4 weeks, based on how it works and how well it is
        tolerated.
      </p>

      <p>
        Not everyone needs the maximum dose. Your prescriber sets the dose. Do not change it
        yourself.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">What They Cost</h2>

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
        Lilly sells Zepbound directly through LillyDirect, and Novo Nordisk sells Wegovy directly
        through NovoCare. NovoCare says these purchases do not count toward your deductible or
        out-of-pocket maximum.
      </p>

      <p>
        Since July 1, 2026, the temporary Medicare GLP-1 Bridge covers Wegovy, Foundayo and the
        Zepbound KwikPen for $50 a month for people who qualify.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Insurance Coverage</h2>

      <p>
        Getting insurance to cover a GLP-1 medication for weight loss is often a multi-step process.
        Here is what it typically involves.
      </p>

      <p>
        Step 1: Prior authorization. Almost every insurer requires your doctor to submit
        documentation showing you meet certain criteria, typically a BMI threshold, evidence of
        weight-related conditions, and documentation of failed lifestyle interventions.
      </p>

      <p>
        Step 2: Formulary check. Your specific plan may cover Wegovy but not Zepbound, or vice
        versa. Some plans cover neither for weight loss but cover Ozempic or Mounjaro for diabetes.
      </p>

      <p>
        Step 3: Step therapy. Some insurers require you to try and fail a less expensive medication
        first (like phentermine or naltrexone-bupropion) before they will approve a GLP-1.
      </p>

      <p>
        Step 4: Ongoing documentation. Many insurers require periodic re-authorization, sometimes
        every 6 or 12 months, with evidence that the medication is working (usually defined as a 5%
        weight loss threshold).
      </p>

      <p>If your insurance denies coverage, ask your doctor about the appeals process.</p>

      <AdBlock format="horizontal" />

      <h2 className="text-2xl font-bold mt-10 mb-4">Compounded GLP-1 Medications</h2>
      <p>
        Compounded versions are not FDA-approved. The FDA declared both shortages over by February
        2025. By October 31, 2026 it had received more than 1,150 adverse event reports for
        compounded semaglutide and more than 900 for compounded tirzepatide. Dosing errors have put
        people in the hospital.
      </p>
      <p>
        Some compounded versions come in vials, so you draw up each dose yourself. That makes dosing
        errors easier. Ask your prescriber about an approved version first.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Side Effect Comparison</h2>

      <p>These rates come from the main weight loss trial of each drug, STEP 1 and SURMOUNT-1.</p>

      <div className="overflow-x-auto my-8">
        <table className="min-w-full text-sm border border-gray-200 dark:border-gray-700">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800">
              <th className="px-4 py-3 text-left font-semibold">Side Effect</th>
              <th className="px-4 py-3 text-left font-semibold">Semaglutide 2.4 mg (Wegovy)</th>
              <th className="px-4 py-3 text-left font-semibold">Tirzepatide 15 mg (Zepbound)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            <tr>
              <td className="px-4 py-3">Nausea</td>
              <td className="px-4 py-3">44%</td>
              <td className="px-4 py-3">31%</td>
            </tr>
            <tr>
              <td className="px-4 py-3">Vomiting</td>
              <td className="px-4 py-3">25%</td>
              <td className="px-4 py-3">12%</td>
            </tr>
            <tr>
              <td className="px-4 py-3">Diarrhea</td>
              <td className="px-4 py-3">32%</td>
              <td className="px-4 py-3">23%</td>
            </tr>
            <tr>
              <td className="px-4 py-3">Constipation</td>
              <td className="px-4 py-3">23%</td>
              <td className="px-4 py-3">12%</td>
            </tr>
            <tr>
              <td className="px-4 py-3">Discontinuation due to side effects</td>
              <td className="px-4 py-3">7.0%</td>
              <td className="px-4 py-3">6.2%</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Those are separate trials, so the gap can mislead. In SURMOUNT-5, which compared the two
        drugs directly, nausea was similar (44% each). Vomiting was lower with tirzepatide (15% vs
        21%), and fewer people stopped because of GI effects (2.7% vs 5.6%).
      </p>

      <p>
        For a more detailed discussion of side effects and management strategies, see our{' '}
        <Link
          href="/blog/glp1-side-effects-what-to-expect"
          className="text-blue-600 dark:text-blue-400 hover:underline"
        >
          complete guide to GLP-1 side effects
        </Link>
        .
      </p>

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
        <li>
          <strong>Pregnancy.</strong> Semaglutide labels say to stop at least 2 months before a
          planned pregnancy. The Zepbound label gives no set time, so ask your prescriber. If you
          become pregnant, contact your prescriber right away.
        </li>
        <li>
          <strong>Thyroid cancer.</strong> People with a personal or family history of medullary
          thyroid cancer, or with MEN2, should not take these drugs.
        </li>
      </ul>

      <h2 className="text-2xl font-bold mt-10 mb-4">What the Data Says for Common Situations</h2>

      <p>
        No single medication is best for everyone. Your prescriber can weigh these points against
        your health history.
      </p>

      <div className="my-8 border-t-4 border-ink pt-2">
        <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
          Points to Raise With Your Prescriber
        </h3>

        <div className="space-y-4 text-gray-700 dark:text-gray-300">
          <div>
            <p className="font-semibold">If weight loss is the main goal:</p>
            <p>Tirzepatide led to more weight loss than semaglutide in SURMOUNT-5.</p>
          </div>

          <div>
            <p className="font-semibold">If you have type 2 diabetes and want weight loss:</p>
            <p>
              Both Mounjaro and Ozempic are FDA-approved for diabetes and produce significant weight
              loss. In SURPASS-2, Mounjaro led to more weight loss and lower A1c than semaglutide
              1.0 mg.
            </p>
          </div>

          <div>
            <p className="font-semibold">If cardiovascular risk reduction is important:</p>
            <p>
              In SELECT, semaglutide 2.4 mg cut major cardiovascular events by 20% in people with
              existing cardiovascular disease and no diabetes. In SURPASS-CVOT, tirzepatide was
              non-inferior to dulaglutide but not proven superior (hazard ratio 0.92). In August
              2026 the FDA approved Mounjaro to lower cardiovascular risk in adults with type 2
              diabetes at high risk.
            </p>
          </div>

          <div>
            <p className="font-semibold">If cost is the primary barrier:</p>
            <p>
              Compare the makers’ self-pay prices above. Ask whether your insurance or Medicare
              covers one of these drugs for you.
            </p>
          </div>

          <div>
            <p className="font-semibold">If you are very sensitive to GI side effects:</p>
            <p>
              In SURMOUNT-5, nausea was similar with both drugs. Vomiting was less common with
              tirzepatide. Ask your prescriber what to do if side effects are hard to live with.
            </p>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4">What About Pills?</h2>

      <p>Rybelsus is a semaglutide tablet approved for type 2 diabetes, not for weight loss.</p>

      <p>
        The FDA approved Wegovy tablets (25 mg daily) in December 2025. In OASIS 4, mean weight loss
        was 13.7% at 64 weeks, versus 2.4% with placebo.
      </p>

      <p>
        In April 2026 the FDA approved Foundayo (orforglipron), another daily pill, for weight loss
        in adults with obesity, or with overweight and a weight-related condition.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Newer Drugs</h2>

      <p>
        <strong>Retatrutide</strong> (Eli Lilly) is a triple agonist hitting GLP-1, GIP, and
        glucagon receptors. Phase 2 data published in the NEJM in 2023 showed up to 24.2% weight
        loss at 48 weeks.
      </p>

      <p>
        <strong>Glemway</strong> (Novo Nordisk) combines semaglutide with cagrilintide, an amylin
        analog, in one weekly injection. The FDA approved it in December 2026 for weight loss. Novo
        Nordisk expects US sales to start in January 2027.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Making Your Decision</h2>

      <p>
        Talk to your doctor. They know your medical history and your goals. In a direct trial,
        tirzepatide led to more weight loss. In people with existing cardiovascular disease,
        semaglutide has shown fewer heart attacks, strokes and cardiovascular deaths than placebo.
      </p>

      <p>
        For a rough idea of calorie and protein targets on either drug, use our{' '}
        <Link href="/glp1-calculator" className="text-blue-600 dark:text-blue-400 hover:underline">
          GLP-1 calculator
        </Link>
        .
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
            2022. (SURMOUNT-1)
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
              href="https://investor.lilly.com/news-releases/news-release-details/lillys-surpass-2-results-published-new-england-journal-medicine"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              SURPASS-2 results, Lilly news release
            </a>{' '}
            (Frias JP, et al. NEJM, 2021)
          </li>
          <li>
            Lincoff AM, et al. “Semaglutide and Cardiovascular Outcomes in Obesity without
            Diabetes.” NEJM, 2023. (SELECT)
          </li>
          <li>
            Jastreboff AM, et al. “Triple-hormone-receptor agonist retatrutide for obesity.” NEJM,
            2023.
          </li>
          <li>
            <a
              href="https://lilly.gcs-web.com/news-releases/news-release-details/fda-approves-lillys-mounjaro-tirzepatide-reduce-cardiovascular"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Mounjaro cardiovascular approval and SURPASS-CVOT, Lilly news release, August 2026
            </a>
          </li>
          <li>
            <a
              href="https://www.novonordisk.com/news-and-media/news-and-ir-materials/news-details.html?id=916472"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Wegovy tablet approval, Novo Nordisk announcement, December 2025
            </a>
          </li>
          <li>
            <a
              href="https://www.accessdata.fda.gov/drugsatfda_docs/nda/2026/218316Orig1s000StatR.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              FDA statistical review of Wegovy tablets
            </a>{' '}
            (OASIS 4)
          </li>
          <li>
            <a
              href="https://www.fda.gov/news-events/press-announcements/fda-approves-first-new-molecular-entity-under-national-priority-voucher-program"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              FDA. Approval of Foundayo (orforglipron), April 2026
            </a>
          </li>
          <li>
            <a
              href="https://www.novonordisk.com/news-and-media/news-and-ir-materials/FDA-approves-Novos-Glemway-CagriSema-the-first-dual-GLP-1-and-amylin-peptide-combination-treatment-for-weight-loss.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Glemway approval, Novo Nordisk announcement, 2026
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
              href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=adec4fd2-6858-4c99-91d4-531f5f2a2d79"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Ozempic (semaglutide) prescribing information, DailyMed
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
              href="https://www.novocare.com/pharmacy/wegovy.html"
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

export default function OzempicVsWegovyVsMounjaroComparisonPage() {
  return OzempicVsWegovyVsMounjaroComparisonPageContent;
}
