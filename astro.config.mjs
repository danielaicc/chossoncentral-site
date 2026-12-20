// @ts-check
import { defineConfig } from "astro/config";

// Static output: `astro build` writes plain HTML/CSS/assets to ./dist, which the
// Cloudflare Worker serves as static assets (see wrangler.jsonc).
export default defineConfig({
  site: "https://chossoncentral.com",
  output: "static",
});
