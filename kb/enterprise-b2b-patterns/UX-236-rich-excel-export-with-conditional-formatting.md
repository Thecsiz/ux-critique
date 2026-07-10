---
id: UX-236
title: Rich Excel Export with Conditional Formatting
category: Enterprise & B2B Patterns
subcategory: Data & Export
tags: [enterprise, data-visualization]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "B2B pattern relevant for products with complex organizational or compliance requirements"
related:
  - id: UX-216
    type: complements
---

# UX-236 — Rich Excel Export with Conditional Formatting

**Category:** Enterprise & B2B Patterns · Data & Export
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
PLAIN CSV EXPORT vs. RICH EXCEL EXPORT
┌──────────────────────────────┐  ┌────────────────────────────────────┐
│ CSV:                         │  │ Excel (.xlsx):                     │
│ Company,Status,Score         │  │ Company     Status    Score        │
│ Acme,Active,87               │  │ Acme Corp   Active ●   87  ████   │
│ Globex,At Risk,31            │  │ Globex      At Risk ⚠  31  ██     │
│ Initech,Active,72            │  │ Initech     Active ●   72  ████   │
│ (raw, no formatting)         │  │ (headers frozen, status colored,   │
│                              │  │  score as data bar, row striping)  │
└──────────────────────────────┘  └────────────────────────────────────┘
                                  [1] conditional formatting preserved
                                  [2] column widths set, headers bold
```

---

## Context
Enterprise B2B products where power users need to export data for analysis, reporting, or sharing with stakeholders who live in Excel. Relevant when users need more than raw CSV data.

## What & Why
Basic CSV export (UX-216) is sufficient for most use cases. Rich Excel export is the right pattern when:
- The exported data is shared directly with executives or clients as a deliverable
- Status-based color coding provides meaningful context (red = at risk, green = healthy)
- The data is used for reporting where professional presentation matters
- Users need to do further analysis that benefits from pre-formatted Excel (pivot tables, charts)

Rich Excel export generates `.xlsx` files using a library (ExcelJS, SheetJS, Python openpyxl) rather than simply creating a CSV with a .xls extension. This enables:

**Column formatting**: auto-fitted column widths, bold headers, frozen first row for scrolling
**Conditional formatting**: status colors applied as cell background fills (red/amber/green)
**Data bars**: numeric columns (scores, revenue) show data bars for visual comparison
**Number formatting**: currency values formatted as currency, dates formatted as dates (not strings)
**Multiple sheets**: summary sheet + detail sheet, or multiple data categories on separate sheets

The key: the Excel file should open to something useful and professional-looking without any post-processing by the user.

This is moderate practicality because it requires meaningful implementation investment and is most valuable when Excel is a primary workflow tool for the target user base — which is true for finance, operations, and sales roles, less so for engineering/technical roles.

## How to Implement
1. Choose a library: ExcelJS (Node.js), openpyxl (Python), or SheetJS — all support rich formatting
2. Freeze the header row (first row frozen in Excel view)
3. Set column widths: auto-calculate based on content length (max content width + padding)
4. Apply bold formatting to header row
5. Apply conditional formatting for status columns: map status values to cell background colors using semantic color values
6. Add data bars for numeric score/metric columns
7. Format currency, date, and percentage columns with appropriate Excel number formats
8. Test the file: open in both Excel and Google Sheets — ensure formatting is preserved

## Sources
- Nielsen Norman Group: Data Tables — nngroup.com/articles/data-tables
- ExcelJS documentation — github.com/exceljs/exceljs
- SAP Fiori Design Guidelines: Export — experience.sap.com/fiori-design-web
