/**
 * Calorie Deficit Result Display Component
 */

import React from 'react';
import { FactBullets, FactGroup, FactRow } from '@/components/ui/Facts';
import { CalorieDeficitResult } from '@/types/calorieDeficit';
import { formatTargetDate, getDeficitSafetyMessage } from '@/app/api/calorieDeficit';
import NextSteps from '@/components/calculators/NextSteps';
import ReviewedBy from '@/components/ReviewedBy';
import { EDITORIAL_TEAM } from '@/constants/reviewers';
import { formatNumber } from '@/utils/formatNumber';

const DEFICIT_LEVEL_LABELS: Record<CalorieDeficitResult['deficitLevel'], string> = {
  mild: 'Mild (Slow & Steady)',
  moderate: 'Moderate (Balanced)',
  aggressive: 'Aggressive (Fast Results)',
};

interface CalorieDeficitResultDisplayProps {
  result: CalorieDeficitResult;
  weightUnit: 'kg' | 'lb';
}

export default function CalorieDeficitResultDisplay({
  result,
  weightUnit,
}: CalorieDeficitResultDisplayProps) {
  // Convert weights if needed
  const displayGoalWeight =
    weightUnit === 'kg' ? result.goalWeightKg : result.goalWeightKg * 2.20462;
  const displayWeightToLose =
    weightUnit === 'kg' ? result.weightToLose : result.weightToLose * 2.20462;
  const displayWeeklyLoss =
    weightUnit === 'kg' ? result.weeklyWeightLoss : result.weeklyWeightLoss * 2.20462;

  const unitLabel = weightUnit === 'kg' ? 'kg' : 'lbs';

  return (
    <div className="space-y-6">
      <div className="neumorph p-6">
        <h2>Your Weight Loss Timeline</h2>

        <FactRow
          figure
          label="Weeks"
          note={`about ${result.estimatedDays} days`}
          value={result.estimatedWeeks}
        />
        <FactRow label="Estimated Target Date" value={formatTargetDate(result.targetDate)} />
        <FactRow label="Weekly Loss" value={`${formatNumber(displayWeeklyLoss, 2)} ${unitLabel}`} />
        <FactRow
          label="Goal Weight"
          note={`Total to lose: ${formatNumber(displayWeightToLose, 1)} ${unitLabel}`}
          value={`${formatNumber(displayGoalWeight, 1)} ${unitLabel}`}
        />
        <FactRow
          label="Daily Calorie Target"
          note={`${result.dailyDeficit} calorie deficit`}
          value={`${result.dailyCalorieTarget} calories`}
        />
        <FactRow
          label="Current TDEE"
          note="Your daily energy expenditure"
          value={`${result.tdee} calories`}
        />
        <FactRow
          label="Basal Metabolic Rate"
          note="Calories burned at rest"
          value={`${formatNumber(result.bmr, 0)} calories`}
        />

        <FactBullets title="Important Considerations" items={result.warnings} />

        <FactGroup title={`Deficit Level: ${DEFICIT_LEVEL_LABELS[result.deficitLevel]}`}>
          <p>{getDeficitSafetyMessage(result.deficitLevel)}</p>
        </FactGroup>

        <FactGroup title="Nutritional Recommendations">
          <FactRow
            label="Daily Protein"
            note="Essential for preserving muscle"
            value={`${result.recommendations.proteinGrams}g`}
          />
          <FactRow
            label="Daily Water"
            note="Supports metabolism"
            value={`${result.recommendations.waterLiters}L`}
          />
          <FactRow
            label="Minimum Calories"
            note="Don’t go below this"
            value={result.recommendations.minCalories}
          />
        </FactGroup>

        {result.weeklyProjections.length > 1 && (
          <FactGroup title="Weight Loss Projection">
            <div className="relative h-64">
              <svg
                role="img"
                aria-label={`Projected weight loss of ${formatNumber(displayWeightToLose, 1)} ${unitLabel} over about ${result.estimatedWeeks} weeks, about ${formatNumber(displayWeeklyLoss, 1)} ${unitLabel} per week.`}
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

                {/* Weight loss line */}
                <polyline
                  points={result.weeklyProjections
                    .slice(0, Math.min(26, result.estimatedWeeks + 1)) // Show up to 26 weeks
                    .map((proj, index) => {
                      const x = 50 + (index / Math.min(26, result.estimatedWeeks)) * 530;
                      const y = 210 - (proj.cumulativeWeightLoss / result.weightToLose) * 150;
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
                  Weight Loss ({unitLabel})
                </text>
                <text x="300" y="240" className="text-xs fill-current text-ink" textAnchor="middle">
                  Weeks
                </text>
              </svg>
            </div>
            <p className="mt-2 text-sm">
              Weight loss naturally slows over time due to metabolic adaptation.
            </p>
          </FactGroup>
        )}

        <FactBullets
          title="Tips for Success"
          items={[
            'Track your calories consistently for best results',
            'Weigh yourself weekly at the same time for accurate progress tracking',
            'Prioritize protein to preserve muscle mass during weight loss',
            'Include strength training to maintain lean body mass',
            `Adjust your calorie target as you lose weight (recalculate every 5-10 ${unitLabel})`,
          ]}
        />
      </div>

      <NextSteps
        insight={`With a daily target of ${result.dailyCalorieTarget} calories and a ${result.dailyDeficit}-calorie deficit, you are on track to reach your goal in about ${result.estimatedWeeks} weeks. These tools will help you execute your plan.`}
        steps={[
          {
            label: 'Macro Calculator',
            description: 'Split your calorie target into protein, carbs, and fat',
            href: '/macro',
            highlight: true,
          },
          {
            label: 'Maximum Fat Loss',
            description: 'Check that your deficit is safe for your body composition',
            href: '/maximum-fat-loss',
          },
          {
            label: 'Weight Management',
            description: 'Track your progress and adjust your plan over time',
            href: '/weight-management',
          },
        ]}
      />

      <ReviewedBy reviewer={EDITORIAL_TEAM} lastReviewed="2026-02-01" />
    </div>
  );
}
