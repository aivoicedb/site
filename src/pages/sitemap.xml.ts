import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { VOICES } from '../data/voices';
import { RETIRING_VOICES } from '../data/retiring-voices';
import { GUIDES } from '../data/guides';
import { SOUND_COLLECTIONS } from '../data/sounds';
import { PLATFORMS } from '../data/platforms';

export const GET: APIRoute = () => {
  const urls: Array<{ loc: string; priority: string; changefreq: string }> = [
    { loc: '/', priority: '1.0', changefreq: 'daily' },
    { loc: '/voices', priority: '0.95', changefreq: 'daily' },
    { loc: '/dec-31', priority: '1.0', changefreq: 'daily' },
    { loc: '/scanner', priority: '0.95', changefreq: 'weekly' },
    { loc: '/compare', priority: '0.9', changefreq: 'weekly' },
    { loc: '/tools/wpm-calculator', priority: '0.9', changefreq: 'weekly' },
    { loc: '/research/wpm-benchmark', priority: '0.9', changefreq: 'weekly' },
    { loc: '/sounds', priority: '0.9', changefreq: 'weekly' },
    { loc: '/platforms', priority: '0.9', changefreq: 'weekly' },
    { loc: '/guides', priority: '0.9', changefreq: 'weekly' },
    { loc: '/templates', priority: '0.9', changefreq: 'weekly' },
    { loc: '/custom-voice', priority: '0.88', changefreq: 'monthly' },
    { loc: '/custom-voice.md', priority: '0.78', changefreq: 'monthly' },
    { loc: '/mcp', priority: '0.9', changefreq: 'weekly' },
    { loc: '/llms.txt', priority: '0.8', changefreq: 'daily' },
    { loc: '/llms-full.txt', priority: '0.8', changefreq: 'daily' },
    { loc: '/ai.txt', priority: '0.75', changefreq: 'weekly' },
    { loc: '/voices.json', priority: '0.8', changefreq: 'daily' },
    { loc: '/dec-31.json', priority: '0.85', changefreq: 'daily' },
    ...VOICES.map((v) => ({ loc: `/voices/${v.slug}`, priority: '0.92', changefreq: 'weekly' })),
    ...RETIRING_VOICES.map((r) => ({ loc: `/replace/${r.slug}`, priority: '0.95', changefreq: 'daily' })),
    ...PLATFORMS.map((p) => ({ loc: `/platforms/${p.slug}`, priority: '0.9', changefreq: 'weekly' })),
    ...SOUND_COLLECTIONS.map((s) => ({ loc: `/sounds/${s.slug}`, priority: '0.88', changefreq: 'weekly' })),
    ...GUIDES.map((g) => ({ loc: `/guides/${g.slug}`, priority: '0.88', changefreq: 'weekly' })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${SITE.url}${u.loc}</loc>
    <lastmod>${SITE.lastVerified}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
