/**
 * Environment-aware robots.txt
 * - Staging / non-production: blocks all crawlers (Disallow: /)
 * - Production: set PUBLIC_ALLOW_INDEXING=true to allow indexing
 */
export const prerender = true;

export function GET() {
  const allowIndexing = import.meta.env.PUBLIC_ALLOW_INDEXING === "true";
  const body = allowIndexing
    ? "User-agent: *\nAllow: /"
    : "User-agent: *\nDisallow: /";

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
