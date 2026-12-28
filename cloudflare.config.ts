import { bindings, defineConfig } from 'cf/config';

// A plain object, never a function: scripts/ship.mjs has to see the one config
// that ships, and scripts/ship-config.mjs refuses any setting it doesn't know.
// How the Worker is built is in wrangler.config.ts.
export default defineConfig({
  worker: {
    // The one Worker this site ships to. Any other name is refused, so a copied
    // config can't overwrite another Worker on the account.
    name: 'gjakova-site',

    // No newer than the workerd that wrangler installs, or the local check
    // (`pnpm ship:dry`) won't start.
    compatibilityDate: '2026-10-23',

    // Files first: Cloudflare answers with dist/ and its _redirects and _headers,
    // and the Worker's code runs only for an address that isn't a file, which is a
    // 404. No `notFoundHandling`, because Cloudflare would then answer the 404s
    // itself and let a missing /_astro/ file be kept for a year.
    entrypoint: './src/worker.ts',
    // /about/ serves about/index.html, as the canonicals and the sitemap say.
    assets: { htmlHandling: 'auto-trailing-slash' },
    env: { ASSETS: bindings.assets() },

    // The site's one address, moved here from Cloudflare Pages on 2026-12-28. Keep this
    // line: a deploy without it could detach the domain. www is a redirect rule on the
    // zone. No second copy on workers.dev or preview URLs.
    domains: ['mygjakova.com'],
    workersDev: false,
    previewUrls: false,
  },
});
