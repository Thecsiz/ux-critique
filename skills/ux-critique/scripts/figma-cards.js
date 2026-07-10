/*
 * figma-cards.js — UX Critique v4.4 (tool-agnostic card builders; maintainer source — paste scripts/figma-cards.lean.js on the use_figma path)
 *
 * Bundled card builders for Figma Output Mode + Apply Mode.
 *
 * TOOL-AGNOSTIC — pure Figma Plugin API. Runs under ANY host that exposes the
 * `figma` global: the official Figma MCP `use_figma` tool (figma-remote-mcp /
 * figma-desktop) OR the Desktop Bridge `figma_execute`. The skill probes for
 * whichever write path is connected (see figma-output-mode.md → "Write path");
 * this builder does not care which one calls it.
 *
 * HOW TO USE:
 *   1. Read this file, paste its full contents at the TOP of one write call.
 *      It declares a local `const UC` with all helpers — no globals, no
 *      figma.notify() / figma.closePlugin() (both unsupported under use_figma).
 *   2. In the SAME call, after the pasted script, invoke helpers:
 *        await UC.preLoadFonts();                 // resilient: probes fonts, falls back
 *        const { columns } = UC.preScanLayout();  // per-artboard placement columns
 *        const col = columns[0];
 *        const c  = UC.buildIssueCard(spec, col.cardX, col.cardStartY, col.artboard.width, col.cardParent);
 *        const ok = await UC.verifyNoOverlap(createdCardIds);
 *   3. PLACEMENT CONTRACT: write to the page that CONTAINS the critiqued
 *      artboards (`await figma.setCurrentPageAsync(designPage)`), and place each
 *      card UNDER its artboard sized to THAT artboard's width. If a prepared
 *      Critique drop-zone exists, use it as `col.cardParent`; otherwise place
 *      on the page. Never use a fixed/side-column width.
 *   4. Under `use_figma`: END the call with `return { createdNodeIds: [...] }` —
 *      `return` is the only output channel (returning ids also works under
 *      figma_execute). Do NOT wrap the body in an async IIFE; the host wraps it.
 *   5. Fresh sandbox each call — re-paste this script; don't stash `UC` on
 *      `globalThis` expecting reuse (see SKILL.md failure-modes).
 *
 * WHY THIS EXISTS:
 *   Sessions repeatedly hit the same auto-layout / text-wrap order-of-ops
 *   bugs. This script encodes the correct sequence once. Every public helper
 *   here is "boring on purpose" — slow, explicit, hard to misuse. Speed is
 *   not the goal; not corrupting the file is.
 *
 * DESIGN INVARIANTS (do not change without updating SKILL.md):
 *   - Fonts loaded once per call via `preLoadFonts()`.
 *   - Every frame is appended to its parent BEFORE any sizing/auto-layout
 *     properties are set on it.
 *   - Every text node follows: textAutoResize=NONE → resize(w, h) →
 *     textAutoResize=HEIGHT → set characters. (See `txt()`.)
 *   - Card layoutMode set BEFORE counterAxisSizingMode = FIXED. Width set
 *     BEFORE either. See `vstack()`.
 *   - Severity / bias / surface colors come from the constant tables below.
 *     Don't pass raw hex into helpers — pass severity/bias names.
 */

const UC = (() => {
  // ───────────── Constants ──────────────────────────────────────────────────

  const COLOR = {
    cream:        rgb(0xFA, 0xF7, 0xF2),  // body surface
    innerCream:   rgb(0xF2, 0xED, 0xE5),  // diagnosis + fix block
    outline:      rgb(0xD9, 0xD4, 0xCC),  // 1px card border
    briefOutline: rgb(0xD9, 0xCF, 0xC1),  // Brief card outline
    near_black:   rgb(0x1A, 0x1A, 0x26),
    body:         rgb(0x33, 0x33, 0x33),
    subtle:       rgb(0x4D, 0x4D, 0x4D),
    label_blue:   rgb(0x4D, 0x59, 0x99),  // section labels
    label_purple: rgb(0x7B, 0x4D, 0x99),  // User Context label
    label_gray:   rgb(0x66, 0x66, 0x66),  // Why It Matters label
    link_blue:    rgb(0x33, 0x59, 0xB3),  // KB ref hyperlink
    kb_subtle:    rgb(0x99, 0x99, 0x99),  // KB entry title above issue title
    fix_green:    rgb(0x00, 0x80, 0x50),
  };

  // Canonical KB viewer base — the ONE source for citation hyperlinks. Callers
  // may override per card via spec.kbViewerBase, but should never hardcode the
  // URL in prose or call sites; reference UC.KB_VIEWER_BASE instead.
  const KB_VIEWER_BASE =
    "https://thecsiz.github.io/ux-critique/viewer.html";

  const SEVERITY = {
    STRUCTURAL: { rule: rgb(0xCC, 0x1A, 0x1A), eyebrow: rgb(0xCC, 0x1A, 0x1A) },
    BEHAVIORAL: { rule: rgb(0xB3, 0x80, 0x00), eyebrow: rgb(0xB3, 0x80, 0x00) },
    VISUAL:     { rule: rgb(0x4D, 0x4D, 0x99), eyebrow: rgb(0x4D, 0x4D, 0x99) },
    SOLID:      { rule: rgb(0x00, 0x80, 0x50), eyebrow: rgb(0x00, 0x80, 0x50) },
    FLOW:       { rule: rgb(0x33, 0x33, 0x33), eyebrow: rgb(0x33, 0x33, 0x33) },
    GAP:        { rule: rgb(0xA6, 0x6A, 0x00), eyebrow: rgb(0xA6, 0x6A, 0x00) },  // dashed amber — "missing", not "wrong" (Step 2.7)
  };

  // Apply Mode bias colors — soft brand-aligned tones, NOT severity red/amber/blue.
  // Bias is a category, not a severity. See SKILL.md "Bias colors read as warning levels".
  const BIAS = {
    Conservative: rgb(0x9A, 0x69, 0x4D),  // warm clay
    Reorganize:   rgb(0xB4, 0x8E, 0x58),  // warm sand
    Reframe:      rgb(0x58, 0x70, 0x8E),  // cool slate-blue
  };

  const FONTS = {
    sans: "Inter",
    mono_primary: "JetBrains Mono",
    mono_fallback: ["SF Mono", "Geist Mono", "Roboto Mono", "Menlo"],
  };

  // Resolved font families/styles — populated by preLoadFonts() with graceful
  // fallbacks so the script never crashes on a file that lacks Inter / a mono.
  let monoFamily = null;
  let sansFamily = FONTS.sans;
  const sansStyleMap = { Regular: "Regular", Medium: "Medium", "Semi Bold": "Semi Bold", Bold: "Bold" };
  // Map a requested sans style to one that is actually loaded for sansFamily.
  function sStyle(style) { return sansStyleMap[style] || style; }

  function rgb(r, g, b) {
    return { r: r / 255, g: g / 255, b: b / 255 };
  }

  function solid(color) {
    return [{ type: "SOLID", color }];
  }

  // ───────────── Font loading ───────────────────────────────────────────────

  async function preLoadFonts() {
    // Index available fonts by family → set of styles. One probe, reused below.
    const available = await figma.listAvailableFontsAsync();
    const byFamily = new Map();
    for (const f of available) {
      if (!byFamily.has(f.fontName.family)) byFamily.set(f.fontName.family, new Set());
      byFamily.get(f.fontName.family).add(f.fontName.style);
    }

    // Sans — prefer Inter; fall back to a present family that has Regular.
    const sansPrefs = [FONTS.sans, "Roboto", "Helvetica Neue", "Arial", "SF Pro Text", "Helvetica"];
    sansFamily =
      sansPrefs.find(fam => byFamily.has(fam) && byFamily.get(fam).has("Regular")) ||
      [...byFamily.keys()].find(fam => byFamily.get(fam).has("Regular")) ||
      FONTS.sans;
    FONTS.sans = sansFamily; // so existing `family: FONTS.sans` call sites resolve correctly
    const styles = byFamily.get(sansFamily) || new Set(["Regular"]);
    const nearest = (s) => {
      if (styles.has(s)) return s;
      if (s === "Semi Bold") return styles.has("Bold") ? "Bold" : (styles.has("Medium") ? "Medium" : "Regular");
      if (s === "Bold")      return styles.has("Semi Bold") ? "Semi Bold" : "Regular";
      if (s === "Medium")    return styles.has("Regular") ? "Regular" : [...styles][0];
      return styles.has("Regular") ? "Regular" : [...styles][0];
    };
    for (const s of ["Regular", "Medium", "Semi Bold", "Bold"]) {
      sansStyleMap[s] = nearest(s);
      await figma.loadFontAsync({ family: sansFamily, style: sansStyleMap[s] });
    }

    // Mono — try primary, fall back through chain, else reuse sans for mono slots.
    const tryOrder = [FONTS.mono_primary, ...FONTS.mono_fallback];
    monoFamily = tryOrder.find(fam => byFamily.has(fam) && byFamily.get(fam).has("Regular")) || null;
    if (monoFamily) {
      await figma.loadFontAsync({ family: monoFamily, style: "Regular" });
    } else {
      monoFamily = sansFamily; // sans Regular already loaded above
    }
    return { sansFamily, monoFamily, sansStyleMap: { ...sansStyleMap } };
  }

  // ───────────── Text + frame primitives ────────────────────────────────────

  /**
   * Create a text node inside `parent` with the correct order-of-operations
   * so it doesn't wrap to 0 width. Returns the text node.
   *
   * The exact sequence required (any deviation produces the
   * column-of-single-characters disaster — see SKILL.md failure-modes):
   *   1. Create text + appendChild
   *   2. Set fontName + fontSize (loaded fonts only)
   *   3. textAutoResize = "NONE"
   *   4. resize(width, height) with the intended max width
   *   5. textAutoResize = "HEIGHT"
   *   6. Set characters last
   */
  function txt(parent, content, opts = {}) {
    const {
      family = sansFamily,
      style = "Regular",
      size = 13,
      color = COLOR.body,
      width,            // required for wrapping; null = single-line hug
      letterSpacing,    // PERCENT (number)
      italic = false,   // currently informational; style controls real italic
    } = opts;

    const t = figma.createText();
    parent.appendChild(t);
    // Resolve sans styles through the fallback map (mono is loaded at Regular only).
    const resolvedStyle = (family === sansFamily) ? sStyle(style) : style;
    t.fontName = { family, style: resolvedStyle };
    t.fontSize = size;
    if (letterSpacing != null) t.letterSpacing = { unit: "PERCENT", value: letterSpacing };
    t.fills = solid(color);

    if (width != null) {
      // Wrapping text — set the width explicitly before turning HEIGHT auto on.
      t.textAutoResize = "NONE";
      t.resize(width, 20);
      t.textAutoResize = "HEIGHT";
    } else {
      // Single-line hug — let it size to content.
      t.textAutoResize = "WIDTH_AND_HEIGHT";
    }
    t.characters = content;
    return t;
  }

  /**
   * Create a vertical auto-layout frame inside `parent` with the right
   * ordering so child widths don't collapse to 0.
   *
   * Order: append → layoutMode → resize to known width → lock counter-axis.
   * Only then is it safe to append text children with width=full.
   */
  function vstack(parent, opts = {}) {
    const {
      width = 375,
      itemSpacing = 12,
      padding = { top: 16, right: 16, bottom: 16, left: 16 },
      fillColor,        // optional — null for no fill
      stroke,           // optional { color, weight, leftWeight? }
      cornerRadius = 0,
      hugVertical = true,
    } = opts;

    const f = figma.createFrame();
    parent.appendChild(f);
    f.layoutMode = "VERTICAL";
    f.resize(width, 100); // any height; will hug if hugVertical
    f.primaryAxisSizingMode = hugVertical ? "AUTO" : "FIXED";
    f.counterAxisSizingMode = "FIXED"; // width is now locked
    f.itemSpacing = itemSpacing;
    f.paddingTop = padding.top;
    f.paddingRight = padding.right;
    f.paddingBottom = padding.bottom;
    f.paddingLeft = padding.left;

    if (fillColor) f.fills = solid(fillColor);
    else f.fills = [];

    if (stroke) {
      f.strokes = solid(stroke.color);
      f.strokeWeight = stroke.weight || 1;
      if (stroke.leftWeight != null) {
        f.strokeTopWeight = stroke.weight || 1;
        f.strokeRightWeight = stroke.weight || 1;
        f.strokeBottomWeight = stroke.weight || 1;
        f.strokeLeftWeight = stroke.leftWeight;
      }
    }
    if (cornerRadius) f.cornerRadius = cornerRadius;

    return f;
  }

  // Inner text width inside a vstack with default 16px padding.
  function innerWidth(outerWidth, leftPad = 16, rightPad = 16) {
    return outerWidth - leftPad - rightPad;
  }

  // ───────────── Brief card (Step 0.5 + Figma Output Mode step 7) ───────────

  /**
   * Build a Brief card.
   *
   * @param brief — the Brief object from Step 0.5:
   *   { mode, screen, surfaceType, audience, platform, stage,
   *     constraints, focus }
   * @param opts — placement:
   *   { x, y, width, parent (defaults to currentPage) }
   *
   * Pass `width` = the critiqued artboard's width (or the drop-zone width — they
   * match) so the Brief lines up with the issue cards under it. The 375 default
   * is a mobile fallback only — never rely on it for desktop artboards.
   * For Broad/Targeted: width = col.artboard.width, y = above issue cards.
   * For Flow Mode: width = full flow x-range, y = firstArtboard.y - cardH - 24
   * (compute y AFTER the card is built — call placeAbove() after).
   */
  function buildBriefCard(brief, opts) {
    const {
      x = 0,
      y = 0,
      width = 375,
      parent = figma.currentPage,
    } = opts || {};

    const card = vstack(parent, {
      width,
      itemSpacing: 8,
      padding: { top: 18, right: 20, bottom: 18, left: 20 },
      fillColor: COLOR.cream,
      stroke: { color: COLOR.briefOutline, weight: 1 },
      cornerRadius: 6,
    });
    card.name = `BRIEF — ${brief.screen ? brief.screen.slice(0, 60) : "session"}`;
    card.x = x;
    card.y = y;

    const w = innerWidth(width, 20, 20);

    // Eyebrow
    txt(card, "BRIEF", {
      family: monoFamily, size: 11, letterSpacing: 6,
      color: COLOR.label_gray,
    });

    // Subtitle (the screen description, sentence-cased)
    if (brief.screen) {
      txt(card, brief.screen, {
        family: FONTS.sans, style: "Bold", size: 16,
        color: COLOR.near_black, width: w,
      });
    }

    // Field rows — inline label + value, label bolded via setRangeFontName
    const rows = [];
    if (brief.mode)        rows.push(["Mode", brief.mode]);
    if (brief.surfaceType) rows.push(["Surface type", brief.surfaceType]);
    if (brief.audience)    rows.push(["Audience", brief.audience]);
    if (brief.platform)    rows.push(["Platform", brief.platform]);
    if (brief.stage)       rows.push(["Stage", brief.stage]);
    if (brief.constraints) rows.push(["Likely constraints", brief.constraints]);

    for (const [label, value] of rows) {
      const t = txt(card, `· ${label}: ${value}`, {
        size: 13, color: COLOR.subtle, width: w,
      });
      // Bold the label portion (after "· ")
      const start = 2;
      const end = 2 + label.length;
      t.setRangeFontName(start, end, { family: sansFamily, style: sStyle("Semi Bold") });
      t.setRangeFills(start, end, solid(COLOR.near_black));
    }

    if (brief.focus) {
      // FOCUS eyebrow + body
      txt(card, "FOCUS", {
        family: monoFamily, size: 10, letterSpacing: 6,
        color: COLOR.label_gray,
      });
      txt(card, brief.focus, {
        size: 13, color: COLOR.subtle, width: w,
      });
    }

    return card;
  }

  // ───────────── Issue card (critique + flow-level + solid) ─────────────────

  /**
   * Build a critique issue card following the v3.6 layout spec:
   *   eyebrow → KB entry title → bold issue title → fix pull-quote →
   *   First Impressions → Visual Design → Interface Design (bullets) →
   *   User Context → [inner surface: Why It Matters + Fix bullets] →
   *   KB reference (hyperlinked).
   *
   * @param spec — IssueSpec:
   *   {
   *     issueId,           // "Issue-01"
   *     severity,          // "STRUCTURAL" | "BEHAVIORAL" | "VISUAL" | "SOLID" | "FLOW"
   *     confidence,         // "Act on it" | "Consider" | "Judgment call"
   *     findingWeight,      // "major" | "standard" | "minor" — drives card LENGTH, not confidence
   *     evidence,           // minor cards: one concise evidence line (replaces the full sections)
   *     kbId,              // "UX-074" — optional through explicit no-citation degrade path
   *     kbTitle,           // "Visual Hierarchy — ..."
   *     supportExcerpt,    // quote-verified support at read depths
   *     title,             // narrative hook (bold 16px)
   *     subtitle,          // descriptive subtitle (13px) — optional
   *     pullQuote,         // "Fix: ..." (medium 14px italic)
   *     firstImpressions,  // prose paragraph
   *     visualDesign,      // prose paragraph — optional
   *     interfaceDesign,   // string[] of bullets
   *     userContext,       // prose paragraph
   *     whyItMatters,      // prose paragraph (inner surface)
   *     fix,               // string[] of bullets (inner surface)
   *     kbViewerBase,      // optional URL base for citation hyperlink
   *   }
   * @param x, y, width
   * @returns { card, height }
   */
  function buildIssueCard(spec, x, y, width = 375, parent = figma.currentPage) {
    const sev = SEVERITY[spec.severity] || SEVERITY.STRUCTURAL;

    const card = vstack(parent, {
      width,
      itemSpacing: 14,
      padding: { top: 20, right: 20, bottom: 20, left: 20 },
      fillColor: COLOR.cream,
      stroke: { color: sev.rule, weight: 1, leftWeight: 4 },
      cornerRadius: 6,
    });
    const citationState = spec.kbId ? spec.kbId : (spec.severity === "FLOW" ? "FLOW" : "UNCITED");
    card.name = `${spec.severity} · ${citationState} — ${(spec.title || "").slice(0, 60)}`;
    card.x = x;
    card.y = y;

    const w = innerWidth(width, 20, 20);

    // 1. Eyebrow: SEVERITY · UX-NNN
    const eyebrow = `${spec.severity}${spec.kbId ? ` · ${spec.kbId}` : ""}`;
    txt(card, eyebrow, {
      family: monoFamily, size: 11, letterSpacing: 6,
      color: sev.eyebrow,
    });

    // 1b. Confidence (structured label, under the eyebrow)
    if (spec.confidence) {
      txt(card, `Confidence: ${spec.confidence}`, {
        family: monoFamily, size: 11, color: COLOR.subtle,
      });
    }

    // 1c. Finding weight (drives card length, not confidence — see SKILL.md Step 3.8)
    if (spec.findingWeight) {
      txt(card, `Finding weight: ${spec.findingWeight}`, {
        family: monoFamily, size: 11, color: COLOR.subtle,
      });
    }

    // 2. KB entry title (subtle gray)
    if (spec.kbTitle) {
      txt(card, spec.kbTitle, { size: 12, color: COLOR.kb_subtle, width: w });
    }

    // 3. Bold issue title
    const titleStr = spec.issueId ? `${spec.issueId} · ${spec.title}` : spec.title;
    txt(card, titleStr, {
      family: FONTS.sans, style: "Bold", size: 18,
      color: COLOR.near_black, width: w,
    });

    // 4. Fix pull-quote (Medium italic)
    if (spec.pullQuote) {
      txt(card, spec.pullQuote, {
        family: FONTS.sans, style: "Medium", size: 14,
        color: COLOR.subtle, width: w,
      });
    }

    // Evidence — minor cards carry one concise line in place of the full sections.
    if (spec.evidence) {
      addLabeledProse(card, "EVIDENCE", spec.evidence, w, COLOR.label_blue);
    }

    // Section: First Impressions
    if (spec.firstImpressions) {
      addLabeledProse(card, "FIRST IMPRESSIONS", spec.firstImpressions, w, COLOR.label_blue);
    }

    // Section: Visual Design (optional)
    if (spec.visualDesign) {
      addLabeledProse(card, "VISUAL DESIGN", spec.visualDesign, w, COLOR.label_blue);
    }

    // Section: Interface Design (bullets)
    if (spec.interfaceDesign && spec.interfaceDesign.length) {
      addLabeledBullets(card, "INTERFACE DESIGN", spec.interfaceDesign, w, COLOR.label_blue);
    }

    // Section: User Context
    if (spec.userContext) {
      addLabeledProse(card, "USER CONTEXT", spec.userContext, w, COLOR.label_purple);
    }

    // Inner surface: Why It Matters + Fix
    if (spec.whyItMatters || (spec.fix && spec.fix.length)) {
      const inner = vstack(card, {
        width: w, // will get FILL-equivalent because it's inside vertical auto-layout
        itemSpacing: 10,
        padding: { top: 14, right: 16, bottom: 14, left: 16 },
        fillColor: COLOR.innerCream,
        cornerRadius: 4,
      });
      // Make inner fill the parent's content width
      inner.layoutSizingHorizontal = "FILL";

      const innerW = innerWidth(w, 16, 16);

      if (spec.whyItMatters) {
        addLabeledProse(inner, "WHY IT MATTERS", spec.whyItMatters, innerW, COLOR.label_gray);
      }
      if (spec.fix && spec.fix.length) {
        addLabeledBullets(inner, "FIX", spec.fix, innerW, COLOR.fix_green);
      }
    }

    // KB reference line — hyperlinked. Base defaults to the canonical
    // KB_VIEWER_BASE; spec.kbViewerBase only overrides it.
    if (spec.kbId && spec.kbTitle) {
      const refStr = `${spec.kbId} — ${spec.kbTitle}`;
      const ref = txt(card, refStr, {
        family: monoFamily, size: 11, color: COLOR.link_blue, width: w,
      });
      const viewerBase = spec.kbViewerBase || KB_VIEWER_BASE;
      try {
        ref.setRangeHyperlink(0, refStr.length, {
          type: "URL",
          value: `${viewerBase}#${spec.kbId}`,
        });
      } catch (e) {
        // Hyperlink may fail on some Figma builds — degrade gracefully to colored text.
      }
      if (spec.supportExcerpt) {
        addLabeledProse(card, "SUPPORT", spec.supportExcerpt, w, COLOR.label_gray);
      }
    } else if (spec.severity !== "FLOW" && spec.severity !== "SOLID") {
      txt(card, "No valid KB citation found", {
        family: monoFamily, size: 11, color: COLOR.kb_subtle, width: w,
      });
    }

    return { card, id: card.id, height: card.height };
  }

  // ───────────── "What's Working" / Solid card ─────────────────────────────

  /**
   * Build a green-bordered "What's Working" card for Flow Mode coverage.
   *
   * @param spec — { issueId, kbId?, kbTitle?, title, why } — much smaller
   *   than a critique card; the point is to label what works and why.
   */
  function buildSolidCard(spec, x, y, width = 375, parent = figma.currentPage) {
    const sev = SEVERITY.SOLID;

    const card = vstack(parent, {
      width,
      itemSpacing: 12,
      padding: { top: 20, right: 20, bottom: 20, left: 20 },
      fillColor: rgb(0xF2, 0xFA, 0xF7),  // light green tint
      stroke: { color: sev.rule, weight: 1, leftWeight: 4 },
      cornerRadius: 6,
    });
    card.name = `SOLID · ${(spec.title || "").slice(0, 60)}`;
    card.x = x;
    card.y = y;

    const w = innerWidth(width, 20, 20);

    txt(card, "WHAT'S WORKING", {
      family: monoFamily, size: 11, letterSpacing: 6,
      color: sev.eyebrow,
    });

    if (spec.kbTitle) {
      txt(card, spec.kbTitle, { size: 12, color: COLOR.kb_subtle, width: w });
    }

    const titleStr = spec.issueId ? `${spec.issueId} · ${spec.title}` : spec.title;
    txt(card, titleStr, {
      family: FONTS.sans, style: "Bold", size: 16,
      color: COLOR.near_black, width: w,
    });

    if (spec.why) {
      txt(card, spec.why, { size: 13, color: COLOR.subtle, width: w });
    }

    return { card, id: card.id, height: card.height };
  }

  // ───────────── GAP card (Completeness Pass — a missing screen/state) ──────

  /**
   * Build a dashed-amber GAP card for a Completeness-Pass finding (SKILL.md
   * Step 2.7). A gap describes an ABSENCE — a screen/state/affordance the flow's
   * logic implies but the canvas lacks — so it has no Visual Design and replaces
   * Fix with Suggested. The dashed rail distinguishes "missing" from the solid
   * severity rails ("wrong"). Gaps carry no findingWeight (scope plays that role).
   *
   * @param spec — {
   *   gapId,             // "Gap-01"
   *   trigger,           // "Trigger G1 (state-set completeness)"
   *   scope,             // "blocker" | "deferred" | "nice-to-have"
   *   scopeNote,         // one line, e.g. "blocker — can't demo the wait coherently without it"
   *   confidence,        // "Act on it" | "Consider" | "Judgment call"
   *   title,             // short hook of what's missing
   *   pullQuote,         // "Add: ..."
   *   whatsMissing,      // prose
   *   whyTheFlowNeedsIt, // prose (inner surface) — carries the derivation (mandatory)
   *   suggested,         // string[] of bullets (inner surface)
   *   kbId, kbTitle,     // optional citation; omit → "Grounded in <trigger> + brief"
   *   supportExcerpt,    // verified verbatim support when a citation is present
   *   kbViewerBase,
   * }
   * @returns { card, id, height }
   */
  function buildGapCard(spec, x, y, width = 375, parent = figma.currentPage) {
    const sev = SEVERITY.GAP;

    const card = vstack(parent, {
      width,
      itemSpacing: 14,
      padding: { top: 20, right: 20, bottom: 20, left: 20 },
      fillColor: COLOR.cream,
      stroke: { color: sev.rule, weight: 1, leftWeight: 4 },
      cornerRadius: 6,
    });
    card.name = `GAP · ${spec.trigger || ""} — ${(spec.title || "").slice(0, 50)}`;
    card.x = x;
    card.y = y;
    // Dashed rail: "missing / proposed", visually distinct from solid severity rails.
    try { card.dashPattern = [6, 4]; } catch (e) {}

    const w = innerWidth(width, 20, 20);

    // 1. Eyebrow: GAP · Trigger Gn (name) · scope
    const eyebrow = `GAP${spec.trigger ? ` · ${spec.trigger}` : ""}${spec.scope ? ` · ${spec.scope}` : ""}`;
    txt(card, eyebrow, {
      family: monoFamily, size: 11, letterSpacing: 6, color: sev.eyebrow,
    });

    // 1b. Confidence (gaps carry no finding weight — scope plays that role)
    if (spec.confidence) {
      txt(card, `Confidence: ${spec.confidence}`, {
        family: monoFamily, size: 11, color: COLOR.subtle,
      });
    }

    // 2. Bold gap title
    const titleStr = spec.gapId ? `${spec.gapId} · ${spec.title}` : spec.title;
    txt(card, titleStr, {
      family: FONTS.sans, style: "Bold", size: 18,
      color: COLOR.near_black, width: w,
    });

    // 3. "Add:" pull-quote (Medium)
    if (spec.pullQuote) {
      txt(card, spec.pullQuote, {
        family: FONTS.sans, style: "Medium", size: 14,
        color: COLOR.subtle, width: w,
      });
    }

    // 4. What's missing (prose). No Visual Design — there's no element to measure.
    if (spec.whatsMissing) {
      addLabeledProse(card, "WHAT'S MISSING", spec.whatsMissing, w, COLOR.label_blue);
    }

    // 5. Inner surface: Why the flow needs it (the derivation) + Suggested.
    if (spec.whyTheFlowNeedsIt || (spec.suggested && spec.suggested.length)) {
      const inner = vstack(card, {
        width: w,
        itemSpacing: 10,
        padding: { top: 14, right: 16, bottom: 14, left: 16 },
        fillColor: COLOR.innerCream,
        cornerRadius: 4,
      });
      inner.layoutSizingHorizontal = "FILL";
      const innerW = innerWidth(w, 16, 16);
      if (spec.whyTheFlowNeedsIt) {
        addLabeledProse(inner, "WHY THE FLOW NEEDS IT", spec.whyTheFlowNeedsIt, innerW, COLOR.label_gray);
      }
      if (spec.suggested && spec.suggested.length) {
        addLabeledBullets(inner, "SUGGESTED", spec.suggested, innerW, COLOR.fix_green);
      }
    }

    // 6. Scope line
    if (spec.scopeNote) {
      addLabeledProse(card, "SCOPE", spec.scopeNote, w, COLOR.label_gray);
    }

    // 7. KB reference (hyperlinked) OR grounded-in-trigger note.
    if (spec.kbId && spec.kbTitle) {
      const refStr = `${spec.kbId} — ${spec.kbTitle}`;
      const ref = txt(card, refStr, {
        family: monoFamily, size: 11, color: COLOR.link_blue, width: w,
      });
      const viewerBase = spec.kbViewerBase || KB_VIEWER_BASE;
      try {
        ref.setRangeHyperlink(0, refStr.length, { type: "URL", value: `${viewerBase}#${spec.kbId}` });
      } catch (e) {
        // Hyperlink may fail on some Figma builds — degrade to colored text.
      }
      if (spec.supportExcerpt) {
        addLabeledProse(card, "SUPPORT", spec.supportExcerpt, w, COLOR.label_gray);
      }
    } else {
      txt(card, `Grounded in ${spec.trigger || "trigger"} + brief`, {
        family: monoFamily, size: 11, color: COLOR.kb_subtle, width: w,
      });
    }

    return { card, id: card.id, height: card.height };
  }

  // ───────────── Flow-level synthesis cards (v3.9.6) ────────────────────────

  /**
   * Flow-level User Context card — answers "how does this flow make the user
   * feel?" across all screens. Mandatory in Flow Mode (Pass 2 step 7).
   *
   * @param spec — {
   *   feel,            // "How does this design make the user feel?" — prose
   *   stateOfMind,     // "What is the user's likely state of mind?" — prose
   *   interfaceRespects, // "Does the interface respect that state?" — prose
   *   uncommonCare,    // "What would uncommon care look like here?" — prose
   * }
   * @param x, y, width — recommended width 780
   */
  function buildFlowUserContextCard(spec, x, y, width = 780, parent = figma.currentPage) {
    const sev = SEVERITY.FLOW;
    const card = vstack(parent, {
      width,
      itemSpacing: 14,
      padding: { top: 20, right: 24, bottom: 20, left: 24 },
      fillColor: COLOR.cream,
      stroke: { color: sev.rule, weight: 1, leftWeight: 4 },
      cornerRadius: 6,
    });
    card.name = "FLOW · User Context";
    card.x = x;
    card.y = y;

    const w = innerWidth(width, 24, 24);

    txt(card, "FLOW · USER CONTEXT", {
      family: monoFamily, size: 11, letterSpacing: 6, color: sev.eyebrow,
    });
    txt(card, "How this flow lands across all screens", {
      family: FONTS.sans, style: "Bold", size: 18,
      color: COLOR.near_black, width: w,
    });

    if (spec.feel) {
      addLabeledProse(card, "HOW DOES THIS MAKE THE USER FEEL?",
        spec.feel, w, COLOR.label_purple);
    }
    if (spec.stateOfMind) {
      addLabeledProse(card, "WHAT IS THE USER'S STATE OF MIND?",
        spec.stateOfMind, w, COLOR.label_purple);
    }
    if (spec.interfaceRespects) {
      addLabeledProse(card, "DOES THE INTERFACE RESPECT THAT STATE?",
        spec.interfaceRespects, w, COLOR.label_purple);
    }
    if (spec.uncommonCare) {
      addLabeledProse(card, "WHAT WOULD UNCOMMON CARE LOOK LIKE?",
        spec.uncommonCare, w, COLOR.label_purple);
    }

    return { card, id: card.id, height: card.height };
  }

  /**
   * Overall Assessment card — the synthesis verdict + top opportunities.
   * Mandatory in Flow Mode (Pass 2 step 7).
   *
   * @param spec — {
   *   overall,            // "Mixed — dominant risk: ..." — one-line verdict
   *   stakes,             // optional one-paragraph "what's at stake"
   *   severityTally,      // "3 structural · 3 behavioral · 1 visual · 2 solid"
   *   topOpportunities,   // string[] of ranked opportunities (each one line)
   *   whatIdDoFirst,      // optional — one plain design-partner recommendation, tied to an Issue-NN
   *   validator,          // read-depth: "6 IDs resolved · 6 quote-verified · 0 unsupported-dropped"; quick scan: "6 IDs resolved · support unaudited"
   *   skeptic,            // "6 kept · 0 downgraded · 0 dropped"
   * }
   * @param x, y, width — recommended width 780
   */
  function buildOverallAssessmentCard(spec, x, y, width = 780, parent = figma.currentPage) {
    const sev = SEVERITY.FLOW;
    // Scope label for the eyebrow — defaults to FLOW, but a single-screen run
    // (Broad / Quick Scan / Targeted) should pass spec.scopeLabel so the card
    // doesn't mislabel a non-flow critique as "FLOW".
    const scope = (spec && spec.scopeLabel) ? spec.scopeLabel : "FLOW";
    const card = vstack(parent, {
      width,
      itemSpacing: 14,
      padding: { top: 20, right: 24, bottom: 20, left: 24 },
      fillColor: COLOR.cream,
      stroke: { color: sev.rule, weight: 1, leftWeight: 4 },
      cornerRadius: 6,
    });
    card.name = `${scope} · Overall Assessment`;
    card.x = x;
    card.y = y;

    const w = innerWidth(width, 24, 24);

    txt(card, `${scope} · OVERALL ASSESSMENT`, {
      family: monoFamily, size: 11, letterSpacing: 6, color: sev.eyebrow,
    });
    if (spec.overall) {
      txt(card, spec.overall, {
        family: FONTS.sans, style: "Bold", size: 18,
        color: COLOR.near_black, width: w,
      });
    }
    if (spec.stakes) {
      txt(card, spec.stakes, { size: 13, color: COLOR.subtle, width: w });
    }
    if (spec.severityTally) {
      txt(card, `Severity tally: ${spec.severityTally}`, {
        family: monoFamily, size: 12, color: COLOR.subtle, width: w,
      });
    }
    if (spec.topOpportunities && spec.topOpportunities.length) {
      addLabeledBullets(card, "TOP OPPORTUNITIES",
        spec.topOpportunities, w, COLOR.fix_green);
    }
    if (spec.whatIdDoFirst) {
      addLabeledProse(card, "WHAT I'D DO FIRST", spec.whatIdDoFirst, w, COLOR.fix_green);
    }
    if (spec.validator) {
      txt(card, `Validator: ${spec.validator}`, {
        family: monoFamily, size: 11, color: COLOR.kb_subtle, width: w,
      });
    }

    if (spec.skeptic) {
      txt(card, `Skeptic pass: ${spec.skeptic}`, {
        family: monoFamily, size: 11, color: COLOR.kb_subtle, width: w,
      });
    }

    return { card, id: card.id, height: card.height };
  }

  // ───────────── Section helpers (internal) ─────────────────────────────────

  function addLabeledProse(parent, label, proseText, width, labelColor) {
    txt(parent, label, {
      family: monoFamily, size: 11, letterSpacing: 6, color: labelColor,
    });
    txt(parent, proseText, { size: 12, color: COLOR.body, width });
  }

  function addLabeledBullets(parent, label, bullets, width, labelColor) {
    txt(parent, label, {
      family: monoFamily, size: 11, letterSpacing: 6, color: labelColor,
    });
    for (const b of bullets) {
      txt(parent, `• ${b}`, { size: 12, color: COLOR.body, width });
    }
  }

  // ───────────── Layout helpers (pre-scan + overlap check) ──────────────────

  function isCritiqueZone(node) {
    if (!node || node.type !== "FRAME") return false;
    const name = (node.name || "").trim().toLowerCase();
    return /^(critique|crit|feedback)(\s*[·:–—-]|\b)/.test(name);
  }

  function isAncestorOf(ancestor, node) {
    let p = node && node.parent;
    while (p) {
      if (p === ancestor) return true;
      p = p.parent;
    }
    return false;
  }

  function absoluteBounds(node) {
    let x = node.x || 0;
    let y = node.y || 0;
    let p = node.parent;
    while (p && p.type !== "PAGE" && p.type !== "DOCUMENT") {
      x += p.x || 0;
      y += p.y || 0;
      p = p.parent;
    }
    return { x, y, width: node.width, height: node.height };
  }

  /**
   * Survey the current page and compute safe card start positions per
   * artboard column. Mandatory before any card creation — see SKILL.md
   * "Pre-scan layout".
   *
   * Returns:
   *   {
   *     columns: [{ x, artboard, elements, dropZone, cardParent, cardX, cardStartY }],
   *     pageBottom: number
   *   }
   *
   * `cardX` / `cardStartY` are relative to `cardParent`. When a designer
   * prepared a Critique/Feedback drop-zone under the artboard, cardParent is
   * that frame and placement starts inside it. Otherwise cardParent is the page
   * and placement uses absolute canvas coordinates.
   */
  function preScanLayout(page = figma.currentPage) {
    // v4: Section-organized files use SECTION containers as the unit of layout
    // (preserves variant-column groupings, e.g. "Direction A" / "Direction B"
    // columns). Loose-frame files continue to use top-level
    // FRAMEs. Both keyed by `x` so column placement works uniformly.
    const sections = page.children.filter(n =>
      n.type === "SECTION" &&
      n.height > 0 && n.width > 0 &&
      !/^v3:/.test(n.name)
    );
    const allFrames = page.children.filter(n =>
      (n.type === "FRAME" || n.type === "INSTANCE") &&
      n.height > 0 && n.width > 0
    );
    const critiqueZones = page.children.filter(isCritiqueZone);
    const looseFrameArtboards = allFrames.filter(n =>
      n.height > 400 &&
      n.width >= 320 &&
      !isCritiqueZone(n) &&
      !/^v3:/.test(n.name) &&
      !/^Frame \d+$/.test(n.name)  // exclude Figma auto-named scaffolding frames (sync with spec)
    );
    // Sections take precedence — a SECTION at column x replaces any loose
    // frame at the same x. Critique cards go below the Section, not below
    // an arbitrary frame inside it.
    const artboards = [...sections, ...looseFrameArtboards];

    const colMap = new Map();
    for (const ab of artboards) {
      if (!colMap.has(ab.x)) colMap.set(ab.x, { x: ab.x, artboard: ab, elements: [] });
    }
    // Attach non-artboard frames to their overlapping column.
    // Skip frames that live inside a Section we already counted — Figma's
    // Section bounding box covers its children, so any FRAME at SECTION.x
    // is already represented by the SECTION artboard.
    const sectionXRanges = sections.map(s => ({ x0: s.x, x1: s.x + s.width }));
    for (const f of allFrames) {
      if (artboards.includes(f)) continue;
      // Skip if this frame falls inside any Section's x-range
      const insideSection = sectionXRanges.some(r =>
        f.x >= r.x0 && f.x + f.width <= r.x1
      );
      if (insideSection) continue;
      for (const col of colMap.values()) {
        const ab = col.artboard;
        if (f.x < ab.x + ab.width && f.x + f.width > ab.x) {
          col.elements.push(f);
        }
      }
    }
    // Compute safe card start Y per column
    const columns = [];
    let pageBottom = 0;
    for (const col of colMap.values()) {
      const dropZone = critiqueZones
        .filter(z =>
          Math.abs(z.x - col.artboard.x) <= 4 &&
          Math.abs(z.width - col.artboard.width) <= 4 &&
          z.y >= col.artboard.y + col.artboard.height &&
          z.y - (col.artboard.y + col.artboard.height) <= 80
        )
        .sort((a, b) => a.y - b.y)[0] || null;

      const bottoms = [
        col.artboard.y + col.artboard.height,
        ...col.elements.filter(e => e !== dropZone).map(e => e.y + e.height),
      ];
      col.dropZone = dropZone;
      col.cardParent = dropZone || page;
      col.cardX = dropZone ? 0 : col.artboard.x;
      col.cardStartY = dropZone
        ? (dropZone.children && dropZone.children.length
            ? Math.max(...dropZone.children.map(c => c.y + c.height)) + 28
            : 0)
        : Math.max(...bottoms) + 40;
      const absoluteStartY = dropZone ? dropZone.y + col.cardStartY : col.cardStartY;
      pageBottom = Math.max(pageBottom, absoluteStartY);
      columns.push(col);
    }
    columns.sort((a, b) => a.x - b.x);
    return { columns, pageBottom };
  }

  /**
   * Check no overlap between any of the given cardIds and any artboard or
   * other card on the page. Returns an array of overlap pairs (empty array
   * means clean).
   */
  async function verifyNoOverlap(cardIds, page = figma.currentPage) {
    const cards = (await Promise.all(cardIds.map(id => figma.getNodeByIdAsync(id)))).filter(Boolean);
    // v4: also check against SECTION containers — flow-level cards must not
    // bottom-out into Sections any more than they can into FRAMEs.
    const otherFrames = page.children.filter(n =>
      (n.type === "FRAME" || n.type === "SECTION") && !cardIds.includes(n.id)
    );
    function intersect(a, b) {
      return !(
        a.x + a.width <= b.x ||
        b.x + b.width <= a.x ||
        a.y + a.height <= b.y ||
        b.y + b.height <= a.y
      );
    }
    const overlaps = [];
    for (const card of cards) {
      const cardBox = absoluteBounds(card);
      for (const other of otherFrames) {
        if (other === card || isAncestorOf(other, card) || isAncestorOf(card, other)) continue;
        const otherBox = absoluteBounds(other);
        if (intersect(cardBox, otherBox)) {
          overlaps.push({ type: "card-element", card: card.name, element: other.name });
        }
      }
      for (const c2 of cards) {
        if (c2 === card || c2.id <= card.id) continue;
        if (intersect(cardBox, absoluteBounds(c2))) {
          overlaps.push({ type: "card-card", card1: card.name, card2: c2.name });
        }
      }
    }
    return overlaps;
  }

  /**
   * Place a card so its bottom edge sits `gap` px above the artboard row.
   * Use this for Flow Mode Brief and flow-level cards where you want them
   * above the artboards but can't know the card height until after build.
   *
   * Mutates the card in place.
   */
  function placeAbove(card, artboardTopY, gap = 24) {
    card.y = artboardTopY - card.height - gap;
  }

  // ───────────── Stage-flag fast-path (v4.0) ────────────────────────────────

  // Context-frame keywords keep briefing material out of the critique set.
  // The skill skips documentation frames instead of grading them as product UI.
  const CONTEXT_FRAME_KEYWORDS = [
    "overview", "timeline", "objectives", "agenda", "context", "deliverables",
    "success metrics", "target audience", "customer problem", "customer mindset",
    "from and to", "segments", "notes", "note", "cover", "resources",
    "requirements", "drivers", "brief", "background", "research", "how to",
  ];
  const CONTEXT_PAGE_KEYWORDS = [
    "context", "read me", "cover", "archive", "local component",
  ];
  const META_MIN_WIDTH = 1800;  // narrow components named "Overview" are UI, not docs

  /**
   * Decide whether a frame is documentation/briefing material that should
   * skip critique entirely. Returns 'META' (skip) or null (proceed to
   * inferential stage detection in CONCEPT/COMP/POLISH).
   *
   * Cheap string-match check intended to run BEFORE any KB read, screenshot,
   * or critique generation. Caught a real regression where the skill produced
   * critique cards on "Customer Mindset" briefing slides that the designer
   * never intended to be designs.
   */
  function pickStageFlag(frame, pageName) {
    if (!frame) return null;
    const fname = (frame.name || "").toLowerCase().trim();
    const pname = (pageName || "").toLowerCase().trim();

    // Page-level signal: if the whole page is a context page, every frame
    // on it is META regardless of frame name.
    if (CONTEXT_PAGE_KEYWORDS.some(k => pname.includes(k))) return "META";

    // Divider / label frames
    if (fname === ":::" || fname === "---" || fname === "" || fname.startsWith(":::")) {
      return "META";
    }

    // Width threshold: a frame must be presentation-scale (≥ 1800px wide)
    // before keyword-matching counts as META. Prevents false positives on
    // small components named "Overview" or similar.
    if ((frame.width || 0) < META_MIN_WIDTH) return null;

    // Keyword check: frame name starts with or equals a context keyword
    for (const k of CONTEXT_FRAME_KEYWORDS) {
      if (fname === k || fname.startsWith(k + " ") || fname.startsWith(k + ":")) {
        return "META";
      }
    }

    return null;
  }

  // ───────────── Idempotency + cleanup (rerun-safe) ─────────────────────────
  //
  // Reruns must REFRESH, not pile up. Identity lives in shared plugin data
  // (getPluginData/setPluginData are unsupported under use_figma;
  // getSharedPluginData/setSharedPluginData are). Deletion keys ONLY on the
  // `managed` tag — never on names, never on untagged nodes, never on an
  // adopted designer drop-zone (only its managed children).

  const NS = "uxcritique";  // shared-plugin-data namespace

  /**
   * Tag a node this skill created. meta: { passKey, artboardId, role,
   * runLabel, schema }. `role` is one of container | brief | card | overall.
   */
  function tagManaged(node, meta) {
    meta = meta || {};
    node.setSharedPluginData(NS, "managed", "true");
    node.setSharedPluginData(NS, "passKey", String(meta.passKey || "critique"));
    if (meta.artboardId) node.setSharedPluginData(NS, "artboardId", String(meta.artboardId));
    if (meta.role)       node.setSharedPluginData(NS, "role", String(meta.role));
    if (meta.runLabel)   node.setSharedPluginData(NS, "runLabel", String(meta.runLabel));
    node.setSharedPluginData(NS, "schema", String(meta.schema || "v1"));
    return node;
  }

  /** Read this skill's tag off a node, or null if it isn't managed by us. */
  function readTag(node) {
    if (!node || typeof node.getSharedPluginData !== "function") return null;
    if (node.getSharedPluginData(NS, "managed") !== "true") return null;
    return {
      managed: true,
      passKey: node.getSharedPluginData(NS, "passKey") || null,
      artboardId: node.getSharedPluginData(NS, "artboardId") || null,
      role: node.getSharedPluginData(NS, "role") || null,
      runLabel: node.getSharedPluginData(NS, "runLabel") || null,
      schema: node.getSharedPluginData(NS, "schema") || null,
    };
  }

  function isManaged(node) {
    return !!(node && typeof node.getSharedPluginData === "function" &&
              node.getSharedPluginData(NS, "managed") === "true");
  }

  /** Match a column-filter against a tag (passKey + optional artboardId). */
  function tagMatches(tag, passKey, artboardId) {
    if (!tag) return false;
    if (passKey && tag.passKey !== passKey) return false;
    if (artboardId && tag.artboardId && tag.artboardId !== artboardId) return false;
    return true;
  }

  /**
   * Dry run: list { id, name, role } of the managed children clearManagedChildren
   * WOULD remove. Mutates nothing — use it to announce before refreshing.
   */
  function previewClear(container, opts) {
    opts = opts || {};
    const out = [];
    for (const child of container.children) {
      const tag = readTag(child);
      if (tagMatches(tag, opts.passKey, opts.artboardId)) {
        out.push({ id: child.id, name: child.name, role: tag.role });
      }
    }
    return out;
  }

  /**
   * Remove ONLY managed children (optionally filtered by passKey/artboardId).
   * Untagged children (designer content) are always left in place; the parent
   * is never removed. Returns the ids removed.
   */
  function clearManagedChildren(container, opts) {
    opts = opts || {};
    const removed = [];
    for (const child of [...container.children]) {  // snapshot — remove() mutates
      const tag = readTag(child);
      if (!tagMatches(tag, opts.passKey, opts.artboardId)) continue;
      removed.push(child.id);
      child.remove();
    }
    return removed;
  }

  /**
   * Find the page-level node that already parents this pass's cards:
   *   - a skill-created container tagged role=container for (passKey, artboardId), or
   *   - an adopted designer drop-zone that holds managed cards for the pass.
   * Returns the node or null.
   */
  function findManagedContainer(page, opts) {
    opts = opts || {};
    const passKey = opts.passKey || "critique";
    for (const n of page.children) {
      const tag = readTag(n);
      if (tag && tag.role === "container" && tagMatches(tag, passKey, opts.artboardId)) return n;
      if (isCritiqueZone(n) && n.children &&
          n.children.some(c => tagMatches(readTag(c), passKey, opts.artboardId))) return n;
    }
    return null;
  }

  function configureColumnFrame(frame, width) {
    frame.layoutMode = "VERTICAL";
    frame.resize(width, Math.max(frame.height || 10, 10));
    frame.primaryAxisSizingMode = "AUTO";
    frame.counterAxisSizingMode = "FIXED";
    frame.itemSpacing = 28;
    frame.paddingTop = 0; frame.paddingBottom = 0; frame.paddingLeft = 0; frame.paddingRight = 0;
    frame.clipsContent = false;
    return frame;
  }

  /**
   * Ensure a parent to render a pass into. Adopts a designer drop-zone when one
   * exists (never tags the zone `managed` — it's the designer's); otherwise
   * creates/reuses a skill container "UX Critique · <runLabel>" under the
   * artboard. Configured as a vertical auto-layout sized to the artboard width.
   *
   * col: a preScanLayout column ({ artboard, dropZone }).
   * opts: { passKey, runLabel, onExisting: "replace" | "version" | "reuse" }.
   * Returns { container, adopted, removed: [ids] }.
   */
  function ensurePassContainer(col, opts) {
    opts = opts || {};
    const passKey = opts.passKey || "critique";
    const runLabel = opts.runLabel || "critique";
    const onExisting = opts.onExisting || "replace";
    const page = figma.currentPage;
    const ab = col.artboard;
    let removed = [];

    if (col.dropZone) {
      const zone = col.dropZone;
      if (onExisting === "replace") removed = clearManagedChildren(zone, { passKey });
      configureColumnFrame(zone, ab.width);
      zone.setSharedPluginData(NS, "adopted", "true");  // remember, but NOT `managed`
      return { container: zone, adopted: true, removed };
    }

    let container = onExisting === "version"
      ? null
      : findManagedContainer(page, { passKey, artboardId: ab.id });
    if (container && onExisting === "replace") {
      removed = clearManagedChildren(container, { passKey });
    }
    if (!container) {
      container = figma.createFrame();
      page.appendChild(container);
      container.name = `UX Critique · ${runLabel}`;
      container.fills = [];
      configureColumnFrame(container, ab.width);
      container.x = ab.x;
      container.y = ab.y + ab.height + 24;
      tagManaged(container, { passKey, artboardId: ab.id, role: "container", runLabel });
    }
    return { container, adopted: false, removed };
  }

  /**
   * Ensure a tagged container for FLOW-LEVEL cards (the Brief above the row, or
   * the synthesis pair below it) — the analogue of ensurePassContainer for cards
   * that don't sit under a single artboard. Keyed by a synthetic `key`
   * (e.g. "flow-brief" / "flow-synthesis") so a rerun's replace finds and
   * refreshes it, making flow-level idempotency symmetric with per-screen (no
   * cleanupPass-first required).
   *
   * opts: {
   *   passKey, runLabel,
   *   key,          // synthetic id, e.g. "flow-brief" | "flow-synthesis"
   *   x, y,         // applied every call — compute fresh each run; for an
   *                 //   above-the-row Brief, set y AFTER build (build-then-measure)
   *   width,        // VERTICAL: the fixed container width; HORIZONTAL: ignored (hugs)
   *   layout,       // "VERTICAL" (default) | "HORIZONTAL"
   *   itemSpacing,  // default 24 (VERTICAL) / 80 (HORIZONTAL)
   *   onExisting,   // "replace" (default) | "version" | "reuse"
   * }
   * Returns { container, removed }. Build cards into `container` and tag each
   * with role "brief" | "flowcontext" | "overall"; they auto-stack.
   */
  function ensureFlowContainer(opts) {
    opts = opts || {};
    const passKey = opts.passKey || "critique";
    const runLabel = opts.runLabel || "critique";
    const key = opts.key || "flow";
    const layout = opts.layout || "VERTICAL";
    const onExisting = opts.onExisting || "replace";
    const page = figma.currentPage;
    let removed = [];

    let container = onExisting === "version"
      ? null
      : findManagedContainer(page, { passKey, artboardId: key });
    if (container && onExisting === "replace") {
      removed = clearManagedChildren(container, { passKey });
    }
    if (!container) {
      container = figma.createFrame();
      page.appendChild(container);
      tagManaged(container, { passKey, artboardId: key, role: "container", runLabel });
    }
    // Configure layout + position every call (idempotent).
    container.name = `UX Critique · ${runLabel} · ${key}`;
    container.fills = [];
    container.layoutMode = layout;
    container.resize(opts.width || 780, Math.max(container.height || 10, 10));
    container.primaryAxisSizingMode = "AUTO";
    container.counterAxisSizingMode = layout === "HORIZONTAL" ? "AUTO" : "FIXED";
    if (layout === "HORIZONTAL") container.counterAxisAlignItems = "MIN";
    container.itemSpacing = opts.itemSpacing != null ? opts.itemSpacing : (layout === "HORIZONTAL" ? 80 : 24);
    container.paddingTop = 0; container.paddingBottom = 0; container.paddingLeft = 0; container.paddingRight = 0;
    container.clipsContent = false;
    if (opts.x != null) container.x = opts.x;
    if (opts.y != null) container.y = opts.y;
    return { container, removed };
  }

  /**
   * One-action cleanup: remove every managed node for a pass across the page.
   * Skill-created containers are removed whole; managed cards inside an adopted
   * designer drop-zone are removed individually (the zone itself stays).
   * Returns the ids removed. With no passKey, clears all passes.
   */
  function cleanupPass(page, opts) {
    opts = opts || {};
    const removed = [];
    for (const n of [...page.children]) {
      const tag = readTag(n);
      if (tagMatches(tag, opts.passKey, opts.artboardId)) { removed.push(n.id); n.remove(); continue; }
      if (isCritiqueZone(n) && n.children) {
        for (const child of [...n.children]) {
          if (tagMatches(readTag(child), opts.passKey, opts.artboardId)) { removed.push(child.id); child.remove(); }
        }
      }
    }
    return removed;
  }

  // ───────────── Public surface ─────────────────────────────────────────────

  return {
    // constants
    COLOR, SEVERITY, BIAS, FONTS, KB_VIEWER_BASE,
    CONTEXT_FRAME_KEYWORDS, CONTEXT_PAGE_KEYWORDS, META_MIN_WIDTH,
    // primitives
    rgb, solid, txt, vstack, innerWidth,
    // fonts
    preLoadFonts,
    get monoFamily() { return monoFamily; },
    // builders
    buildBriefCard, buildIssueCard, buildSolidCard, buildGapCard,
    buildFlowUserContextCard, buildOverallAssessmentCard,
    // layout
    isCritiqueZone, absoluteBounds, preScanLayout, verifyNoOverlap, placeAbove,
    // idempotency + cleanup
    tagManaged, readTag, isManaged, previewClear, clearManagedChildren,
    findManagedContainer, ensurePassContainer, ensureFlowContainer, cleanupPass,
    // stage flag
    pickStageFlag,
  };
})();

// Make `UC` accessible to the rest of the figma_execute body.
// (`const UC` above is already in scope; this line is just defensive in case
// the script is wrapped in an outer block.)
