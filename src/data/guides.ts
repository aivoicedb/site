export interface GuideFaq {
  q: string;
  a: string;
}

export interface BuyerGuide {
  slug: string;
  title: string;
  shortTitle: string;
  category: 'Short-Form & Social' | 'Voice Agents & SaaS' | 'Long-Form & Audio' | 'Characters & Niche' | 'Technical & Migration';
  subtitle: string;
  description: string;
  primaryPickSlug: string;
  runnerUpSlugs: string[];
  targetAudience: string;
  recommendedModel: string;
  keyCriteria: string[];
  tips: string[];
  avoidMistakes: string[];
  faqs: GuideFaq[];
}

export const GUIDES: BuyerGuide[] = [
  {
    slug: 'youtube-shorts',
    title: 'Best ElevenLabs Voices for YouTube Shorts, TikTok & Reels (2026)',
    shortTitle: 'YouTube Shorts & Reels',
    category: 'Short-Form & Social',
    subtitle: 'Auditioned high-retention voices (205–215 WPM) that hook viewers in the first 3 seconds.',
    description:
      'Side-by-side MP3 auditions, exact Voice IDs, WPM benchmarks, and ElevenLabs v4 settings for faceless Shorts, TikTok storytime, and Reels channels.',
    primaryPickSlug: 'tim-hook',
    runnerUpSlugs: ['marcus', 'miles', 'nathan'],
    targetAudience: 'Faceless Shorts channels, TikTok editors, Crayo / CapCut / OpusClip studios',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      '205–215 WPM natural pace so you spend less time cutting silences in CapCut or Premiere',
      'Bright upper-midrange diction that cuts through phone speakers and music beds',
      'Upward hook energy on the opening sentence without trailing flat',
    ],
    tips: [
      'Pair Tim Hook (apOzcbHULxCnvWfHPd41, 215 WPM HQ) with stability 0.42 and style 0.35 for maximum 3-second swipe retention.',
      'Use Marcus (egdQA558M1sKeWXK6DIf, 206 WPM HQ) for cleaner tech, news, or motivational Shorts.',
      'Use Miles (vSjOBQp24DUB2COr2xI9, 212 WPM HQ) when you want a relaxed conversational friend instead of high-octane hype.',
    ],
    avoidMistakes: [
      'Never speed up a 150 WPM audiobook voice to 1.35x — pitch artifacts tank watch time.',
      'Stop using retiring Liam (TX3LPaxmHKxFdv7VOQHJ) or Will (bIHbv24MWmeRgasZH58o) defaults before Dec 31, 2026.',
    ],
    faqs: [
      {
        q: 'What is the best ElevenLabs voice for viral YouTube Shorts in 2026?',
        a: 'Tim Hook (apOzcbHULxCnvWfHPd41) is our #1 Shorts pick at a measured 215 WPM with bright HQ hook inflection. Marcus (egdQA558M1sKeWXK6DIf, 206 WPM) and Miles (vSjOBQp24DUB2COr2xI9, 212 WPM) are strong alternatives depending on script tone.',
      },
      {
        q: 'How many words should a 45-second YouTube Short script be?',
        a: 'At 210–215 WPM (Tim Hook or Miles), a tight 45-second Short fits roughly 155–162 words. Check your exact draft in our WPM Script Calculator.',
      },
    ],
  },
  {
    slug: 'ai-voice-agents',
    title: 'Best ElevenLabs Voices for Vapi, Retell & AI Support Agents (2026)',
    shortTitle: 'Vapi & Retell Voice Agents',
    category: 'Voice Agents & SaaS',
    subtitle: 'Low-latency Flash v2.5 voices proven across 415M+ annual characters and 8kHz telephony.',
    description:
      'Production-tested ElevenLabs Voice IDs for Vapi, Retell AI, LiveKit, Pipecat, GoHighLevel, and Twilio phone agents with Flash v2.5 settings.',
    primaryPickSlug: 'joseph',
    runnerUpSlugs: ['marcus', 'logan', 'noah'],
    targetAudience: 'Voice AI agencies, SaaS support teams, Vapi / Retell / LiveKit / Twilio engineers',
    recommendedModel: 'eleven_flash_v2_5',
    keyCriteria: [
      'Crystal-clear phone numbers, confirmation codes, and addresses under 8kHz cellular compression',
      'Calm, natural empathy without theatrical announcer cadence',
      'Steady pitch across short WebSocket streamed turn fragments (~75ms Flash v2.5 latency)',
    ],
    tips: [
      'Deploy Joseph (8fcyCHOzlKDlxh1InJSf, 415M+ chars/yr HQ) with eleven_flash_v2_5 and stability 0.58 for inbound support and receptionists.',
      'Use Marcus (egdQA558M1sKeWXK6DIf) for energetic outbound qualification and SaaS onboarding.',
      'Use Noah (eZm9vdjYgL9PZKtf7XMM) for ultra-relaxed human conversation with natural breath realism.',
    ],
    avoidMistakes: [
      'Audit Vapi/Retell configs immediately — Eric (cjVigY5qzO86Huf0OWal), Chris (iP95p4xoKVk53GoZ742B), and Sarah (EXAVITQu4vr4xnSDxMaL) retire Dec 31, 2026.',
      'Keep style at 0.10–0.20 on phone agents so short replies ("Got it, thanks!") never sound over-acted.',
    ],
    faqs: [
      {
        q: 'Which ElevenLabs voice works best with Vapi and Retell AI?',
        a: 'Joseph (8fcyCHOzlKDlxh1InJSf) is specifically built for customer support and AI voice assistants with 415M+ annual characters. Pair it with eleven_flash_v2_5 for minimal latency.',
      },
      {
        q: 'Should voice agents use eleven_v4 or eleven_flash_v2_5?',
        a: 'Always use eleven_flash_v2_5 for live phone calls where sub-100ms time-to-first-byte matters. Save eleven_v4 for pre-rendered voicemails, video narration, and studio assets.',
      },
    ],
  },
  {
    slug: 'faceless-youtube-explainers',
    title: 'Best ElevenLabs Voices for Faceless YouTube & Daily Explainers (2026)',
    shortTitle: 'Faceless YouTube & Explainers',
    category: 'Long-Form & Audio',
    subtitle: 'Engaging 8–20 minute narrators engineered for high AVD without listener fatigue.',
    description:
      'Compare auditioned ElevenLabs voices for tech explainers, finance breakdowns, business history, and educational faceless YouTube channels.',
    primaryPickSlug: 'marcus',
    runnerUpSlugs: ['don', 'logan', 'aries', 'seth'],
    targetAudience: 'Faceless YouTube studios, tech/finance channels, course creators',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'Balanced 161–207 WPM delivery that sustains watch time across 10–25 minute videos',
      'Zero tonal monotony across long multi-paragraph explanations',
      'Clean studio HQ presence that sits cleanly over lo-fi or documentary scores',
    ],
    tips: [
      'Marcus (egdQA558M1sKeWXK6DIf, 206 WPM HQ) is our #1 pick for upbeat tech, business, and daily news explainers.',
      'Switch to Don (8IbUB2LiiCZ85IJAHNnZ, 161 WPM, 66K+ saves) for calmer 20+ minute mini-docs.',
      'Choose Seth (vubqaTMOTgKEEb0c70n1) for sharp finance essays or Aries (CJgwg9MvsyDQ2txugmDS) for calm educational series.',
    ],
    avoidMistakes: [
      'Avoid using manic Shorts-hype voices across 20-minute deep dives — listeners burn out around minute 4.',
    ],
    faqs: [
      {
        q: 'What is the best voice for a faceless YouTube explainer channel?',
        a: 'Marcus (egdQA558M1sKeWXK6DIf) for energetic 8–15 minute explainers, or Don (8IbUB2LiiCZ85IJAHNnZ, 66K+ saves) for steadier 15–30 minute documentary essays.',
      },
    ],
  },
  {
    slug: 'dark-narration-audiobooks',
    title: 'Best ElevenLabs Voices for True Crime, Mystery & Audiobooks (2026)',
    shortTitle: 'Dark Narration & Audiobooks',
    category: 'Long-Form & Audio',
    subtitle: 'Deep, cinematic baritones and atmospheric narrators built for long-form suspense.',
    description:
      'Hear top ElevenLabs deep male and atmospheric narrators side by side for true crime, mystery documentaries, thrillers, and full-length audiobooks.',
    primaryPickSlug: 'jake',
    runnerUpSlugs: ['colby', 'dean', 'don', 'revenant'],
    targetAudience: 'True crime producers, indie audiobook authors, thriller & mystery channels',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'Rich chest resonance without muddy low-end boom on earbuds',
      'Controlled dramatic pauses at clause boundaries',
      'Measured 157–193 WPM pace built for 30–60 minute scripts',
    ],
    tips: [
      'Jake (ev2kMR9ZJZZsemuogS5u, 25K+ saves, 80M chars/yr) is the top velvety deep baritone for thrillers, mystery, and Brian/George replacements.',
      'Colby (XXxEgZQUteXm4aqJs5PQ, 177 WPM) brings warm grounded Americana gravity for historical mysteries and Western audiobooks.',
      'Dean (5OIl3MClvHTQsNIdLybn, 157 WPM) adds genuine gravelly noir grit for horror and late-night cases.',
    ],
    avoidMistakes: [
      'Keep speed around 0.95–0.98 and stability at 0.55 so suspenseful pauses breathe naturally.',
    ],
    faqs: [
      {
        q: 'What ElevenLabs voice replaces Brian for deep dark narration?',
        a: 'Official ElevenLabs Infinity replacement: Sawyer (8dEUmyPMdDdK91vboYih; web UI free, paid plan required for Voice Library API calls). For curated studio polish, audition Jake (ev2kMR9ZJZZsemuogS5u) for smooth dark suspense or Colby (XXxEgZQUteXm4aqJs5PQ) for warm storytelling.',
      },
    ],
  },
  {
    slug: 'gaming-animation-characters',
    title: 'Best ElevenLabs Character Voices for Animation & Gaming (2026)',
    shortTitle: 'Gaming & Animation Characters',
    category: 'Characters & Niche',
    subtitle: 'Unmistakable comedic, sarcastic, and epic voices that separate characters immediately.',
    description:
      'Audition distinct ElevenLabs character voices for animated comedy sketches, indie game NPCs, gaming commentary, and fantasy lore.',
    primaryPickSlug: 'nathan',
    runnerUpSlugs: ['nolan', 'revenant', 'dean'],
    targetAudience: 'Animators, gaming YouTubers, indie game devs, RPG lore creators',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'Instant vocal silhouette so listeners distinguish characters blindfolded',
      'Clean comedic inflection at lower stability (0.35–0.42)',
      'Strong tonal contrast for two-character dialogue scenes',
    ],
    tips: [
      'Pair Nathan (g2W4HAjKvdW93AmsjsOx, bright high-pitched nerd) opposite Nolan (R9EZoy8pXSL8Yh4yxiew, drier sarcastic wit) or Jake (deadpan baritone) for instant comedy contrast.',
      'Cast Revenant (b3tuFWghbXYRa9Cs9MJf) for RPG lore, fantasy campaigns, and game trailers.',
    ],
    avoidMistakes: [
      'Avoid pushing style above 0.55 on long lines — 0.35–0.45 delivers crisp character energy without artifacts.',
    ],
    faqs: [
      {
        q: 'What is the best funny nerd or cartoon voice on ElevenLabs?',
        a: 'Nathan (g2W4HAjKvdW93AmsjsOx) is a standout high-pitched comedic nerd character (6.7K+ saves). For drier sarcastic humor, pair with Nolan (R9EZoy8pXSL8Yh4yxiew, 13.8K+ saves HQ).',
      },
    ],
  },
  {
    slug: 'southern-regional-narration',
    title: 'Best Southern & Regional ElevenLabs Voices for Storytelling & Ads (2026)',
    shortTitle: 'Southern & Regional Voices',
    category: 'Characters & Niche',
    subtitle: 'Authentic, warm Southern narrators with zero cheesy caricature.',
    description:
      'Compare authentic Southern American ElevenLabs voices for Western audiobooks, Americana documentaries, outdoor brands, and regional commercials.',
    primaryPickSlug: 'colby',
    runnerUpSlugs: ['wesley', 'don', 'logan'],
    targetAudience: 'Americana storytellers, Western authors, outdoor, ranch & home-service brands',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'Genuine regional vowel warmth without exaggerated cartoon drawl',
      'Unhurried storytelling rhythm around 177–181 WPM',
      'Clean warmth over acoustic guitar or documentary beds',
    ],
    tips: [
      'Cast Colby (XXxEgZQUteXm4aqJs5PQ) for wise, fireside storytelling depth — also a top upgrade for retiring Bill and Roger defaults.',
      'Cast Wesley (L7tnZ2Iaul3XxXEBVYoz, HQ) for lighter conversational regional ads and friendly story videos.',
    ],
    avoidMistakes: [
      'Avoid writing phonetic slang ("y’all ain’t fixin’") excessively — write natural prose and let the voice accent carry the authenticity.',
    ],
    faqs: [
      {
        q: 'What is the most authentic Southern male voice on ElevenLabs?',
        a: 'Colby (XXxEgZQUteXm4aqJs5PQ) for warm, wise fireside narration and Westerns; Wesley (L7tnZ2Iaul3XxXEBVYoz) for upbeat conversational Southern commercials and regional stories.',
      },
    ],
  },
  {
    slug: 'reddit-stories-and-tiktok',
    title: 'Best ElevenLabs Voices for Reddit Stories & Viral TikTok Storytime (2026)',
    shortTitle: 'Reddit Stories & TikTok',
    category: 'Short-Form & Social',
    subtitle: 'Fast, natural voices built for Minecraft/Subway Surfers split-screen storytime.',
    description:
      'Hear the highest-retention ElevenLabs voices for Reddit AITA stories, TikTok storytime, and Reels commentary with exact Voice IDs and WPM.',
    primaryPickSlug: 'tim-hook',
    runnerUpSlugs: ['miles', 'marcus', 'nathan'],
    targetAudience: 'TikTok storytime channels, Reddit narration Shorts creators, automation agencies',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      '206–215 WPM brisk delivery that keeps listeners hooked through multi-part stories',
      'Natural conversational phrasing that reads dialogue quotes believably',
      'Distinct personality so your channel stands out from overused stock Adam clones',
    ],
    tips: [
      'Tim Hook (apOzcbHULxCnvWfHPd41) hits hardest on dramatic hooks and twist endings.',
      'Miles (vSjOBQp24DUB2COr2xI9) sounds like a real person telling an unbelievable story to a friend.',
      'Use Nathan (g2W4HAjKvdW93AmsjsOx) for comedic / ridiculous Reddit posts and green-text stories.',
    ],
    avoidMistakes: [
      'Avoid legacy Adam (pNInz6obpgDQGcFmaJgB) — audiences instantly recognize and scroll past stale stock voices.',
    ],
    faqs: [
      {
        q: 'What ElevenLabs voice do viral Reddit story channels use in 2026?',
        a: 'Top storytime channels have moved past retired stock Adam to creator-paced Voice Library voices like Tim Hook (apOzcbHULxCnvWfHPd41, 215 WPM) and Miles (vSjOBQp24DUB2COr2xI9, 212 WPM).',
      },
    ],
  },
  {
    slug: 'true-crime-and-mystery',
    title: 'Best ElevenLabs Voices for True Crime & Unsolved Mystery Channels (2026)',
    shortTitle: 'True Crime & Mystery',
    category: 'Long-Form & Audio',
    subtitle: 'Controlled, chilling baritones engineered for 20–45 minute investigative scripts.',
    description:
      'Audition deep, calm ElevenLabs voices for true crime YouTube channels, mystery podcasts, and investigative documentaries.',
    primaryPickSlug: 'jake',
    runnerUpSlugs: ['dean', 'colby', 'don'],
    targetAudience: 'True crime YouTube channels, mystery podcasters, investigative doc editors',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'Serious, respectful tone that treats real cases with gravity',
      'Clear articulation of dates, case names, and timelines',
      'Zero listener fatigue across 30+ minute chapters',
    ],
    tips: [
      'Jake (ev2kMR9ZJZZsemuogS5u) leads with smooth cinematic suspense (80M+ chars/yr).',
      'Dean (5OIl3MClvHTQsNIdLybn) works brilliantly for darker cold cases and eerie midnight mysteries.',
      'Colby (XXxEgZQUteXm4aqJs5PQ) excels on small-town Southern or historical American mysteries.',
    ],
    avoidMistakes: [
      'Never use upbeat commercial voices on true crime — mismatched energy drives instant dislikes.',
    ],
    faqs: [
      {
        q: 'Which ElevenLabs voice sounds closest to classic true-crime narrators?',
        a: 'Jake (ev2kMR9ZJZZsemuogS5u) delivers smooth, poised baritone tension; Dean (5OIl3MClvHTQsNIdLybn) adds a darker raspy edge at 157 WPM.',
      },
    ],
  },
  {
    slug: 'horror-and-creepypasta',
    title: 'Best ElevenLabs Voices for Horror Stories, Creepypasta & Noir (2026)',
    shortTitle: 'Horror & Creepypasta',
    category: 'Characters & Niche',
    subtitle: 'Low, raspy, slow-burning voices (157–193 WPM) built for late-night headphone listening.',
    description:
      'Compare raspy and ominous ElevenLabs voices for horror YouTube channels, SCP / creepypasta narration, and dark audio dramas.',
    primaryPickSlug: 'dean',
    runnerUpSlugs: ['jake', 'revenant', 'summer'],
    targetAudience: 'Horror narration channels, creepypasta creators, dark fiction podcasters',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'Natural vocal grit at slower 155–165 WPM pacing',
      'Clear quiet-voice intimacy that stays eerie on headphones',
      'Controlled build-up before jump-scare audio cues',
    ],
    tips: [
      'Dean (5OIl3MClvHTQsNIdLybn, 157 WPM) is purpose-built for smoky noir and eerie creepypasta.',
      'Pair Dean with Summer (AKwz5NMYNqYa2epAwn6M, whispered female) for chilling whispered-voice scenes.',
    ],
    avoidMistakes: [
      'Avoid cranking style above 0.40 on dark scripts — subtle understatement is far scarier than shouting.',
    ],
    faqs: [
      {
        q: 'What is the creepiest raspy dark voice on ElevenLabs?',
        a: 'Dean (5OIl3MClvHTQsNIdLybn, 157 WPM) offers authentic low raspy dark texture; Jake (ev2kMR9ZJZZsemuogS5u) is a smoother cinematic alternative.',
      },
    ],
  },
  {
    slug: 'finance-and-business-youtube',
    title: 'Best ElevenLabs Voices for Finance, Investing & Business YouTube (2026)',
    shortTitle: 'Finance & Business YouTube',
    category: 'Long-Form & Audio',
    subtitle: 'High-trust, articulate narrators built for high-RPM finance and business essays.',
    description:
      'Audition crisp, authoritative ElevenLabs voices for finance breakdowns, macro explainers, business case studies, and company documentaries.',
    primaryPickSlug: 'marcus',
    runnerUpSlugs: ['seth', 'don', 'logan'],
    targetAudience: 'Finance YouTube creators, business-case documentary channels, fintech marketers',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'Sharp pronunciation of tickers, percentages, and financial figures',
      'Trustworthy executive authority without sounding stiff or robotic',
      'Engaging pacing for 10–25 minute high-RPM essays',
    ],
    tips: [
      'Marcus (egdQA558M1sKeWXK6DIf) nails energetic modern finance and tech-market breakdowns.',
      'Seth (vubqaTMOTgKEEb0c70n1) brings boardroom persuasion and sharp gravitas for Wall Street / macro documentaries.',
    ],
    avoidMistakes: [
      'Write currency figures cleanly ("4.2 billion dollars" instead of "$4.2B") if a specific abbreviation trips pacing.',
    ],
    faqs: [
      {
        q: 'Which ElevenLabs voice works best for high-RPM finance YouTube channels?',
        a: 'Marcus (egdQA558M1sKeWXK6DIf, 206 WPM HQ) for modern daily market explainers and Seth (vubqaTMOTgKEEb0c70n1, 177 WPM HQ) for serious executive business documentaries.',
      },
    ],
  },
  {
    slug: 'history-and-biography-docs',
    title: 'Best ElevenLabs Voices for History Documentaries & Biographies (2026)',
    shortTitle: 'History & Biographies',
    category: 'Long-Form & Audio',
    subtitle: 'Warm, grounded storytellers with timeless documentary weight.',
    description:
      'Compare ElevenLabs documentary narrators for historical deep dives, war history, Americana stories, and biographical YouTube films.',
    primaryPickSlug: 'colby',
    runnerUpSlugs: ['don', 'jake', 'seth', 'revenant'],
    targetAudience: 'History YouTube studios, biography channels, educational filmmakers',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'Unhurried 160–185 WPM storytelling gravity',
      'Warm timbre that pairs effortlessly with strings and archival audio',
      'Strong presence across 30–90 minute documentary features',
    ],
    tips: [
      'Colby (XXxEgZQUteXm4aqJs5PQ) delivers timeless warm Americana and mentor wisdom.',
      'Don (8IbUB2LiiCZ85IJAHNnZ, 66K+ saves) is the workhorse for neutral biographical documentaries.',
      'Jake (ev2kMR9ZJZZsemuogS5u) excels on darker wartime or geopolitical history.',
    ],
    avoidMistakes: [
      'Don’t rush historical scripts above 1.02x speed — viewers expect deliberate pacing in documentaries.',
    ],
    faqs: [
      {
        q: 'What replaces ElevenLabs George or Bill for history documentaries?',
        a: 'Official Infinity swaps: Eldrin (6WwXjDDEMyNmFG95zycZ) for British George and Wyatt (FrS6cKLB1wg4WYgPa9GW) for Bill. Paid Voice Library upgrades: Colby (XXxEgZQUteXm4aqJs5PQ) and Jake (ev2kMR9ZJZZsemuogS5u).',
      },
    ],
  },
  {
    slug: 'stoic-and-self-improvement',
    title: 'Best ElevenLabs Voices for Stoicism, Philosophy & Motivation (2026)',
    shortTitle: 'Stoicism & Motivation',
    category: 'Long-Form & Audio',
    subtitle: 'Composed, resonant voices that deliver discipline and wisdom without cheesy yelling.',
    description:
      'Audition calm, grounded ElevenLabs voices for stoic philosophy channels, mindset essays, and motivational YouTube Reels.',
    primaryPickSlug: 'colby',
    runnerUpSlugs: ['aries', 'marcus', 'jake'],
    targetAudience: 'Stoicism channels, mindset & discipline creators, motivational Shorts pages',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'Steady emotional conviction without over-the-top hype screaming',
      'Clean phrasing on aphorisms and philosophical quotes',
      'Strong clarity over ambient piano or Hans-Zimmer-style swells',
    ],
    tips: [
      'Colby (XXxEgZQUteXm4aqJs5PQ) carries quiet fireside wisdom; Aries (CJgwg9MvsyDQ2txugmDS, 24.9M chars/yr) delivers crisp youthful stoic steadiness; Marcus (egdQA558M1sKeWXK6DIf) punches hard on modern progress/mindset Shorts.',
    ],
    avoidMistakes: [
      'Add explicit line breaks or ellipses between aphorisms so the voice pauses intentionally.',
    ],
    faqs: [
      {
        q: 'What is the best ElevenLabs voice for stoic philosophy YouTube videos?',
        a: 'Colby (XXxEgZQUteXm4aqJs5PQ) for wise grounded depth, Aries (CJgwg9MvsyDQ2txugmDS) for calm modern clarity, and Jake (ev2kMR9ZJZZsemuogS5u) for deep cinematic gravitas.',
      },
    ],
  },
  {
    slug: 'saas-demos-and-elearning',
    title: 'Best ElevenLabs Voices for SaaS Product Demos, Courses & E-Learning (2026)',
    shortTitle: 'SaaS Demos & Courses',
    category: 'Voice Agents & SaaS',
    subtitle: 'Studio-clean, friendly narrators built for HeyGen, Loom, Kajabi, and onboarding flows.',
    description:
      'Compare articulate ElevenLabs HQ voices for software walkthroughs, corporate training modules, and online courses.',
    primaryPickSlug: 'marcus',
    runnerUpSlugs: ['logan', 'joseph', 'aries'],
    targetAudience: 'SaaS product marketers, instructional designers, course creators',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'Crisp articulation of UI labels, buttons, and technical acronyms',
      'Warm, approachable pacing that keeps learners focused',
      'Studio HQ acoustics matching HeyGen and Synthesia avatars cleanly',
    ],
    tips: [
      'Marcus (egdQA558M1sKeWXK6DIf) brings energetic clarity to landing-page product launches.',
      'Logan (jD4PjnscE4XmlzgsuqY0, 48K+ saves) and Joseph (8fcyCHOzlKDlxh1InJSf) shine on multi-hour onboarding academies.',
    ],
    avoidMistakes: [
      'Avoid heavy character accents in technical documentation videos.',
    ],
    faqs: [
      {
        q: 'Which ElevenLabs voice is cleanest for SaaS product demos and HeyGen?',
        a: 'Marcus (egdQA558M1sKeWXK6DIf) for upbeat product demos and Logan (jD4PjnscE4XmlzgsuqY0) for calm step-by-step onboarding tutorials.',
      },
    ],
  },
  {
    slug: 'sleep-stories-and-asmr',
    title: 'Best ElevenLabs Voices for Sleep Stories, ASMR & Meditation Apps (2026)',
    shortTitle: 'Sleep Stories & ASMR',
    category: 'Characters & Niche',
    subtitle: 'True 125 WPM whispered phonation and ultra-calm voices for relaxation audio.',
    description:
      'Audition soothing whispering ASMR and gentle ElevenLabs voices for bedtime stories, guided meditation, and sleep YouTube channels.',
    primaryPickSlug: 'summer',
    runnerUpSlugs: ['noah', 'don'],
    targetAudience: 'Sleep YouTube channels, ASMR creators, mindfulness & wellness apps',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'Slow 120–160 WPM unhurried cadence',
      'Soft consonant attack with zero harsh spikes',
      'True close-mic whispered texture where needed',
    ],
    tips: [
      'Summer (AKwz5NMYNqYa2epAwn6M, 125 WPM) delivers authentic whispered female ASMR — run at stability 0.65 and speed 0.92 for ultra-smooth bedtime reads.',
      'Use Noah (eZm9vdjYgL9PZKtf7XMM) when you want a gentle spoken male voice rather than a whisper.',
    ],
    avoidMistakes: [
      'Never set stability below 0.55 on ASMR scripts or volume swings will wake listeners.',
    ],
    faqs: [
      {
        q: 'Does ElevenLabs have a real whispering ASMR voice?',
        a: 'Yes — Summer (AKwz5NMYNqYa2epAwn6M) is a dedicated female whispering ASMR voice measured at 125 WPM.',
      },
    ],
  },
  {
    slug: 'movie-and-anime-recaps',
    title: 'Best ElevenLabs Voices for Movie Recaps, Anime Recaps & Lore (2026)',
    shortTitle: 'Movie & Anime Recaps',
    category: 'Short-Form & Social',
    subtitle: 'Crisp, fast-moving storytellers that hold attention across plot summaries.',
    description:
      'Compare energetic ElevenLabs voices for movie recaps, anime plot breakdowns, and entertainment commentary channels.',
    primaryPickSlug: 'tim-hook',
    runnerUpSlugs: ['marcus', 'miles', 'revenant'],
    targetAudience: 'Movie recap editors, anime recap channels, pop-culture YouTubers',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'Fast 200–215 WPM flow that matches quick scene cuts',
      'Clean pronunciation of character and plot transitions',
      'High energy without sounding overly salesy',
    ],
    tips: [
      'Tim Hook (apOzcbHULxCnvWfHPd41) drives maximum retention on fast 3–8 minute recaps.',
      'Use Revenant (b3tuFWghbXYRa9Cs9MJf) for dark shonen, fantasy anime, and epic lore recaps.',
    ],
    avoidMistakes: [
      'Check pronunciation of unusual anime character names with phonetic respellings before full renders.',
    ],
    faqs: [
      {
        q: 'What is the best ElevenLabs voice for fast movie and anime recaps?',
        a: 'Tim Hook (apOzcbHULxCnvWfHPd41, 215 WPM HQ) for fast punchy recaps; Marcus (egdQA558M1sKeWXK6DIf, 206 WPM HQ) for clean narrative summaries.',
      },
    ],
  },
  {
    slug: 'podcasts-and-ai-companions',
    title: 'Best ElevenLabs Voices for AI Podcasts, Hosts & Companions (2026)',
    shortTitle: 'Podcasts & Companions',
    category: 'Voice Agents & SaaS',
    subtitle: 'Unscripted human breath, natural pacing, and zero teleprompter stiffness.',
    description:
      'Audition natural podcast-style ElevenLabs voices for NotebookLM-style multi-host shows, AI companions, and conversational audio.',
    primaryPickSlug: 'noah',
    runnerUpSlugs: ['miles', 'logan', 'wesley'],
    targetAudience: 'AI podcast builders, conversational companion apps, creator newsletters',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'Natural conversational cadence with organic pauses and breaths',
      'Distinct contrast when casting two-host podcasts',
      'Relaxed warmth that feels unscripted on headphones',
    ],
    tips: [
      'Cast a two-host podcast pairing Noah (eZm9vdjYgL9PZKtf7XMM, chill conversational) + Marcus (egdQA558M1sKeWXK6DIf, upbeat analytical) or Nolan (R9EZoy8pXSL8Yh4yxiew, witty skeptic).',
    ],
    avoidMistakes: [
      'Keep stability around 0.42–0.48 so natural conversational phrasing shines through.',
    ],
    faqs: [
      {
        q: 'Which ElevenLabs voice sounds most like a real podcast host?',
        a: 'Noah (eZm9vdjYgL9PZKtf7XMM) captures natural unscripted breath and casual phrasing, while Miles (vSjOBQp24DUB2COr2xI9) offers a slightly smoother upbeat host tone.',
      },
    ],
  },
  {
    slug: 'best-elevenlabs-voices-for-ugc-ads',
    title: 'Best ElevenLabs Voices for UGC Ads, TikTok Shop & E-Commerce (2026)',
    shortTitle: 'UGC & E-Commerce Ads',
    category: 'Short-Form & Social',
    subtitle: 'Authentic, scroll-stopping ad voices that sound like real creators — not radio spots.',
    description:
      'Audition top ElevenLabs voices for Meta ads, TikTok Shop product hooks, DTC video creatives, and regional commercials.',
    primaryPickSlug: 'tim-hook',
    runnerUpSlugs: ['marcus', 'miles', 'wesley'],
    targetAudience: 'Performance marketers, DTC ad agencies, TikTok Shop & Meta creative teams',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'Immediate 2-second thumb-stop hook energy',
      'Relatable creator cadence rather than stiff corporate announce',
      'Fast A/B testing across 3–5 hook variations per product',
    ],
    tips: [
      'A/B test Tim Hook (high-energy creator hook) vs. Miles (casual peer recommendation) vs. Marcus (crisp DTC product demo) on identical 25-second scripts.',
    ],
    avoidMistakes: [
      'Avoid overly dramatic trailer voices on everyday consumer products.',
    ],
    faqs: [
      {
        q: 'Which ElevenLabs voice converts best for TikTok and Meta UGC ads?',
        a: 'Tim Hook (apOzcbHULxCnvWfHPd41) for high-energy problem/solution hooks, Miles (vSjOBQp24DUB2COr2xI9) for authentic peer UGC, and Marcus (egdQA558M1sKeWXK6DIf) for clean product demonstrations.',
      },
    ],
  },
  {
    slug: 'elevenlabs-adam-voice-replacement',
    title: 'Best ElevenLabs “Adam” Voice Replacements (pNInz6obpgDQGcFmaJgB) — 2026',
    shortTitle: 'Replace Legacy “Adam”',
    category: 'Technical & Migration',
    subtitle: 'Still hardcoding Adam (pNInz6obpgDQGcFmaJgB)? Hear the cleanest 2026 Infinity & HQ upgrades.',
    description:
      'Complete migration guide for legacy ElevenLabs Adam (pNInz6obpgDQGcFmaJgB): official Infinity (∞) replacement Sawyer plus high-retention Voice Library upgrades.',
    primaryPickSlug: 'tim-hook',
    runnerUpSlugs: ['jake', 'colby', 'marcus'],
    targetAudience: 'Shorts creators, n8n/ShortGPT users, developers migrating legacy Adam scripts',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'Works on brand-new ElevenLabs accounts created after March 2026',
      'Eliminates audience "stock Adam fatigue" on YouTube Shorts and TikTok',
      'Drop-in 20-char Voice ID swap in code, n8n, and Studio',
    ],
    tips: [
      'For standard code defaults, swap pNInz6obpgDQGcFmaJgB to official Infinity Sawyer (8dEUmyPMdDdK91vboYih; paid plan required for Voice Library API calls).',
      'For Shorts/TikTok channels upgrading off Adam, Tim Hook (apOzcbHULxCnvWfHPd41) and Marcus (egdQA558M1sKeWXK6DIf) dramatically outperform tired stock clones.',
      'For deep resonant narration closer to Adam’s lower register, audition Jake (ev2kMR9ZJZZsemuogS5u) and Colby (XXxEgZQUteXm4aqJs5PQ).',
    ],
    avoidMistakes: [
      'Check older GitHub repos and .env files with npx aivoicedb-audit . — Adam is still hardcoded in thousands of tutorials.',
    ],
    faqs: [
      {
        q: 'Why can’t I find Adam (pNInz6obpgDQGcFmaJgB) in my new ElevenLabs account?',
        a: 'ElevenLabs phased out legacy premade defaults for newer accounts and is retiring all remaining legacy Default voices on December 31, 2026. Swap retiring code defaults to official Infinity Sawyer (8dEUmyPMdDdK91vboYih; paid plan required for Voice Library API calls) or audition Jake, Colby, and Tim Hook.',
      },
    ],
  },
  {
    slug: 'elevenlabs-rachel-voice-replacement',
    title: 'Best ElevenLabs “Rachel” Voice Replacements (21m00Tcm4TlvDq8ikWAM) — 2026',
    shortTitle: 'Replace Legacy “Rachel”',
    category: 'Technical & Migration',
    subtitle: 'Replace legacy Rachel (21m00Tcm4TlvDq8ikWAM) in LangChain, n8n, Python & voice apps.',
    description:
      'Drop-in replacement guide for legacy ElevenLabs Rachel (21m00Tcm4TlvDq8ikWAM): official Infinity Talia plus calm, support, and explainer Voice Library alternatives.',
    primaryPickSlug: 'marcus',
    runnerUpSlugs: ['joseph', 'summer', 'logan'],
    targetAudience: 'Developers migrating older LangChain / Python / n8n tutorials referencing Rachel',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'Official ElevenLabs Infinity replacement via Talia (OZ0L6eISlOejga3XjDFt; paid plan required for API calls)',
      'Clean clarity for chatbots, tutorials, and soft narration',
      'Long-term notice period stability (730+ days / Infinity)',
    ],
    tips: [
      'For a direct calm female replacement, swap 21m00Tcm4TlvDq8ikWAM to official Infinity Talia (OZ0L6eISlOejga3XjDFt; web UI free, paid plan required for API calls).',
      'For intimate female ASMR/calm apps try Summer (AKwz5NMYNqYa2epAwn6M); for gender-neutral support agents or explainers, Joseph (8fcyCHOzlKDlxh1InJSf) and Marcus (egdQA558M1sKeWXK6DIf) are studio HQ workhorses.',
    ],
    avoidMistakes: [
      'Don’t copy old 2023–2024 LangChain examples blindly — scan them at aivoicedb.com/scanner first.',
    ],
    faqs: [
      {
        q: 'What is the official replacement ID for ElevenLabs Rachel (21m00Tcm4TlvDq8ikWAM)?',
        a: 'Use official Infinity Talia (OZ0L6eISlOejga3XjDFt) for a calm female replacement, or Maisie (QtY3JBOUKEB5xzrRfOKc) for friendly conversational narration (note: Voice Library / Infinity API calls require a paid ElevenLabs plan).',
      },
    ],
  },
  {
    slug: 'eleven-v4-vs-v3-vs-flash',
    title: 'ElevenLabs eleven_v4 vs eleven_v3 vs eleven_flash_v2_5 — Model Guide (Dec 2026)',
    shortTitle: 'eleven_v4 vs v3 vs Flash v2.5',
    category: 'Technical & Migration',
    subtitle: 'Which ElevenLabs TTS model ID should you pick for Shorts, audiobooks, or live voice agents?',
    description:
      'Practical December 2026 guide comparing eleven_v4, eleven_v3, and eleven_flash_v2_5 with exact API model_id strings, latency tradeoffs, and voice recommendations.',
    primaryPickSlug: 'marcus',
    runnerUpSlugs: ['joseph', 'tim-hook', 'jake'],
    targetAudience: 'Developers, AI voice-agent engineers, and studio producers picking ElevenLabs model IDs',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'eleven_v4: Flagship emotive quality across 90+ languages — best for YouTube, Shorts, ads, and audiobooks',
      'eleven_v3: Expressive speech model supporting audio tags & 70+ languages — great for character acting',
      'eleven_flash_v2_5: Ultra-low-latency (~75ms) & lower credit cost — mandatory for Vapi, Retell, LiveKit & phone agents',
    ],
    tips: [
      'Default pre-rendered video/audio pipelines to model_id="eleven_v4" with HQ voices like Tim Hook, Marcus, Jake, or Don.',
      'Default real-time telephony agents to model_id="eleven_flash_v2_5" with Joseph (8fcyCHOzlKDlxh1InJSf).',
      'Use eleven_v3 when directing expressive character performances with Nathan or Nolan.',
    ],
    avoidMistakes: [
      'Don’t put eleven_v4 inside a synchronous phone call loop when Flash v2.5 cuts turn latency dramatically.',
    ],
    faqs: [
      {
        q: 'What is the newest ElevenLabs TTS model ID in December 2026?',
        a: 'eleven_v4 is ElevenLabs’ flagship high-quality emotive model (90+ languages). Use eleven_flash_v2_5 for ultra-low-latency real-time agents and eleven_v3 for expressive audio-tag workflows.',
      },
    ],
  },
  {
    slug: 'how-to-find-elevenlabs-voice-id',
    title: 'How to Find & Copy Any ElevenLabs Voice ID (Studio, Library & API — 2026)',
    shortTitle: 'How to Find ElevenLabs Voice IDs',
    category: 'Technical & Migration',
    subtitle: 'Every way to locate a 20-character ElevenLabs Voice ID — plus copy vetted IDs without logging in.',
    description:
      'Step-by-step guide to finding ElevenLabs Voice IDs in the Voice Library, My Voices, and REST API, plus instant 1-click copy for 17 vetted voices and all 19 Infinity swaps.',
    primaryPickSlug: 'marcus',
    runnerUpSlugs: ['tim-hook', 'joseph', 'colby'],
    targetAudience: 'Developers, n8n/Make builders, Vapi/Retell users, and new ElevenLabs creators',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'Every ElevenLabs Voice ID is an exact 20-character alphanumeric string (e.g. egdQA558M1sKeWXK6DIf)',
      'In ElevenLabs My Voices: click the three-dot menu (…) next to a voice -> Copy Voice ID',
      'Via API: GET https://api.elevenlabs.io/v1/voices or /v1/shared-voices with xi-api-key header',
    ],
    tips: [
      'Or skip the login wall completely: copy verified 20-char Voice IDs directly from AIVoiceDB’s /voices catalog, /dec-31 table, or zero-key /mcp server.',
      'Always verify any Voice ID copied from an old tutorial against aivoicedb.com/scanner so you don’t ship a retiring Dec 31 default.',
    ],
    avoidMistakes: [
      'Don’t confuse a voice’s display name ("Brian") with its 20-character API voice_id — REST calls require the exact ID string.',
    ],
    faqs: [
      {
        q: 'Where do I find an ElevenLabs Voice ID for n8n or Vapi?',
        a: 'In ElevenLabs -> Voices -> click the three dots on any voice -> Copy Voice ID. Or copy verified active IDs directly from aivoicedb.com/voices without signing in first.',
      },
    ],
  },
  {
    slug: 'elevenlabs-voice-settings-cheat-sheet',
    title: 'ElevenLabs Voice Settings Cheat Sheet: Stability, Similarity, Style & Speed (2026)',
    shortTitle: 'Voice Settings Cheat Sheet',
    category: 'Technical & Migration',
    subtitle: 'Exact tested parameter presets by genre so your renders sound studio-ready on take one.',
    description:
      'Proven ElevenLabs stability, similarity_boost, style, and speed settings for YouTube Shorts, Vapi phone agents, audiobooks, horror, comedy characters, and ASMR.',
    primaryPickSlug: 'tim-hook',
    runnerUpSlugs: ['joseph', 'jake', 'nathan', 'summer'],
    targetAudience: 'ElevenLabs creators and API developers dialing in natural voice output',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'YouTube Shorts / Hooks (Tim Hook): stability 0.42 · similarity 0.80 · style 0.35 · speed 1.04',
      'Vapi / Retell Support Agents (Joseph): stability 0.58 · similarity 0.78 · style 0.15 · speed 1.00 (Flash v2.5)',
      'Dark Narration / Audiobooks (Jake / Colby / Don): stability 0.55 · similarity 0.82 · style 0.25 · speed 0.96',
      'Comedy Characters (Nathan / Nolan): stability 0.35–0.40 · similarity 0.85 · style 0.45 · speed 1.02',
      'Whisper ASMR / Sleep (Summer): stability 0.65 · similarity 0.85 · style 0.15 · speed 0.92',
    ],
    tips: [
      'Lower stability increases expressiveness and hook energy; higher stability eliminates erratic pauses on phone agents and sleep tracks.',
      'Keep similarity_boost between 0.75 and 0.85 — pushing to 1.0 can occasionally introduce studio-mic hiss.',
    ],
    avoidMistakes: [
      'Avoid setting style > 0.50 in production API calls — it increases latency and can create unnatural pitch swings.',
    ],
    faqs: [
      {
        q: 'What are the best ElevenLabs stability settings for realistic speech?',
        a: 'Use 0.40–0.45 for energetic Shorts and conversational creators (Tim Hook, Miles), 0.55–0.60 for phone agents and audiobooks (Joseph, Don, Jake), and 0.65 for whispered ASMR (Summer).',
      },
    ],
  },
  {
    slug: 'customer-service-ai-voice',
    title: 'Best ElevenLabs Voice for Customer Service, Customer Support & Call Centers (2026)',
    shortTitle: 'Customer Service & Support AI',
    category: 'Voice Agents & SaaS',
    subtitle: 'Proven across 415M+ yearly characters: empathetic, 8kHz phone-clear customer support voices.',
    description:
      'Compare the cleanest ElevenLabs voices for customer service, customer support desks, AI receptionists, IVR phone trees, and call-center automation using Flash v2.5.',
    primaryPickSlug: 'joseph',
    runnerUpSlugs: ['marcus', 'logan', 'noah', 'wesley'],
    targetAudience: 'Customer support teams, CX leaders, AI receptionist agencies, call-center builders',
    recommendedModel: 'eleven_flash_v2_5',
    keyCriteria: [
      'Calm, patient delivery that de-escalates frustrated callers naturally',
      'Zero muddiness on order numbers, confirmation codes, and street addresses over 8kHz cellular audio',
      'Proven at scale: Joseph (8fcyCHOzlKDlxh1InJSf) has generated 415M+ characters/yr across live support deployments',
    ],
    tips: [
      'Cast Joseph (8fcyCHOzlKDlxh1InJSf) as your primary customer service & technical support agent on Vapi, Retell, ElevenLabs Agents, or Twilio.',
      'Cast Marcus (egdQA558M1sKeWXK6DIf) for upbeat customer onboarding, welcome calls, and SaaS renewal outreach.',
      'Cast Wesley (L7tnZ2Iaul3XxXEBVYoz) for friendly regional Southern home-services receptionists (HVAC, roofing, clinics).',
    ],
    avoidMistakes: [
      'Never deploy customer support bots on retiring defaults Eric (cjVigY5qzO86Huf0OWal), Chris (iP95p4xoKVk53GoZ742B), or Sarah (EXAVITQu4vr4xnSDxMaL) — calls will fail after Dec 31, 2026.',
      'Keep style <= 0.15 and speed = 1.0 so short customer-service turns ("Happy to check that for you") sound genuinely helpful.',
    ],
    faqs: [
      {
        q: 'What is the best ElevenLabs voice for customer service and customer support?',
        a: 'Joseph - Customer Support Agent (8fcyCHOzlKDlxh1InJSf) is our #1 customer service voice with over 415 million annual characters generated, studio HQ acoustics, and crisp Flash v2.5 telephony clarity.',
      },
      {
        q: 'Which ElevenLabs voice works best for an AI receptionist or call center?',
        a: 'Use Joseph (8fcyCHOzlKDlxh1InJSf) for calm inbound customer support, Marcus (egdQA558M1sKeWXK6DIf) for upbeat appointment scheduling, or Noah (eZm9vdjYgL9PZKtf7XMM) for ultra-relaxed conversational help.',
      },
    ],
  },
  {
    slug: 'tiktok-and-reels-ai-voice',
    title: 'Best ElevenLabs Voices for TikTok, Instagram Reels & Viral Short-Form Video (2026)',
    shortTitle: 'TikTok & Instagram Reels',
    category: 'Short-Form & Social',
    subtitle: '206–215 WPM creator voices engineered for viral watch-time on TikTok and Reels.',
    description:
      'Hear high-retention ElevenLabs voices built specifically for TikTok storytime, Instagram Reels hooks, CapCut auto-captions, and faceless social growth.',
    primaryPickSlug: 'tim-hook',
    runnerUpSlugs: ['marcus', 'miles', 'nathan'],
    targetAudience: 'TikTok creators, Instagram Reels studios, short-form agencies, CapCut & Submagic editors',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'Immediate 2-second hook punch without robotic flat starts',
      '206–215 WPM cadence aligned to fast TikTok retention edits',
      'Distinct creator texture that breaks audience fatigue from retired stock voices',
    ],
    tips: [
      'Tim Hook (apOzcbHULxCnvWfHPd41, 215 WPM HQ) is specifically cloned and tuned for viral short-form storytelling.',
      'Pair Marcus (egdQA558M1sKeWXK6DIf, 206 WPM HQ) with listicles, news recaps, and educational Reels.',
      'Use Miles (vSjOBQp24DUB2COr2xI9, 212 WPM HQ) for laid-back lifestyle commentary and UGC hooks.',
    ],
    avoidMistakes: [
      'Avoid pacing slower than 180 WPM on TikTok hooks unless you are intentionally running an ASMR or horror account.',
    ],
    faqs: [
      {
        q: 'What is the best ElevenLabs voice for TikTok and Instagram Reels in 2026?',
        a: 'Tim Hook (apOzcbHULxCnvWfHPd41, 215 WPM HQ) leads for viral hooks and storytime, followed by Marcus (egdQA558M1sKeWXK6DIf) for crisp explainer Reels and Miles (vSjOBQp24DUB2COr2xI9) for smooth conversational TikToks.',
      },
    ],
  },
  {
    slug: 'commercial-and-ad-voiceover',
    title: 'Best ElevenLabs Voices for Commercials, Video Ads & Brand Voiceover (2026)',
    shortTitle: 'Commercials & Video Ads',
    category: 'Voice Agents & SaaS',
    subtitle: 'Studio HQ voices for Meta/YouTube ads, product launches, radio spots, and B2B VSLs.',
    description:
      'Compare auditioned ElevenLabs commercial voiceover picks — Marcus, Tim Hook, Colby, Seth, and Wesley — with exact Voice IDs and eleven_v4 settings.',
    primaryPickSlug: 'marcus',
    runnerUpSlugs: ['tim-hook', 'colby', 'seth', 'wesley'],
    targetAudience: 'Performance marketers, ad agencies, brand studios, local business media buyers',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'Broadcast-clean studio diction that mixes cleanly over commercial music',
      'Credible warmth and persuasion rather than cheesy car-dealership yelling',
      'Fast multi-hook script iteration for paid ad testing',
    ],
    tips: [
      'Use Marcus (egdQA558M1sKeWXK6DIf) for upbeat consumer, SaaS, and YouTube pre-roll commercials.',
      'Use Tim Hook (apOzcbHULxCnvWfHPd41) for high-energy DTC TikTok/Meta direct-response hooks.',
      'Use Colby (XXxEgZQUteXm4aqJs5PQ) or Wesley (L7tnZ2Iaul3XxXEBVYoz) for trusted Americana, outdoor, and regional home-service spots, and Seth (vubqaTMOTgKEEb0c70n1) for luxury/B2B executive ads.',
    ],
    avoidMistakes: [
      'Keep ad voiceovers under 75 words for a punchy 20–25 second spot — check timing in /tools/wpm-calculator first.',
    ],
    faqs: [
      {
        q: 'Which ElevenLabs voice sounds best for commercials and paid video ads?',
        a: 'Marcus (egdQA558M1sKeWXK6DIf) is our top all-around commercial voice; pair with Tim Hook (apOzcbHULxCnvWfHPd41) for fast social hooks, Colby (XXxEgZQUteXm4aqJs5PQ) for warm Americana brands, or Seth (vubqaTMOTgKEEb0c70n1) for executive B2B.',
      },
    ],
  },
  {
    slug: 'best-ai-voices-for-audiobooks',
    title: 'Best ElevenLabs Voices for Audiobooks, Fiction & Long-Form Narration (2026)',
    shortTitle: 'Audiobooks & Fiction',
    category: 'Long-Form & Audio',
    subtitle: 'Fatigue-free studio narrators (157–193 WPM) proven across tens of thousands of libraries.',
    description:
      'Audition the best ElevenLabs narrator voices for indie audiobooks, ElevenReader, fiction, Westerns, thrillers, and nonfiction chapters.',
    primaryPickSlug: 'colby',
    runnerUpSlugs: ['don', 'jake', 'logan', 'dean'],
    targetAudience: 'Indie authors, audiobook publishers, ElevenLabs Studio Projects producers',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'Zero ear fatigue across 6–12 hour finished book runtimes',
      'Natural 157–193 WPM literary rhythm with crisp dialogue transitions',
      'Consistent acoustic tone across long chapter renders in ElevenLabs Studio',
    ],
    tips: [
      'Colby (XXxEgZQUteXm4aqJs5PQ, 177 WPM) shines on Southern fiction, Westerns, memoirs, and warm literary prose.',
      'Don (8IbUB2LiiCZ85IJAHNnZ, 161 WPM, 66K+ saves) is the workhorse for general nonfiction and biographies.',
      'Jake (ev2kMR9ZJZZsemuogS5u, 193 WPM) and Dean (5OIl3MClvHTQsNIdLybn, 157 WPM) own thrillers, noir, and horror.',
    ],
    avoidMistakes: [
      'Always render a 5-minute test chapter and listen on both headphones and car speakers before batch-rendering a full manuscript.',
    ],
    faqs: [
      {
        q: 'Which ElevenLabs voices are best for full-length audiobooks?',
        a: 'Don (8IbUB2LiiCZ85IJAHNnZ, 66K+ saves, 161 WPM) for versatile nonfiction/fiction, Colby (XXxEgZQUteXm4aqJs5PQ, 177 WPM) for warm Southern/Americana storytelling, and Jake (ev2kMR9ZJZZsemuogS5u, 25K+ saves) for dark thrillers and mystery.',
      },
    ],
  },
  {
    slug: 'gaming-and-lore-youtube-voices',
    title: 'Best ElevenLabs Voices for Gaming YouTube, GTA VI News & Fantasy Lore (2026)',
    shortTitle: 'Gaming, GTA VI & Lore',
    category: 'Characters & Niche',
    subtitle: 'Distinct comedy characters, sharp gaming commentators, and epic RPG lore narrators.',
    description:
      'Compare ElevenLabs voices built for gaming news, GTA VI breakdowns, Elden Ring / RPG lore channels, and comedic gaming sketches.',
    primaryPickSlug: 'nathan',
    runnerUpSlugs: ['nolan', 'revenant', 'tim-hook', 'marcus'],
    targetAudience: 'Gaming YouTubers, GTA VI / FPS news channels, RPG lore creators, game studios',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'High-personality delivery that cuts through gameplay audio and sound effects',
      'Distinct comedic vs. epic registers depending on whether you run comedy or lore',
      'Fast WPM options for gaming news recaps and trailers',
    ],
    tips: [
      'Cast Nathan (g2W4HAjKvdW93AmsjsOx) for hilarious nerdy comedy skits and animated characters, or Nolan (R9EZoy8pXSL8Yh4yxiew, 31M chars/yr) for sarcastic gaming commentary.',
      'Cast Revenant (b3tuFWghbXYRa9Cs9MJf, 15K+ saves) for dramatic RPG/fantasy lore deep dives.',
      'Cast Tim Hook (apOzcbHULxCnvWfHPd41) or Marcus (egdQA558M1sKeWXK6DIf) for fast GTA VI news, patch breakdowns, and esports highlights.',
    ],
    avoidMistakes: [
      'Mix narration 3–4 dB above gameplay SFX so comedic punchlines and lore names stay crystal clear.',
    ],
    faqs: [
      {
        q: 'What is the best ElevenLabs voice for a gaming YouTube or lore channel?',
        a: 'Nathan (g2W4HAjKvdW93AmsjsOx) and Nolan (R9EZoy8pXSL8Yh4yxiew) dominate gaming comedy, Revenant (b3tuFWghbXYRa9Cs9MJf) leads fantasy/RPG lore, and Tim Hook (apOzcbHULxCnvWfHPd41) crushes fast gaming news & Shorts.',
      },
    ],
  },
  {
    slug: 'multilingual-ai-voiceover-and-dubbing',
    title: 'Best ElevenLabs Voices for Multilingual Dubbing & Global Channels (30+ Languages, 2026)',
    shortTitle: 'Multilingual & Dubbing (30+ Langs)',
    category: 'Technical & Migration',
    subtitle: 'Cross-lingual studio PVCs that retain crisp tone and pacing across Spanish, Portuguese, German, French, Japanese, and 30+ languages.',
    description:
      'Use studio-grade English ElevenLabs PVCs across 30+ languages on eleven_v4, eleven_v3, and eleven_flash_v2_5 for global YouTube dubbing, SaaS localization, and multilingual phone agents.',
    primaryPickSlug: 'marcus',
    runnerUpSlugs: ['joseph', 'tim-hook', 'jake', 'don'],
    targetAudience: 'Global faceless YouTube networks, Spanish/Portuguese/German dubbing studios, international SaaS & support teams',
    recommendedModel: 'eleven_v4',
    keyCriteria: [
      'Clean consonant articulation in English studio masters translates directly into clearer Spanish, German, Portuguese, and French cross-lingual synthesis',
      'Consistent timbre across English and localized tracks so multi-language brand channels share one recognizable host',
      'Compatible with both eleven_v4 (highest cross-lingual fidelity across 90+ languages) and eleven_flash_v2_5 (low-latency multilingual phone agents)',
    ],
    tips: [
      'Use Marcus (egdQA558M1sKeWXK6DIf, 206 WPM HQ) on eleven_v4 to localize daily tech, business, and explainer channels into Spanish, Portuguese, German, and French.',
      'Use Joseph (8fcyCHOzlKDlxh1InJSf, 177 WPM HQ) on eleven_flash_v2_5 for bilingual English/Spanish customer support and AI receptionists.',
      'Use Tim Hook (apOzcbHULxCnvWfHPd41, 215 WPM HQ) to dub high-retention Shorts into global markets while keeping fast hook pacing.',
    ],
    avoidMistakes: [
      'Never run translated scripts at literal English word counts — Spanish and German translations run 15–25% longer than English, so tighten localized drafts to match video cuts.',
      'Avoid cranking style above 0.35 on cross-lingual tracks; lower style (0.15–0.25) keeps non-English pronunciation tighter.',
    ],
    faqs: [
      {
        q: 'Can English ElevenLabs Professional Voice Clones speak Spanish, German, Portuguese, or French?',
        a: 'Yes. Using eleven_v4, eleven_v3, or eleven_flash_v2_5, studio-grade English PVCs like Marcus (egdQA558M1sKeWXK6DIf), Joseph (8fcyCHOzlKDlxh1InJSf), and Tim Hook (apOzcbHULxCnvWfHPd41) synthesize natural speech across 30+ to 90+ languages while keeping the same vocal identity.',
      },
      {
        q: 'Which ElevenLabs model should I pick for multilingual dubbing vs. bilingual voice agents?',
        a: 'Pick eleven_v4 for pre-rendered YouTube dubbing, courses, and ads where natural accent and emotion matter most; pick eleven_flash_v2_5 for real-time multilingual phone agents (Vapi, Retell, LiveKit) where ~75ms latency is critical.',
      },
    ],
  },
];

export const GUIDE_BY_SLUG = new Map(GUIDES.map((g) => [g.slug, g]));
