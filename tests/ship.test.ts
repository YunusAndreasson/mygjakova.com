import { triggers } from 'cf/config';
import { describe, expect, it } from 'vitest';
import shipped from '../cloudflare.config';
import { shapeOf } from '../scripts/ship-config.mjs';

// The guard is all that stands between a changed config and the wrong Worker, or
// the live domain moving early, so every way past it that we know of is here.
const beside = {
  name: 'gjakova-site',
  compatibilityDate: '2026-10-23',
  assets: { notFoundHandling: '404-page' },
  workersDev: true,
  previewUrls: false,
};
const live = { ...beside, domains: ['mygjakova.com'], workersDev: false };

describe('what may be published', () => {
  it('is this repo’s own config, in one of two shapes', () => {
    expect(['beside', 'live']).toContain(shapeOf(shipped));
    expect(shapeOf({ worker: beside })).toBe('beside');
    expect(shapeOf({ worker: live })).toBe('live');
  });

  it.each([
    ['another Worker', { worker: { ...beside, name: 'openarabic-site' } }, /Only gjakova-site/],
    ['no name', { worker: { ...beside, name: undefined } }, /Only gjakova-site/],
    ['a function', () => ({ worker: beside }), /never a function/],
    ['a function as the Worker', { worker: () => beside }, /never a function/],
    ['a promise', Promise.resolve({ worker: beside }), /never a function or a promise/],
    ['the live shape without its domain', { worker: { ...live, domains: [] } }, /exactly/],
    ['the live shape with no domains key', { worker: { ...live, domains: undefined } }, /exactly/],
    [
      'a second domain',
      { worker: { ...live, domains: ['mygjakova.com', 'www.mygjakova.com'] } },
      /exactly/,
    ],
    ['another domain', { worker: { ...live, domains: ['openarabic.io'] } }, /exactly/],
    [
      'the domain with previews on it',
      { worker: { ...live, domains: [{ hostname: 'mygjakova.com', previews: true }] } },
      /exactly/,
    ],
    ['the domain and workers.dev', { worker: { ...live, workersDev: true } }, /exactly/],
    [
      'workers.dev left to its default',
      { worker: { ...beside, workersDev: undefined } },
      /exactly/,
    ],
    ['preview addresses', { worker: { ...beside, previewUrls: true } }, /previewUrls/],
    [
      'a route',
      { worker: { ...beside, triggers: [triggers.fetch({ pattern: 'mygjakova.com/*' })] } },
      /also sets triggers/,
    ],
    ['code', { worker: { ...beside, entrypoint: './src/worker.ts' } }, /also sets entrypoint/],
    [
      'another setting beside the Worker',
      { worker: beside, accountId: 'x' },
      /also sets accountId/,
    ],
  ])('is never %s', (_, config, why) => {
    expect(() => shapeOf(config)).toThrow(why);
  });
});
