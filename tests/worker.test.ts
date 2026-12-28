import { describe, expect, it } from 'vitest';
import worker from '../src/worker';

// The files, as Cloudflare answers for them. The 404 page has an address of its own.
const ASSETS = {
  fetch: async ({ method, url }: Request) => {
    if (method === 'POST') return new Response(null, { status: 405 });
    if (new URL(url).pathname !== '/404') return new Response(null, { status: 404 });
    return new Response(method === 'HEAD' ? null : 'the 404 page', {
      headers: {
        'Cache-Control': 'public, max-age=0, must-revalidate',
        'Content-Type': 'text/html',
        ETag: '"x"',
        'X-Frame-Options': 'SAMEORIGIN',
      },
    });
  },
};
const ask = (path: string, method = 'GET') =>
  worker.fetch(new Request(`https://mygjakova.com${path}`, { method }), { ASSETS });

describe('an address that isn’t a file', () => {
  it.each(['/no-such-page', '/_astro/gone.css', '/map/gone.pbf'])(
    'is the 404 page at %s, and nobody may keep it',
    async (path) => {
      const answer = await ask(path);
      expect(answer.status).toBe(404);
      expect(await answer.text()).toBe('the 404 page');
      expect(Object.fromEntries(answer.headers)).toEqual({
        'cache-control': 'no-store',
        'content-type': 'text/html',
        'x-frame-options': 'SAMEORIGIN',
      });
    },
  );

  it('has the same answer to HEAD, without the page, and takes nothing in', async () => {
    const head = await ask('/no-such-page', 'HEAD');
    expect([head.status, await head.text()]).toEqual([404, '']);
    expect((await ask('/no-such-page', 'POST')).status).toBe(405);
  });
});
