/**
 * @vitest-environment jsdom
 */
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import Footer from './Footer';

vi.mock('@/context/LocaleContext', () => ({
  useLocale: () => ({ t: (key: string) => key, localizePath: (path: string) => path }),
}));
vi.mock('@/components/CookieConsent', () => ({
  useCookieConsent: () => ({ openConsentBanner: () => {} }),
}));

describe('Footer', () => {
  it('credits the maker with a link to his site', () => {
    render(<Footer />);

    expect(screen.getByRole('link', { name: 'Lorenzo Scaturchio' })).toHaveAttribute(
      'href',
      'https://lscaturchio.xyz'
    );
    expect(screen.getByText(/Built by/)).toBeInTheDocument();
  });

  it('keeps the medical disclaimer', () => {
    render(<Footer />);

    expect(screen.getByText('footer.medicalDisclaimer')).toBeInTheDocument();
  });
});
