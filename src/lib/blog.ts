import { getCollection, type CollectionEntry } from 'astro:content';

type BlogPost = CollectionEntry<'blog'>;

const wordsPerMinute = 200;

/** Return public posts newest first, which is the order used for adjacent article navigation. */
export const getPublishedPosts = async (): Promise<BlogPost[]> =>
  (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.publishedDate.valueOf() - a.data.publishedDate.valueOf(),
  );

/** Estimate reading time from Markdown prose: code blocks, tags, and Markdown punctuation are omitted. */
export const getReadingMinutes = (body: string): number => {
  const prose = body
    .replace(/^([`~])\1{2,}[^\n]*\n[\s\S]*?^\1{3,}\s*$/gm, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[`*_>#|~-]/g, ' ');
  const wordCount = prose.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)?/gu)?.length ?? 0;
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
};

/** In newest-first order, previous is newer and next is older. */
export const getAdjacentPosts = (posts: readonly BlogPost[], slug: string) => {
  const index = posts.findIndex((post) => post.data.slug === slug);
  return {
    previous: index > 0 ? posts[index - 1] : undefined,
    next: index >= 0 && index < posts.length - 1 ? posts[index + 1] : undefined,
  };
};
