import type { OvulationResult } from '@/types/ovulation';
import { addCalendarDays, parseCalendarDate } from '@/utils/calendarDate';

function parseDate(value: string): Date {
  const date = parseCalendarDate(value);
  if (Number.isNaN(date.getTime())) {
    throw new Error('Invalid date');
  }
  return date;
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function calculateOvulation(lastPeriodDate: string, cycleLength: number): OvulationResult {
  const lmp = parseDate(lastPeriodDate);
  const ovulationOffset = cycleLength - 14;
  const ovulationDate = addCalendarDays(lmp, ovulationOffset);
  const fertileWindowStart = addCalendarDays(ovulationDate, -5);
  const fertileWindowEnd = ovulationDate;
  const nextPeriodDate = addCalendarDays(lmp, cycleLength);

  return {
    lastPeriodDate,
    cycleLength,
    ovulationDate: formatDate(ovulationDate),
    fertileWindowStart: formatDate(fertileWindowStart),
    fertileWindowEnd: formatDate(fertileWindowEnd),
    nextPeriodDate: formatDate(nextPeriodDate),
  };
}
