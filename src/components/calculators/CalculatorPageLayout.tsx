'use client';

import React, { useEffect, useMemo, useRef, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import Breadcrumb from '@/components/Breadcrumb';
import FAQSection from '@/components/FAQSection';
import NewsletterSignup from '@/components/NewsletterSignup';
import RelatedArticles from '@/components/RelatedArticles';
import SocialShare from '@/components/SocialShare';
import StructuredData, {
  createCalculatorSchema,
  createFAQSchema,
} from '@/components/StructuredData';
import RelatedCalculators from '@/components/RelatedCalculators';
import EmbedCalculator from '@/components/calculators/EmbedCalculator';
import AdBlock from '@/components/AdBlock';
import RelatedGuides from '@/components/RelatedGuides';
import { ResultsEmailCapture } from '@/components/ResultsEmailCapture';
import { toAbsoluteUrl } from '@/lib/site';
import { NEWSLETTER_ENABLED } from '@/lib/newsletter';
import { ResultsShareBar, ResultsShareProvider } from '@/components/ResultsShare';
import { useLocale } from '@/context/LocaleContext';
import { useFunnelTracking } from '@/hooks/useFunnelTracking';
import { useChainState } from '@/hooks/useChainState';
import { getChainById, getChainsForCalculator } from '@/constants/calculatorChains';
import ChainProgressBar from '@/components/chains/ChainProgressBar';
import ChainContinueButton from '@/components/chains/ChainContinueButton';
import { buildSharedResultToken, type ShareResultContext } from '@/utils/resultSharing';

function formatTemplate(template: string, vars: Record<string, string>): string {
  let out = template;
  for (const [key, value] of Object.entries(vars)) {
    out = out.replaceAll(`{${key}}`, value);
  }
  return out;
}

const EMPTY_HASHTAGS: string[] = [];

function readIsEmbedFromLocation(): boolean {
  return new URLSearchParams(window.location.search).get('embed') === '1';
}

function readIsEmbedOnServer(): boolean {
  return false;
}

function subscribeToHistory(onChange: () => void): () => void {
  window.addEventListener('popstate', onChange);
  return () => window.removeEventListener('popstate', onChange);
}

/**
 * Represents a FAQ item with question and answer
 */
interface FAQ {
  question: string;
  answer: string;
}

/**
 * Represents a related article for cross-linking
 */
interface RelatedArticle {
  title: string;
  description: string;
  slug: string;
  category: string;
  date: string;
  readTime: string;
}

/**
 * Props for the CalculatorPageLayout component
 */
interface CalculatorPageLayoutProps {
  /** Page title displayed as h1 heading */
  title: string;
  /** Page description displayed below the title */
  description: string;
  /** URL slug for the calculator (used for social sharing and structured data) */
  calculatorSlug: string;
  /** Social sharing title for meta tags */
  shareTitle?: string;
  /** Social sharing description for meta tags */
  shareDescription?: string;
  /** Hashtags for social media sharing */
  shareHashtags?: string[];
  /** Array of FAQ items for the FAQ section */
  faqs: FAQ[];
  /** Title for the FAQ section */
  faqTitle?: string;
  /** Array of related articles for cross-linking */
  relatedArticles: RelatedArticle[];
  /** Structured data for SEO (Schema.org JSON-LD) */
  structuredData: Record<string, unknown>;
  /** Optional understanding section component (varies per calculator) */
  understandingSection?: React.ReactNode;
  /** Whether to show the results email capture component (true when results are displayed) */
  showResultsCapture?: boolean;
  /** Newsletter signup title */
  newsletterTitle?: string;
  /** Newsletter signup description */
  newsletterDescription?: string;
  /** Data to pass to the next chain step (age, weight, etc.) */
  chainResultData?: Record<string, string | number>;
  /** Optional result payload used to generate shareable prefilled URLs */
  shareResultContext?: ShareResultContext;
  /** Server-rendered header (h1 + description). When provided, replaces the client-rendered title/description in normal mode. */
  serverHeader?: React.ReactNode;
  /** The main content (calculator form and result display) */
  children: React.ReactNode;
}

function SupplementalDisclosure({
  summary,
  children,
  className = '',
}: {
  summary: string;
  children: React.ReactNode;
  className?: string;
}): React.ReactElement {
  return (
    <details className={`group facts-doc border-b border-ink ${className}`}>
      <summary className="facts-link cursor-pointer list-none items-center font-bold marker:hidden [&::-webkit-details-marker]:hidden">
        {summary}
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className="shrink-0 transition-transform duration-200 group-open:rotate-180"
        >
          <path
            d="M4 6l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </summary>
      <div className="pt-3 pb-8">{children}</div>
    </details>
  );
}

/**
 * Reusable layout component for calculator pages.
 *
 * This component provides a consistent structure for all calculator pages,
 * including:
 * - Error boundary wrapper for graceful error handling
 * - Breadcrumb navigation
 * - Title and description section
 * - Social sharing buttons
 * - Main content grid for calculator form and results
 * - FAQ section with structured data
 * - Understanding/educational section (optional, varies per calculator)
 * - Related articles for cross-linking
 * - Newsletter signup
 * - Structured data for SEO
 *
 * Performance optimizations:
 * - Dynamic imports for below-the-fold components (FAQSection, NewsletterSignup, RelatedArticles)
 * - Suspense boundaries with skeleton loading states
 */
function CalculatorPageLayoutContent({
  title,
  description,
  calculatorSlug,
  shareTitle,
  shareDescription,
  shareHashtags = EMPTY_HASHTAGS,
  faqs,
  faqTitle,
  relatedArticles,
  structuredData,
  understandingSection,
  showResultsCapture = false,
  newsletterTitle,
  newsletterDescription,
  chainResultData,
  shareResultContext,
  serverHeader,
  children,
}: CalculatorPageLayoutProps): React.ReactElement {
  const socialTitle = shareTitle || title;
  const socialDescription = shareDescription || description;
  const { localizePath, t } = useLocale();
  const { trackEvent } = useFunnelTracking();
  const { chainState, isInChain, exitChain } = useChainState();
  // ?embed=1 (third-party iframes). The prerendered HTML is the full page; the
  // pre-paint bootstrap script marks <html data-embed> so CSS keeps that full
  // layout hidden until this switches to the embed layout, avoiding a flash
  // of page chrome inside the iframe.
  const isEmbed = useSyncExternalStore(
    subscribeToHistory,
    readIsEmbedFromLocation,
    readIsEmbedOnServer
  );
  const hasTrackedResultRef = useRef(false);

  // Determine if this calculator is the current chain step
  const chainDef = chainState ? getChainById(chainState.chainId) : undefined;
  const isCurrentChainStep =
    isInChain &&
    chainState !== null &&
    chainDef !== undefined &&
    chainDef.steps[chainState.currentStepIndex]?.slug === calculatorSlug;

  const availableChains = !isInChain ? getChainsForCalculator(calculatorSlug) : [];
  const shareToken = useMemo(() => {
    if (!shareResultContext) return undefined;
    return buildSharedResultToken(shareResultContext);
  }, [shareResultContext]);

  useEffect(() => {
    if (isEmbed) return;

    if (showResultsCapture && !hasTrackedResultRef.current) {
      trackEvent('calculator_complete', {
        calculator: calculatorSlug,
      });
      hasTrackedResultRef.current = true;
      return;
    }

    if (!showResultsCapture) {
      hasTrackedResultRef.current = false;
    }
  }, [calculatorSlug, isEmbed, showResultsCapture, trackEvent]);

  if (isEmbed) {
    const poweredByTemplate = t('calculator.embed.poweredBy');
    const token = '{brand}';
    const brandLink = (
      <Link
        href={localizePath(`/${calculatorSlug}`)}
        className="text-accent hover:underline"
        translate="no"
      >
        HealthCalc
      </Link>
    );
    let poweredByContent: React.ReactNode;
    if (poweredByTemplate.includes(token)) {
      const [before, after] = poweredByTemplate.split(token);
      poweredByContent = (
        <>
          {before}
          {brandLink}
          {after ?? ''}
        </>
      );
    } else {
      poweredByContent = (
        <>
          {poweredByTemplate} {brandLink}
        </>
      );
    }

    return (
      <ErrorBoundary>
        <ResultsShareProvider>
          <div className="max-w-4xl mx-auto px-4 py-6">
            <h1 className="text-2xl font-bold mb-2">{title}</h1>
            <p className="text-sm text-gray-600 mb-6 dark:text-gray-400">{description}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 md:max-lg:grid-cols-1 md:max-lg:[&>*]:col-auto gap-6">
              {children}
            </div>
            <div className="mt-4 text-xs text-gray-500 dark:text-gray-400">{poweredByContent}</div>
          </div>
        </ResultsShareProvider>
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <ResultsShareProvider>
        <div className="mx-auto max-w-5xl" data-calculator-page="">
          {isCurrentChainStep && chainState && (
            <ChainProgressBar chainState={chainState} onExit={exitChain} />
          )}
          <Breadcrumb />

          <div className="calc-hero">
            {serverHeader ?? (
              <>
                <h1 className="text-3xl font-bold mb-2">{title}</h1>
                <p className="text-gray-600 mb-6 dark:text-gray-400">{description}</p>
              </>
            )}
          </div>

          <div
            className={`calc-grid mb-12 grid grid-cols-1 gap-8 ${
              showResultsCapture ? '' : 'calc-grid--form-primary'
            }`}
          >
            {children}
          </div>

          {/* Always mounted so screen readers announce when results appear. */}
          <p className="sr-only" role="status" aria-live="polite">
            {showResultsCapture ? t('calculator.results.announcement') : ''}
          </p>

          {showResultsCapture && <div id="results" className="sr-only" aria-hidden="true" />}
          {showResultsCapture && (
            <ResultsShareBar
              calculatorSlug={calculatorSlug}
              title={socialTitle}
              shareToken={shareToken}
              className="mb-8"
            />
          )}

          {showResultsCapture && isCurrentChainStep && chainResultData && (
            <ChainContinueButton calculatorSlug={calculatorSlug} resultData={chainResultData} />
          )}

          {showResultsCapture && (
            <ResultsEmailCapture
              source={`calculator-${calculatorSlug}`}
              className="mb-8 animate-fade-in"
            />
          )}

          <div className="perf-defer-section">
            <AdBlock slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_RESULT} format="rectangle" />
          </div>

          <FAQSection
            faqs={faqs}
            title={
              faqTitle ||
              formatTemplate(t('calculator.faq.titleTemplate'), {
                topic: title.replace(' Calculator', ''),
              })
            }
            className="perf-defer-section"
          />

          {understandingSection ? (
            <SupplementalDisclosure
              summary={`Learn More About ${title.replace(' Calculator', '')}`}
              className="perf-defer-section"
            >
              {understandingSection}
            </SupplementalDisclosure>
          ) : null}

          <div className="perf-defer-section mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2">
            <RelatedCalculators
              currentSlug={calculatorSlug}
              title={t('calculator.relatedCalculators.title')}
            />
            <RelatedGuides title={t('calculator.relatedGuides.title')} />
            {availableChains.length > 0 && (
              <section>
                <h2 className="facts-title mb-2">Guided Workflows</h2>
                <ul className="facts-list">
                  {availableChains.map(chain => (
                    <li key={chain.id}>
                      <Link href={`/chains?start=${chain.id}`} className="facts-link">
                        <span className="min-w-0">
                          <span className="block font-bold">{chain.name}</span>
                          <span className="block text-sm text-ink-2">{chain.description}</span>
                        </span>
                        <span className="shrink-0 text-sm font-bold tabular-nums">
                          {chain.steps.length} steps
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {relatedArticles && relatedArticles.length > 0 ? (
              <RelatedArticles
                currentSlug=""
                articles={relatedArticles}
                title={t('calculator.relatedArticles.title')}
              />
            ) : null}
          </div>

          <div className="perf-defer-section mt-14">
            {/* The result has its own share bar; one is enough. */}
            {showResultsCapture ? null : (
              <SocialShare
                url={localizePath(`/${calculatorSlug}`)}
                title={socialTitle}
                description={socialDescription}
                hashtags={shareHashtags}
                className="mb-6"
              />
            )}
            <SupplementalDisclosure summary={t('calculator.embed.title')}>
              <EmbedCalculator calculatorSlug={calculatorSlug} title={title} />
            </SupplementalDisclosure>

            {NEWSLETTER_ENABLED ? (
              <SupplementalDisclosure summary={newsletterTitle ?? 'Newsletter'}>
                <NewsletterSignup
                  title={newsletterTitle}
                  description={newsletterDescription}
                  className="my-0"
                />
              </SupplementalDisclosure>
            ) : null}
          </div>

          <StructuredData data={structuredData} />
          <StructuredData
            data={createCalculatorSchema({
              name: title,
              description,
              url: toAbsoluteUrl(localizePath(`/${calculatorSlug}`)),
            })}
          />
          {faqs.length > 0 ? <StructuredData data={createFAQSchema(faqs)} /> : null}
        </div>
      </ResultsShareProvider>
    </ErrorBoundary>
  );
}

function CalculatorPageLayout(props: CalculatorPageLayoutProps): React.ReactElement {
  return <CalculatorPageLayoutContent {...props} />;
}

export default CalculatorPageLayout;
