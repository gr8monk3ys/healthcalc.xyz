import { afterEach, describe, expect, it } from 'vitest';
import { calculateAge } from '@/utils/calculators/age';
import { calculateDueDateByConception } from '@/utils/calculators/dueDateByConception';
import { calculateOvulation } from '@/utils/calculators/ovulation';
import { calculatePregnancyDueDate } from '@/utils/calculators/pregnancyDueDate';

const ORIGINAL_TZ = process.env.TZ;

function useTimeZone(zone: string, julyOffsetMinutes: number) {
  process.env.TZ = zone;
  // Without this the cases below would pass in UTC and prove nothing.
  expect(new Date(2026, 6, 1).getTimezoneOffset()).toBe(julyOffsetMinutes);
}

describe('date calculators outside UTC', () => {
  afterEach(() => {
    if (ORIGINAL_TZ === undefined) delete process.env.TZ;
    else process.env.TZ = ORIGINAL_TZ;
  });

  // Los Angeles leaves daylight saving on 1 November 2026, a 25-hour day.
  it('does not lose a day when the clocks go back', () => {
    useTimeZone('America/Los_Angeles', 420);
    // 25 October + 14 days = 8 November; + 28 days = 22 November
    const ovulation = calculateOvulation('2026-10-25', 28);
    expect(ovulation.ovulationDate).toBe('November 8, 2026');
    expect(ovulation.nextPeriodDate).toBe('November 22, 2026');
    // 20 April + 280 days = 25 January
    expect(calculatePregnancyDueDate('2026-04-20', 'lmp').dueDate).toBe('January 25, 2027');
    // 1 July to 11 January: 30 + 31 + 30 + 31 + 30 + 31 + 11 = 194
    expect(calculateDueDateByConception('2026-04-20', '2026-07-01').daysRemaining).toBe(194);
  });

  it('counts every day lived when the clocks have gone forward', () => {
    useTimeZone('America/Los_Angeles', 420);
    // 31 + 28 + 31 + 30 + 31 + 30 = 181 days from 1 January to 1 July 2025
    expect(calculateAge('2025-01-01', '2025-07-01').totalDays).toBe(181);
  });

  it('returns the local due date east of Greenwich', () => {
    useTimeZone('Asia/Tokyo', -540);
    // 20 April 2026 + 266 days = 11 January 2027
    const result = calculateDueDateByConception('2026-04-20', '2026-07-01');
    expect(result.dueDate).toBe('2027-01-11');
    expect(result.dueDateFormatted).toBe('January 11, 2027');
  });
});
