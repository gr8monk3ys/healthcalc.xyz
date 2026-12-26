/**
 * GLP-1 / Semaglutide Calorie & Protein Calculator
 *
 * Calculates adjusted calorie needs, protein targets, and macro distribution
 * for users on GLP-1 receptor agonist medications.
 *
 * Scientific References:
 * - Mozaffarian et al. (2025), joint advisory on nutrition during GLP-1 therapy:
 *   protein 1.2-1.6 g/kg a day or 80-120 g a day; calorie reductions of 16-39%
 *   https://pmc.ncbi.nlm.nih.gov/articles/PMC12125019/
 * - Mifflin-St Jeor (1990): BMR estimation formula
 *
 * Formula:
 * BMR (Mifflin-St Jeor):
 *   Male: 10 * weight(kg) + 6.25 * height(cm) - 5 * age + 5
 *   Female: 10 * weight(kg) + 6.25 * height(cm) - 5 * age - 161
 * TDEE = BMR * activity_multiplier
 * Adjusted Calories = TDEE * (1 - appetite_reduction_factor), or TDEE for maintenance.
 * The appetite reduction factors are assumptions.
 */

import { calculateBMR as calculateMifflinBMR } from './tdee';
import { GLP1FormValues, GLP1Result } from '@/types/glp1Calculator';
import {
  MEDICATION_INFO,
  ACTIVITY_MULTIPLIERS,
  PROTEIN_TARGETS,
  MAX_PROTEIN_GRAMS,
  MINIMUM_CALORIES,
  FIBER_RANGE,
  NUTRIENT_PRIORITIES,
  GLP1_WARNINGS,
} from '@/constants/glp1Calculator';

/**
 * Calculate BMR using Mifflin-St Jeor equation
 */
export function calculateBMR(
  weightKg: number,
  heightCm: number,
  age: number,
  gender: 'male' | 'female'
): number {
  if (weightKg <= 0) throw new Error('Weight must be greater than 0');
  if (heightCm <= 0) throw new Error('Height must be greater than 0');
  if (age <= 0) throw new Error('Age must be greater than 0');

  return calculateMifflinBMR(gender, age, weightKg, heightCm);
}

/**
 * Process full GLP-1 calculator computation
 */
export function processGLP1Calculation(values: GLP1FormValues): GLP1Result {
  const { weight, height, age, gender, medication, activityLevel, goal } = values;

  if (weight <= 0) throw new Error('Weight must be greater than 0');
  if (height <= 0) throw new Error('Height must be greater than 0');
  if (age <= 0 || age > 120) throw new Error('Age must be between 1 and 120');

  // Step 1: Calculate BMR
  const bmr = calculateBMR(weight, height, age, gender);

  // Step 2: Calculate TDEE
  const activityMultiplier = ACTIVITY_MULTIPLIERS[activityLevel];
  const tdee = bmr * activityMultiplier;

  // Step 3: Apply medication-specific appetite reduction. The low-intake floor never
  // lifts the target above maintenance calories.
  const minCal = MINIMUM_CALORIES[gender];
  const reducedCalories = tdee * (1 - MEDICATION_INFO[medication].appetiteReduction);
  const adjustedCalories = Math.round(
    goal === 'maintenance' ? tdee : Math.max(reducedCalories, Math.min(minCal, tdee))
  );

  // Step 4: Warn about low intake
  const warnings: string[] = [];
  if (adjustedCalories <= minCal) {
    warnings.push(GLP1_WARNINGS.lowCalorie);
  }

  // Step 5: Calculate protein targets
  const proteinTargets = PROTEIN_TARGETS[goal];
  const proteinMinGrams = Math.min(MAX_PROTEIN_GRAMS, Math.round(weight * proteinTargets.min));
  const proteinMaxGrams = Math.min(MAX_PROTEIN_GRAMS, Math.round(weight * proteinTargets.max));
  const proteinGrams = Math.round((proteinMinGrams + proteinMaxGrams) / 2);
  const proteinCalories = proteinGrams * 4;
  const proteinPercentage = Math.round((proteinCalories / adjustedCalories) * 100);

  // Step 6: Calculate fat (25-30% of calories)
  const fatPercentage = goal === 'weight-loss' ? 0.25 : 0.3;
  const fatCalories = Math.round(adjustedCalories * fatPercentage);
  const fatGrams = Math.round(fatCalories / 9);

  // Step 7: Calculate carbs (remainder)
  const carbCalories = adjustedCalories - proteinCalories - fatCalories;
  const carbGrams = Math.max(0, Math.round(carbCalories / 4));

  // Step 8: Hydration (0.033 L per kg body weight, minimum 2L)
  const hydrationLiters = Math.max(2, Math.round(weight * 0.033 * 10) / 10);

  // Step 9: Expected weight loss in 30 days, at 7700 kcal per kg of fat
  const dailyDeficit = Math.round(tdee) - adjustedCalories;
  const expectedMonthlyWeightLoss = Math.round(((dailyDeficit * 30) / 7700) * 10) / 10;

  // Step 10: Add standard warnings
  warnings.push(GLP1_WARNINGS.highProtein);
  warnings.push(GLP1_WARNINGS.exercise);
  warnings.push(GLP1_WARNINGS.hydration);
  warnings.push(GLP1_WARNINGS.medical);

  return {
    adjustedCalories,
    proteinMinGrams,
    proteinMaxGrams,
    proteinPercentage,
    fatGrams,
    carbGrams,
    fiberMinGrams: FIBER_RANGE.min,
    hydrationLiters,
    expectedMonthlyWeightLoss,
    nutrientPriorities: [...NUTRIENT_PRIORITIES],
    warnings,
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
  };
}
