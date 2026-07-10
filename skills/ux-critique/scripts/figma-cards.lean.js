// GENERATED — do not edit. Source of truth: scripts/figma-cards.js
// Regenerate: node _tools/build-lean-cards.js  (strips comments only; behavior is identical)
// This lean copy is the paste target for the use_figma write path (fits the ~50 KB code cap alongside card prose).
const UC = (() => {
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
  let monoFamily = null;
  let sansFamily = FONTS.sans;
  const sansStyleMap = { Regular: "Regular", Medium: "Medium", "Semi Bold": "Semi Bold", Bold: "Bold" };
  function sStyle(style) { return sansStyleMap[style] || style; }
  function rgb(r, g, b) {
    return { r: r / 255, g: g / 255, b: b / 255 };
  }
  function solid(color) {
    return [{ type: "SOLID", color }];
  }
  async function preLoadFonts() {
    const available = await figma.listAvailableFontsAsync();
    const byFamily = new Map();
    for (const f of available) {
      if (!byFamily.has(f.fontName.family)) byFamily.set(f.fontName.family, new Set());
      byFamily.get(f.fontName.family).add(f.fontName.style);
    }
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
    const tryOrder = [FONTS.mono_primary, ...FONTS.mono_fallback];
    monoFamily = tryOrder.find(fam => byFamily.has(fam) && byFamily.get(fam).has("Regular")) || null;
    if (monoFamily) {
      await figma.loadFontAsync({ family: monoFamily, style: "Regular" });
    } else {
      monoFamily = sansFamily; // sans Regular already loaded above
    }
    return { sansFamily, monoFamily, sansStyleMap: { ...sansStyleMap } };
  }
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
    const resolvedStyle = (family === sansFamily) ? sStyle(style) : style;
    t.fontName = { family, style: resolvedStyle };
    t.fontSize = size;
    if (letterSpacing != null) t.letterSpacing = { unit: "PERCENT", value: letterSpacing };
    t.fills = solid(color);
    if (width != null) {
      t.textAutoResize = "NONE";
      t.resize(width, 20);
      t.textAutoResize = "HEIGHT";
    } else {
      t.textAutoResize = "WIDTH_AND_HEIGHT";
    }
    t.characters = content;
    return t;
  }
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
  function innerWidth(outerWidth, leftPad = 16, rightPad = 16) {
    return outerWidth - leftPad - rightPad;
  }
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
    txt(card, "BRIEF", {
      family: monoFamily, size: 11, letterSpacing: 6,
      color: COLOR.label_gray,
    });
    if (brief.screen) {
      txt(card, brief.screen, {
        family: FONTS.sans, style: "Bold", size: 16,
        color: COLOR.near_black, width: w,
      });
    }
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
      const start = 2;
      const end = 2 + label.length;
      t.setRangeFontName(start, end, { family: sansFamily, style: sStyle("Semi Bold") });
      t.setRangeFills(start, end, solid(COLOR.near_black));
    }
    if (brief.focus) {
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
    const eyebrow = `${spec.severity}${spec.kbId ? ` · ${spec.kbId}` : ""}`;
    txt(card, eyebrow, {
      family: monoFamily, size: 11, letterSpacing: 6,
      color: sev.eyebrow,
    });
    if (spec.confidence) {
      txt(card, `Confidence: ${spec.confidence}`, {
        family: monoFamily, size: 11, color: COLOR.subtle,
      });
    }
    if (spec.findingWeight) {
      txt(card, `Finding weight: ${spec.findingWeight}`, {
        family: monoFamily, size: 11, color: COLOR.subtle,
      });
    }
    if (spec.kbTitle) {
      txt(card, spec.kbTitle, { size: 12, color: COLOR.kb_subtle, width: w });
    }
    const titleStr = spec.issueId ? `${spec.issueId} · ${spec.title}` : spec.title;
    txt(card, titleStr, {
      family: FONTS.sans, style: "Bold", size: 18,
      color: COLOR.near_black, width: w,
    });
    if (spec.pullQuote) {
      txt(card, spec.pullQuote, {
        family: FONTS.sans, style: "Medium", size: 14,
        color: COLOR.subtle, width: w,
      });
    }
    if (spec.evidence) {
      addLabeledProse(card, "EVIDENCE", spec.evidence, w, COLOR.label_blue);
    }
    if (spec.firstImpressions) {
      addLabeledProse(card, "FIRST IMPRESSIONS", spec.firstImpressions, w, COLOR.label_blue);
    }
    if (spec.visualDesign) {
      addLabeledProse(card, "VISUAL DESIGN", spec.visualDesign, w, COLOR.label_blue);
    }
    if (spec.interfaceDesign && spec.interfaceDesign.length) {
      addLabeledBullets(card, "INTERFACE DESIGN", spec.interfaceDesign, w, COLOR.label_blue);
    }
    if (spec.userContext) {
      addLabeledProse(card, "USER CONTEXT", spec.userContext, w, COLOR.label_purple);
    }
    if (spec.whyItMatters || (spec.fix && spec.fix.length)) {
      const inner = vstack(card, {
        width: w, // will get FILL-equivalent because it's inside vertical auto-layout
        itemSpacing: 10,
        padding: { top: 14, right: 16, bottom: 14, left: 16 },
        fillColor: COLOR.innerCream,
        cornerRadius: 4,
      });
      inner.layoutSizingHorizontal = "FILL";
      const innerW = innerWidth(w, 16, 16);
      if (spec.whyItMatters) {
        addLabeledProse(inner, "WHY IT MATTERS", spec.whyItMatters, innerW, COLOR.label_gray);
      }
      if (spec.fix && spec.fix.length) {
        addLabeledBullets(inner, "FIX", spec.fix, innerW, COLOR.fix_green);
      }
    }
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
    try { card.dashPattern = [6, 4]; } catch (e) {}
    const w = innerWidth(width, 20, 20);
    const eyebrow = `GAP${spec.trigger ? ` · ${spec.trigger}` : ""}${spec.scope ? ` · ${spec.scope}` : ""}`;
    txt(card, eyebrow, {
      family: monoFamily, size: 11, letterSpacing: 6, color: sev.eyebrow,
    });
    if (spec.confidence) {
      txt(card, `Confidence: ${spec.confidence}`, {
        family: monoFamily, size: 11, color: COLOR.subtle,
      });
    }
    const titleStr = spec.gapId ? `${spec.gapId} · ${spec.title}` : spec.title;
    txt(card, titleStr, {
      family: FONTS.sans, style: "Bold", size: 18,
      color: COLOR.near_black, width: w,
    });
    if (spec.pullQuote) {
      txt(card, spec.pullQuote, {
        family: FONTS.sans, style: "Medium", size: 14,
        color: COLOR.subtle, width: w,
      });
    }
    if (spec.whatsMissing) {
      addLabeledProse(card, "WHAT'S MISSING", spec.whatsMissing, w, COLOR.label_blue);
    }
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
    if (spec.scopeNote) {
      addLabeledProse(card, "SCOPE", spec.scopeNote, w, COLOR.label_gray);
    }
    if (spec.kbId && spec.kbTitle) {
      const refStr = `${spec.kbId} — ${spec.kbTitle}`;
      const ref = txt(card, refStr, {
        family: monoFamily, size: 11, color: COLOR.link_blue, width: w,
      });
      const viewerBase = spec.kbViewerBase || KB_VIEWER_BASE;
      try {
        ref.setRangeHyperlink(0, refStr.length, { type: "URL", value: `${viewerBase}#${spec.kbId}` });
      } catch (e) {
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
  function buildOverallAssessmentCard(spec, x, y, width = 780, parent = figma.currentPage) {
    const sev = SEVERITY.FLOW;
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
  function preScanLayout(page = figma.currentPage) {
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
    const artboards = [...sections, ...looseFrameArtboards];
    const colMap = new Map();
    for (const ab of artboards) {
      if (!colMap.has(ab.x)) colMap.set(ab.x, { x: ab.x, artboard: ab, elements: [] });
    }
    const sectionXRanges = sections.map(s => ({ x0: s.x, x1: s.x + s.width }));
    for (const f of allFrames) {
      if (artboards.includes(f)) continue;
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
  async function verifyNoOverlap(cardIds, page = figma.currentPage) {
    const cards = (await Promise.all(cardIds.map(id => figma.getNodeByIdAsync(id)))).filter(Boolean);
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
  function placeAbove(card, artboardTopY, gap = 24) {
    card.y = artboardTopY - card.height - gap;
  }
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
  function pickStageFlag(frame, pageName) {
    if (!frame) return null;
    const fname = (frame.name || "").toLowerCase().trim();
    const pname = (pageName || "").toLowerCase().trim();
    if (CONTEXT_PAGE_KEYWORDS.some(k => pname.includes(k))) return "META";
    if (fname === ":::" || fname === "---" || fname === "" || fname.startsWith(":::")) {
      return "META";
    }
    if ((frame.width || 0) < META_MIN_WIDTH) return null;
    for (const k of CONTEXT_FRAME_KEYWORDS) {
      if (fname === k || fname.startsWith(k + " ") || fname.startsWith(k + ":")) {
        return "META";
      }
    }
    return null;
  }
  const NS = "uxcritique";  // shared-plugin-data namespace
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
  function tagMatches(tag, passKey, artboardId) {
    if (!tag) return false;
    if (passKey && tag.passKey !== passKey) return false;
    if (artboardId && tag.artboardId && tag.artboardId !== artboardId) return false;
    return true;
  }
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
  return {
    COLOR, SEVERITY, BIAS, FONTS, KB_VIEWER_BASE,
    CONTEXT_FRAME_KEYWORDS, CONTEXT_PAGE_KEYWORDS, META_MIN_WIDTH,
    rgb, solid, txt, vstack, innerWidth,
    preLoadFonts,
    get monoFamily() { return monoFamily; },
    buildBriefCard, buildIssueCard, buildSolidCard, buildGapCard,
    buildFlowUserContextCard, buildOverallAssessmentCard,
    isCritiqueZone, absoluteBounds, preScanLayout, verifyNoOverlap, placeAbove,
    tagManaged, readTag, isManaged, previewClear, clearManagedChildren,
    findManagedContainer, ensurePassContainer, ensureFlowContainer, cleanupPass,
    pickStageFlag,
  };
})();
