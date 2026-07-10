# Figma Output Mode

> **Consult this reference when the user explicitly asks to add, update, refresh, or remove critique cards in Figma.** A Figma URL by itself authorizes inspection, not mutation. Stay in the main SKILL.md for the critique workflow itself; this file covers writeback details. Output channel and run depth are independent.

## Trigger rule (explicit write request)

**Activate Figma Output Mode only when the user asks for a write**, including:
- "add cards to Figma"
- "critique this Figma flow and add cards"
- "write the critique into the file"
- "refresh/update/replace the critique cards"
- "clear/remove the critique cards"

When a Figma URL or file is supplied without an output choice, ask once during the Brief check-in:

> **Should I add the critique cards to this Figma file, or keep them in chat?**

Continue inspection read-only while awaiting the answer. An affirmative answer such as `add them`, `write them`, or `yes` explicitly activates Figma Output Mode. If the user does not answer or declines, return the critique in chat and do not mutate the file.

Before the first requested write, announce the target page and action in one line.

A prepared `Critique · NN` drop-zone is placement guidance, not consent. Use it only after an explicit write request.

---

## Write path — probe what's available, DON'T assume

**Before concluding writeback is unavailable, enumerate every connected Figma write tool. There is more than one mechanism, and the skill must never hard-couple to a single one.** Check, in this order, and use the first that is connected:

1. **Official Figma MCP — `use_figma`** (servers `figma-remote-mcp` / `figma-desktop`). Runs JavaScript against the Figma Plugin API (the `figma` global) — the *same* surface `scripts/figma-cards.js` targets. This is the most commonly available path. Load the `figma-use` skill first, then draw the cards via `use_figma`; read structure with `get_metadata` / `get_design_context` and verify with `get_screenshot` or `node.screenshot()`.
2. **Desktop Bridge** — `figma_get_status` / `figma_execute` / `figma_take_screenshot`. If present, paste `scripts/figma-cards.js` into a `figma_execute` call (see the **Process** section below).
3. **Any other connected tool** that can run Plugin-API JS or create nodes in the file.

**Search before you assume.** If no Figma write tool appears in the active tool list, use the host's tool-discovery mechanism to search for `figma`; a deferred or newly connected server may have come online. Only after that search comes back empty should you report that writeback is unavailable, offer artifact/chat output, and name what needs connecting.

**Never say "I can't draw the cards" from the absence of one specific tool.** `figma-cards.js` is written for the Bridge's `figma_execute` sandbox; when the only path is `use_figma`, render the *same card spec in this document* directly via `use_figma` instead of pasting the Bridge script. The card anatomy, severity rules, sections, page-targeting, and placement rules below are **the contract** — they hold regardless of which tool draws them.

## Target the correct page

**Write cards to the page that actually contains the critiqued artboards — never to whatever page is current.** A file has many pages; `use_figma` and the Bridge both start on the first page each call.

1. Resolve the design's page from the URL `node-id`: walk parents to the `PAGE`. (A `node-id` that resolves directly to a `PAGE` node *is* the page — it has no `absoluteBoundingBox`, so don't use it for positioning.)
2. Switch to that page once per write call (`await figma.setCurrentPageAsync(designPage)`), then create cards there.
3. **Confirm before drawing:** the artboards you screenshotted and the cards you're about to create must share one page. If `figma.currentPage` ≠ the design's page, you're about to write to the wrong page — stop and switch.

**Failure this prevents:** cards land on `Page 1` (the default current page) while the design lives on another page, because placement used `figma.currentPage` and the node-id resolved to a page (no bounding box → fallback position). Always anchor to the design node's page and its artboards' real coordinates.

## Placement — under each artboard, matched to its width

Hard rules, not suggestions:

- **Each issue card sits directly below the artboard it critiques** — same `x` as the artboard, `y = artboard.absoluteBoundingBox.y + height + 24`. Multiple cards for one screen stack in a vertical auto-layout column under that screen.
- **Reuse a designer-prepared critique zone if one exists — don't relocate to free canvas.** Before placing, check whether a frame already sits directly under the artboard, at the artboard's `x` and ~its width, named like a critique container (e.g. `Critique · 01 · …`, `Crit`, `Feedback`). That is a deliberate drop-zone — **place the cards INTO it** (make it a vertical auto-layout, `appendChild` the cards, let it hug height), do NOT treat the slot as "occupied" and dump the column off to the side. A card-width frame sitting one gap below the artboard is the target, not an obstacle. Only fall back to fresh canvas (right of, or below, the row) when there is genuinely no zone and the directly-below slot collides with real content.
- **Card width = the critiqued artboard's width**, read per artboard from live `absoluteBoundingBox`. A card under a 375px screen is 375px; under a 1440px screen, 1440px. Do **not** use a fixed width or a single right-side column.
- **Flow-level cards** (Overall Assessment, or any finding about the whole flow rather than one screen) go under the **first** artboard's column, or span above the flow row — state which. Don't cram a flow-wide summary into one narrow screen's width if it reads better spanning.

## Idempotency & cleanup (rerun-safe)

**Re-running a critique must REFRESH, not pile up.** Don't append a fresh stack of cards on every run. Identity lives in shared plugin data (namespace `uxcritique`), not names — `getSharedPluginData`/`setSharedPluginData` (the `*PluginData` variants are unsupported under `use_figma`). The builder owns this; the contract:

- **Render into a pass container, not bare onto the page.** Call `UC.ensurePassContainer(col, { passKey: "critique", runLabel })` and use the returned `container` as the card parent. It **adopts** a designer `Critique · NN` drop-zone when one exists (never tagging the zone itself `managed` — it's the designer's), otherwise creates a tagged `UX Critique · <runLabel>` frame under the artboard. Either way every card for the pass lives under **one** parent.
- **Tag every node you create** with `UC.tagManaged(node, { passKey, artboardId: col.artboard.id, role })` (`role` = `container | brief | card | overall`). This tag is the only thing cleanup keys on.
- **Rerun = replace in place only with authority.** `ensurePassContainer` with `onExisting: "replace"` clears only the **managed** children of that pass and re-renders. Use it when the request explicitly says refresh/update/replace. Otherwise show the `previewClear` count and wait for confirmation, or use `onExisting: "version"` when the user asks to keep history. Untagged designer content in an adopted zone is never touched.
- **Flow-level cards go in their own tagged containers too (`ensureFlowContainer`).** The Brief (above the row) and the synthesis pair (below it) aren't under any one artboard, so put each in a flow container keyed by a synthetic id: `UC.ensureFlowContainer({ passKey, runLabel, key: "flow-brief", layout: "VERTICAL", width, x })` and `UC.ensureFlowContainer({ passKey, runLabel, key: "flow-synthesis", layout: "HORIZONTAL", x })`. Build the Brief / the two synthesis cards into the returned `container` (tag each `role: "brief" | "flowcontext" | "overall"`). Position is applied every call — for the above-row Brief, set `container.y` after build (build-then-measure). Now **every** card — per-screen and flow-level — lives in a tagged container, so a rerun's per-container `replace` refreshes the whole flow with no duplication. `cleanupPass` becomes the explicit "clear everything" affordance, not a required rerun step.
- **Preview before a replace.** Source the count from `const willRemove = UC.previewClear(container, { passKey })`. If refresh/replace was explicit, announce and proceed. Otherwise report the count and wait for confirmation.
- **Cleanup is on request only.** There is no automatic deletion. When the user says "clear this critique" / "remove the cards," call `UC.cleanupPass(figma.currentPage, { passKey })` — it removes only `managed` nodes (skill containers whole; managed cards inside an adopted zone individually) and **leaves the designer zone and any untagged content intact**.

**Deletion-safety invariants (enforced in `figma-cards.js`, never bypass):**
1. Delete a node only if it is `managed` (`UC.isManaged(node)` / `UC.readTag(node)`); never by name match, never an untagged node.
2. Never delete an adopted designer drop-zone — only its managed children.
3. Always have a dry-run count (`UC.previewClear`) available to announce before mutating.

## Prerequisites and connection check (Desktop Bridge path only)

When the chosen path is the **Desktop Bridge** specifically:
- Figma MCP connection must be active (`figma_get_status`)
- Desktop Bridge plugin must be running in the target file (green icon in Figma Desktop)
- If not connected, fall back per "Write path" above — prefer `use_figma` if connected — *before* telling the user to open the Bridge.

## Process (end-to-end)

**Use the bundled builder for all card creation — paste the LEAN copy on the `use_figma` path.** Two files, identical behavior: `scripts/figma-cards.js` is the fully-commented maintainer source; `scripts/figma-cards.lean.js` is the generated, comment-stripped paste target. Read the lean file relative to the installed skill and paste it at the top of every write call. Fresh sandboxes do not retain functions, so paste it every time. It declares a local `UC` with the same surface as the source and works with Plugin-API execution paths such as `use_figma` or `figma_execute`. End each call with `return { createdNodeIds: [...] }`. Maintainers edit the source and regenerate with `node _tools/build-lean-cards.js`.

> **The binding constraint is `use_figma`'s ~50 KB `code` byte cap**, not an op count. (figma-use's "≤10 logical operations per call" is *advisory* bug-avoidance guidance, routinely exceeded — a single call here creates dozens of nodes fine when the order-of-operations recipe is correct.) The **full** builder (~47 KB) leaves almost no room for card prose; the **lean** builder (~29 KB) fits alongside roughly a 3-screen flow's worth of cards (~17 KB) in one call. If a very large flow still won't fit, **split across calls** — re-paste the lean builder each time and build a batch per call. **Don't hand-roll a builder** — that reintroduces the traps in *Critical render traps* below; the lean copy exists precisely so you never have to.

> **Pass card specs as native JS object literals at the call site** (as in the worked example below) — `UC.buildIssueCard({ issueId: "Issue-01", hook: "…", … }, …)`. Do **NOT** serialize the critique to a JSON string and `JSON.parse(\`…\`)` it inside the sandbox: a template literal eats the JSON's `\"` escapes and silently corrupts the prose. If you genuinely must transport a large JSON blob, base64-encode it and `JSON.parse(atob(b64))` in the sandbox (base64 is escape-safe). The object-literal path is the default and needs none of this.

1. **Connect:** `figma_get_status` to verify connection; `figma_navigate` if switching files. (Under `use_figma`, read structure with `get_metadata` / `get_design_context`.)
2. **Discover:** prefer **`UC.preScanLayout()`** — it lists artboards in one call and returns `{ columns }`. Two organizational patterns it handles:
   - **Section-organized files** (designer used `SECTION` containers, e.g. variant columns "Direction A", "Direction B"): each top-level `SECTION` is the unit of layout — use its bounding box as the artboard, don't screenshot its children individually.
   - **Loose-frame files** (top-level FRAMEs): real screens are height > 400px, width ≥ 320px, excluding auto-named scaffolding (`Frame 1197134265`).
   Both coexist — Sections take precedence at any `x`; loose frames at other columns still get critiqued.
3. **Screenshot (scale-aware + retry):** `figma_take_screenshot` per artboard. Scale by width (from the `preScanLayout` output):

   | Artboard width | Initial scale | Reason |
   |---|---|---|
   | > 8000 px | `0.5` | Ultra-wide flows / full Sections. Higher OOMs Claude's vision tokens. |
   | > 4000 px | `1.0` | Wide flows (e.g. 5-screen journey). |
   | > 2000 px | `1.5` | Medium-large screens. |
   | 500–2000 px | `2.0` | Single mobile/web — preserves crispness. |
   | ≤ 500 px | `3.0` | **Legibility floor** for narrow mobile screens. Aim for an export ≥ ~1100px wide — the critique hinges on reading sub-clause copy (a buried trust clause, a fine-print price line); a 375px screen at 2× (≈750px) is too soft to judge that. Don't act on a blurry read. |

   This is a floor for legibility, not just a ceiling against OOM — both ends matter. **Retry-with-degradation:** on error/empty, retry at half scale, then a quarter. Cap 3 attempts. **Graceful failure:** if all 3 fail, do NOT drop the artboard — critique from the frame's text content (walk children for `TEXT` nodes) and emit the card with a `⚠ Screenshot unavailable — critique generated from frame text only` eyebrow.
4. **Critique:** run the full critique workflow (Steps 0–6) per screen. In Flow Mode, follow the two-pass structure.
5. **Pre-load fonts (once, up front — not per card):** `UC.preLoadFonts()` covers the set: Inter Bold/Regular/Medium + JetBrains Mono Regular (mono signals "rigorous database-row" for `UX-NNN` IDs). If `JetBrains Mono` is unavailable it falls back `SF Mono` → `Geist Mono` → `Roboto Mono` → `Menlo`. Verify exact style names via `listAvailableFontsAsync` (`"Semi Bold"`, not `"SemiBold"`).
6. **Pre-scan + pick the render parent:** each `preScanLayout` column has `{ artboard, dropZone, cardParent, cardX, cardStartY }`. Get the parent to render into with **`UC.ensurePassContainer(col, { passKey: "critique", runLabel })`** — it adopts a designer `Critique · NN` drop-zone or creates a tagged `UX Critique · <runLabel>` container under the artboard. On rerun it **replaces** the prior pass by default; announce first via `UC.previewClear`. See **Idempotency & cleanup**.
7. **Render the cards into the container, tag each.** Cards built into the auto-layout container **auto-stack** — no per-card `y` math (build-then-measure only applies to absolutely-placed flow-level cards; see *Critical render traps*). Single-screen Overall cards pass `scopeLabel` so they aren't mislabeled `FLOW`:

   ```javascript
   // (script pasted above this line)
   await UC.preLoadFonts();
   const scan = UC.preScanLayout(figma.currentPage);
   const col = scan.columns[0];                  // one column per artboard
   const passKey  = "critique";
   const runLabel = "2026-06-19 Quick Scan";      // a stable label you pass in

   // ── IDEMPOTENCY: render INTO a pass container, never bare onto the page ──
   // ensurePassContainer adopts a designer "Critique · NN" drop-zone if present,
   // else creates a tagged "UX Critique · <runLabel>" frame under the artboard.
   // onExisting:"replace" (default) clears only THIS skill's prior cards;
   // untagged designer content is left untouched. Announce before replacing:
   if (col.dropZone) {
     const willRemove = UC.previewClear(col.dropZone, { passKey });
     // if willRemove.length, say in chat FIRST: "Refreshing the previous
     // critique under <screen> — replacing N cards I added (your zone stays)."
   }
   const { container } = UC.ensurePassContainer(col, { passKey, runLabel, onExisting: "replace" });
   // container is a vertical auto-layout sized to the artboard — children STACK
   // automatically (itemSpacing), so no per-card y math is needed here.

   // ── Build each card INTO `container`, then TAG it (role drives cleanup) ──
   const tag = (node, role) => UC.tagManaged(node, { passKey, artboardId: col.artboard.id, role, runLabel });

   const brief = UC.buildBriefCard(briefObject, { width: col.artboard.width, parent: container });
   tag(brief, "brief");

   const issue1 = UC.buildIssueCard({
     issueId: "Issue-01", severity: "STRUCTURAL", confidence: "Act on it",
     kbId: "UX-074", kbTitle: "Visual Hierarchy — primary task should be the visual climax",
     title: "The chart steals the headline's job",
     pullQuote: "Fix: demote the chart, promote the headline.",
     firstImpressions: "...", visualDesign: "...",
     interfaceDesign: ["bullet 1", "bullet 2"], userContext: "...",
     whyItMatters: "...", fix: ["fix bullet 1", "fix bullet 2"],
     // KB hyperlink uses UC.KB_VIEWER_BASE automatically.
   }, 0, 0, col.artboard.width, container);   // x/y ignored inside auto-layout
   tag(issue1.card, "card");

   // Single-screen Overall card: pass scopeLabel so it isn't mislabeled "FLOW"
   const overall = UC.buildOverallAssessmentCard({
     scopeLabel: "QUICK SCAN",
     overall: "Mixed — dominant risk: ...", stakes: "...",
     severityTally: "1 structural · 1 behavioral · 0 visual",
     topOpportunities: ["1. ...", "2. ..."],
     validator: "3 IDs resolved · support unaudited (quick scan — entries not read)",
     skeptic: "3 kept · 0 downgraded · 0 dropped",
   }, 0, 0, col.artboard.width, container);
   tag(overall.card, "overall");

   // ── Verify (absolute bounds → nested drop-zone cards are checked) ──
   const createdIds = [brief.id, issue1.card.id, overall.card.id /*...*/];
   const overlaps = await UC.verifyNoOverlap(createdIds);
   return { overlaps, createdIds };
   ```

   - **Brief card:** width = `col.artboard.width` (not a fixed 375). In **Flow Mode** the Brief instead spans the full flow x-range above the row (`x = firstArtboard.x`, width = `lastArtboard.x + lastArtboard.width - firstArtboard.x`, `y` set after build via `UC.placeAbove`) — don't tuck a flow Brief into one column. If `--no-brief` was used, skip the Brief card and prepend a one-line warning to the first issue card: `⚠ Brief skipped — KB citations may not match this screen's job-to-be-done.`
   - **Flow Mode** uses this pattern per screen (one `ensurePassContainer` per column). For the flow-level cards, use **`UC.ensureFlowContainer`** — one container for the Brief (`key: "flow-brief"`, above the row) and one for the synthesis pair (`key: "flow-synthesis"`, below it). Build into each returned `container`, tag each card (`role: "brief" | "flowcontext" | "overall"`), and set the above-row Brief container's `y` after build (build-then-measure). This keeps flow-level cards rerun-safe by the same per-container replace as per-screen — see **Idempotency & cleanup**.
8. **Verify:** run the overlap-check loop (see **After creating cards** below). Don't declare the critique complete until it passes.

**Cleanup (on request only):** when the user says "clear this critique," call `UC.cleanupPass(figma.currentPage, { passKey })` — removes only `managed` nodes; the designer zone and untagged content stay.

**The card design contract lives in [`references/figma-card-styling.md`](./figma-card-styling.md)** — read it once to know what the cards should look like, then trust the script. `figma-cards.js` is the rendering source of truth.

## Critical render traps (must not violate)

The handful that break a render most often. **`scripts/figma-cards.js` already handles all of these** — they bite when you hand-touch the Plugin API. Full long-tail table → **[`references/figma-failure-modes.md`](./figma-failure-modes.md)** (read once per session before card creation if you're not using the bundled builder).

- **Don't hand-roll a builder** — use `figma-cards.js`. Hand-rolling reintroduces the two traps below.
- **Card collapses to ~padding height (10px tall):** `resize()` ran after `primaryAxisSizingMode="AUTO"` and flipped it back to FIXED. Order: `layoutMode` → `resize(w, seed)` → `primaryAxisSizingMode="AUTO"` → `counterAxisSizingMode="FIXED"`.
- **Body text wraps to 0 width (giant tall column):** give wrapping text an explicit width — `textAutoResize="NONE"` → `resize(W)` → `"HEIGHT"` — don't rely on `FILL` against an unresolved parent width.
- **Build-then-measure:** for absolutely-placed cards, don't read `card.height` in the same run that built it; build all, then read heights in a second pass. (Cards inside an auto-layout pass container auto-stack — no height math.)
- **Fonts before text · colors 0..1 · await everything:** `await figma.loadFontAsync(...)` for every style before any `characters =`; channels are `0..1` not 0–255; `await` every Promise; switch pages with `await figma.setCurrentPageAsync(page)`.
- **Don't drop to free canvas when a drop-zone exists** — render into `UC.ensurePassContainer(col, …)` (see Idempotency & cleanup).

## Card styling

The full pixel-level design contract — card anatomy, severity colors, typography, dividers, the diagnosis+fix inner surface, minor-card compression — lives in **[`references/figma-card-styling.md`](./figma-card-styling.md)**. Read it once to learn the card. **`scripts/figma-cards.js` is the rendering source of truth**: the builder owns the tokens, so you never restate hex/px at call sites. Cards render the canonical issue object (`references/finding-schema.md`); styling never redefines the field set.

## Multiple issues per artboard

In broad mode, create up to 5 cards per artboard. In flow mode, create 1-2 critique cards OR 1 "What's Working" card per artboard. Render them all into the artboard's pass container (`UC.ensurePassContainer`, see Idempotency & cleanup) — it's a vertical auto-layout, so cards stack with consistent spacing automatically and you don't position them by hand. Only absolutely-placed flow-level cards (Brief above the row, synthesis pair below) need the second-pass height read.

## After creating cards — OVERLAP CHECK + VERIFICATION (mandatory, run as a loop)

Card overlap is the #1 reliability issue. Run this verification loop after ALL cards are created. Do not skip it. Do not declare complete until it passes.

**Step 0 (recommended): Lint the FIRST card before creating the rest**

After the first card is created (and only the first), run `figma_lint_design` on its `nodeId`. The lint catches HUG/FILL mistakes, missing-text-style warnings, and unbound colors *on one card* before the same defect replicates across 10. If lint flags anything, fix the issue in the card-creation logic and recreate the first card before continuing. Skip this step only if running against ≤3 cards total — for any larger batch, the upfront lint cost is much smaller than fixing 10 broken cards.

**Step 1: Overlap detection (run this FIRST after all cards created)**

```javascript
// OVERLAP DETECTION — run after all cards are created.
// Pass the IDs you just created; cards may be nested inside Critique drop-zones.
const overlaps = await UC.verifyNoOverlap(createdCardIds, figma.currentPage);
return { totalCards: createdCardIds.length, overlapCount: overlaps.length, overlaps };
```

**Step 2: Fix overlaps (repeat until overlapCount === 0)**

If overlaps are found:
- For card-element overlaps: move the card below the element's bottom + 40px
- For card-card overlaps: stack the lower card below the upper card's bottom + 16px
- **Re-run the overlap detection after every fix pass.** Fixing one overlap can create another.
- **Maximum 3 fix passes.** If overlaps persist after 3 passes, log the remaining overlaps and flag to the user.

**Step 3: Count + placement check**

1. **Count check:** Every artboard column must have at least one card (critique or solid).
2. **Placement check:** Every card's x-position must match an artboard's x-position.
3. **Screenshot:** Take a full-page screenshot to visually confirm.

```javascript
// Count + placement verification — uses created IDs and absolute bounds, so
// nested drop-zone cards count.
const scan = UC.preScanLayout(figma.currentPage);
const cards = (await Promise.all(createdCardIds.map(id => figma.getNodeByIdAsync(id)))).filter(Boolean);
const cardXs = cards.map(c => UC.absoluteBounds(c).x);
// Every artboard column should carry a card (critique, "What's Working", or a
// META acknowledgment). If you later teach preScanLayout to mark skippable
// columns, gate this on that flag.
const missingXs = scan.columns
  .map(col => UC.absoluteBounds(col.artboard).x)
  .filter(ax => !cardXs.some(cx => Math.abs(cx - ax) < 5));
return { cardCount: cards.length, missingXs };
```

**Never declare the critique complete until: overlapCount === 0 AND all columns have cards.**
