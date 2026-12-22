import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import A1CResultDisplay from './diabetesRisk/A1CResult';
import KetoResultDisplay from './ketoCalculator/KetoResult';
import MaximumFatLossResultDisplay from './maximum-fat-loss/MaximumFatLossResult';

/** The row for a label, so a value is checked next to its own name. */
function row(label: string): HTMLElement {
  return screen.getByText(label, { exact: false, selector: '.facts-row > span:first-child' })
    .parentElement as HTMLElement;
}

describe('results printed as label rows', () => {
  it('prints keto macros beside their own names, with the warnings', () => {
    render(
      <KetoResultDisplay
        ketoType="standard"
        result={{
          bmr: 1600,
          tdee: 2200,
          dailyCalories: 1760,
          fatGrams: 137,
          proteinGrams: 110,
          netCarbGrams: 22,
          fatCalories: 1232,
          proteinCalories: 440,
          netCarbCalories: 88,
          fatPercentage: 70,
          proteinPercentage: 25,
          netCarbPercentage: 5,
          fiberTarget: 25,
          warnings: ['Talk to a doctor first'],
          recommendation: 'Eat whole foods.',
        }}
      />
    );
    expect(within(row('Daily Calories')).getByText('1760')).toBeInTheDocument();
    expect(within(row('Fat')).getByText('137g')).toBeInTheDocument();
    expect(within(row('Net Carbs')).getByText('22g')).toBeInTheDocument();
    expect(screen.getByText('Talk to a doctor first')).toBeInTheDocument();
  });

  it('marks the A1C category in the result and in the reference ranges', () => {
    render(
      <A1CResultDisplay
        result={{
          a1cPercentage: 6,
          estimatedAverageGlucose: { mgdl: 126, mmol: 7 },
          category: 'Prediabetes',
          interpretation: 'In the prediabetes range.',
        }}
      />
    );
    expect(within(row('Average Glucose')).getByText('126')).toBeInTheDocument();
    const marks = screen.getAllByText('Prediabetes');
    expect(marks).toHaveLength(2);
    marks.forEach(mark => expect(mark).toHaveClass('facts-mark'));
    expect(screen.getByText('Normal')).not.toHaveClass('facts-mark');
  });

  it('leaves the notes group out when a plan has no warnings', () => {
    render(
      <MaximumFatLossResultDisplay
        gender="male"
        weightUnit="kg"
        result={
          {
            currentWeightKg: 90,
            fatMassKg: 22,
            leanMassKg: 68,
            fatMassLbs: 48,
            leanMassLbs: 150,
            bodyFatPercentage: 24,
            bmr: 1800,
            tdee: 2600,
            maximumDeficit: 900,
            minimumCalories: 1700,
            expectedWeeklyFatLoss: 0.8,
            expectedWeeklyFatLossLbs: 1.8,
            projections: [],
            warnings: [],
            recommendations: {
              minimumProtein: 120,
              optimalProtein: 150,
              strengthTrainingDays: 3,
              sleepHours: 8,
              waterLiters: 3,
            },
          } as never
        }
      />
    );
    expect(within(row('Calories')).getByText('1700')).toBeInTheDocument();
    expect(screen.queryByText('Important Notes')).not.toBeInTheDocument();
  });
});
