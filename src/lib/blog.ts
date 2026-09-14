import { getCollection, type CollectionEntry } from "astro:content";

export { getReadingMinutes } from "./reading-time";

type BlogPost = CollectionEntry<"blog">;

/** Return public posts newest first, which is the order used for adjacent article navigation. */
export const getPublishedPosts = async (): Promise<BlogPost[]> =>
  (await getCollection("blog", ({ data }) => !data.draft)).sort(
    (a, b) => b.data.publishedDate.valueOf() - a.data.publishedDate.valueOf(),
  );

/** In newest-first order, previous is newer and next is older. */
export const getAdjacentPosts = (posts: readonly BlogPost[], slug: string) => {
  const index = posts.findIndex((post) => post.data.slug === slug);
  return {
    previous: index > 0 ? posts[index - 1] : undefined,
    next: index >= 0 && index < posts.length - 1 ? posts[index + 1] : undefined,
  };
};
