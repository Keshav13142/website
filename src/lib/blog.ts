import { getCollection, type CollectionEntry } from "astro:content";

export { getReadingMinutes } from "./reading-time";

type BlogPost = CollectionEntry<"blog">;

/** Return public posts newest first, which is the order used for adjacent article navigation. */
export const getPublishedPosts = async (): Promise<BlogPost[]> =>
  (await getCollection("blog", ({ data }) => !data.draft)).sort(
    (a, b) => b.data.publishedDate.valueOf() - a.data.publishedDate.valueOf(),
  );
