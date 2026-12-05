#!/usr/bin/env node
// Checks that the license files shipped inside the skill folder are identical
// to the repository-root copies, so standalone installs carry current terms.
const fs = require('fs');
const path = require('path');

const REPO_ROOT = path.join(__dirname, '..');
const SKILL_DIR = path.join(REPO_ROOT, 'skills', 'ux-critique');
const FILES = ['LICENSE', 'LICENSE-MIT', 'LICENSE-CC-BY-4.0', 'THIRD_PARTY_NOTICES.md'];

const failures = FILES.filter((name) => {
  const root = path.join(REPO_ROOT, name);
  const copy = path.join(SKILL_DIR, name);
  return !fs.existsSync(copy) || !fs.readFileSync(root).equals(fs.readFileSync(copy));
});

if (failures.length) {
  console.error(`FAIL: skills/ux-critique/ copies differ from or are missing: ${failures.join(', ')}`);
  console.error('Fix: cp LICENSE LICENSE-MIT LICENSE-CC-BY-4.0 THIRD_PARTY_NOTICES.md skills/ux-critique/');
  process.exit(1);
}
console.log(`OK: ${FILES.length} license files in skills/ux-critique/ match the root copies.`);
