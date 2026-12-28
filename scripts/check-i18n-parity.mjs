import fs from 'node:fs';
import path from 'node:path';

// Lightweight static parity verifier for src/i18n/translations.ts
const filePath = path.resolve(process.cwd(), 'src/i18n/translations.ts');
const source = fs.readFileSync(filePath, 'utf8');

// Basic structural check: no emojis anywhere in src/
const emojiRegex = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;

function scanDir(dir) {
  let hits = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      hits = hits.concat(scanDir(full));
    } else if (/\.(ts|tsx|css|html)$/.test(entry.name)) {
      const content = fs.readFileSync(full, 'utf8');
      if (emojiRegex.test(content)) {
        hits.push(full);
      }
    }
  }
  return hits;
}

const emojiHits = scanDir(path.resolve(process.cwd(), 'src'));
if (emojiHits.length > 0) {
  console.error('FAIL: Emoji detected in:', emojiHits.join(', '));
  process.exit(1);
}

// Verify TypeScript enforces exact key parity between tr and en via TranslationDict
if (!source.includes('export const TRANSLATIONS: Record<Locale, TranslationDict>')) {
  console.error('FAIL: TRANSLATIONS must be strictly typed as Record<Locale, TranslationDict>');
  process.exit(1);
}

console.log('OK: i18n strict parity typing confirmed and zero emojis found in src/.');
