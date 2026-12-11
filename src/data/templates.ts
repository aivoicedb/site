export interface WorkflowTemplate {
  slug: string;
  platform: string;
  title: string;
  description: string;
  recommendedVoiceSlug: string;
  infinityFallbackName: string;
  infinityFallbackId: string;
  language: string;
  downloadUrl?: string;
  downloadFilename?: string;
  code: string;
}

export const TEMPLATES: WorkflowTemplate[] = [
  {
    slug: 'n8n-elevenlabs-voice-migration-casting-agent',
    platform: 'n8n 3.0 (AI Agent + Live MCP)',
    title: 'n8n Autonomous ElevenLabs Voice Migration & Casting Agent (Live MCP + Dec-31 Auditor)',
    description:
      '31-node, 1-credential n8n 3.0 AI Agent workflow: accepts Chat Hub prompts (4 starter prompts) or REST Webhook JSON, runs deterministic Dec-31 retirement pre-scans, connects to live AIVoiceDB Streamable HTTP MCP tools + JSON catalogs + JS WPM calculator with 10-turn memory, auto-fixing JSON schema guard, n8n Data Table audit logging, 5-way SLA verdict routing, and 3x retry error recovery.',
    recommendedVoiceSlug: 'tim-hook',
    infinityFallbackName: 'Lawrence - Bright and Informative',
    infinityFallbackId: 'ktkP7Nsj67dw2zcplQYt',
    language: 'json',
    downloadUrl: '/downloads/n8n/n8n-elevenlabs-voice-migration-casting-agent.json',
    downloadFilename: 'n8n-elevenlabs-voice-migration-casting-agent.json',
    code: `{
  "workflow": "Autonomous ElevenLabs Voice Migration & Casting Agent (MCP + Dec-31 Auditor)",
  "n8nCompatibility": "3.0+ (verified on n8n 3.5.5)",
  "nodes": 31,
  "stickyNotes": 11,
  "credentialsRequired": ["OpenAI API (MCP, catalogs, WPM tool & Data Table require zero external API keys)"],
  "mcpEndpoint": "https://aivoicedb.com/mcp",
  "verdictRoutes": ["MIGRATE_NOW", "RECOMMEND_VOICES", "SAFE_VERIFIED", "INFO", "Fallback Review"]
}`,
  },
  {
    slug: 'n8n-elevenlabs-dec31-audit-scanner',
    platform: 'n8n (DevOps + AI Agent)',
    title: 'n8n ElevenLabs Dec-31 Legacy Voice Audit & AI Migration Scanner (n8n API + GitHub + Slack)',
    description:
      '25-node automated migration scanner: audits every workflow in your n8n instance and optional GitHub repo against live dec-31.json retirement data, drafts structured AI Agent migration plans, opens GitHub Issues + Slack/Gmail alerts for active production hits, logs inactive drafts to Sheets, and includes an Error Trigger.',
    recommendedVoiceSlug: 'tim-hook',
    infinityFallbackName: 'Lawrence - Bright and Informative',
    infinityFallbackId: 'ktkP7Nsj67dw2zcplQYt',
    language: 'json',
    downloadUrl: '/downloads/n8n/n8n-elevenlabs-dec31-voice-audit-scanner.json',
    downloadFilename: 'n8n-elevenlabs-dec31-voice-audit-scanner.json',
    code: `{
  "workflow": "ElevenLabs Dec-31 Legacy Voice Audit & AI Migration Planner",
  "nodes": 25,
  "stickyNotes": 11,
  "sources": ["n8n API (workflow:getAll)", "GitHub Code Search", "https://aivoicedb.com/dec-31.json"],
  "outputs": ["GitHub Migration Issue", "Slack Urgent Alert", "Gmail Ops Summary", "Google Sheets Audit_Log", "Error Trigger"]
}`,
  },
  {
    slug: 'n8n-voice-ai-post-call-router',
    platform: 'n8n (ElevenLabs + Vapi + GoHighLevel)',
    title: 'n8n Multi-Platform AI Receptionist Post-Call Router, Lead Scorer & Callback Voicemail System',
    description:
      '25-node production agency workflow unifying ElevenLabs Conversational AI, Vapi, and GoHighLevel Voice AI post-call webhooks with secret validation, Call_ID deduplication, OpenAI AI Agent lead scoring, Google Calendar booking, Slack/Gmail routing, ElevenLabs Flash v2.5 callback voicemail MP3 generation, and Error Trigger alerting.',
    recommendedVoiceSlug: 'joseph',
    infinityFallbackName: 'Eddie - Natural and Helpful',
    infinityFallbackId: 'l7kNoIfnJKPg7779LI2t',
    language: 'json',
    downloadUrl: '/downloads/n8n/n8n-voice-ai-post-call-receptionist-router.json',
    downloadFilename: 'n8n-voice-ai-post-call-receptionist-router.json',
    code: `{
  "workflow": "Multi-Platform Voice AI Post-Call Router (ElevenLabs + Vapi + GoHighLevel)",
  "nodes": 25,
  "stickyNotes": 10,
  "callback_voice_id": "8fcyCHOzlKDlxh1InJSf",
  "free_tier_infinity_voice_id": "l7kNoIfnJKPg7779LI2t",
  "routes": ["hot_lead -> Slack + Gmail", "appointment -> Google Calendar + Gmail", "support_escalation -> ElevenLabs MP3 + Slack"]
}`,
  },
  {
    slug: 'vapi-support-agent',
    platform: 'Vapi AI',
    title: 'Vapi Inbound Support Assistant (Flash v2.5, Dec-31 Safe)',
    description:
      'Drop-in Vapi assistant voice block pre-tuned for low-latency cellular clarity using Joseph (415M+ chars/yr) with Eddie Infinity (∞) baseline documented.',
    recommendedVoiceSlug: 'joseph',
    infinityFallbackName: 'Eddie - Natural and Helpful',
    infinityFallbackId: 'l7kNoIfnJKPg7779LI2t',
    language: 'json',
    code: `{
  "name": "Inbound Support Desk",
  "firstMessage": "Hi, thanks for calling support. How can I help you today?",
  "voice": {
    "provider": "11labs",
    "voiceId": "8fcyCHOzlKDlxh1InJSf",
    "model": "eleven_flash_v2_5",
    "stability": 0.58,
    "similarityBoost": 0.78,
    "style": 0.15,
    "useSpeakerBoost": true,
    "optimizeStreamingLatency": 3
  },
  "_fallback_free_tier_infinity_voiceId": "l7kNoIfnJKPg7779LI2t"
}`,
  },
  {
    slug: 'retell-booking-agent',
    platform: 'Retell AI',
    title: 'Retell Appointment Booking Agent Config',
    description:
      'Production Retell agent JSON tuned for friendly outbound/inbound scheduling with Marcus (upbeat HQ) or Joseph (calm support).',
    recommendedVoiceSlug: 'marcus',
    infinityFallbackName: 'Caleb - Trusted Guide',
    infinityFallbackId: 'AaOhDHYJ1XLZk74lXhdE',
    language: 'json',
    code: `{
  "agent_name": "Appointment Coordinator",
  "voice_id": "11labs-egdQA558M1sKeWXK6DIf",
  "voice_model": "eleven_flash_v2_5",
  "voice_temperature": 0.65,
  "voice_speed": 1.0,
  "responsiveness": 0.9,
  "interruption_sensitivity": 0.8,
  "enable_backchannel": true
}`,
  },
  {
    slug: 'n8n-shorts-production-pipeline',
    platform: 'n8n',
    title: 'n8n Multi-App Shorts Production Pipeline (Sheets + OpenAI + ElevenLabs v4 + Drive + Slack)',
    description:
      'End-to-end 12-node n8n production workflow: polls a Google Sheets queue, drafts spoken hooks with OpenAI, enforces a 215 WPM (<= 58s) pacing guard, renders ElevenLabs v4 MP3s (Tim Hook HQ or Lawrence Infinity baseline), uploads to Google Drive, logs status back to Sheets, and alerts Slack.',
    recommendedVoiceSlug: 'tim-hook',
    infinityFallbackName: 'Lawrence - Bright and Informative',
    infinityFallbackId: 'ktkP7Nsj67dw2zcplQYt',
    language: 'json',
    downloadUrl: '/downloads/n8n/n8n-shorts-production-pipeline-tim-hook.json',
    downloadFilename: 'n8n-shorts-production-pipeline-tim-hook.json',
    code: `{
  "pipeline": "Google Sheets -> OpenAI -> 215 WPM Pacing Guard -> ElevenLabs v4 -> Google Drive -> Sheets + Slack",
  "nodes": 12,
  "stickyNotes": 6,
  "config": {
    "elevenlabs_voice_id": "apOzcbHULxCnvWfHPd41",
    "elevenlabs_model_id": "eleven_v4",
    "target_wpm": 215,
    "max_seconds": 58,
    "free_tier_infinity_fallback": "ktkP7Nsj67dw2zcplQYt"
  }
}`,
  },
  {
    slug: 'n8n-shorts-tts-node',
    platform: 'n8n',
    title: 'n8n Automated YouTube Shorts Hook Workflow (Tim Hook, 215 WPM)',
    description:
      'Complete importable n8n workflow replacing retiring Liam/Will/Adam default nodes with Tim Hook (215 WPM HQ Shorts voice) + Lawrence Infinity fallback.',
    recommendedVoiceSlug: 'tim-hook',
    infinityFallbackName: 'Lawrence - Bright and Informative',
    infinityFallbackId: 'ktkP7Nsj67dw2zcplQYt',
    language: 'json',
    downloadUrl: '/downloads/n8n/n8n-shorts-tim-hook.json',
    downloadFilename: 'n8n-shorts-tim-hook.json',
    code: `{
  "nodes": [
    {
      "name": "ElevenLabs TTS - Shorts Hook",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [420, 260],
      "parameters": {
        "method": "POST",
        "url": "https://api.elevenlabs.io/v1/text-to-speech/apOzcbHULxCnvWfHPd41",
        "sendHeaders": true,
        "headerParameters": {
          "parameters": [
            { "name": "xi-api-key", "value": "={{ $env.ELEVENLABS_API_KEY }}" },
            { "name": "Accept", "value": "audio/mpeg" }
          ]
        },
        "sendBody": true,
        "specifyBody": "json",
        "jsonBody": "={{ JSON.stringify({ text: $json.script, model_id: 'eleven_v4', voice_settings: { stability: 0.42, similarity_boost: 0.80, style: 0.35 } }) }}",
        "options": { "response": { "response": { "responseFormat": "file" } } }
      }
    }
  ]
}`,
  },
  {
    slug: 'n8n-customer-support-joseph',
    platform: 'n8n',
    title: 'n8n Customer Support & IVR Voice Webhook (Joseph, Flash v2.5)',
    description:
      'Webhook-to-MP3 customer support workflow using Joseph (415M+ chars/yr HQ) on eleven_flash_v2_5 with streaming latency optimization and Eddie Infinity fallback.',
    recommendedVoiceSlug: 'joseph',
    infinityFallbackName: 'Eddie - Natural and Helpful',
    infinityFallbackId: 'l7kNoIfnJKPg7779LI2t',
    language: 'json',
    downloadUrl: '/downloads/n8n/n8n-customer-support-joseph.json',
    downloadFilename: 'n8n-customer-support-joseph.json',
    code: `{
  "name": "Customer Support Voice Webhook (Joseph)",
  "webhookPath": "support-voice-reply",
  "ttsRequest": {
    "url": "https://api.elevenlabs.io/v1/text-to-speech/8fcyCHOzlKDlxh1InJSf?optimize_streaming_latency=3",
    "model_id": "eleven_flash_v2_5",
    "voice_settings": {
      "stability": 0.58,
      "similarity_boost": 0.78,
      "style": 0.15,
      "use_speaker_boost": true
    }
  },
  "_fallback_free_tier_infinity_voiceId": "l7kNoIfnJKPg7779LI2t"
}`,
  },
  {
    slug: 'n8n-daily-explainer-marcus',
    platform: 'n8n',
    title: 'n8n Daily Tech & Finance Explainer Audio Pipeline (Marcus, v4)',
    description:
      'Scheduled daily news/explainer audio generator pre-wired to Marcus (206 WPM HQ) on eleven_v4 for faceless YouTube, podcasts, or HeyGen avatar feeds.',
    recommendedVoiceSlug: 'marcus',
    infinityFallbackName: 'Caleb - Trusted Guide',
    infinityFallbackId: 'AaOhDHYJ1XLZk74lXhdE',
    language: 'json',
    downloadUrl: '/downloads/n8n/n8n-daily-explainer-marcus.json',
    downloadFilename: 'n8n-daily-explainer-marcus.json',
    code: `{
  "name": "Daily Tech & Finance Explainer (Marcus)",
  "schedule": "Every 24 hours",
  "ttsRequest": {
    "url": "https://api.elevenlabs.io/v1/text-to-speech/egdQA558M1sKeWXK6DIf",
    "model_id": "eleven_v4",
    "voice_settings": {
      "stability": 0.5,
      "similarity_boost": 0.78,
      "style": 0.25,
      "use_speaker_boost": true
    }
  },
  "_fallback_free_tier_infinity_voiceId": "AaOhDHYJ1XLZk74lXhdE"
}`,
  },
  {
    slug: 'n8n-comedy-trivia-nathan',
    platform: 'n8n',
    title: 'n8n Comedy, Gaming & Trivia Character Voice Bot (Nathan, v3)',
    description:
      'Expressive character dialogue workflow using Nathan (169 WPM comedy/gaming voice) on eleven_v3 with Kaelen Infinity fallback for Harry replacements.',
    recommendedVoiceSlug: 'nathan',
    infinityFallbackName: 'Kaelen - Crisp Energetic Gamer',
    infinityFallbackId: '10NkTYmU7tSz3Kkl3Lex',
    language: 'json',
    downloadUrl: '/downloads/n8n/n8n-comedy-trivia-nathan.json',
    downloadFilename: 'n8n-comedy-trivia-nathan.json',
    code: `{
  "name": "Comedy & Trivia Character Bot (Nathan)",
  "ttsRequest": {
    "url": "https://api.elevenlabs.io/v1/text-to-speech/g2W4HAjKvdW93AmsjsOx",
    "model_id": "eleven_v3",
    "voice_settings": {
      "stability": 0.35,
      "similarity_boost": 0.78,
      "style": 0.45,
      "use_speaker_boost": true
    }
  },
  "_fallback_free_tier_infinity_voiceId": "10NkTYmU7tSz3Kkl3Lex"
}`,
  },
  {
    slug: 'gohighlevel-dec31-receptionist',
    platform: 'GoHighLevel',
    title: 'GoHighLevel Dec-31 Safe AI Receptionist Blueprint (National + Southern Home Services)',
    description:
      'Agency-ready GHL Voice AI receptionist blueprint bundling Joseph (national SMB/clinics) plus Colby & Wesley (Southern home services, HVAC, roofing) on eleven_flash_v2_5.',
    recommendedVoiceSlug: 'joseph',
    infinityFallbackName: 'Eddie - Natural and Helpful',
    infinityFallbackId: 'l7kNoIfnJKPg7779LI2t',
    language: 'json',
    downloadUrl: '/downloads/ghl-dec31-safe-receptionist.json',
    downloadFilename: 'ghl-dec31-safe-receptionist.json',
    code: `{
  "blueprint": "GoHighLevel Voice AI — Dec-31 Safe Receptionist",
  "model": "eleven_flash_v2_5",
  "national_receptionist_voiceId": "8fcyCHOzlKDlxh1InJSf",
  "southern_home_services_voiceId": "XXxEgZQUteXm4aqJs5PQ",
  "southern_hq_alternate_voiceId": "L7tnZ2Iaul3XxXEBVYoz",
  "free_tier_infinity_fallbacks": {
    "national": "l7kNoIfnJKPg7779LI2t",
    "southern": "FrS6cKLB1wg4WYgPa9GW"
  }
}`,
  },
  {
    slug: 'viral-shorts-audio-kit',
    platform: 'CapCut / Shorts / TikTok',
    title: 'Viral Shorts Audio & WPM Pacing Kit (Tim Hook, Marcus, Nathan + CapCut EQ)',
    description:
      'Complete JSON pacing & loudness reference for faceless Shorts/Reels/TikTok: exact 15s/30s/45s/58s word counts at measured WPM, -14 LUFS CapCut/DaVinci voice chain, and official ElevenLabs Infinity (∞) baseline alternatives.',
    recommendedVoiceSlug: 'tim-hook',
    infinityFallbackName: 'Lawrence - Bright and Informative',
    infinityFallbackId: 'ktkP7Nsj67dw2zcplQYt',
    language: 'json',
    downloadUrl: '/downloads/viral-shorts-audio-kit.json',
    downloadFilename: 'viral-shorts-audio-kit.json',
    code: `{
  "kit": "Viral Shorts Audio & WPM Pacing Kit (Dec-31 Safe)",
  "target_loudness_lufs": -14,
  "music_bed_ducking_db": -22,
  "voices": {
    "shorts_hook_215wpm": "apOzcbHULxCnvWfHPd41",
    "explainer_206wpm":   "egdQA558M1sKeWXK6DIf",
    "comedy_169wpm":      "g2W4HAjKvdW93AmsjsOx"
  },
  "word_counts_for_58s": { "Tim Hook": 208, "Marcus": 199, "Nathan": 163 }
}`,
  },
  {
    slug: 'livekit-python-agent',
    platform: 'LiveKit Agents (Python)',
    title: 'LiveKit Voice Agent with ElevenLabs Flash v2.5',
    description:
      'Minimal LiveKit Python agent snippet migrating away from legacy Eric/Sarah default voice IDs before the Dec 31, 2026 cutoff.',
    recommendedVoiceSlug: 'joseph',
    infinityFallbackName: 'Eddie - Natural and Helpful',
    infinityFallbackId: 'l7kNoIfnJKPg7779LI2t',
    language: 'python',
    code: `import os
from livekit.plugins import elevenlabs

# Official ElevenLabs Infinity default: "l7kNoIfnJKPg7779LI2t" (Eddie; paid plan required for Voice Library API calls)
# Paid Voice Library HQ upgrade:  "8fcyCHOzlKDlxh1InJSf" (Joseph - Customer Support)
VOICE_ID = os.getenv("ELEVENLABS_VOICE_ID", "8fcyCHOzlKDlxh1InJSf")

tts = elevenlabs.TTS(
    voice_id=VOICE_ID,
    model="eleven_flash_v2_5",
    voice_settings=elevenlabs.VoiceSettings(
        stability=0.58,
        similarity_boost=0.78,
        style=0.15,
    ),
)`,
  },
  {
    slug: 'home-assistant-tts',
    platform: 'Home Assistant',
    title: 'Home Assistant Dec-31 ElevenLabs Voice Swap',
    description:
      'Replace retiring Brian/Sarah/George defaults in Home Assistant automations so announcements keep working after December 31, 2026.',
    recommendedVoiceSlug: 'marcus',
    infinityFallbackName: 'Sawyer - Midnight Storyteller',
    infinityFallbackId: '8dEUmyPMdDdK91vboYih',
    language: 'yaml',
    code: `action: tts.speak
target:
  entity_id: tts.elevenlabs_text_to_speech
data:
  media_player_entity_id: media_player.living_room_speaker
  message: "Front door unlocked and evening lights set."
  options:
    # Official Infinity replacement for Brian: 8dEUmyPMdDdK91vboYih (Sawyer; paid plan required for API)
    # Upbeat HQ Voice Library option:           egdQA558M1sKeWXK6DIf (Marcus)
    voice: "egdQA558M1sKeWXK6DIf"`,
  },
  {
    slug: 'node-sdk-migration',
    platform: 'Node.js / TypeScript',
    title: 'ElevenLabs Official JS SDK Drop-In Voice Config',
    description:
      'Backwards-compatible alias map keeping old voice names readable while routing API calls to active Infinity & Voice Library IDs.',
    recommendedVoiceSlug: 'tim-hook',
    infinityFallbackName: 'Lawrence - Bright and Informative',
    infinityFallbackId: 'ktkP7Nsj67dw2zcplQYt',
    language: 'typescript',
    code: `import { ElevenLabsClient } from '@elevenlabs/elevenlabs-js';

export const VOICES = {
  // Official ElevenLabs Infinity defaults (Dec 31, 2026 safe; paid plan required for Voice Library API calls)
  brian: '8dEUmyPMdDdK91vboYih',   // Sawyer (replaces nPczCjzI2devNBz1zQrb)
  liam:  'ktkP7Nsj67dw2zcplQYt',   // Lawrence (replaces TX3LPaxmHKxFdv7VOQHJ)
  sarah: 'OZ0L6eISlOejga3XjDFt',   // Talia (replaces EXAVITQu4vr4xnSDxMaL)

  // Curated paid Voice Library upgrades (aivoicedb.com)
  shortsHook:    'apOzcbHULxCnvWfHPd41', // Tim Hook (215 WPM HQ)
  explainer:     'egdQA558M1sKeWXK6DIf', // Marcus (206 WPM HQ)
  supportAgent:  '8fcyCHOzlKDlxh1InJSf', // Joseph (415M+ chars/yr HQ)
  darkNarrator:  'ev2kMR9ZJZZsemuogS5u', // Jake (deep smooth HQ)
  southernWise:  'XXxEgZQUteXm4aqJs5PQ', // Colby (warm Southern storyteller)
  nerdCharacter: 'g2W4HAjKvdW93AmsjsOx', // Nathan (comedy animation)
} as const;

const client = new ElevenLabsClient();
const audio = await client.textToSpeech.convert(VOICES.shortsHook, {
  text: 'Stop scrolling — here is the one setting nobody tells you about.',
  modelId: 'eleven_v4',
});`,
  },
];
