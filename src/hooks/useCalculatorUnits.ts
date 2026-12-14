'use client';

/**
 * Custom hook for managing calculator form units with toggle functionality.
 * Centralizes height/weight state management and unit conversion logic.
 */

import { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { HeightUnit, WeightUnit } from '@/types/common';
import { convertHeight, convertWeight } from '@/utils/conversions';
import { useLocale } from '@/context/LocaleContext';
import { useOptionalPreferences } from '@/context/PreferencesContext';

// Feet keep two decimals: at one, 178 cm comes back as 176.8 cm.
function roundHeight(value: number, unit: HeightUnit): number {
  return parseFloat(value.toFixed(unit === 'ft' ? 2 : 1));
}

type NumericValue = number | '';

interface HeightState {
  value: NumericValue;
  unit: HeightUnit;
  setValue: (value: NumericValue) => void;
  toggle: () => void;
  /** Get value converted to cm (for calculations) */
  toCm: () => number | null;
  placeholder: string;
}

interface WeightState {
  value: NumericValue;
  unit: WeightUnit;
  setValue: (value: NumericValue) => void;
  toggle: () => void;
  /** Get value converted to kg (for calculations) */
  toKg: () => number | null;
  placeholder: string;
}

interface UseHeightOptions {
  initialUnit?: HeightUnit;
  initialValue?: NumericValue;
}

interface UseWeightOptions {
  initialUnit?: WeightUnit;
  initialValue?: NumericValue;
}

/**
 * Hook for managing height input with unit toggle
 */
export function useHeight(options: UseHeightOptions = {}): HeightState {
  const { initialValue = '' } = options;
  // Without an explicit unit the field follows the site-wide Metric | Imperial
  // switch: it starts in the stored unit and converts when the switch flips.
  const preferredUnit = useOptionalPreferences()?.preferences.heightUnit;
  const followsPreference = options.initialUnit === undefined;

  const { t } = useLocale();
  const [value, setValueRaw] = useState<NumericValue>(initialValue);
  const [unit, setUnit] = useState<HeightUnit>(options.initialUnit ?? preferredUnit ?? 'cm');

  // Latest unit and value, read when the preference changes. Keeping them out
  // of the effect's deps means the field's own toggle is not undone.
  const latest = useRef({ unit, value });
  latest.current = { unit, value };
  useEffect(() => {
    if (!followsPreference || !preferredUnit) return;
    const { unit: current, value: v } = latest.current;
    if (current === preferredUnit) return;
    if (typeof v === 'number') {
      setValueRaw(roundHeight(convertHeight(v, current, preferredUnit), preferredUnit));
    }
    setUnit(preferredUnit);
  }, [followsPreference, preferredUnit]);

  const setValue = useCallback((newValue: NumericValue) => {
    setValueRaw(newValue);
  }, []);

  const toggle = useCallback(() => {
    if (unit === 'cm') {
      if (typeof value === 'number') {
        setValueRaw(roundHeight(convertHeight(value, 'cm', 'ft'), 'ft'));
      }
      setUnit('ft');
    } else {
      if (typeof value === 'number') {
        setValueRaw(roundHeight(convertHeight(value, 'ft', 'cm'), 'cm'));
      }
      setUnit('cm');
    }
  }, [value, unit]);

  const toCm = useCallback((): number | null => {
    if (typeof value !== 'number') return null;
    return unit === 'cm' ? value : convertHeight(value, 'ft', 'cm');
  }, [value, unit]);

  const placeholder = unit === 'cm' ? t('unit.height.cm') : t('unit.height.ft');

  // Stable identity until something in it changes, so consumers can list the
  // object in effect/memo deps without re-running on every render.
  return useMemo(
    () => ({ value, unit, setValue, toggle, toCm, placeholder }),
    [value, unit, setValue, toggle, toCm, placeholder]
  );
}

/**
 * Hook for managing weight input with unit toggle
 */
export function useWeight(options: UseWeightOptions = {}): WeightState {
  const { initialValue = '' } = options;
  const preferredUnit = useOptionalPreferences()?.preferences.weightUnit;
  const followsPreference = options.initialUnit === undefined;

  const { t } = useLocale();
  const [value, setValueRaw] = useState<NumericValue>(initialValue);
  const [unit, setUnit] = useState<WeightUnit>(options.initialUnit ?? preferredUnit ?? 'kg');

  // Latest unit and value, read when the preference changes. Keeping them out
  // of the effect's deps means the field's own toggle is not undone.
  const latest = useRef({ unit, value });
  latest.current = { unit, value };
  useEffect(() => {
    if (!followsPreference || !preferredUnit) return;
    const { unit: current, value: v } = latest.current;
    if (current === preferredUnit) return;
    if (typeof v === 'number') {
      setValueRaw(parseFloat(convertWeight(v, current, preferredUnit).toFixed(1)));
    }
    setUnit(preferredUnit);
  }, [followsPreference, preferredUnit]);

  const setValue = useCallback((newValue: NumericValue) => {
    setValueRaw(newValue);
  }, []);

  const toggle = useCallback(() => {
    if (unit === 'kg') {
      if (typeof value === 'number') {
        const converted = convertWeight(value, 'kg', 'lb');
        setValueRaw(parseFloat(converted.toFixed(1)));
      }
      setUnit('lb');
    } else {
      if (typeof value === 'number') {
        const converted = convertWeight(value, 'lb', 'kg');
        setValueRaw(parseFloat(converted.toFixed(1)));
      }
      setUnit('kg');
    }
  }, [value, unit]);

  const toKg = useCallback((): number | null => {
    if (typeof value !== 'number') return null;
    return unit === 'kg' ? value : convertWeight(value, 'lb', 'kg');
  }, [value, unit]);

  const placeholder = unit === 'kg' ? t('unit.weight.kg') : t('unit.weight.lb');

  return useMemo(
    () => ({ value, unit, setValue, toggle, toKg, placeholder }),
    [value, unit, setValue, toggle, toKg, placeholder]
  );
}

/**
 * Combined hook for calculators that need both height and weight
 */
export function useCalculatorUnits(
  options: {
    height?: UseHeightOptions;
    weight?: UseWeightOptions;
  } = {}
) {
  const height = useHeight(options.height);
  const weight = useWeight(options.weight);

  const { setValue: setHeightValue } = height;
  const { setValue: setWeightValue } = weight;
  const reset = useCallback(() => {
    setHeightValue('');
    setWeightValue('');
  }, [setHeightValue, setWeightValue]);

  return useMemo(() => ({ height, weight, reset }), [height, weight, reset]);
}

/**
 * Creates form field config for height input compatible with CalculatorForm
 */
export function createHeightField(heightState: HeightState, error?: string, label = 'Height') {
  return {
    name: 'height',
    label,
    labelKey: 'form.label.height' as const,
    type: 'number' as const,
    value: heightState.value,
    onChange: heightState.setValue,
    error,
    placeholder: heightState.placeholder,
    unit: heightState.unit,
    unitToggle: heightState.toggle,
    step: '0.1',
  };
}

/**
 * Creates form field config for weight input compatible with CalculatorForm
 */
export function createWeightField(weightState: WeightState, error?: string, label = 'Weight') {
  return {
    name: 'weight',
    label,
    labelKey: 'form.label.weight' as const,
    type: 'number' as const,
    value: weightState.value,
    onChange: weightState.setValue,
    error,
    placeholder: weightState.placeholder,
    unit: weightState.unit,
    unitToggle: weightState.toggle,
    step: '0.1',
  };
}
