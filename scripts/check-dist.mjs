/**
 * Checks the finished build for what neither the type check nor the build itself
 * notices: node scripts/check-dist.mjs (the last step of `pnpm verify`).
 *
 * MapLibre's worker: if the map script doesn't hand MapLibre the bundled worker's
 * address, the build still succeeds, but every map stays an empty box.
 */
import { globSync, readFileSync } from 'node:fs';

const cwd = 'dist/_astro';
const scripts = globSync('*.js', { cwd });
const worker = scripts.find((file) => file.startsWith('maplibre-gl-worker'));
const caller = scripts.find(
  (file) => file !== worker && worker && readFileSync(`${cwd}/${file}`, 'utf8').includes(worker),
);
if (!caller) {
  console.error('dist: no script loads the MapLibre worker, so no map would show.');
  process.exit(1);
}
console.log(`dist: ${caller} loads ${worker}`);
