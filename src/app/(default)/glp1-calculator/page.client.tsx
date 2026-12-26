'use client';

import dynamic from 'next/dynamic';
import React, { useState } from 'react';
import { processGLP1Calculation } from '@/utils/calculators/glp1Calculator';
import { GLP1Result, GLP1Medication, GLP1Goal } from '@/types/glp1Calculator';
import { Gender, ActivityLevel } from '@/types/common';
import { validateWeight, validateHeight, validateAge, isEmpty } from '@/utils/validation';
import CalculatorPageLayout from '@/components/calculators/CalculatorPageLayout';
import GLP1ResultDisplay from '@/components/calculators/glp1Calculator/GLP1Result';
import { MEDICATION_LABELS, GOAL_LABELS, ACTIVITY_LABELS } from '@/constants/glp1Calculator';
import { useWeight, useHeight } from '@/hooks/useCalculatorUnits';
import { useCalculatorForm } from '@/hooks/useCalculatorForm';
import { focusFirstInvalidField } from '@/utils/focusFirstInvalidField';
import { scrollBehavior } from '@/utils/scrollBehavior';

// Below-the-fold / result-only UI: split out of the page bundle.
const SaveResult = dynamic(() => import('@/components/SaveResult'));

// FAQ data for GLP-1 calculator
const faqs = [
  {
    question: 'How many calories should I eat on Ozempic or Wegovy?',
    answer:
      'No single number suits everyone. This calculator starts from your estimated maintenance calories. For weight loss it takes off 20%, 25% or 30%, depending on the medication. Those percentages are assumptions. A 2025 joint advisory from four nutrition and obesity groups reports calorie reductions of 16% to 39% on these drugs. The calculator warns you when the result is a low intake: 1,200 calories or less for women, 1,500 or less for men. For the maintenance goal it shows maintenance calories.',
  },
  {
    question: 'Why is protein so important on GLP-1 medications?',
    answer:
      'Some of the weight people lose is lean mass, which includes muscle, water and organs. In a SURMOUNT-1 substudy, about a quarter of the weight lost on tirzepatide was lean mass, the same share as with placebo. A 2025 joint advisory reports proposed targets of 1.2 to 1.6 g of protein per kg a day during weight loss, or 80 to 120 g a day. This calculator stays within 1.6 g per kg and 120 g a day. If you have kidney disease, ask your clinician before you raise your protein.',
  },
  {
    question: 'What is the difference between semaglutide and tirzepatide?',
    answer:
      'Semaglutide (Ozempic, Wegovy) acts on the GLP-1 receptor. Tirzepatide (Mounjaro, Zepbound) acts on the GIP and GLP-1 receptors. Both come as weekly injections, and semaglutide also comes as a daily tablet. In SURMOUNT-5, an open-label trial of 751 adults with obesity and without diabetes, mean weight loss at 72 weeks was 20.2% with tirzepatide and 13.7% with semaglutide. Your prescriber can tell you which one fits your health history.',
  },
  {
    question: 'How much water should I drink on GLP-1 medications?',
    answer:
      'There is no agreed amount for people on these medications. This calculator shows a rough guide of 0.033 liters per kilogram of body weight, and at least 2 liters. Vomiting and diarrhea can cause dehydration, so contact your prescriber if you cannot keep fluids down. Follow your doctor’s advice on fluids if you have heart or kidney disease.',
  },
  {
    question: 'Should I exercise while taking GLP-1 medications?',
    answer:
      'For most people, yes. Resistance training may help limit muscle loss while you lose weight. Research on resistance training together with GLP-1 medications is still limited. Ask your doctor first if you have a health condition or have not exercised for a while.',
  },
  {
    question: 'Is this calculator a substitute for medical advice?',
    answer:
      'No. It gives general estimates from standard formulas and stated assumptions. It does not know your health conditions, other medications or medical history. Take the results to your prescriber or a registered dietitian.',
  },
];

// Related articles data
const blogArticles = [
  {
    title: 'TDEE Explained: Calculate Your Daily Calorie Needs',
    description:
      'Discover how Total Daily Energy Expenditure (TDEE) works, which formula is most accurate for you, and how to use it for weight management.',
    slug: 'tdee-explained',
    date: 'February 15, 2025',
    readTime: '12 min read',
    category: 'Metabolism',
  },
  {
    title: 'Understanding Body Fat Percentage: What Your Numbers Mean',
    description:
      'Learn what body fat percentage ranges are healthy for men and women, how body composition differs from BMI, and why it matters for your health goals.',
    slug: 'understanding-body-fat-percentage',
    date: 'February 10, 2025',
    readTime: '9 min read',
    category: 'Body Composition',
  },
];

function useGLP1CalculatorState() {
  const [age, setAge] = useState<number | ''>('');
  const [gender, setGender] = useState<Gender>('male');
  const [medication, setMedication] = useState<GLP1Medication>('semaglutide');
  const [goal, setGoal] = useState<GLP1Goal>('weight-loss');
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>('sedentary');

  return {
    age,
    setAge,
    gender,
    setGender,
    medication,
    setMedication,
    goal,
    setGoal,
    activityLevel,
    setActivityLevel,
  };
}

type GLP1CalculatorState = ReturnType<typeof useGLP1CalculatorState>;

type GLP1CalculatorViewProps = Pick<
  GLP1CalculatorState,
  | 'activityLevel'
  | 'age'
  | 'gender'
  | 'goal'
  | 'medication'
  | 'setActivityLevel'
  | 'setAge'
  | 'setGender'
  | 'setGoal'
  | 'setMedication'
> & {
  serverHeader?: React.ReactNode;
  calculationError: string | null;
  errors: Record<string, string>;
  handleSubmit: React.FormEventHandler<HTMLFormElement>;
  height: ReturnType<typeof useHeight>;
  onReset: () => void;
  result: GLP1Result | null;
  showResult: boolean;
  weight: ReturnType<typeof useWeight>;
};

export default function GLP1Calculator({ serverHeader }: { serverHeader?: React.ReactNode }) {
  // State for form inputs
  const weight = useWeight();
  const height = useHeight();
  const {
    age,
    setAge,
    gender,
    setGender,
    medication,
    setMedication,
    goal,
    setGoal,
    activityLevel,
    setActivityLevel,
  } = useGLP1CalculatorState();

  const { result, showResult, calculationError, errors, handleSubmit, handleReset } =
    useCalculatorForm<GLP1Result>({
      validate: () => {
        const newErrors: Record<string, string> = {};

        // Validate weight
        if (isEmpty(weight.value)) {
          newErrors.weight = 'Weight is required';
        } else {
          const unitSystem = weight.unit === 'kg' ? 'metric' : 'imperial';
          const weightValidation = validateWeight(weight.value, unitSystem);
          if (!weightValidation.isValid) {
            newErrors.weight = weightValidation.error!;
          }
        }

        // Validate height
        const heightCm = height.toCm();
        if (isEmpty(height.value) || heightCm === null) {
          newErrors.height = 'Height is required';
        } else {
          const heightValidation = validateHeight(heightCm, 'metric');
          if (!heightValidation.isValid) {
            newErrors.height = heightValidation.error!;
          }
        }

        // Validate age
        if (isEmpty(age)) {
          newErrors.age = 'Age is required';
        } else {
          const ageValidation = validateAge(age);
          if (!ageValidation.isValid) {
            newErrors.age = ageValidation.error!;
          } else if (Number(age) < 18) {
            newErrors.age = 'GLP-1 medications are typically prescribed for adults 18 and older';
          }
        }

        return newErrors;
      },
      calculate: () => {
        const weightKg = weight.toKg();
        const heightCm = height.toCm();

        const glp1Result = processGLP1Calculation({
          weight: weightKg!,
          height: heightCm!,
          age: Number(age),
          gender,
          medication,
          goal,
          activityLevel,
        });

        // Scroll to result with smooth animation
        setTimeout(() => {
          const resultElement = document.getElementById('glp1-result');
          if (resultElement) {
            resultElement.scrollIntoView({ behavior: scrollBehavior() });
          }
        }, 100);

        return glp1Result;
      },
    });

  const onReset = () => {
    handleReset(() => {
      weight.setValue('');
      height.setValue('');
      setAge('');
      setGender('male');
      setMedication('semaglutide');
      setGoal('weight-loss');
      setActivityLevel('sedentary');
    });
  };

  return renderGLP1CalculatorView({
    serverHeader,
    activityLevel,
    age,
    calculationError,
    errors,
    gender,
    goal,
    handleSubmit,
    height,
    medication,
    onReset,
    result,
    setActivityLevel,
    setAge,
    setGender,
    setGoal,
    setMedication,
    showResult,
    weight,
  });
}
function renderGLP1CalculatorView({
  serverHeader,
  activityLevel,
  age,
  calculationError,
  errors,
  gender,
  goal,
  handleSubmit,
  height,
  medication,
  onReset,
  result,
  setActivityLevel,
  setAge,
  setGender,
  setGoal,
  setMedication,
  showResult,
  weight,
}: GLP1CalculatorViewProps) {
  return (
    <CalculatorPageLayout
      serverHeader={serverHeader}
      title="GLP-1 Weight Loss Calculator"
      description="Calculate personalized calorie, protein, and hydration targets while on GLP-1 medications like Ozempic, Wegovy, Mounjaro, or Zepbound. The results are estimates to discuss with your prescriber or dietitian."
      calculatorSlug="glp1-calculator"
      shareTitle="GLP-1 Weight Loss Calculator | Nutrition Targets for Ozempic, Wegovy & Mounjaro"
      shareDescription="Calculate personalized nutrition targets while on GLP-1 medications. Get protein, calorie, and hydration recommendations based on your medication and goals."
      shareHashtags={['GLP1', 'Ozempic', 'Wegovy', 'Mounjaro', 'weightloss']}
      relatedArticles={blogArticles}
      faqs={faqs}
      structuredData={{
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'GLP-1 Weight Loss Calculator',
        description:
          'Calculate personalized nutrition targets while on GLP-1 medications like Ozempic, Wegovy, Mounjaro, or Zepbound.',
        url: 'https://www.healthcalc.xyz/glp1-calculator',
      }}
      showResultsCapture={showResult}
    >
      <>
        <div className="calc-form-long md:col-span-1">
          <form
            onSubmit={e => {
              handleSubmit(e);
              focusFirstInvalidField(e.currentTarget);
            }}
            className="neumorph p-6 rounded-lg space-y-6"
          >
            <h2 className="text-xl font-semibold mb-4">Calculate Your GLP-1 Nutrition Targets</h2>

            {/* Weight Field */}
            <div>
              <label htmlFor="weight" className="block text-sm font-medium mb-1">
                Body Weight
                <span className="text-red-500 ml-1">*</span>
              </label>
              <div className="flex">
                <input
                  aria-invalid={errors.weight ? true : undefined}
                  aria-describedby={errors.weight ? 'weight-error' : undefined}
                  name="weight"
                  autoComplete="off"
                  inputMode="decimal"
                  type="number"
                  id="weight"
                  value={weight.value}
                  onChange={e =>
                    weight.setValue(e.target.value === '' ? '' : parseFloat(e.target.value))
                  }
                  className={`w-full p-3 neumorph-inset rounded-l-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    errors.weight ? 'border border-red-500' : ''
                  }`}
                  placeholder={weight.placeholder}
                  step="0.1"
                  min="1"
                  max="600"
                />
                <button
                  type="button"
                  onClick={weight.toggle}
                  className="px-4 neumorph rounded-r-lg hover:shadow-neumorph-inset transition"
                  aria-label={`Toggle weight unit, currently ${weight.unit}`}
                >
                  {weight.unit}
                </button>
              </div>
              {errors.weight && (
                <p id="weight-error" role="alert" className="text-red-500 text-sm mt-1">
                  {errors.weight}
                </p>
              )}
            </div>

            {/* Height Field */}
            <div>
              <label htmlFor="height" className="block text-sm font-medium mb-1">
                Height
                <span className="text-red-500 ml-1">*</span>
              </label>
              <div className="flex">
                <input
                  aria-invalid={errors.height ? true : undefined}
                  aria-describedby={errors.height ? 'height-error' : undefined}
                  name="height"
                  autoComplete="off"
                  inputMode="decimal"
                  type="number"
                  id="height"
                  value={height.value}
                  onChange={e =>
                    height.setValue(e.target.value === '' ? '' : parseFloat(e.target.value))
                  }
                  className={`w-full p-3 neumorph-inset rounded-l-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    errors.height ? 'border border-red-500' : ''
                  }`}
                  placeholder={height.placeholder}
                  step="0.1"
                  min="1"
                  max="300"
                />
                <button
                  type="button"
                  onClick={height.toggle}
                  className="px-4 neumorph rounded-r-lg hover:shadow-neumorph-inset transition"
                  aria-label={`Toggle height unit, currently ${height.unit}`}
                >
                  {height.unit}
                </button>
              </div>
              {errors.height && (
                <p id="height-error" role="alert" className="text-red-500 text-sm mt-1">
                  {errors.height}
                </p>
              )}
            </div>

            {/* Age Field */}
            <div>
              <label htmlFor="age" className="block text-sm font-medium mb-1">
                Age
                <span className="text-red-500 ml-1">*</span>
              </label>
              <input
                aria-invalid={errors.age ? true : undefined}
                aria-describedby={errors.age ? 'age-error' : undefined}
                name="age"
                autoComplete="off"
                inputMode="decimal"
                type="number"
                id="age"
                value={age}
                onChange={e => setAge(e.target.value === '' ? '' : parseInt(e.target.value, 10))}
                className={`w-full p-3 neumorph-inset rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  errors.age ? 'border border-red-500' : ''
                }`}
                placeholder="e.g. 45 (18–100)…"
                min="18"
                max="100"
              />
              {errors.age && (
                <p id="age-error" role="alert" className="text-red-500 text-sm mt-1">
                  {errors.age}
                </p>
              )}
            </div>

            {/* Gender Select */}
            <div>
              <label htmlFor="gender" className="block text-sm font-medium mb-1">
                Biological Sex
              </label>
              <select
                name="gender"
                id="gender"
                value={gender}
                onChange={e => setGender(e.target.value as Gender)}
                className="w-full p-3 neumorph-inset rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>

            {/* Medication Select */}
            <div>
              <label htmlFor="medication" className="block text-sm font-medium mb-1">
                GLP-1 Medication
              </label>
              <select
                name="medication"
                id="medication"
                value={medication}
                onChange={e => setMedication(e.target.value as GLP1Medication)}
                className="w-full p-3 neumorph-inset rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {Object.entries(MEDICATION_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            {/* Goal Select */}
            <div>
              <label htmlFor="goal" className="block text-sm font-medium mb-1">
                Primary Goal
              </label>
              <select
                name="goal"
                id="goal"
                value={goal}
                onChange={e => setGoal(e.target.value as GLP1Goal)}
                className="w-full p-3 neumorph-inset rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {Object.entries(GOAL_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            {/* Activity Level Select */}
            <div>
              <label htmlFor="activityLevel" className="block text-sm font-medium mb-1">
                Activity Level
              </label>
              <select
                name="activityLevel"
                id="activityLevel"
                value={activityLevel}
                onChange={e => setActivityLevel(e.target.value as ActivityLevel)}
                className="w-full p-3 neumorph-inset rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {Object.entries(ACTIVITY_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            {/* Buttons */}
            <div>
              <button type="submit" className="ui-btn-primary w-full">
                Calculate Nutrition Targets
              </button>
              <button
                type="button"
                onClick={onReset}
                className="mt-1 block px-1 text-sm font-semibold underline decoration-[1.5px] underline-offset-[0.18em] hover:bg-mark hover:text-[var(--on-mark)]"
              >
                Reset
              </button>
            </div>
          </form>

          {calculationError && (
            <div className="neumorph-inset rounded-lg border-red-500/40 p-4" role="alert">
              <p className="text-red-600 dark:text-red-400">{calculationError}</p>
            </div>
          )}
        </div>

        <div className="calc-aside space-y-10 md:col-span-2">
          {showResult && result && (
            <>
              <GLP1ResultDisplay result={result} medication={medication} goal={goal} />

              <SaveResult
                calculatorType="glp1-calculator"
                calculatorName="GLP-1 Weight Loss Calculator"
                data={{
                  adjustedCalories: result.adjustedCalories,
                  proteinRange: `${result.proteinMinGrams}-${result.proteinMaxGrams}g`,
                  fatGrams: result.fatGrams,
                  carbGrams: result.carbGrams,
                  hydrationLiters: result.hydrationLiters,
                  tdee: result.tdee,
                }}
              />
            </>
          )}

          <div className="neumorph p-6 rounded-lg">
            <h2>Understanding Your Results</h2>
            <div className="space-y-3">
              <p>
                <strong>Adjusted Calories:</strong> Your estimated maintenance calories (TDEE), less
                20% for liraglutide, 25% for semaglutide or 30% for tirzepatide. Those percentages
                are assumptions, not measurements of what you eat. If you choose Weight Maintenance,
                nothing is taken off.
              </p>
              <p>
                <strong>Protein Target:</strong> The range is based on proposed targets, not settled
                guidelines. A{' '}
                <a
                  href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12125019/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  2025 joint advisory
                </a>{' '}
                reports 1.2 to 1.6 g per kg a day during weight loss, or 80 to 120 g a day. The
                calculator caps protein at 120 g a day because body weight can overestimate what you
                need if you have obesity. Ask your clinician first if you have kidney disease.
              </p>
              <p>
                <strong>Fluids:</strong> A rough guide, not a minimum. Follow your doctor’s advice
                if you have heart or kidney disease.
              </p>
              <p>
                <strong>Expected Weight Loss:</strong> A rough estimate from your calorie deficit,
                at 7,700 kcal per kg of fat. It is not a trial result, and weight loss usually slows
                over time.
              </p>
            </div>
          </div>
        </div>
      </>
    </CalculatorPageLayout>
  );
}
