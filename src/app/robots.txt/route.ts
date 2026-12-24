import { SITE_URL } from "@/data/seo";

export const dynamic = "force-static";

const AI_AND_SEARCH_BOTS = [
  "Googlebot",
  "Bingbot",
  "Applebot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
];

const DISALLOW_PATHS = ["/api/", "/admin/", "/thank-you"];

function buildGroup(userAgent: string): string {
  return [
    `User-agent: ${userAgent}`,
    "Allow: /",
    ...DISALLOW_PATHS.map((p) => `Disallow: ${p}`),
    "Content-Signal: search=yes, ai-input=yes, ai-train=no",
  ].join("\n");
}

export function GET() {
  const body = [
    ...AI_AND_SEARCH_BOTS.map(buildGroup),
    buildGroup("*"),
    "",
    `Host: ${SITE_URL}`,
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n\n");

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
