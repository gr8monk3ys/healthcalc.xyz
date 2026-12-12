import { CALCULATOR_CATALOG, CALCULATOR_HUBS } from '@/constants/calculatorCatalog';
import { getPublicSiteUrl } from '@/lib/site';

export const dynamic = 'force-static';

/** `/llms.txt` (llmstxt.org): a plain map of the site for AI assistants, built from the catalog. */
function buildLlmsTxt(): string {
  const site = getPublicSiteUrl();
  const categories = CALCULATOR_HUBS.map(hub => {
    const calculators = CALCULATOR_CATALOG.filter(calc => calc.hub === hub.slug).map(
      calc => `- [${calc.title}](${site}/${calc.slug}): ${calc.description}`
    );
    return calculators.length ? [`## ${hub.title}`, '', ...calculators].join('\n') : null;
  }).filter(section => section !== null);

  return [
    '# HealthCalc',
    '',
    `> HealthCalc is a free website of ${CALCULATOR_CATALOG.length} health and fitness calculators (BMI, body fat, TDEE, calorie deficit, macros, heart rate zones, pregnancy due dates and more) for anyone planning their nutrition, training or weight.`,
    '',
    'Every calculator is free to use without an account, is built on a published formula, and explains what the result means. Results are general information, not medical advice: talk to a qualified healthcare professional before changing your diet, exercise or treatment.',
    '',
    '- Pricing: free; the site is supported by ads.',
    `- All calculators by category: ${site}/calculators`,
    `- Guides and articles: ${site}/blog`,
    `- How the calculators are written and reviewed: ${site}/about/editorial`,
    '',
    ...categories.flatMap(section => [section, '']),
    'Made by Lorenzo Scaturchio (https://lscaturchio.xyz)',
    '',
  ].join('\n');
}

export function GET(): Response {
  return new Response(buildLlmsTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
