export interface PlatformGuide {
  slug: string;
  platformName: string;
  category: 'Voice Agents' | 'Video & Shorts' | 'Automation' | 'Publishing & Dev';
  title: string;
  headline: string;
  description: string;
  recommendedModel: string;
  primaryVoiceSlugs: string[];
  retiringIdsToWatch: string[];
  whyItMatters: string;
  setupSteps: string[];
  codeLabel: string;
  codeSnippet: string;
}

export const PLATFORMS: PlatformGuide[] = [
  {
    slug: 'elevenlabs-agents',
    platformName: 'ElevenLabs Agents (Conversational AI)',
    category: 'Voice Agents',
    title: 'Best Voices for ElevenLabs Conversational AI Agents & Customer Support (2026)',
    headline: 'Native low-latency Flash v2.5 customer service, support & receptionist voices.',
    description:
      'Audition top voices built for ElevenLabs Conversational AI Agents — led by Joseph (415M+ annual chars) for customer service and Marcus for upbeat onboarding & demos.',
    recommendedModel: 'eleven_flash_v2_5',
    primaryVoiceSlugs: ['joseph', 'marcus', 'logan', 'noah'],
    retiringIdsToWatch: ['cjVigY5qzO86Huf0OWal (Eric)', 'iP95p4xoKVk53GoZ742B (Chris)', 'EXAVITQu4vr4xnSDxMaL (Sarah)'],
    whyItMatters:
      'ElevenLabs Conversational AI Agents power thousands of live customer service, customer support, and booking lines. Pinning a proven 730-day-notice HQ voice like Joseph (8fcyCHOzlKDlxh1InJSf) avoids Dec 31 default cutoffs while delivering calm, human turn-taking at Flash v2.5 speed.',
    setupSteps: [
      'In ElevenLabs -> Conversational AI -> Agent -> Voice, search or paste Voice ID 8fcyCHOzlKDlxh1InJSf (Joseph - Customer Support Agent).',
      'Select Flash v2.5 (eleven_flash_v2_5) for sub-100ms responsiveness and set stability to 0.58, style to 0.15.',
      'For upbeat sales qualification or SaaS onboarding agents, audition Marcus (egdQA558M1sKeWXK6DIf).',
    ],
    codeLabel: 'ElevenLabs Agent Voice Configuration JSON',
    codeSnippet: `{
  "conversation_config": {
    "tts": {
      "model_id": "eleven_flash_v2_5",
      "voice_id": "8fcyCHOzlKDlxh1InJSf",
      "stability": 0.58,
      "similarity_boost": 0.78,
      "optimize_streaming_latency": 3
    }
  }
}`,
  },
  {
    slug: 'vapi',
    platformName: 'Vapi AI',
    category: 'Voice Agents',
    title: 'Best ElevenLabs Voices for Vapi AI Phone Agents (2026)',
    headline: 'Ultra-low-latency Flash v2.5 voices tuned for 8kHz cellular telephony clarity.',
    description:
      'Audition the best ElevenLabs Voice IDs for Vapi AI receptionists, support desks, and appointment setters — plus copy-paste Vapi voice JSON and Dec 31 cutoff checks.',
    recommendedModel: 'eleven_flash_v2_5',
    primaryVoiceSlugs: ['joseph', 'marcus', 'logan', 'noah'],
    retiringIdsToWatch: ['cjVigY5qzO86Huf0OWal (Eric)', 'iP95p4xoKVk53GoZ742B (Chris)', 'EXAVITQu4vr4xnSDxMaL (Sarah)'],
    whyItMatters:
      'Vapi starter templates historically defaulted to Eric, Chris, and Sarah — all retiring December 31, 2026. Over phone codecs, studio narrator voices often sound theatrical or muddy on phone numbers; Joseph (415M+ yearly chars) and Marcus hold razor-sharp diction at ~75ms Flash v2.5 latency.',
    setupSteps: [
      'In your Vapi Assistant -> Voice tab, select provider "11labs" and model "eleven_flash_v2_5".',
      'Paste Joseph (8fcyCHOzlKDlxh1InJSf) for calm inbound support or Marcus (egdQA558M1sKeWXK6DIf) for upbeat sales/onboarding.',
      'Set stability to 0.55–0.60, similarityBoost to 0.78, style to 0.15, and enable optimizeStreamingLatency: 3.',
    ],
    codeLabel: 'Vapi Assistant Voice JSON',
    codeSnippet: `{
  "voice": {
    "provider": "11labs",
    "voiceId": "8fcyCHOzlKDlxh1InJSf",
    "model": "eleven_flash_v2_5",
    "stability": 0.58,
    "similarityBoost": 0.78,
    "style": 0.15,
    "optimizeStreamingLatency": 3
  }
}`,
  },
  {
    slug: 'retell-ai',
    platformName: 'Retell AI',
    category: 'Voice Agents',
    title: 'Best ElevenLabs Voices for Retell AI Agents & Receptionists (2026)',
    headline: 'Natural turn-taking and crisp confirmation phrasing for Retell voice workflows.',
    description:
      'Compare auditioned ElevenLabs voices for Retell AI appointment setters, home-service dispatchers, and customer support agents with ready-to-paste voice IDs.',
    recommendedModel: 'eleven_flash_v2_5',
    primaryVoiceSlugs: ['joseph', 'marcus', 'noah', 'wesley'],
    retiringIdsToWatch: ['cjVigY5qzO86Huf0OWal (Eric)', 'EXAVITQu4vr4xnSDxMaL (Sarah)', 'CwhRBWXzGAHq8TQ4Fs17 (Roger)'],
    whyItMatters:
      'Retell excels at responsive backchanneling ("uh-huh", "got it"). Overly formal voices sound robotic on 2-word turns. Joseph handles support tickets effortlessly, Marcus brings warm sales energy, Noah nails natural unscripted cadence, and Wesley converts regional Southern service calls.',
    setupSteps: [
      'Add the voice to your ElevenLabs library first using the direct share link, or reference the 20-char Voice ID in Retell custom ElevenLabs voice settings.',
      'Select eleven_flash_v2_5 for minimal turn latency and keep voice_temperature around 0.6–0.7.',
      'Test reading back a 10-digit phone number, email address, and appointment time before going live.',
    ],
    codeLabel: 'Retell Agent Voice Config',
    codeSnippet: `{
  "voice_id": "11labs-8fcyCHOzlKDlxh1InJSf",
  "voice_model": "eleven_flash_v2_5",
  "voice_temperature": 0.65,
  "voice_speed": 1.0,
  "enable_backchannel": true
}`,
  },
  {
    slug: 'n8n',
    platformName: 'n8n',
    category: 'Automation',
    title: 'Best ElevenLabs Voices for n8n Workflows & Automated Video Pipelines (2026)',
    headline: 'Fix breaking Dec 31 default IDs in n8n HTTP Request & ElevenLabs community nodes.',
    description:
      'Drop-in ElevenLabs Voice IDs and ready-to-paste n8n JSON nodes for automated YouTube Shorts, news summaries, and AI agent workflows.',
    recommendedModel: 'eleven_v4',
    primaryVoiceSlugs: ['tim-hook', 'marcus', 'joseph', 'jake'],
    retiringIdsToWatch: ['nPczCjzI2devNBz1zQrb (Brian)', 'TX3LPaxmHKxFdv7VOQHJ (Liam)', 'EXAVITQu4vr4xnSDxMaL (Sarah)', 'pNInz6obpgDQGcFmaJgB (Adam)'],
    whyItMatters:
      'Hundreds of shared n8n faceless-video templates hardcode Brian, Liam, Sarah, or legacy Adam inside HTTP Request URLs. Paste your exported workflow JSON into our /scanner to catch every broken node in 1 second.',
    setupSteps: [
      'Export your n8n workflow JSON and paste it into aivoicedb.com/scanner to detect expiring IDs.',
      'Update the endpoint URL to https://api.elevenlabs.io/v1/text-to-speech/<VOICE_ID> with model_id "eleven_v4" (or "eleven_flash_v2_5" for real-time speed).',
      'Use Tim Hook (apOzcbHULxCnvWfHPd41) for Shorts pipelines, Marcus (egdQA558M1sKeWXK6DIf) for daily news/explainers, or Jake (ev2kMR9ZJZZsemuogS5u) for mystery/crime videos.',
    ],
    codeLabel: 'n8n HTTP Request Body Expression',
    codeSnippet: `={{ JSON.stringify({
  text: $json.script,
  model_id: "eleven_v4",
  voice_settings: {
    stability: 0.45,
    similarity_boost: 0.80,
    style: 0.30
  }
}) }}`,
  },
  {
    slug: 'capcut-and-opusclip',
    platformName: 'CapCut, OpusClip & Crayo',
    category: 'Video & Shorts',
    title: 'Best ElevenLabs Voices for CapCut, OpusClip, Crayo & Submagic Shorts (2026)',
    headline: '205–215 WPM pacing that syncs tightly with word-by-word animated captions.',
    description:
      'Find the best ElevenLabs voices to export into CapCut, OpusClip, Crayo, Revid.ai, and Submagic for viral YouTube Shorts, TikToks, and Reels.',
    recommendedModel: 'eleven_v4',
    primaryVoiceSlugs: ['tim-hook', 'marcus', 'miles', 'nathan'],
    retiringIdsToWatch: ['TX3LPaxmHKxFdv7VOQHJ (Liam)', 'bIHbv24MWmeRgasZH58o (Will)', 'pNInz6obpgDQGcFmaJgB (Adam)'],
    whyItMatters:
      'CapCut auto-captions and Submagic pop-words look sluggish when paired with 150 WPM narrators. Tim Hook (215 WPM), Miles (212 WPM), and Marcus (206 WPM) naturally match viral short-form cadence so you spend far less time manually trimming pauses.',
    setupSteps: [
      'Generate your hook audio in ElevenLabs using Tim Hook (apOzcbHULxCnvWfHPd41) or Marcus (egdQA558M1sKeWXK6DIf) at stability 0.42–0.50.',
      'Drop the exported MP3 into CapCut / Submagic and run Auto Captions (2–3 words per line).',
      'Use our /tools/wpm-calculator first so a 45-second Short stays right around 150–160 words.',
    ],
    codeLabel: 'Shorts Hook Generator (Python SDK)',
    codeSnippet: `audio = client.text_to_speech.convert(
    voice_id="apOzcbHULxCnvWfHPd41",  # Tim Hook (215 WPM HQ)
    text="Stop scrolling. Most creators still make this one mistake in CapCut.",
    model_id="eleven_v4",
)`,
  },
  {
    slug: 'heygen-and-synthesia',
    platformName: 'HeyGen & Synthesia',
    category: 'Video & Shorts',
    title: 'Best ElevenLabs Voices for HeyGen & Synthesia AI Avatars (2026)',
    headline: 'Studio-clean diction that drives realistic lip-sync on talking-head avatars.',
    description:
      'Compare clean, articulate ElevenLabs voices ideal for HeyGen, Synthesia, and D-ID talking-head explainers, product demos, and training videos.',
    recommendedModel: 'eleven_v4',
    primaryVoiceSlugs: ['marcus', 'logan', 'seth', 'joseph'],
    retiringIdsToWatch: ['cjVigY5qzO86Huf0OWal (Eric)', 'JBFqnCBsd6RMkjVDRZzb (George)', 'onwK4e9ZLuTAKqWW03F9 (Daniel)'],
    whyItMatters:
      'Avatar lip-sync models track plosives and vowel clarity closely. Overly raspy or whispered voices cause mouth jitter, whereas studio-crisp HQ voices like Marcus, Logan, and Seth produce noticeably cleaner HeyGen lip movement.',
    setupSteps: [
      'Generate clean 44.1kHz/48kHz audio in ElevenLabs with Marcus (egdQA558M1sKeWXK6DIf) or Seth (vubqaTMOTgKEEb0c70n1).',
      'Upload the audio track inside HeyGen ("Audio Script" mode) or connect your ElevenLabs API key via HeyGen integrations.',
      'Keep stability at 0.50–0.58 to prevent sudden breath spikes that trigger awkward avatar blinks.',
    ],
    codeLabel: 'HeyGen External Audio Generation (cURL)',
    codeSnippet: `curl -X POST "https://api.elevenlabs.io/v1/text-to-speech/egdQA558M1sKeWXK6DIf" \\
  -H "xi-api-key: $ELEVENLABS_API_KEY" -H "Content-Type: application/json" \\
  -d '{"text":"Welcome to the Q4 product walkthrough.","model_id":"eleven_v4"}' --output heygen_track.mp3`,
  },
  {
    slug: 'livekit-and-pipecat',
    platformName: 'LiveKit & Pipecat',
    category: 'Voice Agents',
    title: 'Best ElevenLabs Voices for LiveKit Agents & Pipecat (2026)',
    headline: 'Drop-in WebRTC realtime voices using Flash v2.5 with zero retiring defaults.',
    description:
      'Production-tested ElevenLabs Voice IDs and Python code snippets for LiveKit Agents and Pipecat real-time conversational AI pipelines.',
    recommendedModel: 'eleven_flash_v2_5',
    primaryVoiceSlugs: ['joseph', 'marcus', 'noah', 'logan'],
    retiringIdsToWatch: ['EXAVITQu4vr4xnSDxMaL (Sarah)', 'JBFqnCBsd6RMkjVDRZzb (George)', 'cjVigY5qzO86Huf0OWal (Eric)'],
    whyItMatters:
      'LiveKit and Pipecat apps stream sentences chunk-by-chunk over WebSockets. Joseph and Marcus maintain steady pitch across short streamed fragments without abrupt tonal resets.',
    setupSteps: [
      'Pin model="eleven_flash_v2_5" in your LiveKit/Pipecat ElevenLabs TTS plugin.',
      'Use official Infinity Eddie (l7kNoIfnJKPg7779LI2t) as the standard Dec-31 replacement default or Joseph (8fcyCHOzlKDlxh1InJSf) for high-volume production support deployments (paid ElevenLabs plan required for Voice Library API calls).',
      'Audit existing repo plugins with npx aivoicedb-audit . before Dec 31, 2026.',
    ],
    codeLabel: 'LiveKit Agents Python Plugin',
    codeSnippet: `from livekit.plugins import elevenlabs

tts = elevenlabs.TTS(
    voice_id="8fcyCHOzlKDlxh1InJSf",  # Joseph (415M+ chars/yr HQ)
    model="eleven_flash_v2_5",
)`,
  },
  {
    slug: 'make-com',
    platformName: 'Make.com',
    category: 'Automation',
    title: 'Best ElevenLabs Voices for Make.com Scenarios & Auto-Publishing (2026)',
    headline: 'Reliable Voice Library IDs for automated Make.com content factories.',
    description:
      'Upgrade Make.com ElevenLabs modules before the Dec 31, 2026 Default Voice cutoff with auditioned Voice IDs for Shorts, explainers, and newsletters.',
    recommendedModel: 'eleven_v4',
    primaryVoiceSlugs: ['tim-hook', 'marcus', 'don', 'colby'],
    retiringIdsToWatch: ['nPczCjzI2devNBz1zQrb (Brian)', 'TX3LPaxmHKxFdv7VOQHJ (Liam)', 'CwhRBWXzGAHq8TQ4Fs17 (Roger)'],
    whyItMatters:
      'Make.com scenarios fail silently or halt entire batch queues when a hardcoded Voice ID disappears. Swap to verified Infinity or 730-day-notice Voice Library IDs now.',
    setupSteps: [
      'Open each ElevenLabs "Create a Speech" module in Make.com and inspect the Voice ID field.',
      'Replace retiring Brian/Liam/Roger IDs with official Infinity swaps or audited HQ Voice Library picks.',
      'Select eleven_v4 for highest quality narration or eleven_flash_v2_5 to reduce credit burn on high-volume runs.',
    ],
    codeLabel: 'Make.com HTTP Module JSON Payload',
    codeSnippet: `{
  "text": "{{1.script}}",
  "model_id": "eleven_v4",
  "voice_settings": { "stability": 0.5, "similarity_boost": 0.8 }
}`,
  },
  {
    slug: 'audible-acx-audiobooks',
    platformName: 'ElevenReader & Indie Audiobooks',
    category: 'Publishing & Dev',
    title: 'Best ElevenLabs Voices for Audiobooks, ElevenLabs Studio & ElevenReader (2026)',
    headline: 'Fatigue-free 157–193 WPM narrators built for multi-chapter book renders.',
    description:
      'Audition long-form ElevenLabs narrator voices for fiction, nonfiction, Westerns, and thrillers with real WPM timing and ElevenLabs Studio settings.',
    recommendedModel: 'eleven_v4',
    primaryVoiceSlugs: ['don', 'jake', 'colby', 'logan', 'dean'],
    retiringIdsToWatch: ['nPczCjzI2devNBz1zQrb (Brian)', 'pqHfZKP75CvOlQylNhV4 (Bill)', 'JBFqnCBsd6RMkjVDRZzb (George)'],
    whyItMatters:
      'Audiobook listeners notice fatigue within 15 minutes if a voice runs too hot or too fast. Don (161 WPM, 66K+ saves), Colby (177 WPM warm Southern storyteller), and Jake (193 WPM deep thriller baritone) sustain natural rhythm chapter after chapter.',
    setupSteps: [
      'Use our /tools/wpm-calculator to estimate total finished audio hours for your manuscript word count.',
      'Cast Don (8IbUB2LiiCZ85IJAHNnZ) for general nonfiction/fiction, Jake (ev2kMR9ZJZZsemuogS5u) for thrillers/mysteries, or Colby (XXxEgZQUteXm4aqJs5PQ) for Americana/Westerns.',
      'Keep stability between 0.52 and 0.60 in ElevenLabs Studio Projects for uniform loudness across chapters.',
    ],
    codeLabel: 'Chapter Batch Render Settings',
    codeSnippet: `{
  "voice_id": "8IbUB2LiiCZ85IJAHNnZ",
  "model_id": "eleven_v4",
  "voice_settings": { "stability": 0.55, "similarity_boost": 0.80, "style": 0.20, "speed": 1.0 }
}`,
  },
  {
    slug: 'home-assistant',
    platformName: 'Home Assistant',
    category: 'Automation',
    title: 'Home Assistant ElevenLabs Dec 31, 2026 Voice Migration Guide',
    headline: 'Keep smart-home announcements and Assist pipelines working after Dec 31.',
    description:
      'Step-by-step YAML fix for Home Assistant ElevenLabs TTS integrations losing Brian, Sarah, George, and Roger on December 31, 2026.',
    recommendedModel: 'eleven_flash_v2_5',
    primaryVoiceSlugs: ['marcus', 'joseph', 'logan', 'summer'],
    retiringIdsToWatch: ['EXAVITQu4vr4xnSDxMaL (Sarah)', 'nPczCjzI2devNBz1zQrb (Brian)', 'JBFqnCBsd6RMkjVDRZzb (George)'],
    whyItMatters:
      'Home Assistant’s built-in ElevenLabs integration and YAML scripts frequently reference Sarah, Brian, or George. Updating to an official Infinity ID or clean HQ Voice Library pick prevents broken morning routines on Jan 1, 2027.',
    setupSteps: [
      'Go to Settings -> Devices & Services -> ElevenLabs -> Configure to update your default Voice.',
      'Search automations.yaml and scripts.yaml for retiring IDs using aivoicedb.com/scanner.',
      'Use eleven_flash_v2_5 for instant voice-assistant response times on smart speakers.',
    ],
    codeLabel: 'Home Assistant tts.speak Action',
    codeSnippet: `action: tts.speak
target:
  entity_id: tts.elevenlabs_text_to_speech
data:
  media_player_entity_id: media_player.kitchen_speaker
  message: "Garage door closed."
  options:
    voice: "egdQA558M1sKeWXK6DIf"`,
  },
  {
    slug: 'gohighlevel',
    platformName: 'GoHighLevel (GHL) Voice AI',
    category: 'Voice Agents',
    title: 'Best ElevenLabs Voices for GoHighLevel (GHL) Voice AI & Local Agencies (2026)',
    headline: 'Trustworthy American & Southern voices that book local-business appointments.',
    description:
      'Compare high-converting ElevenLabs voices for GoHighLevel Voice AI receptionists serving HVAC, roofing, dental, legal, and real-estate clients.',
    recommendedModel: 'eleven_flash_v2_5',
    primaryVoiceSlugs: ['joseph', 'marcus', 'wesley', 'colby'],
    retiringIdsToWatch: ['cjVigY5qzO86Huf0OWal (Eric)', 'iP95p4xoKVk53GoZ742B (Chris)', 'EXAVITQu4vr4xnSDxMaL (Sarah)'],
    whyItMatters:
      'Local business callers hang up immediately on robotic AI voices. Joseph sounds like a real front-desk coordinator, Marcus delivers upbeat appointment energy, and Wesley/Colby build instant local rapport in Southern U.S. markets.',
    setupSteps: [
      'Connect your ElevenLabs Voice ID inside GHL Voice AI or your connected Vapi/Retell bridge.',
      'Match accent to geography: Joseph or Marcus nationwide; Wesley (L7tnZ2Iaul3XxXEBVYoz) or Colby (XXxEgZQUteXm4aqJs5PQ) for Southern home-service clients.',
      'Test an objection-handling script and an address readback before enabling live call forwarding.',
    ],
    codeLabel: 'Agency Voice Preset Map',
    codeSnippet: `{
  "nationwide_support": "8fcyCHOzlKDlxh1InJSf",
  "upbeat_booking":     "egdQA558M1sKeWXK6DIf",
  "southern_trades":    "L7tnZ2Iaul3XxXEBVYoz"
}`,
  },
  {
    slug: 'claude-code-and-cursor',
    platformName: 'Claude Code, Cursor & Codex',
    category: 'Publishing & Dev',
    title: 'Use ElevenLabs Voices Inside Claude Code, Cursor & Codex via Zero-Key MCP',
    headline: 'Let your AI coding agent cast voices and fix Dec 31 IDs automatically.',
    description:
      'Connect AIVoiceDB’s free Streamable HTTP MCP server (https://aivoicedb.com/mcp) to Claude Code, Cursor, Codex, or Windsurf in one command with zero API keys.',
    recommendedModel: 'eleven_v4',
    primaryVoiceSlugs: ['tim-hook', 'marcus', 'joseph', 'jake'],
    retiringIdsToWatch: ['All 19 Dec 31 Default IDs + 9 Legacy Premade IDs'],
    whyItMatters:
      'AI coding agents often hallucinate expired ElevenLabs Voice IDs from old training data (like Adam, Rachel, Brian, or George). Connecting https://aivoicedb.com/mcp gives your agent live, verified Voice IDs, WPM data, and an automated deprecation scanner.',
    setupSteps: [
      'Run: claude mcp add --transport http aivoicedb https://aivoicedb.com/mcp',
      'Ask your agent: "Scan this repo for retiring Dec 31 ElevenLabs Voice IDs and swap defaults to official Infinity IDs."',
      'Or ask: "Use aivoicedb to pick the best ElevenLabs voice for a 45-second YouTube Short."',
    ],
    codeLabel: 'Claude Code One-Line Setup',
    codeSnippet: `claude mcp add --transport http aivoicedb https://aivoicedb.com/mcp`,
  },
  {
    slug: 'twilio-and-ivr',
    platformName: 'Twilio & IVR Systems',
    category: 'Voice Agents',
    title: 'Best ElevenLabs Voices for Twilio Media Streams & IVR Phone Menus (2026)',
    headline: 'Clear telephony articulation for μ-law 8kHz phone trees and conversational streams.',
    description:
      'Audition phone-optimized ElevenLabs voices for Twilio Media Streams, Amazon Connect, and IVR prompts with exact Voice IDs and Flash v2.5 settings.',
    recommendedModel: 'eleven_flash_v2_5',
    primaryVoiceSlugs: ['joseph', 'marcus', 'seth', 'logan'],
    retiringIdsToWatch: ['cjVigY5qzO86Huf0OWal (Eric)', 'iP95p4xoKVk53GoZ742B (Chris)', 'onwK4e9ZLuTAKqWW03F9 (Daniel)'],
    whyItMatters:
      'Telephony bandwidth strips high frequencies above 3.4kHz. Joseph (415M+ yearly chars) and Marcus retain consonant clarity even under ulaw_8000 compression.',
    setupSteps: [
      'Request output_format=ulaw_8000 directly from ElevenLabs to eliminate transcoding latency into Twilio Media Streams.',
      'Use model_id="eleven_flash_v2_5" with Joseph (8fcyCHOzlKDlxh1InJSf) for support or Seth (vubqaTMOTgKEEb0c70n1) for executive banking/finance IVR.',
      'Pre-warm static greeting prompts and stream dynamic responses live.',
    ],
    codeLabel: 'Twilio ulaw_8000 Stream Request',
    codeSnippet: `const url = "https://api.elevenlabs.io/v1/text-to-speech/8fcyCHOzlKDlxh1InJSf/stream?output_format=ulaw_8000";`,
  },
];

export const PLATFORM_BY_SLUG = new Map(PLATFORMS.map((p) => [p.slug, p]));
