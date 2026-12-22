/**
 * Keto Result Display Component
 */

import React from 'react';
import { FactBullets, FactGroup, FactRow } from '@/components/ui/Facts';
import { KetoResult } from '@/types/ketoCalculator';
import { KETO_TYPE_INFO, KETO_FOOD_EXAMPLES } from '@/constants/ketoCalculator';

const TIPS = [
  'Track your macros carefully during the first 2-4 weeks until you learn portion sizes',
  'Drink plenty of water and supplement electrolytes to avoid the “keto flu”',
  'Test your ketone levels weekly using blood, breath, or urine strips',
  'Focus on whole, nutrient-dense foods rather than processed “keto” products',
  'Give your body 2-4 weeks to fully adapt before judging results',
  'Prioritize sleep and stress management for optimal ketone production',
];

interface KetoResultDisplayProps {
  result: KetoResult;
  ketoType: 'standard' | 'targeted' | 'cyclical';
}

export default function KetoResultDisplay({ result, ketoType }: KetoResultDisplayProps) {
  const ketoTypeInfo = KETO_TYPE_INFO[ketoType];

  return (
    <div className="neumorph p-6">
      <h2>Your Keto Macros</h2>

      <FactRow
        figure
        label="Daily Calories"
        note="Adjusted for your goal"
        value={result.dailyCalories}
      />
      <FactRow
        label="Fat"
        note={`${result.fatCalories} calories, ${result.fatPercentage}%`}
        value={`${result.fatGrams}g`}
      />
      <FactRow
        label="Protein"
        note={`${result.proteinCalories} calories, ${result.proteinPercentage}%. Preserves muscle mass`}
        value={`${result.proteinGrams}g`}
      />
      <FactRow
        label="Net Carbs"
        note={`${result.netCarbCalories} calories, ${result.netCarbPercentage}%. Stay under this daily`}
        value={`${result.netCarbGrams}g`}
      />
      <FactRow label="Fiber Target" value={`${result.fiberTarget}g`} />
      <FactRow label="Current TDEE" note="Maintenance calories" value={result.tdee} />

      <FactBullets title="Important Notes" items={result.warnings} />

      <FactGroup title={ketoTypeInfo.label}>
        <p>{ketoTypeInfo.description}</p>
        <p className="mt-2">{ketoTypeInfo.details}</p>
      </FactGroup>

      <FactGroup title="Personalized Recommendation">
        <p>{result.recommendation}</p>
      </FactGroup>

      <FactGroup title="Keto Food Examples">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { title: 'Healthy Fats', foods: KETO_FOOD_EXAMPLES.fats },
            { title: 'Quality Proteins', foods: KETO_FOOD_EXAMPLES.proteins },
            { title: 'Low-Carb Veggies', foods: KETO_FOOD_EXAMPLES.carbs },
          ].map(({ title, foods }) => (
            <div key={title}>
              <h4 className="font-bold">{title}</h4>
              <ul className="mt-1 space-y-1 text-sm">
                {foods.map(food => (
                  <li key={food}>{food}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </FactGroup>

      <FactBullets title="Keto Success Tips" items={TIPS} />
    </div>
  );
}
