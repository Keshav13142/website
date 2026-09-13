# Working on this site

Read `README.md`, every file in `docs/`, the current diff, and local reference PDFs before changing factual content. This is a static Astro site with strict TypeScript, plain CSS, Bun, and Markdown collections. Keep it that way unless the task explicitly changes the architecture.

## Content and privacy

Source documents establish facts. Do not invent employers, dates, outcomes, projects, technology claims, links, anecdotes, or metrics. The current site is personal first, not a resume. Keep professional mention brief and point to verified LinkedIn when detail belongs there. Subtle interests must remain supported by local evidence: editor/Linux setup, a self-hosted home server, and modest workflow automation.

Never publish phone numbers, credentials, hosts, IPs, private links, reference PDFs, or source material. Do not copy `reference/` into public assets. Public builds must exclude drafts and private content. A private artifact still needs real infrastructure access control.

## Design

`/v1` through `/v5` are five complete, noindex presentation adapters. Each owns its own page composition, navigation, palette and type. They all consume the typed view from `src/lib/portfolio-view.ts`; do not duplicate facts or query content in a design. Root is only the chooser. Do not add empty writing/project galleries, resume pages, metric heroes, dashboards, terminal imitations, stock imagery, trackers, or client frameworks.

Use semantic HTML, visible keyboard focus, responsive layouts, reduced motion, and light/dark/system theme controls. Prefer short, specific copy. Cut generic labels, all-caps filler, decorative numbering, and promotional language.

## Commands and hygiene

Use Bun: `bun install --frozen-lockfile`, `bun run check`, `bun run test`, `bun run build`, and `bun run test:build`. Inspect pages in a browser for desktop/mobile, both themes, and keyboard focus when UI changes. Build scripts set `CONTENT_MODE` themselves; do not bypass public-build safety with environment variables.

Keep changes focused. Do not commit unless asked. Run `git diff --check` and confirm no staged files before handoff. Update concise docs and `docs/progress.md` when behavior changes.
