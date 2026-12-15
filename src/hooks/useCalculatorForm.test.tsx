import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CALCULATOR_CATALOG } from '@/constants/calculatorCatalog';
import { useCalculatorForm } from './useCalculatorForm';

const submitEvent = { preventDefault: () => {} } as React.FormEvent;

describe('useCalculatorForm', () => {
  it('shows validation errors and skips calculate when validate fails', () => {
    const calculate = () => 1;
    const { result } = renderHook(() =>
      useCalculatorForm({ validate: () => ({ age: 'Age is required' }), calculate })
    );

    act(() => result.current.handleSubmit(submitEvent));

    expect(result.current.errors).toEqual({ age: 'Age is required' });
    expect(result.current.showResult).toBe(false);
    expect(result.current.result).toBeNull();
  });

  it('stores the result and clears errors on a valid submit', () => {
    const { result } = renderHook(() =>
      useCalculatorForm({ validate: () => ({}), calculate: () => 42 })
    );

    act(() => result.current.handleSubmit(submitEvent));

    expect(result.current.result).toBe(42);
    expect(result.current.showResult).toBe(true);
    expect(result.current.errors).toEqual({});
  });

  it('reports a thrown calculation with the generic message by default', () => {
    const { result } = renderHook(() =>
      useCalculatorForm({
        validate: () => ({}),
        calculate: () => {
          throw new Error('boom');
        },
      })
    );

    act(() => result.current.handleSubmit(submitEvent));

    expect(result.current.calculationError).toBe('An error occurred. Please check your inputs.');
    expect(result.current.showResult).toBe(false);
  });

  it('reports a thrown calculation with the caller-supplied message', () => {
    const { result } = renderHook(() =>
      useCalculatorForm({
        validate: () => ({}),
        calculationErrorMessage: 'Algo salió mal',
        calculate: () => {
          throw new Error('boom');
        },
      })
    );

    act(() => result.current.handleSubmit(submitEvent));

    expect(result.current.calculationError).toBe('Algo salió mal');
  });

  it('reset clears result, errors and runs the field reset', () => {
    let fieldsReset = false;
    const { result } = renderHook(() =>
      useCalculatorForm({ validate: () => ({}), calculate: () => 42 })
    );
    act(() => result.current.handleSubmit(submitEvent));

    act(() =>
      result.current.handleReset(() => {
        fieldsReset = true;
      })
    );

    expect(result.current.result).toBeNull();
    expect(result.current.showResult).toBe(false);
    expect(fieldsReset).toBe(true);
  });
});

// Every calculator keeps its submit/validate/result state in useCalculatorForm.
// `conversions` is a live unit converter: it has no form submit, and its swap button writes the
// result directly, which the hook's contract does not cover.
const HAND_ROLLED_ALLOWED = new Set(['conversions']);
const CLIENT_FILE_OVERRIDES: Record<string, string> = {
  bmi: 'src/components/calculators/bmi/BMICalculatorClient.tsx',
};

describe('calculator form state', () => {
  it.each(CALCULATOR_CATALOG.map(item => item.slug).filter(slug => !HAND_ROLLED_ALLOWED.has(slug)))(
    '%s uses useCalculatorForm',
    slug => {
      const file =
        CLIENT_FILE_OVERRIDES[slug] ?? join('src/app/(default)', slug, 'page.client.tsx');
      const source = readFileSync(join(process.cwd(), file), 'utf8');

      expect(
        source,
        `${file} must keep submit/validate/result state in useCalculatorForm (src/hooks/useCalculatorForm.ts) instead of hand-rolling useState/useReducer for it.`
      ).toContain('useCalculatorForm');
    }
  );
});
