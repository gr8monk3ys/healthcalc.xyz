/**
 * Types for GLP-1 / Semaglutide Calorie & Protein Calculator
 *
 * Scientific References:
 * - Mozaffarian et al. (2025): joint advisory on nutrition during GLP-1 therapy
 */

import { Gender, ActivityLevel } from './common';

export type GLP1Medication = 'semaglutide' | 'tirzepatide' | 'liraglutide';
export type GLP1Goal = 'weight-loss' | 'maintenance' | 'muscle-preservation';

export interface GLP1FormValues {
  weight: number; // kg
  height: number; // cm
  age: number;
  gender: Gender;
  medication: GLP1Medication;
  activityLevel: ActivityLevel;
  goal: GLP1Goal;
  currentCalories?: number;
}

export interface GLP1Result {
  adjustedCalories: number;
  proteinMinGrams: number;
  proteinMaxGrams: number;
  proteinPercentage: number;
  fatGrams: number;
  carbGrams: number;
  fiberMinGrams: number;
  hydrationLiters: number;
  expectedMonthlyWeightLoss: number; // kg in 30 days, 0 for maintenance
  nutrientPriorities: string[];
  warnings: string[];
  bmr: number;
  tdee: number;
}
