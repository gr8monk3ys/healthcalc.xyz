import PageClient from './page.client';

import { metadata as routeMetadata } from './layout';
export const metadata = routeMetadata;

export default function Page() {
  return (
    <PageClient
      serverHeader={
        <>
          <h1 className="text-3xl font-bold mb-2">Army Fitness Test (AFT) Calculator</h1>
          <p className="text-gray-600 mb-6 dark:text-gray-400">
            Score all five events of the Army Fitness Test on the official tables, by age and sex.
            The AFT replaced the Army Combat Fitness Test (ACFT) on June 1, 2025.
          </p>
        </>
      }
    />
  );
}
