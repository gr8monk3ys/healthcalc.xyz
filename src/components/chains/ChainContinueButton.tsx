'use client';

import React from 'react';
import Link from 'next/link';
import { getChainById } from '@/constants/calculatorChains';
import { useChainState } from '@/hooks/useChainState';

interface ChainContinueButtonProps {
  calculatorSlug: string;
  /** Data produced by this calculator step (age, weight, etc.) */
  resultData: Record<string, string | number>;
}

export default function ChainContinueButton({
  calculatorSlug,
  resultData,
}: ChainContinueButtonProps): React.JSX.Element | null {
  const { chainState, advanceStep } = useChainState();

  if (!chainState) return null;

  const chain = getChainById(chainState.chainId);
  if (!chain) return null;

  const currentStep = chain.steps[chainState.currentStepIndex];
  if (!currentStep || currentStep.slug !== calculatorSlug) return null;

  const isLastStep = chainState.currentStepIndex === chain.steps.length - 1;
  const nextStep = !isLastStep ? chain.steps[chainState.currentStepIndex + 1] : null;

  // A real link (Cmd/Ctrl-click and middle-click work); recording the step is
  // a side effect of following it. Chain complete -> the results dashboard.
  const href = nextStep ? `/${nextStep.slug}` : '/saved-results';

  function handleContinue(): void {
    advanceStep(calculatorSlug, resultData);
  }

  return (
    <div className="my-6">
      <Link
        href={href}
        onClick={handleContinue}
        className="block bg-ink p-5 text-[var(--paper)] hover:bg-mark hover:text-[var(--on-mark)]"
      >
        <span className="block text-xl font-black">
          {isLastStep ? 'View Your Results Dashboard' : `Continue to ${nextStep?.label}`}
        </span>
        <span className="mt-1 block">
          {isLastStep ? 'All steps complete. See your health overview.' : nextStep?.description}
        </span>
      </Link>
    </div>
  );
}
