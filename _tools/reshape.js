#!/usr/bin/env node
// One-time batch migration script. Mutates entry files.
// Operations: tag normalization, subcategory normalization, add new frontmatter fields,
// standardize ## How to Implement header variants.
// Usage: node _tools/reshape.js [--category=accessibility] [--dry-run]
// --dry-run: print changes without writing files

const fs = require('fs');
const path = require('path');

const REPO_ROOT = path.join(__dirname, '..');
const KB_ROOT = path.join(REPO_ROOT, 'skills', 'ux-critique', 'kb');

function loadJSON(filePath) {
  try { return JSON.parse(fs.readFileSync(filePath, 'utf8')); }
  catch (e) { console.error(`Could not load ${filePath}: ${e.message}`); process.exit(1); }
}

const tagMigration = loadJSON(path.join(KB_ROOT, '_taxonomy/tag-migration.json')).mapping;
const subcatMigration = loadJSON(path.join(KB_ROOT, '_taxonomy/subcategory-migration.json')).mapping;
const tagsVocab = loadJSON(path.join(KB_ROOT, '_taxonomy/tags.json'));

function detectImplementationType(content) {
  const section = content.match(/## How to Implement[\s\S]*?(?=## |$)/)?.[0] || '';
  const hasCode = section.includes('```');
  const hasNumberedSteps = /^\d+\./m.test(section);
  const hasChecklist = /^[-*] \[/m.test(section);
  if (hasCode && hasNumberedSteps) return 'mixed';
  if (hasCode) return 'code';
  if (hasChecklist) return 'checklist';
  return 'prose';
}

function detectWireframe(content) {
  return content.includes('## Wireframe') ? 'true' : 'false';
}

function mutateFrontmatter(content, transforms) {
  const fmMatch = content.match(/^(---\n)([\s\S]*?)(\n---)/);
  if (!fmMatch) return content;

  let fmLines = fmMatch[2].split('\n');
  const applied = new Set();

  fmLines = fmLines.map(line => {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) return line;
    const key = line.slice(0, colonIdx).trim();
    if (transforms[key]) {
      applied.add(key);
      return transforms[key](line, key);
    }
    return line;
  });

  for (const [key, transform] of Object.entries(transforms)) {
    if (!applied.has(key)) {
      const newLine = transform(null, key);
      if (newLine) fmLines.push(newLine);
    }
  }

  return fmMatch[1] + fmLines.join('\n') + fmMatch[3] + content.slice(fmMatch[0].length);
}

function migrateTags(tagsStr) {
  const match = tagsStr.match(/\[(.+)\]/);
  if (!match) return tagsStr;
  const tags = match[1].split(',').map(t => t.trim());
  const migrated = [...new Set(tags.map(t => tagMigration[t] || t))];
  return `[${migrated.join(', ')}]`;
}

function processFile(filePath, dryRun) {
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;
  const changes = [];

  // 1. Normalize ## How to Implement header variants
  const headerVariants = [
    /## How to Implement \(When to Avoid and When to Adapt\)/g,
    /## How to Implement \(Ethical Practice\)/g,
    /## How to Implement \([^)]+\)/g
  ];
  for (const variant of headerVariants) {
    if (variant.test(content)) {
      content = content.replace(variant, '## How to Implement');
      changes.push('Normalized ## How to Implement header');
      changed = true;
    }
  }

  // 2. Parse frontmatter for category (needed for subcategory migration)
  const fmMatch = content.match(/^---\n([\s\S]*?)\n---/);
  let category = '';
  if (fmMatch) {
    const catLine = fmMatch[1].split('\n').find(l => l.startsWith('category:'));
    if (catLine) category = catLine.split(':')[1].trim().replace(/^"|"$/g, '');
  }

  const wireframeValue = detectWireframe(content);
  const implType = detectImplementationType(content);

  const transforms = {
    tags: (line) => {
      if (!line) return null;
      const colonIdx = line.indexOf(':');
      const key = line.slice(0, colonIdx);
      const val = line.slice(colonIdx + 1).trim();
      const migrated = migrateTags(val);
      if (migrated !== val) changes.push('Tags migrated');
      return `${key}: ${migrated}`;
    },
    subcategory: (line) => {
      if (!line) return null;
      const colonIdx = line.indexOf(':');
      const key = line.slice(0, colonIdx);
      const val = line.slice(colonIdx + 1).trim().replace(/^"|"$/g, '');
      const canonical = subcatMigration[category]?.[val] || val;
      if (canonical !== val) changes.push(`Subcategory: "${val}" → "${canonical}"`);
      return `${key}: ${canonical}`;
    },
    wireframe: (line) => {
      if (line) return line;
      changes.push(`Added wireframe: ${wireframeValue}`);
      return `wireframe: ${wireframeValue}`;
    },
    implementation_type: (line) => {
      if (line) return line;
      changes.push(`Added implementation_type: ${implType}`);
      return `implementation_type: ${implType}`;
    },
    practicality_reason: (line) => {
      if (line) return line;
      changes.push('Added practicality_reason placeholder');
      return `practicality_reason: "TODO: add one-line justification during B6 content pass"`;
    }
  };

  const newContent = mutateFrontmatter(content, transforms);
  if (newContent !== content) {
    changed = true;
    content = newContent;
  }

  if (changed) {
    const rel = path.relative(KB_ROOT, filePath);
    console.log(`${dryRun ? '[DRY RUN] ' : ''}${rel}`);
    changes.forEach(c => console.log(`  → ${c}`));
    if (!dryRun) {
      fs.writeFileSync(filePath, content);
    }
  }

  return changed;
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

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const categoryArg = args.find(a => a.startsWith('--category='));
const filterCategory = categoryArg ? categoryArg.split('=')[1] : null;

let files = walkDir(KB_ROOT);
if (filterCategory) {
  files = files.filter(f => f.includes(path.sep + filterCategory + path.sep));
}

console.log(`${dryRun ? 'DRY RUN — ' : ''}Processing ${files.length} files${filterCategory ? ` in ${filterCategory}` : ''}...`);

let changedCount = 0;
for (const file of files) {
  if (processFile(file, dryRun)) changedCount++;
}

console.log(`\nDone. ${changedCount} files ${dryRun ? 'would be ' : ''}modified.`);
