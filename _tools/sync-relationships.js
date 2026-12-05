#!/usr/bin/env node
// Reads _taxonomy/relationships.json and writes the derived `related` field
// into each affected entry's frontmatter. This is the ONLY script that writes
// relationship data to entries.
// Usage: node _tools/sync-relationships.js [--dry-run]

const fs = require('fs');
const path = require('path');

const REPO_ROOT = path.join(__dirname, '..');
const KB_ROOT = path.join(REPO_ROOT, 'skills', 'ux-critique', 'kb');

function loadJSON(filePath) {
  try { return JSON.parse(fs.readFileSync(filePath, 'utf8')); }
  catch (e) { console.error(`Could not load ${filePath}: ${e.message}`); process.exit(1); }
}

const relData = loadJSON(path.join(KB_ROOT, '_taxonomy/relationships.json'));
const relationships = relData.relationships;

// Build a map: entryId → list of related entries (with type)
const relMap = {};
for (const rel of relationships) {
  if (!rel.from || !rel.to || !rel.type) {
    console.warn(`Invalid relationship entry: ${JSON.stringify(rel)}`);
    continue;
  }

  if (!relMap[rel.from]) relMap[rel.from] = [];
  relMap[rel.from].push({ id: rel.to, type: rel.type });

  // Bidirectional types: complements, contradicts
  if (rel.type === 'complements' || rel.type === 'contradicts') {
    if (!relMap[rel.to]) relMap[rel.to] = [];
    relMap[rel.to].push({ id: rel.from, type: rel.type });
  }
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

function getEntryId(content) {
  const match = content.match(/^---\n[\s\S]*?id:\s*(\S+)[\s\S]*?\n---/);
  return match ? match[1] : null;
}

function setRelatedInFrontmatter(content, related) {
  // Split into frontmatter block and body — operate ONLY on frontmatter to avoid
  // matching --- horizontal rules in the content body.
  const fmMatch = content.match(/^(---\n)([\s\S]*?)(\n---\n)([\s\S]*)$/);
  if (!fmMatch) return content;

  const [, open, fmBody, close, body] = fmMatch;

  // Remove existing `related:` block (multi-line YAML list)
  const cleanedFm = fmBody.replace(/^related:(\n  - [\s\S]*?)+(?=\n\S|\n*$)/m, '').trimEnd();

  // Build new related block
  let relBlock = '';
  if (related && related.length > 0) {
    relBlock = '\nrelated:\n' + related.map(r => `  - id: ${r.id}\n    type: ${r.type}`).join('\n');
  }

  return open + cleanedFm + relBlock + close + body;
}

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const files = walkDir(KB_ROOT);

let updatedCount = 0;
let unknownIds = new Set();

// Validate all IDs in relationships.json exist
const allIds = new Set();
for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const id = getEntryId(content);
  if (id) allIds.add(id);
}

for (const rel of relationships) {
  if (!allIds.has(rel.from)) unknownIds.add(rel.from);
  if (!allIds.has(rel.to)) unknownIds.add(rel.to);
}
if (unknownIds.size > 0) {
  console.warn(`Warning: ${unknownIds.size} unknown IDs in relationships.json: ${[...unknownIds].join(', ')}`);
}

// Update entries
for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const id = getEntryId(content);
  if (!id) continue;

  const related = relMap[id];
  const newContent = setRelatedInFrontmatter(content, related || null);

  if (newContent !== content) {
    updatedCount++;
    const rel = path.relative(KB_ROOT, file);
    console.log(`${dryRun ? '[DRY RUN] ' : ''}Updated: ${rel} (${related?.length || 0} related)`);
    if (!dryRun) {
      fs.writeFileSync(file, newContent);
    }
  }
}

console.log(`\n${dryRun ? 'DRY RUN — ' : ''}Updated ${updatedCount} entries with relationship data.`);
if (unknownIds.size === 0) console.log('All relationship IDs validated successfully.');
