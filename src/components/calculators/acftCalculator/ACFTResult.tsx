'use client';

import React from 'react';
import { ACFTResult } from '@/types/acftCalculator';

interface ACFTResultDisplayProps {
  result: ACFTResult;
}

const LISTS = [
  { title: 'Strengths', key: 'strengths' },
  { title: 'Weaknesses', key: 'weaknesses' },
  { title: 'Training Recommendations', key: 'recommendations' },
] as const;

const ACFTResultDisplay: React.FC<ACFTResultDisplayProps> = ({ result }) => {
  return (
    <div id="acft-result" className="neumorph p-6 rounded-lg animate-fade-in">
      <h2>Your ACFT Results</h2>

      <div className="facts-row facts-row--figure">
        <span>
          Total Score
          <span className="block text-sm font-normal">out of 600</span>
        </span>
        <span>{result.totalScore}</span>
      </div>
      <div className="facts-row">
        <span>Result</span>
        <span className="facts-mark">{result.passing ? 'Pass' : 'Fail'}</span>
      </div>
      {result.passing && (
        <div className="facts-row">
          <span>Category</span>
          <span>{result.overallCategory}</span>
        </div>
      )}

      <h3 className="mt-6 border-t-4 border-ink pt-2">Event Scores</h3>
      <ul className="mt-2">
        {result.eventScores.map(event => (
          <li key={event.event} className="border-t border-ink py-2.5">
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-extrabold">{event.eventName}</p>
              <p className="shrink-0 tabular-nums">
                <span className="text-xl font-black">{event.points}</span> / 100
              </p>
            </div>
            <div className="mt-1.5 h-2 border border-ink" aria-hidden="true">
              <div className="h-full bg-ink" style={{ width: `${event.points}%` }} />
            </div>
            <p className="mt-1.5 flex justify-between gap-4 text-sm">
              <span>{event.rawDisplay}</span>
              <span className="font-bold">
                {event.passing ? event.category : 'Fail, 60 needed to pass'}
              </span>
            </p>
          </li>
        ))}
      </ul>

      {LISTS.map(({ title, key }) =>
        result[key].length > 0 ? (
          <div key={key} className="mt-6">
            <h3 className="border-t-4 border-ink pt-2">{title}</h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              {result[key].map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null
      )}

      <div className="facts-note mt-6">
        <p>
          <strong>Note:</strong> Scores are based on the ACFT scoring tables effective April 2023
          (FM 7-22). Actual official scores may vary slightly based on age-group-specific standards.
          This calculator uses gender-based scoring as a general reference. Consult your unit
          fitness leader for official scoring.
        </p>
      </div>
    </div>
  );
};

export default ACFTResultDisplay;
