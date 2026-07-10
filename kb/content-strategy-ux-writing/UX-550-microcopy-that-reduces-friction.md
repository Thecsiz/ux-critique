---
id: UX-550
title: "Microcopy That Reduces Friction — Button Labels, Tooltips, and Inline Help"
category: Content Strategy & UX Writing
subcategory: Microcopy
tags: [microcopy, affordance, tooltip, friction, plain-language, scanning]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Every interface has buttons, labels, and help text — getting these right directly reduces support tickets and drop-offs"
---

# UX-550 — Microcopy That Reduces Friction — Button Labels, Tooltips, and Inline Help

**Category:** Content Strategy & UX Writing · Microcopy
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
BUTTON LABELS — SPECIFICITY MATTERS:
┌─────────────────────────────────────────────┐
│                                             │
│  Generic (weak):     [ Submit ]             │
│  Specific (strong):  [ Create Account ]     │
│                                             │
│  Generic:            [ OK ]                 │
│  Specific:           [ Save Changes ]       │
│                                             │
│  Generic:            [ Click Here ]         │
│  Specific:           [ Download Report ]    │
│                                             │
└─────────────────────────────────────────────┘

INLINE HELP — REDUCE COGNITIVE LOAD:
┌─────────────────────────────────────────────┐
│  Email address                              │
│  [___________________________________]      │
│  We'll send your confirmation here          │
│                                             │
│  Password                                   │
│  [___________________________________]      │
│  At least 8 characters, one number          │
│                                             │
│  Referral code (optional)                   │
│  [___________________________________]      │
│  Found on your invite email                 │
└─────────────────────────────────────────────┘

TOOLTIP — PROGRESSIVE DETAIL:
┌─────────────────────────────────────────────┐
│  Credit score  [?]                          │
│       ┌───────────────────────────┐         │
│       │ Your VantageScore 3.0,    │         │
│       │ updated weekly from       │         │
│       │ TransUnion.               │         │
│       └───────────────────────────┘         │
│  ████████████████░░░░  740 / 850            │
└─────────────────────────────────────────────┘
```

---

## Context

Microcopy is the small text that guides users through an interface — button labels, placeholder text, tooltips, inline help, toggle descriptions, and confirmation messages. It is easy to overlook because it rarely appears in design specs or content briefs, yet it carries enormous weight. A vague "Submit" button forces the user to wonder what will happen next. A tooltip that says "Learn more" offers no information scent. A placeholder that disappears on focus leaves users guessing what format is expected.

The difference between "Submit" and "Create Account" is the difference between uncertainty and confidence. Microcopy done well removes questions before they form. It tells users what will happen, what's expected, and why something is being asked — all in a few words.

Research from NNG and Google's UX writing team consistently shows that specific, action-oriented microcopy measurably reduces form abandonment, support inquiries, and task completion time.

## What & Why

- **Button labels should describe the outcome, not the action.** "Save Changes" is better than "Save." "Delete Account" is better than "Delete." Users should know what happens before they click.
- **Inline help prevents errors before they occur.** Placing format requirements, character limits, and expectations beneath the field — visible without interaction — eliminates the most common validation failures.
- **Tooltips are for secondary information, not essential instructions.** If a user needs the information to complete the task, it should not be hidden behind a hover state. Tooltips supplement; they don't replace.
- **Placeholder text is not a label.** Placeholder text disappears on focus, making it useless as a reference. Use it to show format examples ("e.g., name@example.com"), not to replace visible labels.
- **Front-load the most important word.** Users scan. "Download your tax summary" starts with the action. "Click here to download your tax summary" buries it.
- **Eliminate filler words.** "Please enter your" can be "Your." "In order to" can be "To." Every unnecessary word is cognitive load.

## How to Implement

1. **Audit all buttons in your product.** Replace every generic label ("Submit," "OK," "Continue," "Click Here") with a specific verb + noun pair that describes what happens ("Place Order," "Send Message," "Save Draft").
2. **Add inline help to every form field that has validation rules.** If a field will reject input that doesn't meet a requirement, tell the user the requirement upfront — not after they fail.
3. **Use tooltips for definitions and context, not instructions.** A tooltip explaining what "APR" means is helpful. A tooltip explaining how to fill out a required field means the field label is doing too little.
4. **Write microcopy in the user's language, not the system's.** "Session expired" is system language. "You've been signed out — sign back in to continue" is human language.
5. **Test microcopy by reading it out of context.** If a button label doesn't make sense without seeing the surrounding UI, it's too vague. "Confirm" means nothing alone. "Confirm Cancellation" is clear.
6. **Keep toggle and checkbox labels positive.** "Enable notifications" is clearer than "Disable notification suppression." Avoid double negatives entirely.

## Sources

- Nielsen Norman Group — "Microcopy: Tiny Words With a Huge UX Impact" (nngroup.com)
- Google Material Design — "Writing" guidelines (material.io)
- Kinneret Yifrah — *Microcopy: The Complete Guide* (microcopybook.com)
- Luke Wroblewski — "Web Form Design" on inline help and label placement
