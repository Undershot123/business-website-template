# Deployment guide — small-business site blueprint

Everything needed to build and host this site. Written for whoever is setting up
hosting.

## What this is

A **static website** built with Astro. There is **no server, database, or
backend** — the build produces plain HTML/CSS/JS that can be hosted on any static
host. Astro runs only at build time; nothing runs on the server at request time.

- App lives in **`site/`** (the repo root is the parent folder).
- Build output goes to **`site/dist/`** — that folder *is* the website.
- Node **22** is recommended (Astro 5 requires Node ^18.20 || ^20.3 || >=22).

## Build & preview locally

```bash
cd site
npm install
npm run dev       # local dev server at http://localhost:4321
npm run build     # production build -> site/dist/
npm run preview   # serve the built site/dist/ locally to verify
```

## Recommended host: Cloudflare Pages (Git-connected)

Connect the repository and let Cloudflare rebuild on every push.

**Build settings**

| Setting | Value |
|---|---|
| Framework preset | Astro |
| Root directory (advanced) | `site` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Production branch | `main` |

**Environment variable** (avoids an old-Node build failure):

| Name | Value |
|---|---|
| `NODE_VERSION` | `22` |

No other environment variables or secrets are required (see "Contact form" below).

### Alternative: direct upload

If you'd rather not connect Git, run `npm run build` and upload the contents of
**`site/dist/`** to any static host (Cloudflare Pages direct upload, Netlify
drag-and-drop, S3, etc.). Free HTTPS is standard on these hosts.

## Custom domain

Plan of record: **Squarespace stays the registrar; Cloudflare is the DNS/host.**
Because the domain is used only for this site, point its **nameservers to
Cloudflare** (Squarespace → Domains → Nameservers → Use custom nameservers →
Cloudflare's two). Then in Cloudflare Pages → the project → **Custom domains**,
add both the apex (`example.com`) and `www` — both resolve automatically once
Cloudflare is the DNS. Enable **Always Use HTTPS**; the SSL cert is auto-issued.

## One code setting to finalize at go-live

`site/astro.config.mjs` has `site` intentionally unset. Set it to the final
domain:

```js
export default defineConfig({
  site: 'https://example.com',   // <-- set this
  output: 'static',
  // ...
});
```

Setting `site` turns on the absolute canonical / OpenGraph / Twitter URLs (used
for correct link previews and SEO). It can be set before the first deploy or in a
follow-up. It's also the prerequisite for adding a sitemap later.

## Contact form

The contact form is **static-friendly**: it currently opens the visitor's own
email app (`mailto`) — no backend, no third party. A ready-to-enable path
(Web3Forms) exists for in-page submissions later; until it's turned on there is
nothing to configure and no data leaves the visitor's browser.

## Sample content to replace before a real launch

The blueprint runs as it is, but everything a visitor reads is made up:

- The firm, founder, contact details, regions, services and prices live in
  `site/src/config/site.ts` and `site/src/data/`.
- The four footer legal policies (Privacy, Terms, Disclaimer, Cookie Notice) are
  sample text and are **not attorney-reviewed**.
- If the contact form is switched to Web3Forms, add one line to the Privacy Policy
  naming that provider.

## Current version

`site/package.json` → **1.1.1**.
