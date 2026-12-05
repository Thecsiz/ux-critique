#!/usr/bin/env node
// Build kb-ids.json — a flat lookup of every UX-NNN entry for the cite-or-skip validator.
// Walks all category folders, parses frontmatter, writes a sorted JSON index.
// Output: _tools/output/kb-ids.json  (the shipped copy lives at skills/ux-critique/kb-ids.json)
// Usage: node _tools/build-kb-ids.js [--verbose]
//        node _tools/build-kb-ids.js --check   # exit nonzero if the shipped skill copy is stale

const fs = require('fs');
const path = require('path');

const REPO_ROOT = path.join(__dirname, '..');
const KB_ROOT = path.join(REPO_ROOT, 'skills', 'ux-critique', 'kb');
const OUTPUT_DIR = path.join(__dirname, 'output');
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'kb-ids.json');
const SHIPPED_FILE = path.join(REPO_ROOT, 'skills/ux-critique/kb-ids.json');
const VERBOSE = process.argv.includes('--verbose');
const CHECK = process.argv.includes('--check');
const VERIFIABILITY_ENUM = new Set(['checkable', 'felt', 'mixed']);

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

function isEntryFile(name) {
  return /^UX-\d{3,4}-.*\.md$/.test(name);
}

function isCategoryDir(name) {
  // Skip dotfiles, underscore-prefixed (_taxonomy, _tools), node_modules, docs, skills
  if (name.startsWith('.') || name.startsWith('_')) return false;
  if (['docs', 'skills', 'node_modules'].includes(name)) return false;
  return true;
}

function walk() {
  const entries = [];
  const categories = fs.readdirSync(KB_ROOT, { withFileTypes: true })
    .filter(d => d.isDirectory() && isCategoryDir(d.name))
    .map(d => d.name);

  for (const cat of categories) {
    const catPath = path.join(KB_ROOT, cat);
    const files = fs.readdirSync(catPath).filter(isEntryFile);
    for (const file of files) {
      const filePath = path.join(catPath, file);
      const content = fs.readFileSync(filePath, 'utf8');
      const fm = extractFrontmatter(content);
      if (!fm) {
        console.warn(`  WARN: no frontmatter — ${cat}/${file}`);
        continue;
      }
      if (!fm.id) {
        console.warn(`  WARN: missing id — ${cat}/${file}`);
        continue;
      }
      entries.push({
        id: fm.id,
        title: fm.title || '(untitled)',
        category: fm.category || cat,
        category_slug: cat,
        practicality: fm.practicality ? Number(fm.practicality) : null,
        verifiability: fm.verifiability || null,
        file: `${cat}/${file}`,
      });
    }
  }
  return entries;
}

function detectDuplicates(entries) {
  const seen = new Map();
  const dupes = [];
  for (const e of entries) {
    if (seen.has(e.id)) {
      dupes.push({ id: e.id, files: [seen.get(e.id), e.file] });
    } else {
      seen.set(e.id, e.file);
    }
  }
  return dupes;
}

function detectGaps(entries) {
  const ids = entries.map(e => {
    const m = e.id.match(/^UX-(\d+)$/);
    return m ? parseInt(m[1], 10) : null;
  }).filter(n => n !== null).sort((a, b) => a - b);
  if (ids.length === 0) return { highest: 0, gaps: [] };
  const highest = ids[ids.length - 1];
  const present = new Set(ids);
  const gaps = [];
  for (let i = 1; i <= highest; i++) {
    if (!present.has(i)) gaps.push(`UX-${String(i).padStart(3, '0')}`);
  }
  return { highest, gaps };
}

function main() {
  console.log('Building kb-ids.json…');
  const entries = walk();
  console.log(`  parsed: ${entries.length} entries`);
  const badVerif = entries.filter(e => e.verifiability && !VERIFIABILITY_ENUM.has(e.verifiability));
  if (badVerif.length) {
    console.warn(`  WARN: ${badVerif.length} entr(ies) with non-enum verifiability:`);
    for (const e of badVerif) console.warn(`    ${e.id}: "${e.verifiability}"`);
  }

  const dupes = detectDuplicates(entries);
  if (dupes.length > 0) {
    console.error('  ERROR: duplicate IDs found:');
    for (const d of dupes) console.error(`    ${d.id}: ${d.files.join(' AND ')}`);
    process.exit(1);
  }

  const { highest, gaps } = detectGaps(entries);
  if (gaps.length > 0) {
    console.warn(`  WARN: ${gaps.length} gap(s) in ID sequence (highest=UX-${highest})`);
    if (VERBOSE) for (const g of gaps) console.warn(`    missing: ${g}`);
  }

  entries.sort((a, b) => {
    const na = parseInt(a.id.replace('UX-', ''), 10);
    const nb = parseInt(b.id.replace('UX-', ''), 10);
    return na - nb;
  });

  const ids = {};
  for (const e of entries) {
    ids[e.id] = {
      title: e.title,
      category: e.category,
      category_slug: e.category_slug,
      practicality: e.practicality,
      verifiability: e.verifiability,
    };
  }

  const output = {
    generated_at: new Date().toISOString(),
    count: entries.length,
    highest_id: `UX-${String(highest).padStart(3, '0')}`,
    gaps: gaps,
    ids,
  };

  // --check: verify the shipped skill copy matches a fresh build (ignoring generated_at); exit nonzero on drift.
  if (CHECK) {
    const norm = (o) => { const c = { ...o }; delete c.generated_at; return JSON.stringify(c); };
    let shipped = null;
    try { shipped = JSON.parse(fs.readFileSync(SHIPPED_FILE, 'utf8')); } catch (e) {}
    if (!shipped || norm(shipped) !== norm(output)) {
      console.error(`STALE: ${path.relative(REPO_ROOT, SHIPPED_FILE)} differs from a fresh build (ignoring generated_at).`);
      console.error(`  Regenerate: node _tools/build-kb-ids.js && cp ${path.relative(REPO_ROOT, OUTPUT_FILE)} ${path.relative(REPO_ROOT, SHIPPED_FILE)}`);
      process.exit(1);
    }
    console.log(`OK: ${path.relative(REPO_ROOT, SHIPPED_FILE)} matches a fresh build (${entries.length} entries).`);
    return;
  }

  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(output, null, 2));
  const size = (fs.statSync(OUTPUT_FILE).size / 1024).toFixed(1);
  console.log(`  wrote ${OUTPUT_FILE} (${size}KB)`);
  console.log(`  summary: ${entries.length} entries, highest=${output.highest_id}, gaps=${gaps.length}, dupes=0`);
}

main();
