import { describe, expect, it } from 'vitest';
import robots from './robots';

const DISALLOW = ['/api/', '/admin/', '/dev/'];

// Answer engines (ChatGPT search, Claude, Perplexity, Gemini, Copilot, Apple,
// DuckDuckGo, Amazon, Mistral) fetch pages through these agents. A named group
// replaces the `*` group for that bot, so each one must repeat the Disallows.
const AI_AGENTS = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'Claude-SearchBot',
  'Claude-User',
  'ClaudeBot',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Bingbot',
  'DuckAssistBot',
  'Amzn-SearchBot',
  'MistralAI-User',
];

const rules = () => {
  const { rules } = robots();
  return Array.isArray(rules) ? rules : [rules];
};

describe('robots.txt', () => {
  it('points at the sitemap on the canonical host', () => {
    expect(robots().sitemap).toBe('https://www.healthcalc.xyz/sitemap.xml');
  });

  it('lets every crawler in while keeping API and dev areas out', () => {
    expect(rules().find(rule => rule.userAgent === '*')).toEqual({
      userAgent: '*',
      allow: '/',
      disallow: DISALLOW,
    });
  });

  it.each(AI_AGENTS)('has an explicit allow group for %s with the same disallows', agent => {
    const group = rules().find(rule =>
      ([] as string[]).concat(rule.userAgent ?? []).includes(agent)
    );
    expect(group).toMatchObject({ allow: '/', disallow: DISALLOW });
  });
});
