import type { APIRoute } from 'astro';
import { GUIDES, type BuyerGuide } from '../../data/guides';
import { VOICE_BY_SLUG, type VoiceProfile } from '../../data/voices';
import { SITE } from '../../data/site';

export function getStaticPaths() {
  return GUIDES.map((guide) => ({
    params: { slug: guide.slug },
    props: { guide },
  }));
}

export const GET: APIRoute = ({ props }) => {
  const g = props.guide as BuyerGuide;
  const primary = VOICE_BY_SLUG.get(g.primaryPickSlug);
  const runnerUps = g.runnerUpSlugs
    .map((s) => VOICE_BY_SLUG.get(s))
    .filter((v): v is VoiceProfile => Boolean(v));

  const md = [
    `# ${g.title}`,
    '',
    `> ${g.subtitle}`,
    '',
    `- **Canonical URL:** ${SITE.url}/guides/${g.slug}`,
    `- **Category:** ${g.category}`,
    `- **Recommended Model:** \`${g.recommendedModel}\``,
    `- **Target Audience:** ${g.targetAudience}`,
    '',
    '## #1 Recommended ElevenLabs Voice',
    ...(primary
      ? [
          `- **${primary.shortName}** (\`${primary.voiceId}\`) — ${primary.measuredWpm} WPM, ${primary.qualityTier}, ${primary.primaryUseCase}`,
          `  - Share URL: ${primary.shareUrl}`,
          `  - Full Specs: ${SITE.url}/voices/${primary.slug}`,
        ]
      : []),
    '',
    '## Strong Alternatives',
    ...runnerUps.map(
      (v) => `- **${v.shortName}** (\`${v.voiceId}\`) — ${v.measuredWpm} WPM, ${v.qualityTier} | ${v.shareUrl}`
    ),
    '',
    '## Key Criteria & Tips',
    ...g.keyCriteria.map((c) => `- ${c}`),
    ...g.tips.map((t) => `- ${t}`),
    '',
    '## Mistakes to Avoid',
    ...g.avoidMistakes.map((m) => `- ${m}`),
    ...(g.faqs.length
      ? ['', '## FAQ', ...g.faqs.flatMap((f) => [`### ${f.q}`, f.a, ''])]
      : []),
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
