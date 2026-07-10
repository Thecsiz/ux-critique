---
id: UX-047
title: Meaningful Alternative Text for Images and Data Visualizations
category: Accessibility
subcategory: Screen Readers
tags: [accessibility, screen-reader, wcag]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Screen reader compatibility is required for all interactive elements under WCAG 2.1 AA"
related:
  - id: UX-050
    type: complements
  - id: UX-042
    type: deepens
---

# UX-047 — Meaningful Alternative Text for Images and Data Visualizations

**Category:** Accessibility · Screen Readers
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ INCORRECT alt text                    ✓ CORRECT alt text
┌────────────────────────┐              ┌────────────────────────┐
│  [Product photo]       │              │  [Product photo]       │
│  alt="image1.jpg"      │              │  alt="Red leather      │
│                        │              │  wallet, front view,   │
│                        │              │  showing card slots"   │
└────────────────────────┘              └────────────────────────┘

Decorative image (correct):             Complex chart (correct):
┌────────────────────────┐              ┌────────────────────────┐
│  [Decorative divider]  │              │  [Bar chart]           │
│  alt=""                │              │  alt="Bar chart:       │
│  (empty — skipped      │              │  Q4 sales $2.1M, up    │
│   by screen reader)    │              │  42% vs Q3. See table  │
└────────────────────────┘              │  for full data."       │
                                        └────────────────────────┘
```

---

## Context
Required for every image, icon, chart, graph, infographic, photo, illustration, and non-text visual element in your product. WCAG 2.1 SC 1.1.1 (Non-text Content) mandates text alternatives for all non-text content. Applies equally to web, native mobile (iOS/Android), and documents (PDF, Word).

## What & Why
Alternative text (alt text) is the text description of an image read aloud by screen readers to users who cannot see the image. When alt text is absent, wrong, or generic ("image.jpg", "photo"), blind and low-vision users lose access to the information the image communicates.

**Categories of images and their alt text requirements:**

**1. Informative images:** Images that convey information essential to understanding the content. Alt text should convey the same information. Example: A warning icon next to a button → `alt="Warning:"` or describe the warning inline.

**2. Functional images:** Images used as links or buttons. Alt text describes the function, not the appearance. Example: Search icon button → `alt="Search"`, not `alt="Magnifying glass"`.

**3. Decorative images:** Images that are purely visual, add no informational content. Use empty alt: `alt=""`. Screen readers skip these entirely, reducing noise for screen reader users.

**4. Complex images (charts, graphs, infographics):** Require extended descriptions. The `alt` attribute should provide a brief summary; a longer description in adjacent text or linked table provides full data access.

**5. Text in images:** If an image contains text, the alt text must include that text verbatim. Avoid images of text entirely — use actual HTML text instead.

**The quality failure:** The most common alt text failures are:
- Missing alt entirely (SC 1.1.1 violation)
- File name as alt ("DSC00142.jpg")
- Generic label ("image", "photo")
- Starting with "Image of..." or "Picture of..." (screen readers already announce "image")
- Over-describing irrelevant details, under-describing key information
- Same alt text for different images (CMS auto-generation fail)

**Context matters:** The same image may need different alt text in different contexts. A company logo in the header: `alt="Acme Corp"` (functional — links home). The same logo in a "Our story" article: `alt=""` or `alt="Acme Corp logo"` (decorative/informative).

## How to Implement
1. **Establish an alt text authoring guide** for content creators. Include the decision tree: decorative? → `alt=""`. Functional? → describe function. Informative? → convey information. Complex? → summary + link to full description.
2. **Audit existing images.** Use axe DevTools, Lighthouse, or WAVE to find images missing alt text. Sort by page priority.
3. **CMS/DAM integration.** Build alt text as a required field in your CMS asset library. Block publish if alt is missing for non-decorative images. Pre-populate with AI suggestions (GitHub Copilot, Azure AI Vision) as starting points for human review.
4. **Icons:** Decorative icons accompanying text labels → `aria-hidden="true"`. Standalone icon buttons → `aria-label` on the button, `aria-hidden="true"` on the icon. Never put alt text on the icon SVG/img and a label on the button — creates duplication.
5. **Charts and data visualizations:**
   - `alt="[Chart type]: [key insight]. See [link/section] for full data."`
   - Provide data table alternative (see UX-042)
   - Use `<figure>` + `<figcaption>` for visible caption that also serves as description
6. **Background images in CSS:** CSS background images cannot carry alt text. If they're decorative: fine. If they convey information: add a visually-hidden text element, or switch to an `<img>` element.
7. **SVG:** Inline SVG should use `<title>` for alt text and `<desc>` for longer descriptions, plus `role="img"` on the `<svg>` element and `aria-labelledby` pointing to the `<title>` id.
8. **Mobile (iOS/Android):** Use `accessibilityLabel` (iOS) / `contentDescription` (Android) on image views. Test with VoiceOver/TalkBack.

## Sources
- W3C/WAI — WCAG 2.1 SC 1.1.1 Non-text Content (w3.org/WAI)
- W3C/WAI — Alt Text Decision Tree (https://www.w3.org/WAI/tutorials/images/decision-tree/)
- WebAIM — Alternative Text (webaim.org/techniques/alttext/)
- W3C/WAI — Tutorial on Images (https://www.w3.org/WAI/tutorials/images/)
