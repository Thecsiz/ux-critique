---
id: UX-585
title: "Gratuitous Redundancy — UI Trap (Habituating Tenet)"
category: Usability Heuristics
subcategory: Language & Conventions
tags: [consistency, cognitive-load, simplicity, navigation, affordance]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Duplicate paths to the same action create decision overhead and erode confidence — consolidating them improves clarity immediately"
---

# UX-585 — Gratuitous Redundancy — UI Trap (Habituating Tenet)

**Category:** Usability Heuristics · Language & Conventions
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Gratuitous Redundancy trap — 4 ways to do the same thing:
  ┌──────────────────────────────────────┐
  │  Toolbar: [Save] [Save Draft]        │
  │  ─────────────────────────────────── │
  │  ┌────────────────────────────────┐  │
  │  │ Document Title                 │  │
  │  │                                │  │
  │  │ (content area)                 │  │
  │  │                                │  │
  │  └────────────────────────────────┘  │
  │  Menu: File > Save                   │
  │  Menu: File > Save Document          │
  │  Sidebar: [ 💾 Save ]               │
  │  Footer:  [ Save Changes ]           │
  │                                      │
  │  (user asks: "Are these the same?    │
  │   Does 'Save Draft' do something     │
  │   different from 'Save'?")           │
  └──────────────────────────────────────┘

✓ Fixed — one primary action, one shortcut:
  ┌──────────────────────────────────────┐
  │  Toolbar:              [ Save ] ⌘S   │
  │  ─────────────────────────────────── │
  │  ┌────────────────────────────────┐  │
  │  │ Document Title                 │  │
  │  │                                │  │
  │  │ (content area)                 │  │
  │  │                                │  │
  │  └────────────────────────────────┘  │
  │                                      │
  │  Status: Draft saved ✓               │
  │  (autosave handles the rest —        │
  │   one visible save + one shortcut)   │
  └──────────────────────────────────────┘
```

---

## Context

The **Gratuitous Redundancy** trap is one of four traps under the **Habituating** tenet in the UI Tenets & Traps framework (Medlock & Herbst, 2017). It fires when multiple cues are presented for the same action, creating confusion about whether the duplicate controls do the same thing or something subtly different.

Note that this trap is about *gratuitous* redundancy — redundancy that adds no value and only creates confusion. Strategic redundancy (a keyboard shortcut alongside a toolbar button, or a contextual action that duplicates a menu item) is a legitimate power-user pattern. The trap fires when the redundancy is excessive, uses inconsistent labels, or appears in contexts where it introduces doubt.

The distinction matters: Ctrl+S and a Save button are both ways to save, but one is a discovery path (button) and the other is an efficiency path (shortcut). Having four differently-labeled save buttons in four different locations is gratuitous — it wastes screen space, creates visual noise, and most importantly, makes users wonder if each button does something different.

## What & Why

Gratuitous redundancy impairs the learning process that the Habituating tenet is designed to support:

- **The "is this the same?" question** — When users see "Save," "Save Draft," "Save Document," and "Save Changes" in the same interface, they cannot be sure these are identical. They spend cognitive effort comparing labels, testing each button, or searching documentation to understand the difference. Often there is no difference — but the user can't know that.
- **Decision overhead** — Hick's Law applies: more options, even redundant ones, increase decision time. Users pause to choose between equivalent paths when they should be executing their task without thinking.
- **Visual noise** — Duplicate controls consume screen real estate and compete for attention with unique, important elements. They reduce the signal-to-noise ratio of the interface.
- **Maintenance burden** — Redundant UI elements often drift apart over time. A developer updates the toolbar Save button to add validation but forgets the footer Save button. Now the controls genuinely are different, and users encounter inconsistent behavior.

**When redundancy is appropriate vs. gratuitous:**

| Appropriate | Gratuitous |
|-------------|------------|
| Toolbar button + keyboard shortcut | 3 buttons labeled differently for the same action |
| Context menu + toolbar action | Same action in sidebar AND toolbar AND menu AND footer |
| Touch gesture + visible button | "Submit" and "Send" both on the same form |
| Top and bottom pagination on long lists | Duplicate nav items in header and sidebar |

## How to Implement

**Audit for duplicates — one primary, one shortcut**

```jsx
// ✗ Gratuitous: multiple save affordances with different labels
<Toolbar>
  <Button>Save</Button>
  <Button>Save Draft</Button>
</Toolbar>
<Sidebar>
  <Button icon={<Save />}>Save Document</Button>
</Sidebar>
<Footer>
  <Button>Save Changes</Button>
</Footer>

// ✓ Consolidated: one visible button + keyboard shortcut + autosave
function DocumentEditor() {
  const saveStatus = useAutosave(content, saveFn);

  return (
    <>
      <Toolbar>
        <SaveButton status={saveStatus} shortcut="⌘S" />
      </Toolbar>
      <EditorArea content={content} onChange={setContent} />
      <StatusBar>
        <SaveIndicator status={saveStatus} />
      </StatusBar>
    </>
  );
}
```

**Use consistent labels for the same action everywhere**

```jsx
// ✗ Bad: same action, different labels
<Button>Remove</Button>      // in list view
<Button>Delete</Button>      // in detail view
<MenuItem>Trash</MenuItem>   // in context menu

// ✓ Good: one label for one action
const ACTION_LABELS = {
  delete: 'Delete',
  save: 'Save',
  share: 'Share',
} as const;

// Use the same label everywhere
<Button>{ACTION_LABELS.delete}</Button>
<MenuItem>{ACTION_LABELS.delete}</MenuItem>
```

**Progressive disclosure instead of showing everything**

When you have multiple legitimate actions that are related but not identical, use progressive disclosure:

```jsx
// Instead of showing Save, Save As, Save Copy, Export all at once:
function SaveMenu() {
  return (
    <DropdownMenu>
      <DropdownTrigger>
        <Button>Save ⌘S</Button>
      </DropdownTrigger>
      <DropdownContent>
        <DropdownItem>Save as...</DropdownItem>
        <DropdownItem>Save a copy</DropdownItem>
        <DropdownItem>Export</DropdownItem>
      </DropdownContent>
    </DropdownMenu>
  );
}
```

**Design principles for eliminating gratuitous redundancy:**
- Each action should have one primary affordance and optionally one keyboard shortcut.
- If the same action appears in multiple places, use the exact same label everywhere.
- Before adding a new button, check if the action is already accessible elsewhere on the same screen.
- When consolidating, keep the most discoverable instance and remove the rest.

## Sources

- Medlock, M. & Herbst, S. — UI Tenets & Traps Framework (uitraps.com)
- Hick, W.E. — On the Rate of Gain of Information (Quarterly Journal of Experimental Psychology, 1952)
- Norman, D. — The Design of Everyday Things, Chapter 4: Knowing What to Do (2013)
- Tidwell, J. — Designing Interfaces, Chapter 1: What Users Do (2010)
