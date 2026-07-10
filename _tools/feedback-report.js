#!/usr/bin/env node
// Aggregate the ux-critique feedback log into a calibration report.
// Reads ~/.ux-critique/feedback.jsonl (override: UX_CRITIQUE_FEEDBACK_PATH).
// No deps. Local only — reads the log, never writes or sends anything.
// Usage: node _tools/feedback-report.js

const fs = require('fs');
const os = require('os');
const path = require('path');

const LOG = process.env.UX_CRITIQUE_FEEDBACK_PATH
  || path.join(os.homedir(), '.ux-critique', 'feedback.jsonl');

function rate(accepted, total) {
  return total ? `${((accepted / total) * 100).toFixed(0)}% (${accepted}/${total})` : 'n/a';
}

function loadRows(file) {
  if (!fs.existsSync(file)) return { rows: [], bad: 0, missing: true };
  const lines = fs.readFileSync(file, 'utf8').split('\n').filter(l => l.trim());
  const rows = []; let bad = 0;
  for (const l of lines) { try { rows.push(JSON.parse(l)); } catch { bad++; } }
  return { rows, bad, missing: false };
}

function groupAcceptance(rows, key) {
  const g = new Map(); // value -> { total, accepted }
  for (const r of rows) {
    const v = r[key] == null ? '(none)' : r[key];
    const e = g.get(v) || { total: 0, accepted: 0 };
    e.total++; if (r.verdict === 'accepted') e.accepted++;
    g.set(v, e);
  }
  return g;
}

function printGroup(title, g, sortByCount) {
  console.log(`\n${title}`);
  const entries = [...g.entries()];
  entries.sort(sortByCount ? (a, b) => b[1].total - a[1].total
                           : (a, b) => (a[0] < b[0] ? -1 : 1));
  for (const [v, e] of entries) {
    console.log(`  ${String(v).padEnd(16)} ${rate(e.accepted, e.total)}`);
  }
}

function main() {
  const { rows, bad, missing } = loadRows(LOG);
  console.log('ux-critique feedback report');
  console.log(`log: ${LOG}`);
  if (missing || rows.length === 0) {
    console.log(missing
      ? '\nNo log yet. Run critiques and say "capture feedback" to start logging.'
      : '\nLog is empty.');
    return;
  }
  if (bad) console.log(`(skipped ${bad} unparseable line(s))`);

  const total = rows.length;
  const accepted = rows.filter(r => r.verdict === 'accepted').length;
  console.log(`\nrows: ${total} · overall acceptance: ${rate(accepted, total)}`);
  if (total < 20) console.log('⚠ insufficient data (<20 rows) — the calibration below is noisy.');

  printGroup('acceptance by CONFIDENCE (the calibration signal — act_on_it should beat judgment_call):',
    groupAcceptance(rows, 'confidence'));
  printGroup('acceptance by SEVERITY:', groupAcceptance(rows, 'severity'));
  printGroup('acceptance by DIMENSION:', groupAcceptance(rows, 'dimension'));
  printGroup('acceptance by CITATION (most-used first):', groupAcceptance(rows, 'citation'), true);

  const verdicts = new Map();
  for (const r of rows) { const v = r.verdict || '(none)'; verdicts.set(v, (verdicts.get(v) || 0) + 1); }
  console.log('\nverdict counts:');
  for (const [v, n] of [...verdicts.entries()].sort((a, b) => b[1] - a[1])) {
    console.log(`  ${String(v).padEnd(16)} ${n}`);
  }
}

main();
