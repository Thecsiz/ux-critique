#!/usr/bin/env node
// Read-only compliance checker. No mutations.
// Validates: frontmatter schema, tags against vocabulary, subcategories against taxonomy,
// section order per structural contract, wireframe flag vs section presence.
// Usage: node _tools/validate.js [--category=accessibility] [--verbose]
// Output: console report + _tools/output/validation-report.json

const fs = require('fs');
const path = require('path');

const REPO_ROOT = path.join(__dirname, '..');
const KB_ROOT = path.join(REPO_ROOT, 'skills', 'ux-critique', 'kb');
const OUTPUT_DIR = path.join(__dirname, 'output');

// Load taxonomy files (may not exist yet — handle gracefully)
function loadJSON(filePath) {
  try { return JSON.parse(fs.readFileSync(filePath, 'utf8')); }
  catch (e) { return null; }
}

const tagsVocab = loadJSON(path.join(KB_ROOT, '_taxonomy/tags.json'));
const subcatTaxonomy = loadJSON(path.join(KB_ROOT, '_taxonomy/subcategories.json'));

// Build flat tag set from vocabulary
const canonicalTags = new Set();
if (tagsVocab) {
  for (const group of Object.values(tagsVocab.groups)) {
    for (const tag of Object.keys(group.tags)) canonicalTags.add(tag);
  }
}

// Build flat subcategory set from taxonomy
const canonicalSubcats = new Map(); // "Category|Subcategory" -> true
if (subcatTaxonomy) {
  for (const [cat, { subcategories }] of Object.entries(subcatTaxonomy.categories)) {
    for (const sub of Object.keys(subcategories)) {
      canonicalSubcats.set(`${cat}|${sub}`, true);
    }
  }
}

const REQUIRED_FRONTMATTER = ['id', 'title', 'category', 'subcategory', 'tags', 'practicality', 'wireframe', 'implementation_type', 'verifiability'];
const VERIFIABILITY_VALUES = new Set(['checkable', 'felt', 'mixed']);
const WARN_FRONTMATTER = ['practicality_reason']; // populated during B6 content pass
const REQUIRED_SECTIONS = ['## Context', '## What & Why', '## How to Implement', '## Sources'];
const SECTION_ORDER = ['## Wireframe', '## Context', '## What & Why', '## How to Implement', '## Sources', '## See Also'];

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

function validateEntry(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const errors = [];
  const warnings = [];

  // 1. Frontmatter
  const fm = extractFrontmatter(content);
  if (!fm) {
    errors.push('Missing or malformed YAML frontmatter');
    return { errors, warnings };
  }

  for (const field of REQUIRED_FRONTMATTER) {
    if (!fm[field]) errors.push(`Missing frontmatter field: ${field}`);
  }

  // 1b. Verifiability enum (checkable | felt | mixed)
  if (fm.verifiability && !VERIFIABILITY_VALUES.has(fm.verifiability)) {
    errors.push(`Invalid verifiability: "${fm.verifiability}" (must be checkable | felt | mixed)`);
  }

  // 2. Tags against vocabulary
  if (fm.tags && canonicalTags.size > 0) {
    const tags = parseTags(fm.tags);
    for (const tag of tags) {
      if (!canonicalTags.has(tag)) {
        warnings.push(`Non-canonical tag: "${tag}"`);
      }
    }
  }

  // 3. Subcategory against taxonomy
  if (fm.category && fm.subcategory && canonicalSubcats.size > 0) {
    const key = `${fm.category}|${fm.subcategory}`;
    if (!canonicalSubcats.has(key)) {
      warnings.push(`Non-canonical subcategory: "${fm.subcategory}" for category "${fm.category}"`);
    }
  }

  // 4. Required sections present
  for (const section of REQUIRED_SECTIONS) {
    if (!content.includes(section)) {
      errors.push(`Missing required section: "${section}"`);
    }
  }

  // 5. Wireframe flag vs section presence
  const hasWireframeSection = content.includes('## Wireframe');
  if (fm.wireframe === 'true' && !hasWireframeSection) {
    errors.push('wireframe: true but ## Wireframe section missing');
  }
  if (fm.wireframe === 'false' && hasWireframeSection) {
    warnings.push('wireframe: false but ## Wireframe section present');
  }
  if (!fm.wireframe) {
    warnings.push('Missing frontmatter field: wireframe (run reshape.js to add)');
  }

  // 6. Post-reshape required fields (warnings pre-reshape, errors post-reshape)
  for (const field of WARN_FRONTMATTER) {
    if (!fm[field] || fm[field].includes('TODO:')) warnings.push(`Needs update: ${field}`);
  }

  // 7. Section order check
  const sectionPositions = SECTION_ORDER.map(s => ({ section: s, pos: content.indexOf(s) }))
    .filter(s => s.pos !== -1);
  for (let i = 1; i < sectionPositions.length; i++) {
    if (sectionPositions[i].pos < sectionPositions[i-1].pos) {
      errors.push(`Section order violation: "${sectionPositions[i].section}" appears before "${sectionPositions[i-1].section}"`);
    }
  }

  return { errors, warnings };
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

// Parse args
const args = process.argv.slice(2);
const verbose = args.includes('--verbose');
const categoryArg = args.find(a => a.startsWith('--category='));
const filterCategory = categoryArg ? categoryArg.split('=')[1] : null;

let files = walkDir(KB_ROOT);
if (filterCategory) {
  files = files.filter(f => f.includes(path.sep + filterCategory + path.sep));
}

const report = { summary: {}, entries: [] };
let totalErrors = 0, totalWarnings = 0;

for (const file of files) {
  const { errors, warnings } = validateEntry(file);
  totalErrors += errors.length;
  totalWarnings += warnings.length;
  if (errors.length || warnings.length) {
    const rel = path.relative(KB_ROOT, file);
    if (verbose || errors.length) {
      console.log(`\n${rel}`);
      errors.forEach(e => console.log(`  ❌ ${e}`));
      if (verbose) warnings.forEach(w => console.log(`  ⚠️  ${w}`));
    }
    report.entries.push({ file: path.relative(KB_ROOT, file), errors, warnings });
  }
}

report.summary = {
  filesChecked: files.length,
  filesWithErrors: report.entries.filter(e => e.errors.length).length,
  filesWithWarnings: report.entries.filter(e => e.warnings.length).length,
  totalErrors,
  totalWarnings
};

console.log(`\n--- Validation Summary ---`);
console.log(`Files checked: ${files.length}`);
console.log(`Files with errors: ${report.summary.filesWithErrors}`);
console.log(`Files with warnings: ${report.summary.filesWithWarnings}`);
console.log(`Total errors: ${totalErrors} | Total warnings: ${totalWarnings}`);

fs.mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = path.join(OUTPUT_DIR, 'validation-report.json');
fs.writeFileSync(outPath, JSON.stringify(report, null, 2));
console.log(`Full report: ${outPath}`);
