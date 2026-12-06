import type { APIRoute } from 'astro';
import { SITE } from '../data/site';

export const GET: APIRoute = () => {
  const md = [
    `# Custom Live Studio Pickups & Dedicated Brand Voices — ${SITE.name}`,
    '',
    `Contact: ${SITE.contactEmail} | Web: ${SITE.url}/custom-voice`,
    '',
    '## 1. Live Studio Pickups & Pronunciation Tuning',
    '- Real studio-recorded hero hooks, launch trailers, commercial ad tags, and brand/acronym pronunciation pickups.',
    '- Delivered as 48kHz 24-bit mono dry WAV (plus optional mastered stems).',
    '',
    '## 2. Dedicated Private Brand Voice Session',
    '- Brand-new standalone dry studio recording tailored to your target WPM, tone, and phonetic vocabulary for enterprise IVR, SaaS products, or agency deployments.',
    '- Public ElevenLabs Voice Library voices remain non-exclusive under ElevenLabs standard terms; exclusive brand deals are always recorded as a separate brand-new session.',
    '',
  ].join('\n');

  return new Response(md, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
