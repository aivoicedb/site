#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const RETIRING = [
  { id: 'nPczCjzI2devNBz1zQrb', name: 'Brian', rep: '8dEUmyPMdDdK91vboYih', repName: 'Sawyer (Infinity)', slug: 'brian', severity: 'dec31' },
  { id: 'TX3LPaxmHKxFdv7VOQHJ', name: 'Liam', rep: 'ktkP7Nsj67dw2zcplQYt', repName: 'Lawrence (Infinity)', slug: 'liam', severity: 'dec31' },
  { id: 'CwhRBWXzGAHq8TQ4Fs17', name: 'Roger', rep: 'gOupLcAkjEnguROwi4oS', repName: 'Darian (Infinity)', slug: 'roger', severity: 'dec31' },
  { id: 'bIHbv24MWmeRgasZH58o', name: 'Will', rep: '7QN34D2r3hCNwbOYIeK0', repName: 'Warren (Infinity)', slug: 'will', severity: 'dec31' },
  { id: 'cjVigY5qzO86Huf0OWal', name: 'Eric', rep: 'l7kNoIfnJKPg7779LI2t', repName: 'Eddie (Infinity)', slug: 'eric', severity: 'dec31' },
  { id: 'iP95p4xoKVk53GoZ742B', name: 'Chris', rep: 'AaOhDHYJ1XLZk74lXhdE', repName: 'Caleb (Infinity)', slug: 'chris', severity: 'dec31' },
  { id: 'pqHfZKP75CvOlQylNhV4', name: 'Bill', rep: 'FrS6cKLB1wg4WYgPa9GW', repName: 'Wyatt (Infinity)', slug: 'bill', severity: 'dec31' },
  { id: 'SOYHLrjzK2X1ezoPC6cr', name: 'Harry', rep: '10NkTYmU7tSz3Kkl3Lex', repName: 'Kaelen (Infinity)', slug: 'harry', severity: 'dec31' },
  { id: 'N2lVS1w4EtoT3dr4eOWO', name: 'Callum', rep: 'fs2OqxduwXgp9foh2xjK', repName: 'Callum (Infinity)', slug: 'callum', severity: 'dec31' },
  { id: 'JBFqnCBsd6RMkjVDRZzb', name: 'George', rep: '6WwXjDDEMyNmFG95zycZ', repName: 'Eldrin (Infinity)', slug: 'george', severity: 'dec31' },
  { id: 'onwK4e9ZLuTAKqWW03F9', name: 'Daniel', rep: 'fnYMz3F5gMEDGMWcH1ex', repName: 'Finley (Infinity)', slug: 'daniel', severity: 'dec31' },
  { id: 'IKne3meq5aSn9XLyUdCD', name: 'Charlie', rep: 'jSuBIjxMKhqIfb0wCK1F', repName: 'Baxter (Infinity)', slug: 'charlie', severity: 'dec31' },
  { id: 'EXAVITQu4vr4xnSDxMaL', name: 'Sarah', rep: 'OZ0L6eISlOejga3XjDFt', repName: 'Talia (Infinity)', slug: 'sarah', severity: 'dec31' },
  { id: 'cgSgspJ2msm6clMCkdW9', name: 'Jessica', rep: 'g7LVvkPWALzPxOQbF6OE', repName: 'Jade (Infinity)', slug: 'jessica', severity: 'dec31' },
  { id: 'FGY2WhTYpPnrIDTdsKH5', name: 'Laura', rep: 'WQP7cQUF5aAS6Axh5yaa', repName: 'Elara (Infinity)', slug: 'laura', severity: 'dec31' },
  { id: 'XrExE9yKIg1WjnnlVkGX', name: 'Matilda', rep: 'QtY3JBOUKEB5xzrRfOKc', repName: 'Maisie (Infinity)', slug: 'matilda', severity: 'dec31' },
  { id: 'SAz9YHcvj6GT2YYXdXww', name: 'River', rep: 'dvbL7qkNGZY1IqPGZAjM', repName: 'Elowen (Infinity)', slug: 'river', severity: 'dec31' },
  { id: 'Xb7hH8MSUJpSbSDYk0k2', name: 'Alice', rep: 'BFd5oBc2DDna33pSi4Gf', repName: 'Alicia (Infinity)', slug: 'alice', severity: 'dec31' },
  { id: 'pFZP5JQG7iQjIQuC4Bku', name: 'Lily', rep: '22N9cF8z0o7y23njdyaY', repName: 'Florence (Infinity)', slug: 'lily', severity: 'dec31' },
  // Legacy pre-2025 premade IDs
  { id: 'pNInz6obpgDQGcFmaJgB', name: 'Adam (Legacy)', rep: '8dEUmyPMdDdK91vboYih', repName: 'Sawyer (Infinity)', slug: null, severity: 'legacy' },
  { id: '21m00Tcm4TlvDq8ikWAM', name: 'Rachel (Legacy)', rep: 'OZ0L6eISlOejga3XjDFt', repName: 'Talia (Infinity)', slug: null, severity: 'legacy' },
  { id: 'ErXwobaYiN019PkySvjV', name: 'Antoni (Legacy)', rep: 'ktkP7Nsj67dw2zcplQYt', repName: 'Lawrence (Infinity)', slug: null, severity: 'legacy' },
  { id: 'TxGEqnHWrfWFTfGW9XjX', name: 'Josh (Legacy)', rep: 'gOupLcAkjEnguROwi4oS', repName: 'Darian (Infinity)', slug: null, severity: 'legacy' },
  { id: 'VR6AewLTigWG4xSOukaG', name: 'Arnold (Legacy)', rep: 'FrS6cKLB1wg4WYgPa9GW', repName: 'Wyatt (Infinity)', slug: null, severity: 'legacy' },
  { id: 'AZnzlk1XvdvUeBnXmlld', name: 'Domi (Legacy)', rep: 'WQP7cQUF5aAS6Axh5yaa', repName: 'Elara (Infinity)', slug: null, severity: 'legacy' },
  { id: 'MF3mGyEYCl7XYWbV9V6O', name: 'Elli (Legacy)', rep: 'g7LVvkPWALzPxOQbF6OE', repName: 'Jade (Infinity)', slug: null, severity: 'legacy' },
  { id: 'yoZ06aMxZJJ28mfd3POQ', name: 'Sam (Legacy)', rep: '7QN34D2r3hCNwbOYIeK0', repName: 'Warren (Infinity)', slug: null, severity: 'legacy' },
  { id: '2EiwWnXFnvU5JabPnv8n', name: 'Clyde (Legacy)', rep: '10NkTYmU7tSz3Kkl3Lex', repName: 'Kaelen (Infinity)', slug: null, severity: 'legacy' },
];

const IGNORE_DIRS = new Set(['.git', 'node_modules', 'dist', 'build', '.next', '.astro', '.venv', 'venv', '__pycache__', '.local']);
const BINARY_EXTS = new Set(['.mp3', '.wav', '.png', '.jpg', '.jpeg', '.gif', '.webp', '.pdf', '.zip', '.woff', '.woff2', '.ico', '.mp4', '.mov']);

const args = process.argv.slice(2);
const jsonMode = args.includes('--json');
const fixMode = args.includes('--fix');
const targetArg = args.find((a) => !a.startsWith('-')) || '.';
const targetPath = path.resolve(targetArg);

function walk(dir, files = []) {
  const stat = fs.statSync(dir);
  if (stat.isFile()) {
    files.push(dir);
    return files;
  }
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!IGNORE_DIRS.has(entry.name)) walk(path.join(dir, entry.name), files);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (!BINARY_EXTS.has(ext)) files.push(path.join(dir, entry.name));
    }
  }
  return files;
}

const files = walk(targetPath);
const findings = [];
let filesPatched = 0;

for (const file of files) {
  let content;
  try {
    const stat = fs.statSync(file);
    if (stat.size > 2 * 1024 * 1024) continue;
    content = fs.readFileSync(file, 'utf8');
  } catch {
    continue;
  }

  let updated = content;
  let fileChanged = false;
  const lines = content.split(/\r?\n/);

  for (const item of RETIRING) {
    if (!content.includes(item.id)) continue;
    lines.forEach((line, idx) => {
      if (line.includes(item.id)) {
        findings.push({
          file: path.relative(process.cwd(), file) || file,
          line: idx + 1,
          voiceName: item.name,
          oldVoiceId: item.id,
          severity: item.severity,
          officialReplacementName: item.repName,
          officialReplacementId: item.rep,
          guideUrl: item.slug ? `https://aivoicedb.com/replace/${item.slug}` : 'https://aivoicedb.com/dec-31',
        });
      }
    });
    if (fixMode) {
      updated = updated.split(item.id).join(item.rep);
      fileChanged = true;
    }
  }

  if (fixMode && fileChanged) {
    fs.writeFileSync(file, updated, 'utf8');
    filesPatched++;
  }
}

if (jsonMode) {
  console.log(JSON.stringify({ scannedFiles: files.length, findings, filesPatched }, null, 2));
  process.exit(findings.length > 0 && !fixMode ? 1 : 0);
}

console.log(`\nAIVoiceDB ElevenLabs Dec 31, 2026 Audit — scanned ${files.length} files\n`);
if (findings.length === 0) {
  console.log('✓ Clean! Zero retiring ElevenLabs Default Voice IDs found.\n');
  process.exit(0);
}

for (const f of findings) {
  const tag = f.severity === 'dec31' ? '[DEC 31 CUTOFF]' : '[LEGACY PREMADE]';
  console.log(`${tag} ${f.file}:${f.line}`);
  console.log(`  Old: ${f.voiceName} (${f.oldVoiceId})`);
  console.log(`  Fix: ${f.officialReplacementName} (${f.officialReplacementId})`);
  console.log(`  Guide & audio auditions: ${f.guideUrl}\n`);
}

if (fixMode) {
  console.log(`Patched ${filesPatched} file(s) with official ElevenLabs Infinity free-tier replacement IDs.`);
} else {
  console.log(`Found ${findings.length} deprecated reference(s). Re-run with --fix to swap to official Infinity IDs.`);
  console.log(`Audition paid Voice Library upgrades or connect zero-key MCP: https://aivoicedb.com/mcp\n`);
  process.exit(1);
}
