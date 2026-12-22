import { render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { SearchPage } from './SearchPage';

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock('@/context/LocaleContext', () => ({
  useLocale: () => ({ locale: 'en', localizePath: (path: string) => path }),
}));

describe('SearchPage', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '/search?q=protein');
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        json: () =>
          Promise.resolve({
            protein: {
              title: 'Protein Intake Calculator',
              description: 'Estimate daily protein needs.',
              url: '/protein',
              type: 'calculator',
              category: 'Nutrition',
              tags: ['protein'],
            },
          }),
      })
    );
  });

  it('lists each result once, with no dropdown over the list', async () => {
    render(<SearchPage />);

    await waitFor(() =>
      expect(screen.getAllByRole('link', { name: /Protein Intake Calculator/ })).toHaveLength(1)
    );
  });
});
