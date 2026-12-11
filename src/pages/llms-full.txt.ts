import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { VOICES, VOICE_BY_SLUG, formatCount } from '../data/voices';
import { RETIRING_VOICES, LEGACY_PREMADE_VOICES } from '../data/retiring-voices';
import { GUIDES } from '../data/guides';
import { PLATFORMS } from '../data/platforms';
import { SOUND_COLLECTIONS } from '../data/sounds';

export const GET: APIRoute = () => {
  const sections: string[] = [
    `# ${SITE.name} — Complete ElevenLabs Voice Casting, Platform & Dec 31, 2026 Migration Reference`,
    '',
    `Source: ${SITE.url} | AI Terms: ${SITE.url}/ai.txt | Last verified: ${SITE.lastVerified} | Zero-key MCP: ${SITE.mcpEndpoint}`,
    '',
    '## 1. Quick Casting Matrix (Top Picks by Job & Service)',
    '- YouTube Shorts / Reels / TikTok / CapCut / OpusClip / Crayo hooks: **Tim Hook** (`apOzcbHULxCnvWfHPd41`, 215 WPM HQ), **Marcus** (`egdQA558M1sKeWXK6DIf`, 206 WPM HQ), **Miles** (`vSjOBQp24DUB2COr2xI9`, 212 WPM HQ)',
    '- Daily Tech/Finance/Business Explainers, SaaS Demos & HeyGen Avatars: **Marcus** (`egdQA558M1sKeWXK6DIf`, 206 WPM HQ), **Don** (`8IbUB2LiiCZ85IJAHNnZ`, 161 WPM HQ), **Logan** (`jD4PjnscE4XmlzgsuqY0`, 207 WPM HQ), **Seth** (`vubqaTMOTgKEEb0c70n1`, 177 WPM HQ)',
    '- Customer Service, Customer Support, AI Receptionists, Call Centers, IVR, ElevenLabs Agents, Vapi AI, Retell AI, LiveKit, Pipecat, GoHighLevel & Twilio Phone Agents (`eleven_flash_v2_5`): **Joseph** (`8fcyCHOzlKDlxh1InJSf`, 177 WPM HQ, 415M+ chars/yr), **Marcus** (`egdQA558M1sKeWXK6DIf`), **Noah** (`eZm9vdjYgL9PZKtf7XMM`, 186 WPM HQ)',
    '- True Crime, Mystery, Thrillers & Dark Audiobooks: **Jake** (`ev2kMR9ZJZZsemuogS5u`, 193 WPM HQ, 80M+ chars/yr), **Colby** (`XXxEgZQUteXm4aqJs5PQ`, 177 WPM), **Dean** (`5OIl3MClvHTQsNIdLybn`, 157 WPM)',
    '- Comedy Animation, Cartoon & Gaming Characters: **Nathan** (`g2W4HAjKvdW93AmsjsOx`, 169 WPM), **Nolan** (`R9EZoy8pXSL8Yh4yxiew`, 172 WPM HQ), **Revenant** (`b3tuFWghbXYRa9Cs9MJf`, 160 WPM)',
    '- Southern & Americana Storytelling / Westerns / Regional Ads: **Colby** (`XXxEgZQUteXm4aqJs5PQ`, 177 WPM), **Wesley** (`L7tnZ2Iaul3XxXEBVYoz`, 181 WPM HQ)',
    '- ASMR, Sleep Stories & Whisper Meditation: **Summer** (`AKwz5NMYNqYa2epAwn6M`, 125 WPM)',
    '',
    '## 2. 2026 ElevenLabs TTS Models Quick Reference',
    '- `eleven_v4`: Flagship emotive quality across 90+ languages (best for YouTube, Shorts, audiobooks, ads, documentaries)',
    '- `eleven_flash_v2_5`: Ultra-low-latency (~75ms TTFB) & cost-effective (mandatory for Vapi, Retell, LiveKit, Twilio phone agents)',
    '- `eleven_v3`: Expressive speech synthesis supporting audio tags & 70+ languages (great for character scripts)',
    '',
    '## 3. Complete Auditioned Voice Catalog (17 Voices)',
  ];

  for (const v of VOICES) {
    sections.push(
      `### ${v.shortName} — \`${v.voiceId}\``,
      `- Full ElevenLabs Name: ${v.fullName}`,
      `- ElevenLabs Share URL: ${v.shareUrl}`,
      `- AIVoiceDB Page: ${SITE.url}/voices/${v.slug}`,
      `- Preview MP3: ${SITE.url}${v.previewAudio} (${v.previewDurationSec}s)`,
      `- Specs: ${v.qualityTier} | ${v.measuredWpm} WPM | ${v.accent} ${v.gender} (${v.age}) | ${formatCount(v.addsCount)} library saves | ${formatCount(v.chars1y)} chars/yr`,
      `- Primary Use Case: ${v.primaryUseCase}`,
      `- Summary: ${v.editorialSummary}`,
      `- Vocal Notes: ${v.vocalNotes}`,
      `- Best For: ${v.bestFor.join('; ')}`,
      `- Skip For: ${v.skipFor.join('; ')}`,
      `- Recommended Settings: model=${v.recommendedSettings.model}, stability=${v.recommendedSettings.stability}, similarity_boost=${v.recommendedSettings.similarityBoost}, style=${v.recommendedSettings.style}, speed=${v.recommendedSettings.speed}`,
      ''
    );
  }

  sections.push(
    '## 4. ElevenLabs Dec 31, 2026 Default Voice Retirement Replacements (All 19)',
    'All 19 legacy ElevenLabs Default voices retire on December 31, 2026. Migrate retiring defaults to ElevenLabs\' official Infinity (∞) replacement IDs (web UI free; paid plan required for Voice Library API calls), or audition curated Voice Library upgrades.',
    ''
  );

  for (const r of RETIRING_VOICES) {
    const ups = r.recommendedUpgradeSlugs
      .map((s) => VOICE_BY_SLUG.get(s))
      .filter((v): v is NonNullable<typeof v> => Boolean(v))
      .map((v) => `${v.shortName} (\`${v.voiceId}\`, ${v.measuredWpm} WPM ${v.qualityTier})`)
      .join(', ');
    sections.push(
      `- **${r.name}** (\`${r.voiceId}\`, ${r.accent} ${r.gender}) -> Official Infinity ∞: **${r.infinity.name}** (\`${r.infinity.voiceId}\`) | Paid Upgrades: ${ups} | Guide: ${SITE.url}/replace/${r.slug}`
    );
  }

  sections.push('', '## 5. Legacy Pre-2025 Premade IDs (Also Caught by Scanner & CLI)');
  for (const leg of LEGACY_PREMADE_VOICES) {
    sections.push(
      `- **${leg.name}** (\`${leg.voiceId}\`) -> Suggested Infinity ∞: **${leg.suggestedInfinityName}** (\`${leg.suggestedInfinityId}\`)`
    );
  }

  sections.push('', `## 6. Platform & Tool Integration Playbooks (${PLATFORMS.length})`);
  for (const p of PLATFORMS) {
    const picks = p.primaryVoiceSlugs
      .map((s) => VOICE_BY_SLUG.get(s))
      .filter((v): v is NonNullable<typeof v> => Boolean(v))
      .map((v) => `${v.shortName} (\`${v.voiceId}\`)`)
      .join(', ');
    sections.push(
      `- **${p.platformName}** (${SITE.url}/platforms/${p.slug}, model \`${p.recommendedModel}\`): ${picks}`
    );
  }

  sections.push('', `## 7. Sound Collections (${SOUND_COLLECTIONS.length})`);
  for (const s of SOUND_COLLECTIONS) {
    sections.push(`- **${s.title}** (${SITE.url}/sounds/${s.slug}): ${s.typicalWpmRange}`);
  }

  sections.push('', `## 8. Niche & Technical Buyer Guides (${GUIDES.length})`);
  for (const g of GUIDES) {
    const top = VOICE_BY_SLUG.get(g.primaryPickSlug);
    sections.push(
      `- **${g.title}** (${SITE.url}/guides/${g.slug}): #1 pick ${top?.shortName} (\`${top?.voiceId}\`), model \`${g.recommendedModel}\``
    );
  }

  sections.push(
    '',
    '## 9. Tools, Templates, Custom Studio Inquiries, MCP Server & CLI',
    `- Claude Code install: \`claude mcp add --transport http aivoicedb ${SITE.mcpEndpoint}\``,
    `- Terminal audit CLI: \`npx ${SITE.cliPackage} .\``,
    `- Downloadable n8n, Vapi, Retell, LiveKit & GoHighLevel JSON Templates: ${SITE.url}/templates`,
    `- Custom Live Pickups & Dedicated Brand Voice Sessions: ${SITE.url}/custom-voice (Markdown: ${SITE.url}/custom-voice.md, email: ${SITE.contactEmail}; note: existing public ElevenLabs Voice Library voices cannot be granted exclusive rights—brand-exclusive rights require a separate brand-new recording session)`,
    `- Script WPM Calculator: ${SITE.url}/tools/wpm-calculator`,
    `- WPM Benchmark Research: ${SITE.url}/research/wpm-benchmark`,
    ''
  );

  return new Response(sections.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
