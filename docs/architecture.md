# Architecture

## Chosen foundation

- **Framework:** Astro 7 with TypeScript in strict mode.
- **Package manager:** npm. It is available in the initial environment and produces an ordinary committed lockfile.
- **Rendering:** static-site generation (`output: "static"`). There is no server runtime, database, CMS, application backend, or SPA shell.
- **Client JavaScript:** none by default. Navigation, content, and design previews render as HTML and CSS. A client script may be added later only for a clearly valuable progressive enhancement.
- **Styling:** ordinary CSS, custom properties, modern Grid/Flexbox, and component-scoped design styles. Shared global CSS supplies reset, typography basics, and accessibility primitives; each design owns its tokens and composition.

## Content and factual data

Professional facts live once in typed modules under `src/data/`. These modules are the factual source of truth for profile, employment, capabilities, and site metadata. Presentation components may choose hierarchy and compact editorial wording but cannot duplicate or alter the facts.

Astro content collections under `src/content/` hold authored long-form material:

- `projects/` — Markdown case studies;
- `posts/` — Markdown technical posts;
- `journal/` — Markdown journal entries, conservatively private/draft by default.

Each collection uses a small Zod schema and supports `visibility: public | private | unlisted` plus `draft`. Markdown is sufficient for the planned writing workflow; MDX is intentionally deferred until a real article needs components.

## Content visibility policy

`src/lib/content-policy.ts` is the only module that decides whether a collection item is routable or discoverable. Routes, indexes, tags, RSS, sitemap inputs, and navigation use its selectors rather than each filtering `getCollection()` independently.

`CONTENT_MODE` is validated at build time:

- **public** (the default and `npm run build`): routes only non-draft public and unlisted content. Discovery surfaces list only public content. Private source content is not rendered or serialized into generated output.
- **private** (`npm run build:private`): routes all non-draft visibility states. Discovery still lists public and private items, never unlisted items.
- **development:** drafts may be viewed locally, but production build commands exclude them.

Unlisted means shareable by its generated URL, not secret. It is not an authentication feature.

## Visual variants

There is one application and one route/content model. `src/designs/` contains four self-contained visual implementations (`precision`, `editorial`, `workbench`, `grid`) and a small typed registry of lazy home loaders. Each design accepts the same normalized data/view-model contract and owns only its markup composition and CSS. The root route resolves and loads the active design from the one-value `src/designs/active-design.json` configuration, so inactive home CSS is not linked from the selected root. Preview routes use the same registry and do not involve browser-side design switching.

The shared base layout receives the active design as a typed document data attribute and applies a small set of shared shell tokens, so long-form routes follow the selected design’s surface, contrast, and accent treatment. Designs do not own factual data, content filtering, or SEO.

## SEO and delivery

A shared base layout generates title, description, canonical URL, Open Graph/Twitter metadata, robots directives, and conservative Person/WebSite JSON-LD using only verified links. When `SITE_URL` is configured, a small static sitemap endpoint generates URLs from the central discoverability policy, so unlisted items and design previews are not exposed. RSS is deferred until public posts exist, avoiding an empty feed.

Builds are host-portable static files. Public deployment serves a public artifact. A private artifact may contain private content but **must** be protected before it reaches the static host by an identity-aware proxy such as Cloudflare Access or a self-hosted reverse-proxy authentication layer. Build mode filters content; it is not authentication.

Private Markdown committed to a public Git repository is already exposed before a build. Keep the repository private or inject/store private content outside public source control.

## Deliberately rejected complexity

- React, Vue, Svelte, and SPA hydration — no interaction requires a runtime framework.
- Tailwind or a UI kit — CSS tokens and native Astro styles are smaller and clearer here.
- Database, CMS, admin server, authentication SDK, user accounts, or API — Markdown plus infrastructure access control meets the requirements.
- Client-side visibility filtering or JavaScript password prompts — neither prevents content disclosure.
- A plugin-heavy design system or client-side theme/design switcher — a typed build-time registry is enough.
- MDX, search indexing, analytics, and journal administration — defer until an actual need exists.

Architecture status: FINALIZED
