'use client';

import React, { useMemo } from 'react';
import MiniChart from '@/components/ui/MiniChart';
import MetricCard from './MetricCard';
import type { CalculatorMetricDef } from '@/constants/calculatorMetrics';
import type { SavedResult } from '@/context/SavedResultsContext';
import { extractMetricValue } from '@/constants/calculatorMetrics';
import { formatDisplayDate } from '@/utils/formatNumber';

interface TrendChartProps {
  metric: CalculatorMetricDef;
  calculatorSlug: string;
  results: SavedResult[];
}

function formatDate(dateString: string): string {
  return formatDisplayDate(dateString, { month: 'short', day: 'numeric' });
}

export default function TrendChart({
  metric,
  calculatorSlug,
  results,
}: TrendChartProps): React.JSX.Element | null {
  const dataPoints = useMemo(() => {
    const points: { date: string; value: number }[] = [];
    for (const r of results) {
      if (r.calculatorType !== calculatorSlug) continue;
      const value = extractMetricValue(calculatorSlug, r.data);
      if (value !== undefined) {
        points.push({ date: r.date, value });
      }
    }
    return points.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [results, calculatorSlug]);

  const latest = dataPoints.at(-1);

  // Not enough data for a chart — fall back to a card
  if (!latest || dataPoints.length < 2) {
    return (
      <MetricCard
        metric={metric}
        calculatorSlug={calculatorSlug}
        latestValue={latest?.value}
        lastUpdated={latest?.date}
      />
    );
  }

  return (
    <div className="border-t-4 border-ink pt-2">
      <div className="mb-2 flex items-baseline justify-between">
        <h3 className="text-lg font-extrabold">
          {metric.label}
          {metric.unit ? ` (${metric.unit})` : ''}
        </h3>
        <span className="text-sm text-ink-2">Updated {formatDate(latest.date)}</span>
      </div>
      <MiniChart data={dataPoints} height={120} showDots showArea />
    </div>
  );
}
