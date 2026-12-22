'use client';

import React, { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import ChainSelector from '@/components/chains/ChainSelector';
import { CALCULATOR_CHAINS, getChainById } from '@/constants/calculatorChains';
import { useChainState } from '@/hooks/useChainState';

interface ChainsPageClientProps {
  initialChainId: string | null;
}

function WorkflowStartCard({ chainId }: { chainId: string }) {
  const { startChain } = useChainState();
  const chain = getChainById(chainId);
  const firstStep = chain?.steps[0];

  if (!chain || !firstStep) {
    return null;
  }

  return (
    <div className="mb-10 border border-ink p-5">
      <h2 className="facts-title">{chain.name}</h2>
      <p className="mt-2">{chain.description}</p>
      <Link
        className="ui-btn-primary mt-4"
        href={`/${firstStep.slug}`}
        onClick={() => startChain(chainId)}
      >
        Start {chain.steps.length}-Step Workflow
      </Link>
    </div>
  );
}

export default function ChainsPageClient({
  initialChainId,
}: ChainsPageClientProps): React.JSX.Element {
  const router = useRouter();
  const { startChain } = useChainState();
  const hasAttemptedAutoStartRef = useRef(false);

  useEffect(() => {
    if (!initialChainId || hasAttemptedAutoStartRef.current) {
      return;
    }

    hasAttemptedAutoStartRef.current = true;
    const firstSlug = startChain(initialChainId);
    if (firstSlug) {
      router.replace(`/${firstSlug}`);
    }
  }, [initialChainId, router, startChain]);

  return (
    <div className="mx-auto max-w-5xl">
      <Breadcrumb />
      <h1 className="text-4xl font-black md:text-6xl">Guided Health Workflows</h1>
      <p className="mb-8 mt-3 max-w-2xl text-lg text-ink-2">
        Follow a step-by-step workflow to get a complete health assessment. Enter your details once
        and they carry forward to each calculator automatically.
      </p>

      {initialChainId ? <WorkflowStartCard chainId={initialChainId} /> : null}

      <ChainSelector chains={CALCULATOR_CHAINS} headingLevel={2} />

      <div className="mt-14 max-w-[44rem]">
        <h2 className="facts-title mb-3 border-t-4 border-ink pt-3">How It Works</h2>
        <ol className="list-decimal space-y-2 pl-5">
          <li>Choose a workflow that matches your goal.</li>
          <li>
            Go through each calculator in order. What you enter in one is filled in for the next.
          </li>
          <li>See all the results together on your Health Dashboard when you finish.</li>
        </ol>
      </div>
    </div>
  );
}
