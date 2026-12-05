---
id: UX-168
title: Nielsen's 10 Usability Heuristics — Evaluation Framework
category: Design Process & Methodology
subcategory: Evaluation Methods
tags: [heuristic-evaluation, usability-testing]
practicality: 5
wireframe: false
implementation_type: prose
verifiability: checkable
practicality_reason: "Foundational design practice — every product team benefits regardless of domain or scale"
---

# UX-168 — Nielsen's 10 Usability Heuristics — Evaluation Framework

**Category:** Design Process & Methodology · Evaluation Methods
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Context
Apply as a structured expert evaluation framework for any UI — before user testing, during design review, as a rapid audit method, or when user testing is not possible. Heuristic evaluation is most valuable as a complement to, not replacement for, user testing. Use it to find and fix obvious problems before running users through a product.

## What & Why
Jakob Nielsen and Rolf Molich developed the heuristic evaluation method in 1990 and published the definitive 10 heuristics in 1994 (*Usability Engineering*). The framework has remained the most widely used expert evaluation tool in UX practice for 30 years — because it works.

Nielsen's research established that 3-5 expert evaluators using the heuristics find 75% of usability problems in a product, at roughly 1/10th the cost of user testing. The heuristics don't replace user testing — they eliminate the obvious problems so that user testing can focus on subtler issues.

**The 10 Heuristics:**

1. **Visibility of system status** — Keep users informed about what is going on through appropriate feedback within reasonable time.

2. **Match between system and real world** — Speak the user's language. Use words, phrases, and concepts familiar to users rather than system-oriented terms.

3. **User control and freedom** — Support undo and redo. Users often choose system functions by mistake and need clearly marked "emergency exits."

4. **Consistency and standards** — Users should not have to wonder whether different words, situations, or actions mean the same thing.

5. **Error prevention** — Even better than good error messages is a careful design which prevents a problem from occurring in the first place.

6. **Recognition rather than recall** — Minimize the user's memory load by making objects, actions, and options visible. The user should not have to remember information from one part of the dialogue to another.

7. **Flexibility and efficiency of use** — Accelerators — unseen by novice users — may speed up interaction for expert users. Allow users to tailor frequent actions.

8. **Aesthetic and minimalist design** — Dialogues should not contain irrelevant or rarely needed information. Every extra unit of information competes with relevant information.

9. **Help users recognize, diagnose, and recover from errors** — Error messages should be expressed in plain language, precisely indicate the problem, and constructively suggest a solution.

10. **Help and documentation** — Even though it is better if the system can be used without documentation, it may be necessary to provide help. Any such information should be easy to search, focused on the user's task.

## How to Implement
1. **Assign each evaluator the full list of heuristics.** Each evaluator reviews the interface independently, noting violations against specific heuristics.
2. **Use 3-5 evaluators.** One evaluator finds ~35% of problems; five independent evaluators find ~75%. Additional evaluators yield diminishing returns.
3. **Rate severity.** For each violation, rate severity 0-4: 0 = not a problem, 1 = cosmetic only, 2 = minor, 3 = major, 4 = catastrophic. Severity combines frequency × impact × persistence.
4. **Aggregate findings after independent evaluation.** Share and discuss findings after all individual evaluations are complete. Prevents anchoring.
5. **Focus remediation on severity 3-4 issues.** Low-severity issues are informative but not urgent. High-severity issues are ship-blockers.
6. **Use as a pre-user-testing filter.** Fix severity 3-4 heuristic violations before running user tests. User testing time is too valuable to spend on problems experts can catch.
7. **Re-evaluate after significant design changes.** Heuristic evaluation is fast enough to run quarterly or after major feature additions.

## Sources
- Nielsen, J. & Molich, R. — "Heuristic Evaluation of User Interfaces," *CHI '90 Proceedings*, 1990
- Nielsen, J. — *Usability Engineering* (1993), Academic Press
- Nielsen, J. — "10 Usability Heuristics for User Interface Design" (nngroup.com, 1994)
- Nielsen, J. — "How to Conduct a Heuristic Evaluation" (nngroup.com)
- Laws of UX — "Heuristics" (lawsofux.com)
