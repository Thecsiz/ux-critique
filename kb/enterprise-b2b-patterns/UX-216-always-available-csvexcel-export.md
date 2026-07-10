---
id: UX-216
title: Always-Available CSV/Excel Export
category: Enterprise & B2B Patterns
subcategory: Data & Export
tags: [enterprise, data-visualization]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Enterprise-critical pattern — required for any B2B product handling roles, data, or compliance"
related:
  - id: UX-236
    type: complements
---

# UX-216 — Always-Available CSV/Excel Export

**Category:** Enterprise & B2B Patterns · Data & Export
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
EXPORT AFFORDANCE LOCATIONS
┌───────────────────────────────────────────────────────────────────┐
│ Pipeline Overview                [+ New] [Filter ▾] [Export ▾]   │
│                                                                    │
│ EXPORT MENU:                                                       │
│ ┌─────────────────────────────────────────────┐                   │
│ │ Export current view (47 records)            │                   │
│ │   📄 CSV — all columns                      │                   │
│ │   📊 Excel (.xlsx) — with formatting        │                   │
│ │   ─────────────────────────────────────     │                   │
│ │ Export all records (312 records)            │                   │
│ │   📄 CSV                                    │                   │
│ │   📊 Excel                                  │                   │
│ └─────────────────────────────────────────────┘                   │
└───────────────────────────────────────────────────────────────────┘
```

---

## Context
Any enterprise application that displays data in tables, lists, or reports. Export is not an advanced feature — it is a baseline expectation for any enterprise product.

## What & Why
Enterprise users live in spreadsheets. They analyze data, build reports, share results with stakeholders, and feed other tools — all via Excel or CSV. An enterprise product that cannot export its data is not enterprise-ready.

Baymard Institute's enterprise usability research and Nielsen Norman Group's studies consistently identify data export as a top enterprise user need. Users who can't export often find workarounds (screenshots, manual copy-paste) or abandon the tool for spreadsheet-native workflows.

Export must be:
- **Always visible**: an Export button in the toolbar of every data view, not buried in settings
- **Context-aware**: export the *current view* (applying active filters, column visibility, and sort order) as the primary action; offer "export all" as secondary
- **Format choice**: CSV for raw data (universal compatibility); Excel (.xlsx) for formatted exports with headers, column widths, and conditional formatting
- **Immediate**: small datasets export synchronously with a download; large datasets can use async "email when ready" pattern with a progress indicator
- **Labeled with count**: "Export current view (47 records)" sets expectations about what will be exported

The export should respect column visibility and order as configured by the user. A user who has hidden certain columns in their view should not have hidden columns appear in the export.

## How to Implement
1. **Add [Export ▾] button** — to the toolbar of every significant data view. Group related actions with visual dividers and limit visible items to 7-9 to prevent cognitive overload.
2. **Dropdown offers** — CSV (current view), Excel (current view), CSV (all records), Excel (all records). Include all visible columns, respect active filters and sort order, and offer both CSV and Excel format options.
3. **"Current view" respects** — active filters, column visibility, column order, sort order. Allow users to resize, reorder, and toggle column visibility, persisting their layout preferences across sessions.
4. **For large datasets (>10,000 rows)** — trigger async export, show "Preparing export..." notification, email download link. Include all visible columns, respect active filters and sort order, and offer both CSV and Excel format options.
5. **CSV** — UTF-8 with BOM (for Excel compatibility), proper quote escaping, header row. Include all visible columns, respect active filters and sort order, and offer both CSV and Excel format options.
6. **Excel (.xlsx)** — column headers, appropriate column widths, frozen top row, data starts row 2. Include all visible columns, respect active filters and sort order, and offer both CSV and Excel format options.
7. **Log exports in audit** — trail (who exported what, when). Include all visible columns, respect active filters and sort order, and offer both CSV and Excel format options.

## Sources
- Baymard Institute: Enterprise UX Research — baymard.com
- Nielsen Norman Group: Data Tables and Export — nngroup.com/articles/data-tables
- SAP Fiori Design Guidelines: Export patterns — experience.sap.com/fiori-design-web
