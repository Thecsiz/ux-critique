---
id: UX-606
title: "Invisible Element — AI Trap (Understandable Tenet, Guideline G7)"
category: AI/ML Interface Patterns
subcategory: AI Transparency
tags: [ai-assistance, discoverability, affordance, progressive-disclosure, navigation]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "AI features that users can't find when they need them are features that don't exist — discoverability is adoption"
---

# UX-606 — Invisible Element — AI Trap (Understandable Tenet, Guideline G7)

**Category:** AI/ML Interface Patterns · AI Transparency
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ AI features hard to find:
  ┌──────────────────────────────────────┐
  │  Document Editor                     │
  │                                      │
  │  File  Edit  View  Insert  Format    │
  │                                      │
  │  The quick brown fox jumped over     │
  │  the lazy dog. Revenue increased     │
  │  by 12% compared to last quarter.    │
  │                                      │
  │  (AI can summarize, translate,       │
  │   rephrase, check grammar — but      │
  │   user has to know to look in        │
  │   Tools > AI Features > ...)         │
  └──────────────────────────────────────┘

✓ AI features discoverable in context:
  ┌──────────────────────────────────────┐
  │  Document Editor                [🤖]│
  │                                      │
  │  File  Edit  View  Insert  Format    │
  │                                      │
  │  ┌─ selected text ──────────────┐    │
  │  │ Revenue increased by 12%     │    │
  │  │ compared to last quarter.    │    │
  │  └──────────────────────────────┘    │
  │  ┌──────────────────────┐            │
  │  │ 🤖 AI Actions:       │            │
  │  │ [✨ Rephrase]        │            │
  │  │ [📝 Summarize]       │            │
  │  │ [🌐 Translate]       │            │
  │  │ [📊 Add data viz]    │            │
  │  └──────────────────────┘            │
  │                                      │
  │  ⌘K for AI command palette           │
  └──────────────────────────────────────┘
```

---

## Context

This trap maps to **Microsoft Guideline G7: Support efficient invocation** under the **Understandable** tenet. The original T&T framework includes "Invisible Element" as a general trap — no cue signals how to achieve a goal. In AI contexts, this problem is amplified because AI features often lack traditional UI affordances. There's no button labeled "AI" that's always visible; instead, capabilities are triggered by context, natural language, or hidden menus.

This trap creates a natural tension with Difficult AI Dismissal (UX-593). AI features should be easy to find (this entry) but also easy to dismiss (UX-593). The resolution: make invocation intentional (user-initiated) and dismissal effortless (minimal friction).

## What & Why

AI interfaces fall into the Invisible Element trap when users can't find or invoke AI features at the moment they need them.

- **Hidden behind menus** — AI capabilities are buried three levels deep in a menu hierarchy. Users who don't know to look for them will never find them.
- **No contextual triggers** — The AI can help with the user's current task (summarize selected text, analyze a data set, suggest code fixes) but doesn't appear in the context where it's relevant.
- **Undiscoverable commands** — AI features are triggered by natural language commands or keyboard shortcuts that aren't documented or hinted at in the interface.
- **No persistent entry point** — There's no always-visible icon, button, or indicator that says "AI is available here." The user must remember that AI exists and actively seek it out.
- **Feature rot** — AI capabilities were introduced with an onboarding flow, but after dismissing the onboarding, users have no way to rediscover what's available.

**Real-world examples:**
- **Notion** places an "AI" button in the toolbar and supports "/" commands — dual entry points (visual + keyboard) for maximum discoverability
- **Apple Intelligence** surfaces AI actions in context menus and the system-wide text selection menu — contextual invocation
- **Figma's AI features** appear as actions in the right-click context menu on selected elements — right place, right time
- **Many enterprise tools** hide AI features in settings or admin panels, making them invisible to end users who would benefit most

## How to Implement

**Provide multiple invocation paths:**

```jsx
function AIEntryPoints() {
  return (
    <>
      {/* 1. Persistent toolbar icon */}
      <button
        onClick={openAIPanel}
        className="toolbar-icon"
        aria-label="AI assistant"
        title="AI assistant (⌘K)"
      >
        🤖
      </button>

      {/* 2. Context menu on text selection */}
      <ContextMenu onTextSelect>
        <MenuItem icon="✨" label="Rephrase with AI" />
        <MenuItem icon="📝" label="Summarize with AI" />
        <MenuItem icon="🌐" label="Translate with AI" />
      </ContextMenu>

      {/* 3. Command palette */}
      <CommandPalette shortcut="⌘K">
        <AICommand label="Summarize this document" />
        <AICommand label="Fix grammar" />
        <AICommand label="Generate image" />
      </CommandPalette>

      {/* 4. Inline hint on empty states */}
      <EmptyState>
        <p>Start typing, or press ⌘K to use AI</p>
      </EmptyState>
    </>
  );
}
```

**Design invocation for three user types:**
1. **Novice** — Persistent, visible UI elements (toolbar button, labeled menu items) with text labels, not just icons
2. **Intermediate** — Context menus and right-click actions that appear when relevant
3. **Expert** — Keyboard shortcuts and command palettes for fast access without visual noise

**Show AI affordances at the point of need:**
- Selecting text → Show AI text actions (rephrase, summarize, translate)
- Hovering over an image → Show AI image actions (enhance, remove background, describe)
- Empty input field → Hint that AI can help generate content
- Error state → Offer AI-assisted troubleshooting

**Use consistent visual language** — Pick one AI indicator (sparkle ✨, robot 🤖, magic wand 🪄) and use it consistently throughout the product. Train users to associate that icon with "AI can help here."

**Provide a "What can AI do here?" escape hatch** — In any context, pressing a keyboard shortcut (e.g., ⌘K or ⌘/) should open a searchable list of AI capabilities available in the current context.

**Hint at capabilities without interrupting** — Subtle, non-blocking cues: a small sparkle icon near content the AI can enhance, ghost text in empty fields ("AI can help write this"), or a badge count showing available AI actions.

## Sources

- Shari Benko — AI UI Tenets and Traps (sharibenko.com/project/ai-ui-tenets-and-traps)
- Amershi, S., Weld, D., Vorvoreanu, M., et al. — Guidelines for Human-AI Interaction, CHI 2019 (Guideline G7)
- Medlock, M. & Herbst, S. — UI Tenets & Traps (uitraps.com)
- Nielsen, J. — Usability Engineering, Chapter 2: Interface Discoverability (1994)
