# Keshav S

A small static personal website, built with Astro, TypeScript, plain CSS, and Bun. It has five deliberately different presentations at `/v1` through `/v5`. The root route is a chooser. Comparison routes are noindex and do not appear in a sitemap.

## Run it

```bash
bun install --frozen-lockfile
bun run dev
bun run check
bun run test
bun run build
bun run test:build
bun run preview
```

`bun run build` always creates a clean public artifact. `bun run build:private` can include private Markdown but is not authentication. Deploy a private artifact only behind Cloudflare Access or an authenticated reverse proxy.

## Content

`src/data/` holds the small shared personal view. `src/content/posts/` and `src/content/journal/` remain ready for future Markdown. Journal entries default to private drafts. Public routes are generated only through `src/lib/content-policy.ts`; unlisted entries are routable but not private.

The five adapters in `src/designs/` consume the same typed view. Add a real writing route only after there is authored content. Reference PDFs are local source material, never public assets.
