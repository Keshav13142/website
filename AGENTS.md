# Working on this site

Read `README.md`, every file in `docs/`, the current diff, and local reference PDFs before changing factual content. This is a static Astro site with strict TypeScript, plain CSS, Bun, and Markdown collections. Keep it that way unless the task explicitly changes the architecture.

## Content and privacy

Source documents establish facts. Do not invent employers, dates, outcomes, projects, technology claims, links, anecdotes, or metrics. The site is personal first, not a resume. Keep professional mention brief and point to verified LinkedIn when detail belongs there. Subtle interests must remain supported by local evidence: editor/Linux setup, a self-hosted home server, modest workflow automation, and thoughtful exploration of AI tools.

Never publish phone numbers, credentials, hosts, IPs, private links, reference PDFs, or source material. Do not copy `reference/` into public assets. The repository is private, but the generated site is public.

## Design

`/` is the single homepage. Keep its narrow layout and quiet light/dark palettes. `/blog` lists only real Markdown entries from `src/content/blog/`; do not add fake posts, galleries, resume pages, metric heroes, dashboards, terminal imitations, stock imagery, trackers, or client frameworks.

Use semantic HTML, visible keyboard focus, responsive layouts, reduced motion, and the icon-only theme toggle. Prefer short, specific copy. Cut generic labels, all-caps filler, decorative numbering, and promotional language.

## Commands and hygiene

Use Bun: `bun install --frozen-lockfile`, `bun run lint`, `bun run check`, and `bun run build`. Inspect UI changes in a browser at desktop and mobile sizes, in both themes, with keyboard focus. The build deletes `dist/` first.

Keep changes focused. Do not commit unless asked. Run `git diff --check` and confirm no staged files before handoff. Update concise docs and `docs/progress.md` when behavior changes.
