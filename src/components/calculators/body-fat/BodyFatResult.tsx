'use client';

import React, { useMemo } from 'react';
import { BodyFatResult } from '@/types/bodyFat';
import { Gender, WeightUnit } from '@/types/common';
import { BODY_FAT_CATEGORIES } from '@/constants/bodyFat';
import NextSteps from '@/components/calculators/NextSteps';
import BodyCompositionVisual from '@/components/calculators/BodyCompositionVisual';
import ReviewedBy from '@/components/ReviewedBy';
import { SITE_AUTHOR } from '@/constants/reviewers';
import { formatNumber } from '@/utils/formatNumber';

interface BodyFatResultDisplayProps {
  result: BodyFatResult;
  age?: number;
  gender: Gender;
  weightUnit: WeightUnit;
  method: string;
}

/** The chart lists whole numbers, so 31.6% is still in a range that ends at 31. */
const isAboveRange = (value: number, range: { max: number }) => Math.floor(value) > range.max;

function getBodyFatNextSteps(
  bodyFatPercentage: number,
  healthyRange: { min: number; max: number }
): {
  insight: string;
  steps: { label: string; description: string; href: string; highlight?: boolean }[];
} {
  const isBelow = bodyFatPercentage < healthyRange.min;
  const isAbove = isAboveRange(bodyFatPercentage, healthyRange);

  if (isBelow) {
    return {
      insight: `At ${formatNumber(bodyFatPercentage, 1)}% body fat, you are below this range. That is common in trained athletes. If you are not one, measure again before you read much into it.`,
      steps: [
        {
          label: 'FFMI Calculator',
          description: 'Evaluate your muscular development relative to your frame',
          href: '/ffmi',
          highlight: true,
        },
        {
          label: 'TDEE Calculator',
          description: 'Make sure you are eating enough to support your activity',
          href: '/tdee',
        },
        {
          label: 'Macro Calculator',
          description: 'Dial in your nutrition for performance and recovery',
          href: '/macro',
        },
      ],
    };
  }

  if (isAbove) {
    return {
      insight: `At ${formatNumber(bodyFatPercentage, 1)}% body fat, you are above this range. If you want to lower it, a modest calorie deficit with resistance training helps you lose fat and keep muscle.`,
      steps: [
        {
          label: 'Body Recomposition',
          description: 'Lose fat and build muscle at the same time',
          href: '/body-recomposition',
          highlight: true,
        },
        {
          label: 'TDEE Calculator',
          description: 'Find your daily calorie needs to plan a deficit',
          href: '/tdee',
        },
        {
          label: 'Calorie Deficit Calculator',
          description: 'Create a sustainable fat loss plan',
          href: '/calorie-deficit',
        },
      ],
    };
  }

  return {
    insight: `At ${formatNumber(bodyFatPercentage, 1)}% body fat, you are within this range. These tools can help you fine-tune your fitness and nutrition.`,
    steps: [
      {
        label: 'FFMI Calculator',
        description: 'Check your muscular development relative to your height',
        href: '/ffmi',
        highlight: true,
      },
      {
        label: 'Body Recomposition',
        description: 'Optimize your body composition by trading fat for muscle',
        href: '/body-recomposition',
      },
      {
        label: 'TDEE Calculator',
        description: 'Calculate your daily calorie needs',
        href: '/tdee',
      },
    ],
  };
}

const BodyFatResultDisplay: React.FC<BodyFatResultDisplayProps> = ({
  result,
  age,
  gender,
  weightUnit,
  method,
}) => {
  const nextStepsData = useMemo(
    () => getBodyFatNextSteps(result.bodyFatPercentage, result.healthyRange),
    [result.bodyFatPercentage, result.healthyRange]
  );

  // Every category gets an equal fifth of the bar; the marker sits where the
  // result falls inside its own category.
  const getGaugePosition = () => {
    const starts = [0, ...BODY_FAT_CATEGORIES.slice(1).map(({ ranges }) => ranges[gender].min)];
    const index = starts.findLastIndex(start => result.bodyFatPercentage >= start);
    const start = starts[index] ?? 0;
    const end = starts[index + 1] ?? start + 15;
    const within = Math.min((result.bodyFatPercentage - start) / (end - start), 1);
    return ((index + within) / starts.length) * 100;
  };

  // Get category description
  const getCategoryDescription = () => {
    const category = BODY_FAT_CATEGORIES.find(cat => cat.name === result.category);
    return category?.description || '';
  };

  return (
    <div id="body-fat-result" className="neumorph p-6 rounded-lg animate-fade-in">
      <h2 className="text-xl font-semibold mb-4">Your Body Fat Results</h2>

      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium">Body Fat Percentage</span>
          <span className="text-2xl font-bold">{formatNumber(result.bodyFatPercentage, 1)}%</span>
        </div>

        <div className="relative h-6 neumorph-inset rounded-full overflow-hidden">
          <div className="absolute inset-0 grid grid-cols-5">
            {BODY_FAT_CATEGORIES.map(({ name }) => (
              <div key={name} className="h-full border-r border-ink last:border-r-0"></div>
            ))}
          </div>

          <div
            className="absolute top-0 h-6 w-3 bg-accent rounded-full transform -translate-x-1/2"
            style={{
              left: `${getGaugePosition()}%`,
            }}
          ></div>
        </div>

        <div className="grid grid-cols-5 text-center text-xs mt-1">
          <span>Essential</span>
          <span>Athletic</span>
          <span>Fitness</span>
          <span>Average</span>
          <span>Obese</span>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="font-medium mb-2">Classification</h3>
        <div className="neumorph-inset p-4 rounded-lg">
          <p className="font-medium text-lg">{result.category}</p>
          <p className="text-sm text-gray-600 mt-1 dark:text-gray-400">
            {getCategoryDescription()}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="neumorph-inset p-4 rounded-lg">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Fat Mass</h3>
          <p className="text-2xl font-bold">
            {formatNumber(result.fatMass, 1)} {weightUnit}
          </p>
          <p className="text-xs text-gray-500 mt-1 dark:text-gray-400">Total weight of body fat</p>
        </div>

        <div className="neumorph-inset p-4 rounded-lg">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Lean Mass</h3>
          <p className="text-2xl font-bold">
            {formatNumber(result.leanMass, 1)} {weightUnit}
          </p>
          <p className="text-xs text-gray-500 mt-1 dark:text-gray-400">
            Weight of muscle, bone, organs, etc.
          </p>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="font-medium mb-2">Fitness to Average Range</h3>
        <div className="neumorph-inset p-4 rounded-lg">
          <p className="font-medium text-lg">
            {formatNumber(result.healthyRange.min, 1)}% - {formatNumber(result.healthyRange.max, 1)}
            %
          </p>
          <p className="text-sm text-gray-600 mt-1 dark:text-gray-400">
            For {gender === 'male' ? 'men' : 'women'}, from the American Council on Exercise chart.
            It describes groups of people and is not a medical cut-off.
          </p>
        </div>
      </div>

      <BodyCompositionVisual
        bodyFatPercentage={result.bodyFatPercentage}
        age={age}
        gender={gender}
        className="mb-6"
      />

      <div>
        <h3 className="font-medium mb-2">What This Means</h3>
        <p className="mb-2">
          {result.bodyFatPercentage < result.healthyRange.min
            ? 'Your estimate is below the fitness to average range. That is common in trained athletes. Very low body fat can affect hormones, immunity and overall health.'
            : isAboveRange(result.bodyFatPercentage, result.healthyRange)
              ? 'Your estimate is above the fitness to average range. Higher body fat, especially around the waist, is linked to a higher risk of heart disease, type 2 diabetes and some cancers.'
              : 'Your estimate is within the fitness to average range.'}
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          This comes from the {method} and is an estimate. It can be off by several percentage
          points for any one person, so the trend over time tells you more than one reading.
        </p>
      </div>

      <NextSteps insight={nextStepsData.insight} steps={nextStepsData.steps} />

      <ReviewedBy reviewer={SITE_AUTHOR} lastReviewed="2026-12-26" />
    </div>
  );
};

export default BodyFatResultDisplay;
