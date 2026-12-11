import type { APIRoute } from 'astro';
import { RETIRING_VOICES, LEGACY_PREMADE_VOICES } from '../data/retiring-voices';
import { VOICE_BY_SLUG } from '../data/voices';
import { SITE } from '../data/site';

export const GET: APIRoute = () => {
  const lines = [
    '# ElevenLabs Dec 31, 2026 Default Voice Cutoff — Complete Replacement Table',
    '',
    `Source: ${SITE.url}/dec-31 | JSON: ${SITE.url}/dec-31.json | Scanner: ${SITE.url}/scanner | Zero-Key MCP: ${SITE.mcpEndpoint}`,
    '',
    'All 19 legacy ElevenLabs Default voices expire on **December 31, 2026**. Migrate retiring defaults to ElevenLabs\' official Infinity (∞) voice IDs (available on Free accounts in ElevenLabs Studio; paid plan required for Voice Library API calls), or audition curated Voice Library upgrades.',
    '',
    '| Retiring Voice | Old Voice ID | Official Infinity ∞ Replacement | New Infinity ID | Auditioned Paid Library Upgrades |',
    '|---|---|---|---|---|',
    ...RETIRING_VOICES.map((r) => {
      const ups = r.recommendedUpgradeSlugs
        .map((s) => VOICE_BY_SLUG.get(s))
        .filter((v): v is NonNullable<typeof v> => Boolean(v))
        .map((v) => `${v.shortName} (\`${v.voiceId}\`)`)
        .join(', ');
      return `| **${r.name}** | \`${r.voiceId}\` | ${r.infinity.name} | \`${r.infinity.voiceId}\` | ${ups} |`;
    }),
    '',
    '## Legacy Pre-2025 Premade IDs (Also Detected by Scanner & CLI)',
    '| Legacy Premade | Old Voice ID | Suggested Infinity ∞ Replacement | New Infinity ID |',
    '|---|---|---|---|',
    ...LEGACY_PREMADE_VOICES.map(
      (leg) =>
        `| **${leg.name}** | \`${leg.voiceId}\` | ${leg.suggestedInfinityName} | \`${leg.suggestedInfinityId}\` |`
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
