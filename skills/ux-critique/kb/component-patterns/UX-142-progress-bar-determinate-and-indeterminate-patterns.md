---
id: UX-142
title: Progress Bar — Determinate and Indeterminate Patterns
category: Component Patterns
subcategory: Feedback & Status
tags: [progress-indicator, loading-states, feedback]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Status feedback is expected after every user action — silence creates confusion and distrust"
related:
  - id: UX-455
    type: complements
---

# UX-142 — Progress Bar — Determinate and Indeterminate Patterns

**Category:** Component Patterns · Feedback & Status
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Determinate progress bar — when duration is known:
┌──────────────────────────────────────────────────────────────┐
│  Uploading files (3 of 7)                                    │
│  ████████████████████░░░░░░░░░░░░░░  43%           [1]      │
│  Estimated: 2 minutes remaining                              │
└──────────────────────────────────────────────────────────────┘

Indeterminate progress bar — when duration is unknown:
┌──────────────────────────────────────────────────────────────┐
│  Analyzing data…                                             │
│  ░░░░░░░████████░░░░░░░░░░░░░░░░░░  (animated loop)  [2]   │
└──────────────────────────────────────────────────────────────┘

Stepped progress / stepper — for multi-stage processes:
┌──────────────────────────────────────────────────────────────┐
│  ①────────②────────③────────④                        [3]   │
│  Done      Done    Active   Pending                          │
│                                                              │
│  Step 3 of 4: Configure settings                            │
└──────────────────────────────────────────────────────────────┘
[1] Determinate: filled portion shows %; label shows count + ETA
[2] Indeterminate: animated shimmer — "working" without false precision
[3] Stepped: shows stages, current position, and what's ahead
```

---

## Context
Use determinate progress bars when you can calculate completion percentage (file uploads, batch processing with known item count, form completion). Use indeterminate when duration is genuinely unknown (API calls, database queries, background tasks). Use steppers for multi-stage user workflows.

## What & Why
Progress indicators reduce perceived wait time and provide the critical system feedback that something is happening. Without a progress indicator, users assume the system is broken and either refresh (losing work) or abandon.

Nielsen's heuristic #1 (*Usability Engineering*, 1993) — "Visibility of System Status" — is directly implemented by progress indicators. The system must keep users informed about what is going on, through appropriate feedback within reasonable time.

Research on waiting and time perception shows that:
- **Uninformed waiting** (no indicator) is perceived as 36% longer than it actually is
- **Progress with ETA** reduces perceived wait time further by providing goal completion context
- **Indeterminate indicators** are preferable to false precision (a progress bar that jumps to 95% and stalls) — false precision destroys trust

The key distinction:
- **Determinate:** You have a calculation basis — file bytes uploaded, items processed, percentage complete. Show the actual percentage and estimated time.
- **Indeterminate:** You cannot calculate completion. A spinning indicator or animated bar communicates "working" without false precision. Acceptable for operations under ~3 seconds; for longer operations, provide at least a stage label ("Analyzing records…").

For multi-step user workflows (not system operations), **steppers** are the correct pattern — they show the user's position in a defined sequence, not system computation progress.

## How to Implement
1. **Choose the correct type:** Determinate for calculable progress; indeterminate for unknown; stepper for multi-stage user workflows.
2. **Always provide a text label alongside the indicator.** "Uploading (3 of 7 files)" is more informative than 43% alone. Labels survive accessibility rendering when visual bars don't.
3. **For determinate bars, show percentage and ETA when possible.** Even rough estimates ("~2 minutes") dramatically reduce anxiety.
4. **For indeterminate, provide a stage label.** "Processing payment…" is more reassuring than a generic spinner. Update the label as stages change if possible.
5. **Never fake a progress bar.** A progress bar that doesn't reflect real progress (moving at a constant rate regardless of actual progress) destroys trust when it stalls. Use indeterminate instead.
6. **Handle completion gracefully.** When progress reaches 100%, show a success state before dismissing the indicator. Don't remove the bar instantly at completion — the user needs to register the outcome.
7. **Provide cancellation for long deterministic operations.** If a file upload or batch job will take more than 10 seconds, offer a Cancel button.

## Sources
- Nielsen, J. — *Usability Engineering* (1993), Heuristic #1: Visibility of System Status
- Nielsen Norman Group — "Progress Indicators Make Users Feel Less Bored" (nngroup.com)
- Google Material Design — "Progress Indicators" (m3.material.io/components/progress-indicators)
- Apple Human Interface Guidelines — "Progress Indicators" (developer.apple.com/design)
- Maister, D. — "The Psychology of Waiting Lines" (1985) — foundational waiting time research
