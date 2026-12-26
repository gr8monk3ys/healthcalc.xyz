import React from 'react';
import { AGE_GROUPS, EVENT_NAMES } from '@/constants/acftCalculator';
import { ACFTEvent } from '@/types/acftCalculator';
import { standardFor } from '@/utils/calculators/acftCalculator';

const CELL = 'border border-gray-300 dark:border-gray-600 px-3 py-2 text-left';

/** 60 and 100 point standards for one event, read from the calculator's own tables. */
export default function AftStandardsTable({ event }: { event: ACFTEvent }) {
  return (
    <div className="overflow-x-auto my-6">
      <table className="min-w-full border-collapse border border-gray-300 dark:border-gray-600 text-sm">
        <caption className="text-base font-semibold mb-2">
          {EVENT_NAMES[event]}: standards by age
        </caption>
        <thead>
          <tr className="bg-gray-100 dark:bg-gray-800">
            <th className={CELL}>Age</th>
            <th className={CELL}>Men and combat, 60 points</th>
            <th className={CELL}>Men and combat, 100 points</th>
            <th className={CELL}>Women, 60 points</th>
            <th className={CELL}>Women, 100 points</th>
          </tr>
        </thead>
        <tbody>
          {AGE_GROUPS.map(ageGroup => (
            <tr key={ageGroup}>
              <th scope="row" className={`${CELL} font-semibold`}>
                {ageGroup}
              </th>
              <td className={CELL}>{standardFor(event, 60, ageGroup, false)}</td>
              <td className={CELL}>{standardFor(event, 100, ageGroup, false)}</td>
              <td className={CELL}>{standardFor(event, 60, ageGroup, true)}</td>
              <td className={CELL}>{standardFor(event, 100, ageGroup, true)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
