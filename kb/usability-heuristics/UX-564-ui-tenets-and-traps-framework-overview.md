---
id: UX-564
title: "UI Tenets and Traps Framework Overview"
category: Usability Heuristics
subcategory: Evaluation Methods
tags: [heuristic-evaluation, usability-testing, mental-model, design-thinking, anti-pattern]
practicality: 4
wireframe: false
implementation_type: prose
verifiability: checkable
practicality_reason: "Provides a complete evaluation vocabulary for identifying usability problems in any interface"
---

# UX-564 — UI Tenets and Traps Framework Overview

**Category:** Usability Heuristics · Evaluation Methods
**Practicality:** ⭐⭐⭐⭐ (4/5) — Broadly Applicable

---

## Context

UI Tenets & Traps is a practitioner-derived heuristic framework created by **Michael Medlock** (Principal UX Researcher, Microsoft → Meta) and **Steve Herbst** (UX Research Leader, Amazon). Development started around 2007 based on their combined decades of usability research; the framework was publicly launched in 2017 as a physical card deck.

The framework synthesizes over 100 years of research on perception, cognition, and ergonomics into a dual-structure system: **9 Tenets** describe general attributes of good interface design, while **26 Traps** describe specific, named problems that degrade those attributes. This naming convention — giving each problem a memorable label — is what makes the framework sticky in practice. Teams that adopt it develop a shared vocabulary for discussing usability issues: "That's an Inviting Dead End" is faster and more precise than describing the problem from scratch.

The framework has been adopted at Microsoft, Amazon, Google, Meta, Spotify, Tableau, Zillow, Honeywell, Blizzard, Oculus, GE, Philips, and Qualtrics. A MeasuringU reliability study found that evaluators using the Trap cards achieved higher inter-rater reliability than those using Nielsen's heuristics alone, suggesting the named-trap approach reduces the subjectivity that plagues traditional heuristic evaluation.

## What & Why

### The 9 Tenets

Each tenet represents a quality dimension that good interfaces must satisfy:

1. **Understandable** — The interface communicates clearly what things are, what they do, and how to use them. This tenet has the most traps (9), reflecting the reality that comprehension failures are the most common category of usability problem.
2. **Comfortable** — The interface is physically easy and comfortable to use. Covers motor demands, target sizes, and accidental input.
3. **Responsive** — The interface reacts to user actions in a timely and appropriate way. Perceived performance directly affects trust and task completion.
4. **Efficient** — The interface minimizes unnecessary effort and steps. Addresses navigation cost, information overload, and system memory.
5. **Forgiving** — The interface allows users to recover from mistakes easily. Undo, confirmation dialogs, and reversible actions.
6. **Discreet** — The interface respects user privacy and does not expose data unintentionally. Increasingly important in social and collaborative products.
7. **Protective** — The interface safeguards user work and data from loss. Auto-save, version history, and data persistence.
8. **Habituating** — The interface builds consistent patterns users can learn and rely on. Predictability across the interface creates learnability.
9. **Beautiful** — The interface is aesthetically pleasing and follows design language. Visual quality signals care and competence.

### The Dual Structure: Why It Works

Traditional heuristic evaluation asks evaluators to match problems to abstract principles ("violates heuristic #4: consistency and standards"). This requires interpretive work that varies between evaluators. The Tenets & Traps framework inverts this: instead of mapping problems to principles, evaluators scan for **named problem patterns** (traps) and associate them with quality dimensions (tenets).

This works better for three reasons:

- **Recognition over recall** — Evaluators recognize a named trap in the interface rather than recalling which heuristic applies. The card deck format supports this by presenting traps as specific, concrete patterns.
- **Shared vocabulary** — When a team labels a problem as "Memory Challenge" or "Poor Grouping," everyone knows what's meant without lengthy explanation. This accelerates design reviews and stakeholder communication.
- **Actionable framing** — Each trap implies its fix. An "Invisible Element" needs to be made visible. A "Forced Syntax" needs to allow natural ordering. The problem name points toward the solution.

### 26 Traps by Tenet

| Tenet | # Traps | Examples |
|-------|---------|----------|
| Understandable | 9 | Uncomprehended Element, Invisible Element, Memory Challenge, Effectively Invisible Element, Inviting Dead End, Distraction, Poor Grouping, Ambiguous Feedback, Forced Syntax |
| Comfortable | 2 | Physical Challenge, Accidental Activation |
| Responsive | 1 | Slow or No Response |
| Efficient | 4 | Unnecessary Navigation, Information Overload, System Amnesia, Bad Prediction |
| Forgiving | 1 | Irreversible Action |
| Discreet | 1 | Unwanted Disclosure |
| Protective | 1 | Data Loss |
| Habituating | 4 | Ambiguous Home, Gratuitous Redundancy, Variable Outcome, Inconsistent Element |
| Beautiful | 1 | Unattractive Appearance |

## How to Implement

### Running a Tenets & Traps Evaluation Session

**Preparation (15 minutes)**

1. Define 3–5 core user tasks that represent the most important user journeys in the product
2. Prepare the interface (live product, staging environment, or interactive prototype)
3. Assemble 2–4 evaluators — mix of designers, researchers, and product managers
4. Distribute the trap reference cards (physical deck or digital equivalent)

**Individual Evaluation (45–60 minutes per evaluator)**

1. Each evaluator works through the defined tasks independently
2. For each step in each task, scan the 26 trap cards and note any matches
3. Record: (a) the specific trap name, (b) the screen/element where it occurs, (c) a severity rating (1–4: cosmetic → catastrophic), and (d) a screenshot or description
4. Focus on one task at a time — complete the full flow before starting the next

**Consolidation Session (30–45 minutes, all evaluators together)**

1. Each evaluator presents their findings, grouped by screen or flow rather than by trap
2. Deduplicate: merge findings that describe the same problem using different trap names (this is common and expected)
3. For each unique finding, agree on: the primary trap, severity, and affected tenet
4. Prioritize using a severity × frequency matrix

**Reporting**

- Organize findings by tenet, not by screen — this helps stakeholders understand which quality dimensions need the most investment
- Include the trap name in every finding title (e.g., "Effectively Invisible Element: Save button below the fold on mobile")
- For each finding, include a concrete recommendation — the trap name should suggest the fix direction

### Comparison with Nielsen's Heuristics

| Dimension | Nielsen's 10 Heuristics | UI Tenets & Traps |
|-----------|------------------------|-------------------|
| Abstraction level | High (principles) | Low (named problems) |
| Evaluator agreement | Moderate | Higher (MeasuringU study) |
| Learning curve | Low — 10 items | Moderate — 26 traps + 9 tenets |
| Problem coverage | Broad but vague | Specific and actionable |
| Best for | Quick expert review | Thorough systematic evaluation |

The two frameworks are complementary. Use Nielsen's heuristics for rapid screening and Tenets & Traps for deep evaluation of critical flows.

## Sources

- Medlock, M. & Herbst, S. — UI Tenets and Traps (uitraps.com)
- uitraps.com/about — Creator biographies and framework history
- MeasuringU — Assessing the Reliability of UI Trap Cards (measuringu.com)
- Moraa, J. — UI Tenets + Traps Part 2 (jackiemoraa.blogspot.com, 2014)
- Quintero, R. — Total UI Expert Recall: Tenets & Trap Cards (LinkedIn, 2020)
- Be Curious With Us — UI Tenets & Traps Workshop format (becuriouswith.us)
