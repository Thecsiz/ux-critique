#!/usr/bin/env node
// Rank 2–3 candidate categories, then entries from only those category facet files.
// For untrusted design text, prefer:
//   node rank-candidates.js --stdin --json
//   stdin: {"query":"observed mechanism","brief":"relevant product context"}

const fs = require('fs');
const path = require('path');

const DEFAULT_FACETS_DIR = path.join(__dirname, '..', 'facets');
const STOPWORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'because', 'been', 'but', 'by',
  'can', 'could', 'design', 'does', 'for', 'from', 'has', 'have', 'how', 'in',
  'interface', 'into', 'is', 'it', 'its', 'may', 'not', 'of', 'on', 'or', 'our',
  'screen', 'should', 'that', 'the', 'their', 'there', 'this', 'to', 'ui', 'user',
  'users', 'using', 'was', 'when', 'where', 'which', 'will', 'with', 'without',
  'every', 'no', 'only', 'one', 'same', 'so', 'three', 'used',
]);

const ALIAS_GROUPS = [
  ['copy', 'wording', 'label', 'microcopy', 'content', 'instruction', 'language', 'text'],
  ['rtl', 'arabic', 'hebrew', 'direction', 'mirror', 'mirroring', 'right', 'left'],
  ['responsive', 'breakpoint', 'viewport', 'adaptive', 'mobile', 'device'],
  ['touch', 'gesture', 'swipe', 'tap', 'thumb', 'pointer'],
  ['error', 'failure', 'validation', 'recovery', 'cause', 'solution', 'retry'],
  ['ai', 'ml', 'prediction', 'recommendation', 'automation', 'confidence', 'reliability'],
  ['research', 'prototype', 'testing', 'validation', 'evidence', 'study'],
  ['hierarchy', 'layout', 'grouping', 'scan', 'focal', 'salience', 'weight'],
  ['complexity', 'memory', 'overwhelming', 'cognitive', 'comprehension', 'choice'],
  ['loading', 'latency', 'wait', 'progress', 'spinner', 'skeleton', 'async', 'response'],
  ['selected', 'active', 'state', 'highlight', 'affordance', 'clickable', 'control'],
  ['trust', 'consent', 'privacy', 'security', 'permission', 'sensitive'],
  ['workflow', 'wizard', 'step', 'process', 'handoff', 'approval', 'status'],
  ['feature', 'capability', 'fragmented', 'duplicate', 'merge', 'scope', 'priority', 'value'],
  ['navigation', 'wayfinding', 'findability', 'orientation', 'breadcrumb', 'menu'],
  ['search', 'filter', 'sort', 'query', 'facet'],
  ['dashboard', 'metric', 'kpi', 'chart', 'trend', 'monitoring'],
  ['table', 'row', 'column', 'dataset', 'pagination', 'density'],
  ['accessibility', 'inclusive', 'keyboard', 'focus', 'contrast', 'reader'],
  ['locale', 'translation', 'currency', 'date', 'number', 'format'],
  ['reward', 'streak', 'points', 'leaderboard', 'incentive', 'gamification'],
  ['actor', 'stakeholder', 'ecosystem', 'context', 'journey', 'real', 'world'],
  {
    terms: ['translation', 'localized', 'localization', 'language', 'expansion', 'contraction', 'clip', 'clipped', 'clipping', 'truncate', 'overflow', 'fixed', 'width'],
    triggers: ['german', 'french', 'spanish', 'translation', 'localized', 'localization', 'locale'],
    weight: 0.22,
    contextWeight: 0.1,
  },
];

function normalize(value) {
  return String(value || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenForm(token) {
  if (token.length > 5 && token.endsWith('ies')) return `${token.slice(0, -3)}y`;
  if (token.length > 5 && token.endsWith('s') && !token.endsWith('ss') && !token.endsWith('us')) return token.slice(0, -1);
  return token;
}

function tokenize(value) {
  if (!value) return [];
  return [...new Set(normalize(value).split(' ')
    .filter(token => token.length > 1 && !STOPWORDS.has(token))
    .map(tokenForm))];
}

function buildQueryWeights(query, brief) {
  const weights = new Map();
  const add = (token, weight) => weights.set(token, Math.max(weights.get(token) || 0, weight));
  const direct = tokenize(query);
  const context = tokenize(brief);
  direct.forEach(token => add(token, 1));
  context.forEach(token => add(token, 0.35));

  for (const definition of ALIAS_GROUPS) {
    const group = Array.isArray(definition) ? definition : definition.terms;
    const triggers = Array.isArray(definition) ? group : definition.triggers;
    const normalizedGroup = group.map(tokenForm);
    const normalizedTriggers = triggers.map(tokenForm);
    const directHit = normalizedTriggers.some(token => direct.includes(token));
    const contextHit = normalizedTriggers.some(token => context.includes(token));
    if (!directHit && !contextHit) continue;
    // Keep alias expansion deliberately weak: it should bridge vocabulary, not
    // let one broad word make an entire category look relevant.
    const weight = directHit ? (definition.weight || 0.08) : (definition.contextWeight || 0.04);
    normalizedGroup.forEach(token => add(token, weight));
  }
  return { weights, direct: new Set(direct), normalizedQuery: normalize(`${query || ''} ${brief || ''}`) };
}

function fieldTokens(value) {
  const values = Array.isArray(value) ? value : [value];
  return new Set(values.flatMap(tokenize));
}

function scoreDocuments(documents, fieldWeights, queryInfo) {
  if (queryInfo.weights.size === 0) return [];
  const prepared = documents.map(document => {
    const fields = {};
    const combined = new Set();
    for (const field of Object.keys(fieldWeights)) {
      fields[field] = fieldTokens(document[field]);
      fields[field].forEach(token => combined.add(token));
    }
    return { document, fields, combined };
  });

  const documentFrequency = new Map();
  for (const token of queryInfo.weights.keys()) {
    documentFrequency.set(token, prepared.filter(item => item.combined.has(token)).length);
  }

  return prepared.map(item => {
    let score = 0;
    const breakdown = {};
    const matched = new Set();
    for (const [field, fieldWeight] of Object.entries(fieldWeights)) {
      let fieldScore = 0;
      for (const [token, queryWeight] of queryInfo.weights) {
        if (!item.fields[field].has(token)) continue;
        const df = documentFrequency.get(token) || 0;
        const idf = Math.log((prepared.length + 1) / (df + 1)) + 1;
        fieldScore += fieldWeight * queryWeight * idf;
        matched.add(token);
      }
      if (fieldScore > 0) {
        breakdown[field] = Number(fieldScore.toFixed(4));
        score += fieldScore;
      }
    }

    // Exact tag/cue phrases are stronger than coincidental token overlap.
    for (const phrase of [...(item.document.tags || []), ...(item.document.cues || [])]) {
      const normalizedPhrase = normalize(phrase);
      if (normalizedPhrase.includes(' ') && queryInfo.normalizedQuery.includes(normalizedPhrase)) {
        score += 2;
        breakdown.phrase = Number(((breakdown.phrase || 0) + 2).toFixed(4));
      }
    }

    return {
      ...item.document,
      score: Number(score.toFixed(4)),
      matched_terms: [...matched].sort(),
      score_breakdown: breakdown,
    };
  }).filter(item => item.score > 0);
}

function loadIndex(facetsDir = DEFAULT_FACETS_DIR) {
  const file = path.join(facetsDir, 'index.json');
  const index = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (index.schema_version !== 1 || !Array.isArray(index.categories)) {
    throw new Error(`Unsupported facet index: ${file}`);
  }
  return index;
}

function rankCategories(index, queryInfo, limit = 3) {
  return scoreDocuments(index.categories, {
    category: 3,
    description: 2,
    cues: 5,
  }, queryInfo)
    .sort((a, b) => b.score - a.score || a.slug.localeCompare(b.slug))
    .slice(0, limit)
    .map(({ slug, category, description, file, score, matched_terms, score_breakdown }) => ({
      slug, category, description, file, score, matched_terms, score_breakdown,
    }));
}

function resolveExplicitCategories(index, categories) {
  const bySlug = new Map(index.categories.map(category => [category.slug, category]));
  const resolved = [];
  for (const slug of categories) {
    const category = bySlug.get(slug);
    if (!category) throw new Error(`Unknown facet category: ${slug}`);
    resolved.push({
      slug: category.slug,
      category: category.category,
      description: category.description,
      file: category.file,
      score: null,
      matched_terms: [],
      score_breakdown: { explicit_route: true },
    });
  }
  return resolved;
}

function loadEntries(facetsDir, routedCategories) {
  const entries = [];
  for (const category of routedCategories) {
    const payload = JSON.parse(fs.readFileSync(path.join(facetsDir, category.file), 'utf8'));
    if (payload.category_slug !== category.slug || !Array.isArray(payload.entries)) {
      throw new Error(`Malformed facet file: ${category.file}`);
    }
    entries.push(...payload.entries);
  }
  return entries;
}

function rankCandidates(options = {}) {
  const facetsDir = options.facetsDir || DEFAULT_FACETS_DIR;
  const categoryLimit = Math.max(2, Math.min(3, Number(options.categoryLimit) || 3));
  const limit = Math.max(1, Number(options.limit) || 5);
  const queryInfo = buildQueryWeights(options.query || '', options.brief || '');
  const index = loadIndex(facetsDir);
  const explicit = Array.isArray(options.categories) && options.categories.length > 0;
  const explicitCategories = explicit ? [...new Set(options.categories)] : [];
  if (explicit && (explicitCategories.length < 2 || explicitCategories.length > 3)) {
    throw new Error('Explicit routing requires two or three unique categories');
  }
  const routed = explicit
    ? resolveExplicitCategories(index, explicitCategories)
    : rankCategories(index, queryInfo, categoryLimit);

  if (routed.length === 0) {
    return { route_source: explicit ? 'explicit' : 'ranked', routed_categories: [], candidates: [] };
  }

  const candidates = scoreDocuments(loadEntries(facetsDir, routed), {
    title: 5,
    tags: 5,
    subcategory: 3,
    mechanism: 3,
    category: 1,
  }, queryInfo)
    .sort((a, b) => b.score - a.score || b.practicality - a.practicality || Number(a.id.slice(3)) - Number(b.id.slice(3)))
    .slice(0, limit);

  return {
    route_source: explicit ? 'explicit' : 'ranked',
    routed_categories: routed,
    candidates,
  };
}

function parseArgs(argv) {
  const options = {};
  const valueFor = flag => {
    const index = argv.indexOf(flag);
    return index >= 0 ? argv[index + 1] : undefined;
  };
  options.stdin = argv.includes('--stdin');
  options.json = argv.includes('--json');
  options.query = valueFor('--query');
  options.brief = valueFor('--brief');
  options.limit = valueFor('--limit');
  options.categoryLimit = valueFor('--category-limit');
  const categories = valueFor('--categories');
  if (categories) options.categories = categories.split(',').map(value => value.trim()).filter(Boolean);
  return options;
}

function main() {
  const cli = parseArgs(process.argv.slice(2));
  let input = {};
  if (cli.stdin) {
    const raw = fs.readFileSync(0, 'utf8').trim();
    if (!raw) throw new Error('--stdin requires a JSON object');
    input = JSON.parse(raw);
  }
  const result = rankCandidates({ ...cli, ...input });
  if (cli.json) {
    process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
    return;
  }

  console.log(`Route (${result.route_source}): ${result.routed_categories.map(item => item.slug).join(', ') || 'no match'}`);
  for (const [index, candidate] of result.candidates.entries()) {
    console.log(`${index + 1}. ${candidate.id} · ${candidate.title} · ${candidate.file} · score ${candidate.score}`);
  }
}

if (require.main === module) {
  try {
    main();
  } catch (error) {
    console.error(`FAIL: ${error.message}`);
    process.exit(1);
  }
}

module.exports = {
  buildQueryWeights,
  loadIndex,
  normalize,
  rankCandidates,
  rankCategories,
  tokenize,
};
