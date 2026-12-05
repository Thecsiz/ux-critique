#!/usr/bin/env node
// Generates viewer.html — a self-contained kanban browser for all KB entries.
// Usage: node _tools/build-viewer.js
// Output: viewer.html (at KB root)

const fs = require('fs');
const path = require('path');

const REPO_ROOT = path.join(__dirname, '..');
const KB_ROOT = path.join(REPO_ROOT, 'skills', 'ux-critique', 'kb');
const OUT = path.join(REPO_ROOT, 'viewer.html');

// ── Walk entries ──────────────────────────────────────────────────────────────

function walkDir(dir, results = []) {
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    const stat = fs.statSync(full);
    if (stat.isDirectory() && !entry.startsWith('_') && !entry.startsWith('.') && entry !== 'docs') {
      walkDir(full, results);
    } else if (entry.match(/^UX-\d+.*\.md$/)) {
      results.push(full);
    }
  }
  return results;
}

// ── Parse frontmatter ─────────────────────────────────────────────────────────

function parseFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};
  const fm = {};
  for (const line of match[1].split('\n')) {
    if (line.startsWith('  ')) continue; // skip related sub-lines
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    let value = line.slice(colonIdx + 1).trim().replace(/^"|"$/g, '');
    fm[key] = value;
  }
  return fm;
}

function parseTags(tagsStr) {
  if (!tagsStr) return [];
  const match = tagsStr.match(/\[(.+)\]/);
  if (!match) return [];
  return match[1].split(',').map(t => t.trim());
}

function getBody(content) {
  // Strip frontmatter, return rest
  return content.replace(/^---\n[\s\S]*?\n---\n?/, '').trim();
}

// ── Collect entries ───────────────────────────────────────────────────────────

const files = walkDir(KB_ROOT).sort();
const entries = [];

for (const file of files) {
  const raw = fs.readFileSync(file, 'utf8');
  const fm = parseFrontmatter(raw);
  if (!fm.id) continue;

  const relatedLines = (raw.match(/^  - id: (UX-\d+)/gm) || []);
  entries.push({
    id: fm.id,
    title: fm.title || fm.id,
    category: fm.category || 'Uncategorized',
    subcategory: fm.subcategory || '',
    tags: parseTags(fm.tags),
    practicality: parseInt(fm.practicality) || 0,
    wireframe: fm.wireframe === 'true',
    implementation_type: fm.implementation_type || 'prose',
    practicality_reason: fm.practicality_reason || '',
    related_count: relatedLines.length,
    body: getBody(raw),
  });
}

// Sort by numeric ID
entries.sort((a, b) => {
  const na = parseInt(a.id.replace('UX-', ''));
  const nb = parseInt(b.id.replace('UX-', ''));
  return na - nb;
});

// Group by category. Curated column order = all 31 categories alphabetically by
// display name (the 5 newer categories are interleaved into their slots, not
// appended), so the append-any-unexpected fallback below normally yields nothing.
const CATEGORY_ORDER = [
  'Accessibility', 'AI/ML Interface Patterns', 'Behavioral Psychology',
  'Cognitive Load', 'Cognitive Psychology', 'Component Patterns',
  'Content Strategy & UX Writing', 'Dashboard Design', 'Data Display & Tables',
  'Design Process & Methodology', 'Design Systems & Tokens', 'Desktop-Specific Patterns',
  'Enterprise & B2B Patterns', 'Feedback & Error Handling', 'Forms & Input',
  'Gamification', 'Gestalt Principles', 'Human-Centered Design',
  'Information Architecture', 'Interaction Patterns', 'Internationalization',
  'Layout & Visual Hierarchy', 'Mobile & Responsive Patterns', 'Onboarding & Empty States',
  'Performance & Perception', 'Product Strategy', 'Reading Psychology',
  'Search, Filter & Sort', 'Trust, Security & Privacy', 'Usability Heuristics',
  'Workflow & Step Processes'
];

const byCategory = {};
for (const e of entries) {
  if (!byCategory[e.category]) byCategory[e.category] = [];
  byCategory[e.category].push(e);
}

// Use CATEGORY_ORDER, then append any unexpected categories
const categories = [
  ...CATEGORY_ORDER.filter(c => byCategory[c]),
  ...Object.keys(byCategory).filter(c => !CATEGORY_ORDER.includes(c)).sort(),
];

const data = JSON.stringify({ categories, entries: byCategory });

// ── HTML template ─────────────────────────────────────────────────────────────

const html = `<!DOCTYPE html>
<!-- License: viewer software MIT; embedded knowledge-base content CC BY 4.0. See LICENSE. -->
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>UX Knowledge Base</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --background: #ffffff;
  --foreground: #0a0a0a;
  --card: #ffffff;
  --card-foreground: #0a0a0a;
  --primary: #171717;
  --primary-foreground: #fafafa;
  --secondary: #f5f5f5;
  --secondary-foreground: #171717;
  --muted: #f5f5f5;
  --muted-foreground: #737373;
  --border: #e5e5e5;
  --input: #e5e5e5;
  --ring: #0a0a0a;
  --radius: 0.5rem;
  --font-sans: 'Geist', 'Inter', system-ui, sans-serif;
  --font-mono: 'Geist Mono', 'SF Mono', 'Fira Code', monospace;
}

@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #fafafa;
    --card: #111111;
    --card-foreground: #fafafa;
    --primary: #fafafa;
    --primary-foreground: #171717;
    --secondary: #262626;
    --secondary-foreground: #fafafa;
    --muted: #1a1a1a;
    --muted-foreground: #a3a3a3;
    --border: #262626;
    --input: #262626;
    --ring: #d4d4d4;
  }
}

html { color-scheme: light dark; }

body {
  font-family: var(--font-sans);
  background: var(--background);
  color: var(--foreground);
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* ── Header ── */
.header {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 1.25rem;
  border-bottom: 1px solid var(--border);
  background: var(--background);
  z-index: 10;
}

.about-btn {
  flex-shrink: 0;
  height: 1.75rem;
  padding: 0 0.75rem;
  background: transparent;
  border: 1px solid var(--border);
  border-radius: calc(var(--radius) - 2px);
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--muted-foreground);
  cursor: pointer;
  transition: background 0.12s, color 0.12s;
}
.about-btn:hover { background: var(--muted); color: var(--foreground); }

.header-title {
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  white-space: nowrap;
}

.header-count {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--muted-foreground);
}

.search-wrap {
  flex: 1;
  max-width: 28rem;
}

.search {
  width: 100%;
  height: 2rem;
  padding: 0 0.625rem;
  background: var(--muted);
  border: 1px solid var(--border);
  border-radius: calc(var(--radius) - 2px);
  font-family: var(--font-sans);
  font-size: 0.8125rem;
  color: var(--foreground);
  outline: none;
  transition: border-color 0.15s;
}
.search:focus { border-color: var(--ring); }
.search::placeholder { color: var(--muted-foreground); }

.header-stats {
  font-size: 0.75rem;
  color: var(--muted-foreground);
  font-family: var(--font-mono);
  white-space: nowrap;
}

/* ── Board ── */
.board {
  flex: 1;
  display: flex;
  gap: 0.75rem;
  padding: 0.875rem 1rem;
  overflow-x: auto;
  overflow-y: hidden;
  align-items: flex-start;
}

.board::-webkit-scrollbar { height: 10px; }
.board::-webkit-scrollbar-track { background: var(--muted); }
.board::-webkit-scrollbar-thumb { background: var(--muted-foreground); border-radius: 5px; }
.board::-webkit-scrollbar-thumb:hover { background: var(--foreground); }

/* ── Column ── */
.col {
  flex-shrink: 0;
  width: 250px;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-height: 100%;
}

.col.hidden { display: none; }

.col-header {
  flex-shrink: 0;
  padding: 0.5rem 0.75rem;
  background: var(--primary);
  color: var(--primary-foreground);
  border-radius: var(--radius);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.col-name {
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  line-height: 1.3;
  flex: 1;
  min-width: 0;
  opacity: 0.9;
}

.col-count {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  opacity: 0.5;
  flex-shrink: 0;
}

.col-cards {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  padding-bottom: 0.5rem;
}

.col-cards { scrollbar-width: none; }
.col-cards::-webkit-scrollbar { display: none; }

/* ── Card ── */
.card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: calc(var(--radius) - 2px);
  padding: 0.625rem;
  cursor: pointer;
  transition: background 0.12s, box-shadow 0.12s;
  box-shadow: 0 1px 2px 0 rgba(0,0,0,0.04);
}

.card:hover {
  background: var(--muted);
  box-shadow: 0 2px 6px 0 rgba(0,0,0,0.08);
}


.card.hidden { display: none; }

.card-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.375rem;
  margin-bottom: 0.25rem;
}

.card-id {
  font-family: var(--font-mono);
  font-size: 0.625rem;
  color: var(--muted-foreground);
}

.card-practicality {
  font-family: var(--font-mono);
  font-size: 0.625rem;
  font-weight: 600;
  color: var(--muted-foreground);
  flex-shrink: 0;
}
.card-practicality.high { color: var(--foreground); }

.card-title {
  font-size: 0.8125rem;
  font-weight: 500;
  line-height: 1.35;
  letter-spacing: -0.01em;
  margin-bottom: 0.4rem;
}

.card-meta {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  flex-wrap: wrap;
}

/* Subcategory — primary badge */
.badge {
  display: inline-flex;
  align-items: center;
  height: 1.125rem;
  padding: 0 0.375rem;
  border-radius: calc(var(--radius) - 4px);
  font-size: 0.5625rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  background: var(--secondary);
  color: var(--secondary-foreground);
  border: 1px solid var(--border);
  white-space: nowrap;
}

/* Type — secondary, smaller */
.type-pill {
  font-family: var(--font-mono);
  font-size: 0.5rem;
  color: var(--muted-foreground);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  white-space: nowrap;
}
.type-pill.code { color: var(--foreground); font-weight: 600; }

/* Related indicator */
.related-count {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 0.5625rem;
  color: var(--muted-foreground);
  white-space: nowrap;
}

/* ── Modal ── */
.modal-backdrop {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  z-index: 100;
  align-items: flex-start;
  justify-content: center;
  padding: 2rem 1rem;
  overflow-y: auto;
}

.modal-backdrop.open {
  display: flex;
}

.modal {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  width: 100%;
  max-width: 720px;
  min-height: 200px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.18);
  display: flex;
  flex-direction: column;
  margin: auto;
}

.modal-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.25rem 1.5rem 1rem;
  border-bottom: 1px solid var(--border);
}

.modal-title-group { flex: 1; min-width: 0; }

.modal-id {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  color: var(--muted-foreground);
  margin-bottom: 0.25rem;
}

.modal-title {
  font-size: 1.125rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.3;
}

.modal-meta {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-top: 0.625rem;
  align-items: center;
}

.modal-close {
  flex-shrink: 0;
  width: 2rem; height: 2rem;
  display: flex; align-items: center; justify-content: center;
  background: transparent;
  border: 1px solid var(--border);
  border-radius: calc(var(--radius) - 2px);
  cursor: pointer;
  color: var(--muted-foreground);
  font-size: 1rem;
  transition: background 0.12s, color 0.12s;
}
.modal-close:hover { background: var(--muted); color: var(--foreground); }

.modal-body {
  padding: 1.5rem;
  overflow-y: auto;
  max-height: calc(90vh - 120px);
}

/* ── Markdown rendering ── */
.md h1 { font-size: 1.25rem; font-weight: 700; letter-spacing: -0.02em; margin: 0 0 0.75rem; line-height: 1.3; }
.md h2 { font-size: 1rem; font-weight: 600; letter-spacing: -0.01em; margin: 1.5rem 0 0.5rem; padding-bottom: 0.375rem; border-bottom: 1px solid var(--border); }
.md h3 { font-size: 0.875rem; font-weight: 600; margin: 1.25rem 0 0.375rem; }
.md p { font-size: 0.875rem; line-height: 1.65; margin: 0.5rem 0; color: var(--card-foreground); }
.md strong { font-weight: 600; }
.md em { font-style: italic; }
.md ul, .md ol { padding-left: 1.25rem; margin: 0.5rem 0; }
.md li { font-size: 0.875rem; line-height: 1.6; margin: 0.2rem 0; }
.md ul li { list-style-type: disc; }
.md ol li { list-style-type: decimal; }
.md hr { border: none; border-top: 1px solid var(--border); margin: 1rem 0; }
.md a { color: var(--foreground); text-decoration: underline; text-underline-offset: 3px; }

/* inline code */
.md code {
  font-family: var(--font-mono);
  font-size: 0.8em;
  background: var(--muted);
  border: 1px solid var(--border);
  border-radius: 3px;
  padding: 0.1em 0.35em;
}

/* code/wireframe blocks */
.md pre {
  background: var(--muted);
  border: 1px solid var(--border);
  border-radius: calc(var(--radius) - 2px);
  padding: 0.875rem 1rem;
  overflow-x: auto;
  margin: 0.75rem 0;
}

.md pre code {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  line-height: 1.6;
  background: transparent;
  border: none;
  padding: 0;
  white-space: pre;
  tab-size: 2;
}

/* practicality reason callout */
.md .callout {
  background: var(--muted);
  border-left: 2px solid var(--border);
  border-radius: 0 calc(var(--radius) - 2px) calc(var(--radius) - 2px) 0;
  padding: 0.5rem 0.75rem;
  margin: 0.75rem 0;
  font-size: 0.8125rem;
  color: var(--muted-foreground);
}

/* tags list in modal */
.tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  margin-top: 0.375rem;
}

.tag {
  font-family: var(--font-mono);
  font-size: 0.5625rem;
  padding: 0.1rem 0.35rem;
  background: var(--muted);
  border: 1px solid var(--border);
  border-radius: 9999px;
  color: var(--muted-foreground);
}

/* no-results */
.no-results {
  padding: 3rem 1rem;
  text-align: center;
  color: var(--muted-foreground);
  font-size: 0.875rem;
  display: none;
}
.no-results.show { display: block; }
</style>
</head>
<body>

<header class="header">
  <span class="header-title">UX Knowledge Base</span>
  <span class="header-count" id="entryCount"></span>
  <div class="search-wrap">
    <input class="search" type="search" placeholder="Search entries…" id="searchInput" autocomplete="off">
  </div>
  <span class="header-stats" id="statsLabel"></span>
  <button class="about-btn" id="aboutBtn">About</button>
</header>

<div class="board" id="board"></div>
<p class="no-results" id="noResults">No entries match your search.</p>

<!-- About Modal -->
<div class="modal-backdrop" id="aboutBackdrop">
  <div class="modal" id="aboutModal" style="max-width:600px">
    <div class="modal-header">
      <div class="modal-title-group">
        <div class="modal-id">Reference</div>
        <div class="modal-title">UX Knowledge Base</div>
      </div>
      <button class="modal-close" id="aboutClose" aria-label="Close">✕</button>
    </div>
    <div class="modal-body md">
      <p>A structured reference library of <strong>${entries.length} UX design principles</strong> across <strong>${categories.length} categories</strong> — built to serve as the knowledge backbone for AI-assisted design critique.</p>
      <h2>What's in here</h2>
      <p>Each entry covers a single UX concept: a cognitive principle, interaction pattern, accessibility rule, gestalt law, or implementation technique. Entries are cross-referenced, tagged with a controlled vocabulary, and rated for practicality (1–5).</p>
      <h2>How to use it</h2>
      <p><strong>Browse</strong> by scrolling horizontally across the ${categories.length} category columns. Each card shows the entry ID, title, subcategory, content type, and how many related entries it links to.</p>
      <p><strong>Search</strong> using the bar at the top — matches against title, tags, subcategory, and ID simultaneously. Columns with no matches collapse automatically.</p>
      <p><strong>Open an entry</strong> by clicking any card to read the full content: context, what &amp; why, implementation steps, sources, and related entries.</p>
      <h2>Content types</h2>
      <p><strong>prose</strong> — conceptual or theoretical entries (cognitive biases, psychological principles)<br>
      <strong>code</strong> — entries with CSS, JS, or React implementation snippets<br>
      <strong>checklist</strong> — step-by-step evaluation criteria<br>
      <strong>mixed</strong> — combination of the above</p>
      <h2>Practicality ratings</h2>
      <p><strong>5</strong> — Universal, always apply &nbsp;·&nbsp; <strong>4</strong> — High, apply by default &nbsp;·&nbsp; <strong>3</strong> — Situational &nbsp;·&nbsp; <strong>2</strong> — Niche or advanced &nbsp;·&nbsp; <strong>1</strong> — Theoretical</p>
      <h2>License</h2>
      <p>The knowledge-base content is licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. The viewer software is licensed under MIT.</p>
      <p>Suggested attribution: <strong>UX Critique Knowledge Base by thecsiz</strong>, licensed under CC BY 4.0.</p>
    </div>
  </div>
</div>

<!-- Entry Modal -->
<div class="modal-backdrop" id="modalBackdrop">
  <div class="modal" id="modal">
    <div class="modal-header">
      <div class="modal-title-group">
        <div class="modal-id" id="modalId"></div>
        <div class="modal-title" id="modalTitle"></div>
        <div class="modal-meta" id="modalMeta"></div>
      </div>
      <button class="modal-close" id="modalClose" aria-label="Close">✕</button>
    </div>
    <div class="modal-body md" id="modalBody"></div>
  </div>
</div>

<script>
const DATA = ${data};

// ── Markdown renderer ─────────────────────────────────────────────────────────
function escapeHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function renderMarkdown(md) {
  const lines = md.split('\\n');
  let html = '';
  let i = 0;
  let inList = null; // 'ul' | 'ol'
  let inCode = false;
  let codeLang = '';
  let codeLines = [];

  function flushList() {
    if (inList) { html += '</' + inList + '>\\n'; inList = null; }
  }

  while (i < lines.length) {
    const line = lines[i];

    // Code block fence
    if (line.match(/^\`\`\`/)) {
      if (!inCode) {
        flushList();
        inCode = true;
        codeLang = line.slice(3).trim();
        codeLines = [];
      } else {
        inCode = false;
        const codeContent = escapeHtml(codeLines.join('\\n'));
        html += '<pre><code>' + codeContent + '</code></pre>\\n';
        codeLines = [];
      }
      i++; continue;
    }

    if (inCode) { codeLines.push(line); i++; continue; }

    // HR
    if (line.match(/^---+$/)) {
      flushList();
      html += '<hr>\\n';
      i++; continue;
    }

    // Headings
    const h = line.match(/^(#{1,3})\\s+(.*)/);
    if (h) {
      flushList();
      const level = h[1].length;
      const text = inlineMarkdown(h[2]);
      html += '<h' + level + '>' + text + '</h' + level + '>\\n';
      i++; continue;
    }

    // Unordered list
    const ul = line.match(/^[-*]\\s+(.*)/);
    if (ul) {
      if (inList !== 'ul') { flushList(); html += '<ul>\\n'; inList = 'ul'; }
      html += '<li>' + inlineMarkdown(ul[1]) + '</li>\\n';
      i++; continue;
    }

    // Ordered list
    const ol = line.match(/^\\d+\\.\\s+(.*)/);
    if (ol) {
      if (inList !== 'ol') { flushList(); html += '<ol>\\n'; inList = 'ol'; }
      html += '<li>' + inlineMarkdown(ol[1]) + '</li>\\n';
      i++; continue;
    }

    // Blank line
    if (line.trim() === '') {
      flushList();
      i++; continue;
    }

    // Paragraph
    flushList();
    html += '<p>' + inlineMarkdown(line) + '</p>\\n';
    i++;
  }

  flushList();
  if (inCode && codeLines.length) {
    html += '<pre><code>' + escapeHtml(codeLines.join('\\n')) + '</code></pre>\\n';
  }

  return html;
}

function inlineMarkdown(s) {
  // Escape HTML first
  s = s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  // Bold + italic
  s = s.replace(/\\*\\*\\*(.+?)\\*\\*\\*/g, '<strong><em>$1</em></strong>');
  s = s.replace(/\\*\\*(.+?)\\*\\*/g, '<strong>$1</strong>');
  s = s.replace(/\\*(.+?)\\*/g, '<em>$1</em>');
  // Inline code
  s = s.replace(/\`([^\`]+)\`/g, '<code>$1</code>');
  // Obsidian links → strip
  s = s.replace(/\\[\\[([^|\\]]+)\\|([^\\]]+)\\]\\]/g, '$2');
  s = s.replace(/\\[\\[([^\\]]+)\\]\\]/g, '$1');
  return s;
}

// ── Render board ──────────────────────────────────────────────────────────────


function buildBoard() {
  const board = document.getElementById('board');
  const totalEntries = DATA.categories.reduce((s, c) => s + (DATA.entries[c] || []).length, 0);
  document.getElementById('entryCount').textContent = totalEntries + ' entries';
  document.getElementById('statsLabel').textContent = DATA.categories.length + ' categories';

  for (const cat of DATA.categories) {
    const entries = DATA.entries[cat] || [];
    const col = document.createElement('div');
    col.className = 'col';
    col.dataset.category = cat;

    col.innerHTML =
      '<div class="col-header">' +
        '<span class="col-name">' + escapeHtml(cat) + '</span>' +
        '<span class="col-count" data-col-count>' + entries.length + '</span>' +
      '</div>' +
      '<div class="col-cards" data-cards></div>';

    const cardsEl = col.querySelector('[data-cards]');

    for (const entry of entries) {
      const card = document.createElement('div');
      card.className = 'card' + (entry.practicality === 5 ? ' p5' : '');
      card.dataset.id = entry.id;
      card.dataset.title = entry.title.toLowerCase();
      card.dataset.tags = entry.tags.join(' ').toLowerCase();
      card.dataset.subcategory = entry.subcategory.toLowerCase();

      card.innerHTML =
        '<div class="card-top">' +
          '<div class="card-id">' + entry.id + '</div>' +
          '<div class="card-practicality' + (entry.practicality >= 4 ? ' high' : '') + '">' + entry.practicality + '</div>' +
        '</div>' +
        '<div class="card-title">' + escapeHtml(entry.title) + '</div>' +
        '<div class="card-meta">' +
          (entry.subcategory ? '<span class="badge">' + escapeHtml(entry.subcategory) + '</span>' : '') +
          '<span class="type-pill' + (entry.implementation_type === 'code' ? ' code' : '') + '">' + entry.implementation_type + '</span>' +
          (entry.related_count > 0 ? '<span class="related-count">↔ ' + entry.related_count + '</span>' : '') +
        '</div>';

      card.addEventListener('click', () => openModal(entry));
      cardsEl.appendChild(card);
    }

    board.appendChild(col);
  }
}

// ── Search ────────────────────────────────────────────────────────────────────

let searchTimeout;

document.getElementById('searchInput').addEventListener('input', e => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => applySearch(e.target.value.trim().toLowerCase()), 80);
});

function applySearch(q) {
  const cols = document.querySelectorAll('.col');
  let totalVisible = 0;

  for (const col of cols) {
    const cards = col.querySelectorAll('.card');
    let visibleInCol = 0;

    for (const card of cards) {
      const matches = !q ||
        card.dataset.id.toLowerCase().includes(q) ||
        card.dataset.title.includes(q) ||
        card.dataset.tags.includes(q) ||
        card.dataset.subcategory.includes(q);
      card.classList.toggle('hidden', !matches);
      if (matches) visibleInCol++;
    }

    col.classList.toggle('hidden', visibleInCol === 0);
    const countEl = col.querySelector('[data-col-count]');
    if (countEl) countEl.textContent = visibleInCol;
    totalVisible += visibleInCol;
  }

  document.getElementById('statsLabel').textContent =
    q ? totalVisible + ' matching' : DATA.categories.length + ' categories';
  document.getElementById('noResults').classList.toggle('show', totalVisible === 0 && q.length > 0);
}

// ── Modal ─────────────────────────────────────────────────────────────────────

function findEntryById(rawId) {
  if (!rawId) return null;
  const needle = decodeURIComponent(rawId.trim()).replace(/^#/, '');
  for (const cat of DATA.categories) {
    for (const e of DATA.entries[cat] || []) {
      if (e.id === needle || e.id.toLowerCase() === needle.toLowerCase()) return e;
    }
  }
  return null;
}

function applyDeepLink() {
  const id = location.hash.slice(1);
  if (!id) {
    closeModal({ skipHashStrip: true });
    return;
  }
  const entry = findEntryById(id);
  if (entry) {
    openModal(entry, { syncHash: false });
  } else {
    closeModal();
  }
}

function openModal(entry, opts) {
  opts = opts || {};
  document.getElementById('modalId').textContent = entry.id;
  document.getElementById('modalTitle').textContent = entry.title;

  const meta = document.getElementById('modalMeta');
  meta.innerHTML =
    '<span class="badge">' + escapeHtml(entry.category) + '</span>' +
    (entry.subcategory ? '<span class="badge">' + escapeHtml(entry.subcategory) + '</span>' : '') +
    '<span class="type-pill' + (entry.implementation_type === 'code' ? ' code' : '') + '">' + entry.implementation_type + '</span>' +
    '<span class="card-practicality' + (entry.practicality >= 4 ? ' high' : '') + '" style="margin-left:auto">' + entry.practicality + '/5</span>';

  if (entry.tags.length) {
    meta.innerHTML += '<div class="tags-row">' +
      entry.tags.map(t => '<span class="tag">' + escapeHtml(t) + '</span>').join('') +
      '</div>';
  }

  document.getElementById('modalBody').innerHTML = renderMarkdown(entry.body);
  document.getElementById('modalBackdrop').classList.add('open');
  document.body.style.overflow = 'hidden';
  if (opts.syncHash !== false) {
    const next = '#' + entry.id;
    if (location.hash !== next) {
      history.replaceState(null, '', next);
    }
  }
}

function closeModal(opts) {
  opts = opts || {};
  document.getElementById('modalBackdrop').classList.remove('open');
  document.body.style.overflow = '';
  if (opts.skipHashStrip) return;
  if (location.hash) {
    history.replaceState(null, '', location.pathname + location.search);
  }
}

document.getElementById('aboutBtn').addEventListener('click', () => {
  document.getElementById('aboutBackdrop').classList.add('open');
  document.body.style.overflow = 'hidden';
});
document.getElementById('aboutClose').addEventListener('click', () => {
  document.getElementById('aboutBackdrop').classList.remove('open');
  document.body.style.overflow = '';
});
document.getElementById('aboutBackdrop').addEventListener('click', e => {
  if (e.target === e.currentTarget) {
    document.getElementById('aboutBackdrop').classList.remove('open');
    document.body.style.overflow = '';
  }
});

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalBackdrop').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    document.getElementById('aboutBackdrop').classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ── Init ──────────────────────────────────────────────────────────────────────

buildBoard();
applyDeepLink();
window.addEventListener('hashchange', applyDeepLink);
</script>
</body>
</html>`;

fs.writeFileSync(OUT, html);
console.log(`Built viewer.html — ${entries.length} entries across ${categories.length} categories`);
console.log(`Output: ${OUT}`);
