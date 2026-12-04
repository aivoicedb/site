import type { APIRoute } from 'astro';
import { VOICES, formatCount } from '../../data/voices';
import { SITE } from '../../data/site';

export const GET: APIRoute = () => {
  const byWpm = [...VOICES].sort((a, b) => b.measuredWpm - a.measuredWpm);
  const md = [
    '# Measured Speaking Rates (WPM) Across 17 ElevenLabs Voices',
    '',
    `Source: ${SITE.url}/research/wpm-benchmark | Verified: ${SITE.lastVerified} | Raw JSON: ${SITE.url}/voices.json`,
    '',
    '| Voice | Voice ID | Measured WPM | 45s Short Words | 1,000 Words Runtime | Quality | Library Saves | Primary Use Case |',
    '|---|---|---:|---:|---:|---|---:|---|',
    ...byWpm.map((v) => {
      const mins = 1000 / v.measuredWpm;
      const m = Math.floor(mins);
      const s = Math.round((mins - m) * 60);
      const w45 = Math.round((45 / 60) * v.measuredWpm);
      return `| **${v.shortName}** | \`${v.voiceId}\` | ${v.measuredWpm} | ~${w45}w | ${m}m ${String(s).padStart(2, '0')}s | ${v.qualityTier} | ${formatCount(v.addsCount)} | ${v.primaryUseCase} |`;
    }),
    '',
    '## Key Takeaways',
    '- **205–215 WPM (Shorts & Fast Hooks):** Tim Hook (`apOzcbHULxCnvWfHPd41`), Miles (`vSjOBQp24DUB2COr2xI9`), Marcus (`egdQA558M1sKeWXK6DIf`), Logan (`jD4PjnscE4XmlzgsuqY0`), Aries (`CJgwg9MvsyDQ2txugmDS`)',
    '- **170–195 WPM (Phone Agents, Storytelling & Dark Narration):** Jake (`ev2kMR9ZJZZsemuogS5u`), Noah (`eZm9vdjYgL9PZKtf7XMM`), Wesley (`L7tnZ2Iaul3XxXEBVYoz`), Joseph (`8fcyCHOzlKDlxh1InJSf`), Colby (`XXxEgZQUteXm4aqJs5PQ`), Seth (`vubqaTMOTgKEEb0c70n1`), Nolan (`R9EZoy8pXSL8Yh4yxiew`)',
    '- **125–169 WPM (Audiobooks, Horror, Characters & ASMR):** Nathan (`g2W4HAjKvdW93AmsjsOx`), Don (`8IbUB2LiiCZ85IJAHNnZ`), Revenant (`b3tuFWghbXYRa9Cs9MJf`), Dean (`5OIl3MClvHTQsNIdLybn`), Summer (`AKwz5NMYNqYa2epAwn6M`)',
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
