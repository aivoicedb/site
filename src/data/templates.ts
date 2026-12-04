export interface WorkflowTemplate {
  slug: string;
  platform: string;
  title: string;
  description: string;
  recommendedVoiceSlug: string;
  infinityFallbackName: string;
  infinityFallbackId: string;
  language: string;
  code: string;
}

export const TEMPLATES: WorkflowTemplate[] = [
  {
    slug: 'vapi-support-agent',
    platform: 'Vapi AI',
    title: 'Vapi Inbound Support Assistant (Flash v2.5, Dec-31 Safe)',
    description:
      'Drop-in Vapi assistant voice block pre-tuned for low-latency cellular clarity using Joseph (415M+ chars/yr) with Eddie Infinity free-tier fallback documented.',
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
    slug: 'n8n-shorts-tts-node',
    platform: 'n8n',
    title: 'n8n Automated YouTube Shorts TTS HTTP Request Node',
    description:
      'Paste directly into an n8n workflow canvas to replace retiring Liam/Will/Adam default nodes with Tim Hook (215 WPM HQ Shorts voice).',
    recommendedVoiceSlug: 'tim-hook',
    infinityFallbackName: 'Lawrence - Bright and Informative',
    infinityFallbackId: 'ktkP7Nsj67dw2zcplQYt',
    language: 'json',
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

# Free-tier safe Infinity default: "l7kNoIfnJKPg7779LI2t" (Eddie)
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
    # Free-tier Infinity replacement for Brian: 8dEUmyPMdDdK91vboYih (Sawyer)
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
  // Official ElevenLabs Infinity free-tier defaults (Dec 31, 2026 safe)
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
