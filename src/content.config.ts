import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase kebab-case.");

const blog = defineCollection({
  loader: glob({
    base: "./src/content/blog",
    pattern: "**/*.md",
    // Astro defaults to the slug as ID and silently overwrites duplicates.
    // File paths never collide, so getPublishedPosts can report duplicate slugs.
    generateId: ({ entry }) => entry,
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    slug,
    draft: z.boolean().default(false),
    publishedDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
  }),
});

export const collections = { blog };
