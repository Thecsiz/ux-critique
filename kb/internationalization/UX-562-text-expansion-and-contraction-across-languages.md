---
id: UX-562
title: "Text Expansion and Contraction Across Languages"
category: Internationalization
subcategory: Text & Formatting
tags: [typography, layout, responsive, microcopy]
practicality: 4
wireframe: true
implementation_type: code
verifiability: checkable
practicality_reason: "Translated text regularly breaks layouts — designing for expansion prevents expensive post-translation UI fixes"
---

# UX-562 — Text Expansion and Contraction Across Languages

**Category:** Internationalization · Text & Formatting
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Text expansion across languages (same UI element)
┌──────────────────────────────────────────────────┐
│                                                  │
│  English (baseline)                              │
│  ┌──────────────────┐                            │
│  │     Sign Up      │  10 chars                  │
│  └──────────────────┘                            │
│                                                  │
│  German (+30-50%)                                │
│  ┌──────────────────────────┐                    │
│  │   Registrieren Sie sich  │  24 chars          │
│  └──────────────────────────┘                    │
│                                                  │
│  Finnish (+50-80%)                               │
│  ┌─────────────────────────────────┐             │
│  │   Rekisteröidy palveluun        │  28 chars   │
│  └─────────────────────────────────┘             │
│                                                  │
│  Japanese (-30%)                                 │
│  ┌────────────┐                                  │
│  │  登録する   │  4 chars (but same visual width)│
│  └────────────┘                                  │
│                                                  │
└──────────────────────────────────────────────────┘

Layout breakage from expansion
┌───────────────────────┐     ┌───────────────────────┐
│ ┌──────┐ ┌──────────┐ │     │ ┌──────────────────┐  │
│ │ Save │ │ Discard  │ │     │ │Speichern│Verwerfe│  │
│ └──────┘ └──────────┘ │     │ └──────────────────┘  │
│   ✅ Fits              │     │   ❌ Buttons collide   │
└───────────────────────┘     └───────────────────────┘
```

---

## Context

When English text is translated into other languages, its length changes — often dramatically. IBM's globalization guidelines, based on decades of software localization, document expansion rates of 30–200% depending on the source text length and target language. Short strings (1–10 characters like button labels) expand the most: a 4-character English button may become 15 characters in German. Longer paragraphs expand less (20–30%) because translators have more flexibility.

This expansion breaks fixed-width layouts, truncates text in buttons, causes navigation items to wrap, and pushes content off-screen. The inverse problem — text contraction in languages like Chinese, Japanese, and Korean (CJK) — creates empty space that wastes screen real estate. Both must be designed for.

The fix is not to constrain translators to English character counts (which produces awkward, unnatural translations) but to build layouts that accommodate variation. This means using flexible containers, text truncation with tooltips, and testing with pseudo-localization strings that simulate worst-case expansion before translation even begins.

## What & Why

- **Expect 30–200% expansion for short strings** — Button labels, menu items, and form labels expand the most. Design these with at least 50% extra space or use flexible widths.
- **Expect 20–30% expansion for paragraphs** — Longer text blocks expand less, but they still push page length and may affect scroll-based layouts.
- **CJK languages contract 30–50%** — Chinese, Japanese, and Korean text is more compact. Your layout should handle both wider and narrower text without looking broken or wasteful.
- **Never use fixed-width buttons for translatable text** — Use `min-width` plus horizontal padding, or let the button grow with content. Fixed widths guarantee truncation in some language.
- **Pseudo-localization catches layout bugs before translation** — Replace strings with expanded versions during development (e.g., "Save" → "[Šàåvé !!!]") to reveal fixed-width assumptions.
- **Truncation is a last resort, not a design strategy** — If you must truncate, use `text-overflow: ellipsis` with a tooltip showing the full text. But first ask: can the container flex to accommodate the text?

## How to Implement

**Expansion-safe button pattern:**

```css
/* ❌ Fixed width — will break in German, Finnish, etc. */
.button-bad {
  width: 120px;
}

/* ✅ Flexible width with min-width */
.button-good {
  min-width: 120px;
  width: auto;
  padding: 8px 24px;
  white-space: nowrap;
}

/* ✅ For button groups, use flexbox with wrapping */
.button-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
```

**Pseudo-localization for testing:**

```javascript
// Simple pseudo-locale generator for development
function pseudoLocalize(str) {
  const charMap = {
    a: 'àá', e: 'éè', i: 'ìí', o: 'öó', u: 'üú',
    A: 'ÀÁ', E: 'ÉÈ', I: 'ÌÍ', O: 'ÖÓ', U: 'ÜÚ',
  };
  const expanded = str.replace(/[aeiouAEIOU]/g, (c) => charMap[c] || c);
  // Add ~40% padding to simulate expansion
  const padding = '~'.repeat(Math.ceil(str.length * 0.4));
  return `[${expanded} ${padding}]`;
}

// "Save" → "[Šàáüú ~~]"
// Immediately reveals if your button is fixed-width
```

**Tailwind patterns for flexible text containers:**

```html
<!-- Flexible nav items that accommodate expansion -->
<nav class="flex flex-wrap gap-2">
  <a class="px-4 py-2 whitespace-nowrap">Dashboard</a>
  <a class="px-4 py-2 whitespace-nowrap">Einstellungen</a>
  <a class="px-4 py-2 whitespace-nowrap">Benachrichtigungen</a>
</nav>

<!-- Truncation with tooltip as last resort -->
<span class="block truncate max-w-[200px]" title="Benachrichtigungseinstellungen">
  Benachrichtigungseinstellungen
</span>
```

**Design checklist for expansion safety:**
1. No element uses a fixed `width` for translatable text
2. Navigation items use `flex-wrap` to handle overflow
3. Table columns with text labels use `min-width`, not `width`
4. Buttons use padding-based sizing, not fixed dimensions
5. Run pseudo-localization in development to catch issues early

## Sources

- W3C Internationalization — "Text Size in Translation" (w3.org/International/articles/article-text-size)
- IBM Globalization Guidelines — "Text Expansion" (ibm.com/docs/en/i/7.5?topic=information-text-expansion)
- Google Developer Documentation — "Pseudo-localization" (developers.google.com)
- Material Design — "Typography" (m3.material.io/foundations/typography)
