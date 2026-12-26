/** The gauge's segments and its marker share this one BMI domain. */
export const BMI_GAUGE_SEGMENTS = [
  { key: 'underweight', from: 10, to: 18.5 },
  { key: 'normal', from: 18.5, to: 25 },
  { key: 'overweight', from: 25, to: 30 },
  { key: 'obese', from: 30, to: 40 },
] as const;

/** A child's gauge runs over percentiles: the adult BMI cut-offs don't apply. */
export const CHILD_PERCENTILE_GAUGE_SEGMENTS = [
  { key: 'underweight', from: 0, to: 5 },
  { key: 'normal', from: 5, to: 85 },
  { key: 'overweight', from: 85, to: 95 },
  { key: 'obese', from: 95, to: 100 },
] as const;

export type BMIGaugeSegments = typeof BMI_GAUGE_SEGMENTS | typeof CHILD_PERCENTILE_GAUGE_SEGMENTS;

export type BMIGaugeSegmentKey = (typeof BMI_GAUGE_SEGMENTS)[number]['key'];

export interface BMIGaugePosition {
  segment: BMIGaugeSegmentKey;
  /** How far through its segment the BMI sits, 0-100. */
  offset: number;
}

/**
 * Locates a value (an adult's BMI, a child's percentile) on its gauge. A boundary value belongs to the upper segment,
 * and values off either end pin to the nearest edge.
 */
export function getBMIGaugePosition(
  value: number,
  segments: BMIGaugeSegments = BMI_GAUGE_SEGMENTS
): BMIGaugePosition {
  const segment = segments.find(candidate => value < candidate.to) ?? segments[3];
  const offset = ((value - segment.from) / (segment.to - segment.from)) * 100;

  return { segment: segment.key, offset: Math.min(Math.max(offset, 0), 100) };
}
