---
id: UX-226
title: Guided Import with Template, Mapping, and Repair
category: Enterprise & B2B Patterns
subcategory: Data & Export
tags: [enterprise, onboarding]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Broadly applicable to B2B products where teams, workflows, or admin controls exist"
---

# UX-226 — Guided Import with Template, Mapping, and Repair

**Category:** Enterprise & B2B Patterns · Data Import
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
IMPORT FLOW — 4 STEPS
┌────────────────────────────────────────────────────────────────────┐
│ Step 1: Upload    Step 2: Map fields    Step 3: Review    Step 4: Import│
├────────────────────────────────────────────────────────────────────┤
│ STEP 2: Map your columns to [Product] fields                       │
│                                                                    │
│ Your CSV column      →    [Product] field       Status            │
│ ─────────────────────────────────────────────────────────────────  │
│ "Company Name"       →    Company Name      ▾   ✓ Auto-matched    │
│ "company_email"      →    Primary Email     ▾   ✓ Auto-matched    │
│ "Revenue"            →    ARR (Annual)      ▾   ⚠ Review          │
│ "Status_Code"        →    [Not mapped]      ▾   ● Skip            │
│                                                                    │
│ [← Back]                          Preview (3 rows)    [Continue →]│
└────────────────────────────────────────────────────────────────────┘

STEP 3: REPAIR ERRORS
│ 3 rows have errors:  Revenue column: "N/A" is not a valid number   │
│ [Fix inline] [Skip these rows] [Download error report]             │
```

---

## Context
Enterprise B2B products where initial data population comes from CSV/Excel import — CRMs, project management tools, HR systems, any platform that needs to absorb existing data from other tools.

## What & Why
Data import is a high-stakes, high-friction workflow. Getting it wrong means corrupted data, missing records, or failed onboarding. Getting it right means the user has their data in the product immediately and can start working.

The fundamental import challenge: user data is messy. Column names vary ("Company Name" / "company_name" / "Account" all mean the same thing). Formats differ. Values are sometimes missing or invalid.

A four-step guided import handles this systematically:

**Step 1 — Upload**: accept CSV or Excel. Show a preview of the first few rows immediately so the user can confirm they uploaded the right file.

**Step 2 — Mapping**: auto-map columns by fuzzy-matching column headers to system field names. Show confidence with status indicators (✓ auto-matched, ⚠ review suggested, ● unmapped). Let users override auto-mapping via dropdown. Offer "create new custom field" for columns that don't match anything.

**Step 3 — Preview and repair**: before importing, validate all data. Show a preview of how the data will appear in the product. Surface errors: invalid date formats, required fields missing, values that don't match allowed options. Offer repair options: fix inline, skip errored rows, or download an error report to fix in the original file.

**Step 4 — Import and confirm**: show progress for large imports. Summary after completion: "X records imported, Y skipped (errors)."

Baymard Institute's research on complex forms and multi-step processes confirms that progress indicators, validation at each step (not just final submit), and inline error repair dramatically improve completion rates.

## How to Implement
1. **Offer template download** — a pre-formatted CSV/Excel template with correct column headers and sample data. Include all visible columns, respect active filters and sort order, and offer both CSV and Excel format options.
2. **Build column mapping UI** — auto-map + user-overridable dropdowns for each source column. Provide a downloadable template with example data, validate on upload, and show row-by-row error details for repair.
3. **Show live preview** — 3–5 sample rows shown through the mapping in real time. Provide a downloadable template with example data, validate on upload, and show row-by-row error details for repair.
4. **Validate before import** — run full validation pass, return row-level errors. Provide a downloadable template with example data, validate on upload, and show row-by-row error details for repair.
5. **Repair UI** — allow inline editing of invalid values, or skip specific rows. Allow users to resize, reorder, and toggle column visibility, persisting their layout preferences across sessions.
6. **Error report download** — CSV of all errored rows with error description in an added column. Include all visible columns, respect active filters and sort order, and offer both CSV and Excel format options.
7. **Import progress** — async for large files — progress bar + email when complete. Provide a downloadable template with example data, validate on upload, and show row-by-row error details for repair.

## Sources
- Baymard Institute: Form and Import UX — baymard.com
- Nielsen Norman Group: Multi-Step Process Design — nngroup.com/articles/wizard-design
- Salesforce: Data Import Wizard patterns — salesforce.com
