#!/usr/bin/env node
// Privacy-safe local citation frequency recorder and cold-entry report.
// Stores aggregate UX-NNN/category counts only—never design content or finding prose.

const fs = require('fs');
const os = require('os');
const path = require('path');

const IDS_FILE = path.join(__dirname, '..', 'kb-ids.json');
const DEFAULT_USAGE_FILE = path.join(os.homedir(), '.ux-critique', 'citation-usage.json');

function loadIdMeta() {
  const payload = JSON.parse(fs.readFileSync(IDS_FILE, 'utf8'));
  return payload.ids || {};
}

function emptyUsage() {
  return {
    schema_version: 1,
    total_runs: 0,
    uncited_runs: 0,
    total_citations: 0,
    by_id: {},
    by_category: {},
  };
}

function readUsage(file) {
  if (!fs.existsSync(file)) return emptyUsage();
  const usage = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (usage.schema_version !== 1) throw new Error(`Unsupported usage schema in ${file}`);
  return usage;
}

function recordUsage(usage, ids, idMeta) {
  const uniqueIds = [...new Set(ids)];
  const invalid = uniqueIds.filter(id => !idMeta[id]);
  if (invalid.length) throw new Error(`Unknown citation ID(s): ${invalid.join(', ')}`);

  const next = JSON.parse(JSON.stringify(usage));
  next.total_runs += 1;
  if (uniqueIds.length === 0) next.uncited_runs += 1;
  for (const id of uniqueIds) {
    const category = idMeta[id].category_slug;
    next.total_citations += 1;
    next.by_id[id] = (next.by_id[id] || 0) + 1;
    next.by_category[category] = (next.by_category[category] || 0) + 1;
  }
  return next;
}

function writeAtomic(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const temporary = `${file}.${process.pid}.tmp`;
  try {
    fs.writeFileSync(temporary, `${JSON.stringify(value, null, 2)}\n`, { mode: 0o600 });
    fs.renameSync(temporary, file);
  } finally {
    if (fs.existsSync(temporary)) fs.unlinkSync(temporary);
  }
}

function buildReport(usage, idMeta) {
  const entries = Object.entries(idMeta).map(([id, meta]) => ({
    id,
    title: meta.title,
    category: meta.category_slug,
    citations: usage.by_id[id] || 0,
  })).sort((a, b) => a.citations - b.citations || Number(a.id.slice(3)) - Number(b.id.slice(3)));

  const categoryNames = [...new Set(Object.values(idMeta).map(meta => meta.category_slug))].sort();
  const categories = categoryNames.map(category => {
    const categoryEntries = entries.filter(entry => entry.category === category);
    return {
      category,
      citations: usage.by_category[category] || 0,
      cited_entries: categoryEntries.filter(entry => entry.citations > 0).length,
      entry_count: categoryEntries.length,
    };
  }).sort((a, b) => a.citations - b.citations || a.category.localeCompare(b.category));

  return {
    schema_version: 1,
    total_runs: usage.total_runs,
    uncited_runs: usage.uncited_runs,
    total_citations: usage.total_citations,
    cited_entry_count: entries.filter(entry => entry.citations > 0).length,
    cold_entry_count: entries.filter(entry => entry.citations === 0).length,
    cold_category_count: categories.filter(category => category.citations === 0).length,
    categories,
    cold_entries: entries.filter(entry => entry.citations === 0),
  };
}

function parseArgs(argv) {
  const valueFor = flag => {
    const index = argv.indexOf(flag);
    return index >= 0 ? argv[index + 1] : undefined;
  };
  const ids = valueFor('--ids');
  return {
    ids: ids ? ids.split(',').map(value => value.trim()).filter(Boolean) : null,
    none: argv.includes('--none'),
    report: argv.includes('--report'),
    dryRun: argv.includes('--dry-run'),
    json: argv.includes('--json'),
    limit: Number(valueFor('--limit')) || 20,
    file: valueFor('--path') || process.env.UX_CRITIQUE_USAGE_PATH || DEFAULT_USAGE_FILE,
  };
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  const idMeta = loadIdMeta();
  let usage = readUsage(options.file);

  if (options.report) {
    const report = buildReport(usage, idMeta);
    if (options.json) {
      process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
      return;
    }
    console.log(`Citation usage: ${report.total_runs} runs · ${report.total_citations} citations · ${report.cold_entry_count}/${Object.keys(idMeta).length} cold entries`);
    console.log(`Cold categories: ${report.categories.filter(category => category.citations === 0).map(category => category.category).join(', ') || 'none'}`);
    for (const entry of report.cold_entries.slice(0, options.limit)) {
      console.log(`  ${entry.id} · ${entry.category} · ${entry.title}`);
    }
    if (report.cold_entries.length > options.limit) console.log(`  … ${report.cold_entries.length - options.limit} more (use --json for all)`);
    return;
  }

  if (process.env.UX_CRITIQUE_DISABLE_USAGE === '1') {
    console.log('Citation usage recording disabled by UX_CRITIQUE_DISABLE_USAGE=1.');
    return;
  }
  if (!options.ids && !options.none) throw new Error('Pass --ids UX-NNN[,UX-NNN] or --none');

  usage = recordUsage(usage, options.none ? [] : options.ids, idMeta);
  if (!options.dryRun) writeAtomic(options.file, usage);
  console.log(`${options.dryRun ? 'Would record' : 'Recorded'} citation usage: run ${usage.total_runs} · ${options.none ? 0 : options.ids.length} citation(s).`);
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
  buildReport,
  emptyUsage,
  readUsage,
  recordUsage,
};
