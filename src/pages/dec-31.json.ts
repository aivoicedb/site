import type { APIRoute } from 'astro';
import { RETIRING_VOICES, LEGACY_PREMADE_VOICES } from '../data/retiring-voices';
import { VOICE_BY_SLUG } from '../data/voices';
import { SITE } from '../data/site';

export const GET: APIRoute = () => {
  const payload = {
    schema_version: '1.0',
    source: SITE.name,
    cutoff_date: SITE.cutoffDate,
    last_verified: SITE.lastVerified,
    scanner_url: `${SITE.url}/scanner`,
    mcp_endpoint: SITE.mcpEndpoint,
    retiring_default_voices: RETIRING_VOICES.map((r) => ({
      slug: r.slug,
      name: r.name,
      old_voice_id: r.voiceId,
      cutoff_date: r.cutoffDate,
      gender: r.gender,
      accent: r.accent,
      original_vibe: r.originalVibe,
      official_infinity_replacement: {
        name: r.infinity.name,
        voice_id: r.infinity.voiceId,
        share_url: r.infinity.shareUrl,
        preview_audio_url: r.infinity.previewAudio ? `${SITE.url}${r.infinity.previewAudio}` : null,
      },
      curated_paid_library_upgrades: r.recommendedUpgradeSlugs
        .map((s) => VOICE_BY_SLUG.get(s))
        .filter((v): v is NonNullable<typeof v> => Boolean(v))
        .map((v) => ({
          slug: v.slug,
          name: v.shortName,
          voice_id: v.voiceId,
          measured_wpm: v.measuredWpm,
          quality_tier: v.qualityTier,
          share_url: v.shareUrl,
          page_url: `${SITE.url}/voices/${v.slug}`,
        })),
      migration_guide_url: `${SITE.url}/replace/${r.slug}`,
      markdown_url: `${SITE.url}/replace/${r.slug}.md`,
      honest_fit_note: r.honestFitNote,
    })),
    legacy_premade_voices: LEGACY_PREMADE_VOICES.map((leg) => ({
      name: leg.name,
      old_voice_id: leg.voiceId,
      note: leg.note,
      suggested_infinity_name: leg.suggestedInfinityName,
      suggested_infinity_id: leg.suggestedInfinityId,
    })),
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
