# Chosson Central | landing page

One-page Astro site, built static and served by a Cloudflare Worker (static assets).

## Commands
```bash
npm install
npm run dev       # local dev server
npm run build     # static build to ./dist
npm run preview   # build + wrangler dev
npm run deploy    # build + wrangler deploy (manual fallback)
```

## Cloudflare Workers Builds
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- `wrangler.jsonc` `name` must match the Worker connected to this repo.

## Where things live
- `src/site.ts` | phone, WhatsApp, email, Instagram, booking link, locations, package list.
- `src/pages/index.astro` | the page.
- `src/styles/global.css` | tokens (navy + gold from the logo) and all styles.
- `src/assets/wall/` | opening image wall. `pkg-*` are finished packages, `bag-*` are bag
  close-ups, both exported from order photos in the app's Supabase `photos` bucket
  (resized to 1200px, metadata stripped). Add or remove files and the wall updates.
- `src/assets/bags/` | the "From the showroom" rail.

The "Book an appointment" buttons go to the app's public booking page
(`https://book.chossoncentral.com/book`).
