---
id: UX-518
title: Bulk Import Five-Stage Workflow
category: Workflow & Step Processes
subcategory: Task Continuity
tags: [enterprise, workflow, validation]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Task continuity patterns apply whenever users need to resume interrupted workflows"
---

# UX-518 — Bulk Import Five-Stage Workflow

**Category:** Workflow & Step Processes · Import Workflows
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Step indicators:
  ✓ Upload  ✓ Map Fields  ◌ Validate  ○ Review  ○ Import

Stage 3: Validate
  ┌──────────────────────────────────────────────────┐
  │  Validating 5,000 rows...                        │
  │  ████████████████░░░░░░  3,200 / 5,000          │
  │                                                  │
  │  Issues found:                                   │
  │  ⚠ 42 rows: Missing required "Email" field      │
  │  ⚠ 12 rows: Invalid phone number format         │
  │                              [Fix issues] [Skip] │
  └──────────────────────────────────────────────────┘
```

---

## Context

Bulk data imports are high-stakes operations that fail in frustrating ways when data issues are discovered only after the full import runs. A five-stage workflow catches problems before they cause data corruption or require manual cleanup.

## What & Why

The five stages:
1. **Upload**: accept file, detect format, show preview of first rows
2. **Field mapping**: map source columns to destination fields; suggest matches
3. **Validation**: check data quality without committing; surface all issues
4. **Review**: show summary of what will be imported; highlight skipped/fixed rows
5. **Import**: commit the data; show progress; provide results summary

Key insight: **validation before commit**. Users see all problems at once and can decide to fix-and-retry or proceed-with-skips — rather than discovering issues mid-import.

## How to Implement

1. **Stage 1 (Upload)** — drag-and-drop file upload; detect CSV/Excel; preview first 10 rows.
2. **Stage 2 (Map)** — auto-match columns by name; allow manual remapping; required fields highlighted. Apply this consistently across all instances in the interface to build user expectations.
3. **Stage 3 (Validate)** — dry-run validation; list all row-level issues grouped by type. Aim for 3-5 items per group — this aligns with working memory capacity limits.
4. **Stage 4 (Review)** — "X records will be imported, Y skipped, Z updated." Downloadable error report.
5. **Stage 5 (Import)** — progress tracking; completion summary with download of import log.
6. **Allow partial import** — let users import valid rows even if some have errors. Display error messages inline next to the relevant field, not in a generic banner at the top.

## Sources

- Baymard Institute — Data Import UX (baymard.com)
- Nielsen Norman Group — Wizard Design (nngroup.com)
