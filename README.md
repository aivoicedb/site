# AIVoiceDB

Independent ElevenLabs Voice Library casting index, auditioned MP3 previews, measured WPM research & calculator, December 31, 2026 Default Voice retirement replacements, platform playbooks (Vapi, Retell, n8n, CapCut, HeyGen, LiveKit, Home Assistant, GoHighLevel), interactive code/n8n scanner, and free zero-key Streamable HTTP MCP server.

## Stack
- **Site & Edge Worker:** Astro 5 + `@astrojs/cloudflare` (Cloudflare Workers static assets + live Worker for `/mcp` and `/api/event`)
- **CLI:** Zero-dependency `packages/audit-cli` (`npx aivoicedb-audit .`)
- **AI Search (AEO):** `/ai.txt`, `/llms.txt`, `/llms-full.txt`, `/voices.json`, `/dec-31.json`, `.md` twins across voices, replacements, guides, platforms, sounds, and WPM research; `robots.txt` welcoming `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `Claude-SearchBot`, `PerplexityBot`

## Commands
```bash
pnpm dev        # Run locally on http://localhost:4321
pnpm build      # Build static pages + Cloudflare Worker bundle
pnpm check      # Astro + TypeScript diagnostics
pnpm deploy     # Build and deploy to Cloudflare Workers
```
