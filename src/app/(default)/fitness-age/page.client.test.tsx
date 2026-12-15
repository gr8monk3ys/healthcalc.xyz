import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LocaleProvider } from '@/context/LocaleContext';
import { defaultLocale } from '@/i18n/config';
import FitnessAgePageClient from './page.client';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => '/fitness-age',
  useSearchParams: () => new URLSearchParams(),
}));

function renderPage() {
  return render(
    <LocaleProvider initialLocale={defaultLocale}>
      <FitnessAgePageClient />
    </LocaleProvider>
  );
}

function fill(name: string, value: string) {
  const input = document.querySelector<HTMLInputElement>(`input[name="${name}"]`)!;
  fireEvent.change(input, { target: { value } });
}

function fillValid() {
  fill('age', '40');
  fill('vo2Max', '40');
  fill('restingHeartRate', '60');
  fill('bmi', '24');
  fill('bodyFatPercentage', '20');
  fill('weeklyTrainingDays', '4');
}

// fireEvent.submit skips the browser's min/max constraint check, which jsdom enforces on click.
const submit = () => fireEvent.submit(document.querySelector('form[data-calculator-form]')!);

describe('FitnessAgePageClient', () => {
  it('shows a per-field message for every empty required field and no result', () => {
    renderPage();
    submit();

    expect(screen.getByText('Enter your age.')).toBeInTheDocument();
    expect(screen.getByText('Enter your VO2 max.')).toBeInTheDocument();
    expect(screen.getByText('Enter your resting heart rate.')).toBeInTheDocument();
    expect(screen.getByText('Enter your BMI.')).toBeInTheDocument();
    expect(screen.getByText('Enter your body fat percentage.')).toBeInTheDocument();
    expect(screen.getByText('Enter training days per week.')).toBeInTheDocument();
    expect(screen.queryByText('Estimated Fitness Age')).toBeNull();
  });

  it('flags an out-of-range value, then clears the message once corrected', () => {
    renderPage();
    fillValid();
    fill('age', '5');
    submit();
    expect(screen.getByText('Enter your age between 14 and 95.')).toBeInTheDocument();
    expect(screen.queryByText('Estimated Fitness Age')).toBeNull();

    fill('age', '40');
    submit();
    expect(screen.queryByText('Enter your age between 14 and 95.')).toBeNull();
    expect(screen.getByText('Estimated Fitness Age')).toBeInTheDocument();
  });

  it('shows the estimated fitness age for valid inputs', () => {
    renderPage();
    fillValid();
    submit();

    expect(screen.getByText('Estimated Fitness Age')).toBeInTheDocument();
    expect(screen.getByText('Age Gap')).toBeInTheDocument();
    expect(screen.getByText('Confidence')).toBeInTheDocument();
    expect(screen.getByText(/Aerobic capacity:/)).toBeInTheDocument();
  });

  it('reset clears the inputs, the result and the errors', () => {
    renderPage();
    fillValid();
    submit();
    expect(screen.getByText('Estimated Fitness Age')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.queryByText('Estimated Fitness Age')).toBeNull();
    expect(document.querySelector<HTMLInputElement>('input[name="age"]')).toHaveValue(null);

    submit();
    expect(screen.getByText('Enter your age.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.queryByText('Enter your age.')).toBeNull();
  });

  it('puts focus on the first invalid field after a failed submit', async () => {
    renderPage();
    submit();
    await vi.waitFor(() =>
      expect(document.querySelector('input[name="age"]')).toBe(document.activeElement)
    );
  });
});
