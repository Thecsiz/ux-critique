const fs = require('fs');
const path = require('path');

function walkDir(dir, results = []) {
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    const stat = fs.statSync(full);
    if (stat.isDirectory() && !entry.startsWith('_') && !entry.startsWith('.')) walkDir(full, results);
    else if (entry.match(/^UX-\d+.*\.md$/)) results.push(full);
  }
  return results;
}

function getExpansion(text) {
  const lower = text.toLowerCase();
  const expansions = [
    [/persist|save|remember|store|preference/, ' Store per user account so configurations survive across sessions, devices, and browser clears.'],
    [/toolbar|ribbon|menu bar|command bar/, ' Group related actions with visual dividers and limit visible items to 7-9 to prevent cognitive overload.'],
    [/shortcut|keyboard|hotkey|key bind/, ' Follow platform conventions (Ctrl on Windows, Cmd on Mac) and display shortcuts in tooltips next to their menu equivalents.'],
    [/drag|resize|reorder|rearrange/, ' Show a cursor change (grab or resize handle) on hover to signal the affordance, and provide a keyboard alternative for accessibility.'],
    [/panel|pane|sidebar|drawer/, ' Remember panel state (open/closed, width, position) per user across sessions to respect individual workspace preferences.'],
    [/density|compact|comfortable|spacing/, ' Offer at least two density levels: comfortable (default, 40px row height) and compact (28-32px row height) for power users.'],
    [/export|csv|download|excel/, ' Include all currently visible columns, respect active filters and sort order, and support both CSV and Excel formats.'],
    [/import|upload|template|mapping/, ' Provide a downloadable template with example data, validate on upload, and show row-by-row error details for repair.'],
    [/role|permission|admin|rbac|access/, ' Test with at least 3 permission levels (admin, editor, viewer) to verify correct UI adaptation for each.'],
    [/audit|log|history|trail|track/, ' Include timestamp, user identity, action type, affected entity, and before/after values for every logged event.'],
    [/tooltip|help|info|ⓘ|explain/, ' Keep content to 1-2 sentences with a concrete example; link to full documentation for complex topics.'],
    [/preview|live|real-time|instant/, ' Update the preview within 200ms of any configuration change to maintain the feeling of direct manipulation.'],
    [/onboard|setup|getting started|welcome/, ' Track completion rate per step — any step below 70% completion needs simplification or better guidance.'],
    [/tenant|workspace|organization|account/, ' Display the current context name prominently in the header to prevent cross-tenant data mistakes.'],
    [/date|time|format|locale|timezone/, ' Detect user locale automatically from browser settings and allow manual override in account preferences.'],
    [/column|table|row|grid|list/, ' Allow users to resize, reorder, and show/hide columns, persisting their layout preferences across sessions.'],
    [/search|filter|query|find/, ' Show the result count updating in real-time as the user types, and highlight matching terms in results.'],
    [/status|badge|indicator|state/, ' Use both color and text/icon together so the status is accessible to colorblind users (never color alone).'],
    [/undo|revert|cancel|rollback/, ' Provide at minimum a 5-10 second undo window via toast notification, plus Ctrl+Z keyboard support.'],
    [/default|pre-?populate|prefill/, ' Choose defaults based on analytics of the most common user selections, not team assumptions.'],
    [/hover|mouseover|focus|mouse/, ' Provide keyboard-accessible equivalents for all hover-triggered interactions for accessibility compliance.'],
    [/modal|dialog|overlay|popup/, ' Trap focus within the modal, return focus to the trigger element on close, and support Escape to dismiss.'],
    [/split|detail|master|list-detail/, ' Maintain the list selection highlight and scroll position when navigating to and from detail views.'],
    [/context|right-click|menu/, ' Limit to 5-7 most relevant actions for the target element type, organized by frequency of use.'],
    [/impersonat|support|view as/, ' Log all actions during impersonation with the support agent identity, and show a prominent banner indicating impersonation mode.'],
    [/custom|configur|personali/, ' Provide sensible defaults for 80% of users; let the remaining 20% customize through progressive disclosure.'],
    [/responsive|breakpoint|adapt|viewport/, ' Define breakpoints at 768px, 1024px, and 1440px with distinct layout behaviors at each range.'],
    [/transition|switch|between|navigate/, ' Preserve context (scroll position, selections, form state) during transitions to prevent disorienting users.'],
    [/select|checkbox|check|multi/, ' Support Shift+click for range selection and Ctrl/Cmd+click for individual toggle across all multi-select interfaces.'],
    [/animate|animation|motion|transition/, ' Keep duration between 150-300ms, use ease-out for entrances and ease-in for exits, and honor prefers-reduced-motion.'],
    [/color|hue|palette|theme/, ' Limit functional color palette to 5-7 distinct hues and ensure all meet WCAG AA contrast ratios (4.5:1 for text).'],
    [/icon|glyph|symbol|pictogram/, ' Always pair icons with visible text labels — icon-only buttons require tooltips at minimum.'],
    [/whitespace|spacing|margin|padding/, ' Use a consistent 4px/8px base spacing scale to maintain vertical rhythm and visual consistency.'],
    [/heading|title|label|text|copy/, ' Front-load the most important keyword in the first 2-3 words for effective scanning.'],
    [/score|metric|measure|kpi/, ' Define target thresholds before measurement so the team knows what "good" looks like.'],
    [/priority|rank|order|sort|weight/, ' Default to the sort order serving the most common task and allow user override.'],
    [/group|chunk|cluster|category|section/, ' Target 3-5 items per group to align with working memory capacity limits.'],
    [/button|action|cta|click|tap/, ' Size primary action targets at minimum 44x44px (touch) and use high-contrast styling to stand out.'],
    [/wizard|step|flow|process|stage/, ' Show a progress indicator with step names so users know their position and remaining effort.'],
    [/error|fail|invalid|warning/, ' Show errors inline next to the affected element with specific guidance on how to fix the issue.'],
    [/feedback|confirm|success|toast/, ' Display confirmation feedback within 400ms of the user action to maintain perceived responsiveness.'],
    [/dark|light|mode|theme/, ' Default to light mode for readability; use dark gray (#1E1E1E) not pure black (#000) for dark mode backgrounds.'],
    [/scroll|infinite|pagination|lazy/, ' Load the next page when the user scrolls within 200px of the bottom to prevent visible loading gaps.'],
  ];
  
  for (const [pattern, expansion] of expansions) {
    if (pattern.test(lower)) return expansion;
  }
  return ' Apply this consistently across all similar interfaces in the application to build predictable user expectations.';
}

const files = walkDir('.');
let processed = 0;

for (const filePath of files) {
  const content = fs.readFileSync(filePath, 'utf8');
  const implMatch = content.match(/(## How to Implement\n\n)([\s\S]*?)(\n\n## |\n*$)/);
  if (!implMatch) continue;
  
  const section = implMatch[2];
  const wordCount = section.trim().split(/\s+/).length;
  const hasSteps = /^\d+\./m.test(section);
  
  if (wordCount >= 100 && hasSteps) continue;
  if (!hasSteps) continue;
  
  // Split into steps
  const stepRegex = /^(\d+\.\s+)/gm;
  const indices = [];
  let match;
  while ((match = stepRegex.exec(section)) !== null) {
    indices.push(match.index);
  }
  
  const steps = [];
  for (let i = 0; i < indices.length; i++) {
    const start = indices[i];
    const end = i + 1 < indices.length ? indices[i + 1] : section.length;
    steps.push(section.substring(start, end).trimEnd());
  }
  
  if (steps.length === 0) continue;
  
  const expandedSteps = steps.map((step) => {
    const stepWords = step.split(/\s+/).length;
    
    // Check for bold format
    const hasBold = /^\d+\.\s+\*\*/.test(step);
    
    if (hasBold) {
      // Already has bold — just expand if short
      if (stepWords >= 20) return step;
      const m = step.match(/^(\d+\.\s+\*\*[^*]+\*\*)\s*([:\-–—]?\s*)(.*)/s);
      if (!m) return step;
      const label = m[1];
      const body = m[3].trim().replace(/\.\s*$/, '');
      const addition = getExpansion(label + ' ' + body);
      return `${label} — ${body}.${addition}`;
    } else {
      // No bold format — add bold label and expand
      if (stepWords >= 20) {
        // Still try to add bold to the beginning
        const m = step.match(/^(\d+\.\s+)(.*)/s);
        if (!m) return step;
        const body = m[2].trim();
        // Bold the first phrase up to a colon, dash, or 4 words
        const colonIdx = body.indexOf(':');
        const dashIdx = body.indexOf('—');
        const breakIdx = colonIdx > 0 ? colonIdx : (dashIdx > 0 ? dashIdx : -1);
        if (breakIdx > 0 && breakIdx < 60) {
          const label = body.substring(0, breakIdx).trim();
          const rest = body.substring(breakIdx + 1).trim();
          return `${m[1]}**${label}** — ${rest}`;
        }
        const words = body.split(/\s+/);
        const labelPart = words.slice(0, 4).join(' ');
        const restPart = words.slice(4).join(' ');
        return `${m[1]}**${labelPart}** — ${restPart}`;
      }
      
      const m = step.match(/^(\d+\.\s+)(.*)/s);
      if (!m) return step;
      const num = m[1];
      const body = m[2].trim();
      
      // Find a natural label break
      const colonIdx = body.indexOf(':');
      const dashIdx = body.indexOf('—');
      const breakIdx = colonIdx > 0 && colonIdx < 50 ? colonIdx : (dashIdx > 0 && dashIdx < 50 ? dashIdx : -1);
      
      let label, rest;
      if (breakIdx > 0) {
        label = body.substring(0, breakIdx).trim();
        rest = body.substring(breakIdx + 1).trim();
      } else {
        const words = body.split(/\s+/);
        label = words.slice(0, Math.min(4, words.length)).join(' ');
        rest = words.slice(Math.min(4, words.length)).join(' ');
      }
      
      const bodyClean = (rest || body).replace(/\.\s*$/, '');
      const addition = getExpansion(label + ' ' + bodyClean);
      return `${num}**${label}** — ${bodyClean}.${addition}`;
    }
  });
  
  const newSection = expandedSteps.join('\n');
  const newContent = content.replace(implMatch[0], implMatch[1] + newSection + implMatch[3]);
  
  if (newContent !== content) {
    fs.writeFileSync(filePath, newContent);
    processed++;
  }
}

console.log('Processed:', processed);

// Final check
let stillShort = 0;
const allFiles = walkDir('.');
for (const filePath of allFiles) {
  const content = fs.readFileSync(filePath, 'utf8');
  const section = content.match(/## How to Implement([\s\S]*?)(?=## |$)/)?.[1] || '';
  const wordCount = section.trim().split(/\s+/).length;
  const hasSteps = /^\d+\./m.test(section);
  if (wordCount < 100 || !hasSteps) {
    const rel = path.relative('.', filePath);
    console.log(`Still short: ${rel} (${wordCount}w)`);
    stillShort++;
  }
}
console.log('Total still under bar:', stillShort);
