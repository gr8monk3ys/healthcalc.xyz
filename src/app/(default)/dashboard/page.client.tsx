'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import AuthSavedResultsProviders from '@/components/providers/AuthSavedResultsProviders';
import Breadcrumb from '@/components/Breadcrumb';
import AuthModal from '@/components/auth/AuthModal';
import HealthDashboard from '@/components/dashboard/HealthDashboard';
import { useAuth } from '@/context/AuthContext';
import { useSavedResults } from '@/context/SavedResultsContext';
import { useLocale } from '@/context/LocaleContext';

function DashboardPageClientContent(): React.JSX.Element {
  const { isAuthenticated, supabaseEnabled } = useAuth();
  const { savedResults, syncPromptPending, confirmSync, dismissSync } = useSavedResults();
  const { localizePath } = useLocale();
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const showDashboard = supabaseEnabled
    ? savedResults.length > 0 || isAuthenticated
    : isAuthenticated;

  return (
    <div className="mx-auto max-w-5xl">
      <Breadcrumb />
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black md:text-6xl">Health Dashboard</h1>
          <p className="mt-3 text-lg text-ink-2">How your saved numbers have changed.</p>
        </div>

        <div className="flex gap-2">
          <Link href={localizePath('/report')} className="ui-btn-soft">
            Printable Report
          </Link>
          <Link href={localizePath('/fitness-age')} className="ui-btn-primary">
            Fitness Age Quiz
          </Link>
        </div>
      </div>

      {syncPromptPending && (
        <div className="mb-8 flex flex-col gap-3 border border-ink p-4 sm:flex-row sm:items-center sm:justify-between">
          <p>You have saved results from before signing in. Sync them to your account?</p>
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={confirmSync} className="ui-btn-primary">
              Sync Now
            </button>
            <button type="button" onClick={dismissSync} className="ui-btn-soft">
              Dismiss
            </button>
          </div>
        </div>
      )}

      {supabaseEnabled && !isAuthenticated && (
        <div className="mb-10 border-t-4 border-ink pt-3">
          <h2 className="facts-title">Sign In to Sync Your Dashboard</h2>
          <p className="mb-4 mt-2 max-w-2xl">
            Create an account to keep your trends and open them on any device.
          </p>
          <button type="button" onClick={() => setAuthModalOpen(true)} className="ui-btn-primary">
            Sign In with Email
          </button>
          <AuthModal open={authModalOpen} onClose={() => setAuthModalOpen(false)} />
        </div>
      )}

      {showDashboard ? (
        <HealthDashboard />
      ) : (
        <div className="border-t-4 border-ink pt-3">
          <h2 className="facts-title">No Dashboard Data Yet</h2>
          <p className="mb-4 mt-2 max-w-2xl">
            Use a calculator and press Save. Your numbers show up here, and from the second save on
            you can see the trend.
          </p>
          <Link href={localizePath('/calculators')} className="ui-btn-primary">
            Browse Calculators
          </Link>
        </div>
      )}
    </div>
  );
}

export default function DashboardPageClient(): React.JSX.Element {
  return (
    <AuthSavedResultsProviders>
      <DashboardPageClientContent />
    </AuthSavedResultsProviders>
  );
}
