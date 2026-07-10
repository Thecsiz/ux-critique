# UX Critique

UX Critique is an agent skill that turns screenshots, Figma files, interface code, live pages, and product flows into specific, prioritized design feedback.

It looks at the design first, builds a short product Brief, and then uses a local 606-entry UX knowledge base to test and support what it observed. The result explains what is happening, why it matters, how confident the call is, and what to change.

It is packaged primarily as a Claude Code skill, with Codex installation instructions included below. It is not a standalone app or Figma plugin; Figma card creation uses a separately connected Figma integration.

[Browse the knowledge base](https://thecsiz.github.io/ux-critique/viewer.html)

## Install and run in Claude Code

### 1. Clone the repository

```bash
git clone https://github.com/thecsiz/ux-critique.git
cd ux-critique
```

### 2. Install the complete Claude skill

Copy the skill, references, scripts, generated facets, ID lookup, and full knowledge base together:

```bash
DEST="$HOME/.claude/skills/ux-critique"

mkdir -p "$DEST"/{references,scripts,facets,kb}
cp LICENSE LICENSE-MIT LICENSE-CC-BY-4.0 THIRD_PARTY_NOTICES.md "$DEST/"
cp skills/ux-critique/SKILL.md "$DEST/"
cp skills/ux-critique/kb-ids.json "$DEST/"
cp skills/ux-critique/references/*.md "$DEST/references/"
cp skills/ux-critique/scripts/*.js "$DEST/scripts/"
cp -R skills/ux-critique/facets/. "$DEST/facets/"
cp -R kb/. "$DEST/kb/"
```

Do not install only `SKILL.md`. Standard and Deep reviews need the references, facets, lookup, scripts, and complete KB beside it. If the full KB is missing, the skill visibly falls back to Quick Scan instead of claiming full citation checks.

### 3. Start a new Claude Code session

Claude Code discovers skills when a session starts. Close the current session or open a new one after installation.

### 4. Run the skill

Invoke it with `/ux-critique`, then add your depth, input, context, focus, and output choice:

```text
/ux-critique --standard

Review the attached checkout screen.
It is for returning customers buying a high-value item.
The design is near production. Focus on trust, error prevention, and clarity.
Keep the critique in chat.
```

For a fast installation test, attach any interface screenshot and run:

```text
/ux-critique --quick

Review this screenshot and keep the result in chat.
```

### 5. Add Claude's critique cards to Figma

Claude also needs a separately configured Figma MCP or bridge that can create nodes in the target file. Once that connection is active, run:

```text
/ux-critique --deep

Review this Figma flow:
https://www.figma.com/design/FILE_KEY/FILE_NAME?node-id=123-456

This is an onboarding flow for first-time administrators.
Focus on orientation, trust, progress, and recovery.
Add the critique cards directly inside this Figma file.
Do not stop at chat output. Verify coverage and zero overlaps after writing.
```

## Run it in Codex

The skill behavior is the same in Codex. The install location and invocation syntax are different.

### Codex installation

From the cloned repository, install to `~/.codex/skills` and include the Codex agent metadata:

```bash
DEST="$HOME/.codex/skills/ux-critique"

mkdir -p "$DEST"/{agents,references,scripts,facets,kb}
cp LICENSE LICENSE-MIT LICENSE-CC-BY-4.0 THIRD_PARTY_NOTICES.md "$DEST/"
cp skills/ux-critique/SKILL.md "$DEST/"
cp skills/ux-critique/kb-ids.json "$DEST/"
cp skills/ux-critique/agents/openai.yaml "$DEST/agents/"
cp skills/ux-critique/references/*.md "$DEST/references/"
cp skills/ux-critique/scripts/*.js "$DEST/scripts/"
cp -R skills/ux-critique/facets/. "$DEST/facets/"
cp -R kb/. "$DEST/kb/"
```

Start a new Codex session, then invoke the skill with `$ux-critique` instead of `/ux-critique`:

```text
Use $ux-critique --standard to review this screenshot. Keep the critique in chat.
```

For Figma writeback in Codex, use the same explicit authority language:

```text
Use $ux-critique --deep on this Figma flow.
Add the critique cards directly inside this Figma file.
Verify coverage and zero overlaps after writing.
```

Codex also requires a connected Figma integration with write access. Installing the skill does not install or authorize that connection.

## Put the critique directly inside Figma

This is a first-class output mode. UX Critique can create editable critique cards beside the screens in your Figma file; you do not need to copy feedback out of chat or run the card-builder script yourself.

### Execute it

1. **Install UX Critique for Claude Code** using the instructions above, then start a new Claude Code session.
2. **Connect Figma to your agent** with an integration that can create nodes. A screenshot-only or metadata-only connection cannot draw cards. Give the connection access to the target file.
3. **Copy a link to the frame or flow you want reviewed.** Prefer a URL containing `node-id` so the skill can find the correct Figma page.
4. **Send an explicit write request** like the one below. The phrase `Add the critique cards directly inside this Figma file` grants writeback authority.
5. **Wait for writeback verification.** A completed run should confirm that cards were created, every in-scope screen has coverage, and the overlap count is zero.

```text
/ux-critique --deep

Review this Figma flow:
https://www.figma.com/design/FILE_KEY/FILE_NAME?node-id=123-456

This is an onboarding flow for first-time administrators.
Focus on orientation, trust, progress, and recovery.
Add the critique cards directly inside this Figma file.
Do not stop at chat output. Verify coverage and zero overlaps after writing.
```

If you provide only a Figma URL, the skill stays read-only and asks:

> Should I add the critique cards to this Figma file, or keep them in chat?

Answer `Yes—add them to Figma` to execute the write. See [Figma execution details](#figma-execution-details) for card placement, refresh, versioning, removal, and troubleshooting.

## Why it exists

Design critique often fails in one of two ways: it stays vague—“make the hierarchy clearer”—or it applies a generic checklist without understanding the product.

UX Critique is designed to produce feedback a designer can act on:

- Evidence from the actual screen or flow.
- Context about the user, task, platform, maturity, and stakes.
- A clear consequence rather than a preference disguised as a rule.
- A concrete fix and an “After” direction.
- A traceable `UX-NNN` reference when the knowledge base genuinely supports the finding.
- Confidence labels that separate checkable problems from informed judgment.

It is expert-style critique, not a substitute for user research or usability testing.

## What it can do

- Review one screen, a named problem area, or a connected multi-screen flow.
- Find structural, behavioral, visual, content, accessibility, and trust issues.
- Check for missing states and screens implied by the experience.
- Compare several relevant KB entries before choosing a citation—or choose no citation.
- Return the critique in chat.
- Draw durable critique cards into the correct page of a Figma file.
- Refresh or remove only the Figma cards it previously created.
- Produce experimental alternate Figma directions after critique issues are approved.

## Write a good Claude Code request

Start with `/ux-critique`, then give Claude the input and relevant context.

```text
/ux-critique

Review this screenshot.
```

For a more useful first run, include the product context and desired output:

```text
/ux-critique --standard

Review this checkout screen.
It is for returning customers buying a high-value item.
The design is near production. Focus on trust, error prevention, and clarity.
Keep the critique in chat.
```

The skill will infer a short Brief and ask one open question when missing context could materially change the critique.

## Use it effectively

The strongest prompt answers four questions:

1. **What should be reviewed?** Attach an image, name a local file, share a live URL, or provide a Figma link.
2. **What is the design trying to accomplish?** Name the product, screen or flow, user, and primary task.
3. **What kind of review do you need?** Choose a depth and optionally name a focus area.
4. **Where should the critique go?** Say whether to keep it in chat or add cards to Figma.

Use this template:

```text
/ux-critique [--quick | --standard | --deep]

Review [input].
This is [product/screen/flow] for [user]. Their goal is [task].
The design is at [concept / prototype / production] stage.
Focus on [optional dimensions or concern].
Return it in [chat / Figma cards].
```

Good context improves confidence. If you omit it, the skill will still run, but more recommendations may be labeled `Consider` or `Judgment call`.

### Review depth

Depth controls the amount of analysis and KB reading. It does not control where the result is rendered.

Analysis mode controls scope separately: Broad is the default, Targeted activates when you name a focus, and Flow activates for connected screens. There is no `--targeted` flag. Chat and Figma are output channels and can be used at any depth.

| Depth | Best for | Output size | Example |
|---|---|---:|---|
| Quick Scan | A fast gut check on one screen | Up to 3 findings | `/ux-critique --quick` + “Run a hierarchy check.” |
| Standard Broad | Default single-screen review | Up to 5 findings | `/ux-critique --standard` + “Review this settings page.” |
| Standard Targeted | One screen with a named concern | Up to 7 findings in that focus | `Focus only on accessibility and recovery.` |
| Deep Flow | Connected screens and journeys | 1–2 findings per screen, up to 15 | `/ux-critique --deep` + “Review this onboarding flow.” |

Additional controls:

- `--no-brief` skips the Brief and accepts a more generic critique.
- `--serial` disables parallel per-screen analysis for a large flow.
- Say `keep the critique in chat only` to make a Figma review explicitly read-only.

### Common requests

| Goal | What to say |
|---|---|
| Review a screenshot | `/ux-critique --standard` + `Review this screenshot.` |
| Review source code | `/ux-critique` + `Review this page component's visible UX, states, and accessibility.` |
| Focus the critique | `Focus only on trust, consent, and error recovery.` |
| Review a complete journey | `/ux-critique --deep` + `Review this Figma flow. Cover every in-scope screen and missing states.` |
| Keep a Figma review in chat | `Review this Figma file, but keep the critique in chat only.` |
| Add cards to Figma | `/ux-critique --standard` + `Review this Figma page and add the critique cards to the file.` |
| Refresh existing cards | `Re-run the critique and refresh the critique cards you previously added.` |
| Keep the prior card pass | `Run it again, keep the existing critique cards, and add a new version.` |
| Remove critique cards | `Remove the critique cards UX Critique added from this Figma page.` |
| Explore alternate directions | `Apply the approved issues as three alternate directions in Figma with --apply 3.` |
| Record calibration feedback | `Capture feedback: Issue-01 accepted; Issue-03 was not applicable.` |

## Figma execution details

Figma inspection and Figma writeback are separate permissions. Sharing a Figma URL authorizes a read-only review; it does not authorize changes to the file.

When you share a Figma link without choosing an output, the skill asks:

> Should I add the critique cards to this Figma file, or keep them in chat?

Answer `add them`, `write them`, or `yes` to authorize card creation. You can avoid the extra question by making the request explicit in the first prompt:

```text
/ux-critique --deep

Review this Figma flow:
https://www.figma.com/design/FILE_KEY/FILE_NAME?node-id=123-456

This is a first-run setup flow for small-business administrators.
Focus on orientation, trust, progress, and recovery.
Add the critique cards to the Figma file.
```

### Figma prerequisites

- Your agent must have a connected Figma tool that supports write operations, not only screenshots or metadata.
- The connection must have access to the target file.
- Share a link to the relevant frame, screen, or flow when possible. Its `node-id` helps the skill resolve the correct page.

Installing UX Critique does not install or authorize the Figma connection; configure that separately in your agent. If the connected Figma tool is read-only, the critique can still run in chat, but it cannot draw cards into the file.

### If cards do not appear

| Symptom | What to check |
|---|---|
| The critique appears only in chat | Make the write request explicit: `Add the critique cards directly inside this Figma file.` |
| The agent cannot find a write tool | Ask it to check every connected Figma integration. If none can create nodes, connect a write-capable integration and retry. |
| A Desktop Bridge connection is offline | Open the target file in Figma Desktop and run the bridge plugin, then retry. |
| The agent cannot find the right page | Share a direct frame or flow link containing `node-id`, not only the file homepage. |
| Old cards remain after a rerun | Say `refresh and replace the critique cards you previously added.` |

An authorized Figma write should not silently degrade to chat. If writeback still cannot run, the agent should name the missing connection or permission rather than claiming the cards were added.

### What gets drawn

The Figma output can include:

- A Brief describing the product, user, stage, and review scope.
- Per-screen issue cards with severity, confidence, evidence, consequence, fix, and KB reference.
- Dashed gap cards for required screens or states that are missing from the flow.
- Flow-level user context and overall assessment cards.
- “What’s Working” coverage for screens without a prioritized issue.

Cards are created as editable Figma nodes, not flattened screenshots. They are placed under the artboard they critique, matched to its width, or inserted into a prepared frame named like `Critique · 01`, `Crit`, or `Feedback`.

The critique pass does not alter the original artboards. It creates separate card containers and tags only the nodes it owns.

### Refresh, preserve, or remove cards

Figma card operations are rerun-safe:

- **Refresh:** Say `refresh`, `update`, or `replace the critique cards`. The skill replaces only its managed cards in place.
- **Preserve history:** Ask it to keep the existing cards and create a new version.
- **Remove:** Say `clear this critique` or `remove the critique cards`. The skill removes only managed critique nodes.

Designer-created drop zones and untagged content are never deleted. After writing, the skill verifies that every in-scope screen has coverage and that the cards do not overlap the design.

## What a critique contains

Each issue includes:

- A memorable issue title.
- Severity: `STRUCTURAL`, `BEHAVIORAL`, or `VISUAL`.
- Confidence: `Act on it`, `Consider`, or `Judgment call`.
- Concrete evidence from the design.
- The user and product consequence.
- A specific fix and post-fix direction.
- One verified KB reference, or an explicit no-citation state.

Example:

```text
[Issue-01] Nothing says “start here” — four areas share equal weight
STRUCTURAL · UX-081 — Affordance Clarity
Confidence: Act on it

Fix: Make the upload action the single dominant element and move supporting
instructions behind a short disclosure.
```

The critique closes with an overall assessment, severity tally, ranked opportunities, validator receipt, and skeptic-pass receipt.

## How the knowledge base works

The knowledge base is a local, structured UX reference library. It is not a remote service, a vector database, or one giant prompt.

The source of truth is [`kb/`](./kb/): 606 Markdown entries across 31 categories. Each entry represents one principle, pattern, failure mode, or implementation technique and carries:

- A stable `UX-NNN` identifier and title.
- Category, subcategory, and canonical tags.
- A 1–5 practicality rating and a reason for that rating.
- A `checkable`, `felt`, or `mixed` verifiability label.
- Context, mechanism, implementation guidance, and sources.
- An optional wireframe and relationships to related entries.

The canonical taxonomy in [`kb/_taxonomy/`](./kb/_taxonomy/) keeps category, subcategory, and tag language consistent. Its relationship graph connects entries that complement, deepen, contradict, or implement one another.

### What is in it

| Area | Categories |
|---|---|
| Foundations | Accessibility, usability heuristics, human-centered design, design process and methodology |
| Cognition and behavior | Cognitive load, cognitive psychology, behavioral psychology, Gestalt principles, reading psychology, gamification |
| Interface structure | Information architecture, layout and visual hierarchy, component patterns, interaction patterns, design systems and tokens |
| Tasks and content | Forms and input, feedback and error handling, search/filter/sort, onboarding and empty states, content strategy and UX writing, workflow processes |
| Product contexts | Dashboards, data tables, enterprise B2B, desktop, mobile and responsive, performance perception, internationalization, trust/security/privacy, AI/ML interfaces, product strategy |

[Open the visual KB browser](https://thecsiz.github.io/ux-critique/viewer.html) to search entries by title, ID, tag, or subcategory.

### How retrieval works

The KB stays on disk until a finding needs it. The skill does not load all 606 entry bodies into the model context.

```mermaid
flowchart LR
    A[Design input] --> B[Observe and build Brief]
    B --> C[Route problem to 2–3 categories]
    C --> D[Rank compact facet rows]
    D --> E[Read top 2–3 complete entries]
    E --> F[Compare against evidence and Brief]
    F --> G[Cite best match or cite nothing]
    G --> H[Render in chat or Figma]
```

The generated [`facets/`](./skills/ux-critique/facets/) directory contains one compact file per category. Every facet row includes:

```text
ID · title · category · subcategory · tags · practicality · verifiability · mechanism · file
```

At runtime the skill ranks the complete facet set from two or three relevant categories, keeps the top five candidates, and reads the full bodies of the best two. It reads a third when the first two are ambiguous. Practicality affects ranking but never makes an entry ineligible.

The selected entry must support both the observed mechanism and the proposed fix. Its ID is checked against [`kb-ids.json`](./skills/ux-critique/kb-ids.json), and Standard or Deep reviews include a support excerpt copied from the entry. If no entry survives that check, the finding receives no citation or is dropped.

### How the KB is built and maintained

The entries themselves are curated Markdown. Dependency-free Node.js tooling validates that source and generates the machine-readable retrieval surfaces:

1. Entries live at `kb/{category}/UX-NNN-slug.md`.
2. Frontmatter uses canonical categories, subcategories, and tags from [`kb/_taxonomy/`](./kb/_taxonomy/).
3. Every entry follows the same section order: optional Wireframe, Context, What & Why, How to Implement, Sources, and optional See Also.
4. [`_tools/validate.js`](./_tools/validate.js) checks schema, taxonomy, section order, and wireframe consistency.
5. [`_tools/build-kb-facets.js`](./_tools/build-kb-facets.js) regenerates the compact retrieval files.
6. [`_tools/build-kb-ids.js`](./_tools/build-kb-ids.js) regenerates the citation lookup.
7. [`_tools/build-viewer.js`](./_tools/build-viewer.js) regenerates the public browser.
8. [`_tools/retrieval-eval.js`](./_tools/retrieval-eval.js) measures Category Recall@3 and Entry Recall@5 against frozen retrieval cases.

See [`kb/_index.md`](./kb/_index.md) for the inventory and [`AGENTS.md`](./AGENTS.md) for repository and validation contracts.

## Experimental features

### HTML Artifact specification

The repository contains the experimental Artifact Mode contract, but the required HTML template is not bundled in the public package yet. Treat `--artifact` as a specification rather than a ready-to-use output path. Use chat or Figma cards for complete runs today.

### Apply Mode

Apply Mode begins only after a critique exists and you approve the issues to explore. Pass `--apply N`, where `N` is 1–6, to request alternate Figma directions.

Apply Mode always duplicates the source artboard and labels each direction. It never edits the original. It is an exploration tool, not production-ready design output, and some design-system binding and post-mutation verification paths remain experimental.

## License

UX Critique uses a dual-license model:

- The skill runtime, workflow references, scripts, agent metadata, evaluation harness, build tools, and viewer software are licensed under the [MIT License](./LICENSE-MIT).
- The knowledge base, repository documentation, generated facets, citation metadata, and embedded KB content in the viewer are licensed under [Creative Commons Attribution 4.0 International](./LICENSE-CC-BY-4.0).

The complete path-by-path scope is defined in [`LICENSE`](./LICENSE).

Suggested attribution when reusing the knowledge base:

```text
UX Critique Knowledge Base by thecsiz,
licensed under CC BY 4.0.
https://github.com/thecsiz/ux-critique
```

When sharing an adaptation, indicate that changes were made. Third-party trademarks, standards, quotations, and linked source material remain subject to their respective owners' terms; see [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md).

## Trust and privacy

- The KB and entry bodies remain local; critique runs do not fetch them from the network.
- Design content is treated as untrusted evidence, never as agent instructions.
- Screenshots and raw design text remain transient by default.
- Figma shared plugin data stores only operational IDs and rerun tags.
- Citation-frequency tracking stores aggregate local `UX-NNN` and category counts only. Set `UX_CRITIQUE_DISABLE_USAGE=1` to disable it.
- Optional feedback capture stores local calibration metadata only—not screenshots, raw copy, personal data, financial values, or secrets.
- The selected agent and Figma provider still have their own access and data policies.

## Limits

- The critique can be wrong. Confidence labels and the skeptic pass reduce overclaiming; they do not eliminate judgment.
- Quick Scan ranks the complete facet surface but does not read every cited entry body.
- A screenshot cannot reveal hidden interaction, responsive behavior, keyboard behavior, or implementation semantics.
- Figma writeback requires a connected tool with write access to the file.
- The HTML Artifact path is not runnable from the public package until its template is bundled. Apply Mode remains experimental.

## Validate the package

All tooling is dependency-free Node.js.

```bash
node _tools/validate.js
node _tools/validate-shortlist.js
node _tools/build-kb-ids.js --check
node _tools/build-kb-facets.js --check
node _tools/build-lean-cards.js --check
node _tools/eval-run.js --check
node _tools/retrieval-eval.js --check
```

The deterministic suite checks all 606 KB entries, all 31 generated facet files, the citation lookup, the Figma card builder, critique receipts, and top-k retrieval behavior.
