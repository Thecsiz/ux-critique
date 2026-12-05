#!/usr/bin/env node
// Extracts all current subcategories grouped by category.
// Usage: node _tools/extract-subcategories.js
// Output: _tools/output/subcategories-by-category.json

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
    let value = line.slice(colonIdx + 1).trim();
    // Strip surrounding quotes
    if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
    fm[key] = value;
  }
  return fm;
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
const byCategory = {};

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const fm = extractFrontmatter(content);
  if (!fm) continue;
  const cat = fm.category || 'Unknown';
  const sub = fm.subcategory || 'Unknown';
  if (!byCategory[cat]) byCategory[cat] = {};
  byCategory[cat][sub] = (byCategory[cat][sub] || 0) + 1;
}

// Convert to sorted arrays per category
const result = {};
for (const [cat, subs] of Object.entries(byCategory).sort()) {
  result[cat] = Object.entries(subs)
    .sort((a, b) => b[1] - a[1])
    .map(([sub, count]) => ({ subcategory: sub, count }));
}

fs.mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = path.join(OUTPUT_DIR, 'subcategories-by-category.json');
fs.writeFileSync(outPath, JSON.stringify(result, null, 2));

const totalSubs = Object.values(result).reduce((sum, subs) => sum + subs.length, 0);
console.log(`Extracted ${totalSubs} unique subcategories across ${Object.keys(result).length} categories`);
console.log(`Output: ${outPath}`);
