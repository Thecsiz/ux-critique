---
id: UX-454
title: Skeleton Screens for Full-Page Loads (2-10 Seconds)
category: Performance & Perception
subcategory: Loading States
tags: [loading-states, perceived-performance, forms, layout]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Loading states appear in every networked product — unclear waits cause user abandonment"
---

# UX-454 — Skeleton Screens for Full-Page Loads (2-10 Seconds)

**Category:** Performance & Perception · Loading States
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Loading state (skeleton):
  ┌──────────────────────────────────────────────┐
  │  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓           ▓▓▓▓▓▓▓▓▓▓▓▓  │ ← title + action
  │  ─────────────────────────────────────────── │
  │  ▓▓▓▓▓▓▓▓  ▓▓▓▓▓▓▓  ▓▓▓▓▓▓▓  ▓▓▓▓▓▓▓▓▓▓▓▓  │ ← table header
  │  ▓▓▓▓▓▓▓▓  ▓▓▓▓▓▓▓  ▓▓▓▓     ▓▓▓▓▓▓▓▓▓▓    │ ← rows
  │  ▓▓▓▓▓▓▓▓  ▓▓▓▓▓    ▓▓▓▓▓▓   ▓▓▓▓▓▓▓       │
  └──────────────────────────────────────────────┘
  Animated shimmer effect on gray blocks
```

---

## Context

Skeleton screens replace full-page spinner loading by showing the structural layout of the page as gray placeholder shapes while content loads. This technique produces a dramatically better perceived loading experience compared to a spinner or blank screen.

## What & Why

Skeleton screens work because they:
- **Set expectations**: the user sees the structure of what's coming
- **Reduce perceived wait time**: something is visible immediately; the mental model of the page forms
- **Feel faster**: Facebook research showed skeleton screens were perceived as significantly faster than spinners by users, even when actual load time was identical

Best used for: page-level and section-level content loads taking 2–10 seconds.
Not needed for: <400ms (too fast to need it) or >10s (use progress tracking instead).

## How to Implement

1. **Match the skeleton to the actual content layout** — skeleton shapes should approximate the real UI: a card skeleton should have the same dimensions as the loaded card, a table skeleton should show column structure. If the skeleton layout differs significantly from the loaded content, the transition feels jarring and the skeleton loses its purpose as a preview.
2. **Use animated shimmer to signal active loading** — a left-to-right gradient animation across the placeholder blocks communicates "loading in progress" more effectively than static gray blocks. The animation should be subtle (1.5-2s cycle) and use a gentle ease-in-out to avoid feeling frantic.
3. **Use neutral gray tones for placeholder blocks** — background #E0E0E0 with shimmer highlight #F5F5F5 works for light themes. For dark themes, use #2A2A2A background with #3A3A3A shimmer. Avoid using brand colors in skeletons — they should be visually subordinate to actual content.
4. **Show 3-5 skeleton rows for list and table views** — this signals to the user that a list is coming and gives a sense of the expected data volume. Showing just 1 row suggests a sparse result; showing 10+ rows wastes rendering effort. Match the row count to your typical page size.
5. **Vary block widths to look authentic** — text skeletons should have different lengths (e.g., 80%, 60%, 90% of container width) to mimic natural text variation. Uniform 100%-width blocks look robotic and break the illusion. Avatar circles, action buttons, and status badges should have their own shaped placeholders.
6. **Transition smoothly from skeleton to real content** — use a crossfade (opacity 0 to 1 over 200-300ms) to replace skeleton blocks with loaded data. Avoid any layout shift during the transition — the skeleton and real content must occupy identical dimensions. Cumulative Layout Shift (CLS) during this transition should be under 0.1.
7. **Set a timeout and show an error state** — if content hasn't loaded within 10-15 seconds, replace the skeleton with an error message: "This is taking longer than expected. [Retry] [Go back]." An endlessly shimmering skeleton with no resolution is worse than an honest error.

## Sources

- Nielsen Norman Group — Skeleton Screens (nngroup.com)
- Google Material Design — Loading (m3.material.io)
