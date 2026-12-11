import type { APIRoute } from 'astro';
import { RETIRING_VOICES, type RetiringVoice } from '../../data/retiring-voices';
import { VOICE_BY_SLUG } from '../../data/voices';
import { SITE } from '../../data/site';

export function getStaticPaths() {
  return RETIRING_VOICES.map((retiring) => ({
    params: { slug: retiring.slug },
    props: { retiring },
  }));
}

export const GET: APIRoute = ({ props }) => {
  const r = props.retiring as RetiringVoice;
  const upgrades = r.recommendedUpgradeSlugs
    .map((s) => VOICE_BY_SLUG.get(s))
    .filter((v): v is NonNullable<typeof v> => Boolean(v));

  const md = [
    `# ElevenLabs ${r.name} (\`${r.voiceId}\`) Replacement — Dec 31, 2026 Cutoff`,
    '',
    `ElevenLabs is retiring legacy Default voice **${r.name}** (\`${r.voiceId}\`, ${r.accent} ${r.gender} — ${r.originalVibe}) on **December 31, 2026**.`,
    '',
    '## 1. Official ElevenLabs Infinity (∞) Replacement',
    `- **Name:** ${r.infinity.name}`,
    `- **Voice ID:** \`${r.infinity.voiceId}\``,
    `- **ElevenLabs Share URL:** ${r.infinity.shareUrl}`,
    ...(r.infinity.previewAudio ? [`- **Preview MP3:** ${SITE.url}${r.infinity.previewAudio}`] : []),
    `- **Notes:** ${r.infinity.description}`,
    '',
    '## 2. Drop-In Code Diff',
    '```diff',
    `- VOICE_ID = "${r.voiceId}"  # ${r.name} (RETIRES DEC 31, 2026)`,
    `+ VOICE_ID = "${r.infinity.voiceId}"  # ${r.infinity.name} (Official Infinity ∞ Replacement; paid plan required for API)`,
    '```',
    '',
    '## 3. Auditioned Paid Voice Library Upgrades',
    r.honestFitNote,
    '',
    ...upgrades.map(
      (u) =>
        `- **${u.shortName}** (\`${u.voiceId}\`) — ${u.measuredWpm} WPM, ${u.qualityTier}, ${u.primaryUseCase}. Share: ${u.shareUrl} | Specs: ${SITE.url}/voices/${u.slug}`
    ),
    '',
    `Full interactive scanner: ${SITE.url}/scanner | Zero-key MCP: ${SITE.mcpEndpoint}`,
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
