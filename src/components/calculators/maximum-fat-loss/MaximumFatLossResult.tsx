/**
 * Maximum Fat Loss Result Display Component
 */

import React from 'react';
import { FactBullets, FactGroup, FactRow } from '@/components/ui/Facts';
import { MaximumFatLossResult } from '@/types/maximumFatLoss';
import { formatBodyFatWithContext } from '@/app/api/maximumFatLoss';
import { formatNumber } from '@/utils/formatNumber';

interface MaximumFatLossResultDisplayProps {
  result: MaximumFatLossResult;
  weightUnit: 'kg' | 'lb';
  gender: 'male' | 'female';
}

export default function MaximumFatLossResultDisplay({
  result,
  weightUnit,
  gender,
}: MaximumFatLossResultDisplayProps) {
  const displayWeight =
    weightUnit === 'kg' ? result.currentWeightKg : result.currentWeightKg * 2.20462;
  const displayFatMass = weightUnit === 'kg' ? result.fatMassKg : result.fatMassLbs;
  const displayLeanMass = weightUnit === 'kg' ? result.leanMassKg : result.leanMassLbs;
  const displayWeeklyLoss =
    weightUnit === 'kg' ? result.expectedWeeklyFatLoss : result.expectedWeeklyFatLossLbs;
  const unitLabel = weightUnit === 'kg' ? 'kg' : 'lbs';

  return (
    <div className="neumorph p-6">
      <h2>Your Maximum Fat Loss Plan</h2>

      <FactRow figure label="Calories" note="per day" value={result.minimumCalories} />
      <FactRow label="Maximum Deficit" value={`${result.maximumDeficit} cal/day`} />
      <FactRow label="Expected Fat Loss" value={`${displayWeeklyLoss} ${unitLabel}/week`} />
      <FactRow
        label="Current Weight"
        note={formatBodyFatWithContext(result.bodyFatPercentage, gender)}
        value={`${formatNumber(displayWeight, 1)} ${unitLabel}`}
      />
      <FactRow label="Fat Mass" value={`${formatNumber(displayFatMass, 1)} ${unitLabel}`} />
      <FactRow label="Lean Mass" value={`${formatNumber(displayLeanMass, 1)} ${unitLabel}`} />
      <FactRow
        label="Current TDEE"
        note="Daily energy expenditure"
        value={`${result.tdee} calories`}
      />
      <FactRow
        label="Basal Metabolic Rate"
        note="Calories burned at rest"
        value={`${formatNumber(result.bmr, 0)} calories`}
      />

      <FactBullets title="Important Notes" items={result.warnings} />

      <FactGroup title="Protein Requirements for Muscle Preservation">
        <FactRow label="Minimum" value={`${result.recommendations.minimumProtein}g`} />
        <FactRow
          label="Optimal"
          note={`${formatNumber(
            result.recommendations.optimalProtein / result.leanMassKg,
            1
          )}g per kg lean mass`}
          value={`${result.recommendations.optimalProtein}g`}
        />
      </FactGroup>

      <FactGroup title="Recovery & Training">
        <FactRow
          label="Strength Training per Week"
          value={`${result.recommendations.strengthTrainingDays}x`}
        />
        <FactRow label="Sleep Nightly" value={`${result.recommendations.sleepHours}h`} />
        <FactRow label="Water Daily" value={`${result.recommendations.waterLiters}L`} />
      </FactGroup>

      {result.projections.length > 1 && (
        <FactGroup title="12-Week Projection">
          <p className="mb-3">
            Your maximum deficit decreases as you lose fat. The projection shows how your calorie
            target adjusts over time.
          </p>
          <div className="overflow-x-auto">
            <table className="facts-table tabular-nums">
              <thead>
                <tr>
                  <th>Week</th>
                  <th>Weight ({unitLabel})</th>
                  <th>Body Fat %</th>
                  <th>Max Deficit</th>
                </tr>
              </thead>
              <tbody>
                {result.projections.map(proj => (
                  <tr key={proj.weeks}>
                    <td>{proj.weeks}</td>
                    <td>
                      {weightUnit === 'kg'
                        ? formatNumber(proj.projectedWeightKg, 1)
                        : formatNumber(proj.projectedWeightKg * 2.20462, 1)}
                    </td>
                    <td>{formatNumber(proj.projectedBodyFatPercentage, 1)}%</td>
                    <td>{proj.adjustedDeficit} cal</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FactGroup>
      )}

      <FactBullets
        title="Critical Success Factors"
        items={[
          'Hit your protein target EVERY day. This is non-negotiable for muscle preservation',
          'Strength train 3x/week with progressive overload',
          `Recalculate every 5-${unitLabel === 'kg' ? '7' : '10-15'} ${unitLabel} of fat loss`,
          'Track your lifts. If strength drops significantly, reduce your deficit',
          'Get 7-9 hours of quality sleep for optimal recovery and fat loss',
        ]}
      />
    </div>
  );
}
