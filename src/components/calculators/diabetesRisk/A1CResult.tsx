'use client';

import React from 'react';
import { FactGroup, FactRow } from '@/components/ui/Facts';
import type { A1CResult } from '@/types/diabetesRisk';

interface A1CResultProps {
  result: A1CResult | null;
}

const REFERENCE_RANGES = [
  { label: 'Normal', range: 'Below 5.7%', glucose: '< 117 mg/dL (6.5 mmol/L)' },
  { label: 'Prediabetes', range: '5.7% - 6.4%', glucose: '117-137 mg/dL (6.5-7.6 mmol/L)' },
  { label: 'Diabetes', range: '6.5% or above', glucose: '> 140 mg/dL (7.8 mmol/L)' },
];

export default function A1CResultDisplay({ result }: A1CResultProps) {
  if (!result) {
    return (
      <div className="neumorph p-6 rounded-lg">
        <h2 className="text-xl font-semibold mb-2">A1C Conversion Result</h2>
        <p className="text-gray-600">
          Enter your A1C percentage to see the estimated average glucose and interpretation.
        </p>
      </div>
    );
  }

  return (
    <div id="a1c-result" className="neumorph p-6 rounded-lg animate-fade-in">
      <h2>A1C Conversion Result</h2>

      <FactRow
        figure
        label="Average Glucose"
        note="Estimated (eAG), in mg/dL"
        value={result.estimatedAverageGlucose.mgdl}
      />
      <FactRow label="In mmol/L" value={result.estimatedAverageGlucose.mmol} />
      <FactRow label="A1C" value={`${result.a1cPercentage}%`} />
      <FactRow
        label="Category"
        value={<span className="facts-mark font-extrabold">{result.category}</span>}
      />
      <p className="border-t border-ink pt-2">{result.interpretation}</p>

      <FactGroup title="Reference Ranges">
        {REFERENCE_RANGES.map(({ label, range }) => (
          <FactRow
            key={label}
            label={result.category === label ? <span className="facts-mark">{label}</span> : label}
            value={range}
          />
        ))}
      </FactGroup>

      <div className="facts-note mt-6">
        <p>
          <strong>Note:</strong> The eAG conversion uses the ADAG study formula (Nathan et al.,
          2008): eAG (mg/dL) = 28.7 x A1C - 46.7. This is an estimate and may differ from individual
          finger-stick or continuous glucose monitor readings.
        </p>
      </div>
    </div>
  );
}
