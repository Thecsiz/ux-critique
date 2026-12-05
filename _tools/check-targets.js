const path = require('path');
const t = require(path.join(__dirname, '..', 'skills', 'ux-critique', 'kb', '_taxonomy', 'tags.json'));
const m = require(path.join(__dirname, '..', 'skills', 'ux-critique', 'kb', '_taxonomy', 'tag-migration.json')).mapping;

const canonical = new Set();
Object.keys(t.groups).forEach(g => Object.keys(t.groups[g].tags).forEach(tag => canonical.add(tag)));

const allTargets = new Set(Object.values(m));
const unknownTargets = [...allTargets].filter(v => !canonical.has(v));

console.log('Canonical tags count:', canonical.size);
console.log('Migration targets NOT in canonical vocabulary:', unknownTargets.length);
if (unknownTargets.length) console.log(unknownTargets);

const named = [
  'fitts-law','hicks-law','millers-law','jakobs-law','teslers-law',
  'von-restorff-effect','zeigarnik-effect','peak-end-rule',
  'serial-position-effect','doherty-threshold','banner-blindness','fogg-behavior-model',
  'parkinsons-law','postels-law','dual-process-theory'
];
console.log('\nNamed principle checks:');
named.forEach(p => console.log(' ', p + ':', canonical.has(p) ? 'PRESENT' : 'MISSING'));
