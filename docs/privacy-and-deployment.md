# Privacy and deployment

```bash
bun run build          # clean public artifact
bun run build:private  # private content may be present
```

The launcher sets `CONTENT_MODE` itself, so an inherited environment cannot make a public build include drafts or private entries. It deletes `dist/` before production builds to avoid stale files from an earlier private build.

A private build is not authenticated. Put it behind Cloudflare Access or an authenticated reverse proxy before sharing it. Unlisted URLs are not private. Keep private Markdown out of a public repository, and never copy `reference/` into public assets.

Set only non-secret `SITE_URL` in `.env`. Do not commit credentials or access configuration.
