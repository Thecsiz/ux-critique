#!/usr/bin/env node
// Reads all UX-NNN-*.md files, extracts tags from frontmatter, outputs sorted frequency list.
// Usage: node _tools/extract-tags.js
// Output: _tools/output/tags-frequency.json

const fs = require('fs');
const path = require('path');

const REPO_ROOT = path.join(__dirname, '..');
const KB_ROOT = path.join(REPO_ROOT, 'skills', 'ux-critique', 'kb');
const OUTPUT_DIR = path.join(__dirname, 'output');

function extractFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return null;
  const fm = {};
  for (const line of match[1].split('\n')) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    const value = line.slice(colonIdx + 1).trim();
    fm[key] = value;
  }
  return fm;
}

function parseTags(tagsStr) {
  // Tags are inline array: [tag1, tag2, tag3]
  const match = tagsStr.match(/\[(.+)\]/);
  if (!match) return [];
  return match[1].split(',').map(t => t.trim());
}

function walkDir(dir, results = []) {
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    const stat = fs.statSync(full);
    if (stat.isDirectory() && !entry.startsWith('_') && !entry.startsWith('.')) {
      walkDir(full, results);
    } else if (entry.match(/^UX-\d+.*\.md$/)) {
      results.push(full);
    }
  }
  return results;
}

const files = walkDir(KB_ROOT);
const tagFreq = {};
const tagToEntries = {};

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const fm = extractFrontmatter(content);
  if (!fm || !fm.tags) continue;
  const tags = parseTags(fm.tags);
  const entryId = fm.id || path.basename(file);
  for (const tag of tags) {
    tagFreq[tag] = (tagFreq[tag] || 0) + 1;
    if (!tagToEntries[tag]) tagToEntries[tag] = [];
    tagToEntries[tag].push(entryId);
  }
}

const sorted = Object.entries(tagFreq)
  .sort((a, b) => b[1] - a[1])
  .map(([tag, count]) => ({ tag, count, entries: tagToEntries[tag] }));

fs.mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = path.join(OUTPUT_DIR, 'tags-frequency.json');
fs.writeFileSync(outPath, JSON.stringify(sorted, null, 2));

console.log(`Extracted ${sorted.length} unique tags from ${files.length} entries`);
console.log(`Output: ${outPath}`);
