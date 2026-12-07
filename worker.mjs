import astroWorker from './dist/_worker.js/index.js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const isApexHost = url.hostname === 'aivoicedb.com';
    const isWwwHost = url.hostname === 'www.aivoicedb.com';

    // 1. Canonicalize HTTP and www hostnames to https://aivoicedb.com with 301 Permanent Redirect
    if ((isApexHost && url.protocol === 'http:') || isWwwHost) {
      const cleanPath = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : url.pathname;
      return Response.redirect(`https://aivoicedb.com${cleanPath}${url.search}`, 301);
    }

    // 2. Canonicalize trailing slashes on apex with 301 (instead of Cloudflare's default 307)
    if (isApexHost && url.pathname.length > 1 && url.pathname.endsWith('/')) {
      const cleanPath = url.pathname.replace(/\/+$/, '');
      return Response.redirect(`https://aivoicedb.com${cleanPath}${url.search}`, 301);
    }

    const res = await astroWorker.fetch(request, env, ctx);

    // Add HSTS on canonical HTTPS responses without altering body/status
    if (isApexHost && url.protocol === 'https:') {
      const headers = new Headers(res.headers);
      if (!headers.has('Strict-Transport-Security')) {
        headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
      }
      return new Response(res.body, {
        status: res.status,
        statusText: res.statusText,
        headers,
      });
    }

    return res;
  },
};
