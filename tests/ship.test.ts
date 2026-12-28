import { bindings, triggers } from 'cf/config';
import { describe, expect, it } from 'vitest';
import shipped from '../cloudflare.config';
import { checkBuildConfig, shapeOf } from '../scripts/ship-config.mjs';
import build from '../wrangler.config';

// The guard is all that stands between a changed config and the wrong Worker, or
// the live domain moving early, so every way past it that we know of is here.
const beside = { ...shipped.worker, domains: undefined, workersDev: true };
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
    ['other code', { worker: { ...beside, entrypoint: './src/other.ts' } }, /must have entrypoint/],
    [
      'code in front of the files',
      { worker: { ...beside, assets: { ...beside.assets, runWorkerFirst: true } } },
      /must have assets/,
    ],
    [
      '404s that may be kept',
      { worker: { ...beside, assets: { ...beside.assets, notFoundHandling: '404-page' } } },
      /must have assets/,
    ],
    [
      'code that reaches more than the files',
      { worker: { ...beside, env: { ...beside.env, KV: bindings.kv() } } },
      /must have env/,
    ],
    [
      'another setting beside the Worker',
      { worker: beside, accountId: 'x' },
      /also sets accountId/,
    ],
  ])('is never %s', (_, config, why) => {
    expect(() => shapeOf(config)).toThrow(why);
  });

  it('is dist/ with the Worker, and no other folder', () => {
    checkBuildConfig(build);
    expect(() => checkBuildConfig({ ...build, assetsDirectory: './public' })).toThrow(/dist/);
    expect(() => checkBuildConfig(() => build)).toThrow(/dist/);
  });
});
