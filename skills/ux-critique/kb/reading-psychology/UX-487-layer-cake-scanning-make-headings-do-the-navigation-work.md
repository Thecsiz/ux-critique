---
id: UX-487
title: "Layer-Cake Scanning: Make Headings Do the Navigation Work"
category: Reading Psychology
subcategory: Scanning Patterns
tags: [scanning, content-structure, navigation, categorization]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Users scan before they read — F-pattern and Z-pattern awareness applies to every content layout"
---

# UX-487 — Layer-Cake Scanning: Make Headings Do the Navigation Work

**Category:** Reading Psychology · Scanning Patterns
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Layer-cake reading pattern:
  ████████████████  ← Heading 1 (scanned fully)
  ─────────────────   (body text skipped)
  ─────────────────
  ████████████████  ← Heading 2 (scanned fully)
  ─────────────────   (relevant section read)
  ─────────────────
  ████████████████  ← Heading 3 (scanned fully)

Users read the "cake" (headings) and skip the "cream"
(body) unless a heading makes the section seem relevant.
```

---

## Context

NNGroup's layer-cake pattern: users scan headings as a navigation system, reading body text only under headings that seem relevant to their goal. This means headings carry enormous informational weight — they determine whether the body content is read at all.

## What & Why

The layer-cake pattern is what happens when content is well-structured with headings. Users scan headings to locate relevant sections, then read those sections. This is more efficient than the F-pattern (which emerges when content lacks headings).

Design implication: **headings must be informative enough to support this navigation behavior**. Generic headings ("Introduction," "Overview," "Notes") fail this — they don't tell the reader whether the section is relevant.

Strong headings:
- Are specific: "What to do if payment fails" not "Payment Issues"
- Are front-loaded with keywords (UX-382)
- Predict the section content accurately

## How to Implement

1. **Use headings for all sections** — longer than 2–3 paragraphs. Apply this consistently across all instances in the interface to build user expectations.
2. **Make headings scannable and specific** — the heading should answer "what is this section about?". Apply this consistently across all instances in the interface to build user expectations.
3. **H2s for major sections, H3s for subsections** — don't skip levels. Violations of this rule should be flagged in design reviews as high-priority issues.
4. **Front-load keywords** — "Export options" not "Options for export.". Apply this consistently across all instances in the interface to build user expectations.
5. **Table of contents** — for long pages: generated from headings (see UX-385). Apply this consistently across all instances in the interface to build user expectations.
6. **Test by covering body text** — can a user understand the page structure from headings alone?.

## Sources

- Nielsen Norman Group — Layer-Cake Pattern in Web Scanning (nngroup.com)
- Nielsen Norman Group — How People Read Online (nngroup.com)
