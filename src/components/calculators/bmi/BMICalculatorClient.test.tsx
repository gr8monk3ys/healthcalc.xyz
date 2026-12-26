import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { LocaleProvider } from '@/context/LocaleContext';
import { defaultLocale } from '@/i18n/config';
import { getBMICopy } from '@/i18n/pages/bmi';
import { calculateBMI } from '@/utils/calculators/bmi';
import BMICalculatorClient from './BMICalculatorClient';

vi.mock('@/utils/calculators/bmi', async importOriginal => {
  const actual = await importOriginal<typeof import('@/utils/calculators/bmi')>();
  return { ...actual, calculateBMI: vi.fn(actual.calculateBMI) };
});

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => '/bmi',
  useSearchParams: () => new URLSearchParams(),
}));

const copy = getBMICopy(defaultLocale);

function renderBMI(props: Partial<React.ComponentProps<typeof BMICalculatorClient>> = {}) {
  return render(
    <LocaleProvider initialLocale={defaultLocale}>
      <BMICalculatorClient copy={copy} {...props} />
    </LocaleProvider>
  );
}

function fill(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label, { exact: true }), { target: { value } });
}

function calculate() {
  fireEvent.click(screen.getByRole('button', { name: 'Calculate' }));
}

const scrollIntoView = vi.fn();

describe('BMICalculatorClient', () => {
  beforeEach(() => {
    scrollIntoView.mockClear();
    Element.prototype.scrollIntoView = scrollIntoView;
  });

  it('scrolls the result into view after a successful calculation', async () => {
    renderBMI();
    fill('Age', '30');
    fill('Height', '175');
    fill('Weight', '70');
    calculate();

    await waitFor(() => expect(scrollIntoView).toHaveBeenCalledTimes(1));
  });

  it('shows required-field errors and no result when submitted empty', () => {
    renderBMI();
    calculate();

    expect(screen.getByText(copy.form.errors.ageRequired)).toBeInTheDocument();
    expect(screen.getByText(copy.form.errors.heightRequired)).toBeInTheDocument();
    expect(screen.getByText(copy.form.errors.weightRequired)).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /Your BMI Results/i })).toBeNull();
  });

  it('shows a range error for an out-of-range age and clears it once corrected', async () => {
    renderBMI();
    fill('Age', '500');
    fill('Height', '175');
    fill('Weight', '70');
    calculate();

    expect(screen.queryByRole('heading', { name: /Your BMI Results/i })).toBeNull();
    expect(screen.queryByText(copy.form.errors.ageRequired)).toBeNull();
    expect(screen.getByText('Age must be less than 120 years')).toBeInTheDocument();

    fill('Age', '30');
    calculate();
    expect(await screen.findByRole('heading', { name: /Your BMI Results/i })).toBeInTheDocument();
    expect(screen.queryByText('Age must be less than 120 years')).toBeNull();
  });

  it('shows the localized message and no result when the calculation throws', async () => {
    vi.mocked(calculateBMI).mockImplementationOnce(() => {
      throw new Error('boom');
    });
    renderBMI();
    fill('Age', '30');
    fill('Height', '175');
    fill('Weight', '70');
    calculate();

    expect(await screen.findByText(copy.form.calculationErrorGeneric)).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /Your BMI Results/i })).toBeNull();
  });

  it('calculates an adult BMI of 22.9 in the normal category', async () => {
    renderBMI();
    fill('Age', '30');
    fill('Height', '175');
    fill('Weight', '70');
    calculate();

    expect(await screen.findByRole('heading', { name: /Your BMI Results/i })).toBeInTheDocument();
    expect(screen.getByText('22.9')).toBeInTheDocument();
    expect(screen.getAllByText(copy.result.gaugeLabels.normal).length).toBeGreaterThan(0);
  });

  it('uses the percentile result for a child under 20', async () => {
    renderBMI();
    fill('Age', '12');
    fill('Height', '150');
    fill('Weight', '40');
    calculate();

    expect(await screen.findByRole('heading', { name: /Your BMI Results/i })).toBeInTheDocument();
    expect(screen.getByText('17.8')).toBeInTheDocument();
    expect(screen.getAllByText(/percentile/i).length).toBeGreaterThan(0);
  });

  it('judges a child by the CDC chart for their age, not by the adult cut-offs', async () => {
    renderBMI();
    fill('Age', '10');
    fill('Height', '138');
    fill('Weight', '31.6');
    calculate();

    // BMI 16.6 is the median for a boy of 10; for an adult it is underweight.
    expect(await screen.findByText('49th Percentile - Healthy weight')).toBeInTheDocument();
    expect(screen.getByText(/on the CDC growth charts/)).toBeInTheDocument();
    expect(screen.getByText(copy.result.healthyWeightRangeChildTitle)).toBeInTheDocument();
    expect(screen.getByText(/27\.1 - 36\.8/)).toBeInTheDocument();
    expect(screen.queryByText('Body Composition Visual')).toBeNull();
  });

  it('counts the months since the last birthday, and asks for them only for a child', async () => {
    renderBMI();
    fill('Age', '30');
    expect(screen.queryByLabelText(copy.form.ageMonthsLabel)).toBeNull();

    fill('Age', '10');
    fill('Height', '138');
    fill('Weight', '42.5');
    calculate();
    expect(await screen.findByText('95th Percentile - Obese')).toBeInTheDocument();

    fill(copy.form.ageMonthsLabel, '11');
    calculate();
    expect(
      await screen.findByText(/^9\d(st|nd|rd|th) Percentile - Overweight$/)
    ).toBeInTheDocument();

    fill(copy.form.ageMonthsLabel, '12');
    calculate();
    expect(screen.getByText(copy.form.errors.ageMonthsRange)).toBeInTheDocument();
  });

  it('switches height and weight units on toggle', () => {
    renderBMI();
    const heightInput = screen.getByLabelText('Height', { exact: true });
    const cmPlaceholder = heightInput.getAttribute('placeholder');

    fireEvent.click(screen.getByRole('button', { name: /cm/i }));
    expect(screen.getByRole('button', { name: /ft/i })).toBeInTheDocument();
    expect(heightInput.getAttribute('placeholder')).not.toBe(cmPlaceholder);

    const weightInput = screen.getByLabelText('Weight', { exact: true });
    const kgPlaceholder = weightInput.getAttribute('placeholder');
    fireEvent.click(screen.getByRole('button', { name: /kg/i }));
    expect(screen.getByRole('button', { name: /lb/i })).toBeInTheDocument();
    expect(weightInput.getAttribute('placeholder')).not.toBe(kgPlaceholder);
  });

  it('converts the entered values when the units toggle and still calculates', async () => {
    renderBMI();
    fill('Age', '30');
    fill('Height', '175');
    fill('Weight', '70');
    fireEvent.click(screen.getByRole('button', { name: /cm/i }));
    fireEvent.click(screen.getByRole('button', { name: /kg/i }));

    expect(screen.getByLabelText('Height', { exact: true })).toHaveValue(5.74);
    expect(screen.getByLabelText('Weight', { exact: true })).toHaveValue(154.3);

    calculate();
    expect(await screen.findByRole('heading', { name: /Your BMI Results/i })).toBeInTheDocument();
  });

  it('reset clears the fields, errors and result', async () => {
    renderBMI();
    fill('Age', '30');
    fill('Height', '175');
    fill('Weight', '70');
    calculate();
    await screen.findByRole('heading', { name: /Your BMI Results/i });

    fireEvent.click(screen.getByRole('button', { name: copy.form.newCalculation }));

    expect(screen.queryByRole('heading', { name: /Your BMI Results/i })).toBeNull();
    expect(screen.getByLabelText('Age', { exact: true })).toHaveValue(null);
    expect(screen.getByLabelText('Height', { exact: true })).toHaveValue(null);
    expect(screen.getByLabelText('Weight', { exact: true })).toHaveValue(null);
  });

  it('reset after a failed validation clears the error messages', () => {
    renderBMI();
    calculate();
    expect(screen.getByText(copy.form.errors.ageRequired)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Reset/i }));
    expect(screen.queryByText(copy.form.errors.ageRequired)).toBeNull();
  });

  it('prefills from a shared result and submits automatically', async () => {
    renderBMI({
      initialSharedPrefill: { age: 40, gender: 'female', heightCm: 165, weightKg: 60 },
    });

    expect(
      await screen.findByRole('heading', { name: /Your BMI Results/i }, { timeout: 2000 })
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Age', { exact: true })).toHaveValue(40);
    expect(screen.getByRole('radio', { name: copy.form.genderFemale })).toBeChecked();
    await waitFor(() => expect(screen.getByText('22.0')).toBeInTheDocument());
  });
});
