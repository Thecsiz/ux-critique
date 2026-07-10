# Artifact Output Mode

> **Consult this reference** when the user passes `--artifact`, asks for a "shareable version," or completes a flow-mode critique with ≥ 3 artboards and you want to offer the artifact. Stay in the main SKILL.md for the critique itself; this file covers the HTML emit details.

A third output channel alongside the agent stream and Figma writeback. Emits a **single-file interactive HTML artifact** that captures the full critique session — artboards, severity-ranked findings, approve/reject state, and a copyable summary back to the agent.

**Use when:**
- The user passes `--artifact` to the critique command, OR
- The user says "save this as an artifact", "give me a shareable version", "I want to send this to my PM", or similar at any point during or after the critique, OR
- A flow-mode critique completes and the session has ≥ 3 artboards (offer it proactively: *"Want a shareable artifact of this session? `y` to emit, `n` to skip."*)

**Why it exists:** The Figma writeback lives in Figma. The live agent stream is ephemeral. Neither is ideal for a PM, engineering partner, or future self revisiting the session. The artifact is a durable, portable record.

## Prerequisites

- A completed critique (Steps 0–6) with at least one artboard and one issue. Don't emit an artifact for a 0-finding flow — there's nothing to capture.
- Screenshots of every artboard already captured (Figma Output Mode does this in Step 3; standalone runs need to capture them too — request screenshots from the user if they haven't been provided).
- The template file `experiments/artifact-stub-v3-template.html` (canonical, in this repo). This is the current source. A bundled copy at `skills/ux-critique/templates/artifact-template.html` is planned but does not exist yet — see ROADMAP "Graduate the artifact template"; until then, always load the `experiments/` template.

## Process

1. **Confirm intent.** If the artifact wasn't explicitly requested, ask once: *"This session has N artboards and M findings. Want me to emit a shareable HTML artifact?"* Don't emit silently.
2. **Resolve output path.** Default: `~/Desktop/ux-critique-<YYYY-MM-DD>-<project-slug>.html` (date is session date, project-slug is derived from the Figma file name or user-provided context). If the user has a vault open, offer `<vault>/03_resources/critique-sessions/<filename>.html` as an alternative.
3. **Load the template.** Read `experiments/artifact-stub-v3-template.html` (the bundled `templates/artifact-template.html` doesn't exist yet — see ROADMAP). The spike ships with hardcoded demo data rather than the six `<!-- *_JSON -->` markers below; those markers are the data contract for the graduated template, so until then build the artifact to satisfy that contract using the spike's layout as the structural reference. The six placeholder zones are:
   - `<!-- ARTBOARDS_JSON -->` — array of `{id, name, screenshot_b64, device: "mobile" | "desktop" | "auto", issue_ids}`
   - `<!-- ISSUES_JSON -->` — array of artifact issue view models (see below)
   - `<!-- SESSION_META -->` — `{title, date, project, source_file, mode: "broad" | "targeted" | "flow"}`
   - `<!-- BRIEF_JSON -->` — `{screen, surfaceType, audience, platform, stage, constraints, focus, skipped: false}` from Step 0.5. If `--no-brief` was used, emit `{skipped: true}` instead — the artifact header renders a one-line warning in place of the Brief block.
   - `<!-- FLOW_USER_CONTEXT_JSON -->` *(Flow Mode only)* — `{feel, stateOfMind, interfaceRespects, uncommonCare}` matching the Flow User Context Figma card. In Broad/Targeted Mode, emit `null` and the artifact omits the section.
   - `<!-- OVERALL_ASSESSMENT_JSON -->` — `{overall, stakes, severityTally, topOpportunities, validator, skeptic}` matching the Overall Assessment Figma card. Mandatory in all modes — even in Broad/Targeted, a one-issue critique still has an overall verdict. The `validator` field shows the cite-or-skip outcome; if the validator was skipped, emit `"⚠ Validator skipped — citations may include hallucinated IDs"` here. The `skeptic` field shows the skeptic-pass tally (`N kept · M downgraded · K dropped`).
4. **Embed screenshots as base64.** Read each artboard screenshot (PNG), base64-encode, and inline as `data:image/png;base64,...`. **No external file dependencies** — the artifact must work offline, on someone else's machine, from a Slack DM.
5. **Serialize issues.** Wrap the **canonical issue schema** (defined once in `references/finding-schema.md`) inside an artifact view model. The artifact can add presentation/state fields (`artboard_id`, `title`, `pull_quote`, `severity_color`, `kb_link`, `kb_citations`, `status`), but it does **not** redefine the issue or change enum values.
6. **Inject into template.** Replace all six placeholder zones with JSON-stringified payloads. Verify the resulting HTML parses (no unescaped quotes, no broken JSON).
7. **Write to disk.** Save to the resolved output path. Confirm to user: *"Artifact saved → `<path>`. Open with `open <path>` or drag into a browser."*
8. **Do NOT push to remote.** The artifact is local-only by default. If the user wants it on a shared drive or shipped via Slack, they handle that step.

## Artifact issue view model

> The artifact does not define a second issue schema. It stores the canonical object under `issue` and adds artifact-only fields beside it. To change a critique field, edit `references/finding-schema.md` and propagate to renderers.

```json
{
  "issue": {
    "id": "Issue-03",
    "dimension": "hierarchy",
    "severity": "structural",
    "confidence": "act_on_it",
    "finding_weight": "major",
    "citation": "UX-074",
    "verifiability": "checkable",
    "skeptic": "clean",
    "first_impressions": "...",
    "visual_design": "...",
    "interface_design": ["bullet 1"],
    "user_context": "...",
    "why_it_matters": "...",
    "fix": ["fix bullet 1", "fix bullet 2"]
  },
  "artboard_id": "I:1234",
  "title": "Nothing says \"start here\" — four content areas share equal visual weight",
  "severity_color": "#B91C1C",
  "pull_quote": "Three blocks compete for the eye; the primary action loses.",
  "kb_link": "viewer.html#UX-074",
  "kb_citations": [
    {"id": "UX-074", "title": "Visual hierarchy guides task flow", "link": "viewer.html#UX-074"}
  ],
  "status": "pending"
}
```

Status starts as `"pending"` for every issue. The artifact UI mutates it to `"approved"` / `"rejected"` based on designer action; that state is local to the artifact session and not written back to the source.

## Device chrome — auto-detection

The template renders artboards inside a device chrome (iPhone bezel for mobile, browser chrome for desktop). Detection:

- `aspect_ratio = width / height`
- `aspect_ratio < 0.7` → mobile (iPhone chrome, `323×700` viewport, internal scroll, hidden scrollbar)
- `aspect_ratio >= 0.7` → desktop (browser-bar chrome)

You can override per-artboard by setting `device: "mobile"` or `device: "desktop"` explicitly in the artboards JSON. Default is `"auto"`.

## Layout — Shape B (decided, do not redesign)

```
┌─────────┬──────────────────────────┬───────────────────┐
│ Sidebar │  Focus area              │  Critique rail    │
│ Artboard│  ┌──────────────┐        │                   │
│ list w/ │  │   Device     │        │  Where to start   │
│ issue   │  │   chrome     │        │  (severity rollup)│
│ count   │  │   (auto)     │        │  ─────────────    │
│ badges  │  │              │        │  ▌ Issue cards    │
│         │  │              │        │    (collapsed     │
│         │  └──────────────┘        │     evidence)     │
│         │                          │                   │
└─────────┴──────────────────────────┴───────────────────┘
                                       Drawer (slides up
                                       when ≥1 approved)
```

Grid: `220px 1fr 420px`. Header anchored top-left with flex spacer pushing "Mark as read" right.

## Artifact UX — non-negotiables

- **One artboard focused at a time.** No grid view. Investigate is the primary task; comparison is secondary.
- **Severity left rule on every card** (4px, color-matched). Same convention as the Figma cards.
- **Progressive disclosure** via `<details>` for First Impressions / Visual Design / User Context evidence. Default collapsed; "Show all evidence" toggle expands them.
- **Drawer slides up only when ≥1 issue is approved.** Contents: a copyable prompt for the active agent, with host-neutral handoff copy.
- **Keyboard nav.** `↑/↓` move between cards, `[`/`]` move between artboards, `a` approve focused card, `r` reject, `?` help overlay.
- **Hidden scrollbars** inside device chrome viewports. Per-container scrollbar tinting matched to surface bg elsewhere.

## Artifact mode — common failure modes

| Failure | Cause | Rule |
|---|---|---|
| Artifact won't open offline | Used external image URLs instead of base64 | Always inline as `data:image/png;base64,...`. No `<img src="https://...">`. |
| JSON parse error on load | Unescaped quotes in issue text | Use `JSON.stringify` — never hand-concatenate JSON. |
| Issues appear under wrong artboard | `artboard_id` mismatched | Use the same canonical Figma nodeId you used in the Figma writeback. Don't re-key. |
| Mobile artboard renders huge / no chrome | Aspect ratio threshold wrong, or screenshot trimmed odd | Verify dimensions before encoding; trust ratio detection only on full-frame captures. |
| Drawer never appears | Approve/reject handler not wired in template copy | Use the canonical template, don't strip its `<script>`. |
| Citation links broken | Generated KB viewer not bundled | Citations point to `viewer.html#UX-NNN` which assumes the viewer is hosted at a known location. If the artifact is shared without viewer access, citations gracefully degrade to plain `UX-NNN` text — don't blow up. |

## Where artifact mode does NOT replace existing outputs

- **Figma writeback is still primary** when the user is critiquing in Figma. Cards in the file are the designer-facing channel.
- **The agent stream is still primary** during the live critique. Artifact mode is a *post-critique* output.
- **The artifact is not authoritative.** State changes (approve/reject) live in the local file. If a stakeholder approves an issue, the designer must take that back to the agent or Figma to act on it. The artifact is a record and decision surface, not a synced source of truth.
