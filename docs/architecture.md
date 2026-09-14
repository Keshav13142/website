# Architecture

- **Framework:** Astro with strict TypeScript and static output.
- **Runtime:** Bun with a committed lockfile. Wrangler is a pinned development dependency used only for deliberate Cloudflare Pages deployment.
- **Pages:** `/` is the personal homepage, `/work` renders verified experience from centralized typed data, and `/blog` plus `/blog/[slug]` come from one Astro Markdown collection.
- **Content:** `src/data/` holds personal copy and verified work history. `src/content/blog/` contains authored Markdown. Each post has required title, description, lowercase kebab-case slug, and publication date; `draft` defaults to false. A small shared helper selects only non-drafts for pages, search, sitemap, and newest-first adjacent article navigation. Reading time is estimated from Markdown prose at 200 words per minute, omitting code blocks and markup, with a one-minute minimum.
- **Markdown:** Astro’s built-in Shiki integration renders server-side syntax highlighting with GitHub light and dark themes. Public blog images live in `public/blog/`. No MDX, Mermaid, or client-side highlighter is present.
- **Shared frame:** `BaseLayout` owns a restrained developer-notes visual system: dark graphite and warm light palettes, mono typography, a 54rem reading frame, quiet ruled sections, and one semantic header used by every page. `/work` and `/blog` use deterministic Home back links; articles use a Blogs back link plus only available adjacent published-post links. Article prose is constrained inside the shared outer frame. Static document navigation loads a new document; this is not SPA navigation.
- **Theme and keyboard behavior:** a short inline script applies a saved light/dark choice before paint. A browser script updates original inline sun/moon SVGs, storage, OS changes before a choice, and `theme-color`. Header shortcuts `h`, `b`, and `w` are ignored for editable controls and modified keystrokes. Blog search is progressive enhancement: without JavaScript its guidance is visible; with JavaScript `/` opens a floating search and arrows or `j`/`k` navigate a visibly selected row.
- **Delivery:** `SITE_URL=https://profile.keshav11.dev` enables canonical URLs and a sitemap containing `/`, `/work`, `/blog`, and only real non-draft blog routes. The build removes `dist/` before Astro writes the artifact.
- **CI/CD:** Codeberg branch protection is enabled outside the repository for PR-only, no-direct-push production changes. Woodpecker runs frozen Bun quality gates on PRs and pushes. Only a passing push to protected `main` receives Cloudflare credentials and deploys `dist/` to Pages project `my-website`. Manual Wrangler deployment remains available while hosted CI is inactive.
- **License:** Current original repository material is MIT-licensed under the root `LICENSE.md`.

No database, CMS, backend, SPA, client framework, analytics, CSS framework, private publishing mode, or test harness is needed.

Architecture status: FINALIZED
