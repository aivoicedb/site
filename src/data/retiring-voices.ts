export interface InfinityReplacement {
  name: string;
  voiceId: string;
  shareUrl: string;
  previewAudio: string | null;
  accent: string;
  gender: string;
  description: string;
  addsCount: number | null;
}

export interface RetiringVoice {
  slug: string;
  name: string;
  voiceId: string;
  status: 'retiring_dec_31_2026' | 'legacy_premade';
  cutoffDate: string;
  gender: string;
  accent: string;
  age: string;
  originalVibe: string;
  commonUses: string[];
  infinity: InfinityReplacement;
  recommendedUpgradeSlugs: string[];
  migrationNotes: string;
  honestFitNote: string;
}

export const RETIRING_VOICES: RetiringVoice[] = [
  {
    slug: 'brian',
    name: 'Brian',
    voiceId: 'nPczCjzI2devNBz1zQrb',
    status: 'retiring_dec_31_2026',
    cutoffDate: '2026-12-31',
    gender: 'Male',
    accent: 'American',
    age: 'Middle-aged',
    originalVibe: 'Deep, resonant, comforting narrator',
    commonUses: ['YouTube documentaries', 'Audiobooks', 'True crime & mystery', 'n8n & Python TTS defaults'],
    infinity: {
      name: 'Sawyer - Midnight Storyteller',
      voiceId: '8dEUmyPMdDdK91vboYih',
      shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=8dEUmyPMdDdK91vboYih',
      previewAudio: null,
      accent: 'American',
      gender: 'Male',
      description: 'A rich, gravelly baritone with a steady pulse. Built for cinematic trailers, noir narrations, and deep storytelling.',
      addsCount: 69336,
    },
    recommendedUpgradeSlugs: ['jake', 'colby', 'don'],
    migrationNotes:
      'Brian is one of the most widely hardcoded ElevenLabs IDs across open-source repos and faceless YouTube templates. Swap retiring code defaults to Sawyer (official ElevenLabs Infinity replacement; paid plan required for API calls) first, then audition Jake or Colby if you want smoother studio polish or warmer storytelling.',
    honestFitNote:
      'Sawyer is slightly grittier than Brian. Choose Jake for velvet-smooth dark narration (25K+ libraries), Colby for warm grounded storytelling, or Don for fatigue-free multi-hour audiobooks.',
  },
  {
    slug: 'liam',
    name: 'Liam',
    voiceId: 'TX3LPaxmHKxFdv7VOQHJ',
    status: 'retiring_dec_31_2026',
    cutoffDate: '2026-12-31',
    gender: 'Male',
    accent: 'American',
    age: 'Young',
    originalVibe: 'Articulate, bright, energetic creator & explainer',
    commonUses: ['YouTube Shorts & Reels', 'Social media hooks', 'Tech explainers', 'Creator tutorials'],
    infinity: {
      name: 'Lawrence - Bright and Informative',
      voiceId: 'ktkP7Nsj67dw2zcplQYt',
      shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=ktkP7Nsj67dw2zcplQYt',
      previewAudio: null,
      accent: 'American',
      gender: 'Male',
      description: 'Bright, informative young American male designed for modern explainers and crisp educational delivery.',
      addsCount: 38283,
    },
    recommendedUpgradeSlugs: ['tim-hook', 'marcus', 'miles'],
    migrationNotes:
      'Liam powered thousands of automated Shorts pipelines and explainer scripts. Lawrence is ElevenLabs\' official permanent Infinity (∞) drop-in replacement (web UI free; paid plan required for Voice Library API calls).',
    honestFitNote:
      'Lawrence leans slightly more instructional than viral-creator. For punchy 3-second Shorts hooks, Tim Hook (215 WPM HQ) hits much harder; for versatile daily explainers, Marcus (206 WPM HQ) is an immediate upgrade.',
  },
  {
    slug: 'roger',
    name: 'Roger',
    voiceId: 'CwhRBWXzGAHq8TQ4Fs17',
    status: 'retiring_dec_31_2026',
    cutoffDate: '2026-12-31',
    gender: 'Male',
    accent: 'American',
    age: 'Middle-aged',
    originalVibe: 'Laid-back, confident, classy conversational narrator',
    commonUses: ['Storytelling channels', 'Brand narration', 'Podcasts & explainers', 'Conversational scripts'],
    infinity: {
      name: 'Darian - Warm Grounded Storyteller',
      voiceId: 'gOupLcAkjEnguROwi4oS',
      shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=gOupLcAkjEnguROwi4oS',
      previewAudio: null,
      accent: 'American',
      gender: 'Male',
      description: 'Warm, grounded American male storyteller with measured rhythm.',
      addsCount: 22258,
    },
    recommendedUpgradeSlugs: ['colby', 'don', 'logan'],
    migrationNotes:
      'Roger appears near the top of ElevenLabs legacy voice lists, so many SDK quickstarts default to CwhRBWXzGAHq8TQ4Fs17. Switch defaults to Darian for safe Infinity coverage.',
    honestFitNote:
      'If you loved Roger for warm, unhurried authority, audition Colby for grounded warmth, Don (66K+ libraries) for steady documentaries/audiobooks, or Logan for sincere product narration.',
  },
  {
    slug: 'will',
    name: 'Will',
    voiceId: 'bIHbv24MWmeRgasZH58o',
    status: 'retiring_dec_31_2026',
    cutoffDate: '2026-12-31',
    gender: 'Male',
    accent: 'American',
    age: 'Young',
    originalVibe: 'Friendly, upbeat, effortless young social narrator',
    commonUses: ['Social videos & Shorts', 'UGC ads', 'Casual explainers', 'Product demos'],
    infinity: {
      name: 'Warren - Effortless and Cool',
      voiceId: '7QN34D2r3hCNwbOYIeK0',
      shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=7QN34D2r3hCNwbOYIeK0',
      previewAudio: null,
      accent: 'American',
      gender: 'Male',
      description: 'Effortless, cool young American male for relaxed social content and modern demos.',
      addsCount: 9735,
    },
    recommendedUpgradeSlugs: ['marcus', 'tim-hook', 'miles'],
    migrationNotes:
      'Will was the go-to friendly social voice for creator scripts. Warren is ElevenLabs official Infinity substitute.',
    honestFitNote:
      'Marcus delivers tighter commercial/explainer polish (206 WPM HQ), Tim Hook brings stronger Shorts hook energy (215 WPM HQ), and Miles matches Will’s smooth conversational vibe.',
  },
  {
    slug: 'eric',
    name: 'Eric',
    voiceId: 'cjVigY5qzO86Huf0OWal',
    status: 'retiring_dec_31_2026',
    cutoffDate: '2026-12-31',
    gender: 'Male',
    accent: 'American',
    age: 'Middle-aged',
    originalVibe: 'Smooth, trustworthy, friendly explainer & assistant',
    commonUses: ['AI voice agents (Vapi/Retell)', 'Customer support IVR', 'Corporate explainers', 'SaaS onboarding'],
    infinity: {
      name: 'Eddie - Natural and Helpful',
      voiceId: 'l7kNoIfnJKPg7779LI2t',
      shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=l7kNoIfnJKPg7779LI2t',
      previewAudio: null,
      accent: 'American',
      gender: 'Male',
      description: 'Natural, helpful American male built for conversational support and clear instruction.',
      addsCount: 11981,
    },
    recommendedUpgradeSlugs: ['marcus', 'joseph', 'logan'],
    migrationNotes:
      'Eric is heavily embedded in Vapi, Retell, and Twilio starter kits. Eddie is the official Infinity swap.',
    honestFitNote:
      'For live telephony agents, Joseph is battle-tested across 415M+ yearly characters with crisp 8kHz phone clarity. For upbeat SaaS explainers and demos, Marcus is a clear HQ step up.',
  },
  {
    slug: 'chris',
    name: 'Chris',
    voiceId: 'iP95p4xoKVk53GoZ742B',
    status: 'retiring_dec_31_2026',
    cutoffDate: '2026-12-31',
    gender: 'Male',
    accent: 'American',
    age: 'Middle-aged',
    originalVibe: 'Casual, down-to-earth, conversational guide',
    commonUses: ['Conversational AI assistants', 'Podcasts & narration', 'Creator explainers', 'Casual demos'],
    infinity: {
      name: 'Caleb - Trusted Guide',
      voiceId: 'AaOhDHYJ1XLZk74lXhdE',
      shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=AaOhDHYJ1XLZk74lXhdE',
      previewAudio: null,
      accent: 'American',
      gender: 'Male',
      description: 'Trusted, approachable American guide voice for natural conversations and walkthroughs.',
      addsCount: 20154,
    },
    recommendedUpgradeSlugs: ['marcus', 'joseph', 'noah'],
    migrationNotes:
      'Chris is popular in conversational chatbots and casual explainer scripts. Caleb is the official Infinity replacement.',
    honestFitNote:
      'Audition Marcus for higher-energy clarity, Joseph for customer-support phone reliability, or Noah if you want ultra-relaxed podcast realism with natural breathing.',
  },
  {
    slug: 'bill',
    name: 'Bill',
    voiceId: 'pqHfZKP75CvOlQylNhV4',
    status: 'retiring_dec_31_2026',
    cutoffDate: '2026-12-31',
    gender: 'Male',
    accent: 'American',
    age: 'Older',
    originalVibe: 'Trustworthy, wise, warm documentary mentor',
    commonUses: ['History documentaries', 'Warm brand storytelling', 'Audiobooks', 'Regional & outdoor brands'],
    infinity: {
      name: 'Wyatt - Seasoned Mentor',
      voiceId: 'FrS6cKLB1wg4WYgPa9GW',
      shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=FrS6cKLB1wg4WYgPa9GW',
      previewAudio: null,
      accent: 'American',
      gender: 'Male',
      description: 'Measured and thoughtful, carrying the weight of experience for long-form documentaries and education.',
      addsCount: 20673,
    },
    recommendedUpgradeSlugs: ['colby', 'wesley', 'don'],
    migrationNotes:
      'Bill is a staple for wise, trustworthy narration. Wyatt (FrS6cKLB1wg4WYgPa9GW) is the official ElevenLabs Infinity replacement.',
    honestFitNote:
      'Colby captures the same warm fireside wisdom with rich Southern storytelling gravity, Wesley offers a lighter conversational Southern register, and Don handles long documentary chapters cleanly.',
  },
  {
    slug: 'harry',
    name: 'Harry',
    voiceId: 'SOYHLrjzK2X1ezoPC6cr',
    status: 'retiring_dec_31_2026',
    cutoffDate: '2026-12-31',
    gender: 'Male',
    accent: 'American',
    age: 'Young',
    originalVibe: 'Anxious, expressive young character voice',
    commonUses: ['Gaming characters & NPCs', 'Animation sketches', 'Comedy Shorts', 'Indie game prototypes'],
    infinity: {
      name: 'Kaelen - Amateur Warrior',
      voiceId: '10NkTYmU7tSz3Kkl3Lex',
      shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=10NkTYmU7tSz3Kkl3Lex',
      previewAudio: null,
      accent: 'American',
      gender: 'Male',
      description: 'Expressive young character voice aimed at gaming and animated storytelling.',
      addsCount: 8295,
    },
    recommendedUpgradeSlugs: ['nathan', 'nolan', 'revenant'],
    migrationNotes:
      'Harry was the primary expressive character default for gaming and sketch creators. Kaelen is the official Infinity swap.',
    honestFitNote:
      'For unmistakable comedic/nerdy animation personality, Nathan is one of the strongest character voices in the library; Nolan nails drier sarcastic humor; Revenant covers dramatic fantasy/RPG arcs.',
  },
  {
    slug: 'callum',
    name: 'Callum',
    voiceId: 'N2lVS1w4EtoT3dr4eOWO',
    status: 'retiring_dec_31_2026',
    cutoffDate: '2026-12-31',
    gender: 'Male',
    accent: 'Transatlantic / Gritty',
    age: 'Middle-aged',
    originalVibe: 'Hoarse, intense, gritty character & dark narrator',
    commonUses: ['Game characters', 'Dark suspense & horror', 'Edgy trailers', 'Character monologues'],
    infinity: {
      name: 'Callum - Husky Trickster',
      voiceId: 'fs2OqxduwXgp9foh2xjK',
      shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=fs2OqxduwXgp9foh2xjK',
      previewAudio: null,
      accent: 'American',
      gender: 'Male',
      description: 'ElevenLabs official Infinity replacement mapping for legacy default Callum (verify availability in Voice Library).',
      addsCount: null,
    },
    recommendedUpgradeSlugs: ['nathan', 'dean', 'jake'],
    migrationNotes:
      'Legacy Callum (N2lVS1w4EtoT3dr4eOWO) retires Dec 31, 2026. Note that ElevenLabs Infinity catalog updates occasionally rename/rotate Callum-family entries, so verify IDs in your workspace before deploying.',
    honestFitNote:
      'For raspy, gritty dark narration, Dean (157 WPM) is the closest tonal match; for smooth cinematic dark suspense, pick Jake; for expressive edgy comedy characters, audition Nathan.',
  },
  {
    slug: 'george',
    name: 'George',
    voiceId: 'JBFqnCBsd6RMkjVDRZzb',
    status: 'retiring_dec_31_2026',
    cutoffDate: '2026-12-31',
    gender: 'Male',
    accent: 'British',
    age: 'Middle-aged',
    originalVibe: 'Warm, commanding British documentary narrator',
    commonUses: ['Documentaries & history', 'SDK tutorial examples', 'Audiobooks', 'Prestige narration'],
    infinity: {
      name: 'Eldrin - Crisp British Baritone',
      voiceId: '6WwXjDDEMyNmFG95zycZ',
      shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=6WwXjDDEMyNmFG95zycZ',
      previewAudio: null,
      accent: 'British',
      gender: 'Male',
      description: 'Crisp British baritone built to replace George in documentary and authoritative narration.',
      addsCount: 8615,
    },
    recommendedUpgradeSlugs: ['colby', 'jake', 'seth'],
    migrationNotes:
      'George (JBFqnCBsd6RMkjVDRZzb) is used in ElevenLabs own historical SDK quickstarts, making it one of the most common hardcoded IDs on GitHub. Eldrin preserves the British accent.',
    honestFitNote:
      'Keep Eldrin if you specifically need a British accent. If you are migrating to an American documentary/authority voice, audition Colby (warm storytelling), Jake (deep dramatic), or Seth (sharp executive).',
  },
  {
    slug: 'daniel',
    name: 'Daniel',
    voiceId: 'onwK4e9ZLuTAKqWW03F9',
    status: 'retiring_dec_31_2026',
    cutoffDate: '2026-12-31',
    gender: 'Male',
    accent: 'British',
    age: 'Middle-aged',
    originalVibe: 'Authoritative British news presenter & explainer',
    commonUses: ['News summaries', 'Explainer videos', 'Automated briefings', 'Podcasts'],
    infinity: {
      name: 'Finley - Articulate Anchor',
      voiceId: 'fnYMz3F5gMEDGMWcH1ex',
      shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=fnYMz3F5gMEDGMWcH1ex',
      previewAudio: null,
      accent: 'British',
      gender: 'Male',
      description: 'Crisp, clear, rhythmic British voice providing authority and flow for complex explainers.',
      addsCount: 42031,
    },
    recommendedUpgradeSlugs: ['marcus', 'joseph', 'seth'],
    migrationNotes:
      'Daniel powers countless daily news bots and educational scripts. Finley is the official British Infinity swap (42K+ adds).',
    honestFitNote:
      'Use Finley to preserve a British news-anchor accent. If an American voice fits your audience better, Marcus (upbeat news/explainers), Seth (executive briefings), and Joseph (clear assistants) are strong HQ upgrades.',
  },
  {
    slug: 'charlie',
    name: 'Charlie',
    voiceId: 'IKne3meq5aSn9XLyUdCD',
    status: 'retiring_dec_31_2026',
    cutoffDate: '2026-12-31',
    gender: 'Male',
    accent: 'Australian',
    age: 'Middle-aged',
    originalVibe: 'Casual, natural Australian conversationalist',
    commonUses: ['Conversational commentary', 'Casual videos', 'Voice chatbots', 'Social explainers'],
    infinity: {
      name: 'Baxter - Dry Calm Aussie',
      voiceId: 'jSuBIjxMKhqIfb0wCK1F',
      shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=jSuBIjxMKhqIfb0wCK1F',
      previewAudio: null,
      accent: 'Australian',
      gender: 'Male',
      description: 'Dry, calm Australian male built as the official Infinity successor to Charlie.',
      addsCount: 6368,
    },
    recommendedUpgradeSlugs: ['marcus', 'miles', 'noah'],
    migrationNotes:
      'Baxter keeps the Australian accent natively. Switch hardcoded IKne3meq5aSn9XLyUdCD references before Dec 31, 2026.',
    honestFitNote:
      'Stick with Baxter if you specifically want an Australian accent. For natural conversational American voices, audition Miles (smooth creator), Noah (relaxed podcast), or Marcus (upbeat explainer).',
  },
  {
    slug: 'sarah',
    name: 'Sarah',
    voiceId: 'EXAVITQu4vr4xnSDxMaL',
    status: 'retiring_dec_31_2026',
    cutoffDate: '2026-12-31',
    gender: 'Female',
    accent: 'American',
    age: 'Young',
    originalVibe: 'Soft, reassuring, warm female guide & assistant',
    commonUses: ['Customer support agents', 'Wellness & guided audio', 'Onboarding tutorials', 'Chatbots'],
    infinity: {
      name: 'Talia - Warm Soft Guide',
      voiceId: 'OZ0L6eISlOejga3XjDFt',
      shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=OZ0L6eISlOejga3XjDFt',
      previewAudio: null,
      accent: 'American',
      gender: 'Female',
      description: 'Warm, soft American female guide voice built to replace Sarah.',
      addsCount: 16597,
    },
    recommendedUpgradeSlugs: ['summer', 'joseph', 'marcus'],
    migrationNotes:
      'Sarah (EXAVITQu4vr4xnSDxMaL — formerly Bella/Sarah slot) is one of the top 3 most-referenced ElevenLabs voice IDs across n8n, Vapi, and Home Assistant configs. Talia is the official female Infinity replacement.',
    honestFitNote:
      'Talia is the cleanest 1:1 female match. For intimate sleep/ASMR audio, try Summer (female whisper); if your support agent or explainer is gender-agnostic, Joseph (415M+ chars/yr) and Marcus deliver elite clarity.',
  },
  {
    slug: 'jessica',
    name: 'Jessica',
    voiceId: 'cgSgspJ2msm6clMCkdW9',
    status: 'retiring_dec_31_2026',
    cutoffDate: '2026-12-31',
    gender: 'Female',
    accent: 'American',
    age: 'Young',
    originalVibe: 'Expressive, playful, upbeat social media female',
    commonUses: ['TikTok & Reels', 'Conversational ads', 'Youthful brand content', 'Shorts narration'],
    infinity: {
      name: 'Jade - Upbeat and Natural',
      voiceId: 'g7LVvkPWALzPxOQbF6OE',
      shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=g7LVvkPWALzPxOQbF6OE',
      previewAudio: null,
      accent: 'American',
      gender: 'Female',
      description: 'Upbeat, natural young American female voice designed for social media and lively scripts.',
      addsCount: 9230,
    },
    recommendedUpgradeSlugs: ['tim-hook', 'miles', 'marcus'],
    migrationNotes:
      'Jade is the direct female Infinity replacement for Jessica (cgSgspJ2msm6clMCkdW9).',
    honestFitNote:
      'Use Jade when you specifically need a female voice. If you are A/B testing high-retention Shorts voices across genders, Tim Hook (215 WPM HQ) and Miles (212 WPM HQ) are built specifically for short-form watch time.',
  },
  {
    slug: 'laura',
    name: 'Laura',
    voiceId: 'FGY2WhTYpPnrIDTdsKH5',
    status: 'retiring_dec_31_2026',
    cutoffDate: '2026-12-31',
    gender: 'Female',
    accent: 'American',
    age: 'Young',
    originalVibe: 'Upbeat, crisp, professional narrator & social host',
    commonUses: ['Product explainers', 'Social ads', 'YouTube narration', 'E-learning'],
    infinity: {
      name: 'Elara - Crisp Pro Narrator',
      voiceId: 'WQP7cQUF5aAS6Axh5yaa',
      shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=WQP7cQUF5aAS6Axh5yaa',
      previewAudio: null,
      accent: 'American',
      gender: 'Female',
      description: 'Crisp, professional American female narrator for clean explainers and commercial scripts.',
      addsCount: 8965,
    },
    recommendedUpgradeSlugs: ['tim-hook', 'marcus', 'logan'],
    migrationNotes:
      'Elara is the official female Infinity replacement for Laura (FGY2WhTYpPnrIDTdsKH5).',
    honestFitNote:
      'Keep Elara for female commercial narration. If your channel tests energetic creator or crisp explainer male alternatives, Marcus (206 WPM HQ) and Tim Hook (215 WPM HQ) are top performers.',
  },
  {
    slug: 'matilda',
    name: 'Matilda',
    voiceId: 'XrExE9yKIg1WjnnlVkGX',
    status: 'retiring_dec_31_2026',
    cutoffDate: '2026-12-31',
    gender: 'Female',
    accent: 'American',
    age: 'Middle-aged',
    originalVibe: 'Warm, friendly, casual storyteller & audiobook voice',
    commonUses: ['Audiobooks', 'Warm explainers', 'Friendly podcasts', 'Educational content'],
    infinity: {
      name: 'Maisie - Friendly Casual Neighbor',
      voiceId: 'QtY3JBOUKEB5xzrRfOKc',
      shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=QtY3JBOUKEB5xzrRfOKc',
      previewAudio: null,
      accent: 'American',
      gender: 'Female',
      description: 'Friendly, casual American female storyteller designed to replace Matilda.',
      addsCount: 23362,
    },
    recommendedUpgradeSlugs: ['miles', 'noah', 'don'],
    migrationNotes:
      'Maisie (23K+ adds) is the official female Infinity swap for Matilda (XrExE9yKIg1WjnnlVkGX).',
    honestFitNote:
      'Maisie preserves Matilda’s warm female neighbor feel. For paired male conversational narrators on multi-voice channels, Miles, Noah, and Don match that natural casual warmth.',
  },
  {
    slug: 'river',
    name: 'River',
    voiceId: 'SAz9YHcvj6GT2YYXdXww',
    status: 'retiring_dec_31_2026',
    cutoffDate: '2026-12-31',
    gender: 'Non-binary / Neutral',
    accent: 'American',
    age: 'Middle-aged',
    originalVibe: 'Calm, modern, relaxed neutral narrator',
    commonUses: ['Modern tech apps', 'Calm explainers', 'Wellness & narration', 'Podcasts'],
    infinity: {
      name: 'Elowen - Upbeat Modern Narrator',
      voiceId: 'dvbL7qkNGZY1IqPGZAjM',
      shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=dvbL7qkNGZY1IqPGZAjM',
      previewAudio: null,
      accent: 'American',
      gender: 'Female / Neutral',
      description: 'Modern, clear American narrator replacing legacy River.',
      addsCount: 3804,
    },
    recommendedUpgradeSlugs: ['summer', 'aries', 'noah'],
    migrationNotes:
      'Elowen is the official Infinity substitute for River (SAz9YHcvj6GT2YYXdXww).',
    honestFitNote:
      'Elowen is the closest default swap. For whisper-quiet calm/wellness try Summer; for composed educational essays try Aries; for chill conversational narration try Noah.',
  },
  {
    slug: 'alice',
    name: 'Alice',
    voiceId: 'Xb7hH8MSUJpSbSDYk0k2',
    status: 'retiring_dec_31_2026',
    cutoffDate: '2026-12-31',
    gender: 'Female',
    accent: 'British',
    age: 'Middle-aged',
    originalVibe: 'Confident, polished British news & education anchor',
    commonUses: ['E-learning', 'News & corporate briefings', 'Global tutorials', 'IVR'],
    infinity: {
      name: 'Alicia - Polished Global Anchor',
      voiceId: 'BFd5oBc2DDna33pSi4Gf',
      shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=BFd5oBc2DDna33pSi4Gf',
      previewAudio: null,
      accent: 'British',
      gender: 'Female',
      description: 'Polished British anchor voice built as the official Infinity replacement for Alice.',
      addsCount: 2921,
    },
    recommendedUpgradeSlugs: ['marcus', 'joseph', 'aries'],
    migrationNotes:
      'Alicia preserves the British anchor sound for legacy Alice (Xb7hH8MSUJpSbSDYk0k2) pipelines.',
    honestFitNote:
      'Use Alicia if British female delivery is required. For crisp American educational/corporate voices, Marcus, Joseph, and Aries offer high-clarity HQ alternatives.',
  },
  {
    slug: 'lily',
    name: 'Lily',
    voiceId: 'pFZP5JQG7iQjIQuC4Bku',
    status: 'retiring_dec_31_2026',
    cutoffDate: '2026-12-31',
    gender: 'Female',
    accent: 'British',
    age: 'Middle-aged',
    originalVibe: 'Velvety, atmospheric British storyteller',
    commonUses: ['Fantasy & fiction audiobooks', 'Atmospheric documentaries', 'Sleep stories', 'Poetic narration'],
    infinity: {
      name: 'Florence - Atmospheric Storyteller',
      voiceId: '22N9cF8z0o7y23njdyaY',
      shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=22N9cF8z0o7y23njdyaY',
      previewAudio: null,
      accent: 'British',
      gender: 'Female',
      description: 'Sophisticated, lyrical British storyteller built for immersive audiobooks and historical docs.',
      addsCount: 7372,
    },
    recommendedUpgradeSlugs: ['summer', 'jake', 'revenant'],
    migrationNotes:
      'Florence is ElevenLabs official Infinity replacement for Lily (pFZP5JQG7iQjIQuC4Bku).',
    honestFitNote:
      'Florence keeps the lyrical British female texture. For intimate whisper sleep audio pick Summer; for atmospheric dark/fantasy narration across male voices, Jake and Revenant fit seamlessly.',
  },
];

export interface LegacyPremadeVoice {
  name: string;
  voiceId: string;
  note: string;
  suggestedInfinityName: string;
  suggestedInfinityId: string;
  upgradeSlugs: string[];
}

/** Pre-2025 premade voices frequently still hardcoded in older GitHub repos & tutorials. */
export const LEGACY_PREMADE_VOICES: LegacyPremadeVoice[] = [
  {
    name: 'Adam (Legacy Premade)',
    voiceId: 'pNInz6obpgDQGcFmaJgB',
    note: 'Classic pre-2025 deep male premade (removed from new accounts; widely hardcoded in viral Shorts & YouTube repos).',
    suggestedInfinityName: 'Sawyer - Midnight Storyteller',
    suggestedInfinityId: '8dEUmyPMdDdK91vboYih',
    upgradeSlugs: ['tim-hook', 'jake', 'colby'],
  },
  {
    name: 'Rachel (Legacy Premade)',
    voiceId: '21m00Tcm4TlvDq8ikWAM',
    note: 'Classic pre-2025 calm American female premade (very common in older LangChain, n8n, and Python tutorials).',
    suggestedInfinityName: 'Talia - Warm Soft Guide',
    suggestedInfinityId: 'OZ0L6eISlOejga3XjDFt',
    upgradeSlugs: ['summer', 'marcus', 'joseph'],
  },
  {
    name: 'Antoni (Legacy Premade)',
    voiceId: 'ErXwobaYiN019PkySvjV',
    note: 'Classic pre-2025 well-rounded young American male premade.',
    suggestedInfinityName: 'Lawrence - Bright and Informative',
    suggestedInfinityId: 'ktkP7Nsj67dw2zcplQYt',
    upgradeSlugs: ['marcus', 'tim-hook', 'miles'],
  },
  {
    name: 'Josh (Legacy Premade)',
    voiceId: 'TxGEqnHWrfWFTfGW9XjX',
    note: 'Classic pre-2025 deep young American male premade.',
    suggestedInfinityName: 'Darian - Warm Grounded Storyteller',
    suggestedInfinityId: 'gOupLcAkjEnguROwi4oS',
    upgradeSlugs: ['logan', 'jake', 'don'],
  },
  {
    name: 'Arnold (Legacy Premade)',
    voiceId: 'VR6AewLTigWG4xSOukaG',
    note: 'Classic pre-2025 crisp American male premade.',
    suggestedInfinityName: 'Wyatt - Seasoned Mentor',
    suggestedInfinityId: 'FrS6cKLB1wg4WYgPa9GW',
    upgradeSlugs: ['colby', 'seth', 'jake'],
  },
  {
    name: 'Domi (Legacy Premade)',
    voiceId: 'AZnzlk1XvdvUeBnXmlld',
    note: 'Classic pre-2025 strong young American female premade.',
    suggestedInfinityName: 'Elara - Crisp Pro Narrator',
    suggestedInfinityId: 'WQP7cQUF5aAS6Axh5yaa',
    upgradeSlugs: ['tim-hook', 'marcus'],
  },
  {
    name: 'Elli (Legacy Premade)',
    voiceId: 'MF3mGyEYCl7XYWbV9V6O',
    note: 'Classic pre-2025 emotional young American female premade.',
    suggestedInfinityName: 'Jade - Upbeat and Natural',
    suggestedInfinityId: 'g7LVvkPWALzPxOQbF6OE',
    upgradeSlugs: ['miles', 'summer'],
  },
  {
    name: 'Sam (Legacy Premade)',
    voiceId: 'yoZ06aMxZJJ28mfd3POQ',
    note: 'Classic pre-2025 raspy young American male premade.',
    suggestedInfinityName: 'Warren - Effortless and Cool',
    suggestedInfinityId: '7QN34D2r3hCNwbOYIeK0',
    upgradeSlugs: ['dean', 'miles', 'tim-hook'],
  },
  {
    name: 'Clyde (Legacy Premade)',
    voiceId: '2EiwWnXFnvU5JabPnv8n',
    note: 'Classic pre-2025 intense character male premade.',
    suggestedInfinityName: 'Kaelen - Amateur Warrior',
    suggestedInfinityId: '10NkTYmU7tSz3Kkl3Lex',
    upgradeSlugs: ['nathan', 'dean', 'revenant'],
  },
];

export const RETIRING_BY_SLUG = new Map(RETIRING_VOICES.map((v) => [v.slug, v]));
export const RETIRING_BY_ID = new Map(RETIRING_VOICES.map((v) => [v.voiceId, v]));
