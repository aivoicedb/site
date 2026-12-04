import type { APIRoute } from 'astro';

export const prerender = false;

const ALLOWED_EVENTS = new Set([
  'copy_id',
  'open_elevenlabs',
  'play_preview',
  'scanner_run',
  'mcp_call',
]);

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = (await request.json()) as { event?: string; meta?: Record<string, unknown>; path?: string };
    const event = String(data?.event ?? '');
    if (!ALLOWED_EVENTS.has(event)) {
      return new Response(null, { status: 204 });
    }
    // Zero-cookie structured edge log (captured by Cloudflare Workers Logs / Analytics Engine)
    console.log(
      JSON.stringify({
        type: 'aivoicedb_event',
        event,
        path: String(data?.path ?? '').slice(0, 120),
        meta: data?.meta ?? {},
        ts: new Date().toISOString(),
      })
    );
  } catch {
    // Ignore malformed telemetry payloads silently
  }
  return new Response(null, {
    status: 204,
    headers: { 'Cache-Control': 'no-store' },
  });
};
