'use client';

import React from 'react';
import { LifeExpectancyResult } from '@/types/lifeExpectancy';
import { formatOrdinal } from '@/utils/formatNumber';

interface LifeExpectancyResultDisplayProps {
  result: LifeExpectancyResult;
}

const LifeExpectancyResultDisplay: React.FC<LifeExpectancyResultDisplayProps> = ({ result }) => {
  const netPositive = result.netEffect >= 0;

  return (
    <div id="life-expectancy-result" className="neumorph p-6 rounded-lg animate-fade-in">
      <h2>Your Life Expectancy Results</h2>

      <div className="facts-row facts-row--figure">
        <span>
          Estimated Life Expectancy
          <span className="block text-sm font-normal">years</span>
        </span>
        <span>{result.estimatedLifeExpectancy}</span>
      </div>
      <div className="facts-row">
        <span>Gender Average</span>
        <span>{result.baselineLifeExpectancy} years</span>
      </div>
      <div className="facts-row">
        <span>Difference</span>
        <span className="facts-mark">
          {netPositive ? '+' : ''}
          {result.netEffect} years
        </span>
      </div>
      <div className="facts-row">
        <span>Remaining Years</span>
        <span>{result.remainingYears}</span>
      </div>
      <div className="facts-row">
        <span>Health Age</span>
        <span>{result.healthAge}</span>
      </div>

      <div className="mt-6 border-t-4 border-ink pt-2">
        <div className="flex items-baseline justify-between gap-4">
          <h3>Percentile Rank</h3>
          <p className="text-xl font-black tabular-nums">{result.percentileRank}%</p>
        </div>
        <div className="mt-2 h-3 border border-ink" aria-hidden="true">
          <div className="h-full bg-ink" style={{ width: `${result.percentileRank}%` }} />
        </div>
        <p className="mt-2 text-sm">
          You rank in the {formatOrdinal(result.percentileRank)} percentile compared to the general
          population for your gender.
        </p>
      </div>

      <h3 className="mt-6 border-t-4 border-ink pt-2">Net Lifestyle Effect</h3>
      <div className="mt-2">
        <div className="facts-row">
          <span>Years gained</span>
          <span className="font-bold">{result.yearsAdded > 0 ? `+${result.yearsAdded}` : 0}</span>
        </div>
        {result.positiveFactors.map(factor => (
          <div
            key={`${factor.factor}-${factor.yearsAdded}`}
            className="facts-row facts-row--sub text-sm"
          >
            <span>{factor.factor}</span>
            <span>{factor.yearsAdded > 0 ? `+${factor.yearsAdded} yr` : ''}</span>
          </div>
        ))}
        <div className="facts-row">
          <span>Years lost</span>
          <span className="font-bold">{result.yearsLost > 0 ? `-${result.yearsLost}` : 0}</span>
        </div>
        {result.negativeFactors.map(factor => (
          <div
            key={`${factor.factor}-${factor.yearsLost}`}
            className="facts-row facts-row--sub text-sm"
          >
            <span className="first-letter:uppercase">{factor.factor}</span>
            <span>-{factor.yearsLost} yr</span>
          </div>
        ))}
      </div>

      {result.topRecommendations.length > 0 && (
        <div className="mt-6">
          <h3 className="border-t-4 border-ink pt-2">Top Recommendations</h3>
          <ol className="mt-2 list-decimal space-y-1.5 pl-5">
            {result.topRecommendations.map(rec => (
              <li key={rec}>{rec}</li>
            ))}
          </ol>
        </div>
      )}

      <div className="facts-note mt-6">
        <p>
          <strong>Disclaimer:</strong> This calculator provides rough estimates based on
          population-level epidemiological data. Individual outcomes vary widely based on genetics,
          access to healthcare, environment, and factors not captured here. This tool is for
          educational purposes only and should not replace professional medical advice.
        </p>
      </div>
    </div>
  );
};

export default LifeExpectancyResultDisplay;
