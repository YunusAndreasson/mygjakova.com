// Runs only for an address that isn't a file (cloudflare.config.ts) and answers with
// the 404 page. Everything else is dist/ itself.
//
// Cloudflare can send the page without this, but with the caching that
// public/_headers gives the address, and it would let a browser keep a missing
// /_astro/ file as missing for a year. That file can be there a second later, when
// a new version has reached every location.
interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

export default {
  async fetch({ method, url }: Request, env: Env): Promise<Response> {
    // By its own address the page is a 200, with the headers in public/_headers.
    const page = await env.ASSETS.fetch(new Request(new URL('/404', url), { method }));
    if (page.status !== 200) return page; // the 405 to anything but GET and HEAD
    const headers = new Headers(page.headers);
    headers.set('Cache-Control', 'no-store');
    headers.delete('ETag');
    return new Response(page.body, { status: 404, headers });
  },
};
