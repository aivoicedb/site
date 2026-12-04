import { defineMiddleware } from 'astro:middleware';
import { handleMcpRequest } from './lib/mcp-handler';

export const onRequest = defineMiddleware(async (context, next) => {
  const { hostname, pathname, search } = context.url;
  const method = context.request.method;

  if (hostname === 'www.aivoicedb.com') {
    return Response.redirect(`https://aivoicedb.com${pathname}${search}`, 301);
  }

  if (pathname === '/mcp') {
    const accept = context.request.headers.get('accept') || '';
    const wantsHtml = method === 'GET' && accept.includes('text/html');
    if (!wantsHtml) {
      return handleMcpRequest(context.request);
    }
  }

  return next();
});
