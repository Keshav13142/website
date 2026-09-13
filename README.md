# Keshav S

A small public static personal website built with Astro, TypeScript, plain CSS, and Bun. It has a homepage and a blog for real Markdown posts.

## Run it

```bash
bun install --frozen-lockfile
bun run dev
bun run lint
bun run check
bun run build
bun run preview
```

`bun run build` deletes `dist/` before creating the public static artifact. Set the optional non-secret `SITE_URL` in `.env` when canonical URLs and the sitemap need an absolute base URL.

## Content

Personal copy lives in `src/data/`. Add authored Markdown posts to `src/content/blog/`; their frontmatter requires `title`, `description`, and `publishedDate`, with optional `updatedDate`. Astro creates `/blog/[slug]` routes and includes them in the sitemap when `SITE_URL` is set.

Reference PDFs are local source material and never public assets. The repository is private, but deploy the generated output as a public static site.
