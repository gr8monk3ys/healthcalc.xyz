import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CONTACT_EMAIL } from './contact';

// info@ and support@healthcalc.xyz were not inboxes the owner reads. Every
// address a visitor sees now reaches his Gmail, tagged "+healthcalc".
describe('contact address', () => {
  it("is the owner's Gmail, tagged for HealthCalc", () => {
    expect(CONTACT_EMAIL).toBe('lorenzosca7+healthcalc@gmail.com');
  });

  it.each([
    'src/app/(default)/contact/page.tsx',
    'src/app/(default)/terms/page.tsx',
    'src/app/(default)/disclaimer/page.tsx',
    'src/app/(default)/privacy/page.tsx',
    'src/app/(default)/embed-terms/page.tsx',
    'src/components/calculators/EmbedCalculator.tsx',
  ])('%s shows no healthcalc.xyz mailbox', file => {
    expect(readFileSync(file, 'utf8')).not.toMatch(/(info|support)@healthcalc\.xyz/);
  });
});
