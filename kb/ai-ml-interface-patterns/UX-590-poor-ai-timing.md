---
id: UX-590
title: "Poor AI Timing — AI Trap (Discreet Tenet, Guideline G3)"
category: AI/ML Interface Patterns
subcategory: AI Adaptation
tags: [ai-assistance, feedback, attention, cognitive-load, nudge]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: mixed
practicality_reason: "Every AI that surfaces recommendations must decide when to show them — bad timing destroys trust and flow"
---

# UX-590 — Poor AI Timing — AI Trap (Discreet Tenet, Guideline G3)

**Category:** AI/ML Interface Patterns · AI Adaptation
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Poor AI Timing — interrupts mid-task:
  ┌──────────────────────────────────────┐
  │  Composing email...                  │
  │  ┌────────────────────────────────┐  │
  │  │ To: sarah@company.com         │  │
  │  │ Subject: Q3 Budget Review     │  │
  │  │                               │  │
  │  │ Hi Sarah,                     │  │
  │  │ I wanted to foll█             │  │
  │  └────────────────────────────────┘  │
  │  ┌────────────────────────────────┐  │
  │  │ 🤖 AI SUGGESTION              │  │
  │  │ You might also want to        │  │
  │  │ schedule a meeting with       │  │
  │  │ the finance team!             │  │
  │  │ [ Schedule Now ] [ Dismiss ]  │  │
  │  └────────────────────────────────┘  │
  │  (interrupts typing, steals focus)   │
  └──────────────────────────────────────┘

✓ Context-aware timing — waits for a pause:
  ┌──────────────────────────────────────┐
  │  Email sent ✓                        │
  │  ┌────────────────────────────────┐  │
  │  │ 💡 Related suggestion          │  │
  │  │ Based on your Q3 budget       │  │
  │  │ email, would you like to      │  │
  │  │ schedule a finance review?    │  │
  │  │                               │  │
  │  │ [ Schedule ]  [ Not now ]     │  │
  │  └────────────────────────────────┘  │
  │  (appears after task completion,     │
  │   non-blocking, easy to dismiss)     │
  └──────────────────────────────────────┘
```

---

## Context

This trap maps to **Microsoft Guideline G3: Time services based on context** under the **Discreet** tenet. AI systems that surface recommendations, suggestions, or automated actions must choose *when* to present them — and poor timing is one of the most common reasons users disable AI features entirely.

Unlike static UI elements that are always present, AI-driven content appears dynamically. This creates a unique timing problem: the system must judge whether the user is in a state to receive the information without disrupting their current flow. Research from Amershi et al. (2019) found that timing was one of the most frequently violated guidelines across 20 popular AI products evaluated.

## What & Why

AI interfaces fall into the Poor AI Timing trap when they interrupt users during focused tasks, surface suggestions at moments when the user cannot act on them, or fail to recognize that the user's current context makes the recommendation irrelevant.

- **Mid-task interruptions** — Autocomplete suggestions that appear while the user is mid-thought, pushing content around and breaking flow. Clippy is the canonical example: it interrupted regardless of context, leading Microsoft to deprecate it entirely.
- **Post-decision suggestions** — A recommendation engine suggesting products the user just purchased. An AI writing assistant suggesting a restructure after the user has already submitted the document.
- **Attention-competing timing** — Showing AI suggestions during high-cognitive-load moments (filling out a complex form, debugging code, reviewing financial data) when the user has no spare attention.
- **Frequency overload** — Even well-timed individual suggestions become disruptive when they appear too frequently. Users experience suggestion fatigue and begin ignoring all AI output.

**Real-world examples:**
- **Smart Compose (Gmail)** succeeds because it appears inline only during natural typing pauses and never steals focus
- **Clippy (Microsoft Office)** failed because it appeared based on heuristics disconnected from user intent
- **Smart Reply** suggestions work because they appear after the user has read the email and is considering a response — not while reading
- **GitHub Copilot** surfaces completions at cursor position only during typing pauses, not while the user is scrolling or reading

## How to Implement

**Detect natural breakpoints** — Surface AI suggestions at task boundaries: after sending an email, after saving a document, after completing a form step. Never during active input.

```jsx
function useIdleDetection(callback, idleMs = 2000) {
  const timerRef = useRef(null);

  const resetTimer = useCallback(() => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(callback, idleMs);
  }, [callback, idleMs]);

  useEffect(() => {
    const events = ['keydown', 'mousemove', 'scroll', 'touchstart'];
    events.forEach(e => window.addEventListener(e, resetTimer));
    return () => {
      events.forEach(e => window.removeEventListener(e, resetTimer));
      clearTimeout(timerRef.current);
    };
  }, [resetTimer]);
}
```

**Use progressive urgency levels:**
- **Passive** — Badge or dot indicator the user can check at their convenience
- **Subtle** — Inline suggestion that doesn't displace content (e.g., ghost text)
- **Active** — Toast notification with auto-dismiss after 5-8 seconds
- **Urgent** — Modal only for genuinely critical situations (security alerts, data loss prevention)

**Queue rather than stack** — When multiple AI suggestions fire simultaneously, queue them and present one at a time. Never show more than one AI suggestion at once.

**Respect "do not disturb" signals** — If the user is in full-screen mode, presenting to an audience, on a video call, or typing rapidly, suppress non-critical suggestions entirely.

**Let users set timing preferences** — Provide a global control: "Show AI suggestions: as I work / at natural pauses / only when I ask." Default to the most conservative option.

## Sources

- Shari Benko — AI UI Tenets and Traps (sharibenko.com/project/ai-ui-tenets-and-traps)
- Amershi, S., Weld, D., Vorvoreanu, M., et al. — Guidelines for Human-AI Interaction, CHI 2019 (Guideline G3)
- Medlock, M. & Herbst, S. — UI Tenets & Traps (uitraps.com)
- Czerwinski, M., Horvitz, E., Wilhite, S. — A Diary Study of Task Switching and Interruptions, CHI 2004
