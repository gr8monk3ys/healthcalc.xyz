'use client';

import dynamic from 'next/dynamic';
import React, { useState } from 'react';
import { calculateACFT } from '@/utils/calculators/acftCalculator';
import { ACFTResult, ACFTFormValues, ACFTAgeGroup, ACFTStandard } from '@/types/acftCalculator';
import { AGE_GROUP_LABELS, EVENT_NAMES, STANDARDS } from '@/constants/acftCalculator';
import { isEmpty } from '@/utils/validation';
import CalculatorPageLayout from '@/components/calculators/CalculatorPageLayout';
import ACFTResultDisplay from '@/components/calculators/acftCalculator/ACFTResult';
import { useCalculatorForm } from '@/hooks/useCalculatorForm';
import { focusFirstInvalidField } from '@/utils/focusFirstInvalidField';
import { scrollBehavior } from '@/utils/scrollBehavior';

// Below-the-fold / result-only UI: split out of the page bundle.
const SaveResult = dynamic(() => import('@/components/SaveResult'));

const faqs = [
  {
    question: 'Is the ACFT still the Army’s fitness test?',
    answer:
      'No. The Army Fitness Test (AFT) replaced the Army Combat Fitness Test (ACFT) as the test of record on June 1, 2025. The standing power throw was dropped. Five events remain: the 3 repetition maximum deadlift, hand-release push-up, sprint-drag-carry, plank and two-mile run. This calculator uses the AFT tables that took effect that day.',
  },
  {
    question: 'What score do I need to pass the AFT?',
    answer:
      'You need at least 60 points in every event. The general standard also needs 300 points in total, which is what 60 in each of the five events adds up to. The combat standard, for Soldiers in designated combat specialties, needs 350 in total. Each event is worth up to 100 points, so the maximum is 500.',
  },
  {
    question: 'What is the difference between the general and combat standards?',
    answer:
      'The general standard uses separate tables for men and women. The combat standard uses one table for everyone. Both change with age. The combat standard took effect on January 1, 2026 for active duty Soldiers and June 1, 2026 for the Reserve and National Guard. Check with your unit if you are not sure which one applies to you.',
  },
  {
    question: 'Do age and sex change the score?',
    answer:
      'Age always does. There are ten age groups, from 17-21 to over 62. Sex changes the score only on the general standard, and not for the plank, where men and women share the same times.',
  },
  {
    question: 'What if my result falls between two rows of the official table?',
    answer:
      'You get the score of the last standard you met. For a man aged 17 to 21, a 330 lb deadlift scores 98 and 340 lb scores 100, so 335 lb scores 98. The calculator works the same way.',
  },
  {
    question: 'What is the sprint-drag-carry?',
    answer:
      'It is five 50-meter shuttles done back to back for time: a sprint, a sled drag, a lateral shuffle, a carry with two 40 lb kettlebells, and a second sprint. The sled is loaded to 90 lb.',
  },
];

const blogArticles = [
  {
    title: 'Understanding Body Fat Percentage: What Your Numbers Mean',
    description:
      'Learn what body fat percentage ranges are healthy for men and women, how body composition differs from BMI, and why it matters for your health goals.',
    slug: 'understanding-body-fat-percentage',
    date: 'February 10, 2025',
    readTime: '9 min read',
    category: 'Body Composition',
  },
  {
    title: 'TDEE Explained: Calculate Your Daily Calorie Needs',
    description:
      'Discover how Total Daily Energy Expenditure (TDEE) works, which formula is most accurate for you, and how to use it for weight management.',
    slug: 'tdee-explained',
    date: 'February 15, 2025',
    readTime: '12 min read',
    category: 'Metabolism',
  },
];

function useACFTCalculatorState() {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [ageGroup, setAgeGroup] = useState<ACFTAgeGroup>('22-26');
  const [deadliftWeight, setDeadliftWeight] = useState<number | ''>('');
  const [standard, setStandard] = useState<ACFTStandard>('general');
  const [handReleasePushups, setHandReleasePushups] = useState<number | ''>('');
  const [sdcMinutes, setSdcMinutes] = useState<number | ''>('');
  const [sdcSeconds, setSdcSeconds] = useState<number | ''>('');
  const [plankMinutes, setPlankMinutes] = useState<number | ''>('');
  const [plankSeconds, setPlankSeconds] = useState<number | ''>('');
  const [tmrMinutes, setTmrMinutes] = useState<number | ''>('');
  const [tmrSeconds, setTmrSeconds] = useState<number | ''>('');

  return {
    gender,
    setGender,
    ageGroup,
    setAgeGroup,
    deadliftWeight,
    setDeadliftWeight,
    standard,
    setStandard,
    handReleasePushups,
    setHandReleasePushups,
    sdcMinutes,
    setSdcMinutes,
    sdcSeconds,
    setSdcSeconds,
    plankMinutes,
    setPlankMinutes,
    plankSeconds,
    setPlankSeconds,
    tmrMinutes,
    setTmrMinutes,
    tmrSeconds,
    setTmrSeconds,
  };
}

type ACFTCalculatorState = ReturnType<typeof useACFTCalculatorState>;

type ACFTCalculatorViewProps = Pick<
  ACFTCalculatorState,
  | 'ageGroup'
  | 'deadliftWeight'
  | 'gender'
  | 'handReleasePushups'
  | 'plankMinutes'
  | 'plankSeconds'
  | 'sdcMinutes'
  | 'sdcSeconds'
  | 'setAgeGroup'
  | 'setDeadliftWeight'
  | 'setGender'
  | 'setHandReleasePushups'
  | 'setPlankMinutes'
  | 'setPlankSeconds'
  | 'setSdcMinutes'
  | 'setSdcSeconds'
  | 'setStandard'
  | 'setTmrMinutes'
  | 'setTmrSeconds'
  | 'standard'
  | 'tmrMinutes'
  | 'tmrSeconds'
> & {
  serverHeader?: React.ReactNode;
  calculationError: string | null;
  errors: Record<string, string>;
  handleSubmit: React.FormEventHandler<HTMLFormElement>;
  onReset: () => void;
  result: ACFTResult | null;
  showResult: boolean;
};

export default function ACFTCalculator({ serverHeader }: { serverHeader?: React.ReactNode }) {
  // Form state
  const {
    gender,
    setGender,
    ageGroup,
    setAgeGroup,
    deadliftWeight,
    setDeadliftWeight,
    standard,
    setStandard,
    handReleasePushups,
    setHandReleasePushups,
    sdcMinutes,
    setSdcMinutes,
    sdcSeconds,
    setSdcSeconds,
    plankMinutes,
    setPlankMinutes,
    plankSeconds,
    setPlankSeconds,
    tmrMinutes,
    setTmrMinutes,
    tmrSeconds,
    setTmrSeconds,
  } = useACFTCalculatorState();

  const { result, showResult, calculationError, errors, handleSubmit, handleReset } =
    useCalculatorForm<ACFTResult>({
      validate: () => {
        const newErrors: Record<string, string> = {};

        // Validate deadlift
        if (isEmpty(deadliftWeight)) {
          newErrors.deadliftWeight = 'Deadlift weight is required';
        } else if (Number(deadliftWeight) < 0 || Number(deadliftWeight) > 600) {
          newErrors.deadliftWeight = 'Enter a weight between 0 and 600 lbs';
        }

        // Validate hand release push-ups
        if (isEmpty(handReleasePushups)) {
          newErrors.handReleasePushups = 'Push-up count is required';
        } else if (Number(handReleasePushups) < 0 || Number(handReleasePushups) > 100) {
          newErrors.handReleasePushups = 'Enter reps between 0 and 100';
        }

        // Validate sprint-drag-carry time
        if (isEmpty(sdcMinutes) && isEmpty(sdcSeconds)) {
          newErrors.sprintDragCarry = 'Sprint-Drag-Carry time is required';
        } else {
          const totalSdc = (Number(sdcMinutes) || 0) * 60 + (Number(sdcSeconds) || 0);
          if (totalSdc <= 0) {
            newErrors.sprintDragCarry = 'Enter a valid time';
          } else if (totalSdc > 600) {
            newErrors.sprintDragCarry = 'Time cannot exceed 10 minutes';
          }
        }

        // Validate plank time
        if (isEmpty(plankMinutes) && isEmpty(plankSeconds)) {
          newErrors.plank = 'Plank time is required';
        } else {
          const totalPlank = (Number(plankMinutes) || 0) * 60 + (Number(plankSeconds) || 0);
          if (totalPlank <= 0) {
            newErrors.plank = 'Enter a valid time';
          } else if (totalPlank > 600) {
            newErrors.plank = 'Time cannot exceed 10 minutes';
          }
        }

        // Validate two-mile run time
        if (isEmpty(tmrMinutes) && isEmpty(tmrSeconds)) {
          newErrors.twoMileRun = 'Two-Mile Run time is required';
        } else {
          const totalTmr = (Number(tmrMinutes) || 0) * 60 + (Number(tmrSeconds) || 0);
          if (totalTmr <= 0) {
            newErrors.twoMileRun = 'Enter a valid time';
          } else if (totalTmr > 2400) {
            newErrors.twoMileRun = 'Time cannot exceed 40 minutes';
          }
        }

        return newErrors;
      },
      calculate: () => {
        const sprintDragCarryTime = (Number(sdcMinutes) || 0) * 60 + (Number(sdcSeconds) || 0);
        const plankTime = (Number(plankMinutes) || 0) * 60 + (Number(plankSeconds) || 0);
        const twoMileRunTime = (Number(tmrMinutes) || 0) * 60 + (Number(tmrSeconds) || 0);

        const formValues: ACFTFormValues = {
          gender,
          ageGroup,
          deadliftWeight: Number(deadliftWeight),
          standard,
          handReleasePushups: Number(handReleasePushups),
          sprintDragCarryTime,
          plankTime,
          twoMileRunTime,
        };

        const acftResult = calculateACFT(formValues);

        setTimeout(() => {
          const resultElement = document.getElementById('acft-result');
          if (resultElement) {
            resultElement.scrollIntoView({ behavior: scrollBehavior() });
          }
        }, 100);

        return acftResult;
      },
    });

  const onReset = () => {
    handleReset(() => {
      setGender('male');
      setAgeGroup('22-26');
      setDeadliftWeight('');
      setStandard('general');
      setHandReleasePushups('');
      setSdcMinutes('');
      setSdcSeconds('');
      setPlankMinutes('');
      setPlankSeconds('');
      setTmrMinutes('');
      setTmrSeconds('');
    });
  };

  return renderACFTCalculatorView({
    serverHeader,
    ageGroup,
    calculationError,
    deadliftWeight,
    errors,
    gender,
    handReleasePushups,
    handleSubmit,
    onReset,
    plankMinutes,
    plankSeconds,
    result,
    sdcMinutes,
    sdcSeconds,
    setAgeGroup,
    setDeadliftWeight,
    setGender,
    setHandReleasePushups,
    setPlankMinutes,
    setPlankSeconds,
    setSdcMinutes,
    setSdcSeconds,
    setStandard,
    setTmrMinutes,
    setTmrSeconds,
    showResult,
    standard,
    tmrMinutes,
    tmrSeconds,
  });
}
function renderACFTCalculatorView({
  serverHeader,
  ageGroup,
  calculationError,
  deadliftWeight,
  errors,
  gender,
  handReleasePushups,
  handleSubmit,
  onReset,
  plankMinutes,
  plankSeconds,
  result,
  sdcMinutes,
  sdcSeconds,
  setAgeGroup,
  setDeadliftWeight,
  setGender,
  setHandReleasePushups,
  setPlankMinutes,
  setPlankSeconds,
  setSdcMinutes,
  setSdcSeconds,
  setStandard,
  setTmrMinutes,
  setTmrSeconds,
  showResult,
  standard,
  tmrMinutes,
  tmrSeconds,
}: ACFTCalculatorViewProps) {
  return (
    <CalculatorPageLayout
      serverHeader={serverHeader}
      title="Army Fitness Test (AFT) Calculator"
      description="Score all five events of the Army Fitness Test on the official tables, by age and sex. The AFT replaced the ACFT on June 1, 2025."
      calculatorSlug="acft-calculator"
      shareTitle="Army Fitness Test (AFT) Calculator"
      shareDescription="Score all five Army Fitness Test events and see whether you meet the general or combat standard."
      shareHashtags={['AFT', 'ArmyFitness', 'MilitaryFitness']}
      relatedArticles={blogArticles}
      faqs={faqs}
      structuredData={{
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Army Fitness Test (AFT) Calculator',
        description:
          'Score all five Army Fitness Test (AFT) events on the official tables, for the general or combat standard.',
        url: 'https://www.healthcalc.xyz/acft-calculator',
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
            <h2 className="text-xl font-semibold mb-4">Calculate Your AFT Score</h2>

            {/* Gender */}
            <div>
              <label htmlFor="gender" className="block text-sm font-medium mb-1">
                Gender
              </label>
              <select
                name="gender"
                id="gender"
                value={gender}
                onChange={e => setGender(e.target.value as 'male' | 'female')}
                className="w-full p-3 neumorph-inset rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>

            {/* Standard */}
            <div>
              <label htmlFor="standard" className="block text-sm font-medium mb-1">
                Standard
              </label>
              <select
                name="standard"
                id="standard"
                value={standard}
                onChange={e => setStandard(e.target.value as ACFTStandard)}
                aria-describedby="standard-hint"
                className="w-full p-3 neumorph-inset rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {(Object.entries(STANDARDS) as [ACFTStandard, { label: string }][]).map(
                  ([value, { label }]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  )
                )}
              </select>
              <p id="standard-hint" className="mt-1 text-sm">
                Combat is for designated combat specialties. It scores men and women on one table.
              </p>
            </div>

            {/* Age Group */}
            <div>
              <label htmlFor="ageGroup" className="block text-sm font-medium mb-1">
                Age Group
              </label>
              <select
                name="ageGroup"
                id="ageGroup"
                value={ageGroup}
                onChange={e => setAgeGroup(e.target.value as ACFTAgeGroup)}
                className="w-full p-3 neumorph-inset rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {(Object.entries(AGE_GROUP_LABELS) as [ACFTAgeGroup, string][]).map(
                  ([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  )
                )}
              </select>
            </div>

            {/* 3 Repetition Maximum Deadlift */}
            <div>
              <label htmlFor="deadliftWeight" className="block text-sm font-medium mb-1">
                {EVENT_NAMES.deadlift} (lbs)
              </label>
              <input
                aria-invalid={errors.deadliftWeight ? true : undefined}
                aria-describedby={errors.deadliftWeight ? 'deadliftWeight-error' : undefined}
                name="deadliftWeight"
                autoComplete="off"
                inputMode="decimal"
                type="number"
                id="deadliftWeight"
                value={deadliftWeight}
                onChange={e =>
                  setDeadliftWeight(e.target.value === '' ? '' : parseFloat(e.target.value))
                }
                className={`w-full p-3 neumorph-inset rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  errors.deadliftWeight ? 'border border-red-500' : ''
                }`}
                placeholder="e.g. 200 (lbs)…"
                min="0"
                max="600"
                step="5"
              />
              {errors.deadliftWeight && (
                <p id="deadliftWeight-error" role="alert" className="text-red-500 text-sm mt-1">
                  {errors.deadliftWeight}
                </p>
              )}
            </div>

            {/* Hand Release Push-Ups */}
            <div>
              <label htmlFor="handReleasePushups" className="block text-sm font-medium mb-1">
                {EVENT_NAMES.handReleasePushups} (reps)
              </label>
              <input
                aria-invalid={errors.handReleasePushups ? true : undefined}
                aria-describedby={
                  errors.handReleasePushups ? 'handReleasePushups-error' : undefined
                }
                name="handReleasePushups"
                autoComplete="off"
                inputMode="decimal"
                type="number"
                id="handReleasePushups"
                value={handReleasePushups}
                onChange={e =>
                  setHandReleasePushups(e.target.value === '' ? '' : parseInt(e.target.value, 10))
                }
                className={`w-full p-3 neumorph-inset rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  errors.handReleasePushups ? 'border border-red-500' : ''
                }`}
                placeholder="e.g. 30…"
                min="0"
                max="100"
                step="1"
              />
              {errors.handReleasePushups && (
                <p id="handReleasePushups-error" role="alert" className="text-red-500 text-sm mt-1">
                  {errors.handReleasePushups}
                </p>
              )}
            </div>

            {/* Sprint-Drag-Carry */}
            <fieldset>
              <legend className="block text-sm font-medium mb-1">
                {EVENT_NAMES.sprintDragCarry} (time)
              </legend>
              <div className="flex gap-3">
                <div className="flex-1">
                  <label htmlFor="sdcMinutes" className="block text-xs text-gray-600 mb-1">
                    Minutes
                  </label>
                  <input
                    aria-invalid={errors.sprintDragCarry ? true : undefined}
                    aria-describedby={errors.sprintDragCarry ? 'sprintDragCarry-error' : undefined}
                    name="sdcMinutes"
                    autoComplete="off"
                    inputMode="decimal"
                    type="number"
                    id="sdcMinutes"
                    value={sdcMinutes}
                    onChange={e =>
                      setSdcMinutes(e.target.value === '' ? '' : parseInt(e.target.value, 10))
                    }
                    className={`w-full p-3 neumorph-inset rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      errors.sprintDragCarry ? 'border border-red-500' : ''
                    }`}
                    placeholder="e.g. 2…"
                    min="0"
                    max="10"
                    step="1"
                  />
                </div>
                <div className="flex items-end pb-3 text-lg font-medium">:</div>
                <div className="flex-1">
                  <label htmlFor="sdcSeconds" className="block text-xs text-gray-600 mb-1">
                    Seconds
                  </label>
                  <input
                    aria-invalid={errors.sprintDragCarry ? true : undefined}
                    aria-describedby={errors.sprintDragCarry ? 'sprintDragCarry-error' : undefined}
                    name="sdcSeconds"
                    autoComplete="off"
                    inputMode="decimal"
                    type="number"
                    id="sdcSeconds"
                    value={sdcSeconds}
                    onChange={e =>
                      setSdcSeconds(e.target.value === '' ? '' : parseInt(e.target.value, 10))
                    }
                    className={`w-full p-3 neumorph-inset rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      errors.sprintDragCarry ? 'border border-red-500' : ''
                    }`}
                    placeholder="e.g. 30…"
                    min="0"
                    max="59"
                    step="1"
                  />
                </div>
              </div>
              {errors.sprintDragCarry && (
                <p id="sprintDragCarry-error" role="alert" className="text-red-500 text-sm mt-1">
                  {errors.sprintDragCarry}
                </p>
              )}
            </fieldset>

            {/* Plank */}
            <fieldset>
              <legend className="block text-sm font-medium mb-1">{EVENT_NAMES.plank} (time)</legend>
              <div className="flex gap-3">
                <div className="flex-1">
                  <label htmlFor="plankMinutes" className="block text-xs text-gray-600 mb-1">
                    Minutes
                  </label>
                  <input
                    aria-invalid={errors.plank ? true : undefined}
                    aria-describedby={errors.plank ? 'plank-error' : undefined}
                    name="plankMinutes"
                    autoComplete="off"
                    inputMode="decimal"
                    type="number"
                    id="plankMinutes"
                    value={plankMinutes}
                    onChange={e =>
                      setPlankMinutes(e.target.value === '' ? '' : parseInt(e.target.value, 10))
                    }
                    className={`w-full p-3 neumorph-inset rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      errors.plank ? 'border border-red-500' : ''
                    }`}
                    placeholder="e.g. 2…"
                    min="0"
                    max="10"
                    step="1"
                  />
                </div>
                <div className="flex items-end pb-3 text-lg font-medium">:</div>
                <div className="flex-1">
                  <label htmlFor="plankSeconds" className="block text-xs text-gray-600 mb-1">
                    Seconds
                  </label>
                  <input
                    aria-invalid={errors.plank ? true : undefined}
                    aria-describedby={errors.plank ? 'plank-error' : undefined}
                    name="plankSeconds"
                    autoComplete="off"
                    inputMode="decimal"
                    type="number"
                    id="plankSeconds"
                    value={plankSeconds}
                    onChange={e =>
                      setPlankSeconds(e.target.value === '' ? '' : parseInt(e.target.value, 10))
                    }
                    className={`w-full p-3 neumorph-inset rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      errors.plank ? 'border border-red-500' : ''
                    }`}
                    placeholder="e.g. 30…"
                    min="0"
                    max="59"
                    step="1"
                  />
                </div>
              </div>
              {errors.plank && (
                <p id="plank-error" role="alert" className="text-red-500 text-sm mt-1">
                  {errors.plank}
                </p>
              )}
            </fieldset>

            {/* Two-Mile Run */}
            <fieldset>
              <legend className="block text-sm font-medium mb-1">
                {EVENT_NAMES.twoMileRun} (time)
              </legend>
              <div className="flex gap-3">
                <div className="flex-1">
                  <label htmlFor="tmrMinutes" className="block text-xs text-gray-600 mb-1">
                    Minutes
                  </label>
                  <input
                    aria-invalid={errors.twoMileRun ? true : undefined}
                    aria-describedby={errors.twoMileRun ? 'twoMileRun-error' : undefined}
                    name="tmrMinutes"
                    autoComplete="off"
                    inputMode="decimal"
                    type="number"
                    id="tmrMinutes"
                    value={tmrMinutes}
                    onChange={e =>
                      setTmrMinutes(e.target.value === '' ? '' : parseInt(e.target.value, 10))
                    }
                    className={`w-full p-3 neumorph-inset rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      errors.twoMileRun ? 'border border-red-500' : ''
                    }`}
                    placeholder="e.g. 2…"
                    min="0"
                    max="40"
                    step="1"
                  />
                </div>
                <div className="flex items-end pb-3 text-lg font-medium">:</div>
                <div className="flex-1">
                  <label htmlFor="tmrSeconds" className="block text-xs text-gray-600 mb-1">
                    Seconds
                  </label>
                  <input
                    aria-invalid={errors.twoMileRun ? true : undefined}
                    aria-describedby={errors.twoMileRun ? 'twoMileRun-error' : undefined}
                    name="tmrSeconds"
                    autoComplete="off"
                    inputMode="decimal"
                    type="number"
                    id="tmrSeconds"
                    value={tmrSeconds}
                    onChange={e =>
                      setTmrSeconds(e.target.value === '' ? '' : parseInt(e.target.value, 10))
                    }
                    className={`w-full p-3 neumorph-inset rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      errors.twoMileRun ? 'border border-red-500' : ''
                    }`}
                    placeholder="e.g. 30…"
                    min="0"
                    max="59"
                    step="1"
                  />
                </div>
              </div>
              {errors.twoMileRun && (
                <p id="twoMileRun-error" role="alert" className="text-red-500 text-sm mt-1">
                  {errors.twoMileRun}
                </p>
              )}
            </fieldset>

            {/* Buttons */}
            <div>
              <button type="submit" className="ui-btn-primary w-full">
                Calculate AFT Score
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
              <ACFTResultDisplay result={result} />

              <SaveResult
                calculatorType="acft-calculator"
                calculatorName="Army Fitness Test (AFT) Calculator"
                data={{
                  totalScore: result.totalScore,
                  standard: result.standardLabel,
                  passing: result.passing,
                  eventScores: result.eventScores.map(e => ({
                    event: e.eventName,
                    points: e.points,
                    rawDisplay: e.rawDisplay,
                  })),
                }}
              />
            </>
          )}

          <div className="neumorph p-6 rounded-lg">
            <h2>How the AFT Is Scored</h2>
            <div className="space-y-3">
              <p>
                <strong>Events:</strong> Each of the five events scores 0 to 100 points, for a
                maximum of 500. You need at least 60 in every event.
              </p>
              <p>
                <strong>General standard:</strong> 300 points in total, on tables for your sex and
                age group.
              </p>
              <p>
                <strong>Combat standard:</strong> 350 points in total, on one table for everyone, by
                age group. It applies to designated combat specialties.
              </p>
              <p>
                <strong>Source:</strong>{' '}
                <a
                  href="https://www.army.mil/aft/"
                  className="underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  The Army’s AFT page
                </a>{' '}
                has the full score tables and event rules. This site is not run by the Army.
              </p>
            </div>
          </div>
        </div>
      </>
    </CalculatorPageLayout>
  );
}
