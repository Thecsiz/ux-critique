---
id: UX-260
title: Visibility of System Status
category: Feedback & Error Handling
subcategory: State Communication
tags: [feedback, discoverability, loading-states, progress-indicator, heuristic-evaluation]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Every interactive product generates errors — clear recovery paths are universally required"
---

# UX-260 — Visibility of System Status

**Category:** Feedback & Error Handling · State Communication
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
LOADING STATE ANATOMY:
┌─────────────────────────────────────┐
│  [⟳] Uploading your file…           │
│      ▓▓▓▓▓▓▓▓▓▓░░░░░░░░░░  62%      │
│      marketing-deck.pdf             │
│      [Cancel]                       │
└─────────────────────────────────────┘

STATUS STATES FOR A BUTTON:
  Idle:     [Save Changes     ]
  Loading:  [⟳ Saving…        ]  ← disabled, shows work
  Success:  [✓ Saved          ]  ← 2s, then reverts
  Error:    [✕ Save failed    ]  ← stays until resolved

SYSTEM STATUS BANNER:
┌─────────────────────────────────────┐
│ ⚠  We're experiencing slowness.     │
│    Your data is safe. [Status page] │
└─────────────────────────────────────┘

SKELETON LOADING vs. SPINNER:
  Skeleton (known layout):   Spinner (unknown duration):
  ┌──────────────────┐        ┌──────────────────┐
  │ ████████ ██████  │        │                  │
  │ ██████████████   │        │       (⟳)        │
  │ ████████          │        │                  │
  └──────────────────┘        └──────────────────┘
```

---

## Context

Nielsen's first usability heuristic: "The system should always keep users informed about what is going on, through appropriate feedback within reasonable time." Visibility of system status is foundational — it's the bedrock of trust between a user and an interface. When systems are opaque, users don't know if their action was received, whether to wait or act, or whether something has gone wrong.

## What & Why

Every system process takes time, and every action has a state. Users need to know:
- Is the system working on my request?
- How long will it take?
- Did it succeed or fail?

Without this visibility, users click again (causing duplicate actions), abandon before processes complete, or lose confidence in the product entirely.

Status visibility must be timely — feedback within 0.1s feels instant; 1s feels acknowledged; 10s requires a progress indicator; longer requires estimation.

## How to Implement

1. **Response latency tiers:**
   - < 100ms: No indicator needed (feels instant)
   - 100ms–1s: Subtle state change (button disabled, spinner inside button)
   - 1s–10s: Loading indicator with label
   - > 10s: Progress bar with percentage or step count, cancel option

2. **Button loading states** — Disable the button and show a spinner during processing. This prevents double-submission and communicates work.

3. **Skeleton screens** — Use for content areas with known layout. Reduces perceived wait time vs. spinners.

4. **Progress indicators** — For file uploads, long processes, or multi-step operations, show determinate progress (percentage) when available. Indeterminate spinners when duration is unknown.

5. **System-level status** — For platform incidents or degraded service, show a banner with a link to a status page.

6. **Background processes** — Notify users when long-running background tasks complete (e.g., "Export ready — Download").

7. **Never leave users waiting in silence** — Any async operation over 1 second must have visible feedback.

## Sources

- Nielsen Norman Group — "10 Usability Heuristics for User Interface Design — #1 Visibility of System Status" (nngroup.com)
- Nielsen Norman Group — "Progress Indicators Make Users Feel Less Bored" (nngroup.com)
