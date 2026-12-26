/**
 * One hand-worked case list per calculator in the catalog.
 *
 * Every `expected` here was worked out on paper from the source named beside
 * it, and `working` shows the steps. None was copied from the function's
 * output. If a case fails, the code is wrong until the source says otherwise:
 * recheck the source, never paste in the new output.
 *
 * `basis` says what the arithmetic rests on:
 * - `published`: the formula, table or cut-offs come from the named source.
 * - `site`: the weights or cut-offs are this site's own, or could not be traced
 *   to a primary source. The arithmetic is checked; the rule is not vouched for.
 *
 * Adding a calculator to the catalog without cases here fails the first test.
 */
import { describe, expect, it } from 'vitest';
import { CALCULATOR_CATALOG } from '@/constants/calculatorCatalog';
import { CALORIES_BURNED_ACTIVITIES } from '@/constants/caloriesBurned';
import type { ActivityLevel } from '@/types/common';
import type { DiabetesRiskFormValues } from '@/types/diabetesRisk';
import type { LifeExpectancyFormValues } from '@/types/lifeExpectancy';
import {
  convertEnergy,
  convertLength,
  convertTemperature,
  convertVolume,
  convertWeight,
} from '@/utils/conversions';
import { defined } from '@/test-utils/defined';
import { calculateABSI, calculateABSIMetrics } from './absi';
import { calculateACFT } from './acftCalculator';
import { calculateAdjustedBodyWeight } from './adjustedBodyWeight';
import { calculateAge } from './age';
import { calculateArmyBodyFat } from './armyBodyFat';
import { calculateBloodPressure } from './bloodPressure';
import { calculateBMI, calculateBMIPercentile, getBMICategory } from './bmi';
import { calculateBMRResult } from './bmr';
import { calculateNavyMethodBodyFat, getBodyFatCategory } from './bodyFat';
import { calculateBodyFatBurn } from './bodyFatBurn';
import { calculateBodyFrameSize } from './bodyFrameSize';
import { calculateBodyRecomposition } from './bodyRecomposition';
import { processBodyShapeCalculation } from './bodyShape';
import { calculateBodySurfaceArea } from './bodySurfaceArea';
import { processCaffeineCalculation } from './caffeineCalculator';
import { calculateCalorieNeeds } from './calorie';
import { calculateCalorieDeficit } from './calorieDeficit';
import { calculateCaloriesBurned } from './caloriesBurned';
import { calculateCaloriesBurnedCycling } from './caloriesBurnedCycling';
import { calculateCaloriesBurnedRunning } from './caloriesBurnedRunning';
import { calculateCaloriesBurnedSwimming } from './caloriesBurnedSwimming';
import { calculateCaloriesBurnedWalking } from './caloriesBurnedWalking';
import { calculateCarbIntake } from './carbIntake';
import { calculateDiabetesRisk, convertA1C } from './diabetesRisk';
import { calculateDueDateByConception } from './dueDateByConception';
import { calculateFatIntake } from './fatIntake';
import { processFFMICalculation } from './ffmi';
import { processGLP1Calculation } from './glp1Calculator';
import { calculateHeartRateZones } from './heartRateZones';
import { calculateIdealWeight } from './idealWeight';
import { processIFCalculation } from './intermittentFasting';
import { calculateKetoMacros } from './ketoCalculator';
import { calculateLeanBodyMass } from './leanBodyMass';
import { calculateLifeExpectancy } from './lifeExpectancy';
import { processMacroCalculation } from './macro';
import { calculateMaxHeartRate } from './maxHeartRate';
import { calculateMaximumFatLoss } from './maximumFatLoss';
import { calculateOneRepMax } from './oneRepMax';
import { calculateOvulation } from './ovulation';
import { calculatePregnancyDueDate } from './pregnancyDueDate';
import { calculatePregnancyWeightGain } from './pregnancyWeightGain';
import { processProteinCalculation } from './protein';
import { calculateRestingHeartRate } from './restingHeartRate';
import { calculateRunningPace } from './runningPace';
import { calculateSleepTimes } from './sleep';
import { calculateStepsToCalories } from './stepsToCalories';
import { calculateStepsToMiles } from './stepsToMiles';
import { calculateSubstanceImpact } from './substanceImpact';
import { calculateTargetHeartRate } from './targetHeartRate';
import { processTDEECalculation } from './tdee';
import { calculateVo2Max } from './vo2Max';
import { calculateWaistToHeightRatio } from './waistToHeightRatio';
import { calculateWaterIntake } from './waterIntake';
import { calculateWeightManagement } from './weightManagement';
import { calculateWHR, calculateWHRWithCategory } from './whr';

interface HandWorkedCase {
  /** The steps, ending in "= expected" or "→ expected". */
  working: string;
  expected: number | string;
  actual: () => number | string;
}

interface HandWorkedCalculator {
  basis: 'published' | 'site';
  source: string;
  cases: HandWorkedCase[];
}

const round = (value: number, places: number) => Number(value.toFixed(places));

/** Mifflin-St Jeor BMR 10×80 + 6.25×180 − 5×30 + 5 = 1780; ×1.55 = 2759 kcal/day. */
const MAN = {
  gender: 'male' as const,
  age: 30,
  heightCm: 180,
  weightKg: 80,
  activityLevel: 'moderately_active' as ActivityLevel,
};
/** Mifflin-St Jeor BMR 10×60 + 6.25×165 − 5×25 − 161 = 1345.25; ×1.2 = 1614.3 kcal/day. */
const WOMAN = {
  gender: 'female' as const,
  age: 25,
  heightCm: 165,
  weightKg: 60,
  activityLevel: 'sedentary' as ActivityLevel,
};

/** The same person in the shape the unit-aware forms submit. */
const asForm = <T extends typeof MAN | typeof WOMAN>(person: T) => ({
  ...person,
  weight: person.weightKg,
  weightUnit: 'kg' as const,
  weightLb: 0,
  heightUnit: 'cm' as const,
  heightFt: 0,
  heightIn: 0,
  useMetric: true,
});

const navy = (waist: number, neck: number, height: number, hips?: number) =>
  calculateNavyMethodBodyFat(hips ? 'female' : 'male', waist, neck, height, hips);

const metOf = (activity: string) =>
  defined(CALORIES_BURNED_ACTIVITIES.find(item => item.value === activity)).met;

const daysFromToday = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
};

const manageWeight = (
  person: typeof MAN | typeof WOMAN,
  goalWeightKg: number,
  goalType: 'lose' | 'gain'
) =>
  calculateWeightManagement({
    ...person,
    goalWeightKg,
    goalType,
    targetDate: daysFromToday(70),
    dietType: 'balanced',
  });

/** Every factor in the life expectancy model that scores zero. */
const NEUTRAL_LIFE: LifeExpectancyFormValues = {
  age: 40,
  gender: 'male',
  bmi: 22,
  smokingStatus: 'never',
  alcoholIntake: 'none',
  exerciseFrequency: 'light',
  dietQuality: 'average',
  sleepHours: 8,
  stressLevel: 'moderate',
  familyHistoryLongevity: false,
  chronicConditions: [],
  socialConnections: 'some',
};

const DIABETES_WOMAN: DiabetesRiskFormValues = {
  age: 45,
  gender: 'female',
  bmi: 27,
  familyHistory: true,
  highBloodPressure: false,
  physicallyActive: false,
  ethnicity: 'standard',
};

const acftPoints = (gender: 'male' | 'female', deadliftWeight: number, twoMileRunTime = 900) => {
  const { eventScores } = calculateACFT({
    gender,
    ageGroup: '22-26',
    standard: 'general',
    deadliftWeight,
    handReleasePushups: 40,
    sprintDragCarryTime: 110,
    plankTime: 180,
    twoMileRunTime,
  });
  const points = (event: string) => defined(eventScores.find(e => e.event === event)).points;
  return { deadlift: points('deadlift'), run: points('twoMileRun') };
};

const drink = (drinksPerWeek: number, yearsOfDrinking: number) =>
  calculateSubstanceImpact({
    mode: 'alcohol',
    age: 40,
    gender: 'male',
    alcohol: { type: 'beer', drinksPerWeek, yearsOfDrinking, avgDrinkCost: 5 },
  });

const HAND_WORKED: Record<string, HandWorkedCalculator> = {
  bmi: {
    basis: 'published',
    source:
      'WHO adult classification: weight ÷ height²; cut-offs 18.5, 25, 30. Children: CDC 2000 BMI-for-age L, M, S, and the 2022 extension above the 95th percentile',
    cases: [
      {
        working: '70 ÷ 1.75² = 70 ÷ 3.0625 = 22.857 → 22.9',
        expected: 22.9,
        actual: () => round(calculateBMI(175, 70), 1),
      },
      {
        working: '73.9 ÷ 2² = 18.475, below 18.5 → Underweight',
        expected: 'Underweight',
        actual: () => getBMICategory(calculateBMI(200, 73.9)).name,
      },
      {
        working: '74 ÷ 2² = 18.5, on the cut-off → Normal',
        expected: 'Normal',
        actual: () => getBMICategory(calculateBMI(200, 74)).name,
      },
      {
        working: '99.9 ÷ 2² = 24.975, below 25 → Normal',
        expected: 'Normal',
        actual: () => getBMICategory(calculateBMI(200, 99.9)).name,
      },
      {
        working: '100 ÷ 2² = 25, on the cut-off → Overweight',
        expected: 'Overweight',
        actual: () => getBMICategory(calculateBMI(200, 100)).name,
      },
      {
        working: '119.9 ÷ 2² = 29.975, below 30 → Overweight',
        expected: 'Overweight',
        actual: () => getBMICategory(calculateBMI(200, 119.9)).name,
      },
      {
        working:
          'Boy, 24 months, L −2.01118, M 16.57503, S 0.0805925. BMI 18: z = ((18 ÷ 16.57503)^−2.01118 − 1) ÷ (−2.01118 × 0.0805925) = (0.84716 − 1) ÷ −0.16209 = 0.943 → 82.7',
        expected: 82.7,
        actual: () => round(calculateBMIPercentile(18, 2, 'male'), 1),
      },
      {
        working:
          'Boy, 24 months, P95 19.338, σ = 0.3728 + 0.5196 × 2 − 0.0091 × 4 = 1.3756. BMI 21: 90 + 10 × Φ((21 − 19.338) ÷ 1.3756) = 90 + 10 × Φ(1.208) = 98.9',
        expected: 98.9,
        actual: () => round(calculateBMIPercentile(21, 2, 'male'), 1),
      },
      {
        working: '120 ÷ 2² = 30, on the cut-off → Obese',
        expected: 'Obese',
        actual: () => getBMICategory(calculateBMI(200, 120)).name,
      },
    ],
  },
  'body-fat': {
    basis: 'published',
    source:
      'Hodgdon & Beckett 1984, NHRC reports 84-11 and 84-29 (centimetres, log10) with Siri 495 ÷ density − 450; American Council on Exercise ranges',
    cases: [
      {
        // The same example as /learn/body-composition-guide.
        working:
          'log(90 − 38) = 1.71600, log(175) = 2.24304; density 1.0324 − 0.32736 + 0.34668 = 1.05172; 495 ÷ 1.05172 − 450 = 20.7',
        expected: 20.7,
        actual: () => round(navy(90, 38, 175), 1),
      },
      {
        working:
          'log(76 + 98 − 33) = 2.14922, log(165) = 2.21748; density 1.29579 − 0.75231 + 0.49006 = 1.03354; 495 ÷ 1.03354 − 450 = 28.9',
        expected: 28.9,
        actual: () => round(navy(76, 33, 165, 98), 1),
      },
      {
        working: 'men: fitness 14–17%, average starts at 18%, so 17.5% → Fitness',
        expected: 'Fitness',
        actual: () => getBodyFatCategory('male', 17.5).name,
      },
      {
        working: 'men: average starts at 18% → Average',
        expected: 'Average',
        actual: () => getBodyFatCategory('male', 18).name,
      },
      {
        working: 'women: average 25–31%, obese starts at 32%, so 31.9% → Average',
        expected: 'Average',
        actual: () => getBodyFatCategory('female', 31.9).name,
      },
      {
        working: 'women: obese starts at 32% → Obese',
        expected: 'Obese',
        actual: () => getBodyFatCategory('female', 32).name,
      },
      {
        working: 'women: 9% is below the lowest range, 10–13% → Below Essential Fat',
        expected: 'Below Essential Fat',
        actual: () => getBodyFatCategory('female', 9).name,
      },
    ],
  },
  'body-frame-size': {
    basis: 'site',
    source:
      'Height ÷ wrist ratio, men 9.6 and 10.4, women 10.1 and 11. Widely reprinted; no primary source found (MedlinePlus uses a height-banded wrist table instead)',
    cases: [
      {
        working: 'man 157 ÷ 15 = 10.467, above 10.4 → Small frame',
        expected: 'Small frame',
        actual: () =>
          calculateBodyFrameSize({ gender: 'male', heightCm: 157, wristCm: 15 }).category,
      },
      {
        working: 'man 155 ÷ 15 = 10.333, between 9.6 and 10.4 → Medium frame',
        expected: 'Medium frame',
        actual: () =>
          calculateBodyFrameSize({ gender: 'male', heightCm: 155, wristCm: 15 }).category,
      },
      {
        working: 'man 143 ÷ 15 = 9.533, below 9.6 → Large frame',
        expected: 'Large frame',
        actual: () =>
          calculateBodyFrameSize({ gender: 'male', heightCm: 143, wristCm: 15 }).category,
      },
      {
        working: 'woman 166 ÷ 15 = 11.067, above 11 → Small frame',
        expected: 'Small frame',
        actual: () =>
          calculateBodyFrameSize({ gender: 'female', heightCm: 166, wristCm: 15 }).category,
      },
      {
        working: 'woman 152 ÷ 15 = 10.133, between 10.1 and 11 → Medium frame',
        expected: 'Medium frame',
        actual: () =>
          calculateBodyFrameSize({ gender: 'female', heightCm: 152, wristCm: 15 }).category,
      },
      {
        working: 'woman 151 ÷ 15 = 10.067, below 10.1 → Large frame',
        expected: 'Large frame',
        actual: () =>
          calculateBodyFrameSize({ gender: 'female', heightCm: 151, wristCm: 15 }).category,
      },
      {
        working: '180 ÷ 17.5 = 10.286 → 10.3',
        expected: 10.3,
        actual: () =>
          calculateBodyFrameSize({ gender: 'male', heightCm: 180, wristCm: 17.5 }).ratio,
      },
    ],
  },
  'army-body-fat': {
    basis: 'published',
    source: 'DoD Instruction 1308.3 circumference equations (inches, log10), Hodgdon & Friedl 1999',
    cases: [
      {
        working:
          'log(34 − 15) = 1.27875, log(70) = 1.84510; 86.01 × 1.27875 − 70.041 × 1.84510 + 36.76 = 109.986 − 129.233 + 36.76 = 17.5',
        expected: 17.5,
        actual: () =>
          calculateArmyBodyFat({ gender: 'male', heightIn: 70, waistIn: 34, neckIn: 15 })
            .bodyFatPercentage,
      },
      {
        working:
          'log(30 + 38 − 13) = 1.74036, log(65) = 1.81291; 163.205 × 1.74036 − 97.684 × 1.81291 − 78.387 = 284.036 − 177.093 − 78.387 = 28.6',
        expected: 28.6,
        actual: () =>
          calculateArmyBodyFat({
            gender: 'female',
            heightIn: 65,
            waistIn: 30,
            neckIn: 13,
            hipIn: 38,
          }).bodyFatPercentage,
      },
    ],
  },
  absi: {
    basis: 'published',
    source:
      'Krakauer & Krakauer 2012, PLoS ONE 7(7):e39504: waist ÷ (BMI^⅔ × √height), metres and kilograms. The age means used for the z-score are the ones in src/constants/absi.ts, not rechecked against Table S1',
    cases: [
      {
        working:
          'BMI 75 ÷ 1.75² = 24.4898, ^⅔ = 8.43316; √1.75 = 1.32288; 0.90 ÷ (8.43316 × 1.32288) = 0.0807',
        expected: 0.0807,
        actual: () => round(calculateABSI(90, 175, 75), 4),
      },
      {
        working: 'man of 35: (0.080674 − 0.0799) ÷ 0.0038 = 0.204, below 0.229 → Average Risk',
        expected: 'Average Risk',
        actual: () => calculateABSIMetrics(90, 175, 75, 35, 'male').riskCategory,
      },
      {
        working:
          'woman of 45: 0.80 ÷ (22.0386^⅔ × √1.65) = 0.079231; (0.079231 − 0.0782) ÷ 0.0041 = 0.251, above 0.229 → High Risk',
        expected: 'High Risk',
        actual: () => calculateABSIMetrics(80, 165, 60, 45, 'female').riskCategory,
      },
    ],
  },
  whr: {
    basis: 'site',
    source:
      'Waist ÷ hip. The four bands are the site’s own. WHO 2008 gives one cut-off, 0.90 for men and 0.85 for women, which the women’s High band matches and the men’s bands do not',
    cases: [
      {
        working: '86 ÷ 100 = 0.86',
        expected: 0.86,
        actual: () => round(calculateWHR(86, 100), 2),
      },
      {
        working: 'woman 84 ÷ 100 = 0.84, below 0.85 → Moderate Risk',
        expected: 'Moderate Risk',
        actual: () => calculateWHRWithCategory(84, 100, 'female').category,
      },
      {
        working: 'woman 85 ÷ 100 = 0.85, on the WHO cut-off → High Risk',
        expected: 'High Risk',
        actual: () => calculateWHRWithCategory(85, 100, 'female').category,
      },
      {
        working: 'man 99 ÷ 100 = 0.99, below 1.0 → Moderate Risk',
        expected: 'Moderate Risk',
        actual: () => calculateWHRWithCategory(99, 100, 'male').category,
      },
      {
        working: 'man 100 ÷ 100 = 1.0 → High Risk',
        expected: 'High Risk',
        actual: () => calculateWHRWithCategory(100, 100, 'male').category,
      },
    ],
  },
  'waist-to-height-ratio': {
    basis: 'published',
    source: 'NICE guideline NG246: 0.4 to 0.49 healthy, 0.5 to 0.59 increased, 0.6 or more high',
    cases: [
      {
        working: '79 ÷ 200 = 0.395, below 0.4 → Below typical range',
        expected: 'Below typical range',
        actual: () => calculateWaistToHeightRatio(79, 200).category,
      },
      {
        working: '80 ÷ 200 = 0.4 → Lower risk range',
        expected: 'Lower risk range',
        actual: () => calculateWaistToHeightRatio(80, 200).category,
      },
      {
        working: '99 ÷ 200 = 0.495, below 0.5 → Lower risk range',
        expected: 'Lower risk range',
        actual: () => calculateWaistToHeightRatio(99, 200).category,
      },
      {
        working: '100 ÷ 200 = 0.5 → Increased risk range',
        expected: 'Increased risk range',
        actual: () => calculateWaistToHeightRatio(100, 200).category,
      },
      {
        working: '119 ÷ 200 = 0.595, below 0.6 → Increased risk range',
        expected: 'Increased risk range',
        actual: () => calculateWaistToHeightRatio(119, 200).category,
      },
      {
        working: '120 ÷ 200 = 0.6 → Higher risk range',
        expected: 'Higher risk range',
        actual: () => calculateWaistToHeightRatio(120, 200).category,
      },
      {
        working: '85 ÷ 170 = 0.5',
        expected: 0.5,
        actual: () => calculateWaistToHeightRatio(85, 170).ratio,
      },
    ],
  },
  'ideal-weight': {
    basis: 'published',
    source: 'Devine 1974, Hamwi 1964, Robinson 1983, Miller 1983: base at 5 ft plus kg per inch',
    cases: [
      {
        working:
          '180 cm is 10.866 in over 5 ft. Devine 74.99, Hamwi 77.34, Robinson 72.65, Miller 71.52; (75.0 + 77.3 + 72.6 + 71.5) ÷ 4 = 74.1',
        expected: 74.1,
        actual: () => calculateIdealWeight(180, 'male').averageKg,
      },
      {
        working:
          'exactly 5 ft leaves the female bases: (45.5 + 45.5 + 49 + 53.1) ÷ 4 = 48.275 → 48.3',
        expected: 48.3,
        actual: () => calculateIdealWeight(152.4, 'female').averageKg,
      },
    ],
  },
  'adjusted-body-weight': {
    basis: 'published',
    source: 'Devine 1974 ideal weight plus 40% of the excess',
    cases: [
      {
        working: '50 + 2.3 × 10.866 = 74.992; 74.992 + 0.4 × (100 − 74.992) = 84.995 → 85',
        expected: 85,
        actual: () =>
          calculateAdjustedBodyWeight({ gender: 'male', heightCm: 180, weightKg: 100 })
            .adjustedBodyWeightKg,
      },
      {
        working: 'exactly 5 ft, 80 kg: 45.5 + 0.4 × (80 − 45.5) = 45.5 + 13.8 = 59.3',
        expected: 59.3,
        actual: () =>
          calculateAdjustedBodyWeight({ gender: 'female', heightCm: 152.4, weightKg: 80 })
            .adjustedBodyWeightKg,
      },
    ],
  },
  'body-surface-area': {
    basis: 'published',
    source: 'Mosteller 1987, NEJM 317:1098: √(cm × kg ÷ 3600)',
    cases: [
      {
        working: '√(180 × 80 ÷ 3600) = √4 = 2',
        expected: 2,
        actual: () => calculateBodySurfaceArea(180, 80).bsa,
      },
      {
        working: '√(170 × 70 ÷ 3600) = √3.30556 = 1.8181 → 1.82',
        expected: 1.82,
        actual: () => calculateBodySurfaceArea(170, 70).bsa,
      },
    ],
  },
  'lean-body-mass': {
    basis: 'published',
    source: 'Boer 1984: men 0.407W + 0.267H − 19.2, women 0.252W + 0.473H − 48.3',
    cases: [
      {
        working: '0.407 × 80 + 0.267 × 180 − 19.2 = 32.56 + 48.06 − 19.2 = 61.42 → 61.4',
        expected: 61.4,
        actual: () => calculateLeanBodyMass(MAN).leanMassKg,
      },
      {
        working: '0.252 × 60 + 0.473 × 165 − 48.3 = 15.12 + 78.045 − 48.3 = 44.865 → 44.9',
        expected: 44.9,
        actual: () => calculateLeanBodyMass(WOMAN).leanMassKg,
      },
      {
        working: 'with 20% body fat: 80 × 0.8 = 64',
        expected: 64,
        actual: () => calculateLeanBodyMass({ ...MAN, bodyFatPercentage: 20 }).leanMassKg,
      },
    ],
  },
  tdee: {
    basis: 'published',
    source: 'Mifflin et al. 1990, Am J Clin Nutr 51:241 × activity factor',
    cases: [
      {
        working: '(800 + 1125 − 150 + 5) × 1.55 = 1780 × 1.55 = 2759',
        expected: 2759,
        actual: () => processTDEECalculation(asForm(MAN)).tdee,
      },
      {
        working: '(600 + 1031.25 − 125 − 161) × 1.2 = 1345.25 × 1.2 = 1614.3 → 1614',
        expected: 1614,
        actual: () => processTDEECalculation(asForm(WOMAN)).tdee,
      },
    ],
  },
  calorie: {
    basis: 'published',
    source: 'Mifflin et al. 1990 × activity factor, minus 500 kcal, never below 1200 kcal',
    cases: [
      {
        working: '2759 − 500 = 2259',
        expected: 2259,
        actual: () => calculateCalorieNeeds(MAN).dailyCalories.moderateLoss,
      },
      {
        working: '1614.3 − 500 = 1114.3, under the floor → 1200',
        expected: 1200,
        actual: () => calculateCalorieNeeds(WOMAN).dailyCalories.moderateLoss,
      },
    ],
  },
  bmr: {
    basis: 'published',
    source: 'Mifflin et al. 1990; Harris & Benedict 1919; Katch-McArdle 370 + 21.6 × lean mass',
    cases: [
      {
        working: 'Mifflin: 10 × 60 + 6.25 × 165 − 5 × 25 − 161 = 1345.25 → 1345',
        expected: 1345,
        actual: () => calculateBMRResult({ ...WOMAN, formulaId: 'mifflin_st_jeor' }).bmr,
      },
      {
        working:
          'Harris-Benedict: 66.5 + 13.75 × 75 + 5.003 × 180 − 6.75 × 30 = 66.5 + 1031.25 + 900.54 − 202.5 = 1795.79 → 1796',
        expected: 1796,
        actual: () =>
          calculateBMRResult({ ...MAN, weightKg: 75, formulaId: 'harris_benedict' }).bmr,
      },
      {
        working: 'Katch-McArdle at 20% fat: 370 + 21.6 × 64 = 370 + 1382.4 = 1752.4 → 1752',
        expected: 1752,
        actual: () =>
          calculateBMRResult({ ...MAN, formulaId: 'katch_mcardle', bodyFatPercentage: 20 }).bmr,
      },
    ],
  },
  'calorie-deficit': {
    basis: 'site',
    source:
      'Mifflin TDEE minus the site’s own 375, 625 or 875 kcal steps; 7700 kcal per kg of fat. The 5% timeline adjustment is not covered here',
    cases: [
      {
        working: '2759 − 625 = 2134',
        expected: 2134,
        actual: () =>
          calculateCalorieDeficit({ ...MAN, goalWeightKg: 75, deficitLevel: 'moderate' })
            .dailyCalorieTarget,
      },
      {
        working: '625 × 7 ÷ 7700 = 4375 ÷ 7700 = 0.5682 → 0.568',
        expected: 0.568,
        actual: () =>
          calculateCalorieDeficit({ ...MAN, goalWeightKg: 75, deficitLevel: 'moderate' })
            .weeklyWeightLoss,
      },
      {
        working: '1614.3 − 375 = 1239.3 → 1239',
        expected: 1239,
        actual: () =>
          calculateCalorieDeficit({ ...WOMAN, goalWeightKg: 50, deficitLevel: 'mild' })
            .dailyCalorieTarget,
      },
    ],
  },
  'weight-management': {
    basis: 'site',
    source:
      'Mifflin TDEE; 7700 kcal per kg lost; floors of 1500 (men) and 1200 (women). The 1100 kcal per kg gained is the site’s own figure',
    cases: [
      {
        working: '5 kg in 70 days: 5 × 7700 ÷ 70 = 550; 2759 − 550 = 2209',
        expected: 2209,
        actual: () => manageWeight(MAN, 75, 'lose').dailyCalorieTarget,
      },
      {
        working: '5 kg in 70 days from 1614: 1614 − 550 = 1064, under the floor → 1200',
        expected: 1200,
        actual: () => manageWeight(WOMAN, 55, 'lose').dailyCalorieTarget,
      },
      {
        working: 'gaining 5 kg: 5 × 1100 ÷ 70 = 78.57; 2759 + 78.57 = 2837.57 → 2838',
        expected: 2838,
        actual: () => manageWeight(MAN, 85, 'gain').dailyCalorieTarget,
      },
    ],
  },
  'maximum-fat-loss': {
    basis: 'site',
    source:
      'Alpert 2005, J Theor Biol 233:1 puts the limit near 31 kcal per lb of fat a day; the site uses 26.5. 7700 kcal per kg of fat',
    cases: [
      {
        working: '90 kg at 25% is 22.5 kg = 49.604 lb of fat; 49.604 × 26.5 = 1314.5 → 1315',
        expected: 1315,
        actual: () =>
          calculateMaximumFatLoss({ ...MAN, age: 40, weightKg: 90, bodyFatPercentage: 25 })
            .maximumDeficit,
      },
      {
        // Only fat is lost, so all of it comes out of the 22.5 kg.
        working:
          'two weeks: 1315 × 14 ÷ 7700 = 2.391 kg; (22.5 − 2.391) ÷ (90 − 2.391) = 20.109 ÷ 87.609 = 22.95% → 23',
        expected: 23,
        actual: () =>
          defined(
            calculateMaximumFatLoss({ ...MAN, age: 40, weightKg: 90, bodyFatPercentage: 25 })
              .projections[1]
          ).projectedBodyFatPercentage,
      },
    ],
  },
  'body-fat-burn': {
    basis: 'site',
    source:
      'kcal = MET × kg × hours; 3500 kcal per lb. The base METs and per-mph steps are the site’s own, not Compendium rows',
    cases: [
      {
        working: 'walking at 3 mph: MET 3.5 + 1 × 0.3 = 3.8; 3.8 × 70 kg × 1 h = 266',
        expected: 266,
        actual: () => burnFat(3).activityEnergyExpenditure,
      },
      {
        working: 'at the slowest speed, 2 mph, nothing is added: 3.5 × 70 × 1 = 245',
        expected: 245,
        actual: () => burnFat(2).activityEnergyExpenditure,
      },
      {
        working: '3500 ÷ (266 × 5 a week) = 2.632 weeks × 7 = 18.42 days, rounded up → 19',
        expected: 19,
        actual: () => burnFat(3).timeToReachGoal.days,
      },
    ],
  },
  macro: {
    basis: 'site',
    source: 'Mifflin TDEE; 4, 4 and 9 kcal per gram; the percentage splits are the site’s presets',
    cases: [
      {
        working: 'maintenance, 30% protein: 2759 × 0.30 ÷ 4 = 206.9 → 207',
        expected: 207,
        actual: () =>
          processMacroCalculation({ ...asForm(MAN), goal: 'maintenance' }).protein.grams,
      },
      {
        working: 'maintenance, 35% fat: 2759 × 0.35 ÷ 9 = 107.3 → 107',
        expected: 107,
        actual: () => processMacroCalculation({ ...asForm(MAN), goal: 'maintenance' }).fat.grams,
      },
      {
        working: 'weight loss: 1614.3 − 500 = 1114.3, floor 1200; 40% carbs: 1200 × 0.40 ÷ 4 = 120',
        expected: 120,
        actual: () =>
          processMacroCalculation({ ...asForm(WOMAN), goal: 'weight_loss' }).carbs.grams,
      },
    ],
  },
  'carb-intake': {
    basis: 'published',
    source: 'Atwater factor, 4 kcal per gram of carbohydrate',
    cases: [
      {
        working: '2000 × 0.50 ÷ 4 = 250',
        expected: 250,
        actual: () => calculateCarbIntake(2000, 50).carbGrams,
      },
      {
        working: 'all calories from carbs: 2000 × 1 ÷ 4 = 500',
        expected: 500,
        actual: () => calculateCarbIntake(2000, 100).carbGrams,
      },
    ],
  },
  'fat-intake': {
    basis: 'published',
    source: 'Atwater factor, 9 kcal per gram of fat',
    cases: [
      {
        working: '2000 × 0.30 ÷ 9 = 66.67 → 67',
        expected: 67,
        actual: () => calculateFatIntake(2000, 30).fatGrams,
      },
      {
        working: 'all calories from fat: 1800 × 1 ÷ 9 = 200',
        expected: 200,
        actual: () => calculateFatIntake(1800, 100).fatGrams,
      },
    ],
  },
  protein: {
    basis: 'site',
    source:
      'RDA 0.8 g/kg (Institute of Medicine 2005). The higher activity figures and the 1.1 and 1.2 age multipliers are the site’s own',
    cases: [
      {
        working: 'sedentary, 60 kg: 0.8 × 60 = 48',
        expected: 48,
        actual: () =>
          processProteinCalculation({ ...asForm(WOMAN), goal: 'maintain' }).dailyProteinGrams,
      },
      {
        working: 'moderately active at 40: 1.4 × 80 = 112',
        expected: 112,
        actual: () =>
          processProteinCalculation({ ...asForm(MAN), age: 40, goal: 'maintain' })
            .dailyProteinGrams,
      },
      {
        working: 'the 1.1 multiplier starts at 41: 1.4 × 80 × 1.1 = 123.2 → 123',
        expected: 123,
        actual: () =>
          processProteinCalculation({ ...asForm(MAN), age: 41, goal: 'maintain' })
            .dailyProteinGrams,
      },
    ],
  },
  'one-rep-max': {
    basis: 'published',
    source: 'Epley 1985 w(1 + r/30); Brzycki 1993 w × 36/(37 − r); Lombardi 1989 w × r^0.10',
    cases: [
      {
        working: 'Epley: 100 × (1 + 5 ÷ 30) = 116.67 → 116.7',
        expected: 116.7,
        actual: () => round(calculateOneRepMax(100, 5, 'epley'), 1),
      },
      {
        working: 'Brzycki: 100 × 36 ÷ (37 − 5) = 3600 ÷ 32 = 112.5',
        expected: 112.5,
        actual: () => round(calculateOneRepMax(100, 5, 'brzycki'), 1),
      },
      {
        working: 'Lombardi: 100 × 10^0.10 = 100 × 1.2589 = 125.89 → 125.9',
        expected: 125.9,
        actual: () => round(calculateOneRepMax(100, 10, 'lombardi'), 1),
      },
      {
        working: 'one rep is the max itself: 100 × 1 = 100',
        expected: 100,
        actual: () => calculateOneRepMax(100, 1, 'epley'),
      },
    ],
  },
  'heart-rate-zones': {
    basis: 'published',
    source: 'Fox 220 − age; Karvonen 1957 (max − rest) × % + rest',
    cases: [
      {
        working: 'zone 2 floor by percent of max: (220 − 30) × 0.60 = 114',
        expected: 114,
        actual: () =>
          defined(calculateHeartRateZones({ age: 30, method: 'percent-max' }).zones[1]).minBpm,
      },
      {
        working: 'zone 2 floor by Karvonen: (190 − 60) × 0.60 + 60 = 138',
        expected: 138,
        actual: () => karvonenZone(1).minBpm,
      },
      {
        working: 'zone 5 ceiling: (190 − 60) × 1 + 60 = 190',
        expected: 190,
        actual: () => karvonenZone(4).maxBpm,
      },
    ],
  },
  'target-heart-rate': {
    basis: 'published',
    source: 'Fox 220 − age; Karvonen 1957 (max − rest) × % + rest',
    cases: [
      {
        working: 'age 40, 85% of max: 180 × 0.85 = 153',
        expected: 153,
        actual: () =>
          calculateTargetHeartRate({ age: 40, intensityMin: 50, intensityMax: 85 }).targetMax,
      },
      {
        working: 'age 40, resting 60, 60%: (180 − 60) × 0.60 + 60 = 132',
        expected: 132,
        actual: () =>
          calculateTargetHeartRate({
            age: 40,
            intensityMin: 60,
            intensityMax: 80,
            restingHeartRate: 60,
          }).targetMin,
      },
    ],
  },
  'max-heart-rate': {
    basis: 'published',
    source: 'Fox 220 − age; Tanaka 2001, JACC 37:153, 208 − 0.7 × age',
    cases: [
      {
        working: 'Fox: 220 − 25 = 195',
        expected: 195,
        actual: () => calculateMaxHeartRate(25).traditional,
      },
      {
        working: 'Tanaka: 208 − 0.7 × 60 = 208 − 42 = 166',
        expected: 166,
        actual: () => calculateMaxHeartRate(60).tanaka,
      },
      {
        working: 'the two meet at 40: 208 − 0.7 × 40 = 220 − 40 = 180',
        expected: 180,
        actual: () => calculateMaxHeartRate(40).tanaka,
      },
    ],
  },
  'vo2-max': {
    basis: 'published',
    source: 'Kline et al. 1987 (Rockport one-mile walk), pounds and minutes',
    cases: [
      {
        working:
          'man: 132.853 − 0.0769 × 165.35 − 0.3877 × 30 + 6.315 − 3.2649 × 15 − 0.1565 × 130 = 45.503 → 45.5',
        expected: 45.5,
        actual: () =>
          calculateVo2Max({
            gender: 'male',
            age: 30,
            weightKg: 75,
            walkTimeMinutes: 15,
            heartRate: 130,
          }).vo2Max,
      },
      {
        working:
          'woman: 132.853 − 0.0769 × 136.69 − 0.3877 × 45 − 3.2649 × 17.5 − 0.1565 × 142 = 25.537 → 25.5',
        expected: 25.5,
        actual: () =>
          calculateVo2Max({
            gender: 'female',
            age: 45,
            weightKg: 62,
            walkTimeMinutes: 17.5,
            heartRate: 142,
          }).vo2Max,
      },
    ],
  },
  'running-pace': {
    basis: 'published',
    source: 'Time ÷ distance; 1 mile = 1.60934 km',
    cases: [
      {
        working: '5 km in 25 min: 25 ÷ 5 → 5:00',
        expected: '5:00',
        actual: () => pace(5, 'km', 0, 25).pacePerKm,
      },
      {
        working: '5 km in 25 min: 5:00 a km × 1.60934 = 482.8 s, 483 s = 8 min 3 s → 8:03',
        expected: '8:03',
        actual: () => pace(5, 'km', 0, 25).pacePerMile,
      },
      {
        working: '26.2 miles in 4 h: 14400 s ÷ 26.2 = 549.6 s, 550 s = 9 min 10 s → 9:10',
        expected: '9:10',
        actual: () => pace(26.2, 'mi', 4, 0).pacePerMile,
      },
    ],
  },
  'calories-burned': {
    basis: 'published',
    source: 'Ainsworth et al. 2011 Compendium METs; kcal/min = MET × 3.5 × kg ÷ 200',
    cases: [
      {
        working: 'code 17190, 3 mph: 3.5 × 3.5 × 70 ÷ 200 × 30 = 128.6 → 129',
        expected: 129,
        actual: () => calculateCaloriesBurned(70, 30, metOf('walking_3'), 'Walking').calories,
      },
      {
        working: 'code 12050, 6 mph: 9.8 × 3.5 × 70 ÷ 200 × 60 = 720.3 → 720',
        expected: 720,
        actual: () => calculateCaloriesBurned(70, 60, metOf('running_6'), 'Running').calories,
      },
    ],
  },
  'calories-burned-walking': {
    basis: 'published',
    source: 'Ainsworth et al. 2011 Compendium, level walking: codes 17152 to 17230',
    cases: [
      {
        working: '3.0 mph is 3.5 METs: 3.5 × 3.5 × 70 ÷ 200 × 60 = 257.25 → 257',
        expected: 257,
        actual: () => calculateCaloriesBurnedWalking(70, 60, 3).calories,
      },
      {
        working: '3.5 mph is 4.3 METs: 4.3 × 3.5 × 70 ÷ 200 × 60 = 316.05 → 316',
        expected: 316,
        actual: () => calculateCaloriesBurnedWalking(70, 60, 3.5).calories,
      },
      {
        working: '3.25 mph is halfway, 3.9 METs: 3.9 × 3.5 × 70 ÷ 200 × 60 = 286.65 → 287',
        expected: 287,
        actual: () => calculateCaloriesBurnedWalking(70, 60, 3.25).calories,
      },
      {
        working: '4.0 mph is 5.0 METs: 5 × 3.5 × 70 ÷ 200 × 60 = 367.5 → 368',
        expected: 368,
        actual: () => calculateCaloriesBurnedWalking(70, 60, 4).calories,
      },
      {
        working: '4.5 mph, the fastest row, is 7.0 METs: 7 × 3.5 × 70 ÷ 200 × 60 = 514.5 → 515',
        expected: 515,
        actual: () => calculateCaloriesBurnedWalking(70, 60, 4.5).calories,
      },
    ],
  },
  'calories-burned-running': {
    basis: 'published',
    source: 'Ainsworth et al. 2011 Compendium, running: codes 12030 to 12132',
    cases: [
      {
        working: '6 mph is 9.8 METs: 9.8 × 3.5 × 70 ÷ 200 × 60 = 720.3 → 720',
        expected: 720,
        actual: () => calculateCaloriesBurnedRunning(70, 60, 6).calories,
      },
      {
        working: '7 mph is 11.0 METs (11.5 is 7.5 mph): 11 × 3.5 × 70 ÷ 200 × 30 = 404.25 → 404',
        expected: 404,
        actual: () => calculateCaloriesBurnedRunning(70, 30, 7).calories,
      },
      {
        working: '6.5 mph is halfway, 10.4 METs: 10.4 × 3.5 × 80 ÷ 200 × 45 = 655.2 → 655',
        expected: 655,
        actual: () => calculateCaloriesBurnedRunning(80, 45, 6.5).calories,
      },
    ],
  },
  'calories-burned-cycling': {
    basis: 'published',
    source: 'Ainsworth et al. 2011 Compendium, bicycling: codes 01020 to 01060',
    cases: [
      {
        working: '14 mph is 10 METs: 10 × 3.5 × 70 ÷ 200 × 45 = 551.25 → 551',
        expected: 551,
        actual: () => calculateCaloriesBurnedCycling(70, 45, 14).calories,
      },
      {
        working:
          '20 mph, the fastest row, is 15.8 METs: 15.8 × 3.5 × 70 ÷ 200 × 60 = 1161.3 → 1161',
        expected: 1161,
        actual: () => calculateCaloriesBurnedCycling(70, 60, 20).calories,
      },
    ],
  },
  'calories-burned-swimming': {
    basis: 'published',
    source: 'Ainsworth et al. 2011 Compendium, swimming: codes 18310 (6.0) and 18290 (8.3)',
    cases: [
      {
        working: 'leisurely, 6 METs: 6 × 3.5 × 80 ÷ 200 × 60 = 504',
        expected: 504,
        actual: () => calculateCaloriesBurnedSwimming(80, 60, 'easy').calories,
      },
      {
        working: 'crawl at medium speed, 8.3 METs: 8.3 × 3.5 × 70 ÷ 200 × 30 = 305.03 → 305',
        expected: 305,
        actual: () => calculateCaloriesBurnedSwimming(70, 30, 'moderate').calories,
      },
    ],
  },
  'steps-to-calories': {
    basis: 'published',
    source: 'Steps × stride ÷ 63,360 in; 2011 Compendium METs by speed',
    cases: [
      {
        working:
          '6336 × 30 in ÷ 63360 = 3 miles in an hour, 3.5 METs: 3.5 × 3.5 × 70 ÷ 200 × 60 = 257.25 → 257',
        expected: 257,
        actual: () => calculateStepsToCalories(6336, 30, 'in', 60, 70).calories,
      },
      {
        working:
          '12672 × 30 in ÷ 63360 = 6 miles in an hour, 9.8 METs: 9.8 × 3.5 × 70 ÷ 200 × 60 = 720.3 → 720',
        expected: 720,
        actual: () => calculateStepsToCalories(12672, 30, 'in', 60, 70).calories,
      },
    ],
  },
  'water-intake': {
    basis: 'site',
    source: '35 ml per kg is a common rule of thumb; the 350 and 700 ml extras are the site’s own',
    cases: [
      {
        working: '70 × 35 = 2450',
        expected: 2450,
        actual: () => calculateWaterIntake(70, 'low', 'kg').totalMl,
      },
      {
        working: 'high activity: 70 × 35 + 700 = 3150',
        expected: 3150,
        actual: () => calculateWaterIntake(70, 'high', 'kg').totalMl,
      },
      {
        working: '2450 ÷ 29.5735 = 82.84 fl oz ÷ 8 = 10.36 → 10.4',
        expected: 10.4,
        actual: () => calculateWaterIntake(70, 'low', 'kg').cups,
      },
    ],
  },
  sleep: {
    basis: 'site',
    source: 'Whole 90-minute cycles plus 15 minutes to fall asleep, a rule of thumb',
    cases: [
      {
        working: 'wake at 07:00 after 5 cycles: 420 min − (450 + 15) = −45 min → 23:15',
        expected: '23:15',
        actual: () => defined(calculateSleepTimes('07:00', 'wake').recommendations[1]).time,
      },
      {
        working: 'bed at 23:00 for 6 cycles: 1380 + 540 + 15 = 1935 − 1440 = 495 min → 08:15',
        expected: '08:15',
        actual: () => defined(calculateSleepTimes('23:00', 'bed').recommendations[0]).time,
      },
    ],
  },
  'pregnancy-due-date': {
    basis: 'published',
    source:
      'ACOG Committee Opinion 700: 280 days from the last period; trimesters end at 13 weeks 6 days and 27 weeks 6 days',
    cases: [
      {
        working: '1 January 2025 is day 1; day 1 + 280 = day 281 → October 8, 2025',
        expected: 'October 8, 2025',
        actual: () => calculatePregnancyDueDate('2025-01-01', 'lmp').dueDate,
      },
      {
        working: 'from conception: 280 − 14 = 266 days, day 267 → September 24, 2025',
        expected: 'September 24, 2025',
        actual: () => calculatePregnancyDueDate('2025-01-01', 'conception').dueDate,
      },
      {
        working: '13 weeks 6 days is 97 days: day 98 is 98 − 90 = 8 April → April 8, 2025',
        expected: 'April 8, 2025',
        actual: () => calculatePregnancyDueDate('2025-01-01', 'lmp').milestones.firstTrimesterEnd,
      },
      {
        // The day before the third trimester starts, not a week before it.
        working: '27 weeks 6 days is 195 days: day 196 is 196 − 181 = 15 July → July 15, 2025',
        expected: 'July 15, 2025',
        actual: () => calculatePregnancyDueDate('2025-01-01', 'lmp').milestones.secondTrimesterEnd,
      },
      {
        working:
          'conception is already 2 weeks 0 days, so 97 − 14 = 83 days: day 84 is 84 − 59 = 25 March → March 25, 2025',
        expected: 'March 25, 2025',
        actual: () =>
          calculatePregnancyDueDate('2025-01-01', 'conception').milestones.firstTrimesterEnd,
      },
    ],
  },
  'due-date-by-conception': {
    basis: 'published',
    source: 'ACOG Committee Opinion 700: 280 days from the last period, so 266 from conception',
    cases: [
      {
        working: 'day 1 + 266 = day 267 of 2025, 267 − 243 = 24 September → September 24, 2025',
        expected: 'September 24, 2025',
        actual: () => calculateDueDateByConception('2025-01-01', '2025-01-10').dueDateFormatted,
      },
      {
        working: '9 days after conception: 266 − 9 = 257',
        expected: 257,
        actual: () => calculateDueDateByConception('2025-01-01', '2025-01-10').daysRemaining ?? '',
      },
    ],
  },
  'pregnancy-weight-gain': {
    basis: 'published',
    source: 'Institute of Medicine 2009: 28–40, 25–35, 15–25 and 11–20 lb by pre-pregnancy BMI',
    cases: [
      {
        working: 'BMI 73.9 ÷ 2² = 18.475, below 18.5 → 28–40 lb',
        expected: '28–40 lb',
        actual: () => pregnancyGain(73.9),
      },
      {
        working: 'BMI 74 ÷ 2² = 18.5 → 25–35 lb',
        expected: '25–35 lb',
        actual: () => pregnancyGain(74),
      },
      {
        working: 'BMI 99.9 ÷ 2² = 24.975, below 25 → 25–35 lb',
        expected: '25–35 lb',
        actual: () => pregnancyGain(99.9),
      },
      {
        working: 'BMI 100 ÷ 2² = 25 → 15–25 lb',
        expected: '15–25 lb',
        actual: () => pregnancyGain(100),
      },
      {
        working: 'BMI 119.9 ÷ 2² = 29.975, below 30 → 15–25 lb',
        expected: '15–25 lb',
        actual: () => pregnancyGain(119.9),
      },
      {
        working: 'BMI 120 ÷ 2² = 30 → 11–20 lb',
        expected: '11–20 lb',
        actual: () => pregnancyGain(120),
      },
      {
        working: '35 lb ÷ 2.20462 = 15.876 kg → 15.9',
        expected: 15.9,
        actual: () => calculatePregnancyWeightGain({ heightCm: 200, weightKg: 80 }).totalGain.maxKg,
      },
    ],
  },
  ovulation: {
    basis: 'published',
    source: 'Ovulation about 14 days before the next period; fertile window the 5 days before it',
    cases: [
      {
        working: '28-day cycle from 1 January: 1 + (28 − 14) = 15 → January 15, 2025',
        expected: 'January 15, 2025',
        actual: () => calculateOvulation('2025-01-01', 28).ovulationDate,
      },
      {
        working: '35-day cycle from 1 January: 1 + 35 = 36, 36 − 31 = 5 → February 5, 2025',
        expected: 'February 5, 2025',
        actual: () => calculateOvulation('2025-01-01', 35).nextPeriodDate,
      },
    ],
  },
  'blood-pressure': {
    basis: 'published',
    source:
      'American Heart Association chart (2017 ACC/AHA): 120, 130, 140; 80, 90; crisis is HIGHER than 180 and/or HIGHER than 120',
    cases: [
      {
        working: '119 is below 120 and 79 below 80 → Normal',
        expected: 'Normal',
        actual: () => calculateBloodPressure(119, 79).categoryLabel,
      },
      {
        working: '120 to 129 with 79 below 80 → Elevated',
        expected: 'Elevated',
        actual: () => calculateBloodPressure(120, 79).categoryLabel,
      },
      {
        working: '129 is still 120 to 129 → Elevated',
        expected: 'Elevated',
        actual: () => calculateBloodPressure(129, 79).categoryLabel,
      },
      {
        working: '130 starts stage 1 → Stage 1 Hypertension',
        expected: 'Stage 1 Hypertension',
        actual: () => calculateBloodPressure(130, 79).categoryLabel,
      },
      {
        working: 'diastolic 80 starts stage 1 on its own → Stage 1 Hypertension',
        expected: 'Stage 1 Hypertension',
        actual: () => calculateBloodPressure(119, 80).categoryLabel,
      },
      {
        working: '139 and 89 are the top of stage 1 → Stage 1 Hypertension',
        expected: 'Stage 1 Hypertension',
        actual: () => calculateBloodPressure(139, 89).categoryLabel,
      },
      {
        working: '140 starts stage 2 → Stage 2 Hypertension',
        expected: 'Stage 2 Hypertension',
        actual: () => calculateBloodPressure(140, 79).categoryLabel,
      },
      {
        working: 'diastolic 90 starts stage 2 on its own → Stage 2 Hypertension',
        expected: 'Stage 2 Hypertension',
        actual: () => calculateBloodPressure(119, 90).categoryLabel,
      },
      {
        working:
          '180 is not higher than 180, and 120 is not higher than 120 → Stage 2 Hypertension',
        expected: 'Stage 2 Hypertension',
        actual: () => calculateBloodPressure(180, 120).categoryLabel,
      },
      {
        working: '181 is higher than 180 → Hypertensive Crisis',
        expected: 'Hypertensive Crisis',
        actual: () => calculateBloodPressure(181, 79).categoryLabel,
      },
      {
        working: '121 is higher than 120 → Hypertensive Crisis',
        expected: 'Hypertensive Crisis',
        actual: () => calculateBloodPressure(119, 121).categoryLabel,
      },
    ],
  },
  'resting-heart-rate': {
    basis: 'published',
    source:
      'Normal adult range 60 to 100 bpm (Mayo Clinic, American Heart Association). The Elevated band from 80 is the site’s own',
    cases: [
      {
        working: '59 is below 60 → Athletic / Low',
        expected: 'Athletic / Low',
        actual: () => calculateRestingHeartRate(59).category,
      },
      {
        working: '60 starts the normal range → Normal',
        expected: 'Normal',
        actual: () => calculateRestingHeartRate(60).category,
      },
      {
        working: '79 is below the site’s 80 → Normal',
        expected: 'Normal',
        actual: () => calculateRestingHeartRate(79).category,
      },
      {
        working: '80 starts the site’s own band → Elevated',
        expected: 'Elevated',
        actual: () => calculateRestingHeartRate(80).category,
      },
      {
        working: '100 is the top of the normal range, not over it → Elevated',
        expected: 'Elevated',
        actual: () => calculateRestingHeartRate(100).category,
      },
      {
        working: '101 is over 100 → High',
        expected: 'High',
        actual: () => calculateRestingHeartRate(101).category,
      },
    ],
  },
  conversions: {
    basis: 'published',
    source: 'NIST SP 811: 1 in = 2.54 cm, 1 lb = 0.45359 kg, 1 kcal = 4.184 kJ, 1 US gal = 3.785 L',
    cases: [
      {
        working: '6 ft × 30.48 = 182.88',
        expected: 182.88,
        actual: () => round(convertLength(6, 'ft', 'cm'), 2),
      },
      {
        working: '150 lb × 0.45359 = 68.04',
        expected: 68.04,
        actual: () => round(convertWeight(150, 'lb', 'kg'), 2),
      },
      {
        working: '37 °C: 37 × 9 ÷ 5 + 32 = 66.6 + 32 = 98.6',
        expected: 98.6,
        actual: () => round(convertTemperature(37, 'c', 'f'), 1),
      },
      {
        working: 'the scales cross: (−40 − 32) × 5 ÷ 9 = −72 × 5 ÷ 9 = -40',
        expected: -40,
        actual: () => convertTemperature(-40, 'f', 'c'),
      },
      {
        working: '500 kcal × 4.184 = 2092',
        expected: 2092,
        actual: () => round(convertEnergy(500, 'kcal', 'kj'), 1),
      },
      {
        working: '1 gal × 3.785 = 3.785 → 3.79',
        expected: 3.79,
        actual: () => round(convertVolume(1, 'gal', 'l'), 2),
      },
    ],
  },
  age: {
    basis: 'published',
    source: 'Gregorian calendar',
    cases: [
      {
        working: '15 June 1990 to 20 August 2025: 35 y, 2 m, 20 − 15 = 5 d → 35/2/5',
        expected: '35/2/5',
        actual: () => ageParts('1990-06-15', '2025-08-20'),
      },
      {
        // February has no 31st, so the last whole month ends on 28 February.
        working: '31 January 2001 to 1 March 2025: 24 y 1 m reaches 28 February, 1 day on → 24/1/1',
        expected: '24/1/1',
        actual: () => ageParts('2001-01-31', '2025-03-01'),
      },
      {
        working: '1 January 2000 to 1 January 2025: 25 × 365 = 9125, + 7 leap days = 9132',
        expected: 9132,
        actual: () => calculateAge('2000-01-01', '2025-01-01').totalDays,
      },
    ],
  },
  'steps-to-miles': {
    basis: 'published',
    source: '1 mile = 63,360 inches = 1.60934 km',
    cases: [
      {
        working: '2112 steps × 30 in = 63360 in ÷ 63360 = 1',
        expected: 1,
        actual: () => calculateStepsToMiles(2112, 30, 'in').miles,
      },
      {
        working: '10000 steps × 70 cm = 700000 cm = 7',
        expected: 7,
        actual: () => calculateStepsToMiles(10000, 70, 'cm').kilometers,
      },
    ],
  },
  ffmi: {
    basis: 'published',
    source:
      'Kouri et al. 1995, Clin J Sport Med 5:223: lean kg ÷ m², "a slight correction of 6.3 × (1.80 m − height)"',
    cases: [
      {
        working: '80 × 0.85 = 68; 68 ÷ 1.7² = 23.529; + 6.3 × 0.10 = 24.159 → 24.2',
        expected: 24.2,
        actual: () => processFFMICalculation(80, 170, 15).adjustedFFMI,
      },
      {
        working: 'no correction at 1.80 m: 68 ÷ 3.24 = 20.988 → 21',
        expected: 21,
        actual: () => processFFMICalculation(80, 180, 15).adjustedFFMI,
      },
      {
        working: '89.9 × 0.9 ÷ 3.24 = 24.97, below the Kouri limit of 25 → Superior',
        expected: 'Superior',
        actual: () => processFFMICalculation(89.9, 180, 10).category,
      },
      {
        working: '90.1 × 0.9 ÷ 3.24 = 25.03, over the Kouri limit of 25 → Suspicious',
        expected: 'Suspicious',
        actual: () => processFFMICalculation(90.1, 180, 10).category,
      },
    ],
  },
  'body-recomposition': {
    basis: 'site',
    source: 'Mifflin TDEE; the +10% and −15% day targets and 1 g protein per lb are the site’s own',
    cases: [
      {
        working: 'training day: 2759 × 1.10 = 3034.9 → 3035',
        expected: 3035,
        actual: () => recomposition().trainingDayCalories,
      },
      {
        working: 'four training and three rest days: (4 × 3035 + 3 × 2345) ÷ 7 = 2739.3 → 2739',
        expected: 2739,
        actual: () => recomposition().dailyCalories,
      },
      {
        working: '80 kg × 2.20462 = 176.4 lb at 1 g → 176',
        expected: 176,
        actual: () => recomposition().proteinGrams,
      },
    ],
  },
  'intermittent-fasting': {
    basis: 'site',
    source: 'Mifflin TDEE; first meal 4 h after waking, −20% and 2 g/kg protein are the site’s own',
    cases: [
      {
        working: '16:8 with a 07:00 start: 07:00 + 4 h + 8 h → 19:00',
        expected: '19:00',
        actual: () => fast(MAN, '07:00').eatingWindowEnd,
      },
      {
        working: 'past midnight, 16:00 + 4 h + 8 h = 28:00 → 04:00',
        expected: '04:00',
        actual: () => fast(MAN, '16:00').eatingWindowEnd,
      },
      {
        working: '2759 × 0.8 = 2207.2 → 2207',
        expected: 2207,
        actual: () => fast(MAN, '07:00').dailyCalories,
      },
      {
        working: '1345.25 × 1.2 × 0.8 = 1291.4 → 1291',
        expected: 1291,
        actual: () => fast(WOMAN, '07:00').dailyCalories,
      },
    ],
  },
  'keto-calculator': {
    basis: 'site',
    source: 'Mifflin TDEE; 25% protein, 25 g net carbs and the rest fat are the site’s own split',
    cases: [
      {
        working: '2759 × 0.25 ÷ 4 = 172.4, from the rounded 690 kcal: 172.5 → 173',
        expected: 173,
        actual: () => keto(MAN).proteinGrams,
      },
      {
        working: '(2759 − 173 × 4 − 25 × 4) ÷ 9 = 1967 ÷ 9 = 218.6 → 219',
        expected: 219,
        actual: () => keto(MAN).fatGrams,
      },
    ],
  },
  'caffeine-calculator': {
    basis: 'site',
    source:
      '6 mg/kg is the site’s own limit. FDA states a flat 400 mg a day and EFSA 400 mg (5.7 mg/kg), so above 67 kg the site’s figure is the higher one',
    cases: [
      {
        working: '60 kg × 6 = 360',
        expected: 360,
        actual: () => caffeine(60).safeDailyLimit,
      },
      {
        working: 'two 95 mg coffees: 2 × 95 = 190',
        expected: 190,
        actual: () => caffeine(60).totalDailyCaffeine,
      },
      {
        working: 'five half-lives of 5 h: 5 × 5 = 25 h → 1 day 1 hours',
        expected: '1 day 1 hours',
        actual: () => caffeine(60).clearanceTime,
      },
    ],
  },
  'glp1-calculator': {
    basis: 'site',
    source:
      'Mifflin TDEE; the 25% appetite cut, protein range and 1500/1200 kcal floors are the site’s own reading of the trials',
    cases: [
      {
        working: '(900 + 1112.5 − 200 + 5) × 1.55 × 0.75 = 1817.5 × 1.55 × 0.75 = 2112.8 → 2113',
        expected: 2113,
        actual: () => glp1({ weight: 90, height: 178, age: 40 }).adjustedCalories,
      },
      {
        working: '90 kg × 1.6 g = 144, over the advisory’s 120 g a day → 120',
        expected: 120,
        actual: () => glp1({ weight: 90, height: 178, age: 40 }).proteinMaxGrams,
      },
      {
        working:
          '(550 + 1031.25 − 325 + 5) × 1.55 × 0.75 = 1261.25 × 1.1625 = 1466.2, floor → 1500',
        expected: 1500,
        actual: () => glp1({ weight: 55, height: 165, age: 65 }).adjustedCalories,
      },
    ],
  },
  'diabetes-risk-calculator': {
    basis: 'site',
    source:
      'A1C: Nathan 2008 (28.7 × A1C − 46.7) and ADA cut-offs 5.7 and 6.5. Risk score: based on the ADA Risk Test but not the same test; it drops the ADA’s point for men and adds waist, ethnicity and PCOS',
    cases: [
      {
        working: '28.7 × 6.5 − 46.7 = 186.55 − 46.7 = 139.85 → 140',
        expected: 140,
        actual: () => convertA1C({ a1cPercentage: 6.5 }).estimatedAverageGlucose.mgdl,
      },
      {
        working: '139.85 ÷ 18 = 7.77 → 7.8',
        expected: 7.8,
        actual: () => convertA1C({ a1cPercentage: 6.5 }).estimatedAverageGlucose.mmol,
      },
      {
        working: 'below 5.7 → Normal',
        expected: 'Normal',
        actual: () => convertA1C({ a1cPercentage: 5.6 }).category,
      },
      {
        working: '5.7 starts prediabetes → Prediabetes',
        expected: 'Prediabetes',
        actual: () => convertA1C({ a1cPercentage: 5.7 }).category,
      },
      {
        working: '6.4 is below 6.5 → Prediabetes',
        expected: 'Prediabetes',
        actual: () => convertA1C({ a1cPercentage: 6.4 }).category,
      },
      {
        working: '6.5 starts diabetes → Diabetes',
        expected: 'Diabetes',
        actual: () => convertA1C({ a1cPercentage: 6.5 }).category,
      },
      {
        working: 'woman, 45 (1), BMI 27 (1), family (1), inactive (1): 1 + 1 + 1 + 1 = 4',
        expected: 4,
        actual: () => calculateDiabetesRisk(DIABETES_WOMAN).riskScore,
      },
      {
        working: 'at 60 (3) and BMI 30 (2): 3 + 2 + 1 + 1 = 7',
        expected: 7,
        actual: () => calculateDiabetesRisk({ ...DIABETES_WOMAN, age: 60, bmi: 30 }).riskScore,
      },
      {
        working: 'just under both, 59 (2) and BMI 29.9 (1): 2 + 1 + 1 + 1 = 5',
        expected: 5,
        actual: () => calculateDiabetesRisk({ ...DIABETES_WOMAN, age: 59, bmi: 29.9 }).riskScore,
      },
    ],
  },
  'body-shape-calculator': {
    basis: 'site',
    source: 'The 5%, 0.75 and 0.85 shape limits are the site’s own',
    cases: [
      {
        working: '100-74-100: bust and hips equal, waist 74 ÷ 100 = 0.74, below 0.75 → hourglass',
        expected: 'hourglass',
        actual: () => shape(100, 74, 100).bodyShape,
      },
      {
        working: '100-75-100: 0.75 is not below 0.75, no other shape fits → rectangle',
        expected: 'rectangle',
        actual: () => shape(100, 75, 100).bodyShape,
      },
      {
        working: '94-70-100: 94 ÷ 100 = 0.94, below 0.95 → pear',
        expected: 'pear',
        actual: () => shape(94, 70, 100).bodyShape,
      },
      {
        working: '90 ÷ 72 = 1.25',
        expected: 1.25,
        actual: () => shape(90, 72, 90).bustToWaistRatio,
      },
    ],
  },
  'life-expectancy-calculator': {
    basis: 'site',
    source: 'An additive model with the site’s own year weights over a 76.3 / 81.2 baseline',
    cases: [
      {
        working: 'every factor neutral leaves the male baseline, 76.3 + 0 = 76.3',
        expected: 76.3,
        actual: () => calculateLifeExpectancy(NEUTRAL_LIFE).estimatedLifeExpectancy,
      },
      {
        working: 'heavy smoker, sedentary, diabetes: 76.3 − 13 − 3 − 6 = 54.3',
        expected: 54.3,
        actual: () =>
          calculateLifeExpectancy({
            ...NEUTRAL_LIFE,
            smokingStatus: 'current-heavy',
            exerciseFrequency: 'sedentary',
            chronicConditions: ['diabetes'],
          }).estimatedLifeExpectancy,
      },
      {
        working: 'BMI 25 leaves the healthy band: 76.3 − 1 = 75.3',
        expected: 75.3,
        actual: () => calculateLifeExpectancy({ ...NEUTRAL_LIFE, bmi: 25 }).estimatedLifeExpectancy,
      },
      {
        working: 'never less than a year ahead: at 80, 80 + 1 = 81',
        expected: 81,
        actual: () => calculateLifeExpectancy({ ...NEUTRAL_LIFE, age: 80 }).estimatedLifeExpectancy,
      },
    ],
  },
  'substance-impact-calculator': {
    basis: 'site',
    source: 'NIAAA 153 kcal per 12 oz beer; the years-lost rates and caps are the site’s own',
    cases: [
      {
        working: 'a week: 10 beers × 153 = 1530',
        expected: 1530,
        actual: () => drink(10, 10).alcoholCaloriesPerWeek ?? '',
      },
      {
        working: '14 a week is still moderate: 10 years × 0.5 = 5 lost → -5',
        expected: -5,
        actual: () => drink(14, 10).alcoholLifespanImpactYears ?? '',
      },
      {
        working: '15 a week is heavy: 10 years × 1.5 = 15 lost, capped at 10 → -10',
        expected: -10,
        actual: () => drink(15, 10).alcoholLifespanImpactYears ?? '',
      },
      {
        working: '10 a week × $5 × 52 = 2600',
        expected: 2600,
        actual: () => drink(10, 10).alcoholFinancialCostPerYear ?? '',
      },
    ],
  },
  'acft-calculator': {
    basis: 'published',
    source:
      'Army Fitness Test Score Tables effective 1 June 2025, ages 22–26, https://www.army.mil/e2/downloads/rv7/aft/AFT_Scoring_Scales_250601.pdf',
    cases: [
      {
        working: 'man, 350 lb is the top row of the deadlift table → 100',
        expected: 100,
        actual: () => acftPoints('male', 350).deadlift,
      },
      {
        working: 'woman, 120 lb is the passing row, 60 points → 60',
        expected: 60,
        actual: () => acftPoints('female', 120).deadlift,
      },
      {
        working: 'man, 19:45 (19 × 60 + 45 = 1185 s) is the passing row of the two-mile run → 60',
        expected: 60,
        actual: () => acftPoints('male', 200, 1185).run,
      },
    ],
  },
};

function burnFat(speed: number) {
  return calculateBodyFatBurn({
    gender: 'male',
    age: 30,
    weight: 70,
    height: 175,
    unitSystem: 'metric',
    activity: 'walking',
    speed,
    duration: 60,
    frequency: 5,
    burnGoal: 1,
  });
}

function karvonenZone(index: number) {
  const { zones } = calculateHeartRateZones({ age: 30, method: 'karvonen', restingHeartRate: 60 });
  return defined(zones[index]);
}

function pace(distance: number, distanceUnit: 'km' | 'mi', hours: number, minutes: number) {
  return calculateRunningPace({ distance, distanceUnit, hours, minutes, seconds: 0 });
}

function pregnancyGain(weightKg: number) {
  const { totalGain } = calculatePregnancyWeightGain({ heightCm: 200, weightKg });
  return `${totalGain.minLb}–${totalGain.maxLb} lb`;
}

function ageParts(birth: string, on: string) {
  const { years, months, days } = calculateAge(birth, on);
  return `${years}/${months}/${days}`;
}

function recomposition() {
  return calculateBodyRecomposition({
    ...asForm(MAN),
    bodyFatPercentage: 20,
    trainingExperience: 'beginner',
    goal: 'lose-fat-build-muscle',
  });
}

function fast(person: typeof MAN | typeof WOMAN, wakeTime: string) {
  return processIFCalculation({
    ...asForm(person),
    protocol: '16:8',
    goal: 'weight-loss',
    wakeTime,
  });
}

function keto(person: typeof MAN) {
  return calculateKetoMacros({
    ...asForm(person),
    bodyFatPercentage: 20,
    goal: 'maintenance',
    ketoType: 'standard',
  });
}

function caffeine(weight: number) {
  return processCaffeineCalculation({
    weight,
    weightUnit: 'kg',
    sources: [{ source: 'coffee', servings: 2 }],
    sensitivityLevel: 'normal',
    preWorkoutTiming: false,
  });
}

function glp1(person: { weight: number; height: number; age: number }) {
  return processGLP1Calculation({
    ...person,
    gender: 'male',
    medication: 'semaglutide',
    activityLevel: 'moderately_active',
    goal: 'weight-loss',
  });
}

function shape(bust: number, waist: number, hips: number) {
  return processBodyShapeCalculation({
    gender: 'female',
    bust,
    waist,
    hips,
    height: 165,
    weight: 60,
  });
}

describe('hand-worked cases', () => {
  it('cover every calculator in the catalog, and nothing else', () => {
    const catalog = CALCULATOR_CATALOG.map(calculator => calculator.slug);
    const uncovered = catalog.filter(slug => !HAND_WORKED[slug]);
    expect(
      uncovered,
      'Work out at least two cases by hand from the published source and add them to HAND_WORKED'
    ).toEqual([]);
    expect(Object.keys(HAND_WORKED).filter(slug => !catalog.includes(slug))).toEqual([]);
  });

  describe.each(Object.entries(HAND_WORKED))('%s', (_slug, { source, cases }) => {
    it('names a source and works at least two different answers', () => {
      expect(source).not.toBe('');
      expect(new Set(cases.map(item => item.expected)).size).toBeGreaterThanOrEqual(2);
    });

    it.each(cases)('$working', ({ working, expected, actual }) => {
      // The working has to arrive at the number under test, by at least one step.
      const answerAt = Math.max(working.lastIndexOf('= '), working.lastIndexOf('→ '));
      expect(working.slice(0, answerAt)).toMatch(/\d/);
      expect(working.slice(answerAt + 2)).toBe(String(expected));
      expect(actual()).toBe(expected);
    });
  });
});
