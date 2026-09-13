# Keshav S — software engineering portfolio

A static Astro portfolio with one factual content model and four visual variants. It uses no database, CMS, application backend, client framework, analytics, or authentication SDK.

## Start locally

```bash
npm install
npm run dev            # development mode; drafts may be viewed locally
npm run check
npm run build          # safe public build
npm run preview
```

The root route uses the active design configured in `src/designs/active-design.json`. Design evaluation routes (`/designs/precision`, `/designs/editorial`, `/designs/workbench`, `/designs/grid`) are generated only with `DESIGN_PREVIEW=true npm run build:public` or `DESIGN_PREVIEW=true npm run dev`.

## Content maintenance

- Update biography, contact links, and education in `src/data/profile.ts` / `src/data/site.ts`.
- Add a role or sourced accomplishment in `src/data/experience.ts`. Do not add unsupported Comcast responsibilities.
- Update grouped capabilities in `src/data/capabilities.ts`; avoid proficiency percentages.
- Add a project as Markdown under `src/content/projects/` using the project schema in `src/content.config.ts`.
- Add a technical post as Markdown under `src/content/posts/`. It will appear automatically when it is non-draft and public.
- Add a private journal Markdown file under `src/content/journal/`. Journal frontmatter defaults to `visibility: private` and `draft: true`; public builds do not generate private or draft content.

Every content item supports `visibility: public | private | unlisted` and `draft: true | false`. Public items are listed normally. Unlisted items can be generated at their URL but are not listed, so they are not secure. Private items are included only in private-mode artifacts.

## Build modes and deployment

```bash
npm run build:public   # public + unlisted, no drafts/private content
npm run build:private  # public + private + unlisted, no drafts
```

`npm run build` is intentionally the public build. `CONTENT_MODE` is validated by `src/lib/content-policy.ts`; unknown values fail the build. `SITE_URL` is optional locally and enables canonical URLs plus the policy-driven sitemap in production. Copy `.env.example` to set non-secret configuration.

A private build is **not** authenticated. Deploy it only behind Cloudflare Access or an authenticated reverse proxy such as Caddy. To make a private site public, rebuild and deploy a fresh public artifact rather than removing access control from a private artifact. See `docs/privacy-and-deployment.md`.

Private Markdown in a public source repository is still public source material. Keep this repository private or keep private content outside public source control.

## Architecture and design work

Read `docs/architecture.md` for the finalized architecture, `docs/content-notes.md` for source reconciliation, and `docs/progress.md` for work status. Factual data and visibility policy are shared; visual code belongs under `src/designs/`. Switching the selected design is one change to `activeDesign` in `src/designs/active-design.json` after its implementation is registered. Design modules must consume the typed `PortfolioView` contract and must not fetch raw content or duplicate facts.
