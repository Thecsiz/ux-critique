#!/usr/bin/env node
// Deterministic top-k retrieval evaluation using the production ranker.
// Usage: node _tools/retrieval-eval.js [--check] [--verbose]

const fs = require('fs');
const path = require('path');
const { rankCandidates } = require('../skills/ux-critique/scripts/rank-candidates');

const REPO_ROOT = path.join(__dirname, '..');
const FACETS_DIR = path.join(REPO_ROOT, 'skills/ux-critique/facets');
const FIXTURES_FILE = path.join(REPO_ROOT, 'skills/ux-critique/eval/retrieval-fixtures.json');
const KB_IDS_FILE = path.join(REPO_ROOT, 'skills/ux-critique/kb-ids.json');
const KB_ROOT = path.join(REPO_ROOT, 'skills', 'ux-critique', 'kb');
const CHECK = process.argv.includes('--check');
const VERBOSE = process.argv.includes('--verbose');

function sameArray(left, right) {
  return JSON.stringify(left) === JSON.stringify(right);
}

function validateFacets() {
  const errors = [];
  const index = JSON.parse(fs.readFileSync(path.join(FACETS_DIR, 'index.json'), 'utf8'));
  const idMeta = JSON.parse(fs.readFileSync(KB_IDS_FILE, 'utf8')).ids || {};
  const seenIds = new Set();
  let rowCount = 0;

  if (index.schema_version !== 1) errors.push(`index schema_version is ${index.schema_version}`);
  if (index.category_count !== 31 || index.categories.length !== 31) errors.push(`expected 31 categories, got ${index.categories.length}`);
  if (index.entry_count !== 606) errors.push(`expected 606 entries, got ${index.entry_count}`);

  for (const category of index.categories) {
    const facetPath = path.join(FACETS_DIR, category.file);
    if (!fs.existsSync(facetPath)) {
      errors.push(`missing facet file ${category.file}`);
      continue;
    }
    const payload = JSON.parse(fs.readFileSync(facetPath, 'utf8'));
    if (payload.category_slug !== category.slug) errors.push(`${category.file}: category slug mismatch`);
    if (payload.count !== payload.entries.length || payload.count !== category.count) errors.push(`${category.file}: count mismatch`);

    for (const entry of payload.entries) {
      rowCount += 1;
      if (seenIds.has(entry.id)) errors.push(`duplicate facet ID ${entry.id}`);
      seenIds.add(entry.id);
      if (!idMeta[entry.id]) errors.push(`${entry.id}: absent from kb-ids.json`);
      if (entry.category !== payload.category) errors.push(`${entry.id}: category name mismatch`);
      if (!entry.file.startsWith(`${category.slug}/`)) errors.push(`${entry.id}: file/category mismatch`);
      if (!path.basename(entry.file).startsWith(`${entry.id}-`)) errors.push(`${entry.id}: filename/ID mismatch`);
      if (!fs.existsSync(path.join(KB_ROOT, entry.file))) errors.push(`${entry.id}: missing KB body ${entry.file}`);
      if (!entry.mechanism || entry.mechanism.includes('\n') || entry.mechanism.length > 280) errors.push(`${entry.id}: invalid mechanism`);
      if (!Array.isArray(entry.tags) || entry.tags.length === 0) errors.push(`${entry.id}: invalid tags`);
    }
  }

  const canonicalIds = Object.keys(idMeta).sort();
  const facetIds = [...seenIds].sort();
  if (!sameArray(canonicalIds, facetIds)) errors.push('facet IDs do not exactly match kb-ids.json');
  if (rowCount !== index.entry_count) errors.push(`facet row sum ${rowCount} != index entry_count ${index.entry_count}`);
  return { errors, index, rowCount };
}

function evaluateCase(fixture) {
  const options = {
    query: fixture.query,
    brief: fixture.brief,
    categoryLimit: fixture.category_k,
    limit: fixture.entry_k,
    facetsDir: FACETS_DIR,
  };
  const first = rankCandidates(options);
  const second = rankCandidates(options);
  const categories = first.routed_categories.slice(0, fixture.category_k).map(item => item.slug);
  const entries = first.candidates.slice(0, fixture.entry_k).map(item => item.id);
  const categoryRank = categories.findIndex(slug => fixture.acceptable_categories.includes(slug));
  const entryRank = entries.findIndex(id => fixture.acceptable_ids.includes(id));
  const stable = sameArray(categories, second.routed_categories.map(item => item.slug)) &&
    sameArray(entries, second.candidates.map(item => item.id));
  return {
    id: fixture.id,
    category_hit: categoryRank >= 0,
    entry_hit: entryRank >= 0,
    category_rank: categoryRank >= 0 ? categoryRank + 1 : null,
    entry_rank: entryRank >= 0 ? entryRank + 1 : null,
    reciprocal_rank: entryRank >= 0 ? 1 / (entryRank + 1) : 0,
    route_count_ok: categories.length >= 2 && categories.length <= 3,
    stable,
    categories,
    entries,
  };
}

function main() {
  const structure = validateFacets();
  const fixtures = JSON.parse(fs.readFileSync(FIXTURES_FILE, 'utf8'));
  const results = fixtures.map(evaluateCase);
  const categoryHits = results.filter(result => result.category_hit).length;
  const entryHits = results.filter(result => result.entry_hit).length;
  const mrr = results.reduce((sum, result) => sum + result.reciprocal_rank, 0) / results.length;
  const routeFailures = results.filter(result => !result.route_count_ok);
  const unstable = results.filter(result => !result.stable);
  const nonsense = rankCandidates({
    query: 'qzxv blorpt nymphaeum',
    brief: '',
    categoryLimit: 3,
    limit: 5,
    facetsDir: FACETS_DIR,
  });
  const nonsenseOk = nonsense.routed_categories.length === 0 && nonsense.candidates.length === 0;

  console.log(`retrieval-eval — ${fixtures.length} cases · ${structure.rowCount} facets · ${structure.index.category_count} categories\n`);
  for (const result of results) {
    const ok = result.category_hit && result.entry_hit && result.route_count_ok && result.stable;
    console.log(`  ${ok ? 'PASS' : 'FAIL'}  ${result.id} · category@3 ${result.category_hit ? 'hit' : 'miss'} · entry@5 ${result.entry_hit ? `rank ${result.entry_rank}` : 'miss'}`);
    if (VERBOSE || !ok) {
      console.log(`        route: ${result.categories.join(', ')}`);
      console.log(`        entries: ${result.entries.join(', ')}`);
    }
  }

  console.log(`\nCategory Recall@3: ${categoryHits}/${results.length} (${(100 * categoryHits / results.length).toFixed(1)}%)`);
  console.log(`Entry Recall@5: ${entryHits}/${results.length} (${(100 * entryHits / results.length).toFixed(1)}%)`);
  console.log(`Entry MRR: ${mrr.toFixed(3)}`);
  console.log(`Structure: ${structure.errors.length === 0 ? 'PASS' : `FAIL (${structure.errors.length})`} · stable ordering: ${unstable.length === 0 ? 'PASS' : 'FAIL'} · nonsense query: ${nonsenseOk ? 'PASS' : 'FAIL'}`);
  if (structure.errors.length) structure.errors.forEach(error => console.log(`  structure: ${error}`));

  const failed = structure.errors.length > 0 || categoryHits !== results.length || entryHits !== results.length ||
    routeFailures.length > 0 || unstable.length > 0 || !nonsenseOk;
  if (CHECK && failed) process.exit(1);
}

try {
  main();
} catch (error) {
  console.error(`FAIL: ${error.message}`);
  process.exit(1);
}
