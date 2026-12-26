import { describe, it, expect } from 'vitest';
import { calculateCaloriesBurnedWalking } from './caloriesBurnedWalking';

describe('Calories Burned Walking Calculator', () => {
  it('matches the MET formula at an exact table speed (3 mph → MET 3.5)', () => {
    // calories/min = (3.5 × 3.5 × 70) / 200 = 4.2875 → 128.625 kcal over 30 min → 129
    // per hour = 4.2875 × 60 = 257.25 → 257
    const result = calculateCaloriesBurnedWalking(70, 30, 3);
    expect(result.met).toBe(3.5);
    expect(result.calories).toBe(129);
    expect(result.caloriesPerHour).toBe(257);
  });

  it('linearly interpolates MET between table speeds (3.75 mph)', () => {
    // 3.75 mph is halfway between 3.5 mph (MET 4.3) and 4 mph (MET 5.0) → MET 4.65
    // calories/min = (4.65 × 3.5 × 80) / 200 = 6.51 → 390.6 kcal over 60 min → 391
    const result = calculateCaloriesBurnedWalking(80, 60, 3.75);
    expect(result.met).toBeCloseTo(4.7, 1);
    expect(result.calories).toBe(391);
    expect(result.caloriesPerHour).toBe(391);
  });

  it('clamps MET below and above the table range', () => {
    // 1 mph ≤ 2 mph table floor → MET 2.8
    // calories/min = (2.8 × 3.5 × 70) / 200 = 3.43 → 205.8 kcal over 60 min → 206
    const slow = calculateCaloriesBurnedWalking(70, 60, 1);
    expect(slow.met).toBe(2.8);
    expect(slow.calories).toBe(206);

    // 6 mph ≥ 4.5 mph table ceiling → MET 7.0
    const fast = calculateCaloriesBurnedWalking(70, 60, 6);
    expect(fast.met).toBe(7);
  });

  it('burns more calories at higher speeds and heavier weights', () => {
    const base = calculateCaloriesBurnedWalking(70, 30, 3);
    const faster = calculateCaloriesBurnedWalking(70, 30, 4.5);
    const heavier = calculateCaloriesBurnedWalking(90, 30, 3);
    expect(faster.calories).toBeGreaterThan(base.calories);
    expect(heavier.calories).toBeGreaterThan(base.calories);
  });

  it('throws on zero or negative inputs', () => {
    expect(() => calculateCaloriesBurnedWalking(0, 30, 3)).toThrow('Inputs must be greater than 0');
    expect(() => calculateCaloriesBurnedWalking(70, 0, 3)).toThrow('Inputs must be greater than 0');
    expect(() => calculateCaloriesBurnedWalking(70, 30, 0)).toThrow(
      'Inputs must be greater than 0'
    );
    expect(() => calculateCaloriesBurnedWalking(70, 30, -3)).toThrow(
      'Inputs must be greater than 0'
    );
  });
});
