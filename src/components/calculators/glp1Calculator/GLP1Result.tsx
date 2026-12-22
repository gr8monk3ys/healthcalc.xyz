'use client';

import React from 'react';
import { GLP1Result, GLP1Medication, GLP1Goal } from '@/types/glp1Calculator';
import { MEDICATION_LABELS, GOAL_LABELS } from '@/constants/glp1Calculator';

interface GLP1ResultDisplayProps {
  result: GLP1Result;
  medication: GLP1Medication;
  goal: GLP1Goal;
}

const GLP1ResultDisplay: React.FC<GLP1ResultDisplayProps> = ({ result, medication, goal }) => {
  const calorieReduction = result.tdee - result.adjustedCalories;
  const calorieReductionPercent = Math.round((calorieReduction / result.tdee) * 100);

  const proteinCalories = Math.round(((result.proteinMinGrams + result.proteinMaxGrams) / 2) * 4);
  const fatCalories = result.fatGrams * 9;
  const carbCalories = result.carbGrams * 4;

  const monthlyLossMin = Math.round(result.expectedWeightLossPerWeek.min * 4.3 * 10) / 10;
  const monthlyLossMax = Math.round(result.expectedWeightLossPerWeek.max * 4.3 * 10) / 10;

  const macros = [
    {
      label: 'Protein',
      grams: `${result.proteinMinGrams}-${result.proteinMaxGrams}`,
      calories: proteinCalories,
      share: result.proteinPercentage,
    },
    {
      label: 'Fat',
      grams: result.fatGrams,
      calories: fatCalories,
      share: Math.round((fatCalories / result.adjustedCalories) * 100),
    },
    {
      label: 'Carbs',
      grams: result.carbGrams,
      calories: carbCalories,
      share: Math.round((carbCalories / result.adjustedCalories) * 100),
    },
  ];

  return (
    <div id="glp1-result" className="neumorph p-6 rounded-lg animate-fade-in">
      <h2>Your GLP-1 Nutrition Targets</h2>

      <div className="facts-row facts-row--figure">
        <span>
          Adjusted Daily Calories
          <span className="block text-sm font-normal">kcal/day</span>
        </span>
        <span>{result.adjustedCalories}</span>
      </div>
      <div className="facts-row">
        <span>Medication</span>
        <span>{MEDICATION_LABELS[medication]}</span>
      </div>
      <div className="facts-row">
        <span>Goal</span>
        <span>{GOAL_LABELS[goal]}</span>
      </div>
      <div className="facts-row">
        <span>Baseline TDEE</span>
        <span>{result.tdee} kcal</span>
      </div>
      <div className="facts-row">
        <span>Difference from TDEE</span>
        <span className="facts-mark">
          -{calorieReduction} kcal ({calorieReductionPercent}%)
        </span>
      </div>

      <table className="facts-table mt-6 border-t-4 border-ink tabular-nums">
        <caption className="sr-only">Macro Breakdown</caption>
        <thead className="text-sm">
          <tr>
            <th scope="col" className="py-1.5 text-left font-bold">
              Per day
            </th>
            <th scope="col" className="py-1.5 text-right font-bold">
              Grams
            </th>
            <th scope="col" className="py-1.5 text-right font-bold">
              kcal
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
              <td className="py-2 text-right text-lg font-black">{macro.grams}g</td>
              <td className="py-2 text-right">{macro.calories}</td>
              <td className="py-2 text-right">{macro.share}%</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-6 border-t-4 border-ink pt-2">
        <div className="flex items-baseline justify-between gap-4">
          <h3>Daily Hydration Target</h3>
          <p className="shrink-0 text-xl font-black tabular-nums">{result.hydrationLiters}L</p>
        </div>
        <p className="mt-1 text-sm">
          Minimum daily water intake (GLP-1 medications increase dehydration risk)
        </p>
      </div>

      <div className="mt-4 border-t border-ink pt-2">
        <div className="flex items-baseline justify-between gap-4">
          <h3>Expected Monthly Weight Loss</h3>
          <p className="shrink-0 text-xl font-black tabular-nums">
            {monthlyLossMin} - {monthlyLossMax} kg
          </p>
        </div>
        <p className="mt-1 text-sm">
          Based on weekly loss of {result.expectedWeightLossPerWeek.min} -{' '}
          {result.expectedWeightLossPerWeek.max} kg. Individual results vary based on adherence,
          exercise, and metabolic factors.
        </p>
      </div>

      {[
        { title: 'Nutrient Priorities on GLP-1 Therapy', items: result.nutrientPriorities },
        { title: 'Important Notes', items: result.warnings },
      ].map(({ title, items }) =>
        items.length > 0 ? (
          <div key={title} className="mt-6">
            <h3 className="border-t-4 border-ink pt-2">{title}</h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              {items.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null
      )}

      <div className="facts-note mt-6">
        <p>
          <strong>Disclaimer:</strong> This calculator provides general nutrition guidance for
          individuals on GLP-1 receptor agonist therapy. It is not a substitute for medical advice.
          Always consult your prescribing physician or registered dietitian before making
          significant dietary changes while on these medications.
        </p>
      </div>
    </div>
  );
};

export default GLP1ResultDisplay;
