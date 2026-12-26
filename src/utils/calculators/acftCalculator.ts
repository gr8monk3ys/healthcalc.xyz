/**
 * Army Fitness Test (AFT) score calculator.
 *
 * Each event scores 0-100 from the official tables; the total is out of 500.
 * General standard: 60 per event and 300 total, on tables for sex and age.
 * Combat standard: 60 per event and 350 total, on one table for everyone,
 * by age. https://www.army.mil/aft/
 */

import {
  ACFTAgeGroup,
  ACFTEvent,
  ACFTEventScore,
  ACFTFormValues,
  ACFTResult,
} from '@/types/acftCalculator';
import {
  EVENT_NAMES,
  LOWER_IS_BETTER,
  MINIMUM_PASSING_SCORE,
  SCORE_TABLES,
  STANDARDS,
  columnIndex,
} from '@/constants/acftCalculator';

/** Points for a performance: the highest score whose standard it meets. */
export function scoreEvent(event: ACFTEvent, raw: number, column: number): number {
  const met = SCORE_TABLES[event][column]?.find(row =>
    LOWER_IS_BETTER.has(event) ? raw <= row.raw : raw >= row.raw
  );
  return met?.points ?? 0;
}

/** Show a raw value in the event's own unit. */
export function formatPerformance(event: ACFTEvent, raw: number): string {
  if (event === 'deadlift') return `${raw} lbs`;
  if (event === 'handReleasePushups') return `${raw} reps`;
  return `${Math.floor(raw / 60)}:${String(raw % 60).padStart(2, '0')}`;
}

/** The performance that earns a score, for example 60 points to pass. */
export function standardFor(
  event: ACFTEvent,
  points: number,
  ageGroup: ACFTAgeGroup,
  usesFemaleColumn: boolean
): string {
  const row = SCORE_TABLES[event][columnIndex(ageGroup, usesFemaleColumn)]?.find(
    breakpoint => breakpoint.points === points
  );
  return row ? formatPerformance(event, row.raw) : '';
}

const RECOMMENDATIONS: Record<ACFTEvent, string> = {
  deadlift:
    'Deadlift is below 60 points. Build up gradually with hex bar deadlifts and Romanian deadlifts.',
  handReleasePushups:
    'Hand-release push-ups are below 60 points. Practice them regularly and add pressing work for the chest and triceps.',
  sprintDragCarry:
    'Sprint-drag-carry is below 60 points. Practice the full event, plus sled drags, carries and short sprints.',
  plank: 'Plank is below 60 points. Add short plank holds several times a week and lengthen them.',
  twoMileRun:
    'The two-mile run is below 60 points. Mix easy runs with intervals and build weekly mileage gradually.',
};

export function calculateACFT(values: ACFTFormValues): ACFTResult {
  if (values.deadliftWeight < 0) throw new Error('Deadlift weight must be non-negative');
  if (values.handReleasePushups < 0) throw new Error('Push-up reps must be non-negative');
  if (values.sprintDragCarryTime < 0)
    throw new Error('Sprint-drag-carry time must be non-negative');
  if (values.plankTime < 0) throw new Error('Plank time must be non-negative');
  if (values.twoMileRunTime < 0) throw new Error('Two-mile run time must be non-negative');

  const { label: standardLabel, minimumTotal: requiredTotal } = STANDARDS[values.standard];
  const usesFemaleColumn = values.standard === 'general' && values.gender === 'female';
  const column = columnIndex(values.ageGroup, usesFemaleColumn);

  const performances: [ACFTEvent, number][] = [
    ['deadlift', values.deadliftWeight],
    ['handReleasePushups', values.handReleasePushups],
    ['sprintDragCarry', values.sprintDragCarryTime],
    ['plank', values.plankTime],
    ['twoMileRun', values.twoMileRunTime],
  ];

  const eventScores = performances.map(([event, rawValue]): ACFTEventScore => {
    const points = scoreEvent(event, rawValue, column);
    return {
      event,
      eventName: EVENT_NAMES[event],
      rawValue,
      rawDisplay: formatPerformance(event, rawValue),
      points,
      passing: points >= MINIMUM_PASSING_SCORE,
      passingStandard: standardFor(event, MINIMUM_PASSING_SCORE, values.ageGroup, usesFemaleColumn),
    };
  });

  const totalScore = eventScores.reduce((sum, score) => sum + score.points, 0);
  const failed = eventScores.filter(score => !score.passing);
  const passing = failed.length === 0 && totalScore >= requiredTotal;

  const recommendations = failed.map(score => RECOMMENDATIONS[score.event]);
  if (totalScore < requiredTotal) {
    recommendations.push(
      `The total is ${requiredTotal - totalScore} points short of the ${requiredTotal} this standard needs.`
    );
  }
  if (recommendations.length === 0) {
    recommendations.push(
      'Every event meets the standard. Raising your lowest event is the simplest way to add points.'
    );
  }

  const describe = (score: ACFTEventScore) => `${score.eventName}: ${score.points} points`;

  return {
    totalScore,
    requiredTotal,
    standardLabel,
    eventScores,
    passing,
    strengths: eventScores.filter(score => score.points >= 80).map(describe),
    weaknesses: failed.map(describe),
    recommendations,
  };
}
