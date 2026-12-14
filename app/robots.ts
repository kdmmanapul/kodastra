import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/**
 * AI / answer-engine crawlers, named explicitly so the welcome is deliberate.
 * Search & retrieval bots (OAI-SearchBot, ChatGPT-User, Claude-SearchBot,
 * Claude-User, PerplexityBot, Perplexity-User) fetch pages to answer
 * questions live; training bots (GPTBot, ClaudeBot, Google-Extended,
 * Applebot-Extended, CCBot) shape what models already know about Kodastra.
 * To opt out of training only, move those five into a `disallow: "/"` rule.
 */
const AI_CRAWLERS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
];

// A bot obeys only its most specific group, so each group repeats the rules.
// /concepts/ stays crawlable on purpose: crawlers must fetch those pages to
// see their X-Robots-Tag: noindex header (set in next.config.ts).
const rules = { allow: "/", disallow: ["/api/"] };

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", ...rules },
      { userAgent: AI_CRAWLERS, ...rules },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
