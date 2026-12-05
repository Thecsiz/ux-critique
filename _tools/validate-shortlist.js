#!/usr/bin/env node
// Validates skills/ux-critique/KB-SHORTLIST.md against the on-disk KB.
// Read-only. No mutations.
// Checks:
//   1. Every `category/UX-NNN-slug.md` entry listed in KB-SHORTLIST.md exists on disk.
//   2. Each existing entry has `practicality: 4` or `5`.
//   3. The `id:` frontmatter field matches the UX-NNN in the filename.
// Exits 0 on success, 1 on any failure.
// Usage: node _tools/validate-shortlist.js [--verbose]

const fs = require('fs');
const path = require('path');

const REPO_ROOT = path.join(__dirname, '..');
const KB_ROOT = path.join(REPO_ROOT, 'skills', 'ux-critique', 'kb');
const SHORTLIST = path.join(REPO_ROOT, 'skills/ux-critique/KB-SHORTLIST.md');
const VERBOSE = process.argv.includes('--verbose');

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

function parseShortlist(content) {
  // Matches backtick-wrapped relative paths like `category-dir/UX-NNN-slug.md`
  const rowRegex = /`([a-z0-9-]+\/UX-\d{3}-[a-z0-9-]+\.md)`/g;
  const entries = [];
  let m;
  while ((m = rowRegex.exec(content)) !== null) {
    entries.push(m[1]);
  }
  return entries;
}

function main() {
  if (!fs.existsSync(SHORTLIST)) {
    console.error(`FAIL  Shortlist not found at ${SHORTLIST}`);
    process.exit(1);
  }

  const shortlistText = fs.readFileSync(SHORTLIST, 'utf8');
  const entries = parseShortlist(shortlistText);

  if (entries.length === 0) {
    console.error('FAIL  No entries parsed from KB-SHORTLIST.md — check format.');
    process.exit(1);
  }

  const missing = [];
  const lowPracticality = [];
  const idMismatches = [];
  const unreadable = [];

  for (const relPath of entries) {
    const absPath = path.join(KB_ROOT, relPath);

    if (!fs.existsSync(absPath)) {
      missing.push(relPath);
      continue;
    }

    let content;
    try {
      content = fs.readFileSync(absPath, 'utf8');
    } catch (e) {
      unreadable.push({ path: relPath, err: e.message });
      continue;
    }

    const fm = extractFrontmatter(content);
    if (!fm) {
      unreadable.push({ path: relPath, err: 'no frontmatter' });
      continue;
    }

    const practicality = parseInt(fm.practicality, 10);
    if (!(practicality === 4 || practicality === 5)) {
      lowPracticality.push({ path: relPath, practicality: fm.practicality });
    }

    const filenameId = path.basename(relPath).match(/^(UX-\d{3})-/)?.[1];
    if (filenameId && fm.id && fm.id !== filenameId) {
      idMismatches.push({ path: relPath, filenameId, frontmatterId: fm.id });
    }

    if (VERBOSE) {
      console.log(`ok    ${relPath}  (p=${fm.practicality}, id=${fm.id})`);
    }
  }

  const total = entries.length;
  const failed = missing.length + lowPracticality.length + idMismatches.length + unreadable.length;
  const ok = total - failed;

  console.log('');
  console.log(`KB-SHORTLIST.md validation`);
  console.log(`  Total entries parsed: ${total}`);
  console.log(`  OK:                   ${ok}`);
  console.log(`  Missing on disk:      ${missing.length}`);
  console.log(`  Low practicality:     ${lowPracticality.length}`);
  console.log(`  ID mismatch:          ${idMismatches.length}`);
  console.log(`  Unreadable:           ${unreadable.length}`);

  if (missing.length) {
    console.log('\nMISSING ON DISK:');
    for (const p of missing) console.log(`  - ${p}`);
  }
  if (lowPracticality.length) {
    console.log('\nLOW PRACTICALITY (must be 4 or 5):');
    for (const { path: p, practicality } of lowPracticality) {
      console.log(`  - ${p}  (practicality=${practicality})`);
    }
  }
  if (idMismatches.length) {
    console.log('\nID MISMATCH (filename UX-NNN does not match frontmatter id):');
    for (const { path: p, filenameId, frontmatterId } of idMismatches) {
      console.log(`  - ${p}  (filename=${filenameId}, frontmatter=${frontmatterId})`);
    }
  }
  if (unreadable.length) {
    console.log('\nUNREADABLE:');
    for (const { path: p, err } of unreadable) console.log(`  - ${p}  (${err})`);
  }

  if (failed > 0) {
    console.log(`\nFAIL  ${failed} issue(s) found.`);
    process.exit(1);
  }
  console.log('\nPASS  All shortlist entries valid.');
}

main();
