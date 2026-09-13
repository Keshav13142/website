# Architecture

- **Framework:** Astro with strict TypeScript and static output.
- **Runtime:** Bun with a committed `bun.lock`.
- **Pages:** `/` is the personal homepage. `/blog` and `/blog/[slug]` come from one Astro Markdown collection.
- **Content:** `src/data/` holds the personal copy. `src/content/blog/` accepts only title, description, published date, and optional updated date.
- **Shared frame:** `BaseLayout` owns the palette tokens, narrow frame, and one semantic header used by the homepage, blog index, and articles. Static document navigation replaces only the body content; it is not SPA navigation.
- **Theme:** a short inline script applies a saved choice before paint. One browser script updates the icon button, storage, OS changes before a choice, and `theme-color`.
- **Delivery:** the build removes `dist/` before Astro writes the public artifact. `SITE_URL` enables canonical URLs and a sitemap containing only `/`, `/blog`, and real blog routes.

No database, CMS, backend, SPA, client framework, analytics, CSS framework, private publishing mode, or test harness is needed.

Architecture status: FINALIZED
