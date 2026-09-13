# AGENTS.md

## Purpose

This repository contains a personal software-engineering portfolio.

The site must remain:

- simple to maintain;
- static-first;
- fast;
- accessible;
- privacy-conscious;
- easy to extend with projects, technical blog posts, and private journal entries;
- easy to deploy publicly or place behind real access control;
- architecturally stable even while multiple visual designs are explored.

This file defines the operating rules for AI coding agents working in this repository.

---

## First Rule: Read Before Changing

Before making changes:

1. Read this file completely.
2. Read `README.md`.
3. Read the files under `docs/`, especially:
   - `docs/architecture.md`
   - `docs/content-notes.md`
   - `docs/design-comparison.md`
   - `docs/privacy-and-deployment.md`
4. Inspect the existing project structure and package scripts.
5. Inspect the supplied resume and LinkedIn reference documents if they are available locally.
6. Check the current Git diff before editing.
7. Preserve working behavior unless the requested task explicitly requires changing it.

Do not assume the repository is a blank project.

---

## Architecture Is a Deliberate Constraint

The base architecture must be decided first and then treated as stable.

The preferred architecture is:

- Astro
- TypeScript
- static-site generation
- Astro content collections / Markdown for long-form content
- ordinary CSS and CSS custom properties
- minimal client-side JavaScript
- no database
- no CMS
- no application backend
- no SPA architecture unless a future requirement truly needs one

If `docs/architecture.md` contains:

> Architecture status: FINALIZED

then do **not** replace the framework, rendering model, content model, or overall architecture as part of an unrelated task.

If a request appears to require an architectural change:

1. explain why;
2. identify the trade-off;
3. update the architecture documentation;
4. make the smallest justified change.

Do not casually add React, Vue, Svelte, Tailwind, a database, an auth framework, a CMS, or a large UI library.

---

## One Application, Multiple Designs

There must be one underlying portfolio application and one content/data model.

Visual variants must share:

- profile data;
- experience data;
- projects;
- blog content;
- journal content;
- SEO logic;
- privacy/content-filtering logic;
- build tooling.

Do not build multiple unrelated applications.

Design-specific code should be isolated cleanly, for example under a structure such as:

```text
src/
  designs/
    precision/
    editorial/
    workbench/
    grid/
```

The exact structure may differ if the existing codebase has already finalized a better equivalent.

Avoid scattering checks such as:

```ts
if (design === "precision") { ... }
else if (design === "editorial") { ... }
```

throughout shared components.

Prefer a clear design module/registry and a single configuration point for the active design.

---

## Source-of-Truth Rules

The supplied resume and LinkedIn export are factual source material.

Never invent professional information.

Do not fabricate:

- employers;
- job titles;
- dates;
- responsibilities;
- technologies;
- project names;
- metrics;
- certifications;
- links;
- client identities;
- testimonials;
- screenshots;
- Git repository URLs;
- case-study outcomes.

If a fact is not supported by the source material or by information explicitly provided by the user, omit it or leave a clear placeholder for the user to fill in.

If sources disagree:

- prefer clearly newer information for current employment, titles, and dates;
- preserve richer descriptions from older sources only where they do not conflict;
- document meaningful discrepancies in `docs/content-notes.md`.

Do not silently reconcile contradictory source data.

---

## Current-Role Safety

The LinkedIn source may contain a current role that has little or no detailed accomplishment data.

Do not infer responsibilities, technologies, or achievements for a current employer merely because those technologies appear elsewhere in the profile.

It is acceptable to show:

- employer;
- title;
- dates;
- location, when appropriate.

It is not acceptable to invent accomplishments to make the section look complete.

---

## Personal Information and Privacy

Do not publish private or unnecessary personal information simply because it appears in a source document.

In particular:

- do not display the user's phone number by default;
- do not expose source/reference PDFs unless intentionally configured as downloadable;
- do not commit secrets;
- do not place access tokens in client-side code;
- do not add trackers by default;
- do not add third-party analytics unless explicitly requested.

Email and professional profile links may be shown when appropriate.

Treat source PDFs as reference material, not public-site assets, unless explicitly instructed otherwise.

If a `reference/` directory is used for local source documents, it should normally be ignored by Git.

---

## Public, Private, and Unlisted Content

Content may support:

```text
visibility: public | private | unlisted
draft: true | false
```

The exact schema may vary if already finalized.

Security rules:

- "not linked" does not mean private;
- client-side hiding does not mean private;
- a JavaScript password prompt is not authentication;
- private content must not be shipped in public bundles;
- drafts must not be generated in production public builds.

A public build should generate only content intentionally allowed for public deployment.

A private build may include private content, but the resulting deployment must be protected by real infrastructure-level access control.

Preferred access-control approaches include:

- Cloudflare Access;
- another identity-aware proxy;
- reverse-proxy authentication for self-hosted deployments.

An environment variable alone is not access control.

---

## Blog and Journal Philosophy

The project should remain easy to author without a backend.

Prefer Markdown/content collections for:

```text
src/content/posts/
src/content/journal/
src/content/projects/
```

Blog posts should be publishable by adding a Markdown file.

Journal entries should default toward private treatment.

Do not add a CMS, database, admin dashboard, or server API merely to publish Markdown content.

Do not create fake production blog posts to make an empty blog look populated.

Development fixtures must be clearly marked as drafts or examples and must not masquerade as real published writing.

---

## Content Model Before Presentation

Professional facts should be normalized into typed data or content files and consumed by the visual layer.

Avoid duplicating the same experience/project information across multiple design implementations.

Separate:

1. factual source data;
2. editorial/presentation copy;
3. layout/styling.

A design may change how an accomplishment is presented, but it must not change the underlying fact.

---

## Design Principles

The portfolio should present an engineer, not a generic template.

Prioritize:

- engineering outcomes;
- problem solving;
- ownership;
- measurable improvements;
- technical depth;
- developer productivity;
- backend/full-stack capability;
- systems and infrastructure interests.

Avoid common portfolio clichés such as:

- skill percentage bars;
- fake proficiency scores;
- spinning technology logos;
- giant gradient blobs;
- excessive glassmorphism;
- random glow effects;
- every section inside a rounded card;
- fake terminal boot sequences;
- Matrix rain;
- delayed typewriter intros;
- fake testimonials;
- fake contribution graphs;
- stock developer imagery.

Visual polish is important, but content must remain the focus.

---

## Design Variants

The repository may contain multiple visual variants while the user evaluates them.

Typical directions include:

- **Precision** — restrained, professional, engineering-focused;
- **Editorial** — narrative, typography-forward, case-study oriented;
- **Workbench** — technical, developer/systems-inspired without hacker gimmicks;
- **Modern Grid** — modular, contemporary, visually rich without becoming a dashboard.

Each variant must be genuinely different in composition and visual language, not merely a color swap.

All variants should be credible deployment candidates.

When adding or editing a design:

- preserve the shared content model;
- preserve accessibility;
- preserve responsive behavior;
- preserve public/private content behavior;
- avoid design-specific data duplication.

---

## CSS Rules

Prefer:

- CSS custom properties;
- semantic design tokens;
- Grid;
- Flexbox;
- modern responsive CSS;
- scoped/component styles where appropriate;
- shared structural tokens separated from design-specific tokens.

Do not introduce a CSS framework simply for convenience unless explicitly justified.

Do not create an enterprise-scale design-system abstraction for a small personal site.

Use enough abstraction to keep the code coherent, but no more.

---

## JavaScript Rules

The site is content-first.

Prefer static HTML and CSS.

Only add client-side JavaScript where it provides clear interaction value.

Do not hydrate components unnecessarily.

Primary navigation and content should remain usable without JavaScript where practical.

Avoid large animation libraries for minor effects.

Respect:

```css
@media (prefers-reduced-motion: reduce)
```

---

## Dependency Policy

Every dependency needs a reason.

Before installing a package, ask:

> Is adding this dependency simpler and easier to maintain than implementing the required behavior directly?

Avoid dependencies for:

- one icon;
- trivial formatting;
- tiny CSS effects;
- simple data transforms;
- basic interactions.

Also do not reinvent substantial mature functionality when a small, focused, well-maintained dependency is clearly the better choice.

After finishing a task, remove abandoned or unused dependencies.

---

## Accessibility Requirements

Accessibility is a baseline requirement, not a later enhancement.

Use:

- semantic HTML;
- logical heading hierarchy;
- keyboard-accessible controls;
- visible focus states;
- descriptive links;
- sufficient contrast;
- reduced-motion support;
- native HTML elements whenever possible.

Use ARIA only when semantic HTML is insufficient.

Avoid div-heavy UI structures when a proper element exists.

---

## Responsive Requirements

All user-facing pages should work across:

- small phones;
- larger phones;
- tablets;
- laptops;
- large desktop displays.

Do not merely shrink desktop layouts.

Check:

- navigation;
- type scale;
- long job titles;
- project metadata;
- code/technical terms;
- metrics;
- card/grid collapse;
- touch targets;
- horizontal overflow.

---

## Performance Requirements

The site should be extremely lightweight.

Prefer:

- build-time rendering;
- minimal browser JavaScript;
- optimized images;
- lazy loading below-the-fold media;
- small inline SVGs instead of huge icon libraries where reasonable;
- no unnecessary third-party scripts.

Do not optimize for hypothetical traffic scale by adding infrastructure that the project does not need.

---

## SEO and Metadata

Maintain sensible support for:

- page titles;
- meta descriptions;
- canonical URLs;
- Open Graph metadata;
- social preview metadata;
- sitemap generation where appropriate;
- robots rules;
- structured data where useful.

Do not invent social accounts, profile URLs, or metadata values that are not known.

---

## Contact Features

Prefer low-maintenance contact mechanisms:

- email link;
- LinkedIn;
- verified developer-profile links.

Do not create a backend contact form unless explicitly requested.

If a repository/profile URL cannot be verified from source material, do not invent one.

---

## Images and Assets

Do not use random stock photography.

If real project screenshots are unavailable:

- rely on typography and layout;
- use restrained diagrams or structural graphics only when useful;
- do not fabricate screenshots.

If a portrait is added, ensure the design still works without it.

---

## Implementation Workflow

For substantial tasks, work in this order:

1. inspect;
2. plan;
3. confirm architectural compatibility;
4. implement shared/data changes first;
5. implement presentation changes;
6. run checks;
7. manually inspect affected routes;
8. update documentation if behavior or architecture changed;
9. summarize what changed.

Do not stop after producing a plan unless the user explicitly asks only for planning.

---

## Testing Expectations

Before considering a task complete, run the relevant available checks.

At minimum, where applicable:

```bash
npm run check
npm run build
```

Use the actual package manager and scripts configured by the repository.

Also verify:

- no TypeScript errors;
- no Astro/content-schema errors;
- no broken internal links in touched areas;
- no console errors in interactive UI;
- no accidental public generation of private content;
- no draft leakage;
- no horizontal overflow;
- keyboard navigation remains usable.

If the repository defines linting, formatting, testing, or link-checking scripts, run those too.

Do not claim a check passed if it was not run.

If a check cannot run because of environment limitations, say so clearly.

---

## Public/Private Build Verification

Whenever work touches content filtering, routing, journal/blog logic, or deployment:

Verify the public build does not contain:

- private journal entries;
- private project/post content;
- drafts;
- private data serialized into browser JavaScript;
- source PDFs unless intentionally exposed.

For a private build, verify that documentation still clearly states:

> A private build must be deployed behind actual access control.

Never imply that build mode itself authenticates visitors.

---

## Repository Hygiene

Do not commit:

- secrets;
- `.env` files containing real credentials;
- reference PDFs unless intentionally required;
- build output unless the repository explicitly tracks it;
- temporary screenshots;
- debug logs;
- scratch files;
- abandoned prototypes.

Before finishing:

- remove dead code;
- remove unused imports;
- remove unused packages;
- keep naming consistent;
- preserve formatting conventions;
- review the diff.

---

## Git Rules

Do not:

- rewrite unrelated code;
- reformat the entire repository for a small task;
- delete user work without explicit reason;
- overwrite unrelated uncommitted changes;
- force-reset the repository.

Make focused changes.

If unrelated modifications already exist, preserve them.

Do not create commits unless explicitly requested.

---

## Documentation

Keep documentation aligned with implementation.

Important documents may include:

```text
README.md
docs/architecture.md
docs/content-notes.md
docs/design-comparison.md
docs/privacy-and-deployment.md
```

Update documentation when:

- commands change;
- the content model changes;
- a design is added/removed;
- deployment behavior changes;
- privacy behavior changes;
- architecture changes.

Do not update documentation merely to restate obvious code.

---

## Definition of Done

A task is complete only when:

- the requested behavior is implemented;
- the architecture remains coherent;
- factual portfolio content remains accurate;
- privacy rules are preserved;
- relevant checks pass;
- the affected design(s) remain responsive and accessible;
- no unnecessary dependency or complexity was introduced;
- documentation is updated when needed;
- the final diff is focused and understandable.

---

## When Unsure

Prefer the option that is:

1. simpler;
2. more maintainable;
3. more static;
4. more portable;
5. more private;
6. easier to understand a year from now.

When a factual portfolio detail is uncertain, do not guess.

When an architectural choice is uncertain, preserve the finalized architecture and make the smallest reversible change.
