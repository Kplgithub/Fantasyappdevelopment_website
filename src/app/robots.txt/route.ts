import { NextResponse } from "next/server";

export const dynamic = "force-static";

export function GET() {
  const baseUrl = "https://fantasyappdevelopment.com";

  const content = `# https://www.robotstxt.org/robotstxt.html

# Group 1: Allow all search engines and AI assistants to crawl public pages
User-agent: *
Allow: /
Disallow: /_next/
Disallow: /static/
Disallow: /api/

# Group 2: Prevent aggressive AI training scrapers from bulk data harvesting (optional, but industry-standard)
User-agent: GPTBot
Disallow: /

User-agent: ClaudeBot
Disallow: /

User-agent: CCBot
Disallow: /

# Host & Sitemap references
Host: ${baseUrl}
Sitemap: ${baseUrl}/sitemap.xml

# LLM Metadata reference for AI search engines (Perplexity, ChatGPT Search, Gemini)
LLMs: ${baseUrl}/llms.txt
`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
