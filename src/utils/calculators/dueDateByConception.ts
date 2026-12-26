import type { DueDateByConceptionResult } from '@/types/dueDateByConception';
import {
  addCalendarDays,
  calendarDaysBetween,
  parseCalendarDate,
  toCalendarDateString,
} from '@/utils/calendarDate';

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function calculateDueDateByConception(
  conceptionDate: string,
  referenceDate?: string
): DueDateByConceptionResult {
  if (!conceptionDate) {
    throw new Error('Conception date is required');
  }

  const conception = parseCalendarDate(conceptionDate);
  if (Number.isNaN(conception.getTime())) {
    throw new Error('Invalid conception date');
  }

  const dueDate = addCalendarDays(conception, 266);

  const reference = referenceDate ? parseCalendarDate(referenceDate) : new Date();
  const daysRemaining = Number.isNaN(reference.getTime())
    ? null
    : calendarDaysBetween(reference, dueDate);

  return {
    conceptionDate,
    dueDate: toCalendarDateString(dueDate),
    dueDateFormatted: formatDate(dueDate),
    daysRemaining,
  };
}
