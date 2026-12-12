import { describe, expect, it } from 'vitest';
import { GET, dynamic } from './route';
import { CALCULATOR_CATALOG, CALCULATOR_HUBS } from '@/constants/calculatorCatalog';

describe('/llms.txt', () => {
  it('is static plain text', () => {
    expect(dynamic).toBe('force-static');
    expect(GET().headers.get('content-type')).toBe('text/plain; charset=utf-8');
  });

  it('opens with the site name and a one-line summary', async () => {
    const lines = (await GET().text()).split('\n');
    expect(lines[0]).toBe('# HealthCalc');
    expect(lines[2]).toMatch(/^> /);
  });

  it('links every calculator, grouped under its category', async () => {
    const text = await GET().text();
    for (const hub of CALCULATOR_HUBS) {
      expect(text).toContain(`## ${hub.title}`);
    }
    const missing = CALCULATOR_CATALOG.filter(
      calc => !text.includes(`(https://www.healthcalc.xyz/${calc.slug})`)
    );
    expect(missing.map(calc => calc.slug)).toEqual([]);
  });

  it('keeps the medical disclaimer and names the maker', async () => {
    const text = await GET().text();
    expect(text).toMatch(/not medical advice/i);
    expect(text).toContain('Made by Lorenzo Scaturchio (https://lscaturchio.xyz)');
  });
});
