# Small-business site blueprint

A small-business marketing site built with Astro: home, services, about and
contact pages, a 404, and four legal policies opened from the footer. It is a
blueprint. Every name, number, address, price and paragraph in it is made up,
and it ships no photographs or logo.

## What it shows

- **One config file owns every business fact.** `site/src/config/site.ts` holds
  the name, contact details, regions, social links and SEO defaults. No template
  inlines any of them.
- **Content is typed data.** Services, the About page and the legal text live in
  `site/src/data/` and render through generic components, so adding a service is
  a data edit.
- **Design tokens are defined once**, in `site/src/styles/tokens.css`.
- **Behavior stays in external scripts** (`site/src/scripts/`): the nav
  dropdown, the contact form and the legal pop-ups. The contact form works as a
  plain `mailto:` link with scripts off.
- **Dev tools.** Two small panels, copied as-is from a shared dev-tools
  collection:
  - **Theme** (bottom-right) previews seven color schemes and a choice of display
    and body fonts by overriding the tokens live.
  - **Order** (bottom-left, on the Services page) rearranges the service cards
    and copies the new order out; pasting it into
    `site/src/config/service-order.js` makes it permanent.

  Both remember their state in the browser's `localStorage` and change nothing
  for anyone else.

## Dev tools on the hosted demo

The tools always load under `npm run dev`. `SHIP_DEV_TOOLS` in
`site/astro.config.mjs` also puts them in the built site, and it is on because
the hosted demo is a dev link. That has two costs, both limited to the demo:

- The panels inject their own styles, so the demo's Content-Security-Policy
  allows inline styles (`style-src 'self' 'unsafe-inline'` in
  `site/public/_headers`). Scripts stay limited to the site's own files, and the
  pages themselves contain no inline styles.
- A built site offers only fonts already on the visitor's device. The web fonts
  come from Google Fonts and are offered under `npm run dev` only, so the demo
  makes no request to a third party.

A real business's site sets `SHIP_DEV_TOOLS` to false and removes
`'unsafe-inline'` from `_headers`.

## Run it

```bash
cd site
npm install
npm run dev
```

`DEPLOYMENT.md` covers building and hosting.
