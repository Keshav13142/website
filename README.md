<!--
SPDX-FileCopyrightText: 2026 Keshav S

SPDX-License-Identifier: MIT
-->

# Keshav S

A small public static personal website built with Astro, TypeScript, plain CSS, and Bun. It has a homepage and a Markdown blog.

## Run and check

```bash
bun install --frozen-lockfile
bun run dev
bun run lint
bun run check
bun run build
bun run preview
bun run reuse
```

`bun run build` deletes `dist/` before creating the public static artifact. Set the non-secret `SITE_URL=https://profile.keshav11.dev` in `.env` for canonical URLs and the sitemap.

## Write a post

Posts are plain `.md` files in `src/content/blog/`. Every post must provide this frontmatter:

```yaml
---
title: A concise title
description: A short, accurate summary
slug: lowercase-kebab-case-slug
draft: false
publishedDate: 2026-09-13
updatedDate: 2026-09-14 # optional
---
```

`slug` is required, unique, lowercase, and single-segment kebab-case; the build rejects invalid or duplicate values. `draft` defaults to `false`. A `draft: true` post is excluded from routes, listings, search, sitemap, and generated output. Markdown supports Astro’s built-in Shiki code highlighting; no client-side highlighter, MDX, or diagram framework is used. Store original public post images in `public/blog/` and give meaningful images explicit dimensions and alt text.

All committed non-draft Markdown becomes public. Keep unpublished work out of the merged branch. Reference PDFs are local source material and never public assets.

## Delivery

`main` is production source of truth. Create a feature branch from `main`, commit and push it, open a pull request, review it, then merge when satisfied. Codeberg branch protection is enabled outside this repository: it requires PRs, blocks direct and force pushes to `main`, requires successful checks, and retains the solo manual review step.

The checked-in [Woodpecker pipeline](.woodpecker.yml) is for `ci.codeberg.org`. It runs frozen install, lint, Astro/TypeScript checks, clean build, and `reuse lint` for pull requests and pushes. The deployment step runs only after those gates on a push to `main`; it builds with `SITE_URL=https://profile.keshav11.dev` and deploys `dist/` to the existing Cloudflare Pages project `my-website`. There are no preview deployments.

Codeberg hosted Woodpecker access is pending approval. After approval, enable this repository at `https://ci.codeberg.org/repos/add`, then create repository secrets named `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`. Do not put their values in the repository. The pipeline injects them only into the main-branch deployment step, never into pull-request checks.

Until CI access is granted, deploy manually after the same local checks:

```bash
SITE_URL=https://profile.keshav11.dev bun run build
bun run deploy
```

The local deploy command uses pinned Wrangler and needs `CLOUDFLARE_ACCOUNT_ID` plus `CLOUDFLARE_API_TOKEN` in your shell environment. Never add either to `.env`, commits, issues, or pull requests.

## Licensing

This repository follows the [REUSE specification](https://reuse.software/spec/) and uses `REUSE.toml` plus `LICENSES/` texts. Original source code, configuration, design, and documentation are MIT-licensed. Original blog prose is CC BY 4.0. Third-party icon sources and their licenses are listed in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md); their trademarks remain with their owners.
