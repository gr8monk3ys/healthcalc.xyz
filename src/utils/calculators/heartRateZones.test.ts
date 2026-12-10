import { describe, it, expect } from 'vitest';
import { estimateMaxHeartRate, calculateHeartRateZones } from './heartRateZones';

describe('Heart Rate Zones', () => {
  it('estimates max heart rate from age', () => {
    expect(estimateMaxHeartRate(30)).toBe(190);
  });

  it('calculates zones using percent max method', () => {
    const result = calculateHeartRateZones({ age: 30, method: 'percent-max' });
    expect(result.maxHeartRate).toBe(190);
    // Fox/Haskell: 220 − 30 = 190; zones are 50/60/70/80/90/100 % of it.
    expect(result.zones.map(z => [z.minBpm, z.maxBpm])).toEqual([
      [95, 114],
      [114, 133],
      [133, 152],
      [152, 171],
      [171, 190],
    ]);
  });

  it('calculates zones using Karvonen method', () => {
    const result = calculateHeartRateZones({ age: 30, method: 'karvonen', restingHeartRate: 60 });
    // Karvonen (1957): (HRmax − HRrest) × intensity + HRrest, reserve 130 bpm.
    // 50% → 125, 60% → 138, 70% → 151, 80% → 164, 90% → 177, 100% → 190
    expect(result.zones.map(z => [z.minBpm, z.maxBpm])).toEqual([
      [125, 138],
      [138, 151],
      [151, 164],
      [164, 177],
      [177, 190],
    ]);
  });
});
