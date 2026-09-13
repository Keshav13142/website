<!--
SPDX-FileCopyrightText: 2026 Keshav S

SPDX-License-Identifier: MIT
-->

# Architecture

- **Framework:** Astro with strict TypeScript and static output.
- **Runtime:** Bun with a committed lockfile. Wrangler is a pinned development dependency used only for deliberate Cloudflare Pages deployment.
- **Pages:** `/` is the personal homepage. `/blog` and `/blog/[slug]` come from one Astro Markdown collection.
- **Content:** `src/data/` holds personal copy. `src/content/blog/` contains authored Markdown. Each post has required title, description, lowercase kebab-case slug, and publication date; `draft` defaults to false. A small shared helper selects only non-drafts for pages, search, and sitemap.
- **Markdown:** Astro’s built-in Shiki integration renders server-side syntax highlighting with GitHub light and dark themes. Public blog images live in `public/blog/`. No MDX, Mermaid, or client-side highlighter is present.
- **Shared frame:** `BaseLayout` owns a restrained developer-notes visual system: dark graphite and warm light palettes, mono typography, a 54rem reading frame, quiet ruled sections, and one semantic header used by homepage, blog index, and articles. Static document navigation loads a new document; this is not SPA navigation.
- **Theme and icons:** a short inline script applies a saved choice before paint. One browser script updates the icon button, storage, OS changes before a choice, and `theme-color`. Brand and Lucide artwork is held locally under `public/icons/` with source and license notices.
- **Delivery:** `SITE_URL=https://profile.keshav11.dev` enables canonical URLs and a sitemap containing `/`, `/blog`, and only real non-draft blog routes. The build removes `dist/` before Astro writes the artifact.
- **CI/CD:** Codeberg branch protection is enabled outside the repository for PR-only, no-direct-push production changes. After Codeberg grants `ci.codeberg.org` access and the repository is enabled, Woodpecker runs the frozen Bun quality gates plus REUSE validation on PRs and pushes. Only a passing push to protected `main` receives Cloudflare credentials and deploys `dist/` to Pages project `my-website`. Until then, a local Wrangler command is the manual production fallback.
- **Licensing:** REUSE metadata declares original code/design/docs MIT and authored blog prose CC BY 4.0. Third-party icon assets keep their own license metadata and notices.

No database, CMS, backend, SPA, client framework, analytics, CSS framework, private publishing mode, or test harness is needed.

Architecture status: FINALIZED
