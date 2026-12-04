import type { APIRoute } from 'astro';
import { VOICES } from '../data/voices';
import { SITE } from '../data/site';

export const GET: APIRoute = () => {
  const payload = {
    schema_version: '1.0',
    source: SITE.name,
    url: SITE.url,
    mcp_endpoint: SITE.mcpEndpoint,
    last_verified: SITE.lastVerified,
    count: VOICES.length,
    voices: VOICES.map((v) => ({
      slug: v.slug,
      short_name: v.shortName,
      full_name: v.fullName,
      voice_id: v.voiceId,
      share_url: v.shareUrl,
      page_url: `${SITE.url}/voices/${v.slug}`,
      markdown_url: `${SITE.url}/voices/${v.slug}.md`,
      preview_audio_url: `${SITE.url}${v.previewAudio}`,
      preview_duration_sec: v.previewDurationSec,
      preview_transcript: v.previewTranscript,
      measured_wpm: v.measuredWpm,
      quality_tier: v.qualityTier,
      accent: v.accent,
      gender: v.gender,
      age: v.age,
      primary_use_case: v.primaryUseCase,
      categories: v.categories,
      style_tags: v.styleTags,
      library_adds: v.addsCount,
      annual_characters: v.chars1y,
      notice_period_days: v.noticePeriodDays,
      headline: v.headline,
      editorial_summary: v.editorialSummary,
      vocal_notes: v.vocalNotes,
      best_for: v.bestFor,
      skip_for: v.skipFor,
      recommended_settings: v.recommendedSettings,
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
