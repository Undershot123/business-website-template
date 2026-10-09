// @ts-check
import { defineConfig } from 'astro/config';

// Static site generation (SSG) — no adapter, no server runtime.
// `site` is intentionally left unset: the production domain is not finalized,
// and no hosting/deploy decision happens without explicit sign-off.
// TODO(go-live): set `site: 'https://<final-domain>'` once the domain is chosen.
//   Setting `site` also activates the canonical/OG/Twitter absolute URLs in
//   BaseLayout, and is a prerequisite for adding `@astrojs/sitemap` (it needs
//   the absolute domain) — wire the sitemap integration up at the same time.
// The dev tools (theme switcher, list reorder) load in `npm run dev` always.
// This flag also puts them in the built site: the hosted demo is a dev link, so
// it is on. A real business's site sets it to false, and the tools, their
// configs and their styles are then left out of the build entirely.
const SHIP_DEV_TOOLS = true;

export default defineConfig({
  // output: 'static' is Astro's default; stated here for clarity of intent.
  output: 'static',

  // Keep component behavior in external, CSP-friendly files rather than inlined
  // <script> blocks. Astro inlines small scripts by default; this opts out so a
  // future Content-Security-Policy needn't allow 'unsafe-inline' for scripts.
  // Stylesheets likewise stay external, so `style-src 'self'` in public/_headers
  // holds without 'unsafe-inline'.
  build: { inlineStylesheets: 'never' },
  vite: {
    // Replaced at build time, so a false value lets the bundler drop the tools.
    define: { __SHIP_DEV_TOOLS__: JSON.stringify(SHIP_DEV_TOOLS) },
    build: { assetsInlineLimit: 0 },
    // A version bump (or any package.json edit) otherwise makes the dev server do a
    // full restart + dependency re-optimization, which stalls on this machine. We
    // only ever hand-edit the version field here, never dependencies, so drop
    // package.json from the dev watcher. Deletes require a manual restart anyway.
    server: { watch: { ignored: ['**/package.json'] } },
  },
});
