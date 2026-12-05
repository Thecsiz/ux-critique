#!/usr/bin/env node
// Generates candidate relationship pairs using three strategies:
// 1. Tag overlap (entries sharing 2+ canonical tags)
// 2. Named principle matching (same principle name in title)
// 3. Same subcategory across categories
// Usage: node _tools/candidate-relationships.js
// Output: _tools/output/relationship-candidates.json

const fs = require('fs');
const path = require('path');

const REPO_ROOT = path.join(__dirname, '..');
const KB_ROOT = path.join(REPO_ROOT, 'skills', 'ux-critique', 'kb');
const OUTPUT_DIR = path.join(__dirname, 'output');

// Known principle names to match across entries
const KNOWN_PRINCIPLES = [
  "Fitts", "Hick", "Miller", "Zeigarnik", "Von Restorff",
  "Gestalt", "Proximity", "Similarity", "Closure", "Continuity",
  "Aesthetic-Usability", "Paradox of Choice", "Doherty", "Jakob",
  "Serial Position", "Peak-End", "Anchoring", "Loss Aversion"
];

function extractFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return null;
  const fm = {};
  for (const line of match[1].split('\n')) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    let value = line.slice(colonIdx + 1).trim();
    if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
    fm[key] = value;
  }
  return fm;
}

function parseTags(tagsStr) {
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
const entries = [];

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const fm = extractFrontmatter(content);
  if (!fm) continue;
  entries.push({
    id: fm.id,
    title: fm.title || '',
    category: fm.category || '',
    subcategory: fm.subcategory || '',
    tags: fm.tags ? parseTags(fm.tags) : [],
    file: path.relative(KB_ROOT, file)
  });
}

const candidates = [];
const seen = new Set();

function addCandidate(a, b, reason, sharedContext) {
  const key = [a.id, b.id].sort().join('|');
  if (seen.has(key)) return;
  seen.add(key);
  candidates.push({ from: a.id, to: b.id, reason, sharedContext, fromTitle: a.title, toTitle: b.title });
}

// Strategy 1: Tag overlap (2+ shared tags)
for (let i = 0; i < entries.length; i++) {
  for (let j = i + 1; j < entries.length; j++) {
    const a = entries[i], b = entries[j];
    const shared = a.tags.filter(t => b.tags.includes(t));
    if (shared.length >= 2) {
      addCandidate(a, b, 'tag-overlap', `Shared tags: ${shared.join(', ')}`);
    }
  }
}

// Strategy 2: Named principle in title
for (const principle of KNOWN_PRINCIPLES) {
  const matching = entries.filter(e => e.title.includes(principle));
  for (let i = 0; i < matching.length; i++) {
    for (let j = i + 1; j < matching.length; j++) {
      addCandidate(matching[i], matching[j], 'named-principle', `Both reference: ${principle}`);
    }
  }
}

// Strategy 3: Same subcategory, different category
const bySub = {};
for (const e of entries) {
  const key = e.subcategory.toLowerCase().trim();
  if (!bySub[key]) bySub[key] = [];
  bySub[key].push(e);
}
for (const [sub, group] of Object.entries(bySub)) {
  if (group.length < 2) continue;
  const crossCategory = group.filter((e, i, arr) => arr.some(o => o.category !== e.category));
  for (let i = 0; i < crossCategory.length; i++) {
    for (let j = i + 1; j < crossCategory.length; j++) {
      if (crossCategory[i].category !== crossCategory[j].category) {
        addCandidate(crossCategory[i], crossCategory[j], 'cross-category-subcategory', `Same subcategory "${sub}" across different categories`);
      }
    }
  }
}

// Sort by reason then by IDs
candidates.sort((a, b) => a.reason.localeCompare(b.reason) || a.from.localeCompare(b.from));

fs.mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = path.join(OUTPUT_DIR, 'relationship-candidates.json');
fs.writeFileSync(outPath, JSON.stringify(candidates, null, 2));

console.log(`Generated ${candidates.length} candidate relationships`);
console.log(`  Tag overlap: ${candidates.filter(c => c.reason === 'tag-overlap').length}`);
console.log(`  Named principle: ${candidates.filter(c => c.reason === 'named-principle').length}`);
console.log(`  Cross-category subcategory: ${candidates.filter(c => c.reason === 'cross-category-subcategory').length}`);
console.log(`Output: ${outPath}`);
