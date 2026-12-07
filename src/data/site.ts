export const SITE = {
  name: 'AIVoiceDB',
  tagline: 'Auditioned ElevenLabs Voice Directory, Dec 31 Migration Guide & MCP Server',
  description:
    'Independent casting index of vetted ElevenLabs Voice Library voices with playable MP3 previews, measured WPM, honest casting notes, Dec 31, 2026 Default Voice replacements, a paste-in code/n8n scanner, and a zero-key MCP server.',
  domain: 'aivoicedb.com',
  url: 'https://aivoicedb.com',
  githubOrg: 'https://github.com/aivoicedb',
  mcpEndpoint: 'https://aivoicedb.com/mcp',
  cliPackage: 'aivoicedb-audit',
  contactEmail: 'hello@aivoicedb.com',
  cutoffDate: '2026-12-31',
  cutoffLabel: 'December 31, 2026',
  lastVerified: '2026-12-07',
  indexNowKey: 'aivoicedb-indexnow-20261204-key',
} as const;

export interface PartnerLink {
  key: string;
  label: string;
  cta: string;
  /** Replace with your approved organic PartnerStack / SaaS partner URL (never run paid ads to ElevenLabs affiliate links). */
  url: string;
  isAffiliate: boolean;
}

/**
 * Config-driven organic partner & referral links.
 * Swap `url` and set `isAffiliate: true` as each partner program is approved (zero template edits needed).
 */
export const AFFILIATES = {
  elevenlabs: {
    key: 'elevenlabs',
    label: 'ElevenLabs',
    cta: 'Get ElevenLabs API Key ↗',
    url: 'https://try.elevenlabs.io/xw1yzu6a8l1s',
    isAffiliate: true,
  },
  vapi: {
    key: 'vapi',
    label: 'Vapi AI',
    cta: 'Launch on Vapi AI ↗',
    url: 'https://vapi.ai/?aff=aivoicedb',
    isAffiliate: true,
  },
  retell: {
    key: 'retell',
    label: 'Retell AI',
    cta: 'Launch on Retell AI ↗',
    url: 'https://www.retellai.com/',
    isAffiliate: false,
  },
  n8n: {
    key: 'n8n',
    label: 'n8n',
    cta: 'Build on n8n Cloud ↗',
    url: 'https://n8n.io/',
    isAffiliate: false,
  },
  make: {
    key: 'make',
    label: 'Make.com',
    cta: 'Build on Make.com ↗',
    url: 'https://www.make.com/',
    isAffiliate: false,
  },
  gohighlevel: {
    key: 'gohighlevel',
    label: 'GoHighLevel',
    cta: 'Try GoHighLevel ↗',
    url: 'https://www.gohighlevel.com/?fp_ref=aivoicedb',
    isAffiliate: true,
  },
  heygen: {
    key: 'heygen',
    label: 'HeyGen',
    cta: 'Try HeyGen ↗',
    url: 'https://www.heygen.com/',
    isAffiliate: false,
  },
  capcut: {
    key: 'capcut',
    label: 'CapCut',
    cta: 'Open CapCut ↗',
    url: 'https://www.capcut.com/',
    isAffiliate: false,
  },
  livekit: {
    key: 'livekit',
    label: 'LiveKit',
    cta: 'Build on LiveKit Cloud ↗',
    url: 'https://livekit.io/',
    isAffiliate: false,
  },
} as const satisfies Record<string, PartnerLink>;

export type AffiliateKey = keyof typeof AFFILIATES;

export const PLATFORM_AFFILIATE_MAP: Record<string, AffiliateKey> = {
  vapi: 'vapi',
  'retell-ai': 'retell',
  'elevenlabs-agents': 'elevenlabs',
  n8n: 'n8n',
  'make-com': 'make',
  gohighlevel: 'gohighlevel',
  'heygen-and-synthesia': 'heygen',
  'capcut-and-opusclip': 'capcut',
  'livekit-and-pipecat': 'livekit',
};

export function partnerRel(link: PartnerLink): string {
  return link.isAffiliate ? 'noopener noreferrer sponsored' : 'noopener noreferrer';
}
