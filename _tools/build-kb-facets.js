#!/usr/bin/env node
// Generate compact, category-split retrieval facets for every KB entry.
// Usage: node _tools/build-kb-facets.js
//        node _tools/build-kb-facets.js --check

const fs = require('fs');
const path = require('path');
const {
  deriveMechanism,
  listEntryFiles,
  parseFrontmatter,
} = require('./lib/kb-entry');

const REPO_ROOT = path.join(__dirname, '..');
const KB_ROOT = path.join(REPO_ROOT, 'skills', 'ux-critique', 'kb');
const OUTPUT_DIR = path.join(REPO_ROOT, 'skills/ux-critique/facets');
const CHECK = process.argv.includes('--check');
const VERIFIABILITY = new Set(['checkable', 'felt', 'mixed']);
const FIELDS = [
  'id', 'title', 'category', 'subcategory', 'tags', 'practicality',
  'verifiability', 'mechanism', 'file',
];

const CATEGORY_PROFILES = {
  'accessibility': {
    description: 'Access needs, assistive technology, contrast, keyboard use, semantics, and inclusive interaction.',
    cues: ['contrast', 'keyboard', 'screen reader', 'focus', 'target size', 'color alone', 'color vision', 'red green', 'accessible', 'icon and text'],
  },
  'ai-ml-interface-patterns': {
    description: 'Generated, predicted, classified, recommended, or automated behavior and its calibration, control, and recovery.',
    cues: ['ai', 'automation', 'prediction', 'recommendation', 'confidence', 'reliability', 'model', 'feedback impact'],
  },
  'behavioral-psychology': {
    description: 'Decision behavior, motivation, persuasion, defaults, social proof, and habit-forming mechanisms.',
    cues: ['motivation', 'bias', 'nudge', 'social proof', 'loss aversion', 'choice', 'habit', 'behavior'],
  },
  'cognitive-load': {
    description: 'Working memory, comprehension cost, complexity, attention, recognition, and progressive disclosure.',
    cues: ['cognitive load', 'memory', 'complexity', 'attention', 'overwhelming', 'recognition', 'mental model'],
  },
  'cognitive-psychology': {
    description: 'Perception, attention, memory, pattern recognition, decision-making, and mental-model principles.',
    cues: ['attention', 'memory', 'mental model', 'pattern', 'choice overload', 'recognition', 'expectation'],
  },
  'component-patterns': {
    description: 'Reusable controls and components such as tabs, modals, badges, toggles, trees, and tooltips.',
    cues: ['component', 'control', 'tab', 'modal', 'toggle', 'tooltip', 'badge', 'accordion', 'state', 'selected', 'clickable', 'selection'],
  },
  'content-strategy-ux-writing': {
    description: 'Interface copy, labels, instructions, tone, plain language, errors, and content sequencing.',
    cues: ['copy', 'label', 'wording', 'tone', 'plain language', 'instructions', 'error message', 'microcopy', 'button label', 'cta', 'outcome'],
  },
  'dashboard-design': {
    description: 'Dashboards, KPI hierarchy, monitoring, comparisons, live data, thresholds, and analytical overview.',
    cues: ['dashboard', 'kpi', 'metric', 'trend', 'monitoring', 'chart', 'live data', 'threshold'],
  },
  'data-display-tables': {
    description: 'Tables, dense data, columns, rows, sorting, pagination, comparison, and large datasets.',
    cues: ['table', 'row', 'column', 'dense data', 'pagination', 'virtual scroll', 'comparison', 'dataset'],
  },
  'design-process-methodology': {
    description: 'Research, framing, prototyping, synthesis, validation, design decisions, and team process.',
    cues: ['research', 'prototype', 'usability test', 'journey map', 'design process', 'validation', 'framing'],
  },
  'design-systems-tokens': {
    description: 'Components, variants, tokens, themes, consistency, scales, and design-system governance.',
    cues: ['design system', 'token', 'variant', 'theme', 'component API', 'consistency', 'scale'],
  },
  'desktop-specific-patterns': {
    description: 'Keyboard, hover, menus, windows, panels, density, shortcuts, and desktop conventions.',
    cues: ['desktop', 'keyboard shortcut', 'hover', 'menu', 'window', 'panel', 'high density', 'split pane'],
  },
  'enterprise-b2b-patterns': {
    description: 'Expert workflows, administration, roles, permissions, auditability, configuration, and B2B complexity.',
    cues: ['enterprise', 'admin', 'role', 'permission', 'audit', 'configuration', 'expert workflow', 'b2b'],
  },
  'feedback-error-handling': {
    description: 'System status, validation, errors, recovery, confirmations, warnings, undo, and asynchronous feedback.',
    cues: ['error', 'recovery', 'feedback', 'validation', 'warning', 'confirmation', 'status', 'undo'],
  },
  'forms-input': {
    description: 'Fields, labels, validation, input formats, form structure, completion, and data entry.',
    cues: ['form', 'field', 'input', 'validation', 'label', 'required', 'data entry', 'completion'],
  },
  'gamification': {
    description: 'Points, rewards, streaks, progress, competition, incentives, and game mechanics.',
    cues: ['points', 'reward', 'streak', 'leaderboard', 'competition', 'incentive', 'badge', 'gamification'],
  },
  'gestalt-principles': {
    description: 'Visual grouping through proximity, similarity, continuity, closure, figure-ground, and common region.',
    cues: ['grouping', 'proximity', 'similarity', 'continuity', 'closure', 'figure ground', 'common region'],
  },
  'human-centered-design': {
    description: 'User goals, real-world context, inclusive participation, research insight, journeys, and ecosystems.',
    cues: ['user goal', 'context', 'inclusive design', 'journey', 'ecosystem', 'research insight', 'edge case', 'actor', 'stakeholder', 'service', 'backstage', 'operational', 'handoff'],
  },
  'information-architecture': {
    description: 'Navigation, wayfinding, hierarchy, orientation, findability, labels, and content structure.',
    cues: ['navigation', 'wayfinding', 'findability', 'orientation', 'breadcrumb', 'information architecture', 'hierarchy'],
  },
  'interaction-patterns': {
    description: 'Affordances, states, direct manipulation, selection, actions, transitions, and interaction behavior.',
    cues: ['affordance', 'interaction', 'selected', 'disabled', 'drag', 'action', 'transition', 'state', 'button', 'cta', 'clickable'],
  },
  'internationalization': {
    description: 'Locale formats, translation, right-to-left direction, text expansion, currency, dates, and cultural adaptation.',
    cues: ['rtl', 'right to left', 'translation', 'locale', 'currency', 'date format', 'text expansion', 'language'],
  },
  'layout-visual-hierarchy': {
    description: 'Composition, focal points, hierarchy, scanning, spacing, grouping, salience, and visual weight.',
    cues: ['hierarchy', 'layout', 'focal point', 'scan', 'spacing', 'salience', 'visual weight', 'clutter'],
  },
  'mobile-responsive-patterns': {
    description: 'Touch, gestures, responsive breakpoints, adaptive layouts, bottom navigation, and mobile conventions.',
    cues: ['mobile', 'responsive', 'touch', 'gesture', 'breakpoint', 'adaptive', 'bottom navigation', 'safe area', 'viewport', 'tablet', 'width', 'shrink', 'reprioritize'],
  },
  'onboarding-empty-states': {
    description: 'First-run experiences, empty and zero states, product tours, examples, and gradual learning.',
    cues: ['onboarding', 'empty state', 'zero state', 'first run', 'tour', 'sample data', 'feature discovery'],
  },
  'performance-perception': {
    description: 'Latency, loading indicators, skeletons, progress, response time, and perceived speed.',
    cues: ['loading', 'latency', 'spinner', 'skeleton', 'progress bar', 'response time', 'wait', 'performance'],
  },
  'product-strategy': {
    description: 'Product value, feature fit, prioritization, scope, adoption, outcomes, and discovery-delivery choices.',
    cues: ['product strategy', 'prioritization', 'feature fit', 'scope', 'adoption', 'outcome', 'roadmap', 'value', 'fragmented feature', 'overlap', 'consolidate', 'merge capability'],
  },
  'reading-psychology': {
    description: 'Readability, scanning, typography, line length, plain language, emphasis, and content comprehension.',
    cues: ['readability', 'scanning', 'typography', 'line length', 'plain language', 'heading', 'whitespace', 'content'],
  },
  'search-filter-sort': {
    description: 'Search, autocomplete, filtering, sorting, saved views, result finding, and information seeking.',
    cues: ['search', 'filter', 'sort', 'autocomplete', 'facet', 'saved view', 'results', 'query'],
  },
  'trust-security-privacy': {
    description: 'Trust, consent, privacy, authentication, permissions, sensitive data, and high-stakes commitments.',
    cues: ['trust', 'privacy', 'security', 'consent', 'authentication', 'permission', 'sensitive data', 'commitment'],
  },
  'usability-heuristics': {
    description: 'General usability failures involving status, consistency, control, prevention, recovery, and efficiency.',
    cues: ['usability', 'heuristic', 'system status', 'consistency', 'user control', 'error prevention', 'efficiency'],
  },
  'workflow-step-processes': {
    description: 'Multi-step tasks, progress, approvals, handoffs, branching, bulk work, drafts, and process state.',
    cues: ['workflow', 'step', 'approval', 'handoff', 'branch', 'bulk', 'draft', 'process', 'wizard'],
  },
};

function numericId(id) {
  return Number(String(id).replace(/^UX-/, ''));
}

function build() {
  const errors = [];
  const seenIds = new Set();
  const seenFiles = new Set();
  const byCategory = new Map();

  for (const source of listEntryFiles(KB_ROOT)) {
    const fm = parseFrontmatter(source.content);
    if (!fm) {
      errors.push(`${source.file}: missing frontmatter`);
      continue;
    }

    const row = {
      id: fm.id,
      title: fm.title,
      category: fm.category,
      subcategory: fm.subcategory,
      tags: fm.tags,
      practicality: Number(fm.practicality),
      verifiability: fm.verifiability,
      mechanism: deriveMechanism(source.content, fm),
      file: source.file,
    };

    for (const field of FIELDS) {
      if (row[field] === undefined || row[field] === null || row[field] === '') {
        errors.push(`${source.file}: empty facet field ${field}`);
      }
    }
    if (!Array.isArray(row.tags) || row.tags.length === 0) errors.push(`${source.file}: tags must be a nonempty array`);
    if (!Number.isInteger(row.practicality) || row.practicality < 1 || row.practicality > 5) {
      errors.push(`${source.file}: invalid practicality ${fm.practicality}`);
    }
    if (!VERIFIABILITY.has(row.verifiability)) errors.push(`${source.file}: invalid verifiability ${row.verifiability}`);
    if (row.mechanism.includes('\n') || row.mechanism.length > 280) errors.push(`${source.file}: invalid mechanism length/shape`);
    if (seenIds.has(row.id)) errors.push(`${source.file}: duplicate ID ${row.id}`);
    if (seenFiles.has(row.file)) errors.push(`${source.file}: duplicate file`);
    seenIds.add(row.id);
    seenFiles.add(row.file);

    if (!byCategory.has(source.categorySlug)) byCategory.set(source.categorySlug, []);
    byCategory.get(source.categorySlug).push(row);
  }

  const slugs = [...byCategory.keys()].sort();
  const profileSlugs = Object.keys(CATEGORY_PROFILES).sort();
  if (JSON.stringify(slugs) !== JSON.stringify(profileSlugs)) {
    errors.push('Category profile keys do not match the KB category directories');
  }

  if (errors.length) throw new Error(errors.join('\n'));

  const files = new Map();
  const categories = [];
  for (const slug of slugs) {
    const entries = byCategory.get(slug).sort((a, b) => numericId(a.id) - numericId(b.id));
    const profile = CATEGORY_PROFILES[slug];
    const categoryNames = [...new Set(entries.map(entry => entry.category))];
    if (categoryNames.length !== 1) throw new Error(`${slug}: inconsistent category names: ${categoryNames.join(', ')}`);

    const payload = {
      schema_version: 1,
      category_slug: slug,
      category: categoryNames[0],
      description: profile.description,
      count: entries.length,
      fields: FIELDS,
      entries,
    };
    files.set(`${slug}.json`, `${JSON.stringify(payload, null, 2)}\n`);
    categories.push({
      slug,
      category: categoryNames[0],
      description: profile.description,
      cues: profile.cues,
      count: entries.length,
      file: `${slug}.json`,
    });
  }

  const index = {
    schema_version: 1,
    entry_count: seenIds.size,
    category_count: categories.length,
    fields: FIELDS,
    categories,
  };
  files.set('index.json', `${JSON.stringify(index, null, 2)}\n`);
  return { files, index };
}

function main() {
  let built;
  try {
    built = build();
  } catch (error) {
    console.error(`FAIL: ${error.message}`);
    process.exit(1);
  }

  const expectedNames = [...built.files.keys()].sort();
  if (CHECK) {
    const actualNames = fs.existsSync(OUTPUT_DIR)
      ? fs.readdirSync(OUTPUT_DIR).filter(name => name.endsWith('.json')).sort()
      : [];
    const stale = [];
    if (JSON.stringify(actualNames) !== JSON.stringify(expectedNames)) stale.push('file list differs');
    for (const [name, content] of built.files) {
      const file = path.join(OUTPUT_DIR, name);
      if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== content) stale.push(name);
    }
    if (stale.length) {
      console.error(`STALE: skills/ux-critique/facets (${stale.join(', ')})`);
      console.error('  Regenerate: node _tools/build-kb-facets.js');
      process.exit(1);
    }
    console.log(`OK: ${built.index.entry_count} facet rows across ${built.index.category_count} category files are current.`);
    return;
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  for (const name of fs.readdirSync(OUTPUT_DIR).filter(name => name.endsWith('.json'))) {
    if (!built.files.has(name)) fs.unlinkSync(path.join(OUTPUT_DIR, name));
  }
  for (const [name, content] of built.files) fs.writeFileSync(path.join(OUTPUT_DIR, name), content);
  const bytes = expectedNames.reduce((sum, name) => sum + Buffer.byteLength(built.files.get(name)), 0);
  console.log(`Wrote ${built.index.entry_count} facet rows across ${built.index.category_count} categories (${(bytes / 1024).toFixed(1)} KB).`);
}

if (require.main === module) main();

module.exports = { CATEGORY_PROFILES, FIELDS, build };
