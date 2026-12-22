'use client';

import React from 'react';
import { FactBullets, FactGroup, FactRow } from '@/components/ui/Facts';
import { formatNumber } from '@/utils/formatNumber';

interface BodyRecompResultProps {
  result: {
    dailyCalories: number;
    proteinGrams: number;
    fatGrams: number;
    carbGrams: number;
    trainingDayCalories: number;
    restDayCalories: number;
    estimatedWeeklyFatLoss: number;
    estimatedMonthlyMuscleGain: number;
    timelineWeeks: number;
    recommendation: string;
  };
}

const BodyRecompResult: React.FC<BodyRecompResultProps> = ({ result }) => {
  const percentOf = (calories: number) => formatNumber((calories / result.dailyCalories) * 100, 0);

  return (
    <div id="recomp-result" className="neumorph p-6 animate-fade-in">
      <h2>Your Body Recomposition Plan</h2>

      <FactRow
        figure
        label="Average Daily Calories"
        note="4 training days and 3 rest days per week"
        value={result.dailyCalories}
      />
      <FactRow
        label="Training Day Calories"
        note="Higher calories to fuel performance and muscle growth"
        value={result.trainingDayCalories}
      />
      <FactRow
        label="Rest Day Calories"
        note="Lower calories to promote fat loss"
        value={result.restDayCalories}
      />

      <FactGroup title="Daily Macronutrient Targets">
        <FactRow
          label="Protein"
          note={`${percentOf(result.proteinGrams * 4)}% of calories. For muscle growth and preservation`}
          value={`${result.proteinGrams}g`}
        />
        <FactRow
          label="Fats"
          note={`${percentOf(result.fatGrams * 9)}% of calories. For hormone production and health`}
          value={`${result.fatGrams}g`}
        />
        <FactRow
          label="Carbohydrates"
          note={`${percentOf(result.carbGrams * 4)}% of calories. For energy and performance`}
          value={`${result.carbGrams}g`}
        />
      </FactGroup>

      <FactGroup title="Expected Progress">
        <FactRow
          label="Estimated Fat Loss"
          note={`~${formatNumber(result.estimatedWeeklyFatLoss * 4, 1)} lbs per month`}
          value={`${formatNumber(result.estimatedWeeklyFatLoss, 2)} lbs/week`}
        />
        <FactRow
          label="Estimated Muscle Gain"
          note="Based on training experience"
          value={`${formatNumber(result.estimatedMonthlyMuscleGain, 2)} lbs/month`}
        />
        <FactRow
          label="Recommended Timeline"
          note="For visible body composition changes"
          value={`${result.timelineWeeks} weeks`}
        />
      </FactGroup>

      <FactGroup title="Personalized Recommendation">
        <p>{result.recommendation}</p>
      </FactGroup>

      <FactBullets
        title="Important Notes"
        items={[
          'Consistency is key. Track your intake and training closely',
          'Adjust calories every 4-6 weeks based on progress and body weight changes',
          'Prioritize protein at every meal for optimal muscle protein synthesis',
          'Get 7-9 hours of sleep for recovery and hormone optimization',
          'Take progress photos and measurements. Scale weight can be misleading',
          'If strength drops significantly, increase calories slightly',
        ]}
      />
    </div>
  );
};

export default BodyRecompResult;
