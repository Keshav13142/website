import { site } from "@/data/site";
import { getPublishedPosts } from "@/lib/blog";

const escapeXml = (value: string) =>
  value.replace(
    /[<>&'"]/g,
    (character) =>
      ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[character] ??
      character,
  );

export async function GET() {
  if (!site.url) return new Response(null, { status: 204 });
  const posts = await getPublishedPosts();
  const paths = ["/", "/blog", "/work", ...posts.map((post) => `/blog/${post.data.slug}`)];
  const urls = paths
    .map((path) => `  <url><loc>${escapeXml(new URL(path, `${site.url}/`).toString())}</loc></url>`)
    .join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
}
