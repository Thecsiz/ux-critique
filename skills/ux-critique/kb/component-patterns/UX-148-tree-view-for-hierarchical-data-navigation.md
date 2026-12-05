---
id: UX-148
title: Tree View for Hierarchical Data Navigation
category: Component Patterns
subcategory: Navigation
tags: [navigation, visual-hierarchy, progressive-disclosure]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Common component pattern that most product teams will encounter in primary workflows"
---

# UX-148 — Tree View for Hierarchical Data Navigation

**Category:** Component Patterns · Navigation
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Tree view anatomy — file system example:
┌──────────────────────────────────────────────────────────────┐
│  📁 Projects                                    [+] [···]   │
│  ▾ 📁 Acme Redesign                             [+] [···]   │[1]
│    ▾ 📁 Assets                                  [+] [···]   │[2]
│      │  📄 logo-primary.svg                         [···]   │
│      │  📄 logo-dark.svg                            [···]   │
│      └  📄 icons-v2.fig                             [···]   │
│    ▸ 📁 Mockups                                 [+] [···]   │[3]
│    ▸ 📁 Exports                                 [+] [···]   │
│  ▸ 📁 Beta Launch                               [+] [···]   │[4]
│  ▸ 📁 Gamma LLC                                 [+] [···]   │
└──────────────────────────────────────────────────────────────┘
[1] ▾ Open/expanded folder — contents visible below
[2] Indentation encodes nesting depth — 16-20px per level
[3] ▸ Closed/collapsed folder — click to expand
[4] Root-level item — same depth as other roots
```

---

## Context
Use tree views for file system navigation, project/folder hierarchies, category navigation with subcategories, org charts with interactive elements, and any data structure with 2+ levels of meaningful nesting. Appropriate when users need to navigate to specific nodes and the full hierarchy is useful context.

## What & Why
Tree views are the canonical representation for hierarchical data where users need to:
1. Navigate to a specific node within the hierarchy
2. Understand the hierarchy's structure and their position within it
3. Perform operations at specific hierarchy levels (create, rename, move items at the folder level vs. the file level)

The expand/collapse mechanism implements progressive disclosure appropriate to hierarchy: users reveal only the subtrees they need, keeping the overall view manageable even for deep hierarchies.

Gestalt's Law of Common Region and uniform connectedness (UX-116, UX-118) explain why tree views work perceptually: indentation creates implicit regions, and vertical lines (where used) create connectedness that encodes the parent-child relationship visually.

Key design decisions for tree views:
- **Indent consistently.** 16-20px per level. Inconsistent indentation breaks the depth encoding.
- **Clear expand/collapse affordance.** Chevron or triangle icon, rotated 90° when expanded. Clicking the icon expands without navigating. Clicking the label navigates.
- **Visual distinction for different node types.** Folders vs. files, categories vs. items — use icon variation to distinguish.
- **Depth limit.** Tree views become unusable beyond 4-5 nesting levels. If your hierarchy runs deeper, provide a breadcrumb path or a search filter.

## How to Implement
1. **Separate expand/collapse from navigation.** The expand icon expands the node; the label navigates to the node's content. These are distinct interactions. Don't make clicking the entire row both expand and navigate.
2. **Persist expanded state.** When a user navigates away and returns, the tree should be in the same expanded state. Resetting to fully-collapsed on every visit erodes usability.
3. **Highlight the active node.** The currently selected or active item should have a persistent selected state (background fill, brand color). Users must always know where they are in the tree.
4. **Support keyboard navigation.** Arrow keys to navigate up/down, Right to expand, Left to collapse, Enter to navigate/select. Required for accessibility and power user efficiency.
5. **Add context menus to nodes.** Right-click or ··· kebab menu on each node for node-level actions (rename, delete, move, duplicate). These belong on the node, not in a global toolbar.
6. **Show loading indicators for lazy-loaded nodes.** If child nodes are fetched on expand, show a spinner at the indent level while loading. Never show an empty expanded node.
7. **Provide a search/filter for deep hierarchies.** When a tree can be 50+ nodes, "find in tree" search that highlights matching nodes and auto-expands their parents is essential.

## Sources
- Nielsen Norman Group — "Tree View Navigation" (nngroup.com)
- Google Material Design — "Navigation Drawer" (m3.material.io/components/navigation-drawer)
- Apple Human Interface Guidelines — "Outline Views" (developer.apple.com/design)
- W3C WAI — "Tree View Pattern" (w3.org/WAI/ARIA/apg/patterns/treeview)
- Cooper, A. — *About Face: The Essentials of Interaction Design* (2014), Wiley
