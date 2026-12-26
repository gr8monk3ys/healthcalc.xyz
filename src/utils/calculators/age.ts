import type { AgeResult } from '@/types/age';
import { calendarDaysBetween, parseCalendarDate } from '@/utils/calendarDate';

function daysInMonth(year: number, monthIndex: number): number {
  return new Date(year, monthIndex + 1, 0).getDate();
}

export function calculateAge(birthDate: string, referenceDate?: string): AgeResult {
  if (!birthDate) {
    throw new Error('Birth date is required');
  }

  const birth = parseCalendarDate(birthDate);
  const ref = referenceDate ? parseCalendarDate(referenceDate) : new Date();

  if (Number.isNaN(birth.getTime()) || Number.isNaN(ref.getTime())) {
    throw new Error('Invalid date');
  }

  if (ref < birth) {
    throw new Error('Reference date must be after birth date');
  }

  let years = ref.getFullYear() - birth.getFullYear();
  let months = ref.getMonth() - birth.getMonth();
  let days = ref.getDate() - birth.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonthIndex = (ref.getMonth() - 1 + 12) % 12;
    const prevMonthYear = prevMonthIndex === 11 ? ref.getFullYear() - 1 : ref.getFullYear();
    const prevMonthDays = daysInMonth(prevMonthYear, prevMonthIndex);
    // Born on the 31st, the last whole month ends on the last day of a shorter month.
    days = prevMonthDays - Math.min(birth.getDate(), prevMonthDays) + ref.getDate();
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const totalDays = calendarDaysBetween(birth, ref);

  return {
    years,
    months,
    days,
    totalDays,
  };
}
