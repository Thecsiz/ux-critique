---
id: UX-234
title: Print and Export Formatting
category: Enterprise & B2B Patterns
subcategory: Data & Export
tags: [enterprise, typography]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "B2B pattern relevant for products with complex organizational or compliance requirements"
---

# UX-234 — Print and Export Formatting

**Category:** Enterprise & B2B Patterns · Data & Export
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
PRINT LAYOUT vs. SCREEN LAYOUT
SCREEN:                            PRINT/PDF:
┌────────────────────────────┐     ┌─────────────────────────────┐
│ [Nav] [Sidebar] [Content]  │     │ ┌───────────────────────┐   │
│  Nav and toolbars visible  │  →  │ │ [Logo]    Report Title │   │
│  Colors full (interactive) │     │ ├───────────────────────┤   │
│  Hover effects, etc.       │     │ │ Data table — clean     │   │
│                            │     │ │ No nav, no toolbars    │   │
│                            │     │ │ Print-safe colors      │   │
│                            │     │ ├───────────────────────┤   │
│                            │     │ │ Page 1 of 3           │   │
│                            │     │ └───────────────────────┘   │
└────────────────────────────┘     └─────────────────────────────┘
```

---

## Context
Enterprise applications where data or reports need to be shared in print or PDF form — financial reports, compliance documents, project status reports, invoices, work orders.

## What & Why
Enterprise users regularly need to share product data with stakeholders who aren't in the system — executives, clients, auditors, regulatory bodies. Print and PDF export are the universal format for this.

The failure mode: using browser print that captures the full screen layout — including navigation bars, sidebars, empty state illustrations, interactive buttons, and UI chrome that is meaningless on paper. The result looks like a screenshot of software, not a professional document.

A proper print/PDF layout:
- **Strips navigation**: no sidebars, toolbars, or application chrome
- **Adds document headers**: logo, report title, date range, generated-by info
- **Adds pagination**: page numbers ("Page 1 of 3") in footer
- **Print-safe typography**: serif or clean sans-serif at 10–12pt for density
- **Print-safe colors**: backgrounds print as white unless intentional; dark-colored backgrounds waste ink and reduce legibility
- **Data tables**: full-width, all columns visible, clear headers — print tables should not truncate

The implementation should be a dedicated `@media print` CSS file or a separate rendered print template, not an attempt to make the screen layout print acceptably.

PDF export (as opposed to browser print) gives better control over the output: page size, margins, fonts, and prevents browser variation in print rendering.

## How to Implement
1. **Build `@media print` stylesheet** — hide nav, sidebars, toolbars, action buttons, interactive elements. Group related actions with visual dividers and limit visible items to 7-9 to prevent cognitive overload.
2. **Show print-only elements** — document header with logo, report metadata, pagination footer. Include timestamp, user identity, action type, affected entity, and before/after values for every logged event.
3. **Set print-appropriate typography** — 11–12pt, line-height 1.4, good print fonts. Provide a print-optimized stylesheet that removes navigation, adjusts margins, and forces page breaks at section boundaries.
4. **Remove background colors on** — data rows (or ensure they print correctly). Allow users to resize, reorder, and toggle column visibility, persisting their layout preferences across sessions.
5. **For PDF export** — use a server-side PDF generator (Puppeteer, wkhtmltopdf, Prince) rather than browser print — more consistent output. Include all visible columns, respect active filters and sort order, and offer both CSV and Excel format options.
6. **Offer [Print] and [Download** — PDF] as separate options where quality matters. Include all visible columns, respect active filters and sort order, and offer both CSV and Excel format options.
7. **Test print layout in all major browsers** — print rendering varies between Chrome, Safari, Firefox. Allow users to resize, reorder, and toggle column visibility, persisting their layout preferences across sessions.

## Sources
- Nielsen Norman Group: Print-Friendly Design — nngroup.com/articles/print-friendly-pages
- Apple Human Interface Guidelines: Printing — developer.apple.com/design/human-interface-guidelines
- SAP Fiori Design Guidelines: Print patterns — experience.sap.com/fiori-design-web
