# Keshav S

A small public static personal website built with Astro, TypeScript, plain CSS, and Bun. It has a homepage, work page, and Markdown blog.

## Run and check

```bash
vp install
vp run dev
vp check
vp test
vp run framework-check
vp run styles
SITE_URL=https://profile.keshav11.dev vp run build
vp run preview
```

Vite+ manages the runtime and package-manager commands while Bun remains the declared package manager. `vp check` owns formatting, JavaScript/TypeScript linting, and Vite+ type checks; `vp run framework-check` retains Astro and strict TypeScript validation, while `vp run styles` retains Stylelint because Vite+ does not provide equivalent CSS semantic linting. `vp run build` runs the Astro-specific clean build and deletes `dist/` before creating the public static artifact. Set the non-secret `SITE_URL=https://profile.keshav11.dev` in `.env` for canonical URLs and the sitemap.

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

## Keyboard navigation

The header exposes `[h] home`, `[b] blogs`, and `[w] work`; those keys navigate when focus is not in an editable control or a modified shortcut. `[t]` toggles the icon-only theme control with the same guards. The theme button uses original inline sun/moon SVGs and remains available by Tab/Enter.

On `/blog`, `/` opens the floating search. Arrow keys move through results anywhere on the page; `j` and `k` do the same when search is not focused. Enter opens the selected post. Escape leaves an input query applied while moving to results, or clears an existing result selection/filter. Each article has deterministic links back to Blogs and to adjacent published posts. Standard keyboard and pointer navigation remain available.

## Delivery

`main` is production source of truth. Create a feature branch from `main`, commit and push it, open a pull request, review it, then merge when satisfied. Codeberg branch protection is enabled outside this repository: it requires PRs, blocks direct and force pushes to `main`, requires successful checks, and retains the solo manual review step.

The checked-in [Forgejo Actions workflow](.forgejo/workflows/ci.yml) runs on Codeberg-hosted `codeberg-small` runners for pull requests targeting `main` and pushes to `main`. It installs Bun `1.4.0` and Vite+ `0.3.1`, runs frozen install, `vp check`, `vp test`, Astro/TypeScript and Stylelint validation, and the clean Astro build. Its final deployment step runs only after those gates on a push to `main`, with Cloudflare credentials scoped to that step; it deploys `dist/` to the existing Cloudflare Pages project `my-website`. There are no preview deployments.

Enable Actions manually in Codeberg repository **Settings → Units → Actions**, then add repository Actions secrets named `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`. Never add their values to source, commits, issues, or pull requests. [`.woodpecker.yml`](.woodpecker.yml) remains a dormant fallback if hosted Woodpecker access becomes available; enable only one deployment integration at a time to avoid duplicate deployments.

Until Forgejo Actions is active, deploy manually after the same local checks:

```bash
SITE_URL=https://profile.keshav11.dev vp run build
vp run deploy
```

The local deploy command uses pinned Wrangler and needs `CLOUDFLARE_ACCOUNT_ID` plus `CLOUDFLARE_API_TOKEN` in your shell environment. Never add either to `.env`, commits, issues, or pull requests.

### Astro build note

`vp build` is Vite’s built-in application build and does not currently drive Astro’s route compiler; in an Astro project it fails because there is no root `index.html`. Use `vp run build` for this project’s Astro production build. This is tracked as an upstream Astro/Vite+ integration limitation, not replaced with a fake Vite output.

## License

Current original repository material is available under the [MIT License](LICENSE.md).

## Design inspiration

The developer-notes visual direction is an original adaptation inspired by [nexxeln/nexxel.dev](https://github.com/nexxeln/nexxel.dev) and [nexxel.dev](https://www.nexxel.dev/). No source, assets, copy, or identity material was copied, and this reference does not imply endorsement.
