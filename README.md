# gdrive-index

A Cloudflare Worker that turns your Google Drive folders into a fast, password-protectable file-browsing and streaming site.

## Features

- **One address per drive.** Each root in `config.js` lives at its slug: `/msc/`, `/mirror/`, …
- **Browse and search.** List or grid view, file type filters, image previews, search inside a drive.
- **Access control.** A root is open to everyone, or locked with its own usernames and passwords.
  `protect_file_link: false` still lets anyone open a direct file link on a locked root.
- **Clean direct links.** `/msc/folder/file.pdf`, with resumable downloads and streaming.
- **Video for every format.** [movi-player](https://www.npmjs.com/package/movi-player) plays MKV,
  HEVC/x265 (10-bit too), AV1 and AC-3, with embedded subtitles. Browsers without hardware HEVC decoding
  fall back to software decoding, which is slower for 10-bit video.
- Audio, images, PDFs and Google Docs open in the browser.

The page design and these extras sit on top of the GDI-JS frontend
([`@googledrive/index`](https://www.npmjs.com/package/@googledrive/index)), loaded from jsDelivr.

## Layout

```
src/
├── config.js      edit this: drives (roots), passwords, site name, UI and player settings
├── index.js       entry point (Service Worker syntax)
├── router.js      request routing, login, JSON API
├── drive.js       Google Drive client: tokens, listing, search, downloads
├── templates.js   page HTML, theme CSS, the video player and footer
└── utils.js       crypto, JWT and query helpers
build.mjs          joins src/ into dist/worker.js
```

`src/google-drive.js` is not used by the build.

## Configure

Day to day you only touch `src/config.js`:

- `authConfig.roots`: one entry per drive.
  ```js
  { "id": "<Drive folder ID>", "name": "Movies", "slug": "movies", "protect_file_link": false,
    "auth": { "user": "password" } }   // leave out "auth" for a public drive
  ```
  The slug is the drive's address. It may use letters, numbers, `-` and `_`, and must not be a number alone.
- `authConfig.siteName`: the site name, also shown in the footer.
- `uiConfig`: display options (sizes, dates, download buttons, footer…).
- `player_config.player`: `"movi"` (default) or `"videojs"`, `"plyr"`, `"dplayer"`.

Set these as Cloudflare secrets, not in the code:
`CLIENT_ID`, `CLIENT_SECRET`, `REFRESH_TOKEN`, `CRYPTO_BASE_KEY` (exactly 32 characters, e.g.
`openssl rand -hex 16`) and `HMAC_BASE_KEY` (e.g. `openssl rand -hex 32`).

## Build and deploy

After any change in `src/`:

```bash
node build.mjs
```

This writes `dist/worker.js`: one Service Worker script, with every comment removed (`src/` keeps them).
Paste it into your Worker in the Cloudflare dashboard (**Edit code**) and click **Deploy**.
Only Node is needed, not npm.

With Wrangler installed you can also run it locally (`wrangler dev`, secrets in `.dev.vars`) or deploy
from `src/` (`wrangler deploy`).

## Notes

- The worker stays in Service Worker syntax (`addEventListener`) so the secrets are available as globals.
- Login storage (`login_database`) defaults to `Local`. For KV or D1, uncomment the matching block in
  `wrangler.toml`.
