import { convertLength } from '@/utils/conversions';
import type { StepsToCaloriesResult } from '@/types/stepsToCalories';
import { RUNNING_MET_TABLE } from './caloriesBurnedRunning';
import { WALKING_MET_TABLE } from './caloriesBurnedWalking';
import { interpolateMET } from './metInterpolation';

type StrideUnit = 'in' | 'cm';

export function calculateStepsToCalories(
  steps: number,
  strideLength: number,
  strideUnit: StrideUnit,
  durationMinutes: number,
  weightKg: number
): StepsToCaloriesResult {
  if (steps <= 0 || strideLength <= 0 || durationMinutes <= 0 || weightKg <= 0) {
    throw new Error('Inputs must be greater than 0');
  }

  const strideInches = strideUnit === 'in' ? strideLength : convertLength(strideLength, 'cm', 'in');
  const distanceInches = steps * strideInches;
  const distanceMiles = distanceInches / 63360;
  const distanceKm = distanceMiles * 1.60934;
  const hours = durationMinutes / 60;
  const speedMph = hours > 0 ? distanceMiles / hours : 0;

  const met =
    speedMph >= 5
      ? interpolateMET(speedMph, RUNNING_MET_TABLE)
      : interpolateMET(speedMph, WALKING_MET_TABLE);
  const caloriesPerMinute = (met * 3.5 * weightKg) / 200;
  const calories = caloriesPerMinute * durationMinutes;

  return {
    calories: Math.round(calories),
    caloriesPerHour: Math.round(caloriesPerMinute * 60),
    distanceMiles: Math.round(distanceMiles * 100) / 100,
    distanceKm: Math.round(distanceKm * 100) / 100,
    speedMph: Math.round(speedMph * 10) / 10,
    durationMinutes,
    steps: Math.round(steps),
  };
}

export type { StrideUnit };
