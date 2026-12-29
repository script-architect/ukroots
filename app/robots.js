import { SITE } from "@/lib/site";

// Named on purpose: search and AI assistants are welcome to read and cite the site.
const AI = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot",
  "Perplexity-User", "Google-Extended", "Applebot-Extended", "meta-externalagent", "Meta-ExternalFetcher",
  "Amazonbot", "DuckAssistBot", "MistralAI-User", "CCBot",
];

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/" }, { userAgent: AI, allow: "/" }],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
