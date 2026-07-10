#!/usr/bin/env node
/**
 * build-lean-cards.js — generate a lean, paste-ready copy of the Figma card
 * builder for the `use_figma` write path.
 *
 * WHY: `scripts/figma-cards.js` is the fully-commented maintainer source of
 * truth (~46 KB). `use_figma`'s `code` param caps near 50 KB, so the commented
 * builder leaves no room for a flow's worth of card prose in one call. This
 * tool strips comments + blank lines (LINE-SAFE — it never edits a code line,
 * so strings/URLs/regex literals are untouched) and writes
 * `scripts/figma-cards.lean.js`, the build agents actually paste into use_figma.
 *
 * One source of truth: edit figma-cards.js, then run this. CI/validate can run
 * `node _tools/build-lean-cards.js --check` to confirm the lean copy is current.
 *
 * Usage:
 *   node _tools/build-lean-cards.js          # (re)generate the lean copy
 *   node _tools/build-lean-cards.js --check  # exit 1 if lean copy is stale
 */
const fs = require("fs");
const path = require("path");

const SRC = path.join(__dirname, "..", "skills", "ux-critique", "scripts", "figma-cards.js");
const OUT = path.join(__dirname, "..", "skills", "ux-critique", "scripts", "figma-cards.lean.js");

const BANNER =
  "// GENERATED — do not edit. Source of truth: scripts/figma-cards.js\n" +
  "// Regenerate: node _tools/build-lean-cards.js  (strips comments only; behavior is identical)\n" +
  "// This lean copy is the paste target for the use_figma write path (fits the ~50 KB code cap alongside card prose).\n";

function lean(src) {
  const out = [];
  let inBlock = false;
  for (const line of src.split("\n")) {
    const t = line.trim();
    if (inBlock) {
      // inside a block comment that began on a previous line
      if (t.includes("*/")) inBlock = false;
      continue;
    }
    // whole-line block comment (opens and may or may not close on this line)
    if (t.startsWith("/*") || t.startsWith("*")) {
      if (t.startsWith("/*") && !t.includes("*/")) inBlock = true;
      continue;
    }
    // whole-line // comment
    if (t.startsWith("//")) continue;
    // blank line
    if (t === "") continue;
    // code line — keep verbatim (never touch: preserves strings, URLs, regex, trailing comments)
    out.push(line);
  }
  return BANNER + out.join("\n") + "\n";
}

const src = fs.readFileSync(SRC, "utf8");
const generated = lean(src);

const check = process.argv.includes("--check");
if (check) {
  const current = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : "";
  if (current !== generated) {
    console.error("STALE: figma-cards.lean.js is out of date. Run: node _tools/build-lean-cards.js");
    process.exit(1);
  }
  console.log("OK: figma-cards.lean.js is up to date.");
  process.exit(0);
}

fs.writeFileSync(OUT, generated);
const srcKB = (Buffer.byteLength(src) / 1024).toFixed(1);
const outKB = (Buffer.byteLength(generated) / 1024).toFixed(1);
console.log(`Wrote ${path.relative(path.join(__dirname, ".."), OUT)} — ${outKB} KB (from ${srcKB} KB source).`);
