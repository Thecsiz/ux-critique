---
id: UX-098
title: "Hick's Law: Minimize Choices at Decision Points"
category: Cognitive Load
subcategory: Processing Load
tags: [hicks-law, choice-architecture, navigation, cognitive-load]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Working memory limits are universal — reducing processing load improves all task flows"
related:
  - id: UX-062
    type: complements
  - id: UX-066
    type: complements
---

# UX-098 — Hick's Law: Minimize Choices at Decision Points

**Category:** Cognitive Load · Processing
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Hick's Law applied to navigation:

T = b × log₂(n + 1)   [where n = number of options]

n=2: T ≈ 1 unit    n=4: T ≈ 2 units    n=8: T ≈ 3 units    n=16: T ≈ 4 units

Each doubling of options adds one unit of decision time.

✗ 12 top-level items:               ✓ 5 top-level items + categorized sub-nav:
┌─────────────────────────────┐     ┌─────────────────────────────┐
│ Home │ About │ Services │   │     │ Products │ Solutions │      │
│ Products │ Team │ Blog │    │     │ Company │ Resources │       │
│ Resources │ Pricing │       │     │ Contact                     │
│ Contact │ Portfolio │ ...   │     └─────────────────────────────┘
└─────────────────────────────┘
   Scan time: ~4x longer              Scan time: ~2x faster
```

---

## Context
Apply to navigation menus, option lists, toolbar actions, dropdown menus, search result sorting, and any interface element that presents multiple choices simultaneously. Hick's Law is a foundational principle for information architecture, navigation design, and menu structure.

**Note:** UX-062 covers the behavioral psychology dimension (decision fatigue). This entry focuses on the cognitive load / processing speed dimension and specific implementation guidance.

## What & Why
**Hick's Law** (W.E. Hick, 1952; R. Hyman, 1953): Decision time increases logarithmically with the number of choices. Formally: `T = b × log₂(n + 1)` where T = reaction time, n = number of options, b = empirical constant.

**The logarithmic relationship has important implications:**

Going from 2 → 4 options: decision time doubles.
Going from 4 → 8 options: decision time doubles again.
Going from 8 → 16 options: doubles again.

But the absolute increase gets smaller: the jump from 1→2 options has the largest relative impact. The jump from 100→200 options has a much smaller relative impact.

**Therefore:** The most impactful reduction is at the low end of the range. Reducing navigation from 10 to 5 items has large impact. Reducing from 100 to 50 options in a search result has smaller impact.

**The formula applies to equally-familiar options.** Familiar or default options are processed faster than novel options. If users already know what they want (recognition task), scan time is faster than if they must evaluate each option (reading task).

**Application to keyboard shortcuts:** Hick's Law also explains why keyboard shortcuts can be faster than menu navigation — a shortcut requires n=1 decision (do or don't), while a menu requires n=many decisions.

**Categorization reduces effective n.** Organizing 20 options into 4 categories of 5 items each reduces the effective decision at each level to 4 (category choice) + 5 (within-category choice) = 9 total rather than 20 flat.

## How to Implement
1. **Limit primary navigation.** Top-level navigation: 5–7 items maximum. Beyond this, group into categories.
2. **Categorize large option sets.** Any dropdown with >8 options should be evaluated for categorization or type-ahead filtering. Categorization reduces the effective n at each selection level.
3. **Context-filter visible options.** Show only the options relevant to the current context. A toolbar should show the 4–6 most contextually relevant actions, not all 20 possible actions simultaneously.
4. **Type-ahead search for large lists.** Dropdowns with >15 options perform better with a search/filter input that reduces the visible set to near-matches. The user types 2 characters, reducing n from 50 to 3–5.
5. **Recent/frequent items.** Showing recently used or most frequently used options at the top of a list reduces effective n for repeat users — the relevant option is likely in the first 3–5 items.
6. **Hierarchical menus.** Deep hierarchies (many levels of nesting) trade breadth for depth. The optimal balance is 3–7 items per level across 2–3 levels for most navigation structures.
7. **Visual prioritization.** Make the most common choice visually prominent (primary button styling, "Recommended" label). Users who see a clear recommended option can take a shortcut, bypassing the full n comparison.

## Sources
- Hick, W.E. — On the Rate of Gain of Information (1952)
- Hyman, R. — Stimulus Information as a Determinant of Reaction Time (1953)
- Laws of UX — Hick's Law (lawsofux.com)
- Nielsen Norman Group — Navigation and Menu Structure (nngroup.com)

---

## See Also

- [[UX-062-hicks-law-and-decision-fatigue-reduction|UX-062 — Hick's Law and Decision Fatigue Reduction (Behavioral Psychology)]]
- [[UX-066-paradox-of-choice-curated-paths-and-reduced-option-sets|UX-066 — Paradox of Choice: Curated Paths and Reduced Option Sets (Behavioral Psychology)]]
- [[UX-113-choice-overload-limit-visible-options|UX-113 — Choice Overload: Limit Visible Options (Cognitive Psychology)]]
