# Figma card styling — the pixel-level design contract

> On-demand reference for `figma-output-mode.md`. **`scripts/figma-cards.js` is the rendering source of truth** — it owns the actual tokens (colors, radii, spacing, typography). This file describes the card *anatomy and intent* so you know what the builder should produce. Read it once to learn the card; don't re-read it every session, and don't restate these values in call sites — change them in `figma-cards.js`. Where a hex/px appears here it documents what the builder renders, not a second source to edit.

> The card **renders** the canonical issue object (`references/finding-schema.md`) — `buildIssueCard` maps `spec.*` onto those fields. This section owns visual styling only; it never redefines the field set.

- **Confidence line** — `buildIssueCard` renders `Confidence: <Act on it | Consider | Judgment call>` under the severity eyebrow (mono, subtle). Pass `spec.confidence`.
- **Finding weight line** — `buildIssueCard` renders `Finding weight: <major | standard | minor>` under the Confidence line (mono, subtle). Pass `spec.findingWeight`. Weight drives card LENGTH, not confidence: for a **minor** card the caller passes only `spec.evidence` (one concise line, rendered under an EVIDENCE label) + `spec.fix` + the citation — omit firstImpressions / visualDesign / interfaceDesign / userContext. The builder renders whatever sections are present; don't force them.
- **Skeptic line** — `buildOverallAssessmentCard` renders `Skeptic pass: N kept · M downgraded · K dropped` below the Validator line. Pass `spec.skeptic`.
- **Not** on `buildSolidCard` — "What's Working" cards are coverage receipts, not findings; no confidence.

Card layout has two surface tones and a 4px severity rule on the left edge. The structure tells a triage story: **title → fix headline → evidence → diagnosis & fix detail → reference**. The diagnosis-and-fix pair sits on a darker surface so the eye lands on it after the pull-quote.

```
Position: USE PRE-SCAN POSITIONS (not artboard.y + artboard.height + 40 — that naive formula causes overlaps when modals/popups exist below the artboard)
Width: same as artboard
Height: auto (vertical auto-layout)
Background (body surface): #FAF7F2 (warm cream)
Inner surface (diagnosis + fix block): #F2EDE5 (cream, one step darker)
Corner radius: 8px
Border: 1px solid #D9D4CC
Left edge severity rule: 4px solid, color matched to severity (see below) — inset 0, full card height
Padding: 16px all sides (the 4px rule sits flush against the left edge, content respects the 16px padding inside)
Section spacing: 12px between sections, 6px between label and content
Font: Inter (body), JetBrains Mono (IDs)

Card-level severity rule (left edge, 4px solid):
  - STRUCTURAL: #CC1A1A (red)
  - BEHAVIORAL: #B38000 (amber)
  - VISUAL:     #4D4D99 (blue)
  - SOLID ("What's Working") card: #008050 (green)
  - Flow-level card: #333 (charcoal)

Sections (top to bottom):
 1. Severity tag + UX-NNN — split typography for a "database-row" feel:
    - Severity word (`STRUCTURAL` / `BEHAVIORAL` / `VISUAL`) — Inter Bold 11px, severity color
    - Separator (` · `) — Inter Regular 11px, severity color
    - `UX-NNN` ID — JetBrains Mono Regular 11px, severity color
    - Severity colors:
      - STRUCTURAL: #CC1A1A (red)
      - BEHAVIORAL: #B38000 (amber)
      - VISUAL: #4D4D99 (blue)
 2. KB entry title — Regular 11px, #999
 3. Narrative hook — Bold 16px, #1A1A26 (near-black)
 4. Descriptive subtitle — Regular 13px, #333

 ┄┄┄ dashed divider ┄┄┄  (keep this one — it separates the title block from the body)

 5. FIX PULL-QUOTE — Inter Medium 14px italic, #1A1A26
    A single decisive sentence lifted from (or rewritten to summarize) the FIX section. Prefix with "Fix: ".
    Example: "Fix: add the score value at the latest data point, then group factors by status."
    Renders as one or two lines max. Sits on the body surface (#FAF7F2), full-width.
    **Why this lives here:** designers triaging a deck of 8 cards want the answer first.
    The full FIX section still lives below — this is the headline, that is the spec.

 ┄┄┄ dashed divider ┄┄┄  (separates the title+pull-quote block from the evidence sections)

 6. "FIRST IMPRESSIONS" label — Bold 11px, #4D5999 (blue)
 7. First impressions text — Regular 12px, #333 (prose paragraph)

    ↓ no divider — just whitespace ↓

 8. "VISUAL DESIGN" label — Bold 11px, #4D5999 (blue)
 9. Visual design text — Regular 12px, #333 (prose paragraph)

    ↓ no divider — just whitespace ↓

10. "INTERFACE DESIGN" label — Bold 11px, #4D5999 (blue)
11. Interface design content — **bulleted list**, NOT prose
    - **0–3 bullets, OPTIONAL.** Include a bullet only when it adds distinct implementation info beyond First Impressions, Visual Design, and Fix. One implication → one bullet; omit the whole section when Visual Design + Fix already carry the issue. Never pad with repeated "missing an opportunity" lines.
    - Regular 12px, #333
    - Bullet character: `•` (Inter Regular), 8px gap to text, 4px between bullets
    - Each bullet should be independently actionable — no run-on sentences across bullets

    ↓ no divider — just whitespace ↓

12. "USER CONTEXT" label — Bold 11px, #7B4D99 (purple)
13. User context text — Regular 12px, #333 (prose paragraph — narrative belongs here)

 ━━━ DIAGNOSIS + FIX BLOCK (sits on #F2EDE5 inner surface) ━━━
 This whole block is a nested frame on the darker surface. The surface shift IS the visual signal that this is the climax of the card — no separator line needed above or below the block.
 Inner padding: 12px top/bottom, 16px left/right.
 Inner corner radius: 4px (subtle softening — keeps the block from feeling pasted on).

14. "WHY IT MATTERS" label — Bold 11px, #666 (gray)
15. Why it matters text — Regular 12px, #4D4D4D (prose paragraph — research grounding)

    ↓ no divider — just whitespace ↓

16. "FIX" label — Bold 11px, #008050 (green)
17. Fix content — **bulleted list**, NOT prose
    - 1–3 bullets. Each one is a concrete mechanical change.
    - The final bullet may be a one-sentence "After:" vision describing what the screen should feel like post-fix.
    - Regular 12px, #262626
    - Bullet character: `•` (Inter Regular), 8px gap to text, 4px between bullets
    - The pull-quote at the top (section 5) is the headline summary of these bullets — keep them in sync.

 ━━━ END DIAGNOSIS + FIX BLOCK (back to body surface #FAF7F2) ━━━

 ─── solid divider ───

18. KB reference line — split typography (mono ID, sans title), **hyperlinked**
    Show the entry name as readable text — NOT a generic "View in KB →" label.
    Format: "UX-NNN — [Entry Title]" — one citation per card. Secondary/multiple
    citations are disabled pending a `citations[]` schema (see `finding-schema.md`).
    Typography per segment:
    - `UX-NNN` ID — JetBrains Mono Regular 11px, #3359B3 (blue)
    - ` — ` em-dash separator — Inter Regular 11px, #3359B3 (blue)
    - Entry title — Inter Regular 11px, #3359B3 (blue)
    **Hyperlink the `UX-NNN — [Title]` text** using Figma's `setRangeHyperlink`
    on the citation. URL pattern:
      `` `${UC.KB_VIEWER_BASE}#UX-NNN` `` — `buildIssueCard` already does this;
    the base lives in one place (`UC.KB_VIEWER_BASE`), never hardcode it here.
    The KB viewer at that base supports `#UX-NNN` deep-linking — it opens
    the entry modal automatically on load (`applyDeepLink()` handler).
    Color: #3359B3 (blue).
```

**Divider audit:** Two dashed dividers total. One after the title block, one after the pull-quote. Section breaks elsewhere are whitespace + surface shift. The diagnosis-and-fix pair has no dividers internally — it's contained by its own darker surface.

**Bullets vs prose:** Interface Design and Fix are bulleted lists. Everything else is prose. The rhythm of *prose paragraph → scannable bullets → prose paragraph → scannable bullets* gives the eye somewhere to rest and somewhere to skim.

**Pull-quote sourcing:** The pull-quote is the headline summary of the FIX bullets. Write the bullets first, then derive the pull-quote from them. They must stay in sync — if a designer skims only the pull-quote and acts on it, they should not be surprised by anything in the bullets below.

Note: Visual Design and Interface Design are optional (omit when they add nothing distinct). On `major` / `standard` cards the pull-quote, FIRST IMPRESSIONS, USER CONTEXT, WHY IT MATTERS, FIX, and KB reference are mandatory. **`minor`-weight cards are compressed** — render only the EVIDENCE line, FIX, and KB reference (skip FIRST IMPRESSIONS / VISUAL DESIGN / INTERFACE DESIGN / USER CONTEXT). Finding weight drives length, not confidence.
