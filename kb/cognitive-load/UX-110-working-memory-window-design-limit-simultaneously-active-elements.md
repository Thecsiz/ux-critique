---
id: UX-110
title: "Working Memory Window Design: Limit Simultaneously Active Elements"
category: Cognitive Load
subcategory: Memory Load
tags: [chunking, cognitive-load, millers-law, visual-hierarchy]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Short-term memory limits constrain every user — recognition over recall applies everywhere"
related:
  - id: UX-500
    type: complements
---

# UX-110 — Working Memory Window Design: Limit Simultaneously Active Elements

**Category:** Cognitive Load · Memory
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Working memory capacity: ~4 chunks simultaneously (Cowan, 2001)

✗ EXCEEDS WORKING MEMORY               ✓ WITHIN WORKING MEMORY WINDOW
┌────────────────────────────────────┐  ┌────────────────────────────────────┐
│ Compare plans:                     │  │ Which size fits your team?         │
│ Features  Free  Pro  Team  Biz Ent │  │                                    │
│ Projects  3     ∞    ∞     ∞    ∞  │  │ ○ Just me      (1 user)           │
│ Members   1     1    10    50   ∞  │  │ ○ Small team   (2–10 users)       │
│ Storage   1GB   5GB  25GB  1TB  ∞  │  │ ○ Mid-size     (11–50 users)      │
│ API calls 0     1K   10K   ∞    ∞  │  │ ○ Enterprise   (50+ users)        │
│ Integrat. 0     5    25    ∞    ∞  │  │                                    │
│ Analytics Basic Adv  Adv  Cust BI  │  │ → Shows only the relevant plan    │
│ Support   Comm  Email Phone ded  ded│  │   for their selection             │
│ SLA       No   99.9 99.9  99.99 ∞  │  │                                    │
│ Price     Free $9   $29   $89 Custom│  └────────────────────────────────────┘
│ [5 plans, 9 features — 45 cells    │  2 active elements → instant decision
│  to hold simultaneously]           │
└────────────────────────────────────┘
```

---

## Context
Apply when designing tables, comparison matrices, multi-attribute decision screens, dashboards, and any interface that requires users to hold and compare multiple items simultaneously. Working memory limits are the fundamental constraint on interface complexity — exceeding them guarantees degraded decision quality and increased abandonment.

## What & Why
**Working memory** is the cognitive system that holds and manipulates information in active consciousness. Unlike long-term memory (effectively unlimited storage), working memory is severely limited:

- **Miller (1956):** 7 ± 2 chunks
- **Cowan (2001):** ~4 chunks (more precise; Miller's number included benefit of chunking)

This limitation is fixed — it cannot be expanded through training or effort for most tasks. Interfaces that require more than 4 items to be simultaneously active force users into suboptimal processing: comparing sequentially (rather than holistically), forgetting earlier items as new ones are encountered, and making lower-quality decisions.

**"Simultaneously active" elements:** In a comparison table with 5 plans × 10 features = 50 cells, the user cannot hold all 50 simultaneously. They process a subset, which means their comparison is incomplete and their decision is based on partial information — despite all the information being "visible."

**The design implication:** Designing to reduce the number of simultaneously active elements improves decision quality and reduces cognitive fatigue.

**Strategies:**

**1. Progressive comparison.** Show 2–3 options at a time, or guide users to narrow to 2–3 options before the final comparison.

**2. Guided filtering.** Ask users what they need first (team size, budget, must-have features), then show only the plans/options that match — reducing the active comparison set.

**3. Chunking comparison dimensions.** Group features into 3–4 categories; let users compare category by category rather than all features simultaneously.

**4. Recommendation.** Remove comparison entirely for most users by providing a recommendation engine: "Based on your team size and needs, we recommend Pro."

**5. Scannable summary format.** Instead of a full comparison table, show a key differentiator summary per option: "Pro: unlimited projects, 10 users, $29/month." Three items per option, easily held in working memory.

## How to Implement
1. **Keep decision surfaces to ≤4 active variables.** Any decision that requires simultaneously comparing more than 4 attributes should be simplified, chunked, or guided.
2. **Comparison tables: max 3–4 columns.** Comparing more than 4 plans simultaneously is cognitively unreliable. If you have more plans, use filtering to narrow to the relevant 2–3 before detailed comparison.
3. **Wizard as working memory manager.** Step-by-step wizards constrain working memory load by presenting one decision at a time. Each step involves ≤4 active considerations.
4. **Guided recommendation over unguided comparison.** Ask 2–3 filtering questions; return the one best match. "Based on your answers, Pro is the right fit" eliminates comparison entirely for most users.
5. **Highlight the single most important differentiator.** In plan comparison, one feature should be the key differentiator for most users. Make it visually dominant; let other features recede.
6. **Avoid infinite scroll for compare decisions.** Infinite scroll with many options requires users to compare items they can no longer see against items currently visible — working memory can't hold the remembered items accurately.
7. **Summary over detail by default.** Detailed attribute lists are progressive disclosure targets. Summaries (3–4 key attributes per option) support working memory; full detail tables are for specific investigation.

## Sources
- Miller, G.A. — The Magical Number Seven, Plus or Minus Two (1956)
- Cowan, N. — The Magical Number 4 (2001)
- Daniel Kahneman — Thinking, Fast and Slow (2011)
- Nielsen Norman Group — Comparison Tables (nngroup.com)
- Laws of UX — Miller's Law (lawsofux.com)
