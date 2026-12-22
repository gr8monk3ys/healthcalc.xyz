/**
 * @vitest-environment jsdom
 */
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CALCULATOR_CATALOG, CALCULATOR_HUBS } from '@/constants/calculatorCatalog';
import CalculatorCategoriesPage from './page';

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

vi.mock('@/components/Breadcrumb', () => ({
  default: ({ customItems }: { customItems: Array<{ name: string; path: string }> }) => (
    <nav data-testid="breadcrumb">{customItems.map(item => item.name).join(' > ')}</nav>
  ),
}));

describe('Calculator Categories Page', () => {
  it('renders heading, breadcrumb, and category links', () => {
    render(<CalculatorCategoriesPage />);

    expect(
      screen.getByRole('heading', { name: `All ${CALCULATOR_CATALOG.length} Calculators` })
    ).toBeInTheDocument();
    expect(screen.getByTestId('breadcrumb')).toHaveTextContent('Home > Calculators');

    const categoryLinks = Array.from(document.querySelectorAll('a[href^="/calculators/"]')).filter(
      link => link.getAttribute('href') !== '/calculators'
    );

    expect(categoryLinks).toHaveLength(CALCULATOR_HUBS.length);
  });

  it('lists every calculator under its hub', () => {
    render(<CalculatorCategoriesPage />);

    expect(screen.getByRole('heading', { name: 'Weight Loss & Management' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Body Composition' })).toBeInTheDocument();
    for (const { slug, title } of CALCULATOR_CATALOG) {
      expect(screen.getByRole('link', { name: title })).toHaveAttribute('href', `/${slug}`);
    }
  });
});
