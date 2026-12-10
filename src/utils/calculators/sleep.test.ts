import { describe, it, expect } from 'vitest';
import { calculateSleepTimes } from './sleep';

// Sleep runs in roughly 90-minute cycles (Carskadon & Dement, Principles and
// Practice of Sleep Medicine), plus the calculator's 15 minutes to fall asleep.
describe('Sleep Calculator', () => {
  it('counts back whole 90-minute cycles from a 07:00 wake time', () => {
    // 6 cycles: 07:00 − (540 + 15) min = 21:45; 5: −465 = 23:15;
    // 4: −375 = 00:45; 3: −285 = 02:15
    const result = calculateSleepTimes('07:00', 'wake');
    expect(result.recommendations).toEqual([
      { cycles: 6, time: '21:45', hours: 9 },
      { cycles: 5, time: '23:15', hours: 7.5 },
      { cycles: 4, time: '00:45', hours: 6 },
      { cycles: 3, time: '02:15', hours: 4.5 },
    ]);
  });

  it('counts forward from a 23:00 bedtime, wrapping past midnight', () => {
    // 23:00 + 555 min = 08:15; + 465 = 06:45; + 375 = 05:15; + 285 = 03:45
    const result = calculateSleepTimes('23:00', 'bed');
    expect(result.recommendations.map(r => r.time)).toEqual(['08:15', '06:45', '05:15', '03:45']);
  });

  it('throws on invalid time', () => {
    expect(() => calculateSleepTimes('invalid', 'wake')).toThrow('Invalid time format');
    expect(() => calculateSleepTimes('24:00', 'wake')).toThrow('Invalid time format');
  });
});
