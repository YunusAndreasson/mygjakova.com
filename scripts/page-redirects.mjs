import { globSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/**
 * Writes dist/_redirects after the build: /about -> /about/ with a 308, one line
 * per page. Without them Workers answers a missing slash with a 307, and a search
 * engine takes only a permanent redirect as the word on which address counts.
 *
 * @returns {import('astro').AstroIntegration}
 */
export default function pageRedirects() {
  return {
    name: 'page-redirects',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const pages = globSync('*/**/index.html', { cwd: fileURLToPath(dir) })
          .map((file) => `/${file.replace(/\/index\.html$/, '')}`)
          .sort();
        writeFileSync(
          new URL('_redirects', dir),
          pages.map((page) => `${page} ${page}/ 308\n`).join(''),
        );
        logger.info(`${pages.length} pages answer without their slash, by redirect`);
      },
    },
  };
}
