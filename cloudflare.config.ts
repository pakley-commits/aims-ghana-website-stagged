// Cloudflare deploy: the Hugo build in public/ served as a static-assets Worker
// on the AIMS Ghana account. `npm run deploy` builds with Hugo, then ships it.
import { defineConfig } from "cf/config";

export default defineConfig({
  accountId: "9b7593164dd8ce21a3892cf1073860bc",
  worker: {
    name: "aims-ghana-website-v3",
    compatibilityDate: "2026-10-06",
    observability: {
      enabled: true,
    },
    assets: {
      // Unknown URLs get Hugo's 404.html instead of an empty 404.
      notFoundHandling: "404-page",
    },
  },
});
