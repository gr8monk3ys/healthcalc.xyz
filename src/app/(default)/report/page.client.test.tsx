import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { LocaleProvider } from '@/context/LocaleContext';
import { defaultLocale } from '@/i18n/config';
import ReportPageClient from './page.client';

const saved = (isChild: boolean) => ({
  id: '1',
  calculatorType: 'bmi',
  calculatorName: 'BMI Calculator',
  date: '2026-12-26T00:00:00.000Z',
  data: { bmi: 16.6, category: 'Healthy weight', isChild },
});
const useSavedResults = vi.hoisted(() => vi.fn());

vi.mock('@/context/SavedResultsContext', async importOriginal => ({
  ...(await importOriginal<object>()),
  useSavedResults,
}));
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => '/report',
  useSearchParams: () => new URLSearchParams(),
}));

it.each([
  [false, 'Below target (18.5-24.9)'],
  [true, 'Judged by age percentile'],
])('a saved BMI of 16.6 with isChild %s reads "%s"', (isChild, status) => {
  useSavedResults.mockReturnValue({ savedResults: [saved(isChild)] });
  render(
    <LocaleProvider initialLocale={defaultLocale}>
      <ReportPageClient />
    </LocaleProvider>
  );

  expect(screen.getAllByText(status).length).toBeGreaterThan(0);
});
