import { getCollection } from 'astro:content';
import { site } from '../data/site';
import { discoverable } from '../lib/content-policy';

const escapeXml = (value: string) => value.replace(/[<>&'"]/g, (character) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[character] ?? character);

/** Public discovery deliberately excludes all presentation comparison routes. */
export async function GET() {
  if (!site.url) return new Response(null, { status: 204 });
  const posts = discoverable(await getCollection('posts'), 'public').filter((post) => !post.data.canonicalUrl);
  const paths = ['/', ...posts.map((post) => `/posts/${post.id}`)];
  const urls = paths.map((path) => `  <url><loc>${escapeXml(new URL(path, `${site.url}/`).toString())}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
