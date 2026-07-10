---
id: UX-517
title: Asynchronous Bulk Processing with Job Monitoring
category: Workflow & Step Processes
subcategory: Bulk Operations
tags: [bulk-actions, feedback, workflow]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Bulk operations are expected in any B2B product where users manage collections of records"
---

# UX-517 — Asynchronous Bulk Processing with Job Monitoring

**Category:** Workflow & Step Processes · Bulk Operations
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Submit bulk job:
  [Bulk export 10,000 records] → [Job submitted] → redirect

Job monitoring page:
  ┌──────────────────────────────────────────────────────┐
  │  Background Jobs                                     │
  ├──────────────────────────────────────────────────────┤
  │  Export: All Contacts Q3   ◌ Running  8,241/10,000   │
  │  Import: vendors_2024.csv  ✓ Done     2,450 imported │
  │  Report: Annual Summary    ✗ Failed   [View error]   │
  └──────────────────────────────────────────────────────┘

Email notification when complete:
  "Your export is ready — download here (link valid 7 days)"
```

---

## Context

Large bulk operations (exporting 10,000 records, importing a large CSV, generating a complex report) take too long to complete synchronously during a user session. Asynchronous processing submits the job to a queue, releases the user immediately, and notifies them when done.

## What & Why

Synchronous blocking for long operations:
- Prevents users from doing other work
- Browser timeouts can kill the operation
- No visibility into progress or errors

Asynchronous job pattern:
- User submits → immediate "Job queued" confirmation → redirect to regular workflow
- Background job processes independently
- Notification when complete (in-app + email)
- Job monitoring page for status and history

## How to Implement

1. **Submit and redirect**: on submit, create a job record, show "Processing — we'll notify you" message, redirect to a list view or job status page.
2. **Job monitoring page** — shows all user's jobs with status (queued/running/done/failed), timestamps, and progress. Display error messages inline next to the relevant field, not in a generic banner at the top.
3. **Progress for long jobs** — (UX-451): percent complete or record count. Show clear step indicators so users know where they are in the process and how many steps remain.
4. **Email notification** — when job completes, email user with download link or results summary. Apply this consistently across all instances in the interface to build user expectations.
5. **In-app notification** — notification center entry when job completes. Apply this consistently across all instances in the interface to build user expectations.
6. **Error handling** — for failed jobs, show specific error message and option to retry. Display error messages inline next to the relevant field, not in a generic banner at the top.
7. **Job history** — 30-day log of past jobs with result files. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Nielsen Norman Group — Progress Indicators (nngroup.com)
- Nielsen Norman Group — Bulk Operations (nngroup.com)
