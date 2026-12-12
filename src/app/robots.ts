import type { MetadataRoute } from 'next';
import { getPublicSiteUrl } from '@/lib/site';

const DISALLOW = ['/api/', '/admin/', '/dev/'];

// Search and answer-engine crawlers (ChatGPT search, Claude, Perplexity, Gemini,
// Copilot, Apple, DuckDuckGo, Amazon, Mistral). Named so they are welcome
// explicitly; a named group replaces `*` for that bot, so it repeats DISALLOW.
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

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: DISALLOW },
      ...AI_AGENTS.map(userAgent => ({ userAgent, allow: '/', disallow: DISALLOW })),
      { userAgent: ['AhrefsBot', 'SemrushBot', 'MJ12bot'], crawlDelay: 10 },
      { userAgent: 'Googlebot-Image', allow: '/images/' },
    ],
    sitemap: `${getPublicSiteUrl()}/sitemap.xml`,
  };
}
