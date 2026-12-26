import { describe, it, expect } from 'vitest';
import { calculateBloodPressure, getBloodPressureCategory } from './bloodPressure';

describe('Blood Pressure Calculator', () => {
  it('classifies normal blood pressure', () => {
    const result = calculateBloodPressure(118, 78);
    expect(result.categoryId).toBe('normal');
  });

  it('classifies elevated blood pressure', () => {
    const result = calculateBloodPressure(125, 78);
    expect(result.categoryId).toBe('elevated');
  });

  it('classifies stage 1 hypertension', () => {
    const result = calculateBloodPressure(132, 82);
    expect(result.categoryId).toBe('stage1');
  });

  it('classifies stage 2 hypertension', () => {
    const result = calculateBloodPressure(142, 95);
    expect(result.categoryId).toBe('stage2');
  });

  it('classifies hypertensive crisis', () => {
    const result = calculateBloodPressure(181, 121);
    expect(result.categoryId).toBe('crisis');
  });

  // American Heart Association: severe is higher than 180 and/or higher than 120.
  it.each([
    [181, 119],
    [179, 121],
    [185, 125],
  ])('tells someone at %i/%i to recheck and when to call 911', (systolic, diastolic) => {
    const result = calculateBloodPressure(systolic, diastolic);
    expect(result.categoryId).toBe('crisis');
    expect(result.description).toMatch(/call 911/i);
    expect(result.description).toMatch(/chest pain/i);
    expect(result.description).toMatch(/wait at least one minute and measure again/i);
    expect(result.description).toMatch(/contact a healthcare professional right away/i);
  });

  it('keeps exactly 180/120 in stage 2 and still points to a healthcare professional', () => {
    const result = calculateBloodPressure(180, 120);
    expect(result.categoryId).toBe('stage2');
    expect(result.description).toMatch(/contacting a healthcare professional soon/i);
  });

  it('uses the higher category when systolic and diastolic differ', () => {
    const category = getBloodPressureCategory(128, 92);
    expect(category.id).toBe('stage2');
  });
});
