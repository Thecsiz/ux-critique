---
id: UX-561
title: "Right-to-Left Layout Mirroring"
category: Internationalization
subcategory: Layout Direction
tags: [layout, accessibility, responsive, inclusive-design]
practicality: 3
wireframe: true
implementation_type: code
verifiability: checkable
practicality_reason: "Critical for products serving Arabic, Hebrew, or Persian markets — niche only if your product is English-only"
---

# UX-561 — Right-to-Left Layout Mirroring

**Category:** Internationalization · Layout Direction
**Practicality:** ⭐⭐⭐ (3/5) — Situational

---

## Wireframe

```
LTR layout (English, default)
┌──────────────────────────────────────────┐
│ ☰  Logo           Search    🔔  👤       │
├──────────────────────────────────────────┤
│ ◀ Back                                   │
│                                          │
│ ┌─ Sidebar ─┐  ┌─ Content ────────────┐ │
│ │ Nav item 1│  │  Article title       │ │
│ │ Nav item 2│  │  Paragraph text here │ │
│ │ Nav item 3│  │  aligned left...     │ │
│ └───────────┘  │              [ Next →]│ │
│                └──────────────────────┘ │
└──────────────────────────────────────────┘

RTL layout (Arabic — mirrored)
┌──────────────────────────────────────────┐
│       👤  🔔    Search           Logo  ☰│
├──────────────────────────────────────────┤
│                                   Back ▶│
│                                          │
│ ┌─ Content ────────────┐  ┌─ Sidebar ─┐ │
│ │       عنوان المقال   │  │ عنصر ١    │ │
│ │  النص يبدأ من اليمين │  │ عنصر ٢    │ │
│ │  ...محاذاة لليمين    │  │ عنصر ٣    │ │
│ │[← التالي]            │  └───────────┘ │
│ └──────────────────────┘                 │
└──────────────────────────────────────────┘
  ↑ Everything mirrors: sidebar, nav, icons, text alignment
```

---

## Context

Right-to-left (RTL) languages — Arabic, Hebrew, Persian, Urdu — are used by over 500 million people worldwide. Supporting RTL is not just about flipping text alignment; it requires mirroring the entire layout, including navigation position, icon direction, progress indicators, and interactive elements. A properly mirrored interface should feel like a native RTL design, not a flipped LTR afterthought.

The most common mistake teams make is treating RTL as a CSS afterthought — adding `direction: rtl` to the body and hoping for the best. While CSS `direction` handles text flow, it doesn't automatically mirror icon arrows, swipe gestures, padding/margin asymmetries, or illustrations with directional meaning. These must be addressed individually.

Material Design's bidirectionality guidelines are the most comprehensive public reference for RTL implementation. They distinguish between elements that should mirror (navigation arrows, back buttons, layout columns) and elements that should not (media playback controls, clocks, phone number formatting, music notation). Getting this distinction right is the core challenge of RTL support.

## What & Why

- **Mirror layout, not just text** — Navigation sidebar moves to the right. Back arrow points right (→). Progress bars fill from right to left. Breadcrumbs read right to left.
- **Use CSS logical properties** — Replace `margin-left` with `margin-inline-start`, `padding-right` with `padding-inline-end`, `text-align: left` with `text-align: start`. These automatically adapt to the document's direction.
- **Don't mirror everything** — Phone numbers, clock faces, media controls (play/pause/forward), checkmarks, and mathematical symbols are universal and should not mirror.
- **Icons with directional meaning must mirror** — Back arrow, forward arrow, reply, undo/redo, list indent. Icons without directional meaning (search, home, settings) should not mirror.
- **Test with real RTL content** — Arabic text has different line heights, word spacing, and character joining rules than Latin text. Don't test RTL layouts with reversed English strings.
- **Bidirectional text (BiDi) is complex** — A sentence mixing Arabic and English requires careful use of Unicode BiDi algorithm. Use `<bdi>` tags and `unicode-bidi: isolate` to prevent text direction conflicts.

## How to Implement

**Step 1: Set the `dir` attribute based on locale**

```html
<html lang="ar" dir="rtl">
```

**Step 2: Use CSS logical properties throughout**

```css
/* Instead of physical properties */
.card {
  /* ❌ Physical — breaks in RTL */
  margin-left: 16px;
  padding-right: 8px;
  text-align: left;
  border-left: 2px solid blue;
  float: left;
}

/* ✅ Logical — works in both LTR and RTL */
.card {
  margin-inline-start: 16px;
  padding-inline-end: 8px;
  text-align: start;
  border-inline-start: 2px solid blue;
  float: inline-start;
}
```

**Step 3: Mirror directional icons**

```css
/* Flip directional icons in RTL */
[dir="rtl"] .icon-back,
[dir="rtl"] .icon-forward,
[dir="rtl"] .icon-reply {
  transform: scaleX(-1);
}

/* Don't flip these */
/* .icon-search, .icon-check, .icon-play — no transform */
```

**Step 4: Handle Tailwind RTL**

```html
<!-- Tailwind with RTL plugin -->
<div class="ms-4 me-2 text-start">
  <!-- ms = margin-start, me = margin-end -->
  <!-- Works correctly in both LTR and RTL -->
</div>

<!-- Conditional RTL styling -->
<button class="ltr:pl-4 rtl:pr-4">
  <span class="ltr:mr-2 rtl:ml-2">←</span> Back
</button>
```

**Step 5: Test checklist**
1. Set `dir="rtl"` on `<html>` and visually inspect every page
2. Check that navigation, sidebar, and primary content swap positions
3. Verify directional icons mirror correctly
4. Test form inputs — labels should be right-aligned, inputs should accept RTL text
5. Test with actual Arabic/Hebrew content, not reversed English

## Sources

- Material Design — "Bidirectionality" (m3.material.io/foundations/layout/understanding-layout/bidirectionality)
- W3C Internationalization — "Inline Markup and Bidirectional Text in HTML" (w3.org/International/articles/inline-bidi-markup)
- MDN — "CSS Logical Properties and Values" (developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values)
- Ahmad Shadeed — "RTL Styling 101" (rtlstyling.com)
