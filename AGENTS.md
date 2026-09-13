<!--
SPDX-FileCopyrightText: 2026 Keshav S

SPDX-License-Identifier: MIT
-->

# Working on this site

Read `README.md`, `docs/architecture.md`, the current diff, and local reference PDFs before changing factual content. This is a static Astro site with strict TypeScript, plain CSS, Bun, and Markdown collections. Keep it that way unless the task explicitly changes the architecture.

## Content and privacy

Source documents establish facts. Do not invent employers, dates, outcomes, projects, technology claims, links, anecdotes, or metrics. The site is personal first, not a resume. Keep professional mention brief and point to verified LinkedIn when detail belongs there. Subtle interests must remain supported by local evidence: editor/Linux setup, a self-hosted home server, modest workflow automation, and thoughtful exploration of AI tools.

Never publish phone numbers, credentials, hosts, IPs, private links, reference PDFs, or source material. Do not copy `reference/` into public assets. The repository is private, but the generated site is public.

Blog posts are public `.md` files under `src/content/blog/`. They require a unique lowercase single-segment kebab-case `slug`; `draft` defaults to false, while `draft: true` must stay out of all generated public outputs. Use Astro’s built-in Markdown and Shiki support; do not add MDX, client rendering, or a diagram framework for ordinary posts.

## Design

`/` is the single homepage. Keep its narrow layout and quiet light/dark palettes. `/blog` lists only real non-draft Markdown entries from `src/content/blog/`; do not add fake posts, galleries, resume pages, metric heroes, dashboards, terminal imitations, stock imagery, trackers, or client frameworks.

Use semantic HTML, visible keyboard focus, responsive layouts, reduced motion, and the icon-only theme toggle. Prefer short, specific copy. Cut generic labels, all-caps filler, decorative numbering, and promotional language.

## Delivery and licensing

`main` is production source of truth. Work from a feature branch, open a PR, review it, and merge only when satisfied. Codeberg branch protection is configured outside this repository: require PRs and passing checks; deny direct and force pushes; retain solo manual review. Do not bypass it.

`ci.codeberg.org` Woodpecker access is pending. Once enabled, `.woodpecker.yml` runs frozen Bun install, lint, Astro/TypeScript check, clean build, and REUSE validation on PRs and pushes. It deploys only successful `main` pushes to Cloudflare Pages project `my-website`; there are no preview deployments. Cloudflare credentials are CI secrets only and must appear only in the deployment step. Use the documented manual Wrangler fallback until CI is available.

Follow REUSE: original code, design, configuration, and documentation are MIT; authored blog prose is CC BY 4.0. Retain source, license, and trademark notices for third-party assets. Run `bun run reuse` after licensing changes.

## Commands and hygiene

Use Bun: `bun install --frozen-lockfile`, `bun run lint`, `bun run check`, and `bun run build`. Run `bun run reuse` when license-covered files change. Inspect UI changes in a browser at desktop and mobile sizes, in both themes, with keyboard focus. The build deletes `dist/` first.

Keep changes focused. Do not commit unless asked. Run `git diff --check` and confirm no staged files before handoff. Do not create or maintain a progress document; architecture notes belong in `docs/architecture.md` and operating instructions belong in this file or `README.md`.
