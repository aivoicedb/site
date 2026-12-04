import type { APIRoute } from 'astro';
import { VOICES, formatCount, type VoiceProfile } from '../../data/voices';
import { RETIRING_VOICES } from '../../data/retiring-voices';
import { SITE } from '../../data/site';

export function getStaticPaths() {
  return VOICES.map((voice) => ({
    params: { slug: voice.slug },
    props: { voice },
  }));
}

export const GET: APIRoute = ({ props }) => {
  const voice = props.voice as VoiceProfile;
  const replaces = RETIRING_VOICES.filter((r) => r.recommendedUpgradeSlugs.includes(voice.slug));

  const md = [
    `# ${voice.shortName} — ElevenLabs Voice ID \`${voice.voiceId}\``,
    '',
    `> ${voice.headline}`,
    '',
    `- **Full ElevenLabs Name:** ${voice.fullName}`,
    `- **Voice ID:** \`${voice.voiceId}\``,
    `- **ElevenLabs Share URL:** ${voice.shareUrl}`,
    `- **Web Page:** ${SITE.url}/voices/${voice.slug}`,
    `- **Preview MP3:** ${SITE.url}${voice.previewAudio} (${voice.previewDurationSec}s)`,
    `- **Measured Pace:** ${voice.measuredWpm} WPM`,
    `- **Quality Tier:** ${voice.qualityTier}`,
    `- **Profile:** ${voice.accent}, ${voice.gender}, ${voice.age}`,
    `- **Primary Use Case:** ${voice.primaryUseCase}`,
    `- **Verified Public Adoption:** ${formatCount(voice.addsCount)} library saves · ${formatCount(voice.chars1y)} annual characters · ${voice.noticePeriodDays}-day notice period`,
    '',
    '## First-Hand Vocal Notes',
    voice.vocalNotes,
    '',
    `Preview transcript: "${voice.previewTranscript}"`,
    '',
    '## Best For',
    ...voice.bestFor.map((b) => `- ${b}`),
    '',
    '## Skip For',
    ...voice.skipFor.map((s) => `- ${s}`),
    '',
    '## Recommended ElevenLabs Settings',
    `- Model: \`${voice.recommendedSettings.model}\``,
    `- Stability: \`${voice.recommendedSettings.stability}\``,
    `- Similarity Boost: \`${voice.recommendedSettings.similarityBoost}\``,
    `- Style: \`${voice.recommendedSettings.style}\``,
    `- Speed: \`${voice.recommendedSettings.speed}\``,
    '',
    ...(replaces.length
      ? [
          '## Dec 31, 2026 Retiring Default Voice Upgrade Matches',
          ...replaces.map((r) => `- Replaces **${r.name}** (\`${r.voiceId}\`) — ${SITE.url}/replace/${r.slug}`),
          '',
        ]
      : []),
    '## Python SDK Quickstart',
    '```python',
    'from elevenlabs.client import ElevenLabs',
    'client = ElevenLabs()',
    `audio = client.text_to_speech.convert(voice_id="${voice.voiceId}", text="Your script here.", model_id="${voice.recommendedSettings.model}")`,
    '```',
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
