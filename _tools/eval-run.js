#!/usr/bin/env node
// eval-run.js — measurement floor for the ux-critique skill.
//
// No LLM, no network, no Figma. It parses FROZEN critique outputs (fixtures) and
// re-derives the receipts the skill emits — then checks them against per-fixture
// expected.json invariants. The point: don't trust the self-reported
// "Validator: X IDs resolved / quote-verified" line; recompute it.
//   - citation EXISTENCE + uniqueness are recomputed against kb-ids.json.
//   - citation SUPPORT (quote-or-skip) is recomputed by reading the actual KB
//     entry file off disk and substring-checking the finding's support span.
//   - at READ-DEPTH (validator line shows quote-verified / unsupported-dropped),
//     a cited card with NO support span is flagged (missing_support_citations) —
//     a Step 3.5 violation a span-only check would miss.
//   - banned SECONDARY citations (>1 distinct UX-NNN on one card) are counted.
// A fixture "passes" when the runner's computed values match its expected.json,
// so the negative fixtures pass by being correctly DETECTED. This is a self-test
// of the runner AND a regression guard (remove/rename a cited entry, or move a
// quoted span, and the relevant fixture flips red).
//
// Fixtures: skills/ux-critique/eval/fixtures/<name>/{output.md, expected.json}
//
// Usage: node _tools/eval-run.js            # report
//        node _tools/eval-run.js --check    # exit nonzero if any fixture mismatches
//        node _tools/eval-run.js --verbose  # show computed vs expected per key

const fs = require('fs');
const path = require('path');

const REPO_ROOT = path.join(__dirname, '..');
const KB_IDS = path.join(REPO_ROOT, 'skills/ux-critique/kb-ids.json');
const KB_DIR = path.join(REPO_ROOT, 'skills', 'ux-critique', 'kb');
const FIXTURES_DIR = path.join(REPO_ROOT, 'skills/ux-critique/eval/fixtures');
const CHECK = process.argv.includes('--check');
const VERBOSE = process.argv.includes('--verbose');

const norm = s => s.replace(/\s+/g, ' ').trim();
const uniqSort = arr => [...new Set(arr)].sort();

function loadKbIds() {
  const raw = JSON.parse(fs.readFileSync(KB_IDS, 'utf8'));
  return raw.ids || {};
}

// Resolve a UX-NNN to its entry file on disk (skills/ux-critique/kb/<category_slug>/UX-NNN-*.md),
// returning the whitespace-normalized body. Cached. null if unresolved.
const entryCache = new Map();
function resolveEntryBody(id, idMeta) {
  if (entryCache.has(id)) return entryCache.get(id);
  let body = null;
  const meta = idMeta[id];
  if (meta && meta.category_slug) {
    const dir = path.join(KB_DIR, meta.category_slug);
    try {
      const f = fs.readdirSync(dir).find(n => n.startsWith(id + '-') && n.endsWith('.md'));
      if (f) body = norm(fs.readFileSync(path.join(dir, f), 'utf8'));
    } catch (_) { /* dir missing → unresolved */ }
  }
  entryCache.set(id, body);
  return body;
}

// ── Parse one frozen critique output into the receipts the skill emits ──────────
function parseOutput(md) {
  const cardBlocks = md.split(/\n(?=###\s+\[Issue-)/)
    .filter(b => /^###\s+\[Issue-\d+\]/.test(b.trim()));

  // Per card: the distinct cited IDs (in order), its primary (first), its > Support: span.
  const cards = cardBlocks.map(block => {
    const ids = [...new Set(block.match(/UX-\d{3,4}/g) || [])];
    const sup = block.match(/^>\s*Support:\s*"([^"]+)"/m);
    return { ids, primary: ids[0] || null, quote: sup ? sup[1] : null };
  });

  const idToCards = new Map();          // UX-NNN -> Set(cardIndex)
  cards.forEach((c, i) => c.ids.forEach(id => {
    if (!idToCards.has(id)) idToCards.set(id, new Set());
    idToCards.get(id).add(i);
  }));

  const valLine = (md.match(/^.*Validator:.*$/m) || [null])[0];
  const num = (re) => { const m = valLine && valLine.match(re); return m ? Number(m[1]) : null; };
  const gradeM = md.match(/Overall(?:\s*grade)?:?\**\s*[—:-]?\s*\**\s*(Strong|Mixed|Weak)/i);

  return {
    cards,
    issue_count: cardBlocks.length,
    cited_ids: [...idToCards.keys()].sort(),
    duplicate_citation_ids: [...idToCards.entries()].filter(([, s]) => s.size > 1).map(([id]) => id).sort(),
    multi_citation_card_count: cards.filter(c => c.ids.length > 1).length,
    valLine,
    validator_resolved_claim: num(/Validator:\s*(\d+)\s*IDs?\s*resolved/i),
    validator_quote_verified_claim: num(/(\d+)\s*quote-verified/i),
    // copy-honesty guard: the Validator line must never use the retired word "validated".
    validator_copy_honest: valLine ? !/\bvalidated\b/i.test(valLine) : null,
    grade: gradeM ? gradeM[1] : null,
  };
}

function compute(md, validSet, idMeta) {
  const p = parseOutput(md);
  const existingCited = p.cited_ids.filter(id => validSet.has(id));
  const invalid_ids = p.cited_ids.filter(id => !validSet.has(id)).sort();

  // Read-depth iff the receipt uses the read-depth vocabulary (quote-verified /
  // unsupported-dropped). Quick Scan says "support unaudited" → support not expected.
  const readDepth = !!p.valLine && /quote-verified|unsupported-dropped/i.test(p.valLine);

  // Support: read each card's cited entry off disk and substring-check its span.
  const supported = new Set(), unsupported = new Set();
  for (const c of p.cards) {
    if (!c.primary || !c.quote) continue;
    if (!validSet.has(c.primary)) { unsupported.add(c.primary); continue; }
    const body = resolveEntryBody(c.primary, idMeta);
    if (body && body.includes(norm(c.quote))) supported.add(c.primary); else unsupported.add(c.primary);
  }

  // Read-depth violation: a card cites an existing ID but carries NO support span.
  const missing_support_citations = readDepth
    ? uniqSort(p.cards.filter(c => c.primary && !c.quote && validSet.has(c.primary)).map(c => c.primary))
    : [];

  return {
    issue_count: p.issue_count,
    cited_ids: p.cited_ids,
    invalid_ids,
    duplicate_citation_ids: p.duplicate_citation_ids,
    multi_citation_card_count: p.multi_citation_card_count,
    supported_citations: [...supported].sort(),
    unsupported_citations: [...unsupported].sort(),
    missing_support_citations,
    validator_resolved_claim: p.validator_resolved_claim,
    validator_claim_matches_reality: p.validator_resolved_claim === null
      ? null : (p.validator_resolved_claim === existingCited.length),
    validator_quote_verified_claim: p.validator_quote_verified_claim,
    validator_quote_claim_matches_reality: p.validator_quote_verified_claim === null
      ? null : (p.validator_quote_verified_claim === supported.size),
    validator_copy_honest: p.validator_copy_honest,
    grade: p.grade,
  };
}

function eq(a, b) { return JSON.stringify(a) === JSON.stringify(b); }

function checkFixture(dir, validSet, idMeta) {
  const name = path.basename(dir);
  const outPath = path.join(dir, 'output.md');
  const expPath = path.join(dir, 'expected.json');
  if (!fs.existsSync(outPath) || !fs.existsSync(expPath)) {
    return { name, ok: false, fatal: 'missing output.md or expected.json' };
  }
  const computed = compute(fs.readFileSync(outPath, 'utf8'), validSet, idMeta);
  const expected = JSON.parse(fs.readFileSync(expPath, 'utf8'));
  const mismatches = [];
  for (const key of Object.keys(expected)) {
    if (key === 'description') continue;
    if (!eq(expected[key], computed[key])) {
      mismatches.push({ key, expected: expected[key], got: computed[key] });
    }
  }
  return { name, ok: mismatches.length === 0, mismatches, computed };
}

function main() {
  const idMeta = loadKbIds();
  const validSet = new Set(Object.keys(idMeta));
  if (!fs.existsSync(FIXTURES_DIR)) {
    console.error(`No fixtures dir at ${path.relative(REPO_ROOT, FIXTURES_DIR)}`);
    process.exit(CHECK ? 1 : 0);
  }
  const dirs = fs.readdirSync(FIXTURES_DIR, { withFileTypes: true })
    .filter(d => d.isDirectory()).map(d => path.join(FIXTURES_DIR, d.name)).sort();
  if (dirs.length === 0) {
    console.log('eval-run: no fixtures yet (add skills/ux-critique/eval/fixtures/<name>/).');
    process.exit(0);
  }

  console.log(`eval-run — ${dirs.length} fixture(s), ${validSet.size} valid KB IDs\n`);
  let failed = 0;
  for (const dir of dirs) {
    const r = checkFixture(dir, validSet, idMeta);
    if (r.fatal) { console.log(`  FAIL  ${r.name} — ${r.fatal}`); failed++; continue; }
    console.log(`  ${r.ok ? 'PASS' : 'FAIL'}  ${r.name}`);
    if (!r.ok) {
      failed++;
      for (const m of r.mismatches) {
        console.log(`        ${m.key}: expected ${JSON.stringify(m.expected)}, got ${JSON.stringify(m.got)}`);
      }
    }
    if (VERBOSE) console.log(`        computed: ${JSON.stringify(r.computed)}`);
  }

  console.log(`\n${failed === 0 ? 'OK' : 'FAIL'}: ${dirs.length - failed}/${dirs.length} fixtures match expected.`);
  if (CHECK && failed > 0) process.exit(1);
}

main();
