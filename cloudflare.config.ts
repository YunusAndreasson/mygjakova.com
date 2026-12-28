import { defineConfig } from 'cf/config';

// A plain object, never a function: scripts/ship.mjs has to see the one config
// that ships, and scripts/ship-config.mjs refuses any setting it doesn't know.
export default defineConfig({
  worker: {
    // The one Worker this site ships to. Any other name is refused, so a copied
    // config can't overwrite another Worker on the account.
    name: 'gjakova-site',

    // No newer than the workerd that wrangler installs, or the local check
    // (`pnpm ship:dry`) won't start.
    compatibilityDate: '2026-10-23',

    // Static files only: no `entrypoint`, so no Worker code runs and every
    // request is the asset server's. ship.mjs names the folder, ./dist.
    // public/_headers sets caching and security headers.
    assets: {
      notFoundHandling: '404-page',
      // /about/ serves about/index.html, as the canonicals and the sitemap say.
      htmlHandling: 'auto-trailing-slash',
    },

    // Beside the live site: mygjakova.com is still served by Cloudflare Pages.
    // The switch replaces `workersDev: true` with these two lines, and publishing
    // that moves the domain here, so it needs the owner's yes. From then on
    // `domains` has to stay.
    //   domains: ['mygjakova.com'],
    //   workersDev: false,
    workersDev: true,
    previewUrls: false,
  },
});
