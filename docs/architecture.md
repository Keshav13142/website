# Architecture

- **Framework:** Astro with strict TypeScript and static output.
- **Runtime and package manager:** Bun with a committed `bun.lock`.
- **Presentation:** five public comparison routes, `/v1` through `/v5`, plus a root chooser. Every comparison route is noindex. There is no selected-design home route and no old shared resume experience.
- **Design seam:** `src/designs/registry.ts` holds chooser metadata only. Five tiny static route stubs each import one adapter directly and pass it the shared `PortfolioView` from `src/lib/portfolio-view.ts`; this keeps inactive adapter CSS out of each route. Adapters own page navigation and presentation. `BaseLayout` owns metadata, skip navigation, and progressive theme behavior.
- **Content:** future posts and journal entries use Astro Markdown collections. `src/lib/content-policy.ts` is the sole visibility filter. Public builds route public and unlisted non-drafts; discovery remains public-only. Private builds may route private non-drafts. Build mode is not access control.
- **Theme:** the shared progressive control persists explicit Light/Dark choices. System removes the theme attribute so CSS media queries follow OS changes, including on the chooser; storage failure falls back to System.
- **Delivery:** build scripts clean `dist/` before every production build, preventing old private/preview output from surviving a public build.

No database, CMS, backend, SPA, client framework, analytics, or CSS framework is needed.

Architecture status: FINALIZED
