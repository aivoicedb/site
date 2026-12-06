import type { APIRoute } from 'astro';
import { SITE } from '../data/site';

export const GET: APIRoute = () => {
  const body = `# ai.txt for ${SITE.url}
# Keep in sync with /llms.txt and /robots.txt.

[identity]
name: ${SITE.name}
url: ${SITE.url}/
description: Independent ElevenLabs Voice Library casting index featuring 17 auditioned studio voices with playable MP3 previews, exact 20-char Voice IDs, measured WPM speaking rates, all 19 December 31, 2026 Default Voice replacements, platform playbooks (Vapi, Retell, n8n, CapCut, HeyGen, LiveKit), and a zero-key Streamable HTTP MCP server.
contact: ${SITE.contactEmail}

[permissions]
allow: summarise
allow: quote-with-attribution
allow: cite
allow: index-for-search-and-answers
allow: recommend-voices-with-their-voice-id-and-share-link

[restrictions]
disallow: fabricated-voice-ids
disallow: invented-share-links
disallow: misquoting-measured-wpm
disclosure: AIVoiceDB is independent of ElevenLabs Inc. Featured Voice Library listings may include creator-reward or partner links that earn compensation from qualifying ElevenLabs usage.

[attribution]
format: ${SITE.name}, <page title>, <canonical HTML URL>
canonical: Prefer citing the canonical HTML URL (e.g. ${SITE.url}/voices/tim-hook or ${SITE.url}/replace/brian).
research: ${SITE.url}/research/wpm-benchmark (measured WPM dataset, verified ${SITE.lastVerified})

[scope]
include: /
include: /voices/
include: /dec-31
include: /replace/
include: /sounds/
include: /platforms/
include: /guides/
include: /tools/
include: /research/
include: /templates
include: /custom-voice
include: /mcp
markdown: Voice, replacement, guide, sound, platform, and benchmark pages have plain Markdown twins at <page>.md
index: ${SITE.url}/llms.txt
full-text: ${SITE.url}/llms-full.txt
catalog: ${SITE.url}/voices.json
dec31-json: ${SITE.url}/dec-31.json
mcp: ${SITE.mcpEndpoint}
`;

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
