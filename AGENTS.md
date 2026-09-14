# Working on this site

Read `README.md`, `docs/architecture.md`, the current diff, and local reference PDFs before changing factual content. This is a static Astro site with strict TypeScript, plain CSS, Vite+, Bun, and Markdown collections. Keep it that way unless the task explicitly changes the architecture.

## Content and privacy

Source documents establish facts. Do not invent employers, dates, outcomes, projects, technology claims, links, anecdotes, or metrics. This site is personal first, not a resume. Keep professional detail brief and point to verified LinkedIn when detail belongs there. Interests must remain supported by local evidence: editor/Linux setup, a self-hosted home server, modest workflow automation, and thoughtful exploration of AI tools.

Never publish phone numbers, credentials, hosts, IPs, private links, reference PDFs, or source material. Do not copy `reference/` into public assets. The repository is private, but the generated site is public.

Blog posts are public `.md` files under `src/content/blog/`. They require a unique lowercase single-segment kebab-case `slug`; `draft` defaults to false, while `draft: true` must stay out of generated public outputs. Use Astro’s built-in Markdown and Shiki support; do not add MDX, client rendering, or a diagram framework for ordinary posts.

## Design and interaction

`/` is the homepage. `/blog` lists only real non-draft Markdown entries; `/work` presents only verified work history from `src/data/experience.ts`. Do not add fake posts, galleries, resume pages, metric heroes, dashboards, terminal imitations, stock imagery, trackers, or client frameworks.

Use semantic HTML, visible keyboard focus, responsive layouts, reduced motion, and plain-text navigation. The theme control uses original inline sun/moon SVGs with an accessible action label. Header shortcuts are intentional: `h`, `b`, and `w` navigate and `t` toggles the theme when focus is not editable; ignore all modified keys. Blog shortcuts use `/`, Escape, arrows, `j`/`k`, and Enter without interfering with text entry. Keep the shared frame stable across pages.

## Delivery and licensing

`main` is production source of truth. Work from a feature branch, open a PR, review it, and merge only when satisfied. Codeberg branch protection is configured outside this repository: require PRs and passing checks; deny direct and force pushes; retain solo manual review. Do not bypass it.

The checked-in Forgejo Actions workflow uses Codeberg’s `codeberg-small` runner and pins Bun 1.4.0 plus Vite+ 0.3.1. It runs frozen install, `vp check`, `vp test`, Astro/TypeScript and Stylelint checks, and the clean Astro build for PRs targeting `main` and pushes to `main`; only a successful `main` push deploys to Cloudflare Pages project `my-website`. There are no preview deployments. Enable Actions manually in Codeberg Settings → Units, then add `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` as repository Actions secrets. Cloudflare credentials are CI secrets only and must appear only in the deployment step. Keep `.woodpecker.yml` as a dormant fallback, and enable only one deployment integration at a time. Use the documented manual Wrangler fallback until Forgejo Actions is active.

Current original repository material is MIT-licensed under `LICENSE.md`.

## Commands and hygiene

Use Vite+: `vp install --frozen-lockfile`, `vp check`, `vp test`, `vp run framework-check`, `vp run styles`, and `SITE_URL=… vp run build`. Vite+ delegates package operations to the declared Bun package manager. `vp build` is Vite’s built-in build and cannot currently drive Astro; use `vp run build` for this site. Inspect UI changes in a browser at desktop and mobile sizes, in both themes, with keyboard focus. The Astro build deletes `dist/` first.

Keep changes focused. Do not commit unless asked. Run `git diff --check` and confirm no staged files before handoff. Do not create or maintain a progress document; architecture notes belong in `docs/architecture.md` and operating instructions belong here or in `README.md`.
