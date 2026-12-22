'use client';

import React from 'react';
import { MacroResult as MacroResultType } from '@/types/macro';

interface MacroResultProps {
  result: MacroResultType;
}

/**
 * Displays the calculated macronutrient results
 * Shows protein, carbs, fat in grams and percentages with visual breakdown
 */
const MacroResult: React.FC<MacroResultProps> = ({ result }) => {
  const { protein, carbs, fat, targetCalories, bmr, tdee, goal, perMeal } = result;

  /**
   * Gets the display name for the goal
   */
  const getGoalLabel = (): string => {
    switch (goal) {
      case 'weight_loss':
        return 'Weight Loss';
      case 'maintenance':
        return 'Maintenance';
      case 'muscle_gain':
        return 'Muscle Gain';
      case 'custom':
        return 'Custom';
      default:
        return 'Maintenance';
    }
  };

  const macros = [
    { label: 'Protein', bar: 'bg-ink text-[var(--paper)]', ...protein },
    { label: 'Carbs', bar: 'bg-[var(--paper-2)] text-ink', ...carbs },
    { label: 'Fat', bar: 'bg-[var(--paper)] text-ink', ...fat },
  ];

  return (
    <div
      id="macro-result"
      className="neumorph p-6 rounded-lg animate-fade-in"
      tabIndex={-1}
      aria-live="polite"
      role="region"
      aria-label="Your Macro Results"
    >
      <h2>Your Macro Results</h2>

      <div className="facts-row facts-row--figure">
        <span>Target Calories</span>
        <span>{targetCalories}</span>
      </div>
      <div className="facts-row">
        <span>Goal</span>
        <span>{getGoalLabel()}</span>
      </div>

      <div className="mb-3 mt-3 flex h-9 border border-ink text-xs font-bold" aria-hidden="true">
        {macros.map(macro => (
          <div
            key={macro.label}
            className={`flex min-w-0 items-center overflow-hidden whitespace-nowrap border-l border-ink px-2 first:border-l-0 ${macro.bar}`}
            style={{ width: `${macro.percentage}%` }}
          >
            {macro.label}
          </div>
        ))}
      </div>

      <table className="facts-table border-t-4 border-ink tabular-nums">
        <caption className="sr-only">Daily Macro Targets</caption>
        <thead className="text-sm">
          <tr>
            <th scope="col" className="py-1.5 text-left font-bold">
              Per day
            </th>
            <th scope="col" className="py-1.5 text-right font-bold">
              Grams
            </th>
            <th scope="col" className="py-1.5 text-right font-bold">
              Calories
            </th>
            <th scope="col" className="py-1.5 text-right font-bold">
              Share
            </th>
          </tr>
        </thead>
        <tbody>
          {macros.map(macro => (
            <tr key={macro.label} className="border-t border-ink">
              <th scope="row" className="py-2 text-left font-extrabold">
                {macro.label}
              </th>
              <td className="py-2 text-right text-xl font-black">{macro.grams}g</td>
              <td className="py-2 text-right">{macro.calories}</td>
              <td className="py-2 text-right">{macro.percentage}%</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 className="mt-6 border-t-4 border-ink pt-2">Per Meal (3 meals/day)</h3>
      <dl className="mt-2">
        {[
          ['Calories', perMeal.calories],
          ['Protein', `${perMeal.protein}g`],
          ['Carbs', `${perMeal.carbs}g`],
          ['Fat', `${perMeal.fat}g`],
        ].map(([label, value]) => (
          <div key={label} className="facts-row">
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-6 border-t-4 border-ink pt-2">What You Burn</h3>
      <dl className="mb-6 mt-2">
        <div className="facts-row">
          <dt>At rest (BMR)</dt>
          <dd>{bmr} calories/day</dd>
        </div>
        <div className="facts-row">
          <dt>In total (TDEE)</dt>
          <dd>{tdee} calories/day</dd>
        </div>
      </dl>

      {/* Tips Section */}
      <div>
        <h3 className="mb-2 border-t-4 border-ink pt-2">Tips for Hitting Your Macros</h3>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong>Protein:</strong> Include a protein source at every meal - chicken, fish, eggs,
            tofu, or legumes.
          </li>
          <li>
            <strong>Carbs:</strong> Choose complex carbs like whole grains, fruits, and vegetables
            for sustained energy.
          </li>
          <li>
            <strong>Fat:</strong> Focus on healthy fats from avocados, nuts, olive oil, and fatty
            fish.
          </li>
          <li>Track your food intake with an app to ensure you are hitting your targets.</li>
        </ul>

        <p className="facts-note mt-6">
          Note: These calculations are estimates based on standard formulas. Individual needs may
          vary. Adjust based on your progress and consult a healthcare professional for personalized
          advice.
        </p>
      </div>
    </div>
  );
};

export default MacroResult;
