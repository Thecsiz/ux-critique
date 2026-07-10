---
id: UX-602
title: "Ambiguous Change — AI Trap (Trustworthy Tenet, Guideline G18)"
category: AI/ML Interface Patterns
subcategory: AI Adaptation
tags: [ai-assistance, transparency, consistency, onboarding, trust]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "AI that silently gains new capabilities erodes trust — users must know when the system's scope changes"
---

# UX-602 — Ambiguous Change — AI Trap (Trustworthy Tenet, Guideline G18)

**Category:** AI/ML Interface Patterns · AI Adaptation
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Silent capability change:
  ┌──────────────────────────────────────┐
  │  Chat Assistant                      │
  │                                      │
  │  User: Can you access my calendar?   │
  │  AI:   Yes, I've checked your        │
  │        calendar and you're free      │
  │        tomorrow at 2pm.              │
  │                                      │
  │  (user never granted calendar        │
  │   access — when did this get added?  │
  │   what else can it access now?)      │
  └──────────────────────────────────────┘

✓ Change communicated proactively:
  ┌──────────────────────────────────────┐
  │  Chat Assistant                      │
  │                                      │
  │  ┌────────────────────────────────┐  │
  │  │ 🆕 New capability available    │  │
  │  │                                │  │
  │  │ I can now access your Google   │  │
  │  │ Calendar to help with          │  │
  │  │ scheduling.                    │  │
  │  │                                │  │
  │  │ This requires your permission: │  │
  │  │ [ Enable Calendar Access ]     │  │
  │  │ [ No thanks ]                  │  │
  │  │                                │  │
  │  │ See all capabilities →         │  │
  │  └────────────────────────────────┘  │
  │                                      │
  │  User: What's new?                   │
  │  AI:   Since your last visit, I      │
  │        can now read calendars and    │
  │        generate images. [Details]    │
  └──────────────────────────────────────┘
```

---

## Context

This trap maps to **Microsoft Guideline G18: Notify users about changes** under the **Trustworthy** tenet. AI systems evolve — they gain new capabilities, integrate new data sources, change their behavior through model updates. When these changes happen silently, users discover them unexpectedly, often in contexts that feel intrusive or alarming.

This trap is related to Disruptive AI Change (UX-592), but they address different problems. Disruptive AI Change is about *behavioral changes* that break existing habits. Ambiguous Change is about *capability changes* — the AI can now do things it couldn't before, and the user wasn't informed.

## What & Why

AI interfaces fall into the Ambiguous Change trap when they add or update capabilities without informing the user.

- **New data access without notification** — The AI now reads the user's email, calendar, or files — but the user was never told this integration was added. The discovery feels like a privacy violation.
- **New action capabilities undisclosed** — The AI could previously only suggest; now it can execute (send emails, make purchases, modify files). This scope expansion is dangerous if users don't know about it.
- **Model upgrades without changelogs** — The AI's responses change quality, tone, or factual accuracy after an update, but nothing tells the user the model changed. They don't know whether to attribute changes to the AI or to their own input.
- **Removed capabilities without notice** — Features the user relied on are quietly deprecated. The user discovers the loss only when they try to use the feature and it fails.

**Real-world examples:**
- **ChatGPT** announces model changes in-app ("You're now using GPT-4o") and maintains a changelog — good capability transparency
- **Alexa** adds new skills silently — users often don't know Alexa gained a new capability until someone tells them or they ask the right question
- **iOS updates** include "What's New" summaries for first-party apps — a pattern AI systems should adopt
- **Windows Recall** faced severe backlash partly because the capability (constant screenshot capture with AI indexing) was announced at a product level but felt like a silent change to individual users

## How to Implement

**Announce capability changes at session start:**

```jsx
function WhatsNewBanner({ changes, onDismiss, onViewAll }) {
  if (changes.length === 0) return null;

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-medium text-blue-900">
            What's new since your last visit
          </h3>
          <ul className="mt-2 space-y-1">
            {changes.slice(0, 3).map((change, i) => (
              <li key={i} className="text-sm text-blue-800 flex gap-2">
                <span>{change.type === 'added' ? '🆕' : '🔄'}</span>
                <span>{change.description}</span>
              </li>
            ))}
          </ul>
          {changes.length > 3 && (
            <button
              onClick={onViewAll}
              className="text-sm text-blue-600 mt-2"
            >
              See all {changes.length} changes →
            </button>
          )}
        </div>
        <button onClick={onDismiss} aria-label="Dismiss" className="text-blue-400">
          ✕
        </button>
      </div>
    </div>
  );
}
```

**Require opt-in for new capabilities that access data** — When a new capability involves reading or modifying user data, present it as an opt-in prompt. Never silently activate data-access features.

**Maintain a capability changelog** — Keep a browsable, in-app changelog of what the AI can do and when capabilities were added, changed, or removed. Date each entry.

**Distinguish types of changes:**
- **New capabilities** — "AI can now generate images" → Announce prominently, offer to try
- **Behavioral changes** — "AI now responds in a more conversational tone" → Note in changelog
- **Removed capabilities** — "AI no longer supports language X" → Warn users who have used this feature
- **Data access changes** — "AI now integrates with your calendar" → Require explicit permission

**Version-stamp AI output** — In contexts where accuracy matters (research, medical, legal), include which model version generated the output. This lets users track whether a model change affected their results.

**Provide a "What can you do?" command** — Let users ask the AI directly about its current capabilities at any time, with version-aware responses.

## Sources

- Shari Benko — AI UI Tenets and Traps (sharibenko.com/project/ai-ui-tenets-and-traps)
- Amershi, S., Weld, D., Vorvoreanu, M., et al. — Guidelines for Human-AI Interaction, CHI 2019 (Guideline G18)
- Medlock, M. & Herbst, S. — UI Tenets & Traps (uitraps.com)
- Cai, C.J., et al. — "Hello AI": Uncovering the Onboarding Needs of Medical Practitioners for Human-AI Collaborative Decision-Making, CSCW 2019
