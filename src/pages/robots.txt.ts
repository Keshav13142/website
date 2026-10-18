import { site } from "@/data/site";

export function GET() {
  // Advertise the sitemap only when SITE_URL is set, matching sitemap.xml.
  const sitemap = site.url ? `\nSitemap: ${site.url}/sitemap.xml\n` : "";
  return new Response(`User-agent: *\nAllow: /\n${sitemap}`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
