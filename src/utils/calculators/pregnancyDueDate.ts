import type { PregnancyDueDateMethod, PregnancyDueDateResult } from '@/types/pregnancyDueDate';
import { addCalendarDays, calendarDaysBetween, parseCalendarDate } from '@/utils/calendarDate';

const LMP_DUE_DAYS = 280;
const CONCEPTION_DUE_DAYS = 266;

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

/** Completed weeks: 10 weeks 6 days is still 10 weeks. */
function calculateGestationalWeeks(lmpDate: Date): number {
  return Math.max(0, Math.floor(calendarDaysBetween(lmpDate, new Date()) / 7));
}

export function calculatePregnancyDueDate(
  inputDate: string,
  method: PregnancyDueDateMethod
): PregnancyDueDateResult {
  const baseDate = parseDate(inputDate);
  const dueDays = method === 'lmp' ? LMP_DUE_DAYS : CONCEPTION_DUE_DAYS;
  const dueDate = addCalendarDays(baseDate, dueDays);

  // Weeks of pregnancy count from the last period, about 14 days before conception.
  // ACOG: trimesters end at 13 weeks 6 days and 27 weeks 6 days.
  const pregnancyStart = addCalendarDays(baseDate, dueDays - LMP_DUE_DAYS);
  const firstTrimesterEnd = addCalendarDays(pregnancyStart, 13 * 7 + 6);
  const secondTrimesterEnd = addCalendarDays(pregnancyStart, 27 * 7 + 6);
  const thirdTrimesterStart = addCalendarDays(pregnancyStart, 28 * 7);

  return {
    method,
    inputDate,
    dueDate: formatDate(dueDate),
    gestationalWeeks: method === 'lmp' ? calculateGestationalWeeks(baseDate) : undefined,
    milestones: {
      firstTrimesterEnd: formatDate(firstTrimesterEnd),
      secondTrimesterEnd: formatDate(secondTrimesterEnd),
      thirdTrimesterStart: formatDate(thirdTrimesterStart),
    },
  };
}
