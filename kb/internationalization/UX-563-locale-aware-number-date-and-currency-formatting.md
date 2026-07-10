---
id: UX-563
title: "Locale-Aware Number, Date, and Currency Formatting"
category: Internationalization
subcategory: Text & Formatting
tags: [typography, forms, accessibility, consistency]
practicality: 4
wireframe: false
implementation_type: code
verifiability: checkable
practicality_reason: "Incorrectly formatted numbers and dates erode trust instantly — the Intl API makes locale-correct formatting trivial"
---

# UX-563 — Locale-Aware Number, Date, and Currency Formatting

**Category:** Internationalization · Text & Formatting
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Context

Numbers, dates, and currencies are formatted differently across the world, and using the wrong format instantly signals "this product wasn't built for me." In the US, one million dollars is written as `$1,000,000.00`. In Germany, it's `1.000.000,00 €` — commas and periods are swapped, and the currency symbol comes after the number. In India, the same number uses a lakh/crore grouping: `₹10,00,000.00`.

Dates are even more treacherous. `01/02/2025` means January 2nd in the US, February 1st in Europe, and is ambiguous everywhere. The only unambiguous format is ISO 8601 (`2025-01-02`), but it's not user-friendly. The solution is to format dates using the user's locale, which the `Intl.DateTimeFormat` API does automatically.

The JavaScript `Intl` API (backed by Unicode CLDR data) handles all of this without external libraries. It's supported in every modern browser and Node.js. There is no reason to hardcode formatting rules or use regex-based formatters when `Intl` handles thousands of locale variations correctly. Using `Intl` also future-proofs your code against locale data updates maintained by the Unicode Consortium.

## What & Why

- **Never hardcode number separators** — Don't write `number.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')`. Use `Intl.NumberFormat` instead. It knows that Germany uses `.` for grouping and `,` for decimals.
- **Always format currency with the locale** — The currency symbol, its position (before or after), spacing, and decimal behavior all vary. `Intl.NumberFormat` with `style: 'currency'` handles all of it.
- **Use `Intl.DateTimeFormat` for all dates** — It respects the user's locale for month/day order, month names, 12/24-hour time, and calendar system (Gregorian, Islamic, Japanese, etc.).
- **Use relative time for recent events** — "2 hours ago" is more useful than "April 13, 2025 2:15 PM." Use `Intl.RelativeTimeFormat` for this.
- **Detect locale from the user, not the server** — Use `navigator.language` (browser) or `Accept-Language` header (server) to determine the user's preferred locale. Allow manual override in settings.
- **Format for display, store as canonical** — Always store numbers as floats, dates as ISO 8601, and currencies with an explicit currency code. Format only at the presentation layer.

## How to Implement

**Number formatting:**

```javascript
// Basic number formatting
new Intl.NumberFormat('en-US').format(1234567.89);
// → "1,234,567.89"

new Intl.NumberFormat('de-DE').format(1234567.89);
// → "1.234.567,89"

new Intl.NumberFormat('en-IN').format(1234567.89);
// → "12,34,567.89"  (lakh/crore grouping)
```

**Currency formatting:**

```javascript
function formatCurrency(amount, currency, locale) {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
  }).format(amount);
}

formatCurrency(1234.5, 'USD', 'en-US');  // → "$1,234.50"
formatCurrency(1234.5, 'EUR', 'de-DE');  // → "1.234,50 €"
formatCurrency(1234.5, 'JPY', 'ja-JP');  // → "￥1,235" (no decimals for yen)
formatCurrency(1234.5, 'INR', 'en-IN');  // → "₹1,234.50"
```

**Date formatting:**

```javascript
const date = new Date('2025-04-13T14:30:00');

// Short date — locale determines month/day order
new Intl.DateTimeFormat('en-US').format(date);
// → "4/13/2025"

new Intl.DateTimeFormat('en-GB').format(date);
// → "13/04/2025"

new Intl.DateTimeFormat('de-DE').format(date);
// → "13.4.2025"

// Long date with time
new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long',
  timeStyle: 'short',
}).format(date);
// → "April 13, 2025 at 2:30 PM"

new Intl.DateTimeFormat('ja-JP', {
  dateStyle: 'long',
  timeStyle: 'short',
}).format(date);
// → "2025年4月13日 14:30"
```

**Relative time formatting:**

```javascript
const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

rtf.format(-1, 'day');      // → "yesterday"
rtf.format(-2, 'hour');     // → "2 hours ago"
rtf.format(1, 'week');      // → "next week"
rtf.format(-3, 'month');    // → "3 months ago"
```

**React helper pattern:**

```tsx
// Reusable formatting hooks
function useLocale() {
  return typeof navigator !== 'undefined' ? navigator.language : 'en-US';
}

function useNumberFormat(options) {
  const locale = useLocale();
  return useMemo(() => new Intl.NumberFormat(locale, options), [locale, options]);
}

function useDateFormat(options) {
  const locale = useLocale();
  return useMemo(() => new Intl.DateTimeFormat(locale, options), [locale, options]);
}

// Usage
function PriceDisplay({ amount, currency }) {
  const formatter = useNumberFormat({ style: 'currency', currency });
  return <span>{formatter.format(amount)}</span>;
}
```

## Sources

- MDN — "Intl" (developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl)
- Unicode CLDR — "Common Locale Data Repository" (cldr.unicode.org)
- W3C Internationalization — "Language Tags and Locale Identifiers" (w3.org/International)
- TC39 — "Intl.DateTimeFormat" specification (tc39.es/ecma402)
