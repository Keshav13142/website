import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const visibility = z.enum(['public', 'private', 'unlisted']).default('public');

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    technologies: z.array(z.string()),
    featured: z.boolean().default(false),
    visibility,
    draft: z.boolean().default(false),
  }),
});

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    series: z.string().optional(),
    canonicalUrl: z.url().optional(),
    visibility,
    draft: z.boolean().default(false),
  }),
});

const journal = defineCollection({
  loader: glob({ base: './src/content/journal', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    visibility: z.enum(['public', 'private', 'unlisted']).default('private'),
    draft: z.boolean().default(true),
  }),
});

export const collections = { projects, posts, journal };
