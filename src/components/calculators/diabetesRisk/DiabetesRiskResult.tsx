'use client';

import React from 'react';
import type { DiabetesRiskResult } from '@/types/diabetesRisk';
import { RISK_LEVEL_LABELS } from '@/constants/diabetesRisk';

interface DiabetesRiskResultProps {
  result: DiabetesRiskResult | null;
}

const MAX_RISK_SCORE = 12;

export default function DiabetesRiskResultDisplay({ result }: DiabetesRiskResultProps) {
  if (!result) {
    return (
      <div className="neumorph p-6 rounded-lg">
        <h2 className="text-xl font-semibold mb-2">Risk Assessment Result</h2>
        <p className="text-gray-600">
          Complete the risk assessment form to see your diabetes risk profile.
        </p>
      </div>
    );
  }

  const badgeLabel = RISK_LEVEL_LABELS[result.riskLevel];

  return (
    <div id="diabetes-risk-result" className="neumorph p-6 rounded-lg animate-fade-in">
      <h2>Risk Assessment Result</h2>

      <div className="facts-row facts-row--figure">
        <span>
          Risk Score
          <span className="block text-sm font-normal">out of {MAX_RISK_SCORE}</span>
        </span>
        <span>{result.riskScore}</span>
      </div>
      <div className="facts-row">
        <span>Risk Level</span>
        <span className="facts-mark">{badgeLabel}</span>
      </div>
      <div className="facts-row">
        <span>Estimated Risk</span>
        <span>{result.riskPercentage}%</span>
      </div>

      {[
        { title: 'Risk Factors Identified', items: result.riskFactors },
        { title: 'Protective Factors', items: result.protectiveFactors },
        { title: 'Recommendations', items: result.recommendations },
      ].map(({ title, items }) =>
        items.length > 0 ? (
          <div key={title} className="mt-6">
            <h3 className="border-t-4 border-ink pt-2">{title}</h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              {items.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null
      )}

      <div className="facts-note mt-6">
        <p>
          <strong>Disclaimer:</strong> This assessment is based on the ADA Type 2 Diabetes Risk Test
          and provides an estimate only. It does not replace laboratory testing or professional
          medical evaluation. Consult your healthcare provider for definitive screening.
        </p>
      </div>
    </div>
  );
}
