import { existsSync } from 'node:fs';
import { join } from 'node:path';
/**
 * @vitest-environment jsdom
 */
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CALCULATOR_CATALOG } from '@/constants/calculatorCatalog';
import Home from './page';

vi.mock('next/link', () => ({
  default: ({
    children,
    href,
    className,
  }: {
    children: React.ReactNode;
    href: string;
    className?: string;
  }) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));

vi.mock('@/components/CalculatorCard', () => ({
  default: ({ title, path }: { title: string; path: string }) => (
    <a href={path} data-testid="featured-card">
      {title}
    </a>
  ),
}));

describe('Home Page', () => {
  it('renders hero copy and primary navigation links', () => {
    render(<Home />);

    expect(
      screen.getByRole('heading', {
        name: `BMI, body fat, TDEE, and ${CALCULATOR_CATALOG.length - 3} more health calculators`,
      })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Browse Calculators' })).toHaveAttribute(
      'href',
      '/calculators'
    );
    expect(screen.getByRole('link', { name: /Read the Guides/i })).toHaveAttribute('href', '/blog');
    expect(
      screen.getByRole('link', { name: /Search calculators, guides, and blog posts/i })
    ).toHaveAttribute('href', '/search');
  });

  it('renders all featured calculator cards and blog previews', () => {
    render(<Home />);

    const featuredCards = screen.getAllByTestId('featured-card');
    expect(featuredCards).toHaveLength(6);
    expect(screen.getByRole('link', { name: 'Body Fat Calculator' })).toHaveAttribute(
      'href',
      '/body-fat'
    );
    expect(screen.getByRole('link', { name: 'BMI Calculator' })).toHaveAttribute('href', '/bmi');
    expect(
      screen.getByRole('link', { name: /5 Myths About Calorie Deficits Debunked/i })
    ).toHaveAttribute('href', '/blog/calorie-deficit-myths');
    expect(screen.getByRole('link', { name: /Explore All Guides and Articles/i })).toHaveAttribute(
      'href',
      '/blog'
    );
  });

  it('renders the narrated demo video near the top', () => {
    render(<Home />);

    const video = screen.getByLabelText('HealthCalc demo video');
    expect(video.tagName).toBe('VIDEO');
    expect(video).toHaveAttribute('controls');
    expect(video).toHaveAttribute('preload', 'none');
    expect(video).toHaveAttribute('poster', '/videos/healthcalc-demo-poster.jpg');
    expect(video.querySelector('source')).toHaveAttribute('src', '/videos/healthcalc-demo.mp4');
    const captions = video.querySelector('track');
    expect(captions).toHaveAttribute('kind', 'captions');
    expect(captions).toHaveAttribute('src', '/videos/healthcalc-demo.vtt');
    for (const file of [
      'healthcalc-demo.mp4',
      'healthcalc-demo.vtt',
      'healthcalc-demo-poster.jpg',
    ]) {
      expect(existsSync(join(process.cwd(), 'public', 'videos', file))).toBe(true);
    }
  });

  it('renders trust signals and Why HealthCalc section', () => {
    const { container } = render(<Home />);

    expect(container.textContent).toContain(`${CALCULATOR_CATALOG.length} Calculators`);
    expect(container.textContent).toContain('Evidence-Based Formulas');
    expect(container.textContent).toContain('100% Free');
    expect(screen.getByRole('heading', { name: /Why HealthCalc/i })).toBeInTheDocument();
  });
});
