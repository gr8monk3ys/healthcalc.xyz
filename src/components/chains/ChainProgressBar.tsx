'use client';

import React from 'react';
import { getChainById } from '@/constants/calculatorChains';
import type { ChainState } from '@/hooks/useChainState';

interface ChainProgressBarProps {
  chainState: ChainState;
  onExit: () => void;
}

export default function ChainProgressBar({
  chainState,
  onExit,
}: ChainProgressBarProps): React.JSX.Element | null {
  const chain = getChainById(chainState.chainId);
  if (!chain) return null;

  const { currentStepIndex, completedSlugs } = chainState;

  return (
    <div className="mb-6 border-y-4 border-ink py-3">
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-extrabold">
          {chain.name}, step {currentStepIndex + 1} of {chain.steps.length}
        </p>
        <button
          type="button"
          onClick={onExit}
          className="shrink-0 px-1 text-sm font-semibold underline hover:bg-mark hover:text-[var(--on-mark)]"
          aria-label="Exit guided workflow"
        >
          Exit
        </button>
      </div>
      <ol className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm">
        {chain.steps.map((step, i) => {
          const isCompleted = completedSlugs.includes(step.slug);
          const isCurrent = i === currentStepIndex;
          return (
            <li key={step.slug} aria-current={isCurrent ? 'step' : undefined}>
              <span className={isCurrent ? 'facts-mark' : ''}>
                {isCompleted && !isCurrent ? '\u2713 ' : ''}
                {step.label}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
