---
id: UX-597
title: "Hidden AI Abilities — AI Trap (Trustworthy Tenet, Guideline G1)"
category: AI/ML Interface Patterns
subcategory: AI Transparency
tags: [ai-assistance, discoverability, mental-model, transparency, onboarding]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Users can't benefit from AI capabilities they don't know exist — hidden features equal wasted investment"
---

# UX-597 — Hidden AI Abilities — AI Trap (Trustworthy Tenet, Guideline G1)

**Category:** AI/ML Interface Patterns · AI Transparency
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Hidden abilities — user doesn't know AI can help:
  ┌──────────────────────────────────────┐
  │  Photo Editor                        │
  │                                      │
  │  [Crop] [Rotate] [Brightness]        │
  │                                      │
  │  ┌────────────────────────────────┐  │
  │  │                                │  │
  │  │   (photo with distracting      │  │
  │  │    background object)          │  │
  │  │                                │  │
  │  └────────────────────────────────┘  │
  │                                      │
  │  (AI can remove objects, enhance     │
  │   faces, upscale resolution — but    │
  │   none of these are visible)         │
  └──────────────────────────────────────┘

✓ AI capabilities surfaced contextually:
  ┌──────────────────────────────────────┐
  │  Photo Editor                        │
  │                                      │
  │  [Crop] [Rotate] [Brightness]        │
  │  ┌──── AI Tools ────────────────┐    │
  │  │ [🪄 Remove Object]           │    │
  │  │ [✨ Enhance Faces]            │    │
  │  │ [📐 Upscale Resolution]      │    │
  │  └──────────────────────────────┘    │
  │                                      │
  │  ┌────────────────────────────────┐  │
  │  │  (same photo)                  │  │
  │  │  ┌─────────┐ AI detected:     │  │
  │  │  │ object  │ "Remove this?"   │  │
  │  │  └─────────┘ [Yes] [No]       │  │
  │  └────────────────────────────────┘  │
  │                                      │
  │  🤖 AI can also: generate similar    │
  │     images, extend canvas, add text  │
  └──────────────────────────────────────┘
```

---

## Context

This trap maps to **Microsoft Guideline G1: Make clear what the system can do** under the **Trustworthy** tenet. It is the first of the 18 Microsoft Guidelines, reflecting its fundamental importance: if users don't know what the AI can do, they can't form an accurate mental model of the system, can't evaluate its trustworthiness, and can't leverage its capabilities.

Unlike traditional features that are represented by persistent UI elements (buttons, menu items), AI capabilities are often invisible — they work behind the scenes or are triggered by specific conditions the user may not understand. This makes active disclosure essential.

## What & Why

AI interfaces fall into the Hidden AI Abilities trap when they fail to communicate what the AI can and cannot do, leaving users unaware of capabilities that could help them.

- **No capability overview** — The product has AI features but never tells the user what they are. Users discover them accidentally, if at all.
- **Buried in menus** — AI capabilities exist but are hidden behind generic labels like "Tools" or "More options" that don't signal AI functionality.
- **No contextual surfacing** — The AI can help with the user's current task but doesn't indicate this. The user is editing a blurry photo and the AI could enhance it, but nothing suggests this possibility.
- **Capability gaps unclear** — The AI can generate text but not code, can analyze images but not videos. These limitations are never stated, leading users to attempt tasks the AI can't perform and losing trust when it fails.
- **Feature creep without disclosure** — New AI capabilities are added over time but existing users are never informed, creating a growing gap between what's possible and what's known.

**Real-world examples:**
- **ChatGPT** shows "capabilities" on its landing page, listing what it can and can't do — clear initial calibration
- **Photoshop's Generative Fill** is surfaced contextually when users make a selection — the AI capability appears where relevant
- **Notion AI** appears as a "/" command and a dedicated button, making the AI's writing capabilities discoverable at the point of creation
- **Many smart home devices** have voice commands that users never discover because there's no browsable list of what you can ask

## How to Implement

**Provide an AI capability summary on first use:**

```jsx
function AICapabilityOnboarding({ capabilities, onDismiss }) {
  return (
    <div className="bg-gradient-to-b from-blue-50 to-white p-6 rounded-lg">
      <h2 className="text-lg font-semibold">What AI can do here</h2>
      <ul className="mt-3 space-y-2">
        {capabilities.map(cap => (
          <li key={cap.id} className="flex items-start gap-2">
            <span className="text-blue-500 mt-0.5">{cap.icon}</span>
            <div>
              <p className="font-medium">{cap.name}</p>
              <p className="text-sm text-gray-600">{cap.description}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-4 pt-3 border-t text-sm text-gray-500">
        <p>AI limitations: {capabilities.limitations}</p>
      </div>
      <button onClick={onDismiss} className="mt-3 text-blue-600 text-sm">
        Got it
      </button>
    </div>
  );
}
```

**Surface capabilities contextually** — Don't just list AI features in a help doc. Detect the user's current task and surface relevant AI capabilities at the point of need. "Editing a photo? AI can remove objects, enhance faces, and upscale resolution."

**Group and label AI features visibly** — In toolbars and menus, create a distinct "AI Tools" section with a consistent visual marker (sparkle icon ✨, "AI" badge). Don't mix AI features silently into existing tool groups.

**State limitations alongside capabilities** — For every "AI can do X," include "AI cannot do Y." This prevents over-reliance and reduces disappointment when the AI fails at tasks outside its scope.

**Use progressive disclosure for depth** — Show the top 3-5 AI capabilities prominently. Provide a "See all AI features" expandable section for power users who want the full list.

**Announce new capabilities** — When the AI gains new abilities (through updates), show a one-time notification: "New: AI can now [capability]. Try it in [context]." (See also UX-602, Ambiguous Change.)

## Sources

- Shari Benko — AI UI Tenets and Traps (sharibenko.com/project/ai-ui-tenets-and-traps)
- Amershi, S., Weld, D., Vorvoreanu, M., et al. — Guidelines for Human-AI Interaction, CHI 2019 (Guideline G1)
- Medlock, M. & Herbst, S. — UI Tenets & Traps (uitraps.com)
- Liao, Q.V., Gruen, D., Miller, S. — Questioning the AI: Informing Design Practices for Explainable AI User Experiences, CHI 2020
