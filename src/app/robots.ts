import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/**
 * Search and AI crawlers explicitly allowed. Blocking any of these removes the site from that
 * assistant's answers. List checked Dec 2026 (searchenginejournal.com AI crawler list).
 * User-triggered fetchers (ChatGPT-User, Claude-User, Perplexity-User) may ignore robots.txt anyway.
 */
const AI_CRAWLERS = [
  // OpenAI: ChatGPT search index, user fetches, training
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  // Anthropic: Claude search index, user fetches, training
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Google (Search + Gemini grounding/training control)
  "Googlebot",
  "Google-Extended",
  // Microsoft Bing (also powers Copilot and ChatGPT web results)
  "Bingbot",
  // Apple (Siri / Spotlight / Apple Intelligence)
  "Applebot",
  "Applebot-Extended",
  // Meta AI
  "meta-externalagent",
  "meta-webindexer",
  // Amazon (Alexa / Rufus)
  "Amazonbot",
  "Amzn-SearchBot",
  // Others that feed AI answers
  "DuckAssistBot",
  "DuckDuckBot",
  "MistralAI-User",
  "MistralAI-Index",
  "ExaSearchBot",
  "YouBot",
  "cohere-ai",
  "CCBot",
  "Diffbot",
  "Slurp",
  "Yandex",
] as const;

export default function robots(): MetadataRoute.Robots {
  if (process.env.NEXT_PUBLIC_REDESIGN_PREVIEW === "1") return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/student-feedback/", "/student-feedback", "/admin/", "/admin"],
      },
      ...AI_CRAWLERS.map((bot) => ({
        userAgent: bot,
        allow: "/" as const,
        disallow: ["/student-feedback/", "/student-feedback", "/admin/", "/admin"],
      })),
    ],
    sitemap: "https://rajinikanthvadla.com/sitemap.xml",
    host: "https://rajinikanthvadla.com",
  };
}
