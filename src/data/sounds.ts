export interface SoundCollection {
  slug: string;
  title: string;
  shortTitle: string;
  headline: string;
  description: string;
  voiceSlugs: string[];
  typicalWpmRange: string;
  whenToPick: string[];
  promptExamples: string[];
}

export const SOUND_COLLECTIONS: SoundCollection[] = [
  {
    slug: 'customer-service-voices',
    title: 'Best ElevenLabs Customer Service & Customer Support Voices (2026)',
    shortTitle: 'Customer Service & Support',
    headline: 'Calm, empathetic, 8kHz phone-clear voices led by Joseph (415M+ annual characters).',
    description:
      'Audition the highest-performing ElevenLabs voices for customer service, customer support desks, AI receptionists, call centers, Vapi, Retell AI, and IVR phone systems.',
    voiceSlugs: ['joseph', 'marcus', 'logan', 'noah', 'wesley'],
    typicalWpmRange: '177–207 WPM',
    whenToPick: [
      'Inbound customer support, help desks, billing inquiries, and order-status IVR',
      'AI receptionists and appointment setters on Vapi, Retell AI, ElevenLabs Agents, GoHighLevel, or Twilio',
      'Customer onboarding flows where clarity, patience, and trust prevent hang-ups',
    ],
    promptExamples: [
      'Best ElevenLabs voice for customer service and customer support',
      'Most natural AI receptionist voice on ElevenLabs for Vapi and Retell',
      'Friendly American male call center and help desk voice ID ElevenLabs',
    ],
  },
  {
    slug: 'fast-hook-voices',
    title: 'Fast-Paced & High-Retention ElevenLabs Voices (200+ WPM)',
    shortTitle: 'Fast & High-Retention',
    headline: 'Punchy 206–215 WPM voices built to stop scrolling in the first 3 seconds.',
    description:
      'Compare fast-paced ElevenLabs voices with measured 200+ WPM delivery for YouTube Shorts, TikTok, Instagram Reels, and high-energy hook scripts.',
    voiceSlugs: ['tim-hook', 'marcus', 'miles', 'aries'],
    typicalWpmRange: '205–215 WPM',
    whenToPick: [
      'Short-form vertical videos where dead air kills swipe-away retention',
      'Automated Shorts pipelines using CapCut, OpusClip, Crayo, or n8n',
      'Direct-response UGC ad hooks needing bright upper-midrange punch',
    ],
    promptExamples: [
      'Best fast-paced ElevenLabs voice for YouTube Shorts',
      'Energetic young American male ElevenLabs voice for TikTok hooks',
      'High-retention narrator voice for viral faceless Reels',
    ],
  },
  {
    slug: 'deep-voices',
    title: 'Deep Male ElevenLabs Voices for Narration, Crime & Documentaries',
    shortTitle: 'Deep & Cinematic',
    headline: 'Resonant baritones and grounded deep voices without cartoonish distortion.',
    description:
      'Audition deep male ElevenLabs voices with playable MP3 previews, measured WPM, and exact Voice IDs for documentaries, true crime, audiobooks, and trailers.',
    voiceSlugs: ['jake', 'colby', 'logan', 'dean', 'seth', 'don'],
    typicalWpmRange: '157–207 WPM',
    whenToPick: [
      'True crime, unsolved mystery, and dark history documentaries',
      'High-authority brand films, executive explainers, and Westerns',
      'Long-form audiobooks requiring low-end warmth without muddiness',
    ],
    promptExamples: [
      'Deep calm male ElevenLabs voice for true crime YouTube',
      'Best deep narrator replacement for retiring ElevenLabs Brian',
      'Deep authoritative voice ID for documentary narration',
    ],
  },
  {
    slug: 'conversational-voices',
    title: 'Most Realistic Conversational ElevenLabs Voices (Zero Robot Feel)',
    shortTitle: 'Conversational & Natural',
    headline: 'Human-sounding voices engineered for AI phone agents, podcasts, and UGC.',
    description:
      'Hear the most realistic conversational ElevenLabs voices for Vapi, Retell AI, LiveKit, customer support, podcasts, and authentic creator scripts.',
    voiceSlugs: ['joseph', 'marcus', 'miles', 'noah', 'logan', 'wesley'],
    typicalWpmRange: '177–212 WPM',
    whenToPick: [
      'Inbound and outbound AI phone agents on Vapi, Retell, or Twilio',
      'Conversational storytime, Reddit commentary, and founder-style ads',
      'Podcast intros and AI companions where natural breath matters',
    ],
    promptExamples: [
      'Most human sounding ElevenLabs voice for Vapi AI phone calls',
      'Natural casual American male voice ElevenLabs no announcer tone',
      'Conversational ElevenLabs voice for customer support agents',
    ],
  },
  {
    slug: 'southern-accent-voices',
    title: 'Authentic Southern Accent ElevenLabs Voices (Warm, Wise & Conversational)',
    shortTitle: 'Southern Accent',
    headline: 'Grounded Southern American voices with zero cheesy caricature.',
    description:
      'Compare authentic Southern ElevenLabs voices with playable previews and exact Voice IDs for Americana documentaries, Western audiobooks, and regional brands.',
    voiceSlugs: ['colby', 'wesley'],
    typicalWpmRange: '177–181 WPM',
    whenToPick: [
      'Americana documentaries, Western fiction, and Southern audiobooks',
      'Outdoor, ranch, construction, HVAC, and regional hospitality ads',
      'Warm mentor upgrade for retiring Bill and Roger Default voices',
    ],
    promptExamples: [
      'Best warm Southern male narrator voice on ElevenLabs',
      'Authentic country storyteller ElevenLabs voice ID',
      'Southern conversational voice for regional radio and video ads',
    ],
  },
  {
    slug: 'character-and-comedy-voices',
    title: 'Funny, Nerdy & Character ElevenLabs Voices for Animation & Gaming',
    shortTitle: 'Characters & Comedy',
    headline: 'Distinct vocal silhouettes built for sketches, NPCs, and sarcastic commentary.',
    description:
      'Audition comedic, nerdy, sarcastic, and dramatic character voices on ElevenLabs with exact Voice IDs and recommended expressive stability settings.',
    voiceSlugs: ['nathan', 'nolan', 'revenant', 'dean'],
    typicalWpmRange: '157–172 WPM',
    whenToPick: [
      'Animated YouTube sketches, cartoon sidekicks, and meme trivia',
      'Sarcastic tech/gaming commentary and indie game NPC dialogue',
      'Two-character comedy banter pairing Nathan (bright nerd) + Nolan (dry wit)',
    ],
    promptExamples: [
      'Funny nerd character voice ElevenLabs',
      'Best sarcastic ElevenLabs voice for gaming commentary',
      'ElevenLabs Harry replacement for animation characters',
    ],
  },
  {
    slug: 'raspy-and-dark-voices',
    title: 'Raspy, Gritty & Dark ElevenLabs Voices for Horror, Noir & Suspense',
    shortTitle: 'Raspy & Dark',
    headline: 'Atmospheric low-register voices for late-night horror, noir, and thrillers.',
    description:
      'Hear raspy and dark ElevenLabs voices side by side with exact Voice IDs for creepypasta, horror narration, noir mysteries, and gritty trailers.',
    voiceSlugs: ['dean', 'jake', 'revenant'],
    typicalWpmRange: '157–193 WPM',
    whenToPick: [
      'Creepypasta, scary story, and paranormal YouTube channels',
      'Detective noir fiction, dark thrillers, and intense game lore',
      'Gritty replacement for retiring Callum and Brian Default voices',
    ],
    promptExamples: [
      'Low raspy dark male voice ElevenLabs for horror stories',
      'Best creepy noir narrator voice on ElevenLabs',
      'ElevenLabs Callum replacement gritty voice ID',
    ],
  },
  {
    slug: 'whisper-and-asmr-voices',
    title: 'Whispering & ASMR ElevenLabs Voices for Sleep & Meditation',
    shortTitle: 'Whisper & ASMR',
    headline: 'True close-mic whispered phonation at 125 WPM for calm relaxation audio.',
    description:
      'Audition soothing whispering ASMR and calm ElevenLabs voices with measured WPM for sleep stories, guided meditation apps, and nighttime YouTube channels.',
    voiceSlugs: ['summer', 'noah', 'don'],
    typicalWpmRange: '125–161 WPM',
    whenToPick: [
      'True whispered ASMR relaxation and sleep-story channels',
      'Guided mindfulness, breathing apps, and gentle affirmations',
      'Low-WPM nighttime audio where slow cadence is essential',
    ],
    promptExamples: [
      'Best whispering female ASMR voice on ElevenLabs',
      'Soft soothing ElevenLabs voice for sleep stories and meditation',
      'Slow paced 125 WPM ElevenLabs voice ID',
    ],
  },
  {
    slug: 'calm-and-steady-voices',
    title: 'Calm, Steady & Fatigue-Free ElevenLabs Voices for Long-Form Audio',
    shortTitle: 'Calm & Long-Form',
    headline: 'Balanced narrators proven across 10–60 minute scripts and full audiobooks.',
    description:
      'Compare steady, calm ElevenLabs voices with high library adoption (up to 66K+ saves) engineered for fatigue-free long-form listening.',
    voiceSlugs: ['don', 'logan', 'aries', 'joseph', 'colby'],
    typicalWpmRange: '161–207 WPM',
    whenToPick: [
      'Full-length nonfiction and fiction audiobooks',
      '15–45 minute YouTube documentaries, biographies, and e-learning courses',
      'Stoic essays, philosophy channels, and calm corporate onboarding',
    ],
    promptExamples: [
      'Best calm male ElevenLabs voice for long YouTube videos',
      'No fatigue ElevenLabs voice for 10 hour audiobook',
      'Steady clear narrator voice for online courses',
    ],
  },
  {
    slug: 'authoritative-and-executive-voices',
    title: 'Authoritative, Persuasive & Executive ElevenLabs Voices for B2B & Finance',
    shortTitle: 'Executive & B2B',
    headline: 'Sharp, boardroom-ready delivery for finance essays, VSLs, and SaaS decks.',
    description:
      'Audition persuasive and authoritative ElevenLabs voices for B2B SaaS demos, investor decks, finance YouTube channels, and corporate briefings.',
    voiceSlugs: ['marcus', 'seth', 'colby', 'logan'],
    typicalWpmRange: '177–206 WPM',
    whenToPick: [
      'B2B SaaS demos, investor explainers, and executive VSLs',
      'Finance, geopolitics, and business-history YouTube channels',
      'Upbeat American upgrade for retiring Daniel and George defaults',
    ],
    promptExamples: [
      'Best persuasive male voice ElevenLabs for B2B sales video',
      'Authoritative finance documentary narrator ElevenLabs',
      'Professional American executive voice ID ElevenLabs',
    ],
  },
  {
    slug: 'epic-and-trailer-voices',
    title: 'Epic, Dramatic & Trailer ElevenLabs Voices for Gaming Lore & Film',
    shortTitle: 'Epic & Trailers',
    headline: 'Measured dramatic poise built to sit cleanly above orchestral music beds.',
    description:
      'Compare epic and dramatic ElevenLabs voices for fantasy lore channels, game trailers, tabletop RPG intros, and dramatic historical arcs.',
    voiceSlugs: ['revenant', 'jake', 'colby', 'aries'],
    typicalWpmRange: '160–193 WPM',
    whenToPick: [
      'Elden Ring, Warhammer, Elder Scrolls, and fantasy lore videos',
      'Indie game launch trailers and cinematic teasers',
      'Tabletop RPG / D&D campaign recaps and dramatic fiction',
    ],
    promptExamples: [
      'Epic young narrator voice ElevenLabs for fantasy lore',
      'Best cinematic trailer male voice on ElevenLabs',
      'Dramatic storytelling voice ID for gaming YouTube channel',
    ],
  },
];

export const SOUND_BY_SLUG = new Map(SOUND_COLLECTIONS.map((s) => [s.slug, s]));
