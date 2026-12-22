import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Reviewer } from '@/constants/reviewers';
import { EDITORIAL_TEAM } from '@/constants/reviewers';

interface AuthorBioProps {
  variant?: 'compact' | 'full';
  reviewer?: Reviewer;
  className?: string;
}

export function AuthorBio({
  variant = 'compact',
  reviewer = EDITORIAL_TEAM,
  className = '',
}: AuthorBioProps): React.JSX.Element {
  const displayName = reviewer.credentials
    ? `${reviewer.name}, ${reviewer.credentials}`
    : reviewer.name;

  if (variant === 'compact') {
    return (
      <div
        className={`flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-ink pb-2 text-sm ${className}`}
      >
        {reviewer.imageUrl ? (
          <Image
            src={reviewer.imageUrl}
            alt=""
            width={40}
            height={40}
            unoptimized
            className="h-10 w-10 rounded-full object-cover"
            aria-hidden="true"
          />
        ) : null}
        <div className="min-w-0">
          <p className="font-bold">{displayName}</p>
          <p className="text-ink-2">{reviewer.title}</p>
        </div>
        <Link href="/about/editorial" className="ml-auto shrink-0 font-bold underline">
          Our process
        </Link>
      </div>
    );
  }

  return (
    <div className={`neumorph rounded-lg p-6 ${className}`}>
      <div className="flex items-start gap-4">
        {reviewer.imageUrl ? (
          <Image
            src={reviewer.imageUrl}
            alt=""
            width={64}
            height={64}
            unoptimized
            className="h-16 w-16 rounded-full object-cover"
            aria-hidden="true"
          />
        ) : null}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{displayName}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">{reviewer.title}</p>
          {reviewer.bio && (
            <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">{reviewer.bio}</p>
          )}
          <Link
            href="/about/editorial"
            className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
          >
            Learn more about our editorial process
          </Link>
        </div>
      </div>
    </div>
  );
}
