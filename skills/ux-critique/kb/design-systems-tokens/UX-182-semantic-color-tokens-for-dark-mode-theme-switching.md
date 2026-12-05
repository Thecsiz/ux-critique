---
id: UX-182
title: Semantic Color Tokens for Dark Mode Theme Switching
category: Design Systems & Tokens
subcategory: Color & Theming
tags: [design-tokens, color, screen-reader]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Design system infrastructure that scales consistency across every component and screen"
---

# UX-182 — Semantic Color Tokens for Dark Mode Theme Switching

**Category:** Design Systems & Tokens · Color & Theming
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
PRIMITIVE LAYER           SEMANTIC LAYER              COMPONENT USAGE
┌──────────────┐         ┌─────────────────────┐     ┌────────────────────┐
│ blue-500     │────────▶│ color.action.primary │────▶│ Button background  │
│ blue-300     │────────▶│ (light: blue-500)    │     │                    │
│ gray-900     │────────▶│ (dark:  blue-300)    │     │                    │
│ gray-50      │         └─────────────────────┘     └────────────────────┘
│ red-600      │         ┌─────────────────────┐     ┌────────────────────┐
│ red-400      │────────▶│ color.feedback.error │────▶│ Input border error │
└──────────────┘         └─────────────────────┘     └────────────────────┘
       [1]                        [2]                          [3]
  raw values               role-based names            single token reference
```

---

## Context
Any product that supports both light and dark modes, or multiple themes. Specifically the moment a team realizes hardcoding `#1a73e8` in components makes theme-switching a find-and-replace nightmare.

## What & Why
The failure mode is using raw hex values or primitive tokens directly in components. When dark mode launches, every component must be individually updated. With 500 components, this is months of work — and it's wrong to do it that way.

The solution is a two-tier token architecture. The **primitive layer** defines the raw palette: `blue-500 = #1a73e8`, `blue-300 = #6ba3f5`. The **semantic layer** maps *roles* to *primitives per theme*: `color.action.primary` resolves to `blue-500` in light mode and `blue-300` in dark mode.

Components reference only semantic tokens. When the theme switches, the semantic tokens remap to different primitives. No component code changes. Zero migration cost.

This is the system used by Google Material Design's color system, Atlassian's Tokens API, and GitHub's Primer design system. Salesforce Lightning uses `slds-color__background-brand` rather than raw values for the same reason.

Semantic naming also encodes *intent*, not appearance. `color.feedback.error` communicates the role clearly. `red-600` communicates nothing about *when* to use it. This prevents misuse: a designer who knows what `color.surface.raised` means won't use it as a text color.

## How to Implement
1. Build the primitive palette: all colors your brand uses, named by hue and step (e.g., `neutral-100` through `neutral-900`)
2. Define semantic roles: surface, on-surface, primary, on-primary, error, on-error, border, muted, interactive, disabled
3. Create a mapping table: each semantic token maps to a primitive for light mode and a (usually different) primitive for dark mode
4. Implement as CSS custom properties, design tokens JSON, or Figma variable collections — all themes share the same semantic variable names, but values change per theme
5. Migrate components: replace all raw hex or primitive token references with semantic references
6. Enforce at review: no raw hex values in component code; lint rules or Figma library restrictions help

## Sources
- Google Material Design: Color system — m3.material.io/styles/color/system/overview
- Atlassian Design System: Design tokens — atlassian.design/foundations/design-tokens
- Microsoft Fluent Design: Color tokens — fluent2.microsoft.design/colors
