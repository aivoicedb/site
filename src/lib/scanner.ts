import { RETIRING_VOICES, LEGACY_PREMADE_VOICES } from '../data/retiring-voices';
import { VOICE_BY_SLUG, VOICES } from '../data/voices';

export interface ScanHit {
  voiceId: string;
  name: string;
  severity: 'critical_dec31' | 'legacy_premade';
  cutoffDate: string;
  lines: number[];
  occurrences: number;
  officialReplacementName: string;
  officialReplacementId: string;
  replaceGuidePath: string;
  upgrades: Array<{
    slug: string;
    shortName: string;
    voiceId: string;
    measuredWpm: number;
    qualityTier: string;
    primaryUseCase: string;
    shareUrl: string;
    previewAudio: string;
  }>;
}

export interface ScanResult {
  totalMatches: number;
  uniqueDeprecatedIds: number;
  hits: ScanHit[];
  patchedText: string;
}

export function scanTextForDeprecatedVoiceIds(input: string): ScanResult {
  const lines = input.split(/\r?\n/);
  const hits: ScanHit[] = [];
  let patchedText = input;

  for (const r of RETIRING_VOICES) {
    if (!input.includes(r.voiceId)) continue;
    const hitLines: number[] = [];
    let count = 0;
    lines.forEach((line, idx) => {
      if (line.includes(r.voiceId)) {
        hitLines.push(idx + 1);
        count += line.split(r.voiceId).length - 1;
      }
    });
    patchedText = patchedText.split(r.voiceId).join(r.infinity.voiceId);
    hits.push({
      voiceId: r.voiceId,
      name: r.name,
      severity: 'critical_dec31',
      cutoffDate: r.cutoffDate,
      lines: hitLines,
      occurrences: count,
      officialReplacementName: r.infinity.name,
      officialReplacementId: r.infinity.voiceId,
      replaceGuidePath: `/replace/${r.slug}`,
      upgrades: r.recommendedUpgradeSlugs
        .map((s) => VOICE_BY_SLUG.get(s))
        .filter((v): v is NonNullable<typeof v> => Boolean(v))
        .map((v) => ({
          slug: v.slug,
          shortName: v.shortName,
          voiceId: v.voiceId,
          measuredWpm: v.measuredWpm,
          qualityTier: v.qualityTier,
          primaryUseCase: v.primaryUseCase,
          shareUrl: v.shareUrl,
          previewAudio: v.previewAudio,
        })),
    });
  }

  for (const leg of LEGACY_PREMADE_VOICES) {
    if (!input.includes(leg.voiceId)) continue;
    const hitLines: number[] = [];
    let count = 0;
    lines.forEach((line, idx) => {
      if (line.includes(leg.voiceId)) {
        hitLines.push(idx + 1);
        count += line.split(leg.voiceId).length - 1;
      }
    });
    patchedText = patchedText.split(leg.voiceId).join(leg.suggestedInfinityId);
    hits.push({
      voiceId: leg.voiceId,
      name: leg.name,
      severity: 'legacy_premade',
      cutoffDate: 'Deprecated (pre-2025 legacy premade)',
      lines: hitLines,
      occurrences: count,
      officialReplacementName: leg.suggestedInfinityName,
      officialReplacementId: leg.suggestedInfinityId,
      replaceGuidePath: '/dec-31',
      upgrades: leg.upgradeSlugs
        .map((s) => VOICE_BY_SLUG.get(s))
        .filter((v): v is NonNullable<typeof v> => Boolean(v))
        .map((v) => ({
          slug: v.slug,
          shortName: v.shortName,
          voiceId: v.voiceId,
          measuredWpm: v.measuredWpm,
          qualityTier: v.qualityTier,
          primaryUseCase: v.primaryUseCase,
          shareUrl: v.shareUrl,
          previewAudio: v.previewAudio,
        })),
    });
  }

  return {
    totalMatches: hits.reduce((sum, h) => sum + h.occurrences, 0),
    uniqueDeprecatedIds: hits.length,
    hits,
    patchedText,
  };
}

export interface MatchQuery {
  useCase?: string;
  tone?: string;
  gender?: string;
  accent?: string;
  minWpm?: number;
  maxWpm?: number;
  quality?: 'HQ' | 'Pro';
  limit?: number;
}

export function matchVoices(query: MatchQuery) {
  const qText = `${query.useCase ?? ''} ${query.tone ?? ''}`.toLowerCase().trim();
  const tokens = qText.split(/[^a-z0-9]+/).filter((t) => t.length >= 2);

  const scored = VOICES.map((v) => {
    let score = v.catalogRank * 0.2;
    if (query.gender && v.gender !== query.gender.toLowerCase()) score -= 60;
    if (query.quality && v.qualityTier !== query.quality) score -= 25;
    if (query.accent && !v.accent.toLowerCase().includes(query.accent.toLowerCase())) score -= 35;
    if (query.minWpm && v.measuredWpm < query.minWpm) score -= 20;
    if (query.maxWpm && v.measuredWpm > query.maxWpm) score -= 20;

    const haystack = [
      v.shortName,
      v.fullName,
      v.primaryUseCase,
      v.headline,
      v.editorialSummary,
      v.accent,
      ...v.styleTags,
      ...v.categories,
      ...v.bestFor,
    ]
      .join(' ')
      .toLowerCase();

    for (const tok of tokens) {
      if (v.categories.some((c) => c.includes(tok) || tok.includes(c))) score += 28;
      if (v.styleTags.some((s) => s.includes(tok) || tok.includes(s))) score += 22;
      if (haystack.includes(tok)) score += 12;
    }

    // Specific high-intent aliases
    if (/\b(short|shorts|tiktok|reel|reels|viral|hook)\b/.test(qText)) {
      if (v.slug === 'tim-hook') score += 45;
      if (v.slug === 'marcus' || v.slug === 'miles') score += 25;
    }
    if (/\b(vapi|retell|twilio|livekit|pipecat|support|service|customer|receptionist|helpdesk|callcenter|agent|phone|ivr|call|ghl)\b/.test(qText)) {
      if (v.slug === 'joseph') score += 62;
      if (v.slug === 'marcus' || v.slug === 'logan' || v.slug === 'noah') score += 24;
    }
    if (/\b(explainer|news|tech|saas|commercial|youtube|faceless)\b/.test(qText)) {
      if (v.slug === 'marcus') score += 42;
      if (v.slug === 'tim-hook' || v.slug === 'don') score += 24;
    }
    if (/\b(nerd|cartoon|comedy|funny|animation|meme|game|gaming)\b/.test(qText)) {
      if (v.slug === 'nathan') score += 48;
      if (v.slug === 'nolan') score += 32;
      if (v.slug === 'revenant') score += 18;
    }
    if (/\b(southern|country|western|texas|americana|mentor|wise|bill|roger)\b/.test(qText)) {
      if (v.slug === 'colby') score += 50;
      if (v.slug === 'wesley') score += 32;
    }
    if (/\b(dark|crime|true|mystery|thriller|horror|noir|brian|deep)\b/.test(qText)) {
      if (v.slug === 'jake') score += 46;
      if (v.slug === 'dean') score += 34;
      if (v.slug === 'colby' || v.slug === 'revenant') score += 20;
    }
    if (/\b(asmr|whisper|sleep|meditation|calm|female)\b/.test(qText)) {
      if (v.slug === 'summer') score += 55;
    }

    return { voice: v, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const limit = Math.min(Math.max(query.limit ?? 5, 1), 17);
  return scored.slice(0, limit).map((s) => s.voice);
}
