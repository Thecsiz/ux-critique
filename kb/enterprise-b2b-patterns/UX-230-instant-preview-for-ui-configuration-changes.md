---
id: UX-230
title: Instant Preview for UI Configuration Changes
category: Enterprise & B2B Patterns
subcategory: Admin & Configuration
tags: [feedback, configuration]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Admin configuration patterns apply to most SaaS products with organizational settings"
---

# UX-230 — Instant Preview for UI Configuration Changes

**Category:** Enterprise & B2B Patterns · Admin & Configuration
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
SPLIT PREVIEW: CONFIG LEFT, PREVIEW RIGHT
┌───────────────────────────────┬──────────────────────────────────┐
│ CONFIGURATION                 │ PREVIEW                    LIVE  │
│ ─────────────────────────────  │ ─────────────────────────────── │
│ Logo                          │                                  │
│ [Upload image]   ✓ Uploaded   │  ┌────────────────────────────┐ │
│                               │  │ [Logo]  My Company Portal   │ │
│ Brand Color                   │  │ ──────────────────────────  │ │
│ Primary:  [#2563EB ████]      │  │ [Primary colored button]    │ │
│ Background: [#F8FAFC ░░░░]   │  │ Welcome, Sarah              │ │
│                               │  └────────────────────────────┘ │
│ Custom Domain                 │  ↑ Updates in real time         │
│ [yourcompany.app.com    ]     │                                  │
│                               │                                  │
│ [Discard]         [Publish →] │ [Preview as: Admin ▾] [Mobile]  │
└───────────────────────────────┴──────────────────────────────────┘
```

---

## Context
B2B SaaS products with UI customization features — white-label branding, portal configuration, theme editors, notification template editors, form builders. Any admin configuration that has a visual output.

## What & Why
Configuration changes that affect the user-facing UI should always show a preview before publishing. Without preview, admins make changes, publish them, then navigate to the actual product to see the result — often discovering the color is wrong, the logo is too large, or the layout breaks on mobile.

Preview-before-publish has two key user benefits:
1. **Confidence**: admins can see exactly what they're about to publish — reduces anxiety about making mistakes
2. **Iteration speed**: edit → preview cycles take seconds instead of edit → publish → navigate → evaluate → navigate back → edit

The preview should be:
- **Real-time**: updates as the user types/adjusts, not on save
- **Accurate**: same rendering engine as the actual product — not a low-fidelity mockup
- **Multi-context**: preview as different user roles, preview on different device sizes
- **Isolated**: changes in preview mode don't affect live users until explicitly published

Figma Community, Shopify Theme Editor, and Webflow Designer all implement variants of this split preview pattern. Salesforce Experience Cloud's page builder uses an identical split-screen preview model.

## How to Implement
1. **Build a split-screen layout** — configuration panel on the left, live preview iframe/component on the right. Show a cursor change (grab or resize handle) on hover to signal the affordance, and provide a keyboard alternative for accessibility.
2. **Implement real-time preview** — debounced update (300ms after last change) renders changes in preview pane. Remember panel state (open/closed, width, position) per user across sessions to respect individual workspace preferences.
3. **Preview uses the actual** — rendering components, not a simulation — ensures accuracy. Update the preview within 200ms of any change to maintain the feeling of direct manipulation.
4. **Add role switcher** — "Preview as: [role]" dropdown to test permission-based UI variations. Test with at least 3 permission levels (admin, editor, viewer) to verify the UI adapts correctly for each.
5. **Add viewport switcher** — desktop / tablet / mobile preview sizes. Update the preview within 200ms of any change to maintain the feeling of direct manipulation.
6. **Publish action is explicit** — and separate from configuration changes — "Save draft" vs. "Publish to live". Store per user account so configurations survive across sessions, devices, and browser clears.
7. **Preserve draft state** — admins can save work-in-progress without publishing. Store per user account so configurations survive across sessions, devices, and browser clears.

## Sources
- Salesforce Experience Cloud: Theme Editor patterns — salesforce.com
- Shopify: Theme Editor UX — shopify.dev
- Nielsen Norman Group: Preview and WYSIWYG — nngroup.com/articles/wysiwyg
