'use client';

import React from 'react';
import Link from 'next/link';
import type { Reviewer } from '@/constants/reviewers';

interface ReviewedByProps {
  reviewer: Reviewer;
  lastReviewed: string;
  className?: string;
}

function formatReviewDate(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
}

const ReviewedBy: React.FC<ReviewedByProps> = ({ reviewer, lastReviewed, className = '' }) => {
  return (
    <p className={`mt-6 border-t border-ink pt-3 text-sm text-ink-2 ${className}`}>
      Checked by {reviewer.name}
      {reviewer.credentials ? `, ${reviewer.credentials}` : ''}, last in{' '}
      {formatReviewDate(lastReviewed)}.{' '}
      <Link href="/about/editorial" className="text-accent">
        How we check formulas
      </Link>
    </p>
  );
};

export default ReviewedBy;
