/**
 * Calendar-day arithmetic for the date calculators.
 *
 * Counting in 24-hour blocks is wrong across a daylight-saving change: a local
 * day can last 23 or 25 hours, which moved results by a day.
 */

/** Local midnight of a `YYYY-MM-DD` string; an Invalid Date if it does not parse. */
export function parseCalendarDate(value: string): Date {
  return new Date(`${value}T00:00:00`);
}

/** The local `YYYY-MM-DD`; `toISOString` gives the UTC day, which is yesterday east of Greenwich. */
export function toCalendarDateString(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function addCalendarDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/** Whole calendar days from one date to another, ignoring the time of day. */
export function calendarDaysBetween(from: Date, to: Date): number {
  const dayNumber = (date: Date) =>
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / (24 * 60 * 60 * 1000);
  return dayNumber(to) - dayNumber(from);
}
