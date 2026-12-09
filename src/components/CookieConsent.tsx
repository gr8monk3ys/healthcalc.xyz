'use client';

import React, {
  useMemo,
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
  ReactNode,
} from 'react';
import { usePathname } from 'next/navigation';
import { installGaHitRedaction, pathOnlyUrl } from '@/lib/analyticsRedaction';
import {
  GOOGLE_CMP_MANAGES_AD_CONSENT,
  getAdSensePublisherId,
  getAdSenseScriptSrc,
  shouldLoadAdSense,
} from '@/lib/adsense';
import { useLocale } from '@/context/LocaleContext';

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

interface CookieConsentState {
  /** Essential cookies are always enabled and cannot be toggled off. */
  essential: true;
  /** User has opted in to analytics cookies (e.g. Google Analytics). */
  analytics: boolean;
  /** User has opted in to advertising cookies (e.g. Google AdSense). */
  advertising: boolean;
  /** ISO-8601 timestamp of when consent was recorded. */
  consentedAt: string;
  /** TCF 2.2 version marker for AdSense compliance auditing. */
  tcfVersion: '2.2';
}

interface CookieConsentContextValue {
  analytics: boolean;
  advertising: boolean;
  /** Re-open the consent banner so the user can change their preferences. */
  openConsentBanner: () => void;
}

/* -------------------------------------------------------------------------- */
/*  Constants                                                                 */
/* -------------------------------------------------------------------------- */

const STORAGE_KEY = 'cookie-consent';

const DEFAULT_CONSENT: CookieConsentState = {
  essential: true,
  analytics: false,
  advertising: false,
  consentedAt: '',
  tcfVersion: '2.2',
};

/* -------------------------------------------------------------------------- */
/*  Context                                                                   */
/* -------------------------------------------------------------------------- */

const CookieConsentContext = createContext<CookieConsentContextValue>({
  analytics: false,
  advertising: false,
  openConsentBanner: () => {},
});

/* -------------------------------------------------------------------------- */
/*  Hook                                                                      */
/* -------------------------------------------------------------------------- */

/**
 * Returns the current cookie-consent state so any component can gate behaviour
 * behind analytics / advertising consent.
 *
 * ```ts
 * const { analytics, advertising } = useCookieConsent()
 * ```
 */
export function useCookieConsent(): CookieConsentContextValue {
  return useContext(CookieConsentContext);
}

/* -------------------------------------------------------------------------- */
/*  Internal helpers                                                          */
/* -------------------------------------------------------------------------- */

function readStoredConsent(): CookieConsentState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (
      parsed !== null &&
      typeof parsed === 'object' &&
      'essential' in (parsed as Record<string, unknown>) &&
      'analytics' in (parsed as Record<string, unknown>) &&
      'advertising' in (parsed as Record<string, unknown>)
    ) {
      return parsed as CookieConsentState;
    }
    return null;
  } catch {
    return null;
  }
}

function writeConsent(state: CookieConsentState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Silently fail -- quota exceeded or private browsing.
  }
}

/* -------------------------------------------------------------------------- */
/*  AdSense Loader                                                            */
/* -------------------------------------------------------------------------- */

function AdSenseLoader(): React.JSX.Element | null {
  const { advertising } = useCookieConsent();
  const [loaded, setLoaded] = useState(false);
  const pathname = usePathname();
  const publisherId = getAdSensePublisherId();
  const hasConfiguredAdSlot = Boolean(
    process.env.NEXT_PUBLIC_ADSENSE_SLOT_CONTENT?.trim() ||
    process.env.NEXT_PUBLIC_ADSENSE_SLOT_RESULT?.trim() ||
    process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR?.trim() ||
    process.env.NEXT_PUBLIC_ADSENSE_SLOT_RESPONSIVE?.trim()
  );

  useEffect(() => {
    if (
      !advertising ||
      (!hasConfiguredAdSlot && !publisherId) ||
      loaded ||
      typeof window === 'undefined' ||
      !shouldLoadAdSense(window) ||
      process.env.NODE_ENV !== 'production'
    ) {
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]'
    );
    if (existing) {
      setLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.src = getAdSenseScriptSrc();
    script.async = true;
    script.crossOrigin = 'anonymous';
    document.head.appendChild(script);
    setLoaded(true);
    // pathname: a visitor who lands on a URL AdSense must not see can still get
    // ads on the next page they move to without a full load.
  }, [advertising, hasConfiguredAdSlot, loaded, pathname, publisherId]);

  return null;
}

/* -------------------------------------------------------------------------- */
/*  Google Analytics Loader                                                   */
/* -------------------------------------------------------------------------- */

function callGtag(...args: unknown[]): void {
  (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.(...args);
}

function GoogleAnalyticsLoader(): React.JSX.Element | null {
  const { analytics } = useCookieConsent();
  const [loaded, setLoaded] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const gaId = process.env.NEXT_PUBLIC_GA_ID;

    // Validate GA Measurement ID format to prevent script injection via
    // a compromised or misconfigured environment variable.
    const GA_ID_PATTERN = /^G-[A-Z0-9]+$/;
    if (
      !analytics ||
      loaded ||
      !gaId ||
      !GA_ID_PATTERN.test(gaId) ||
      typeof window === 'undefined' ||
      process.env.NODE_ENV !== 'production'
    ) {
      return;
    }

    installGaHitRedaction();

    // gtag.js loader
    const gtagScript = document.createElement('script');
    gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    gtagScript.async = true;
    document.head.appendChild(gtagScript);

    // gtag.js's standard queue, defined here rather than in an inline <script>
    // so nothing on the page depends on 'unsafe-inline' but Next's own
    // payload scripts (see src/lib/contentSecurityPolicy.ts).
    const gtagWindow = window as unknown as {
      dataLayer?: unknown[];
      gtag?: (...args: unknown[]) => void;
    };
    const dataLayer = (gtagWindow.dataLayer = gtagWindow.dataLayer ?? []);
    gtagWindow.gtag ??= function gtag() {
      // gtag.js reads the Arguments object itself, not an array copy of it.
      // eslint-disable-next-line prefer-rest-params
      dataLayer.push(arguments);
    };
    callGtag('js', new Date());
    callGtag('set', {
      page_location: pathOnlyUrl(window.location.href),
      page_referrer: pathOnlyUrl(document.referrer),
    });
    callGtag('config', gaId);
    setLoaded(true);
  }, [analytics, loaded]);

  // A loaded gtag.js cannot be unloaded, so a visitor who withdraws consent
  // mid-session is covered by Google's per-property off switch.
  useEffect(() => {
    if (!loaded) return;
    (window as unknown as Record<string, unknown>)[`ga-disable-${process.env.NEXT_PUBLIC_GA_ID}`] =
      !analytics;
  }, [analytics, loaded]);

  // Without this, events after a client-side navigation report the first page.
  useEffect(() => {
    if (loaded) callGtag('set', { page_location: pathOnlyUrl(window.location.href) });
  }, [loaded, pathname]);

  return null;
}

/* -------------------------------------------------------------------------- */
/*  Toggle Switch                                                             */
/* -------------------------------------------------------------------------- */

interface ToggleSwitchProps {
  id: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description: string;
}

function ToggleSwitch({
  id,
  checked,
  disabled = false,
  onChange,
  label,
  description,
}: ToggleSwitchProps): React.JSX.Element {
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <div className="flex-1 min-w-0">
        <label htmlFor={id} className="block text-sm font-semibold">
          {label}
        </label>
        <p className="mt-0.5 text-xs opacity-70">{description}</p>
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`
          relative inline-flex h-6 w-11 shrink-0 items-center rounded-full
          transition-colors duration-200 focus-visible:outline-none
          focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2
          ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}
          ${checked ? 'bg-accent' : 'neumorph-inset'}
        `}
      >
        <span
          className={`
            pointer-events-none inline-block h-4 w-4 rounded-full
            bg-white dark:bg-gray-200 shadow-md transition-transform duration-200
            ${checked ? 'translate-x-6' : 'translate-x-1'}
          `}
        />
      </button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Banner Component                                                          */
/* -------------------------------------------------------------------------- */

function CookieConsentBanner({
  onAcceptAll,
  onRejectNonEssential,
  onSavePreferences,
  initialAnalytics,
  initialAdvertising,
}: {
  onAcceptAll: () => void;
  onRejectNonEssential: () => void;
  onSavePreferences: (analytics: boolean, advertising: boolean) => void;
  initialAnalytics: boolean;
  initialAdvertising: boolean;
}): React.JSX.Element {
  const { t } = useLocale();
  const [expanded, setExpanded] = useState(false);
  const initialAnalyticsRef = useRef(initialAnalytics);
  const initialAdvertisingRef = useRef(initialAdvertising);
  const [analyticsChecked, setAnalyticsChecked] = useState(initialAnalyticsRef.current);
  const [advertisingChecked, setAdvertisingChecked] = useState(initialAdvertisingRef.current);
  const bannerRef = useRef<HTMLDivElement | null>(null);

  // The banner is fixed to the viewport bottom, so without this the last slice
  // of every page sits permanently underneath it. Reserve matching space while
  // the banner is mounted and release it once consent is given.
  useEffect(() => {
    const node = bannerRef.current;
    if (!node) return undefined;

    const reserveSpace = (height: number) => {
      document.body.style.paddingBottom = `${height}px`;
      // Also keep focus scrolling clear of the banner, so a focused field or
      // link is never hidden underneath it.
      document.documentElement.style.scrollPaddingBottom = `${height}px`;
    };

    reserveSpace(node.offsetHeight);

    const observer = new ResizeObserver(entries => {
      const size = entries[0]?.borderBoxSize?.[0];
      reserveSpace(size ? size.blockSize : node.offsetHeight);
    });
    observer.observe(node);

    return () => {
      observer.disconnect();
      document.body.style.paddingBottom = '';
      document.documentElement.style.scrollPaddingBottom = '';
    };
  }, []);

  return (
    <div
      ref={bannerRef}
      role="dialog"
      aria-modal="false"
      aria-label={t('cookie.banner.aria')}
      className="consent-banner-shell fixed inset-x-0 bottom-0 z-[9999] animate-slide-in-up pb-[env(safe-area-inset-bottom)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-2.5 sm:px-6 sm:py-3">
        {/* Detail lives here, not in the first view: the toggles plus the full
            cookie explanation and the TCF 2.2 note. */}
        {expanded && (
          <div
            id="cookie-preferences"
            className="neumorph-inset mb-3 max-h-[60dvh] space-y-1 overflow-y-auto overscroll-contain p-4"
          >
            <ToggleSwitch
              id="cookie-essential"
              checked={true}
              disabled={true}
              onChange={() => {}}
              label={t('cookie.option.essential.label')}
              description={t('cookie.option.essential.desc')}
            />

            <div className="border-t border-current/10" />

            <ToggleSwitch
              id="cookie-analytics"
              checked={analyticsChecked}
              onChange={setAnalyticsChecked}
              label={t('cookie.option.analytics.label')}
              description={t('cookie.option.analytics.desc')}
            />

            {GOOGLE_CMP_MANAGES_AD_CONSENT ? null : (
              <>
                <div className="border-t border-current/10" />

                <ToggleSwitch
                  id="cookie-advertising"
                  checked={advertisingChecked}
                  onChange={setAdvertisingChecked}
                  label={t('cookie.option.advertising.label')}
                  description={t('cookie.option.advertising.desc')}
                />
              </>
            )}

            <div className="border-t border-current/10 pt-3">
              <p className="text-xs leading-snug opacity-75">{t('cookie.banner.body')}</p>
              <p className="mt-1.5 text-[11px] leading-snug opacity-60">{t('cookie.note.tcf')}</p>
            </div>
          </div>
        )}

        {/* First view is a single compact strip: one sentence, the two consent
            actions, and a link to everything else. */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-6">
          <p className="min-w-0 text-[0.8125rem] leading-[1.35] sm:flex-1">
            <span className="font-semibold">{t('cookie.banner.title')}.</span>{' '}
            <span className="opacity-80">{t('cookie.banner.summary')}</span>{' '}
            <button
              type="button"
              onClick={() => setExpanded(prev => !prev)}
              aria-expanded={expanded}
              aria-controls="cookie-preferences"
              className="rounded font-medium text-accent underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              {t('cookie.action.managePreferences')}
            </button>
          </p>

          {/* Reject and Accept are the same size, weight and row position --
              rejecting must never be the harder path. */}
          <div className="flex items-center gap-2 sm:shrink-0 sm:gap-3">
            <button
              type="button"
              onClick={onRejectNonEssential}
              className="ui-btn-soft flex-1 justify-center whitespace-nowrap px-4 py-2 text-[0.8125rem] sm:flex-none sm:text-sm"
            >
              {t('cookie.action.rejectNonEssential')}
            </button>

            {expanded ? (
              <button
                type="button"
                onClick={() => onSavePreferences(analyticsChecked, advertisingChecked)}
                className="ui-btn-primary flex-1 justify-center whitespace-nowrap px-4 py-2 text-[0.8125rem] sm:flex-none sm:text-sm"
              >
                {t('cookie.action.savePreferences')}
              </button>
            ) : (
              <button
                type="button"
                onClick={onAcceptAll}
                className="ui-btn-primary flex-1 justify-center whitespace-nowrap px-4 py-2 text-[0.8125rem] sm:flex-none sm:text-sm"
              >
                {t('cookie.action.acceptAll')}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Provider (wraps the entire app)                                           */
/* -------------------------------------------------------------------------- */

export function CookieConsentProvider({ children }: { children: ReactNode }): React.JSX.Element {
  const [consentState, setConsentState] = useState<{
    consent: CookieConsentState;
    bannerVisible: boolean;
    hydrated: boolean;
  }>({
    consent: DEFAULT_CONSENT,
    bannerVisible: false,
    hydrated: false,
  });
  const { consent, bannerVisible, hydrated } = consentState;

  // Hydrate from localStorage on mount
  useEffect(() => {
    const stored = readStoredConsent();
    setConsentState({
      consent: stored ?? DEFAULT_CONSENT,
      bannerVisible: !stored,
      hydrated: true,
    });
  }, []);

  const persist = useCallback((next: CookieConsentState) => {
    setConsentState(prevState => ({
      ...prevState,
      consent: next,
      bannerVisible: false,
    }));
    writeConsent(next);
  }, []);

  const handleAcceptAll = useCallback(() => {
    persist({
      essential: true,
      analytics: true,
      advertising: true,
      consentedAt: new Date().toISOString(),
      tcfVersion: '2.2',
    });
  }, [persist]);

  const handleRejectNonEssential = useCallback(() => {
    persist({
      essential: true,
      analytics: false,
      advertising: false,
      consentedAt: new Date().toISOString(),
      tcfVersion: '2.2',
    });
  }, [persist]);

  const handleSavePreferences = useCallback(
    (analytics: boolean, advertising: boolean) => {
      persist({
        essential: true,
        analytics,
        advertising,
        consentedAt: new Date().toISOString(),
        tcfVersion: '2.2',
      });
    },
    [persist]
  );

  const openConsentBanner = useCallback(() => {
    setConsentState(prevState => ({
      ...prevState,
      bannerVisible: true,
    }));
  }, []);

  const contextValue = useMemo<CookieConsentContextValue>(
    () => ({
      analytics: consent.analytics,
      advertising: GOOGLE_CMP_MANAGES_AD_CONSENT || consent.advertising,
      openConsentBanner,
    }),
    [consent.analytics, consent.advertising, openConsentBanner]
  );

  return (
    <CookieConsentContext.Provider value={contextValue}>
      {children}

      {/* Dynamic script loaders -- only render after hydration */}
      {hydrated && (
        <>
          <AdSenseLoader />
          <GoogleAnalyticsLoader />
        </>
      )}

      {/* Banner -- only render after hydration to avoid flash */}
      {hydrated && bannerVisible && (
        <CookieConsentBanner
          onAcceptAll={handleAcceptAll}
          onRejectNonEssential={handleRejectNonEssential}
          onSavePreferences={handleSavePreferences}
          initialAnalytics={consent.analytics}
          initialAdvertising={consent.advertising}
        />
      )}
    </CookieConsentContext.Provider>
  );
}
