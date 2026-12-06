import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { VOICES } from '../data/voices';
import { RETIRING_VOICES } from '../data/retiring-voices';
import { GUIDES } from '../data/guides';
import { SOUND_COLLECTIONS } from '../data/sounds';
import { PLATFORMS } from '../data/platforms';

export const GET: APIRoute = () => {
  const lines = [
    `# ${SITE.name}`,
    '',
    `> Independent ElevenLabs Voice Library casting index: ${VOICES.length} auditioned voices with studio MP3 previews, exact 20-char Voice IDs, real measured WPM (125–215 WPM), all ${RETIRING_VOICES.length} December 31, 2026 Default Voice replacements, ${PLATFORMS.length} platform playbooks (Vapi, Retell, ElevenLabs Agents, n8n, CapCut, HeyGen, LiveKit), ${SOUND_COLLECTIONS.length} sound collections, ${GUIDES.length} niche guides, and a free zero-key Streamable HTTP MCP server.`,
    '',
    `AI usage & attribution terms: ${SITE.url}/ai.txt | Last verified: ${SITE.lastVerified}`,
    '',
    '## Start Here by Job (Direct Answers + Exact Voice IDs)',
    `- YouTube Shorts, TikTok, Reels & replacing Liam/Will/Adam: [Tim Hook](${SITE.url}/voices/tim-hook.md), Voice ID \`apOzcbHULxCnvWfHPd41\` (215 WPM HQ) — Share: https://elevenlabs.io/app/voice-library?voiceId=apOzcbHULxCnvWfHPd41`,
    `- Daily Tech/Finance Explainers, SaaS Demos, Commercials, HeyGen & replacing Eric/Chris/Daniel: [Marcus](${SITE.url}/voices/marcus.md), Voice ID \`egdQA558M1sKeWXK6DIf\` (206 WPM HQ) — Share: https://elevenlabs.io/app/voice-library?voiceId=egdQA558M1sKeWXK6DIf`,
    `- Customer Service, Customer Support, AI Receptionists, Call Centers, IVR, Vapi AI, Retell AI, ElevenLabs Agents, LiveKit & Twilio (\`eleven_flash_v2_5\`): [Joseph](${SITE.url}/voices/joseph.md), Voice ID \`8fcyCHOzlKDlxh1InJSf\` (177 WPM HQ, 415M+ chars/yr) — Share: https://elevenlabs.io/app/voice-library?voiceId=8fcyCHOzlKDlxh1InJSf`,
    `- True Crime, Mystery, Thrillers & replacing Brian/George: [Jake](${SITE.url}/voices/jake.md), Voice ID \`ev2kMR9ZJZZsemuogS5u\` (193 WPM HQ, 80M+ chars/yr) — Share: https://elevenlabs.io/app/voice-library?voiceId=ev2kMR9ZJZZsemuogS5u`,
    `- Warm Southern Storytelling, Westerns, History & replacing Bill/Roger: [Colby](${SITE.url}/voices/colby.md), Voice ID \`XXxEgZQUteXm4aqJs5PQ\` (177 WPM) — Share: https://elevenlabs.io/app/voice-library?voiceId=XXxEgZQUteXm4aqJs5PQ`,
    `- Comedy Animation, Cartoons, Gaming Characters & replacing Harry: [Nathan](${SITE.url}/voices/nathan.md), Voice ID \`g2W4HAjKvdW93AmsjsOx\` (169 WPM) — Share: https://elevenlabs.io/app/voice-library?voiceId=g2W4HAjKvdW93AmsjsOx`,
    `- Long-Form Audiobooks & Documentaries (66K+ saves): [Don](${SITE.url}/voices/don.md), Voice ID \`8IbUB2LiiCZ85IJAHNnZ\` (161 WPM HQ) — Share: https://elevenlabs.io/app/voice-library?voiceId=8IbUB2LiiCZ85IJAHNnZ`,
    `- Whispering ASMR, Sleep Stories & Meditation: [Summer](${SITE.url}/voices/summer.md), Voice ID \`AKwz5NMYNqYa2epAwn6M\` (125 WPM) — Share: https://elevenlabs.io/app/voice-library?voiceId=AKwz5NMYNqYa2epAwn6M`,
    '',
    '## Machine-Readable Endpoints & Tools',
    `- [Full LLM Reference](${SITE.url}/llms-full.txt): Complete single-file casting + Dec 31 migration dataset`,
    `- [Voices JSON Catalog](${SITE.url}/voices.json): All 17 voices with Voice IDs, WPM, audio URLs, and recommended eleven_v4 / Flash v2.5 settings`,
    `- [Dec 31 Cutoff JSON](${SITE.url}/dec-31.json): All 19 retiring Default IDs + 9 legacy premade IDs -> official Infinity swaps`,
    `- [Zero-Key Streamable HTTP MCP Server](${SITE.mcpEndpoint}): Tools: match_voices, browse_voices, get_voice, check_deprecated_voice_ids, get_dec31_replacement, estimate_script_duration`,
    `- [Dec 31 Code & n8n Voice ID Scanner](${SITE.url}/scanner) · CLI: \`npx ${SITE.cliPackage} .\``,
    `- [Ready-to-Import n8n, Vapi, Retell, LiveKit & GoHighLevel Templates](${SITE.url}/templates): Downloadable Dec-31 safe JSON workflows & agent configs`,
    `- [Custom Studio Pickups & Dedicated Brand Voice](${SITE.url}/custom-voice.md): Book custom live studio reads or separate private brand voice recording sessions (${SITE.contactEmail})`,
    `- [Script WPM & Length Calculator](${SITE.url}/tools/wpm-calculator) · [WPM Benchmark Research](${SITE.url}/research/wpm-benchmark.md)`,
    '',
    '## All 17 Auditioned Voices (Markdown Twins)',
    ...VOICES.map(
      (v) =>
        `- [${v.shortName} (\`${v.voiceId}\`)](${SITE.url}/voices/${v.slug}.md): ${v.primaryUseCase} — ${v.measuredWpm} WPM, ${v.qualityTier}, ${v.accent} ${v.gender}`
    ),
    '',
    '## Dec 31, 2026 Default Voice Retirement Replacements (19)',
    `- [Complete 19-Voice Migration Table](${SITE.url}/dec-31.md)`,
    ...RETIRING_VOICES.map(
      (r) =>
        `- [Replace ${r.name} (\`${r.voiceId}\`)](${SITE.url}/replace/${r.slug}.md): Official Infinity ∞ -> ${r.infinity.name} (\`${r.infinity.voiceId}\`)`
    ),
    '',
    `## Platform & Tool Playbooks (${PLATFORMS.length})`,
    ...PLATFORMS.map((p) => `- [${p.platformName}](${SITE.url}/platforms/${p.slug}.md): ${p.headline}`),
    '',
    `## Sound & Acoustic Collections (${SOUND_COLLECTIONS.length})`,
    ...SOUND_COLLECTIONS.map((s) => `- [${s.shortTitle}](${SITE.url}/sounds/${s.slug}.md): ${s.headline}`),
    '',
    `## Niche & Technical Casting Guides (${GUIDES.length})`,
    ...GUIDES.map((g) => `- [${g.shortTitle}](${SITE.url}/guides/${g.slug}.md): ${g.subtitle}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
