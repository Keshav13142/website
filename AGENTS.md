# Working on this site

Read this file, the current diff, and local reference PDFs before changing factual content. This is a static Astro site with strict TypeScript, plain CSS, Vite+, Bun, and Markdown collections. Keep it that way unless the task explicitly changes the architecture.

## Content and privacy

Source documents establish facts. Do not invent employers, dates, outcomes, projects, technology claims, links, anecdotes, or metrics. This site is personal first, not a resume. Keep professional detail brief and point to verified LinkedIn when detail belongs there. Interests must remain supported by local evidence: editor/Linux setup, a self-hosted home server, modest workflow automation, and thoughtful exploration of AI tools.

Never publish phone numbers, credentials, hosts, IPs, private links, reference PDFs, or source material. Do not copy `reference/` into public assets. The repository and generated site are public.

Blog posts are public `.md` files under `src/content/blog/`. They require a unique lowercase single-segment kebab-case `slug`; `draft` defaults to false, while `draft: true` must stay out of generated routes, listings, search, sitemap, and output. Use Astro’s built-in Markdown and Shiki support; do not add MDX, client rendering, or a diagram framework for ordinary posts.

## Design and interaction

`/` is the homepage. `/blog` lists only real non-draft Markdown entries; `/work` presents only verified work history from `src/data/experience.ts`. Do not add fake posts, galleries, resume pages, metric heroes, dashboards, terminal imitations, stock imagery, trackers, or client frameworks.

Use semantic HTML, visible keyboard focus, responsive layouts, reduced motion, and plain-text navigation. The theme control uses original inline sun/moon SVGs with an accessible action label. Header shortcuts `h`, `b`, and `w` navigate; `t` toggles the theme. Ignore all modified keys and shortcuts from editable controls. Blog shortcuts use `/`, Escape, arrows, `j`/`k`, and Enter without interfering with text entry. Keep the shared frame stable across pages.

## Delivery

`main` is production source of truth. Work from a feature branch, open a PR, review it, and merge only when satisfied. GitHub branch protection is configured outside this repository: require PRs and passing checks; deny direct and force pushes; retain solo manual review. Do not bypass it.

The checked-in GitHub Actions workflow uses the `ubuntu-latest` runner and `mise` (`mise.toml` + `mise.lock`). For PRs targeting `main` and pushes to `main`, it runs `mise run setup`, `mise run check` (`vp check`, Astro/TypeScript, Stylelint, and Astro formatting), `mise run test`, and `mise run build`. Only a successful `main` push deploys to Cloudflare Pages project `my-website`. There are no preview deployments. Add `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` as repository Actions secrets. Repository secret values are CI-only and must appear only in the deployment step. Set the repository variable `PAGES_DEPLOY_ENABLED` to `true` after disabling the previous deployment workflow. Until deployment is enabled, use the manual Wrangler fallback with separately authorized local credentials, and never commit them.

## Commands and hygiene

Prefer `mise install --locked`, `mise run setup`, `mise run check`, `mise run test`, `mise run build`, and `mise run verify` (or the underlying `bun install --frozen-lockfile`, `bunx vp check`, `bunx vp test`, `bunx vp run framework-check`, `bunx vp run styles`, `bunx vp run format:astro`, and `SITE_URL=https://keshav11.dev bunx vp run build`). Vite+ is a project dependency, not a global install, so always run it through `bunx`. `bunx vp build` is Vite’s built-in build and cannot currently drive Astro; use `bunx vp run build` for this site. Inspect UI changes in a browser at desktop and mobile sizes, in both themes, with keyboard focus. The Astro build deletes `dist/` first.

Keep changes focused. Do not commit unless asked. Run `git diff --check` and confirm no staged files before handoff. Do not create or maintain progress documents.
