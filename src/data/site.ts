/** What search engines and AI assistants are told about the site as a whole. */
export const SITE = {
  name: 'Hugo Corta',
  handle: '@hugocxl',
  /** The one line about me, as the home page says it. */
  summary:
    'Hugo Corta (hugocxl) is a product engineer and CTO at Vitruve. He runs a personal software studio, which makes native apps for the Mac and iPhone and the open-source tools and libraries behind them, and leads Madrid Tech Valley, the community in Madrid for tech builders.',
  job: { title: 'CTO', company: 'Vitruve', url: 'https://vitruve.fit' }
}

/**
 * AI crawlers and agents named in robots.txt. Everything is allowed, training included; to keep
 * search and retrieval only, move the training crawlers (GPTBot, ClaudeBot, Google-Extended,
 * Applebot-Extended, CCBot, meta-externalagent) to a Disallow group in src/lib/seo.ts.
 */
export const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
  'Bingbot',
  'Amazonbot',
  'meta-externalagent',
  'DuckAssistBot',
  'MistralAI-User'
]
