---
id: UX-050
title: Semantic HTML and ARIA Roles
category: Accessibility
subcategory: Screen Readers
tags: [screen-reader, accessibility, wcag]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Screen reader compatibility is required for all interactive elements under WCAG 2.1 AA"
related:
  - id: UX-047
    type: complements
---

# UX-050 — Semantic HTML and ARIA Roles

**Category:** Accessibility · ARIA
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ INCORRECT — Non-semantic              ✓ CORRECT — Semantic HTML
┌────────────────────────────┐          ┌────────────────────────────┐
│ <div class="header">       │          │ <header>                   │
│   <div class="nav">        │          │   <nav aria-label="Main">  │
│     <div onclick="go()">   │          │     <a href="/about">      │
│       About                │          │       About                │
│     </div>                 │          │     </a>                   │
│   </div>                   │          │   </nav>                   │
│ </div>                     │          │ </header>                  │
│                            │          │                            │
│ <div class="btn"           │          │ <button type="button">     │
│   onclick="submit()">      │          │   Submit                   │
│   Submit                   │          │ </button>                  │
│ </div>                     │          │                            │
└────────────────────────────┘          └────────────────────────────┘
Screen reader: "Submit" (no role)       Screen reader: "Submit, button"
```

---

## Context
Applies to every web application and website. Semantic HTML is foundational — it is the bedrock of all web accessibility. ARIA roles supplement semantic HTML for custom components but never replace it. Required understanding for every frontend developer and every designer specifying component behavior.

## What & Why
Semantic HTML means using HTML elements for their intended purpose: `<button>` for actions, `<a>` for navigation, `<h1>`–`<h6>` for headings, `<nav>` for navigation landmarks, `<main>` for main content, `<aside>` for secondary content, `<form>` for forms.

**Why this matters for accessibility:**
Screen readers (NVDA, JAWS, VoiceOver, TalkBack) depend entirely on the semantic meaning of HTML elements to describe the interface to users. A `<button>` is announced as "button" and can be triggered with Space/Enter. A `<div>` with an onclick handler is announced as nothing — it's invisible to the accessibility tree.

**ARIA (Accessible Rich Internet Applications)** is a set of attributes that modify the accessibility tree when semantic HTML alone is insufficient:
- `role`: Overrides or assigns a semantic role (`role="dialog"`, `role="tablist"`, `role="alert"`)
- `aria-label`: Provides an accessible name when text content is absent
- `aria-labelledby`: Points to an existing element for the accessible name
- `aria-describedby`: Points to a description element
- `aria-expanded`: State for toggleable components (accordions, dropdowns)
- `aria-hidden="true"`: Removes element from accessibility tree (for decorative elements)
- `aria-live`: Marks a region that announces updates automatically
- `aria-current`: Indicates current item in a set (navigation, pagination)

**The first rule of ARIA:** Do not use ARIA if you can use native HTML. Native HTML elements have built-in ARIA roles, states, and properties. Adding `role="button"` to a `<div>` recreates what `<button>` does for free — but incompletely, because you must also add `tabindex="0"` and keyboard event handlers manually.

**Landmark roles** (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`) allow screen reader users to jump between sections using keyboard shortcuts — a critical navigation efficiency for users who can't visually scan.

**Heading hierarchy** is navigational infrastructure for screen reader users. Many screen reader users navigate by heading (`H` key in NVDA/JAWS). A correct heading hierarchy (h1 → h2 → h3, no skips) provides a meaningful document outline.

## How to Implement
1. **Use semantic elements as defaults.** Build component libraries from semantic HTML first: `<button>`, `<a>`, `<input>`, `<select>`, `<textarea>`, `<label>`, `<fieldset>`, `<legend>`, `<table>`, `<th>`, `<td>`.
2. **Structure every page with landmarks:**
   - `<header>` — site header
   - `<nav aria-label="Main navigation">` — primary nav
   - `<main>` — main content (one per page)
   - `<aside aria-label="Related links">` — secondary content
   - `<footer>` — site footer
3. **Every form input needs a `<label>`.** Never use placeholder text as the only label. Use `<label for="input-id">` or wrap the input: `<label>Email <input type="email"></label>`.
4. **Heading hierarchy:** One `<h1>` per page (page title). `<h2>` for section headings. `<h3>` for subsections. Never skip levels (don't jump from h1 to h3).
5. **Buttons vs. links:** `<button>` for actions (submit, open modal, toggle). `<a href>` for navigation. Never use `<a>` with `href="#"` for non-navigating actions.
6. **ARIA for custom widgets only.** When building custom components (accordions, tabs, carousels), consult the WAI-ARIA APG for the correct role/state/property pattern.
7. **Dynamic content:** Use `aria-live="polite"` for non-urgent updates (search results loaded), `aria-live="assertive"` for urgent announcements (error messages). Never put static content in live regions.
8. **Test with browser accessibility tree.** Chrome DevTools → Accessibility panel shows the accessibility tree. Every interactive element should have a role, an accessible name, and a reachable state.

## Sources
- W3C/WAI — WAI-ARIA 1.2 Specification (w3.org/TR/wai-aria-1.2/)
- W3C/WAI — ARIA Authoring Practices Guide (w3.org/WAI/ARIA/apg/)
- WebAIM — Semantic Structure (webaim.org/techniques/semanticstructure/)
- W3C/WAI — Using ARIA (w3.org/TR/using-aria/)
- Nielsen Norman Group — Writing Helpful Alt Text (nngroup.com)
