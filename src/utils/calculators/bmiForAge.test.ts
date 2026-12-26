import { describe, expect, it } from 'vitest';
import { CDC_BMI_FOR_AGE } from '@/constants/cdcBmiForAge';
import {
  calculateBMI,
  calculateBMIPercentile,
  calculateChildHealthyWeightRange,
  getBMIPercentileCategory,
} from './bmi';

const years = (y: number, months = 0) => y + months / 12;

describe('CDC BMI-for-age table', () => {
  it.each(['male', 'female'] as const)('covers every month from 2 to 20 years for %s', gender => {
    const months = CDC_BMI_FOR_AGE[gender].map(([month]) => month);
    const expected = [24, ...Array.from({ length: 216 }, (_, i) => 24.5 + i), 240];
    expect(months).toEqual(expected);
  });

  // The CDC file prints each percentile beside L, M and S. A wrong digit in a row,
  // or a wrong formula, moves these.
  it.each([
    [14.73732, 5],
    [16.57503, 50],
    [18.16219, 85],
    [19.33801, 95],
  ])('gives the CDC percentile for a boy of 24 months: BMI %s is P%s', (bmi, percentile) => {
    expect(calculateBMIPercentile(bmi, 2, 'male')).toBeCloseTo(percentile, 2);
  });
});

describe('published examples', () => {
  // https://sps2016.dhcs.ca.gov/services/chdp/Documents/BMITraining/60MinuteBMI.pdf
  it('California CHDP training: a boy of 5 years moves from healthy to overweight', () => {
    const accurate = calculateBMIPercentile(16.5, 5, 'male');
    expect(accurate).toBeGreaterThan(75);
    expect(accurate).toBeLessThan(84);
    expect(getBMIPercentileCategory(accurate).name).toBe('Healthy weight');

    const mismeasured = calculateBMIPercentile(17.0, 5, 'male');
    expect(mismeasured).toBeGreaterThan(85);
    expect(mismeasured).toBeLessThan(94);
    expect(getBMIPercentileCategory(mismeasured).name).toBe('Overweight');
  });

  // https://www.bluecrossma.com/common/en_US/pdfs/brochure/00-0000_CDC_Growth_Chart_2000_Training.pdf
  it('CDC 2000 training deck: the boy and two girls', () => {
    expect(calculateBMIPercentile(18.3, years(3, 0.75), 'male')).toBeGreaterThan(95);
    // Read off the printed chart by eye as "on the 10th percentile"; the curve is at 14.0.
    expect(Math.abs(calculateBMIPercentile(13.9, years(4, 1), 'female') - 10)).toBeLessThan(2);
    expect(Math.round(calculateBMIPercentile(17.8, 4, 'female'))).toBe(94);
  });

  // https://prowellness.childrens.pennstatehealth.org/about-child-teen-bmi/
  it('Penn State Health: a boy of 10, and BMI 30 in older teens', () => {
    const boy = calculateBMI(56 * 2.54, 102 * 0.453592);
    expect(boy).toBeCloseTo(22.9, 1);
    expect(Math.floor(calculateBMIPercentile(boy, 10, 'male'))).toBe(95);
    expect(Math.floor(calculateBMIPercentile(30, 17, 'female'))).toBe(95);
    expect(Math.floor(calculateBMIPercentile(30, 18, 'male'))).toBe(95);
  });

  // https://www.infantchart.com/cdc-extended-bmi/
  it.each([
    ['female', 10, 27.7, 98.6],
    ['male', 12, 24.5, 95.2],
    ['male', 15, 38.1, 99.7],
  ] as const)('extended chart: %s, %s years, BMI %s is P%s', (gender, age, bmi, percentile) => {
    expect(calculateBMIPercentile(bmi, age, gender)).toBeCloseTo(percentile, 1);
  });

  // https://www.lifemeasure.com/bmi-charts/girls/12-years-old
  it.each([
    [14.8, 5],
    [18.1, 50],
    [21.7, 85],
    [25.2, 95],
  ])('girls of 12: BMI %s is about P%s', (bmi, percentile) => {
    expect(Math.abs(calculateBMIPercentile(bmi, 12, 'female') - percentile)).toBeLessThan(1);
  });
});

describe('calculateBMIPercentile', () => {
  it('rises with BMI across the 95th percentile, with no jump', () => {
    const percentiles = Array.from({ length: 400 }, (_, i) =>
      calculateBMIPercentile(12 + i * 0.1, 10, 'female')
    );
    percentiles.slice(1).forEach((value, i) => {
      const step = value - (percentiles[i] ?? 0);
      expect(step).toBeGreaterThanOrEqual(0);
      expect(step).toBeLessThan(2.5);
    });
  });

  it('uses the months, not only the birthday', () => {
    const atTen = calculateBMIPercentile(22.3, 10, 'male');
    const almostEleven = calculateBMIPercentile(22.3, years(10, 11), 'male');
    expect(getBMIPercentileCategory(atTen).name).toBe('Obese');
    expect(getBMIPercentileCategory(almostEleven).name).toBe('Overweight');
  });
});

describe('calculateChildHealthyWeightRange', () => {
  it.each([
    [109, 5, 'male'],
    [138, 10, 'male'],
    [162, 15, 'female'],
  ] as const)('%s cm at %s, %s: both ends are healthy and one step out is not', (cm, age, sex) => {
    const { min, max } = calculateChildHealthyWeightRange(cm, age, sex);
    const category = (kg: number) =>
      getBMIPercentileCategory(calculateBMIPercentile(calculateBMI(cm, kg), age, sex)).name;

    expect(category(min)).toBe('Healthy weight');
    expect(category(min - 0.1)).toBe('Underweight');
    expect(category(max)).toBe('Healthy weight');
    expect(category(max + 0.1)).toBe('Overweight');
  });
});
