import { describe, it, expect } from 'vitest';
import { calculateDueDateByConception } from './dueDateByConception';

describe('Due Date by Conception Calculator', () => {
  // Gestation from conception is 38 weeks = 266 days (ACOG, "Methods for
  // Estimating the Due Date", Committee Opinion 700).
  it('adds 266 days to conception date', () => {
    const result = calculateDueDateByConception('2025-01-01', '2025-01-10');
    expect(result.dueDate).toBe('2025-09-24');
    expect(result.dueDateFormatted).toBe('September 24, 2025');
    // 2025-01-10 → 2025-09-24 is 257 days (266 − 9).
    expect(result.daysRemaining).toBe(257);
  });

  it('counts down to zero on the due date', () => {
    expect(calculateDueDateByConception('2025-01-01', '2025-09-24').daysRemaining).toBe(0);
  });
});
