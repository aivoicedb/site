#!/usr/bin/env node
/**
 * Submit all AIVoiceDB URLs to IndexNow (Bing -> powers ChatGPT Search & Perplexity indexing).
 * Run ONLY after aivoicedb.com is live on Cloudflare!
 *
 * Usage:
 *   node scripts/indexnow-submit.mjs --dry-run
 *   node scripts/indexnow-submit.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'aivoicedb.com';
const KEY = 'aivoicedb-indexnow-20261204-key';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const dryRun = process.argv.includes('--dry-run');

const sitemapPath = path.resolve('dist/sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  console.error('dist/sitemap.xml not found. Run `pnpm build` first.');
  process.exit(1);
}

const xml = fs.readFileSync(sitemapPath, 'utf8');
const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

if (dryRun) {
  console.log(`[DRY RUN] Would submit ${urlList.length} URLs to https://api.indexnow.org/indexnow`);
  console.log(`Key location: ${KEY_LOCATION}`);
  console.log('Sample URLs:', urlList.slice(0, 8));
  process.exit(0);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`IndexNow response: HTTP ${res.status} (${urlList.length} URLs submitted)`);
const txt = await res.text();
if (txt) console.log(txt);
if (!res.ok) process.exit(1);
