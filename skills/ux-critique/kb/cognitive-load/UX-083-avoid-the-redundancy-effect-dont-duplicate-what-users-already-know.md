---
id: UX-083
title: "Avoid the Redundancy Effect: Don't Duplicate What Users Already Know"
category: Cognitive Load
subcategory: Processing Load
tags: [cognitive-load, product-tour, simplicity]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Relevant for information-dense or multi-step interfaces where cognitive overhead is a risk"
---

# UX-083 — Avoid the Redundancy Effect: Don't Duplicate What Users Already Know

**Category:** Cognitive Load · Processing
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
✗ INCORRECT — Redundant narration       ✓ CORRECT — Complementary information
┌──────────────────────────────────┐    ┌──────────────────────────────────┐
│  [Chart showing Q4 revenue]      │    │  [Chart showing Q4 revenue]      │
│                                  │    │                                  │
│  "This chart shows Q4 revenue.   │    │  "Q4 was our strongest quarter   │
│   The bars represent months.     │    │   driven by enterprise upsells.  │
│   Revenue peaked in December."   │    │   December's spike reflects the  │
│   (just restating what's         │    │   annual contract cycle."        │
│   visually obvious)              │    │   (adds context not visible      │
└──────────────────────────────────┘    │   in the chart)                  │
                                        └──────────────────────────────────┘
```

---

## Context
Apply in instructional design, product tours, documentation, onboarding tooltips, dashboard annotations, and any interface that combines visual and textual information. Most relevant for: tutorial design, help content, data visualization annotations, and video + caption pairings.

## What & Why
The **Redundancy Effect** (Sweller et al., 1998, Cognitive Load Theory): Presenting the same information in multiple forms simultaneously increases cognitive load rather than reducing it. When users process two identical information sources (e.g., on-screen text + narration saying the same thing), they must align the two representations — doing extra cognitive work that adds no value.

**This counterintuitive because:** Designers often assume "more explanation = better understanding." The redundancy effect shows that for learners who already understand one representation, adding an identical second representation increases processing burden without benefit.

**When redundancy causes cognitive overload:**
- A step-by-step visual walkthrough paired with narration that reads the steps verbatim
- Tooltips that repeat the button label text ("Click 'Submit' to submit your form")
- Chart captions that redescribe what's already visually apparent ("Bar chart: January = 100, February = 110...")
- Video captions that exactly duplicate spoken audio for hearing users (different from accessibility captions, which serve a different purpose)

**When dual-coding is helpful (not redundant):**
The flip side is the **Modality Effect** — combining *different* information channels (visual + audio describing different aspects, or visual + text adding non-redundant detail) reduces load because the two channels don't compete. A chart + annotation that explains *why* the pattern occurred adds value; a chart + caption that describes what's visually obvious does not.

**Expert vs. novice distinction:** The redundancy effect is stronger for experts and experienced users. Novices may benefit from redundant information as scaffolding while they build familiarity. Tooltips explaining every button are useful for first-time users but irritating for experts — progressive help disclosure addresses this.

## How to Implement
1. **Audit tooltips and help text.** Remove tooltips that simply repeat the label: "Upload" tooltip saying "Upload a file." If the label is self-explanatory, no tooltip is needed. Reserve tooltips for non-obvious information.
2. **Chart captions should add insight, not description.** Captions should explain *why* a pattern exists or what it means for the user's decision — not describe the bars or lines already visible.
3. **Tutorial narration + visuals.** When building onboarding tours or instruction videos, ensure narration and visuals are complementary, not duplicative. Narration should provide context/explanation; visuals should show the action.
4. **Documentation:** Avoid repeating UI labels verbatim in documentation. Users can see the label; they need to know what it *does* and when to use it.
5. **Expert mode suppression.** Hide or minimize redundant explanations for experienced users. Progressive disclosure of help content (collapsed by default after first use) reduces redundancy for experts while preserving scaffolding for novices.
6. **Error messages:** Avoid repeating the field label in the error message. "Email: Please enter a valid email address" — the field label is visible; the error message needs only the corrective instruction.
7. **Remove "stating the obvious" copy.** In UX writing, challenge every explanatory sentence: does the user already know this from context? If yes, delete it.

## Sources
- Sweller, J., van Merriënboer, J. & Paas, F. — Cognitive Architecture and Instructional Design (1998)
- Mayer, R.E. — Multimedia Learning (2001)
- Nielsen Norman Group — Cognitive Load in UX (nngroup.com)
- Clark, R. & Sweller, J. — Efficiency in Learning (2006)
