export interface VoiceProfile {
  slug: string;
  shortName: string;
  fullName: string;
  voiceId: string;
  shareUrl: string;
  previewAudio: string;
  previewDurationSec: number;
  previewTranscript: string;
  measuredWpm: number;
  qualityTier: 'HQ' | 'Pro';
  accent: string;
  gender: 'male' | 'female';
  age: 'young' | 'middle_aged';
  primaryUseCase: string;
  styleTags: string[];
  categories: string[];
  addsCount: number;
  chars1y: number;
  noticePeriodDays: number;
  headline: string;
  editorialSummary: string;
  vocalNotes: string;
  bestFor: string[];
  skipFor: string[];
  recommendedSettings: {
    model: string;
    stability: number;
    similarityBoost: number;
    style: number;
    speed: number;
  };
  /** Internal editorial ordering weight (higher surfaces first in relevant matches; never rendered publicly). */
  catalogRank: number;
  featured: boolean;
}

export const VOICES: VoiceProfile[] = [
  {
    slug: 'tim-hook',
    shortName: 'Tim Hook',
    fullName: 'Tim Hook (Storytelling) - Viral Voice Actor for YouTube Shorts Content Creator Clone',
    voiceId: 'apOzcbHULxCnvWfHPd41',
    shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=apOzcbHULxCnvWfHPd41',
    previewAudio: '/audio/voices/apOzcbHULxCnvWfHPd41.mp3',
    previewDurationSec: 6.69,
    previewTranscript:
      "I'm Tim, a virally proven content creator's clone voice, now used by over 100 channels worldwide and used by over 50 book authors.",
    measuredWpm: 215,
    qualityTier: 'HQ',
    accent: 'American',
    gender: 'male',
    age: 'young',
    primaryUseCase: 'YouTube Shorts, Reels & Fast-Paced Storytelling',
    styleTags: ['excited', 'punchy', 'hook-first', 'bright', 'creator'],
    categories: ['shorts', 'social', 'explainers', 'storytelling'],
    addsCount: 4482,
    chars1y: 19_505_835,
    noticePeriodDays: 730,
    headline: 'High-retention young American creator voice built for 3-second Shorts hooks',
    editorialSummary:
      'Crisp, forward-leaning delivery at 215 WPM with clean consonant attack that cuts through mobile phone speakers and background music beds.',
    vocalNotes:
      'Bright tenor-baritone register with natural upward emphasis on hook words. Holds cadence tightly without trailing off at sentence ends, minimizing manual edit cuts in CapCut or Premiere.',
    bestFor: [
      'YouTube Shorts, TikTok, and Instagram Reels story hooks',
      'Fast-paced faceless explainers and surprising-fact channels',
      'Creator ad reads and SaaS feature launch clips',
      'Serialized short-form mystery or entertainment recaps',
    ],
    skipFor: [
      'Slow bedtime stories, meditation, or calm ASMR',
      'Somber true-crime documentaries needing heavy bass gravitas',
      'Formal enterprise legal or compliance training',
    ],
    recommendedSettings: {
      model: 'eleven_v4',
      stability: 0.42,
      similarityBoost: 0.8,
      style: 0.35,
      speed: 1.04,
    },
    catalogRank: 100,
    featured: true,
  },
  {
    slug: 'marcus',
    shortName: 'Marcus',
    fullName: 'Marcus - Young American Male',
    voiceId: 'egdQA558M1sKeWXK6DIf',
    shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=egdQA558M1sKeWXK6DIf',
    previewAudio: '/audio/voices/egdQA558M1sKeWXK6DIf.mp3',
    previewDurationSec: 4.36,
    previewTranscript:
      'The greatest enemy of progress is not failure but the comfort of staying the same.',
    measuredWpm: 206,
    qualityTier: 'HQ',
    accent: 'American',
    gender: 'male',
    age: 'young',
    primaryUseCase: 'Daily Explainers, Tech/News Narration & Commercials',
    styleTags: ['upbeat', 'clear', 'articulate', 'motivational', 'versatile'],
    categories: ['explainers', 'commercial', 'agents', 'storytelling', 'shorts'],
    addsCount: 5153,
    chars1y: 18_616_091,
    noticePeriodDays: 730,
    headline: 'Versatile, upbeat American narrator for explainers, news, and product demos',
    editorialSummary:
      'Studio-clean young American male with crisp diction and energetic forward momentum at 206 WPM. Easily bridges YouTube explainers, commercials, and friendly voice assistants.',
    vocalNotes:
      'Clean mid-range projection with zero harsh sibilance. Strikes a rare middle ground: warmer than a robotic news anchor, more polished than casual chat.',
    bestFor: [
      'Daily tech, finance, and business YouTube explainers',
      'SaaS product walkthroughs, onboarding videos, and ad spots',
      'Motivational clips and upbeat news summaries',
      'Drop-in American upgrade for retiring Liam, Will, Eric, and Chris defaults',
    ],
    skipFor: [
      'Gritty horror, dark noir, or gravelly villain roles',
      'Heavy regional dialects or character comedy',
    ],
    recommendedSettings: {
      model: 'eleven_v4',
      stability: 0.5,
      similarityBoost: 0.78,
      style: 0.25,
      speed: 1.0,
    },
    catalogRank: 98,
    featured: true,
  },
  {
    slug: 'nathan',
    shortName: 'Nathan',
    fullName: 'Nathan - High-Pitched Nerd',
    voiceId: 'g2W4HAjKvdW93AmsjsOx',
    shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=g2W4HAjKvdW93AmsjsOx',
    previewAudio: '/audio/voices/g2W4HAjKvdW93AmsjsOx.mp3',
    previewDurationSec: 5.69,
    previewTranscript:
      'Fun fact: did you know that sound travels four times faster through water? Pretty crazy, right?',
    measuredWpm: 169,
    qualityTier: 'Pro',
    accent: 'American',
    gender: 'male',
    age: 'young',
    primaryUseCase: 'Comedy Animation, Gaming Characters & Quirky Trivia',
    styleTags: ['nerdy', 'comedic', 'animated', 'expressive', 'character'],
    categories: ['characters', 'gaming', 'shorts'],
    addsCount: 6730,
    chars1y: 9_838_822,
    noticePeriodDays: 730,
    headline: 'Distinctive comedic nerd character built for animation, gaming, and trivia',
    editorialSummary:
      'Instantly recognizable high-pitched comedic character voice at 169 WPM with crisp comedic timing and animated inflection that never muddies words.',
    vocalNotes:
      'Bright nasal-forward character timbre with natural question-mark inflections and playful pauses. Stands out immediately in multi-character skits alongside deeper narrators.',
    bestFor: [
      'Animated YouTube sketches, cartoon sidekicks, and meme explainers',
      'Gaming NPCs, indie game dialogue, and comedy commentary',
      'Quirky "fun fact" and science trivia Shorts',
    ],
    skipFor: [
      'Serious corporate voiceovers, finance briefings, or luxury ads',
      'Customer support phone agents or somber documentaries',
    ],
    recommendedSettings: {
      model: 'eleven_v4',
      stability: 0.35,
      similarityBoost: 0.85,
      style: 0.45,
      speed: 1.02,
    },
    catalogRank: 95,
    featured: true,
  },
  {
    slug: 'colby',
    shortName: 'Colby',
    fullName: 'Colby - Southern, Wise, Intelligent',
    voiceId: 'XXxEgZQUteXm4aqJs5PQ',
    shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=XXxEgZQUteXm4aqJs5PQ',
    previewAudio: '/audio/voices/XXxEgZQUteXm4aqJs5PQ.mp3',
    previewDurationSec: 6.11,
    previewTranscript:
      'After thousands of stories told, my voice holds the warmth of a fire and the wisdom of time.',
    measuredWpm: 177,
    qualityTier: 'Pro',
    accent: 'American Southern',
    gender: 'male',
    age: 'young',
    primaryUseCase: 'Warm Southern Storytelling, History & Mentor Narration',
    styleTags: ['southern', 'warm', 'wise', 'grounded', 'storyteller'],
    categories: ['southern', 'storytelling', 'audiobooks', 'documentary'],
    addsCount: 941,
    chars1y: 1_000_511,
    noticePeriodDays: 730,
    headline: 'Warm, grounded Southern narrator with fireside storytelling authority',
    editorialSummary:
      'Unrushed, resonant Southern American storyteller at 177 WPM — authentic warmth without caricature, built for Americana documentaries, Western fiction, and mentor narration.',
    vocalNotes:
      'Smooth lower-mid warmth with subtle Southern vowels and natural phrasing pauses. Delivers wisdom and sincerity cleanly over acoustic or documentary scores.',
    bestFor: [
      'Americana documentaries, ranch/outdoor brands, and regional history',
      'Southern fiction, Westerns, and character-driven audiobooks',
      'Warm mentor upgrade for retiring Bill and Roger default voices',
    ],
    skipFor: [
      'Hyper-fast hype TikTok edits or sarcastic comedy skits',
      'Neutral international SaaS IVR systems',
    ],
    recommendedSettings: {
      model: 'eleven_v4',
      stability: 0.55,
      similarityBoost: 0.82,
      style: 0.25,
      speed: 0.97,
    },
    catalogRank: 94,
    featured: true,
  },
  {
    slug: 'joseph',
    shortName: 'Joseph',
    fullName: 'Joseph - Customer Support Agent',
    voiceId: '8fcyCHOzlKDlxh1InJSf',
    shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=8fcyCHOzlKDlxh1InJSf',
    previewAudio: '/audio/voices/8fcyCHOzlKDlxh1InJSf.mp3',
    previewDurationSec: 6.77,
    previewTranscript:
      "I'm the go-to support voice trusted by countless brands to deliver clarity, confidence, and care in every customer interaction.",
    measuredWpm: 177,
    qualityTier: 'HQ',
    accent: 'American',
    gender: 'male',
    age: 'young',
    primaryUseCase: 'Customer Service, Customer Support & AI Voice Agents (Vapi / Retell / 11Labs)',
    styleTags: ['customer-service', 'customer-support', 'receptionist', 'call-center', 'conversational', 'clear', 'trustworthy'],
    categories: ['agents', 'customer-service', 'explainers', 'commercial'],
    addsCount: 19379,
    chars1y: 415_115_976,
    noticePeriodDays: 730,
    headline: '#1 production-proven customer service & support AI voice (415M+ annual chars)',
    editorialSummary:
      'Battle-tested across 415M+ yearly characters and 19.3K+ libraries. Joseph is purpose-built for customer service, customer support desks, AI receptionists, and call-center IVR — staying calm, empathetic, and crystal-clear over 8kHz telephony and Flash v2.5 low-latency streams.',
    vocalNotes:
      'Balanced, reassuring American baritone with zero theatrical exaggeration. Phone numbers, order confirmations, billing clarifications, and appointment times come through cleanly on cellular audio.',
    bestFor: [
      'Customer service & customer support AI voice agents (inbound & help desk)',
      'Vapi AI, Retell AI, ElevenLabs Conversational AI, LiveKit, Pipecat, GoHighLevel & Twilio receptionists',
      'Automated call centers, order tracking IVR, and appointment booking bots',
      'SaaS customer onboarding walkthroughs and support center tutorials',
    ],
    skipFor: [
      'High-drama movie trailers or hyper-energetic meme Shorts',
      'Cartoon character voices or fantasy lore',
    ],
    recommendedSettings: {
      model: 'eleven_flash_v2_5',
      stability: 0.58,
      similarityBoost: 0.78,
      style: 0.15,
      speed: 1.0,
    },
    catalogRank: 90,
    featured: true,
  },
  {
    slug: 'jake',
    shortName: 'Jake',
    fullName: 'Jake – Deep, Smooth, Dramatic',
    voiceId: 'ev2kMR9ZJZZsemuogS5u',
    shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=ev2kMR9ZJZZsemuogS5u',
    previewAudio: '/audio/voices/ev2kMR9ZJZZsemuogS5u.mp3',
    previewDurationSec: 5.28,
    previewTranscript:
      "The silence in the room wasn't empty. It carried the weight of everything that had gone unsaid.",
    measuredWpm: 193,
    qualityTier: 'HQ',
    accent: 'American',
    gender: 'male',
    age: 'middle_aged',
    primaryUseCase: 'Dark Narration, True Crime, Mystery & Thriller Audiobooks',
    styleTags: ['deep', 'smooth', 'dramatic', 'dark', 'cinematic'],
    categories: ['dark', 'audiobooks', 'documentary', 'storytelling'],
    addsCount: 25231,
    chars1y: 80_218_843,
    noticePeriodDays: 730,
    headline: 'Deep, velvet-smooth baritone for true crime, thrillers, and dark documentaries',
    editorialSummary:
      'Trusted by 25.2K+ creators with 80M+ annual characters. Controlled, resonant baritone that delivers suspense without cartoonish growling.',
    vocalNotes:
      'Rich chest resonance with poised dramatic pauses. Holds listener focus across 40-minute documentary scripts and full-length thrillers — a natural paid upgrade for retiring Brian and George.',
    bestFor: [
      'True crime, unsolved mysteries, and dark history YouTube documentaries',
      'Thriller, noir, and suspense audiobooks',
      'Cinematic game trailers and dramatic brand films',
    ],
    skipFor: [
      'Cheerful kids content, comedy skits, or breezy lifestyle vlogs',
      'Friendly retail customer support bots',
    ],
    recommendedSettings: {
      model: 'eleven_v4',
      stability: 0.55,
      similarityBoost: 0.82,
      style: 0.3,
      speed: 0.96,
    },
    catalogRank: 88,
    featured: true,
  },
  {
    slug: 'don',
    shortName: 'Don',
    fullName: 'Don - Social Media and Audiobook Voice',
    voiceId: '8IbUB2LiiCZ85IJAHNnZ',
    shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=8IbUB2LiiCZ85IJAHNnZ',
    previewAudio: '/audio/voices/8IbUB2LiiCZ85IJAHNnZ.mp3',
    previewDurationSec: 8.18,
    previewTranscript:
      'With thousands of stories told, my voice is the ultimate narrator for documentaries, audiobooks, and across social media. Want to work together?',
    measuredWpm: 161,
    qualityTier: 'HQ',
    accent: 'American',
    gender: 'male',
    age: 'young',
    primaryUseCase: 'Long-Form Audiobooks, Documentaries & Serialized Social Stories',
    styleTags: ['narrator', 'steady', 'warm', 'versatile', 'audiobook'],
    categories: ['audiobooks', 'storytelling', 'documentary', 'social'],
    addsCount: 66217,
    chars1y: 125_373_847,
    noticePeriodDays: 730,
    headline: 'Most-added studio narrator (66K+ libraries) for audiobooks and YouTube stories',
    editorialSummary:
      'Over 66,000 library saves and 125M+ yearly characters. Measured 161 WPM cadence engineered for fatigue-free long-form listening across chapters and mini-docs.',
    vocalNotes:
      'Even, grounded American delivery with zero listener fatigue over multi-hour renders. Slightly slower and steadier than Tim Hook, making it ideal for 10–60 minute formats.',
    bestFor: [
      'Full-length nonfiction and fiction audiobooks',
      '10–30 minute faceless documentary and biography channels',
      'Serialized social storytelling with calm pacing',
    ],
    skipFor: [
      'Manic 15-second meme edits or exaggerated cartoon characters',
    ],
    recommendedSettings: {
      model: 'eleven_v4',
      stability: 0.55,
      similarityBoost: 0.8,
      style: 0.2,
      speed: 1.0,
    },
    catalogRank: 86,
    featured: true,
  },
  {
    slug: 'miles',
    shortName: 'Miles',
    fullName: 'Miles - Confident, Upbeat and Smooth',
    voiceId: 'vSjOBQp24DUB2COr2xI9',
    shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=vSjOBQp24DUB2COr2xI9',
    previewAudio: '/audio/voices/vSjOBQp24DUB2COr2xI9.mp3',
    previewDurationSec: 6.22,
    previewTranscript:
      "Things move fast these days, and sometimes it's nice to just slow down for a second and talk like real people do.",
    measuredWpm: 212,
    qualityTier: 'HQ',
    accent: 'American',
    gender: 'male',
    age: 'young',
    primaryUseCase: 'Conversational Storytime, UGC Ads & Natural Social Video',
    styleTags: ['confident', 'upbeat', 'smooth', 'conversational', 'relatable'],
    categories: ['shorts', 'social', 'storytelling', 'commercial'],
    addsCount: 13311,
    chars1y: 24_821_316,
    noticePeriodDays: 730,
    headline: 'Smooth, conversational young American voice that sounds like a real creator',
    editorialSummary:
      'Natural 212 WPM delivery stripped of cheesy "radio announcer" stiffness. Pairs effortlessly with storytime Shorts, creator commentary, and founder-style UGC ads.',
    vocalNotes:
      'Relaxed yet articulate inflection — feels like a sharp friend talking across a coffee table. Less hype than Tim Hook, more conversational than Don.',
    bestFor: [
      'Creator commentary, Reddit/storytime videos, and lifestyle Shorts',
      'Founder-style UGC ads and modern startup explainers',
      'Podcast intros and conversational newsletters',
    ],
    skipFor: [
      'Heavy gothic horror, medieval epic trailers, or formal legal notices',
    ],
    recommendedSettings: {
      model: 'eleven_v4',
      stability: 0.45,
      similarityBoost: 0.8,
      style: 0.28,
      speed: 1.0,
    },
    catalogRank: 85,
    featured: true,
  },
  {
    slug: 'logan',
    shortName: 'Logan',
    fullName: 'Logan - Genuine, Steady, and Deep',
    voiceId: 'jD4PjnscE4XmlzgsuqY0',
    shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=jD4PjnscE4XmlzgsuqY0',
    previewAudio: '/audio/voices/jD4PjnscE4XmlzgsuqY0.mp3',
    previewDurationSec: 6.09,
    previewTranscript:
      "I've guided a lot of people through a lot of words, but every new listener still feels like a fresh start.",
    measuredWpm: 207,
    qualityTier: 'HQ',
    accent: 'American',
    gender: 'male',
    age: 'young',
    primaryUseCase: 'Product Walkthroughs, Onboarding & Sincere Storytelling',
    styleTags: ['genuine', 'steady', 'deep', 'warm', 'approachable'],
    categories: ['explainers', 'agents', 'storytelling', 'audiobooks'],
    addsCount: 48264,
    chars1y: 81_525_171,
    noticePeriodDays: 730,
    headline: 'Warm, deep baritone (48K+ libraries) for sincere narration and onboarding',
    editorialSummary:
      'One of the highest-saved HQ voices in the catalog (48.2K+ adds, 81.5M+ yearly chars). Genuine, approachable low-mid register that builds immediate trust.',
    vocalNotes:
      'Natural warmth without sounding overly dark. Sits cleanly between Joseph (phone support) and Jake (dark suspense) — ideal for educational apps and sincere brand storytelling.',
    bestFor: [
      'Educational courses, guided app onboarding, and explainer series',
      'Warm nonfiction audiobooks and biographical essays',
      'Friendly voice assistants needing a deeper register than Joseph',
    ],
    skipFor: [
      'High-pitched comedy or aggressive hype trailers',
    ],
    recommendedSettings: {
      model: 'eleven_v4',
      stability: 0.52,
      similarityBoost: 0.8,
      style: 0.2,
      speed: 0.99,
    },
    catalogRank: 82,
    featured: false,
  },
  {
    slug: 'nolan',
    shortName: 'Nolan',
    fullName: 'Nolan – Nerdy, Energetic, Comedy',
    voiceId: 'R9EZoy8pXSL8Yh4yxiew',
    shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=R9EZoy8pXSL8Yh4yxiew',
    previewAudio: '/audio/voices/R9EZoy8pXSL8Yh4yxiew.mp3',
    previewDurationSec: 6.64,
    previewTranscript:
      "Okay, so technically this isn't rocket science, but if it were, we'd probably still overcomplicate it just for fun.",
    measuredWpm: 172,
    qualityTier: 'HQ',
    accent: 'American',
    gender: 'male',
    age: 'middle_aged',
    primaryUseCase: 'Sarcastic Comedy, Tech Satire & Witty Gaming Commentary',
    styleTags: ['witty', 'sarcastic', 'nerdy', 'energetic', 'comedy'],
    categories: ['characters', 'gaming', 'explainers', 'shorts'],
    addsCount: 13893,
    chars1y: 31_080_080,
    noticePeriodDays: 730,
    headline: 'Sharp, deadpan-witty HQ comedy voice for tech satire and gaming channels',
    editorialSummary:
      '13.8K+ adds and 31M+ yearly characters. Drier and slightly lower-pitched than Nathan — nails self-aware tech commentary, sarcastic gaming scripts, and comedic video essays.',
    vocalNotes:
      'Crisp comedic beats and dry emphasis ("technically..."). Pair with Nathan for two-character comedy banters.',
    bestFor: [
      'Sarcastic tech/coding video essays and satire explainers',
      'Gaming reviews, comedic recaps, and animated sitcom characters',
      'Playful developer tool launch videos',
    ],
    skipFor: [
      'Solemn memorials, meditation apps, or serious true crime',
    ],
    recommendedSettings: {
      model: 'eleven_v4',
      stability: 0.4,
      similarityBoost: 0.82,
      style: 0.35,
      speed: 1.0,
    },
    catalogRank: 80,
    featured: false,
  },
  {
    slug: 'revenant',
    shortName: 'Revenant',
    fullName: 'Revenant - Young Epic Narrator',
    voiceId: 'b3tuFWghbXYRa9Cs9MJf',
    shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=b3tuFWghbXYRa9Cs9MJf',
    previewAudio: '/audio/voices/b3tuFWghbXYRa9Cs9MJf.mp3',
    previewDurationSec: 8.25,
    previewTranscript:
      'With over 5 million stories told, my voice has become a familiar presence, ready to lead you through every twist and turn.',
    measuredWpm: 160,
    qualityTier: 'Pro',
    accent: 'American',
    gender: 'male',
    age: 'young',
    primaryUseCase: 'Fantasy Lore, Game Trailers & Epic Storytelling',
    styleTags: ['epic', 'dramatic', 'measured', 'fantasy', 'lore'],
    categories: ['gaming', 'dark', 'storytelling', 'audiobooks'],
    addsCount: 15060,
    chars1y: 24_904_755,
    noticePeriodDays: 730,
    headline: 'Measured, dramatic storyteller (15K+ libraries) for fantasy lore and trailers',
    editorialSummary:
      'Deliberate 160 WPM pacing with atmospheric poise. Built for RPG world-building, fantasy audiobooks, and dramatic story arcs.',
    vocalNotes:
      'Controlled tension and deliberate clause breaks ("every twist... and turn") that give orchestral scores room to breathe.',
    bestFor: [
      'Fantasy, sci-fi, and Elden Ring / Warhammer-style gaming lore channels',
      'Dramatic trailers, tabletop RPG campaign intros, and audiobooks',
      'Suspenseful serialized fiction',
    ],
    skipFor: [
      'Casual everyday phone support or fast comedic Shorts',
    ],
    recommendedSettings: {
      model: 'eleven_v4',
      stability: 0.52,
      similarityBoost: 0.8,
      style: 0.32,
      speed: 0.96,
    },
    catalogRank: 78,
    featured: false,
  },
  {
    slug: 'dean',
    shortName: 'Dean',
    fullName: 'Dean – Low, Raspy, Dark',
    voiceId: '5OIl3MClvHTQsNIdLybn',
    shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=5OIl3MClvHTQsNIdLybn',
    previewAudio: '/audio/voices/5OIl3MClvHTQsNIdLybn.mp3',
    previewDurationSec: 6.5,
    previewTranscript:
      "With hundreds of stories told, I've guided listeners through mystery, meaning, and moments that keep people listening.",
    measuredWpm: 157,
    qualityTier: 'Pro',
    accent: 'American',
    gender: 'male',
    age: 'middle_aged',
    primaryUseCase: 'Horror, Noir Mystery & Gritty Dark Narration',
    styleTags: ['low', 'raspy', 'dark', 'gritty', 'suspense'],
    categories: ['dark', 'audiobooks', 'documentary'],
    addsCount: 7183,
    chars1y: 13_759_533,
    noticePeriodDays: 730,
    headline: 'Slow, raspy low baritone (157 WPM) built for horror, noir, and mystery',
    editorialSummary:
      'Grittier and slower than Jake — brings natural gravelly texture at 157 WPM for late-night horror, creepy pasta, and detective noir.',
    vocalNotes:
      'Distinct low vocal grit that evokes smoky mystery narration without losing intelligibility on quiet lines.',
    bestFor: [
      'Horror narration, creepypasta, and eerie late-night mystery channels',
      'Detective noir fiction and gritty character monologues',
      'Gritty upgrade option for retiring Callum or Brian defaults',
    ],
    skipFor: [
      'Bright consumer ads, corporate onboarding, or cheerful explainers',
    ],
    recommendedSettings: {
      model: 'eleven_v4',
      stability: 0.58,
      similarityBoost: 0.82,
      style: 0.28,
      speed: 0.95,
    },
    catalogRank: 76,
    featured: false,
  },
  {
    slug: 'wesley',
    shortName: 'Wesley',
    fullName: 'Wesley – Southern, Warm, Conversational',
    voiceId: 'L7tnZ2Iaul3XxXEBVYoz',
    shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=L7tnZ2Iaul3XxXEBVYoz',
    previewAudio: '/audio/voices/L7tnZ2Iaul3XxXEBVYoz.mp3',
    previewDurationSec: 5.98,
    previewTranscript:
      "The best stories don't rush you, but they unfold steady, one piece at a time until everything fits.",
    measuredWpm: 181,
    qualityTier: 'HQ',
    accent: 'American Southern',
    gender: 'male',
    age: 'young',
    primaryUseCase: 'Conversational Southern Storytelling & Regional Brands',
    styleTags: ['southern', 'warm', 'conversational', 'friendly', 'relaxed'],
    categories: ['southern', 'storytelling', 'commercial', 'audiobooks'],
    addsCount: 4733,
    chars1y: 13_080_132,
    noticePeriodDays: 730,
    headline: 'HQ conversational Southern storyteller with authentic porch-talk ease',
    editorialSummary:
      'Lighter and more conversational than Colby while preserving authentic Southern warmth at 181 WPM. Ideal for regional commercials, hospitality, and friendly story channels.',
    vocalNotes:
      'Easygoing, natural rhythm with genuine Southern cadence and clean HQ acoustics.',
    bestFor: [
      'Regional home-services, outdoors, and hospitality ads',
      'Friendly Southern fiction and conversational story channels',
      'Country/Americana documentary voiceovers',
    ],
    skipFor: [
      'Neutral global tech IVR or dark sci-fi narration',
    ],
    recommendedSettings: {
      model: 'eleven_v4',
      stability: 0.5,
      similarityBoost: 0.8,
      style: 0.25,
      speed: 0.99,
    },
    catalogRank: 74,
    featured: false,
  },
  {
    slug: 'noah',
    shortName: 'Noah',
    fullName: 'Noah - Relaxed, Natural and Clear',
    voiceId: 'eZm9vdjYgL9PZKtf7XMM',
    shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=eZm9vdjYgL9PZKtf7XMM',
    previewAudio: '/audio/voices/eZm9vdjYgL9PZKtf7XMM.mp3',
    previewDurationSec: 6.77,
    previewTranscript:
      "All right, let's just talk for a minute. Uh, nothing crazy, just a chill, honest conversation about whatever's on your mind.",
    measuredWpm: 186,
    qualityTier: 'HQ',
    accent: 'American',
    gender: 'male',
    age: 'young',
    primaryUseCase: 'Ultra-Natural Podcasts, AI Companions & Honest Commentary',
    styleTags: ['relaxed', 'natural', 'casual', 'human', 'unscripted'],
    categories: ['agents', 'social', 'storytelling'],
    addsCount: 4910,
    chars1y: 11_413_452,
    noticePeriodDays: 730,
    headline: 'Hyper-human, relaxed American male with natural conversational breath',
    editorialSummary:
      'Captures unscripted human cadence — natural breath intakes, relaxed phrasing, zero "AI announcer" sheen. Built for conversational agents, podcasts, and authentic commentary.',
    vocalNotes:
      'Sounds unmistakably like someone speaking into a podcast mic rather than reading a teleprompter.',
    bestFor: [
      'Conversational AI companions and casual voice agents',
      'Chill podcast-style commentary and personal essays',
      'Authentic, non-salesy creator brand reads',
    ],
    skipFor: [
      'High-energy hype ads or formal corporate press releases',
    ],
    recommendedSettings: {
      model: 'eleven_v4',
      stability: 0.42,
      similarityBoost: 0.78,
      style: 0.2,
      speed: 1.0,
    },
    catalogRank: 72,
    featured: false,
  },
  {
    slug: 'aries',
    shortName: 'Aries',
    fullName: 'Aries - Clear, Youthful, and Calm',
    voiceId: 'CJgwg9MvsyDQ2txugmDS',
    shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=CJgwg9MvsyDQ2txugmDS',
    previewAudio: '/audio/voices/CJgwg9MvsyDQ2txugmDS.mp3',
    previewDurationSec: 6.69,
    previewTranscript:
      "True strength isn't shown by how loud you speak, but by how steady you stand when everything around you tries to shake your ground.",
    measuredWpm: 215,
    qualityTier: 'HQ',
    accent: 'American',
    gender: 'male',
    age: 'young',
    primaryUseCase: 'Stoic Essays, Educational Explainers & Inspiring Narration',
    styleTags: ['clear', 'calm', 'youthful', 'steady', 'inspirational'],
    categories: ['explainers', 'storytelling', 'documentary'],
    addsCount: 4218,
    chars1y: 24_907_887,
    noticePeriodDays: 730,
    headline: 'Steady, composed HQ narrator (24.9M chars/yr) for philosophy and education',
    editorialSummary:
      'Poised, crisp young American male with steady emotional control. Excels on stoic philosophy, self-improvement essays, and structured e-learning courses.',
    vocalNotes:
      'Clean articulation with calm authority — avoids shouty hype while keeping brisk, engaging flow.',
    bestFor: [
      'Philosophy, stoicism, and thoughtful self-improvement YouTube essays',
      'E-learning lessons and structured educational modules',
      'Calm motivational reels with ambient piano beds',
    ],
    skipFor: [
      'Slapstick comedy or heavy gritty horror',
    ],
    recommendedSettings: {
      model: 'eleven_v4',
      stability: 0.55,
      similarityBoost: 0.8,
      style: 0.22,
      speed: 0.98,
    },
    catalogRank: 68,
    featured: false,
  },
  {
    slug: 'seth',
    shortName: 'Seth',
    fullName: 'Seth – Deep, Sharp & Persuasive',
    voiceId: 'vubqaTMOTgKEEb0c70n1',
    shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=vubqaTMOTgKEEb0c70n1',
    previewAudio: '/audio/voices/vubqaTMOTgKEEb0c70n1.mp3',
    previewDurationSec: 6.09,
    previewTranscript:
      "If confidence doesn't need volume to be felt, what does that say about the way influence actually works?",
    measuredWpm: 177,
    qualityTier: 'HQ',
    accent: 'American',
    gender: 'male',
    age: 'middle_aged',
    primaryUseCase: 'B2B Sales, Executive Briefings & Business Documentaries',
    styleTags: ['deep', 'sharp', 'persuasive', 'executive', 'authoritative'],
    categories: ['commercial', 'documentary', 'explainers'],
    addsCount: 1561,
    chars1y: 2_999_926,
    noticePeriodDays: 730,
    headline: 'Sharp, executive baritone for B2B pitches, finance essays, and documentaries',
    editorialSummary:
      'Composed, persuasive middle-aged American male at 177 WPM. Built for high-trust boardroom explainers, finance documentaries, and luxury brand reads.',
    vocalNotes:
      'Surgical consonant precision paired with low vocal weight — commands attention without raising volume.',
    bestFor: [
      'B2B SaaS executive decks, VSLs, and investor explainers',
      'Finance, geopolitics, and business-history YouTube documentaries',
      'Authoritative training and compliance narration',
    ],
    skipFor: [
      'Youthful TikTok slang or playful cartoon voices',
    ],
    recommendedSettings: {
      model: 'eleven_v4',
      stability: 0.58,
      similarityBoost: 0.82,
      style: 0.2,
      speed: 0.98,
    },
    catalogRank: 64,
    featured: false,
  },
  {
    slug: 'summer',
    shortName: 'Summer',
    fullName: 'Summer - Pro Whispering ASMR',
    voiceId: 'AKwz5NMYNqYa2epAwn6M',
    shareUrl: 'https://elevenlabs.io/app/voice-library?voiceId=AKwz5NMYNqYa2epAwn6M',
    previewAudio: '/audio/voices/AKwz5NMYNqYa2epAwn6M.mp3',
    previewDurationSec: 10.06,
    previewTranscript:
      'My only wish is for you to feel comfort and for all of your stress to blow away with the wind.',
    measuredWpm: 125,
    qualityTier: 'Pro',
    accent: 'American',
    gender: 'female',
    age: 'young',
    primaryUseCase: 'ASMR, Sleep Stories & Guided Meditation',
    styleTags: ['whisper', 'asmr', 'soothing', 'calm', 'intimate'],
    categories: ['asmr', 'storytelling'],
    addsCount: 1725,
    chars1y: 1_032_756,
    noticePeriodDays: 730,
    headline: 'Close-mic female ASMR whisper voice (125 WPM) for sleep and relaxation',
    editorialSummary:
      'Genuine intimate whisper register at 125 WPM — unhurried breaths and soft consonants tailored for sleep stories, mindfulness apps, and ASMR channels.',
    vocalNotes:
      'True whispered phonation rather than just quiet speaking. Keeps gentle, even proximity without sharp mouth clicks.',
    bestFor: [
      'Sleep stories, bedtime podcasts, and guided meditation apps',
      'ASMR relaxation channels and calming affirmation videos',
      'Soft atmospheric intros or gentle inner-monologue scenes',
    ],
    skipFor: [
      'Phone support agents, loud ads, or fast-paced explainers',
    ],
    recommendedSettings: {
      model: 'eleven_v4',
      stability: 0.65,
      similarityBoost: 0.85,
      style: 0.15,
      speed: 0.92,
    },
    catalogRank: 60,
    featured: false,
  },
];

export const VOICE_BY_SLUG = new Map(VOICES.map((v) => [v.slug, v]));
export const VOICE_BY_ID = new Map(VOICES.map((v) => [v.voiceId, v]));

export function getVoiceBySlug(slug: string): VoiceProfile | undefined {
  return VOICE_BY_SLUG.get(slug);
}

export function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}
