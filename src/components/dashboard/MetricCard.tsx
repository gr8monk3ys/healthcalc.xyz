'use client';

import React from 'react';
import Link from 'next/link';
import type { CalculatorMetricDef } from '@/constants/calculatorMetrics';
import { formatDisplayDate, formatNumber } from '@/utils/formatNumber';

interface MetricCardProps {
  metric: CalculatorMetricDef;
  calculatorSlug: string;
  latestValue?: number;
  previousValue?: number;
  lastUpdated?: string;
}

function formatValue(value: number, unit?: string): string {
  const formatted = formatNumber(value, Number.isInteger(value) ? 0 : 1);
  return unit ? `${formatted} ${unit}` : formatted;
}

/** Where the value sits against the metric's healthy range, in words. */
function getRangeNote(value: number, metric: CalculatorMetricDef): string | null {
  if (!metric.healthyRange) return null;
  const { min, max } = metric.healthyRange;
  const range = `${min} to ${max}`;
  if (value < min) return `Below the healthy range, ${range}`;
  if (value > max) return `Above the healthy range, ${range}`;
  return `In the healthy range, ${range}`;
}

function formatDate(dateString: string): string {
  return formatDisplayDate(dateString, { month: 'short', day: 'numeric' });
}

export default function MetricCard({
  metric,
  calculatorSlug,
  latestValue,
  previousValue,
  lastUpdated,
}: MetricCardProps): React.JSX.Element {
  if (latestValue === undefined) {
    return (
      <Link href={`/${calculatorSlug}`} className="group block border-t-4 border-ink pt-2">
        <p className="font-extrabold">{metric.label}</p>
        <p className="mt-2 text-sm">Not calculated yet</p>
        <p className="mt-1 text-sm font-bold underline group-hover:bg-mark group-hover:text-[var(--on-mark)]">
          Calculate now
        </p>
      </Link>
    );
  }

  const delta = previousValue !== undefined ? latestValue - previousValue : undefined;
  const rangeNote = getRangeNote(latestValue, metric);

  return (
    <div className="border-t-4 border-ink pt-2">
      <p className="font-extrabold">{metric.label}</p>
      <p className="mt-1 text-3xl font-black tabular-nums tracking-tight">
        {formatValue(latestValue, metric.unit)}
      </p>
      {rangeNote && <p className="mt-1 text-sm">{rangeNote}</p>}
      <p className="mt-1 text-sm text-ink-2">
        {delta !== undefined && delta !== 0
          ? `${delta > 0 ? 'Up' : 'Down'} ${formatNumber(Math.abs(delta), 1)} since last time. `
          : ''}
        {lastUpdated ? formatDate(lastUpdated) : ''}
      </p>
    </div>
  );
}
