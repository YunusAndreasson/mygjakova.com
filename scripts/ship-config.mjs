// What may ship: one Worker, in one of two shapes. scripts/ship.mjs asks before
// it does anything, and tests/ship.test.ts holds this to its refusals.

export const CONFIG = 'cloudflare.config.ts';
// Constants, never arguments: the one Worker this site may replace, and the one
// domain it may serve.
export const WORKER = 'gjakova-site';
export const DOMAIN = 'mygjakova.com';

// Routes, bindings, code and other Workers all come in as further keys.
const KNOWN = ['name', 'compatibilityDate', 'assets', 'domains', 'workersDev', 'previewUrls'];

const isPlain = (value) =>
  value !== null &&
  typeof value === 'object' &&
  !Array.isArray(value) &&
  typeof value.then !== 'function';

/**
 * 'beside': on workers.dev alone, while something else serves the domain.
 * 'live': on the domain alone. Throws for every other config.
 *
 * @param {any} config
 * @returns {'beside' | 'live'}
 */
export function shapeOf(config) {
  // A function could answer cf with another name or domain than it answers here.
  if (!isPlain(config) || !isPlain(config.worker)) {
    throw new Error(
      `${CONFIG} must export one plain object with a plain \`worker\`, never a function or a promise.`,
    );
  }
  const { worker } = config;
  if (worker.name !== WORKER) {
    throw new Error(`${CONFIG} names "${worker.name}". Only ${WORKER} may ship from here.`);
  }
  const extra = [
    ...Object.keys(config).filter((key) => key !== 'worker'),
    ...Object.keys(worker).filter((key) => !KNOWN.includes(key)),
  ];
  if (extra.length > 0) {
    throw new Error(
      `${CONFIG} also sets ${extra.join(', ')}. Static files need none of that; decide first, then allow it in scripts/ship-config.mjs.`,
    );
  }
  const place = JSON.stringify([worker.domains ?? [], worker.workersDev, worker.previewUrls]);
  if (place === JSON.stringify([[], true, false])) return 'beside';
  if (place === JSON.stringify([[DOMAIN], false, false])) return 'live';
  throw new Error(
    `${CONFIG} must have either no domain and workersDev true, or exactly ${DOMAIN} and workersDev false, with previewUrls false in both. It has domains ${JSON.stringify(worker.domains ?? [])}, workersDev ${worker.workersDev} and previewUrls ${worker.previewUrls}.`,
  );
}
