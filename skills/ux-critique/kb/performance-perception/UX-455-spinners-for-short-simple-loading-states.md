---
id: UX-455
title: Spinners for Short, Simple Loading States
category: Performance & Perception
subcategory: Loading States
tags: [loading-states, perceived-performance, feedback]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Loading states appear in every networked product — unclear waits cause user abandonment"
related:
  - id: UX-142
    type: complements
---

# UX-455 — Spinners for Short, Simple Loading States

**Category:** Performance & Perception · Loading States
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Inline spinner (button):
  ┌──────────────────────┐
  │  ◌ Saving...         │  ← spinner in button label
  └──────────────────────┘

Component spinner (small area):
  ┌──────────────────────┐
  │         ◌            │  ← centered in panel
  └──────────────────────┘

Page spinner (rare):
  ┌──────────────────────┐
  │                      │
  │         ◌            │  ← only for <2s full-page loads
  │                      │
  └──────────────────────┘
```

---

## Context

Spinners are the simplest loading indicator: an indeterminate animation that signals "working." They're appropriate for short, simple loading states where a skeleton screen or progress bar would be overkill. The key constraint: only use spinners when the wait is genuinely short.

## What & Why

Spinners communicate: "I received your action, something is happening, please wait."

They're appropriate when:
- Duration: 400ms–2s
- Operation: simple, single-step
- Context: button click result, component refresh, inline action

They're NOT appropriate when:
- Duration: >2s (skeleton screen is better)
- Operation: has deterministic progress (use progress bar)
- Context: full-page load (skeleton screen is better)

A spinner on a button prevents double-submission and provides action confirmation simultaneously.

## How to Implement

1. **Use inline button spinners for async actions** — replace the button label with a spinner icon and contextual text: "Saving...", "Sending...", "Deleting..." Restore the original label on success, or show an error state on failure. The spinner should be the same size as the button text (14-16px) to avoid layout shift.
2. **Disable the triggering element while spinning** — set the button to `disabled` and reduce its opacity to 0.6 to prevent double-submission. This is critical for any action that creates records, sends emails, or processes payments. Re-enable immediately on completion or error.
3. **Size inline component spinners at 16-24px** — center the spinner within the loading component's bounds. A spinner in a card body should be centered in the card; a spinner in a table cell should be centered in the cell. Larger spinners (32px+) are only appropriate for section-level loading where the spinner replaces a significant content area.
4. **Reserve page-level spinners for brief full-page loads under 2 seconds** — center a 32-48px spinner in the viewport with a semi-transparent overlay if needed. If the load exceeds 2 seconds, switch to a skeleton screen pattern instead. Page-level spinners for long operations create anxiety because they block all interaction.
5. **Set a hard timeout of 10 seconds** — if the operation hasn't resolved, replace the spinner with an error state: "Something went wrong. [Retry]." A spinner with no timeout can spin indefinitely, leaving users uncertain whether to wait or reload. Log timeout events as errors for engineering investigation.
6. **Delay spinner display by 300ms for fast operations** — if the response arrives within 300ms, the spinner never appears and the result feels instant. This eliminates the distracting flash-of-spinner for fast API calls. Implement with a `setTimeout` that is cleared if the response arrives before the delay expires.

## Sources

- Nielsen Norman Group — Response Time Limits (nngroup.com)
- Google Material Design — Progress Indicators (m3.material.io)
