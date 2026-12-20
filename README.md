# Chosson Central | landing page

One-page Astro site, built static and served by a Cloudflare Worker (static assets).

## Commands
```bash
npm install
npm run dev       # local dev server
npm run build     # static build to ./dist
npm run preview   # build + wrangler dev (via build.command)
npm run deploy    # build + wrangler deploy (manual fallback)
```

## Cloudflare Workers Builds
Settings in the Cloudflare dashboard (Workers & Pages > the Worker > Settings > Build):
- Git repository: `dovidginsberg/chossoncentral-site`, production branch `main`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Non-production branch deploy command: `npx wrangler versions upload` (preview URLs for PRs)
- Root directory: `/`

`wrangler.jsonc` also has `build.command`, so `wrangler deploy` builds on its own if the
dashboard build command is left empty. Its `name` must match the Worker connected to this
repo, or the deploy fails. Node is pinned in `.node-version` (Astro needs 22.23.4+).

## Where things live
- `src/site.ts` | phone, WhatsApp, email, Instagram, booking link, locations, package list.
- `src/pages/index.astro` | the page.
- `src/styles/global.css` | tokens (navy + gold from the logo) and all styles.
- `src/assets/wall/` | opening image wall. `pkg-*` are finished packages, `bag-*` are bag
  close-ups, both exported from order photos in the app's Supabase `photos` bucket
  (resized to 1200px, metadata stripped). Add or remove files and the wall updates.
- `src/assets/bags/` | the "Recent bags" rail.

The "Book an appointment" buttons go to the app's public booking page
(`https://book.chossoncentral.com/book`).
