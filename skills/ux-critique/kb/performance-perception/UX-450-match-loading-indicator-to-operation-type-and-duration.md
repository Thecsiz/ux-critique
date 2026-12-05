---
id: UX-450
title: Match Loading Indicator to Operation Type and Duration
category: Performance & Perception
subcategory: Loading States
tags: [loading-states, progress-indicator, perceived-performance]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Loading states appear in every networked product — unclear waits cause user abandonment"
---

# UX-450 — Match Loading Indicator to Operation Type and Duration

**Category:** Performance & Perception · Loading States
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Decision matrix:
  Duration     | Type           | Indicator
  ─────────────┼────────────────┼────────────────────
  <400ms       | Any            | None (too fast)
  400ms–2s     | Simple         | Spinner (UX-455)
  2–10s        | Full page load | Skeleton screen (UX-454)
  Deterministic| File upload    | Progress bar (UX-453)
  Long async   | Background job | Progress indicator + notification
```

---

## Context

Using the wrong loading indicator for the operation type creates mismatched expectations. A spinner for a 30-second upload signals nothing about progress or completion. A skeleton screen for a 200ms filter change is unnecessary. The right indicator depends on duration and determinism.

## What & Why

Key factors for choosing a loading indicator:
1. **Duration**: how long will it take?
2. **Determinism**: is progress measurable? (0–100% is possible for file uploads; not possible for AI generation)
3. **Operation type**: user-triggered action vs. background process

The wrong match creates:
- Spinners for long operations: user doesn't know if they should wait or if something broke
- Progress bars for indeterminate operations: moving backwards or inaccurate estimates erode trust
- Skeleton screens for instant operations: unnecessary flicker

## How to Implement

1. **Under 400ms — show no indicator** — the result should appear instantly. Adding a spinner for a 200ms operation causes a distracting flash that paradoxically makes the interface feel slower. If you must guard against slower edge cases, delay the spinner by 300ms before displaying.
2. **400ms to 2s — inline spinner** — show a small spinner (16-24px) near the triggering element or inside the button. Replace the button label with contextual text like "Saving..." This covers single-record saves, status toggles, and quick API calls. Disable the button during the spinner to prevent double-submission.
3. **2 to 10s — skeleton screen** — display placeholder shapes matching the expected content layout (UX-454). Use a left-to-right shimmer animation on neutral gray blocks. Appropriate for full-page loads, dashboard rendering, and section-level data fetches. Facebook's research showed skeleton screens are perceived as significantly faster than spinners at equivalent load times.
4. **Deterministic operations — progress bar with percentage** — for file uploads, bulk imports, CSV exports, and any operation where you can calculate actual completion. Show both a percentage and contextual detail: "Importing 1,402 of 5,000 contacts (28%)." Update the bar at minimum every 500ms to maintain the sense of active progress.
5. **Long background jobs (10s+) — asynchronous job status** — submit the job, redirect to the list or dashboard view, and show job status inline with a time estimate: "Processing — about 3 min remaining." Provide an in-app notification or email when complete. Never block the main UI thread for operations exceeding 10 seconds.
6. **AI generation and indeterminate waits — animated indicator with text** — use a wave, pulse, or typing animation with contextual text ("Generating summary..."). Never show a percentage for indeterminate operations — a stuck percentage erodes trust faster than an honest animation. Set a timeout of 30-60 seconds and surface a retry option if exceeded.

## Sources

- Nielsen Norman Group — Progress Indicators (nngroup.com)
- Nielsen Norman Group — Response Time Limits (nngroup.com)
