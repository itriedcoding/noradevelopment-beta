import type { NextRequest } from "next/server";

export function GET(request: NextRequest) {
  const base = "https://nora-dev.example.com";
  return new Response(`User-agent: *
Allow: /
Sitemap: ${base}/sitemap.xml
`, {
    headers: { "Content-Type": "text/plain" },
  });
}
