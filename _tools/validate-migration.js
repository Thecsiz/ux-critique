const path = require('path');
const root = path.join(__dirname, '..');
const tags = require(path.join(root, '_tools/output/tags-frequency.json'));
const migration = require(path.join(root, 'skills', 'ux-critique', 'kb', '_taxonomy/tag-migration.json')).mapping;
const missing = tags.filter(t => !migration[t.tag]);
console.log('Missing mappings:', missing.length);
if (missing.length) {
  console.log(missing.slice(0, 20).map(t => t.tag));
}
