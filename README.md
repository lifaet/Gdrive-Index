# gdrive-index

A Google Drive file index/browser, running as a Cloudflare Worker.

## Layout

```
src/
├── index.js         entry point — addEventListener('fetch', ...)
├── config.js         edit this: drive folder IDs, site theme, feature toggles
├── templates.js       all page HTML, as template strings (no separate .html files)
├── google-drive.js    the Drive client: auth, list, search, download
├── router.js           request routing + JSON API handlers
└── utils.js            small helpers (search sanitizer, Drive constants, JWT signer)
```

Day to day, you'll almost always only touch `src/config.js` — that's where
the list of indexed Drive folders (`authConfig.roots`), the UI theme, and
feature toggles live.

## Deploying

This repo is connected to Cloudflare Workers Builds (Settings → Builds in
the Cloudflare dashboard). Every push to `main` is automatically built and
deployed.

Secrets `CLIENT_ID`, `CLIENT_SECRET`, `REFRESH_TOKEN` are set on the Worker
directly (Settings → Variables and Secrets → Secret) — not in this repo.

## What's included

- Multi-drive indexing, browsing, search, streaming/download with Range support
- Per-folder `.password` file protection
- Per-root Basic Auth (`authConfig.roots[i].auth`)
- Direct-link/hotlink protection (`direct_link_protection`)
- Region/ASN blocking (`blocked_region` / `blocked_asn`)

## What's been removed

- Auth0 whole-site login (was off, unused, ~250 lines removed)
- `/arc-sw.js` route and the arc.io widget `<script>` tag (unused 3rd-party service)
- `/admin` route (was just a redirect to the npm package page)

## Notes

- `authConfig.client_secret` / `refresh_token` come from Cloudflare Secrets
  (see Deploying above), not hardcoded.
- One small block of code (`rewrite()`/`gdiencode()` in `utils.js`/`router.js`)
  is obfuscated code inherited from the upstream template — required for the
  frontend to correctly decode API responses, left as-is rather than rewritten.
