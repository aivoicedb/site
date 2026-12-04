import type { APIRoute } from 'astro';
import { SOUND_COLLECTIONS, type SoundCollection } from '../../data/sounds';
import { VOICE_BY_SLUG, type VoiceProfile } from '../../data/voices';
import { SITE } from '../../data/site';

export function getStaticPaths() {
  return SOUND_COLLECTIONS.map((sound) => ({
    params: { slug: sound.slug },
    props: { sound },
  }));
}

export const GET: APIRoute = ({ props }) => {
  const s = props.sound as SoundCollection;
  const voices = s.voiceSlugs
    .map((sl) => VOICE_BY_SLUG.get(sl))
    .filter((v): v is VoiceProfile => Boolean(v));

  const md = [
    `# ${s.title}`,
    '',
    `> ${s.headline} (Typical pace: ${s.typicalWpmRange})`,
    '',
    `Canonical URL: ${SITE.url}/sounds/${s.slug}`,
    '',
    '## Auditioned ElevenLabs Voices',
    ...voices.map(
      (v) =>
        `- **${v.shortName}** (\`${v.voiceId}\`) — ${v.measuredWpm} WPM, ${v.qualityTier}, ${v.primaryUseCase}. Share: ${v.shareUrl} | Specs: ${SITE.url}/voices/${v.slug}`
    ),
    '',
    '## When to Pick This Profile',
    ...s.whenToPick.map((w) => `- ${w}`),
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
