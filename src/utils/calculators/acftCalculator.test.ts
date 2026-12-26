import { describe, it, expect } from 'vitest';
import { calculateACFT, scoreEvent, standardFor } from './acftCalculator';
import { AGE_GROUPS, LOWER_IS_BETTER, SCORE_TABLES, columnIndex } from '@/constants/acftCalculator';
import { ACFTEvent, ACFTFormValues } from '@/types/acftCalculator';

const EVENTS = Object.keys(SCORE_TABLES) as ACFTEvent[];

// Exactly the 60-point standard for a 22-26 man.
const sixtyAcross: ACFTFormValues = {
  gender: 'male',
  ageGroup: '22-26',
  standard: 'general',
  deadliftWeight: 150,
  handReleasePushups: 14,
  sprintDragCarryTime: 151, // 2:31
  plankTime: 85, // 1:25
  twoMileRunTime: 1185, // 19:45
};

describe('official AFT tables', () => {
  // https://www.army.mil/e2/downloads/rv7/aft/AFT_Scoring_Scales_250601.pdf
  it.each([
    ['deadlift', '17-21', false, '150 lbs', '340 lbs'],
    ['deadlift', '27-31', true, '120 lbs', '240 lbs'],
    ['deadlift', '62+', false, '140 lbs', '230 lbs'],
    ['handReleasePushups', '17-21', false, '15 reps', '58 reps'],
    ['handReleasePushups', '37-41', true, '10 reps', '43 reps'],
    ['sprintDragCarry', '17-21', false, '2:28', '1:29'],
    ['sprintDragCarry', '57-61', true, '4:48', '2:26'],
    ['plank', '17-21', true, '1:30', '3:40'],
    ['plank', '32-36', false, '1:15', '3:25'],
    ['plank', '62+', true, '1:10', '3:20'],
    ['twoMileRun', '22-26', true, '22:45', '15:30'],
    ['twoMileRun', '42-46', false, '22:04', '14:05'],
    ['twoMileRun', '62+', true, '25:00', '17:18'],
  ] as const)('%s, %s, female column %s', (event, ageGroup, female, sixty, hundred) => {
    expect(standardFor(event, 60, ageGroup, female)).toBe(sixty);
    expect(standardFor(event, 100, ageGroup, female)).toBe(hundred);
  });

  // The rows below 60 are generated from the 60-point row, so pin some of them.
  it.each([
    ['sprintDragCarry', 0, '17-21', false, '3:28'],
    ['sprintDragCarry', 30, '52-56', true, '4:33'],
    ['plank', 58, '17-21', false, '1:29'],
    ['plank', 0, '47-51', true, '0:40'],
    ['twoMileRun', 38, '17-21', false, '20:58'],
    ['twoMileRun', 44, '47-51', true, '24:17'],
    ['twoMileRun', 3, '62+', true, '27:46'],
    ['twoMileRun', 0, '57-61', false, '26:24'],
  ] as const)('%s at %d points, %s, female column %s', (event, points, age, female, expected) => {
    expect(standardFor(event, points, age, female)).toBe(expected);
  });

  it.each(EVENTS)('%s gets strictly easier as points drop, in every column', event => {
    const direction = LOWER_IS_BETTER.has(event) ? 1 : -1;
    expect(SCORE_TABLES[event]).toHaveLength(AGE_GROUPS.length * 2);
    for (const column of SCORE_TABLES[event]) {
      expect(column[0]?.points).toBe(100);
      expect(column[column.length - 1]?.points).toBe(0);
      column.slice(1).forEach((row, index) => {
        const above = column[index];
        expect(above).toBeDefined();
        if (!above) return;
        expect(row.points).toBeLessThan(above.points);
        expect((row.raw - above.raw) * direction).toBeGreaterThan(0);
      });
    }
  });
});

describe('scoreEvent', () => {
  const column = columnIndex('17-21', false);

  it('rounds down to the last standard met', () => {
    expect(scoreEvent('deadlift', 335, column)).toBe(98); // 330 is 98, 340 is 100
    expect(scoreEvent('twoMileRun', 13 * 60 + 23, column)).toBe(99); // 13:22 is 100
    expect(scoreEvent('plank', 88, column)).toBe(56); // 1:28; 57 has no time of its own
  });

  it('caps at 100 and falls to 0 below the table', () => {
    expect(scoreEvent('deadlift', 600, column)).toBe(100);
    expect(scoreEvent('deadlift', 50, column)).toBe(0);
    expect(scoreEvent('twoMileRun', 2400, column)).toBe(0);
  });
});

describe('calculateACFT', () => {
  it('scores five events out of 500', () => {
    const result = calculateACFT(sixtyAcross);
    expect(result.eventScores.map(score => score.points)).toEqual([60, 60, 60, 60, 60]);
    expect(result.totalScore).toBe(300);
  });

  it('passes the general standard at 60 per event, but not the combat standard', () => {
    expect(calculateACFT(sixtyAcross).passing).toBe(true);
    const combat = calculateACFT({ ...sixtyAcross, standard: 'combat' });
    expect(combat.requiredTotal).toBe(350);
    expect(combat.passing).toBe(false);
    expect(combat.recommendations.join(' ')).toContain('50 points short');
  });

  it('passes the combat standard at 350 with 60 in every event', () => {
    // 110 more points from the deadlift and plank.
    const result = calculateACFT({
      ...sixtyAcross,
      standard: 'combat',
      deadliftWeight: 300, // 91
      plankTime: 146, // 2:26, 78
    });
    expect(result.totalScore).toBe(349);
    expect(result.passing).toBe(false);
    expect(
      calculateACFT({
        ...sixtyAcross,
        standard: 'combat',
        deadliftWeight: 300,
        plankTime: 147, // 2:27, 79
      }).passing
    ).toBe(true);
  });

  it('fails if one event is under 60, whatever the total', () => {
    const result = calculateACFT({
      ...sixtyAcross,
      deadliftWeight: 350,
      sprintDragCarryTime: 90,
      plankTime: 215,
      twoMileRunTime: 805,
      handReleasePushups: 13,
    });
    expect(result.totalScore).toBeGreaterThan(350);
    expect(result.passing).toBe(false);
    expect(result.weaknesses).toHaveLength(1);
    expect(result.eventScores[1]?.passingStandard).toBe('14 reps');
  });

  it('scores women on their own table for the general standard and the shared one for combat', () => {
    const woman: ACFTFormValues = { ...sixtyAcross, gender: 'female' };
    const general = calculateACFT(woman);
    const combat = calculateACFT({ ...woman, standard: 'combat' });
    expect(general.eventScores[0]?.points).toBe(78); // 150 lbs
    expect(combat.eventScores[0]?.points).toBe(60);
    expect(combat.totalScore).toBe(calculateACFT(sixtyAcross).totalScore);
  });

  it('scores by age group', () => {
    const run = (ageGroup: ACFTFormValues['ageGroup']) =>
      calculateACFT({ ...sixtyAcross, ageGroup }).eventScores[4]?.points ?? 0;
    expect(run('42-46')).toBeGreaterThan(run('22-26'));
  });

  it('formats times', () => {
    expect(calculateACFT(sixtyAcross).eventScores[4]?.rawDisplay).toBe('19:45');
  });

  it('throws for negative inputs', () => {
    expect(() => calculateACFT({ ...sixtyAcross, deadliftWeight: -1 })).toThrow();
    expect(() => calculateACFT({ ...sixtyAcross, twoMileRunTime: -1 })).toThrow();
  });
});
