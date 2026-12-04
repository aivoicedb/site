import type { APIRoute } from 'astro';
import { PLATFORMS, type PlatformGuide } from '../../data/platforms';
import { VOICE_BY_SLUG, type VoiceProfile } from '../../data/voices';
import { SITE } from '../../data/site';

export function getStaticPaths() {
  return PLATFORMS.map((platform) => ({
    params: { slug: platform.slug },
    props: { platform },
  }));
}

export const GET: APIRoute = ({ props }) => {
  const p = props.platform as PlatformGuide;
  const voices = p.primaryVoiceSlugs
    .map((s) => VOICE_BY_SLUG.get(s))
    .filter((v): v is VoiceProfile => Boolean(v));

  const md = [
    `# ${p.title}`,
    '',
    `> ${p.headline} | Recommended model: \`${p.recommendedModel}\``,
    '',
    `Canonical URL: ${SITE.url}/platforms/${p.slug}`,
    '',
    '## Top Auditioned Voices',
    ...voices.map(
      (v) =>
        `- **${v.shortName}** (\`${v.voiceId}\`) — ${v.measuredWpm} WPM, ${v.qualityTier}, ${v.primaryUseCase}. Share: ${v.shareUrl} | Specs: ${SITE.url}/voices/${v.slug}`
    ),
    '',
    '## Why It Matters',
    p.whyItMatters,
    '',
    '## Setup Steps',
    ...p.setupSteps.map((s, i) => `${i + 1}. ${s}`),
    '',
    `## ${p.codeLabel}`,
    '```',
    p.codeSnippet,
    '```',
    '',
    `Retiring Dec 31 IDs to audit: ${p.retiringIdsToWatch.join(', ')}`,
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
