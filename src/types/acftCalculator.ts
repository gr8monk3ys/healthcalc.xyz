/**
 * Types for the Army Fitness Test (AFT) calculator, which replaced the ACFT.
 */

export type ACFTEvent =
  'deadlift' | 'handReleasePushups' | 'sprintDragCarry' | 'plank' | 'twoMileRun';

export type ACFTAgeGroup =
  '17-21' | '22-26' | '27-31' | '32-36' | '37-41' | '42-46' | '47-51' | '52-56' | '57-61' | '62+';

export type ACFTStandard = 'general' | 'combat';

export interface ACFTFormValues {
  gender: 'male' | 'female';
  ageGroup: ACFTAgeGroup;
  standard: ACFTStandard;
  deadliftWeight: number; // lbs, 3 rep max
  handReleasePushups: number; // reps
  sprintDragCarryTime: number; // seconds
  plankTime: number; // seconds
  twoMileRunTime: number; // seconds
}

export interface ACFTEventScore {
  event: ACFTEvent;
  eventName: string;
  rawValue: number;
  rawDisplay: string;
  points: number; // 0-100
  passing: boolean;
  passingStandard: string; // performance that earns 60 points
}

export interface ACFTResult {
  totalScore: number;
  requiredTotal: number;
  standardLabel: string;
  eventScores: ACFTEventScore[];
  passing: boolean;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
}
