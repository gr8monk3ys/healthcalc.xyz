/**
 * Weight Management Result Display Component
 */

import React from 'react';
import { FactBullets, FactGroup, FactRow } from '@/components/ui/Facts';
import { WeightManagementResult } from '@/types/weightManagement';
import { formatDate, getGoalTypeMessage } from '@/app/api/weightManagement';
import { formatNumber } from '@/utils/formatNumber';

const TIPS = [
  'Track your macros using a food tracking app for accuracy',
  'Weigh yourself weekly at the same time (morning, after bathroom)',
  'Prioritize whole, nutrient-dense foods for better satiety',
  'Stay hydrated: drink water consistently throughout the day',
  'Get adequate sleep. It’s crucial for weight management and recovery',
];
const GAIN_TIP = 'Combine with progressive strength training for optimal muscle gain';

interface WeightManagementResultDisplayProps {
  result: WeightManagementResult;
  weightUnit: 'kg' | 'lb';
}

export default function WeightManagementResultDisplay({
  result,
  weightUnit,
}: WeightManagementResultDisplayProps) {
  // Convert weights if needed
  const displayGoalWeight =
    weightUnit === 'kg' ? result.goalWeightKg : result.goalWeightKg * 2.20462;
  const displayCurrentWeight =
    weightUnit === 'kg' ? result.currentWeightKg : result.currentWeightKg * 2.20462;
  const displayWeightChange =
    weightUnit === 'kg' ? result.weightToChange : result.weightToChange * 2.20462;
  const displayWeeklyChange =
    weightUnit === 'kg' ? result.weeklyWeightChange : result.weeklyWeightChange * 2.20462;

  const unitLabel = weightUnit === 'kg' ? 'kg' : 'lbs';

  const goalTypeLabel =
    result.goalType === 'lose'
      ? 'Weight Loss'
      : result.goalType === 'gain'
        ? 'Weight Gain'
        : 'Weight Maintenance';

  return (
    <div className="neumorph p-6">
      <h2>Your {goalTypeLabel} Plan</h2>

      <FactRow figure label="Calories" note="per day" value={result.dailyCalorieTarget} />
      <FactRow
        label="Target Date"
        note={
          <>
            {result.weeksToGoal} weeks ({result.daysToGoal} days)
            {result.adjustedTargetDate && (
              <span className="block">Timeline adjusted for safety</span>
            )}
          </>
        }
        value={formatDate(result.targetDate)}
      />
      <FactRow
        label="Weekly Change"
        value={`${formatNumber(Math.abs(displayWeeklyChange), 2)} ${unitLabel}`}
      />
      <FactRow
        label="Current Weight"
        value={`${formatNumber(displayCurrentWeight, 1)} ${unitLabel}`}
      />
      <FactRow
        label="Goal Weight"
        note={`${formatNumber(Math.abs(displayWeightChange), 1)} ${unitLabel} ${
          result.goalType === 'lose' ? 'to lose' : 'to gain'
        }`}
        value={`${formatNumber(displayGoalWeight, 1)} ${unitLabel}`}
      />
      <FactRow
        label="Current TDEE"
        note="Daily energy expenditure"
        value={`${result.tdee} calories`}
      />
      <FactRow
        label="Calorie Adjustment"
        note={result.dailyCalorieChange < 0 ? 'deficit' : 'surplus'}
        value={`${Math.abs(result.dailyCalorieChange)} calories`}
      />

      <FactBullets title="Important Considerations" items={result.warnings} />

      <p className="mt-6 border-t-4 border-ink pt-2">{getGoalTypeMessage(result.goalType)}</p>

      <FactGroup title="Daily Macronutrient Targets">
        <p className="mb-2">Based on your {result.dietType} diet preference</p>
        <FactRow
          label="Protein"
          note={`${result.macros.proteinCalories} cal, ${result.macros.proteinPercentage}%`}
          value={`${result.macros.proteinGrams}g`}
        />
        <FactRow
          label="Carbohydrates"
          note={`${result.macros.carbsCalories} cal, ${result.macros.carbsPercentage}%`}
          value={`${result.macros.carbsGrams}g`}
        />
        <FactRow
          label="Fat"
          note={`${result.macros.fatCalories} cal, ${result.macros.fatPercentage}%`}
          value={`${result.macros.fatGrams}g`}
        />
      </FactGroup>

      <FactGroup title="Lifestyle Recommendations">
        <FactRow label="Water Daily" value={`${result.recommendations.waterLiters}L`} />
        <FactRow label="Sleep Nightly" value={`${result.recommendations.sleepHours}h`} />
        <FactRow label="Exercise per Week" value={`${result.recommendations.exerciseDays}x`} />
        <FactRow label="Minimum Calories" value={`${result.recommendations.minCalories}+`} />
      </FactGroup>

      {result.weeklyProjections.length > 1 && (
        <FactGroup title="Weight Projection Timeline">
          <div className="relative h-64">
            <svg
              role="img"
              aria-label={`Projected weight from ${formatNumber(displayCurrentWeight, 1)} to ${formatNumber(displayGoalWeight, 1)} ${unitLabel} over ${result.weeklyProjections.length - 1} weeks.`}
              className="w-full h-full"
              viewBox="0 0 600 250"
            >
              {/* Grid lines */}
              {[50, 90, 130, 170, 210].map(lineY => (
                <line
                  key={`grid-${lineY}`}
                  x1="50"
                  y1={lineY}
                  x2="580"
                  y2={lineY}
                  stroke="currentColor"
                  strokeOpacity="0.1"
                  className="text-gray-400"
                />
              ))}

              {/* Weight projection line */}
              <polyline
                points={result.weeklyProjections
                  .slice(0, Math.min(26, Math.ceil(result.weeksToGoal) + 1))
                  .map((proj, index) => {
                    const maxWeeks = Math.min(26, Math.ceil(result.weeksToGoal));
                    const x = 50 + (index / maxWeeks) * 530;
                    const minWeight = Math.min(result.currentWeightKg, result.goalWeightKg);
                    const maxWeight = Math.max(result.currentWeightKg, result.goalWeightKg);
                    const range = maxWeight - minWeight || 1;
                    const normalizedWeight = (proj.projectedWeight - minWeight) / range;
                    const y = 210 - normalizedWeight * 150;
                    return `${x},${y}`;
                  })
                  .join(' ')}
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                className="text-ink"
              />

              {/* Axis labels */}
              <text x="25" y="130" className="text-xs fill-current text-ink">
                Weight ({unitLabel})
              </text>
              <text x="300" y="240" className="text-xs fill-current text-ink" textAnchor="middle">
                Weeks
              </text>
            </svg>
          </div>
          <p className="mt-2 text-sm">
            Actual results may vary due to metabolic adaptation and adherence.
          </p>
        </FactGroup>
      )}

      <FactBullets
        title="Tips for Success"
        items={result.goalType === 'gain' ? [...TIPS, GAIN_TIP] : TIPS}
      />
    </div>
  );
}
