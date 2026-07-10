---
id: UX-595
title: "Rigid AI — AI Trap (Responsive Tenet, Guideline G17)"
category: AI/ML Interface Patterns
subcategory: AI Control & Recovery
tags: [ai-assistance, customization, configuration, self-determination, power-users]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Users have diverse needs — AI that can't be customized forces a one-size-fits-all experience that alienates power users"
---

# UX-595 — Rigid AI — AI Trap (Responsive Tenet, Guideline G17)

**Category:** AI/ML Interface Patterns · AI Control & Recovery
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Rigid AI — no user control:
  ┌──────────────────────────────────────┐
  │  Smart Home Dashboard                │
  │                                      │
  │  🤖 AI adjusted your thermostat     │
  │     to 72°F (energy saving mode)     │
  │                                      │
  │  🤖 AI turned off living room       │
  │     lights (detected no motion)      │
  │                                      │
  │  🤖 AI locked front door            │
  │     (nighttime protocol)             │
  │                                      │
  │  (no way to change what AI           │
  │   monitors or its thresholds)        │
  └──────────────────────────────────────┘

✓ Global controls for AI behavior:
  ┌──────────────────────────────────────┐
  │  Smart Home — AI Settings            │
  │                                      │
  │  What AI manages:                    │
  │  [✓] Temperature    [✎ Rules]       │
  │      └ Keep 68-74°F, eco mode OK     │
  │  [✓] Lighting       [✎ Rules]       │
  │      └ Off after 30min no motion     │
  │  [ ] Door locks     (manual only)    │
  │  [ ] Security cam   (manual only)    │
  │                                      │
  │  AI confidence threshold:            │
  │  ━━━━━━━━━━●━━━━━ 80%               │
  │  Only act when ≥ 80% confident       │
  │                                      │
  │  [ ] Notify me before acting         │
  │  [✓] Log all AI actions              │
  └──────────────────────────────────────┘
```

---

## Context

This trap maps to **Microsoft Guideline G17: Provide global controls** under the **Responsive** tenet. AI systems that monitor user behavior, manage resources, or automate tasks must allow users to define *what* the AI monitors and *how* it behaves. Without global controls, the AI operates as a black box that users cannot shape to fit their preferences, workflows, or risk tolerance.

This trap is distinct from Difficult AI Dismissal (UX-593), which addresses dismissing individual suggestions. Rigid AI addresses the absence of system-level customization — the user can't adjust the AI's behavior globally, not just per-suggestion.

## What & Why

AI interfaces fall into the Rigid AI trap when they offer no mechanism for users to configure the AI's scope, thresholds, or behavioral rules.

- **No scope controls** — The AI monitors everything and the user can't restrict it to specific areas. A code editor AI that suggests changes to tests, documentation, and code equally, with no way to say "only suggest during code editing."
- **No threshold controls** — The AI acts at a fixed confidence level with no way to adjust. Some users want aggressive suggestions (show everything above 50% confidence), others want conservative (only high-certainty results).
- **No behavior mode selection** — The AI has one mode of interaction. No quiet mode, no aggressive mode, no domain-specific profiles. Every user gets the same experience regardless of expertise or preference.
- **No scheduling controls** — The AI operates 24/7 with no way to set active hours, pause during focus time, or restrict to business hours.

**Real-world examples:**
- **Notion AI** offers limited control over when and how AI suggestions appear — it's largely on or off, with no granularity
- **GitHub Copilot** provides language-level and file-level disabling, allowing users to exclude certain file types — good scope control
- **Alexa/Google Home** let users configure which smart home devices the assistant can control and set routines — good scope customization
- **Gmail's Nudge feature** ("Received 3 days ago. Reply?") has a binary on/off toggle but no way to set time thresholds or exclude certain senders

## How to Implement

**Provide a dedicated AI settings surface:**

```jsx
function AIControlPanel({ config, onUpdate }) {
  return (
    <section aria-labelledby="ai-settings-heading">
      <h2 id="ai-settings-heading">AI Behavior Settings</h2>

      {/* Scope: what the AI monitors */}
      <fieldset>
        <legend>What AI can assist with</legend>
        {config.domains.map(domain => (
          <label key={domain.id} className="flex items-center gap-2 py-1">
            <input
              type="checkbox"
              checked={domain.enabled}
              onChange={() => onUpdate('toggleDomain', domain.id)}
            />
            <span>{domain.name}</span>
            {domain.enabled && (
              <button
                className="text-sm text-blue-600 ml-auto"
                onClick={() => onUpdate('editRules', domain.id)}
              >
                Edit rules
              </button>
            )}
          </label>
        ))}
      </fieldset>

      {/* Confidence threshold */}
      <div className="mt-4">
        <label htmlFor="confidence-slider">
          Minimum confidence to show suggestions: {config.threshold}%
        </label>
        <input
          id="confidence-slider"
          type="range"
          min={20}
          max={95}
          step={5}
          value={config.threshold}
          onChange={(e) => onUpdate('threshold', e.target.value)}
        />
      </div>

      {/* Interaction mode */}
      <fieldset className="mt-4">
        <legend>AI interaction mode</legend>
        <label className="block py-1">
          <input type="radio" name="mode" value="proactive"
            checked={config.mode === 'proactive'}
            onChange={() => onUpdate('mode', 'proactive')}
          /> Proactive — suggest as I work
        </label>
        <label className="block py-1">
          <input type="radio" name="mode" value="on-demand"
            checked={config.mode === 'on-demand'}
            onChange={() => onUpdate('mode', 'on-demand')}
          /> On-demand — only when I ask
        </label>
      </fieldset>
    </section>
  );
}
```

**Layer controls at three levels:**
1. **Global** — System-wide AI on/off, confidence threshold, interaction mode
2. **Domain** — Per-feature or per-area controls (AI assists with email but not calendar)
3. **Session** — Temporary overrides ("pause AI for 1 hour," "quiet mode during this meeting")

**Provide presets for common configurations** — "Minimal AI," "Balanced," "Full assistance." Let users start with a preset and customize from there, reducing the cognitive load of configuring from scratch.

**Remember and sync preferences** — AI settings should persist across sessions and sync across devices. Don't make users re-configure on every device.

**Surface controls at the point of interaction** — Beyond the settings page, provide quick controls inline: a small gear icon near AI suggestions, a keyboard shortcut to toggle AI mode, a quick-access menu from the AI's output area.

## Sources

- Shari Benko — AI UI Tenets and Traps (sharibenko.com/project/ai-ui-tenets-and-traps)
- Amershi, S., Weld, D., Vorvoreanu, M., et al. — Guidelines for Human-AI Interaction, CHI 2019 (Guideline G17)
- Medlock, M. & Herbst, S. — UI Tenets & Traps (uitraps.com)
- Shneiderman, B. — Human-Centered AI, Oxford University Press, 2022
