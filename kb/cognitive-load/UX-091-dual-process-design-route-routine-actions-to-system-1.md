---
id: UX-091
title: "Dual-Process Design: Route Routine Actions to System 1"
category: Cognitive Load
subcategory: Processing Load
tags: [dual-process-theory, ai-assistance, habit-formation]
practicality: 5
wireframe: false
implementation_type: prose
verifiability: checkable
practicality_reason: "Working memory limits are universal — reducing processing load improves all task flows"
related:
  - id: UX-078
    type: complements
---

# UX-091 — Dual-Process Design: Route Routine Actions to System 1

**Category:** Cognitive Load · Processing
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Context
Apply to the design of frequently-used features and primary task paths in any product. Dual-process design is a lens for categorizing every interaction: should this be fast/automatic (System 1) or slow/deliberate (System 2)? The answer determines the interaction design approach.

## What & Why
Kahneman's Dual Process Theory (UX-078 covers the foundational theory). This entry focuses specifically on the design strategy of routing different interaction types to the appropriate cognitive system.

**System 1 (fast, automatic, pattern-based):**
- Familiar patterns processed without deliberate thinking
- Operates at the speed of perception
- Relies on recognition, association, and learned habits
- Low cognitive effort — sustainable for extended use

**System 2 (slow, deliberate, analytical):**
- Novel, complex, or high-stakes problems
- Operates at the speed of reasoning
- Requires focused attention
- High cognitive effort — fatiguing with extended use

**The design principle:** Routine, frequent, and safe actions should be optimized for System 1 processing (automatic, pattern-based, low friction). Novel, high-stakes, or irreversible actions should deliberately engage System 2 (friction, confirmation, explicit review).

**Routing routine actions to System 1:**
- Keyboard shortcuts for frequent actions
- Consistent button positions (muscle memory)
- Predictable interaction patterns (drag here always does X)
- Reduced click counts for primary paths (fewer decisions)
- Auto-complete and intelligent defaults

**Routing high-stakes actions to System 2:**
- Confirmation dialogs for destructive actions
- Friction (type "DELETE" to confirm) for irreversible operations
- Mandatory review for financial transactions
- Step-by-step wizard for complex configurations

**The failure mode:** Routing high-stakes actions to System 1 (no confirmation on delete) causes errors. Routing routine actions to System 2 (confirmation dialog on every save) creates fatigue and friction.

**Habits as System 1:** Once users learn a workflow, it becomes System 1 — automatic and effortless. The first time is System 2 (learning); repetition shifts it to System 1 (habit). Good onboarding teaches System 1 patterns directly.

## How to Implement
1. **Categorize every interaction.** For each action in your product, ask: is this routine/safe? → optimize for System 1. Is this high-stakes/irreversible? → deliberately engage System 2.
2. **Consistent interaction patterns.** The same gesture/click should produce the same result everywhere. Inconsistency forces System 2 re-evaluation every time.
3. **Keyboard shortcuts for power users.** Frequent actions deserve keyboard shortcuts that eventually become muscle memory (System 1). Make shortcuts discoverable (tooltip on hover, shortcut guide accessible via ?).
4. **Sticky primary actions.** The most common primary action should always be in the same position (save, submit, next). Users develop positional memory for it.
5. **Remove confirmations from routine safe actions.** Confirming a routine save, a common navigation, or a reversible action trains users to click through confirmations without reading them — destroying System 2 for the actions that need it.
6. **Reserve friction for genuinely irreversible actions.** Delete account, bulk delete, financial commitment, data export with PII — these warrant meaningful System 2 engagement. The friction is the feature.
7. **Onboarding as System 1 training.** The purpose of interactive onboarding is to teach users the System 1 patterns for core tasks. Once those patterns are set, subsequent sessions operate automatically.

## Sources
- Daniel Kahneman — Thinking, Fast and Slow (2011)
- Don Norman — The Design of Everyday Things (2013)
- Nielsen Norman Group — Preventing User Errors (nngroup.com)
- Nir Eyal — Hooked (2014)
