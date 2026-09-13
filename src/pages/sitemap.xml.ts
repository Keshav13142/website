import { getCollection } from 'astro:content';
import { site } from '../data/site';
import { discoverable } from '../lib/content-policy';

const escapeXml = (value: string) => value.replace(/[<>&'\"]/g, (character) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[character] ?? character);

export async function GET() {
  if (!site.url) return new Response(null, { status: 204 });

  const [projects, posts] = await Promise.all([
    getCollection('projects'),
    getCollection('posts'),
  ]);
  const publicProjects = discoverable(projects, 'public');
  // A post declaring another canonical URL is intentionally not a local discovery target.
  const publicPosts = discoverable(posts, 'public').filter((post) => !post.data.canonicalUrl);
  const tags = new Set(publicPosts.flatMap((post) => post.data.tags));
  const paths = [
    '/',
    '/experience',
    '/projects',
    '/posts',
    ...publicProjects.map((project) => `/projects/${project.id}`),
    ...publicPosts.map((post) => `/posts/${post.id}`),
    ...[...tags].map((tag) => `/tags/${encodeURIComponent(tag)}`),
  ];
  const urls = [...new Set(paths)].map((path) => `  <url><loc>${escapeXml(new URL(path, `${site.url}/`).toString())}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
