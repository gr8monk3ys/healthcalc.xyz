'use client';

import React, { Activity, useState } from 'react';
import Link from 'next/link';
import AuthSavedResultsProviders from '@/components/providers/AuthSavedResultsProviders';
import { SavedResultsList } from '@/components/SaveResult';
import { useAuth } from '@/context/AuthContext';
import { useSavedResults } from '@/context/SavedResultsContext';
import { useLocale } from '@/context/LocaleContext';
import AuthModal from '@/components/auth/AuthModal';
import HealthDashboard from '@/components/dashboard/HealthDashboard';
import { useUrlSearchParam } from '@/hooks/useUrlSearchParam';

type Tab = 'dashboard' | 'all-results';

const isTab = (value: string): value is Tab => value === 'dashboard' || value === 'all-results';

function SavedResultsPageContent(): React.JSX.Element {
  const { isAuthenticated, supabaseEnabled } = useAuth();
  const { savedResults, syncPromptPending, confirmSync, dismissSync } = useSavedResults();
  const { localizePath, t } = useLocale();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  // ?tab=all-results deep-links the second tab.
  const [activeTab, setActiveTab] = useUrlSearchParam<Tab>('tab', 'dashboard', isTab);

  // When Supabase is enabled, show results for both guest and authenticated users.
  // The sign-in prompt appears alongside the results rather than replacing them.
  const showResults = supabaseEnabled
    ? savedResults.length > 0 || isAuthenticated
    : isAuthenticated;

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-4xl font-black md:text-6xl">{t('savedResults.page.title')}</h1>
      <p className="mb-8 mt-3 max-w-2xl text-lg text-ink-2">{t('savedResults.page.subtitle')}</p>

      {/* Tab toggle */}
      <div className="mb-8 flex">
        <button
          type="button"
          onClick={() => setActiveTab('dashboard')}
          aria-pressed={activeTab === 'dashboard'}
          className="facts-toggle flex-1 sm:flex-none sm:px-8"
        >
          Dashboard
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('all-results')}
          aria-pressed={activeTab === 'all-results'}
          className="facts-toggle flex-1 border-l-0 sm:flex-none sm:px-8"
        >
          All Results
        </button>
      </div>

      {/* Sync prompt banner */}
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

      {/* Sign-in prompt for Supabase-enabled but unauthenticated users */}
      {supabaseEnabled && !isAuthenticated && (
        <div className="mb-10 border-t-4 border-ink pt-3">
          <h2 className="facts-title">Sign In to Sync Your Results</h2>
          <p className="mb-4 mt-2 max-w-2xl">
            Create an account to keep your saved results and open them on any device.
          </p>
          <button type="button" onClick={() => setAuthModalOpen(true)} className="ui-btn-primary">
            Sign In with Email
          </button>
          <AuthModal open={authModalOpen} onClose={() => setAuthModalOpen(false)} />
        </div>
      )}

      {/* Dashboard tab: Activity keeps its state and DOM while hidden. */}
      <Activity mode={activeTab === 'dashboard' ? 'visible' : 'hidden'}>
        <HealthDashboard />
      </Activity>

      {/* All Results tab */}
      <Activity mode={activeTab === 'all-results' ? 'visible' : 'hidden'}>
        <>
          {showResults ? (
            <SavedResultsList />
          ) : !supabaseEnabled ? (
            <div className="border-t-4 border-ink pt-3">
              <h2 className="facts-title mb-2">{t('savedResults.page.signedOut.title')}</h2>
              <p className="mb-4 max-w-2xl">{t('savedResults.page.signedOut.body')}</p>
              <Link href={localizePath('/')} className="ui-btn-primary">
                {t('savedResults.page.signedOut.cta')}
              </Link>
            </div>
          ) : (
            <div className="border-t-4 border-ink pt-3">
              <p className="max-w-2xl">
                No saved results yet. Use any calculator and save your results to see them here.
              </p>
            </div>
          )}
        </>
      </Activity>
    </div>
  );
}

export default function SavedResultsPage(): React.JSX.Element {
  return (
    <AuthSavedResultsProviders>
      <SavedResultsPageContent />
    </AuthSavedResultsProviders>
  );
}
