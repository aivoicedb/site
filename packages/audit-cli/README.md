# aivoicedb-audit

Zero-dependency CLI to find **ElevenLabs Default Voice IDs retiring on December 31, 2026** (plus pre-2025 legacy premade IDs like Adam and Rachel) inside any codebase, `.env`, Vapi/Retell config, or n8n workflow export.

## Usage

```bash
# Audit current repository (exits 1 if deprecated IDs are found — CI friendly)
npx aivoicedb-audit .

# Machine-readable JSON output
npx aivoicedb-audit . --json

# Auto-replace with ElevenLabs' official Infinity (∞) IDs (paid plan required for Voice Library API calls)
npx aivoicedb-audit . --fix
```

## Links
- Full 19-voice Dec 31 migration table & audio comparisons: https://aivoicedb.com/dec-31
- Browser paste-in scanner: https://aivoicedb.com/scanner
- Free zero-key MCP server for Claude Code / Cursor / Codex: https://aivoicedb.com/mcp
