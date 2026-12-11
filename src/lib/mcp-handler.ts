import { SITE } from '../data/site';
import { VOICES, VOICE_BY_SLUG, VOICE_BY_ID } from '../data/voices';
import { RETIRING_VOICES, LEGACY_PREMADE_VOICES } from '../data/retiring-voices';
import { matchVoices, scanTextForDeprecatedVoiceIds } from './scanner';

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id, MCP-Protocol-Version',
  'MCP-Protocol-Version': '2025-03-26',
};

const TOOLS = [
  {
    name: 'match_voices',
    description:
      'Find the best auditioned ElevenLabs Voice Library voices for a specific use case, tone, accent, gender, or speaking pace (WPM). Returns exact 20-char Voice IDs, preview MP3 URLs, ElevenLabs share links, and honest best-for/skip-for casting notes.',
    inputSchema: {
      type: 'object',
      properties: {
        use_case: {
          type: 'string',
          description: 'Target use case (e.g. "YouTube Shorts hook", "Vapi support agent", "true crime audiobook", "Southern storyteller", "comedy gaming character").',
        },
        tone: {
          type: 'string',
          description: 'Desired vocal tone (e.g. "energetic", "calm", "deep", "warm", "sarcastic", "whisper").',
        },
        gender: { type: 'string', enum: ['male', 'female'] },
        accent: { type: 'string', description: 'Accent preference (e.g. "American", "Southern").' },
        quality: { type: 'string', enum: ['HQ', 'Pro'] },
        min_wpm: { type: 'number' },
        max_wpm: { type: 'number' },
        limit: { type: 'number', description: 'Max results to return (1-17, default 5).' },
      },
      required: ['use_case'],
    },
  },
  {
    name: 'browse_voices',
    description: 'Browse or filter the complete AIVoiceDB catalog of 17 auditioned ElevenLabs voices.',
    inputSchema: {
      type: 'object',
      properties: {
        category: {
          type: 'string',
          enum: ['shorts', 'agents', 'explainers', 'dark', 'audiobooks', 'characters', 'gaming', 'southern', 'asmr', 'storytelling', 'commercial', 'documentary', 'social'],
        },
        quality: { type: 'string', enum: ['HQ', 'Pro'] },
        sort_by: { type: 'string', enum: ['recommended', 'adds', 'wpm_desc', 'wpm_asc'] },
      },
    },
  },
  {
    name: 'get_voice',
    description: 'Get full casting specs, measured WPM, honest skip-for notes, recommended ElevenLabs model/settings, and Python/cURL/Vapi code snippets for a specific voice by slug or 20-char Voice ID.',
    inputSchema: {
      type: 'object',
      properties: {
        slug_or_id: { type: 'string', description: 'Voice slug (e.g. "tim-hook", "marcus", "joseph") or 20-char ElevenLabs Voice ID.' },
      },
      required: ['slug_or_id'],
    },
  },
  {
    name: 'check_deprecated_voice_ids',
    description:
      'Scan code, .env files, n8n JSON, Vapi/Retell configs, or text for any of the 19 ElevenLabs Default Voice IDs retiring on December 31, 2026 (plus 9 legacy premade IDs). Returns line numbers, official ElevenLabs Infinity (∞) replacements (paid plan required for Voice Library API calls), patched output, and curated Voice Library upgrades.',
    inputSchema: {
      type: 'object',
      properties: {
        text: { type: 'string', description: 'Raw source code, config file, or list of ElevenLabs Voice IDs to inspect.' },
      },
      required: ['text'],
    },
  },
  {
    name: 'get_dec31_replacement',
    description:
      'Look up the official ElevenLabs Infinity (∞) replacement (web UI free; paid plan required for Voice Library API calls) AND vetted Voice Library upgrades for any of the 19 Default voices retiring December 31, 2026 (e.g. "Brian", "Liam", "Sarah", "George", "Roger", "nPczCjzI2devNBz1zQrb").',
    inputSchema: {
      type: 'object',
      properties: {
        name_or_id: { type: 'string', description: 'Retiring voice name (e.g. "Brian", "Liam") or 20-char retiring Voice ID.' },
      },
      required: ['name_or_id'],
    },
  },
  {
    name: 'estimate_script_duration',
    description:
      'Estimate exact spoken duration and ElevenLabs character count for a script across all 17 voices using real measured WPM (125-215 WPM). Optionally pass target_seconds to rank voices that fit your target video length best.',
    inputSchema: {
      type: 'object',
      properties: {
        text: { type: 'string', description: 'Script text to time (optional if word_count provided).' },
        word_count: { type: 'number', description: 'Approximate word count if raw script text is not passed.' },
        target_seconds: { type: 'number', description: 'Optional target video/audio duration in seconds (e.g. 45 for a YouTube Short).' },
        limit: { type: 'number', description: 'Max voice estimates to return (default 6).' },
      },
    },
  },
];

function serializeVoice(v: (typeof VOICES)[number]) {
  return {
    slug: v.slug,
    short_name: v.shortName,
    full_name: v.fullName,
    voice_id: v.voiceId,
    share_url: v.shareUrl,
    page_url: `${SITE.url}/voices/${v.slug}`,
    preview_audio_url: `${SITE.url}${v.previewAudio}`,
    measured_wpm: v.measuredWpm,
    quality_tier: v.qualityTier,
    accent: v.accent,
    gender: v.gender,
    primary_use_case: v.primaryUseCase,
    library_adds: v.addsCount,
    annual_characters: v.chars1y,
    headline: v.headline,
    vocal_notes: v.vocalNotes,
    best_for: v.bestFor,
    skip_for: v.skipFor,
    recommended_settings: v.recommendedSettings,
  };
}

function jsonRpcResult(id: unknown, result: unknown) {
  return new Response(JSON.stringify({ jsonrpc: '2.0', id: id ?? null, result }), {
    status: 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS },
  });
}

function jsonRpcError(id: unknown, code: number, message: string, status = 200) {
  return new Response(
    JSON.stringify({ jsonrpc: '2.0', id: id ?? null, error: { code, message } }),
    {
      status,
      headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS },
    }
  );
}

function executeTool(name: string, args: Record<string, unknown>) {
  if (name === 'match_voices') {
    const matches = matchVoices({
      useCase: typeof args.use_case === 'string' ? args.use_case : '',
      tone: typeof args.tone === 'string' ? args.tone : undefined,
      gender: typeof args.gender === 'string' ? args.gender : undefined,
      accent: typeof args.accent === 'string' ? args.accent : undefined,
      quality: args.quality === 'HQ' || args.quality === 'Pro' ? args.quality : undefined,
      minWpm: typeof args.min_wpm === 'number' ? args.min_wpm : undefined,
      maxWpm: typeof args.max_wpm === 'number' ? args.max_wpm : undefined,
      limit: typeof args.limit === 'number' ? args.limit : 5,
    });
    return {
      source: SITE.url,
      count: matches.length,
      voices: matches.map(serializeVoice),
    };
  }

  if (name === 'browse_voices') {
    let list = [...VOICES];
    if (typeof args.category === 'string') {
      list = list.filter((v) => v.categories.includes(args.category as string));
    }
    if (args.quality === 'HQ' || args.quality === 'Pro') {
      list = list.filter((v) => v.qualityTier === args.quality);
    }
    const sortBy = typeof args.sort_by === 'string' ? args.sort_by : 'recommended';
    if (sortBy === 'adds') list.sort((a, b) => b.addsCount - a.addsCount);
    else if (sortBy === 'wpm_desc') list.sort((a, b) => b.measuredWpm - a.measuredWpm);
    else if (sortBy === 'wpm_asc') list.sort((a, b) => a.measuredWpm - b.measuredWpm);
    else list.sort((a, b) => b.catalogRank - a.catalogRank);

    return {
      source: SITE.url,
      count: list.length,
      voices: list.map(serializeVoice),
    };
  }

  if (name === 'get_voice') {
    const key = String(args.slug_or_id ?? '').trim();
    const voice =
      VOICE_BY_SLUG.get(key.toLowerCase()) ||
      VOICE_BY_ID.get(key) ||
      VOICES.find((v) => v.shortName.toLowerCase() === key.toLowerCase());
    if (!voice) {
      return {
        error: `Voice "${key}" not found. Available slugs: ${VOICES.map((v) => v.slug).join(', ')}`,
      };
    }
    return {
      voice: serializeVoice(voice),
      python_snippet: `client.text_to_speech.convert(voice_id="${voice.voiceId}", text="Your script", model_id="${voice.recommendedSettings.model}")`,
      markdown_url: `${SITE.url}/voices/${voice.slug}.md`,
    };
  }

  if (name === 'check_deprecated_voice_ids') {
    const text = String(args.text ?? '');
    const res = scanTextForDeprecatedVoiceIds(text);
    return {
      cutoff_date: SITE.cutoffDate,
      scanner_url: `${SITE.url}/scanner`,
      ...res,
    };
  }

  if (name === 'get_dec31_replacement') {
    const q = String(args.name_or_id ?? '').trim();
    const ql = q.toLowerCase();
    const r = RETIRING_VOICES.find(
      (x) => x.slug === ql || x.name.toLowerCase() === ql || x.voiceId === q
    );
    if (r) {
      return {
        retiring_voice: {
          name: r.name,
          old_voice_id: r.voiceId,
          cutoff_date: r.cutoffDate,
          accent: r.accent,
          gender: r.gender,
          original_vibe: r.originalVibe,
        },
        official_free_tier_infinity_replacement: {
          name: r.infinity.name,
          voice_id: r.infinity.voiceId,
          share_url: r.infinity.shareUrl,
          preview_audio_url: r.infinity.previewAudio ? `${SITE.url}${r.infinity.previewAudio}` : null,
        },
        curated_paid_library_upgrades: r.recommendedUpgradeSlugs
          .map((s) => VOICE_BY_SLUG.get(s))
          .filter((v): v is NonNullable<typeof v> => Boolean(v))
          .map(serializeVoice),
        honest_fit_note: r.honestFitNote,
        guide_url: `${SITE.url}/replace/${r.slug}`,
      };
    }

    const leg = LEGACY_PREMADE_VOICES.find(
      (x) => x.voiceId === q || x.name.toLowerCase().startsWith(ql)
    );
    if (leg) {
      return {
        legacy_premade_voice: leg.name,
        old_voice_id: leg.voiceId,
        note: leg.note,
        official_free_tier_infinity_replacement: {
          name: leg.suggestedInfinityName,
          voice_id: leg.suggestedInfinityId,
        },
        curated_paid_library_upgrades: leg.upgradeSlugs
          .map((s) => VOICE_BY_SLUG.get(s))
          .filter((v): v is NonNullable<typeof v> => Boolean(v))
          .map(serializeVoice),
        guide_url: `${SITE.url}/dec-31`,
      };
    }

    return {
      error: `No retiring default voice matched "${q}". Supported names: ${RETIRING_VOICES.map((x) => x.name).join(', ')}`,
    };
  }

  if (name === 'estimate_script_duration') {
    const text = typeof args.text === 'string' ? args.text : '';
    const words = text.trim()
      ? (text.trim().match(/\S+/g) || []).length
      : Math.max(1, Number(args.word_count) || 150);
    const chars = text ? text.length : Math.round(words * 5.6);
    const targetSec = typeof args.target_seconds === 'number' && args.target_seconds > 0 ? args.target_seconds : null;
    const limit = Math.min(Math.max(Number(args.limit) || 6, 1), 17);

    const estimates = VOICES.map((v) => {
      const estimatedSeconds = Math.round((words / v.measuredWpm) * 60);
      const deltaSeconds = targetSec ? Math.abs(estimatedSeconds - targetSec) : 0;
      return {
        slug: v.slug,
        short_name: v.shortName,
        voice_id: v.voiceId,
        measured_wpm: v.measuredWpm,
        estimated_seconds: estimatedSeconds,
        delta_from_target_seconds: targetSec ? estimatedSeconds - targetSec : null,
        quality_tier: v.qualityTier,
        primary_use_case: v.primaryUseCase,
        share_url: v.shareUrl,
        page_url: `${SITE.url}/voices/${v.slug}`,
        _sort: targetSec ? deltaSeconds : -v.catalogRank,
      };
    });

    estimates.sort((a, b) => a._sort - b._sort);
    return {
      words,
      estimated_characters: chars,
      target_seconds: targetSec,
      calculator_url: `${SITE.url}/tools/wpm-calculator`,
      voices: estimates.slice(0, limit).map(({ _sort: _, ...rest }) => rest),
    };
  }

  return null;
}

export async function handleMcpRequest(request: Request): Promise<Response> {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (request.method === 'DELETE') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (request.method === 'GET') {
    return new Response(
      JSON.stringify(
        {
          name: 'aivoicedb',
          version: '1.0.0',
          protocol: 'Streamable HTTP MCP (JSON-RPC 2.0)',
          endpoint: SITE.mcpEndpoint,
          auth: 'none (zero-key read-only)',
          tools: TOOLS.map((t) => t.name),
          docs: `${SITE.url}/mcp`,
        },
        null,
        2
      ),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS },
      }
    );
  }

  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405, headers: CORS_HEADERS });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return jsonRpcError(null, -32700, 'Parse error: invalid JSON body', 400);
  }

  const id = body.id;
  const method = String(body.method ?? '');
  const params = (body.params && typeof body.params === 'object' ? body.params : {}) as Record<string, unknown>;

  if (method === 'initialize') {
    return jsonRpcResult(id, {
      protocolVersion: '2025-03-26',
      capabilities: {
        tools: { listChanged: false },
        resources: { subscribe: false, listChanged: false },
      },
      serverInfo: {
        name: 'aivoicedb',
        version: '1.0.0',
      },
      instructions:
        'AIVoiceDB is a free, read-only ElevenLabs Voice Library casting server and Dec 31, 2026 Default Voice migration assistant. Use match_voices to cast voices by use case or check_deprecated_voice_ids to audit codebases for retiring Dec 31 IDs.',
    });
  }

  if (method === 'notifications/initialized') {
    return new Response(null, { status: 202, headers: CORS_HEADERS });
  }

  if (method === 'ping') {
    return jsonRpcResult(id, {});
  }

  if (method === 'tools/list') {
    return jsonRpcResult(id, { tools: TOOLS });
  }

  if (method === 'resources/list') {
    return jsonRpcResult(id, {
      resources: [
        {
          uri: 'aivoicedb://voices',
          name: 'Auditioned ElevenLabs Voice Catalog',
          mimeType: 'application/json',
        },
        {
          uri: 'aivoicedb://dec-31',
          name: 'ElevenLabs Dec 31, 2026 Default Voice Retirement Map',
          mimeType: 'application/json',
        },
      ],
    });
  }

  if (method === 'resources/read') {
    const uri = String(params.uri ?? '');
    if (uri === 'aivoicedb://voices') {
      return jsonRpcResult(id, {
        contents: [
          {
            uri,
            mimeType: 'application/json',
            text: JSON.stringify(VOICES.map(serializeVoice), null, 2),
          },
        ],
      });
    }
    if (uri === 'aivoicedb://dec-31') {
      return jsonRpcResult(id, {
        contents: [
          {
            uri,
            mimeType: 'application/json',
            text: JSON.stringify(RETIRING_VOICES, null, 2),
          },
        ],
      });
    }
    return jsonRpcError(id, -32602, `Unknown resource URI: ${uri}`);
  }

  if (method === 'tools/call') {
    const toolName = String(params.name ?? '');
    const toolArgs = (params.arguments && typeof params.arguments === 'object' ? params.arguments : {}) as Record<string, unknown>;
    const payload = executeTool(toolName, toolArgs);
    if (!payload) {
      return jsonRpcError(id, -32601, `Unknown tool: ${toolName}`);
    }
    return jsonRpcResult(id, {
      content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }],
      structuredContent: payload,
      isError: Boolean((payload as { error?: string }).error),
    });
  }

  return jsonRpcError(id, -32601, `Method not found: ${method}`);
}
