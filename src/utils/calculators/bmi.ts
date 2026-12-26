// Rule: Move calculation logic from /app/api to /utils/calculators for better organization

/**
 * BMI (Body Mass Index) Calculator
 *
 * Scientific References:
 * - WHO BMI Classification: https://www.who.int/health-topics/obesity
 * - CDC Growth Charts: https://www.cdc.gov/growthcharts/
 * - Keys et al. (1972): Indices of relative weight and obesity. Journal of Chronic Diseases
 * - BMI Formula: Quetelet Index (1832)
 *
 * Formula: BMI = weight(kg) / height(m)²
 *
 * Adult Categories (WHO):
 * - Underweight: BMI < 18.5
 * - Normal weight: BMI 18.5-24.9
 * - Overweight: BMI 25-29.9
 * - Obese: BMI ≥ 30
 *
 * Children (2 to 19 years): percentile for age and sex on the CDC 2000 growth
 * charts, and the CDC 2022 extended charts from the 95th percentile up.
 */

import { BMIFormValues, BMIResult } from '@/types/bmi';
import type { Gender } from '@/types/common';
import { BMI_CATEGORIES, BMI_PERCENTILE_CATEGORIES } from '@/constants/bmi';
import { CDC_BMI_FOR_AGE } from '@/constants/cdcBmiForAge';
import { normalCdf } from '@/utils/metricPercentiles';

/**
 * Calculates BMI (Body Mass Index) based on height and weight
 * @param heightCm Height in centimeters
 * @param weightKg Weight in kilograms
 * @returns BMI value
 */
export function calculateBMI(heightCm: number, weightKg: number): number {
  // Rule: Implement proper error handling and validation in calculation functions
  if (heightCm <= 0) {
    throw new Error('Height must be greater than 0');
  }

  if (weightKg <= 0) {
    throw new Error('Weight must be greater than 0');
  }

  // BMI formula: weight (kg) / (height (m))^2
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

/**
 * Gets BMI category based on BMI value for adults
 * @param bmi BMI value
 * @returns Category object with name and color
 */
export function getBMICategory(bmi: number): { name: string; color: string } {
  // Rule: Implement proper error handling and validation in calculation functions
  if (bmi <= 0) {
    throw new Error('BMI must be greater than 0');
  }

  const category = BMI_CATEGORIES.find(
    cat => bmi >= cat.range.min && (cat.range.max === undefined || bmi < cat.range.max)
  );

  if (!category) {
    return { name: 'Unknown', color: '#6B7280' }; // gray
  }

  return { name: category.name, color: category.color };
}

/**
 * Gets BMI percentile category for children
 * @param percentile BMI percentile value
 * @returns Category object with name and color
 */
export function getBMIPercentileCategory(percentile: number): { name: string; color: string } {
  // Rule: Implement proper error handling and validation in calculation functions
  if (percentile < 0 || percentile > 100) {
    throw new Error('Percentile must be between 0 and 100');
  }

  const category = BMI_PERCENTILE_CATEGORIES.find(
    cat =>
      percentile >= cat.range.min && (cat.range.max === undefined || percentile < cat.range.max)
  );

  if (!category) {
    return { name: 'Unknown', color: '#6B7280' }; // gray
  }

  return { name: category.name, color: category.color };
}

/**
 * Calculates healthy weight range for a given height
 * @param heightCm Height in centimeters
 * @returns Object with min and max weight in kg
 */
export function calculateHealthyWeightRange(heightCm: number): { min: number; max: number } {
  // Rule: Implement proper error handling and validation in calculation functions
  if (heightCm <= 0) {
    throw new Error('Height must be greater than 0');
  }

  const heightM = heightCm / 100;
  const minWeight = 18.5 * heightM * heightM; // Lower bound of normal BMI
  const maxWeight = 24.9 * heightM * heightM; // Upper bound of normal BMI

  return {
    min: Math.round(minWeight * 10) / 10, // Round to 1 decimal place
    max: Math.round(maxWeight * 10) / 10, // Round to 1 decimal place
  };
}

/** Standard normal z-scores of the percentiles that divide the child categories. */
const Z_5TH = -1.6448536;
const Z_85TH = 1.0364334;
const Z_95TH = 1.6448536;

/** L, M and S for an exact age, interpolated between months as CDC's own program does. */
function lmsForAge(age: number, gender: Gender): { L: number; M: number; S: number } {
  if (!(age >= 2 && age <= 20)) {
    throw new Error('Age must be between 2 and 20 for percentile calculation');
  }

  const months = age * 12;
  const rows = CDC_BMI_FOR_AGE[gender];
  const above = rows.find(([month]) => month >= months) ?? rows[rows.length - 1]!;
  const below = rows[rows.indexOf(above) - 1] ?? above;
  const share = above === below ? 0 : (months - below[0]) / (above[0] - below[0]);
  const at = (column: 1 | 2 | 3) => below[column] + share * (above[column] - below[column]);

  return { L: at(1), M: at(2), S: at(3) };
}

/** The BMI at a z-score, for a child of this age and sex. */
function childBMIAtZ(z: number, age: number, gender: Gender): number {
  const { L, M, S } = lmsForAge(age, gender);
  return M * (1 + L * S * z) ** (1 / L);
}

/**
 * BMI-for-age percentile on the CDC growth charts
 * @param bmi BMI value
 * @param age Age in years; include the months as a fraction (10 years 6 months is 10.5)
 * @param gender 'male' or 'female'
 * @returns Percentile (0-100), not rounded
 */
export function calculateBMIPercentile(bmi: number, age: number, gender: Gender): number {
  if (bmi <= 0) {
    throw new Error('BMI must be greater than 0');
  }

  const { L, M, S } = lmsForAge(age, gender);
  const bmi95 = childBMIAtZ(Z_95TH, age, gender);

  if (bmi < bmi95) {
    return normalCdf(((bmi / M) ** L - 1) / (L * S)) * 100;
  }

  // The 2000 charts don't hold above the 95th percentile. The 2022 extension
  // spreads those children over a half-normal curve with this deviation.
  const sigma =
    gender === 'male'
      ? 0.3728 + 0.5196 * age - 0.0091 * age ** 2
      : 0.8334 + 0.3712 * age - 0.0011 * age ** 2;

  return Math.max(95, 90 + 10 * normalCdf((bmi - bmi95) / sigma));
}

/**
 * Weights from the 5th up to the 85th BMI-for-age percentile
 * @param heightCm Height in centimeters
 * @param age Age in years, months as a fraction
 * @param gender 'male' or 'female'
 * @returns Object with min and max weight in kg, rounded inwards to stay in range
 */
export function calculateChildHealthyWeightRange(
  heightCm: number,
  age: number,
  gender: Gender
): { min: number; max: number } {
  if (heightCm <= 0) {
    throw new Error('Height must be greater than 0');
  }

  const heightM2 = (heightCm / 100) ** 2;

  return {
    min: Math.ceil(childBMIAtZ(Z_5TH, age, gender) * heightM2 * 10) / 10,
    max: Math.floor(childBMIAtZ(Z_85TH, age, gender) * heightM2 * 10) / 10,
  };
}

/** Whole percentile to show. Rounds down, so it never contradicts the category. */
export function toDisplayPercentile(percentile: number): number {
  return Math.max(1, Math.floor(percentile));
}

/**
 * Process BMI calculation based on form values
 * @param values Form values
 * @returns BMI result object
 */
export function processBMICalculation(values: BMIFormValues): BMIResult {
  // Rule: Implement proper error handling and validation in calculation functions
  if (!values) {
    throw new Error('Form values are required');
  }

  // Convert height to cm if needed
  const heightCm =
    values.heightUnit === 'cm' ? values.heightCm : values.heightFt * 30.48 + values.heightIn * 2.54;

  // Convert weight to kg if needed
  const weightKg = values.weightUnit === 'kg' ? values.weightKg : values.weightLb * 0.453592;

  // Calculate BMI
  const bmi = calculateBMI(heightCm, weightKg);

  // For adults
  if (values.category === 'adult') {
    const { name: category, color } = getBMICategory(bmi);

    return {
      bmi: Math.round(bmi * 10) / 10, // Round to 1 decimal place
      category,
      color,
      healthyWeightRange: calculateHealthyWeightRange(heightCm),
    };
  }
  // For children
  else {
    const percentile = calculateBMIPercentile(bmi, values.age, values.gender);
    const { name: category, color } = getBMIPercentileCategory(percentile);

    return {
      bmi: Math.round(bmi * 10) / 10, // Round to 1 decimal place
      category,
      color,
      healthyWeightRange: calculateChildHealthyWeightRange(heightCm, values.age, values.gender),
      percentile: toDisplayPercentile(percentile),
    };
  }
}
