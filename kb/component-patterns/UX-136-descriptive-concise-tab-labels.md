---
id: UX-136
title: Descriptive, Concise Tab Labels
category: Component Patterns
subcategory: Navigation
tags: [navigation, forms, scanning]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Navigation structure determines whether users can find content — affects every multi-page product"
related:
  - id: UX-484
    type: complements
---

# UX-136 — Descriptive, Concise Tab Labels

**Category:** Component Patterns · Navigation
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ INCORRECT — Vague or overlapping labels
┌──────────────────────────────────────────────────────────────┐
│  [Info] [Details] [More] [Other] [Extra]                     │
│  ──────────────────────────────────────────────────────────  │
│  (User can't predict content of any tab without clicking)    │
└──────────────────────────────────────────────────────────────┘

✓ CORRECT — Specific, mutually exclusive, noun-group labels
┌──────────────────────────────────────────────────────────────┐
│  [Overview] [Activity] [Files] [Settings]          [1]       │
│  ────────────────────────────────────────                    │
│  Content of Overview tab...                                  │
└──────────────────────────────────────────────────────────────┘

With badge counts where helpful:
┌──────────────────────────────────────────────────────────────┐
│  [Overview] [Activity 12] [Files 4] [Settings]     [2]       │
│  ────────────────────────────────────────                    │
└──────────────────────────────────────────────────────────────┘
[1] Labels are nouns, specific, mutually exclusive — predict content
[2] Badge counts add information scent without opening the tab
```

---

## Context
Apply any time tabs are used as a navigation component — project record views, settings panels, profile pages, dashboard sections. Tab label quality directly determines whether users can navigate efficiently or must trial-and-error across tabs.

## What & Why
Tab labels are navigation wayfinders. Their purpose is to give users sufficient **information scent** (the cue that a navigation element contains what they're seeking) to navigate directly to the right tab without exploring each one.

Peter Pirolli and Stuart Card (1999) established information foraging theory: users scan navigation labels and follow the path with the highest information scent — the strongest signal that a link leads to what they want. Weak labels ("Info," "Details") have low scent; specific labels ("Billing History," "Team Members") have high scent.

Nielsen Norman Group tab research finds that label failures follow predictable patterns:
- **Too vague:** "Details," "More," "Other" — provide no discriminating information
- **Overlapping:** "Info" and "Details" and "Data" — user can't predict which has what
- **Too long:** "Historical Financial Transaction Records" — doesn't scan
- **Jargon-heavy:** System terminology that users don't use

The optimal tab label is:
- A **noun group** (not a verb, not a sentence)
- **1-3 words** maximum
- **Specific enough** to predict content from the label alone
- **Mutually exclusive** with other tab labels at the same level

Badge counts (notification counts, item counts) add information scent at a glance: "Activity 12" tells users whether there's something worth investigating before they click.

## How to Implement
1. **Write tab labels before designing tab content.** If you can't write a specific label, the content partition isn't clear enough.
2. **Use noun groups.** "Overview," "Settings," "Members," "History" — not "View Members," "Go to Settings," "Historical Data."
3. **Test label distinctiveness.** Show users only the tab labels (not the content) and ask: "What do you expect to find under each tab?" Poor labels produce inconsistent, incorrect predictions.
4. **Keep labels to 1-3 words.** Tab bars have limited width. Long labels either truncate (losing meaning) or crowd the bar (making scanning harder).
5. **Add badge counts for dynamic content.** Show item counts for tabs containing lists (files, messages, notifications). Show notification-style counts for unread/new items.
6. **Avoid abbreviations.** "Org" (organization), "Trans" (transactions) — abbreviations require users to hold the expansion in memory. Spell it out or rephrase.

## Sources
- Pirolli, P. & Card, S. — "Information Foraging in Information Access Environments," *CHI '95 Proceedings*, 1995
- Nielsen Norman Group — "Tabs, Used Right" (nngroup.com)
- Nielsen Norman Group — "Information Scent" (nngroup.com)
- Cooper, A. — *About Face: The Essentials of Interaction Design* (2014), Wiley
- Nielsen, J. — *Usability Engineering* (1993), Academic Press
