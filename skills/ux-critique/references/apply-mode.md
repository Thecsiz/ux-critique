# Apply Mode

> **Consult this reference** when the user passes `--apply N`, says "apply this critique," asks for "three directions," or completes a single-artboard critique with approved issues and wants follow-through. Stay in the main SKILL.md for the critique itself; this file covers the Figma mutation details.

Turn the critique from passive annotation into active exploration. After the designer approves issues on a source artboard, this mode duplicates that artboard N times (default 3) and produces N alternate directions that implement the approved fixes with different design biases. Original is never mutated.

**Use when:**
- User passes `--apply N` (e.g., `--apply 3`) along with the critique command, OR
- User says *"apply this critique"* / *"give me three directions"* / *"explore this"* / *"show me variations"* after the critique completes, OR
- A Figma critique on a single artboard completes with ≥ 1 approved issue and the user explicitly asks for follow-through

**Use Apply Mode only after the critique exists** — either Figma Output Mode (cards in the file) or Artifact Output Mode (cards in the HTML) with at least one approved issue. Don't run Apply Mode on raw critique output the designer hasn't reviewed.

## Hard rules

1. **Always duplicate. Never mutate the source artboard.** Verifiable after every run by confirming the source nodeId is unchanged. Cards stay on the original.
2. **Bias labels are visible, not implicit.** Each direction gets a banner declaring its bias name. No anonymous "Variation A/B/C".
3. **Banner declares scope honestly.** Every banner shows `✓ Addressed: bullets N, M` and `○ Skipped: bullets P, Q (reason)`. No silent partial fixes.
4. **Design system fidelity > raw mutation.** If a fix needs a token/component the file doesn't have, refuse + describe in the banner rather than fabricate.
5. **One source per run.** Apply Mode operates on a single artboard at a time. Multi-artboard application is out of scope for MVP.

## Bias palette (v1 — fixed)

| Bias | Intervention level | What it changes | What it leaves alone |
|---|---|---|---|
| **Conservative** | **Level 1 — Surface** | Text, color, label, weight, alignment, size, copy. Adds non-structural controls (dismiss × etc.). | Layout structure, hierarchy, IA, component identity, content ordering. |
| **Reorganize** | **Level 2 — Reorder** | Grouping, hierarchy, ordering, primary action emphasis, whitespace redistribution, hide/show, collapse behind disclosure, component-instance swaps. | The screen's job-to-be-done, design tokens, components themselves. |
| **Reframe** | **Level 3 — Replace** | Wholesale layout shift (list → coach card, tabs → side rail, etc.), primary surface choice, content type promotion/demotion, density. | Brand tokens, design system components (still uses them, just differently or fewer). |

**Critical:** Conservative does NOT touch structure. Test 1's failure mode was treating "chunk 7 rows into two groups" as Conservative when it's actually Reorganize work. If the lever requires reordering, regrouping, or hiding nodes — it's Level 2, minimum.

## Feasibility gate (run before promising N directions)

**Primary signal — critique fix-bullet intervention range.** Score each approved fix bullet on the 1–3 scale above. Then:

| Levels present | Recommended N | Bias palette emitted |
|---|---|---|
| Only Level 1 | **N=1** | Conservative only |
| Levels 1 + 2 (or just 2) | **N=2** | Conservative + Reorganize |
| Levels 1 + 2 + 3 (or any pair involving 3) | **N=3** | Conservative + Reorganize + Reframe |

**Secondary signal — artboard degenerate-case veto.** Force `N=1` regardless of fix range when:
- Single full-bleed image or video with no editable structure
- Empty / placeholder / skeleton / "no data" screen
- One component instance occupies > 80% of the artboard

**Banner copy when the gate downgrades:**

> *"This critique has Level-1 fixes only — producing one Conservative direction. Reorganize and Reframe would converge on the same change."*

or

> *"This artboard has limited mutation surface (single full-bleed image). Producing one Conservative direction. For multi-direction exploration, run on a richer artboard."*

The gate is on the **critique fix bullets**, not on artboard structure measurements. Counting components, hierarchy depth, etc. measures file complexity, not fix-space — Test 3 proved a "tight" screen (Credit Tab, 7 identical rows) produced three divergent directions once bias definitions were tightened.

## Hard cap

- Minimum: **N=1** (gate cannot emit 0 directions)
- User-requested: any integer 1–6
- Default: **N=3** when feasibility allows
- Above 6, refuse with: *"Apply Mode caps at 6 directions for Figma performance. Run a second pass for additional exploration."*

## Process

1. **Confirm intent.** Don't run Apply Mode silently. Either the user passed `--apply N` or asked explicitly. If unclear, prompt: *"You have M approved issues on artboard X. Want me to apply the critique to N=3 alternate directions in Figma?"*

2. **Score the fix bullets.** For each approved issue, classify each fix bullet by intervention level (1/2/3). Record the union of levels present. This drives the feasibility gate.

3. **Run the feasibility gate.** Determine recommended N. If user requested N exceeds gate recommendation, tell them: *"You asked for 3, but the critique fix bullets are all Level-1 — Reorganize and Reframe would converge. I'll emit N=1 unless you want me to force N=3 anyway."* User can override.

4. **Pre-load fonts** at the start (same set as Figma Output Mode + `JetBrains Mono` for banner labels).

5. **Clone source N times.** Position to the right of the source with consistent gap (`200px` recommended), preserving y. Name each `<source-name> — Direction <N>: <BiasName>`.

6. **Apply mutations per bias.** For each direction:
   - Locate the target node(s) inside the clone (by name match against the critique's referenced element)
   - Walk all descendants when recoloring text — text often lives 3+ levels deep inside design-system instances
   - For position changes on non-auto-layout artboards: set `.y` directly, then pull all downstream blocks up/down by the height delta
   - For replacements: `node.remove()`, then `parent.appendChild(newNode)`, position absolutely, repack downstream y values
   - For absolute-positioned controls (e.g., dismiss ×): append to the *clone* (artboard) not the *card wrapper*, then position via `absoluteTransform` math

7. **Create banner above each clone.** Banner spec:
   - Width matches clone width, hug height, positioned 140px above clone
   - 4px left rule in a **soft brand-aligned color** (warm clay / warm sand / cool slate-blue — *not* severity red/amber/blue, which mis-reads as warning levels)
   - Cream surface (`#F5F1EA`), 6px corner radius, 1px outline matching rule color
   - Eyebrow: `DIRECTION N · <BIAS NAME>` in JetBrains Mono 11px, 6% letter-spacing, rule color
   - Title: `Issue-NN · UX-NNN — <Short title>` in Inter Semi Bold 14px
   - Body: 13px Inter Regular, scope description ("Kept card in place. Softened surface to pale green; dismiss top-right; upgrade pill preserved.")
   - **Fix-bullet chips** (JetBrains Mono 11px, two lines):
     - `✓ Addressed bullets 2, 3` in green
     - `○ Skipped 1 (move), 4 (framing) — out of scope for [Bias]` in mid-gray

8. **Verify with `figma_capture_screenshot`.** Plugin export, not REST API — REST 404s on freshly-created nodes. Capture each clone individually + a section bounding all clones + banners for the demo.

## Design system respect — three file states

Before mutating any color, the skill must classify the file's design-system state. Three states have distinct behavior:

| State | Detection | Mutation behavior |
|---|---|---|
| **Bound file** | `getLocalVariableCollectionsAsync()` returns ≥ 1 collection AND target node has `fill.boundVariables.color` set | For each color mutation, look up the variable's collection and find the closest-match variable for the target color. If no close match exists, refuse + describe: `⚠ Issue-NN — PARTIAL: needs a 'neutral/600' token; closest available is 'neutral/500'. Apply manually.` |
| **Inheriting file** | No local collections but artboard contains instances of components from a published library | Search the published library via `figma_get_library_components`. Bind the new color to the matched variable. If no match or no library connected, fall back to naked-file behavior. |
| **Naked file** | No local collections, no library bindings on instances, no published library connected | Write raw hex but **always flag** in a top-of-banner note: *"This file has no variable bindings. Mutations use raw hex values — review against your design system before merging."* No silent hex fabrication. |

**Detection sequence (run once per session, cache the result):**

```javascript
const collections = await figma.variables.getLocalVariableCollectionsAsync();
const paintStyles = await figma.getLocalPaintStylesAsync();
const fileState = collections.length > 0 || paintStyles.length > 0
  ? "bound"
  : (await detectLibraryBindings(artboard))
    ? "inheriting"
    : "naked";
```

For `inheriting` and `naked` files, prepend a top-of-banner disclosure line. For `bound` files, every color mutation goes through the token-match-or-refuse path.

This rule directly addresses designer complaint #1 from the apply-mode market research ("AI can't see my design system"). Silent hex fabrication is the failure mode this rule prevents.

## Partial fixes — predicted vs detected

A fix bullet is **partial** when the resulting direction only addresses part of what the original critique asked for. The skill must declare partials in the banner with ⚠ and a recommendation line, never silently mark them ✓.

**Predicted partial — known upfront, before mutation runs.**
The skill recognizes the fix bullet requires something the file doesn't have:
- A component the file doesn't expose (e.g., a chart scrubber control)
- A design token / variable the file's variables collection doesn't define
- A layout pattern that doesn't exist anywhere in the file as a precedent

For predicted partials: do **not** attempt the mutation. Banner reads `⚠ Issue-NN · UX-NNN — PARTIAL: <one-line reason>` with a follow-up recommendation line beginning with `→ Recommendation:`.

**Detected partial — discovered after mutation, by post-verification.**
After applying a fix bullet, re-verify the result against the bullet's actual claims:
- Did every part of the fix bullet land? (e.g., "demote button" = both stroke *and* text, not just text)
- Did the mutation hit every targeted node? (multi-target fixes — recolor *all* impact dots, not just the first three)
- Did dependent attributes get updated? (e.g., if a stroke color changed, did related shadow / icon colors update too?)

If post-verification finds the mutation only addressed part of the bullet, downgrade the chip from ✓ to ⚠ before emitting the banner. Report the gap explicitly: `⚠ Issue-NN · UX-NNN — PARTIAL: stroke updated, text color also needed but wasn't reached.`

**Known gap (open as of v4.3):** Detected-partial verification is documented but not yet automated in the skill — Test 4 caught one by manual screenshot review, not by code. The skill should run a structured `verifyFix(issue, mutationResult)` step after each issue's mutation and surface any mismatch — still unbuilt.

## Apply Mode — common failure modes

| Failure | Cause | Rule |
|---|---|---|
| Conservative bias does structural work | Reading "chunk rows" as a quiet fix | Conservative is **Level 1 only**. If the fix bullet requires reorder/group/hide, it belongs to Reorganize |
| All three directions look identical | Misclassified fix bullets all sit at the same intervention level | Re-score fix bullets honestly. If Levels 2 + 3 aren't present, emit N=1 and say why |
| Text rendering one character per line | `textAutoResize = "HEIGHT"` set before width is constrained | Order: `textAutoResize = "NONE"` → `resize(w, h)` → `textAutoResize = "HEIGHT"` |
| Banner body text collapses to width 0 | Auto-layout `counterAxisSizingMode` set after children added | Order: `layoutMode = "VERTICAL"` → `counterAxisSizingMode = "FIXED"` → append children |
| `layoutSizingHorizontal = "FILL"` throws | Child not yet inside an auto-layout parent | Append the child first, then set `FILL` |
| Position shifts don't move the block | Artboard is not auto-layout — child index doesn't determine position | Set `.y` directly. After moving, recalculate y for every block below by the height delta |
| Surface recolor leaves text invisible | Walk only hit direct children; text lives deeper | Recursive walk every descendant of the target. Recolor TEXT.fills wherever found |
| Dismiss × ends up at bottom of card | Card is auto-layout VERTICAL — appended children stack downward | Append the control to the *artboard* (the clone), not the card wrapper. Position absolutely using `absoluteTransform` math |
| Bias colors read as warning levels | Used red/amber/blue (severity palette) for banners | Use soft brand-aligned tones — warm clay / warm sand / cool slate-blue. Bias is a category, not a severity |
| Inner component-instance text won't change | Text is bound to a `componentProperty` | Use `figma_set_instance_properties` (don't write `node.characters` directly when bound) |
| Screenshot 404s after creating nodes | Used REST API (`figma_take_screenshot`) on fresh nodes | Use `figma_capture_screenshot` (plugin export) — reflects current plugin runtime state |
| Design-system button outline won't recolor when targeting the instance | Stroke lives on a `Container` child *inside* the instance, not on the instance itself or any ancestor | Walk inside the instance one level to find the stroked node (depth-1 child named `Container`). Apply the new stroke there. |
| Banner overlaps the clone on multi-issue runs | Banner Y offset hardcoded to `clone.y - 140` doesn't scale with banner height | Compute Y after creating the banner: `banner.y = clone.y - banner.height - 20`. Banner height grows with issue-chip count (3 issues ≈ 250px). |
| Two issues target the same node | E.g., one recolors a button, another moves it. Order-dependent results. | Detect overlap during scoring: if two approved issues' target nodes intersect, sequence them deterministically (Level 1 fixes first, then Level 2, then Level 3) so later structural changes don't undo earlier surface ones. |

## Where Apply Mode does NOT replace existing outputs

- **Critique is still primary.** Apply Mode runs *after* a critique exists and issues are approved. Without an approved critique it has nothing to apply.
- **The designer picks the winner.** Apply Mode emits exploration; humans choose. Three directions is a starting point for iteration — designers will refine, re-prompt with constraints, or pick one and tune it manually.
- **Apply Mode is not production-ready output.** Banners and skipped-bullet chips make limits explicit. A direction that says "Skipped 4 (framing)" is honestly incomplete — the designer takes it from there.
- **No cross-artboard propagation in MVP.** If an approved fix should apply to 5 screens, Apply Mode does one at a time.
- **No code prototype emit in MVP.** Apply Mode is Figma-only (as of v4.3). A future "Implement Mode" may emit code prototypes; that's a separate channel.

## Apply Mode implementation gaps (open as of v4.3)

The Apply Mode spec is complete; some pieces are spec'd here but not yet wired into the skill code. Implementers should treat these as the next build steps before Apply Mode is production-ready (still open as of v4.3):

1. **Detected-partial verification (from Test 4).** After each issue's mutation, run a structured `verifyFix(issue, mutationResult)` that re-reads the mutated nodes and checks whether every part of the fix bullet was addressed. If gaps are found, downgrade the chip from ✓ to ⚠ and report what's missing. Pattern: post-mutation node inspection with bullet-specific assertions (e.g., "color and weight both changed" not just "color changed").

2. **Design system state detection + binding (from Test 5).** Run the bound / inheriting / naked detection sequence at session start. Wire the three behaviors documented in the "Design system respect" subsection above. Spike code from Tests 1–4 writes raw hex unconditionally — this is the rule that's documented but not enforced.

3. **Multi-target overlap sequencing (from Test 4).** When two approved issues target the same node, sequence them by intervention level (Level 1 surface first, then Level 2 reorder, then Level 3 reframe) so later structural changes don't undo earlier surface ones. Detect overlap during scoring, not during mutation.

4. **Banner Y offset auto-fit (from Test 4).** Compute `banner.y = clone.y - banner.height - 20` after creating the banner, not before. The hardcoded `clone.y - 140` from Tests 1–3 is too tight for multi-issue runs where the banner can exceed 250px.

5. **End-to-end test against a real critique run.** All four spikes synthesized approved issues from a single critique card placed in the file. A full end-to-end test should run `/ux-critique` on the source artboard, let the designer approve issues in either the Figma cards or the artifact, and only then trigger Apply Mode through the documented entry points (`--apply N` flag, post-critique prompt, artifact drawer button).
