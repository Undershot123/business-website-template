# Advisory site blueprint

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
- **Dev-only theme tools.** `npm run dev` shows a "Theme" button that previews
  seven color schemes and a choice of display and body fonts, by overriding the
  tokens live. The panel is not in the production build. In dev it loads its
  preview fonts from Google Fonts.

## Run it

```bash
cd site
npm install
npm run dev
```

`DEPLOYMENT.md` covers building and hosting.
