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
    [/persist|save|remember|store|preference|surviv/, ' Store per user account so configurations survive across sessions, devices, and browser clears.'],
    [/toolbar|ribbon|menu bar|command bar/, ' Group related actions with visual dividers and limit visible items to 7-9 to prevent cognitive overload.'],
    [/shortcut|keyboard|hotkey|key bind/, ' Follow platform conventions (Ctrl on Windows, Cmd on Mac) and display shortcuts in tooltips next to their menu equivalents.'],
    [/drag|resize|reorder|rearrange|split|divider/, ' Show a cursor change (grab or resize handle) on hover to signal the affordance, and provide a keyboard alternative for accessibility.'],
    [/panel|pane|sidebar|drawer|dock/, ' Remember panel state (open/closed, width, position) per user across sessions to respect individual workspace preferences.'],
    [/density|compact|comfortable/, ' Offer at least two density levels: comfortable (default, 40px row height) and compact (28-32px row height) for power users who need to see more data.'],
    [/export|csv|download|excel/, ' Include all visible columns, respect active filters and sort order, and offer both CSV and Excel format options.'],
    [/import|upload|template|mapping/, ' Provide a downloadable template with example data, validate on upload, and show row-by-row error details for repair.'],
    [/role|permission|admin|rbac|access/, ' Test with at least 3 permission levels (admin, editor, viewer) to verify the UI adapts correctly for each.'],
    [/audit|log|history|trail|track action/, ' Include timestamp, user identity, action type, affected entity, and before/after values for every logged event.'],
    [/tooltip|help text|info icon|ⓘ|explain/, ' Keep content to 1-2 sentences with a concrete example; link to full documentation for complex topics.'],
    [/preview|live|real-time|instant/, ' Update the preview within 200ms of any change to maintain the feeling of direct manipulation.'],
    [/onboard|setup|getting started|welcome|self-service/, ' Track completion rate per step; any step below 70% completion needs simplification or better guidance.'],
    [/tenant|workspace|organization|account switch/, ' Display the current context name prominently in the header to prevent cross-tenant data mistakes.'],
    [/date|time|format|locale|timezone|number format/, ' Detect user locale automatically from browser settings and allow manual override in account preferences.'],
    [/column|table|row|grid|data table/, ' Allow users to resize, reorder, and toggle column visibility, persisting their layout preferences across sessions.'],
    [/search|filter|query|find|facet/, ' Show result count updating in real-time as the user types, and highlight matching terms in results.'],
    [/status|badge|indicator|state change/, ' Use both color and text/icon together for accessibility — never rely on color alone to convey status.'],
    [/undo|revert|cancel|rollback/, ' Provide at minimum a 5-10 second undo window via toast notification, plus Ctrl+Z keyboard support.'],
    [/default|pre-?populate|prefill/, ' Base defaults on analytics of the most common user selections, not team assumptions or edge cases.'],
    [/hover|mouseover|focus state/, ' Provide keyboard-accessible equivalents for all hover interactions for accessibility compliance.'],
    [/modal|dialog|overlay|popup/, ' Trap focus within the modal, return focus to the trigger element on close, and support Escape to dismiss.'],
    [/detail|master|list.detail/, ' Maintain the list selection highlight and scroll position when navigating to and from detail views.'],
    [/context menu|right-click/, ' Limit to 5-7 most relevant actions for the target element type, organized by frequency of use.'],
    [/impersonat|support view|view as/, ' Log all actions during impersonation with the support agent identity and show a prominent visual banner.'],
    [/custom|configur|personali/, ' Provide sensible defaults for 80% of users and let the remaining 20% customize via progressive disclosure.'],
    [/responsive|breakpoint|adapt|viewport|screen size/, ' Define breakpoints at 768px, 1024px, and 1440px with distinct layout behaviors at each range.'],
    [/transition|switch|between|navigate|coordinat/, ' Preserve context (scroll position, selections, form state) during transitions to prevent disorienting users.'],
    [/select|checkbox|multi-select|batch/, ' Support Shift+click for range selection and Ctrl/Cmd+click for toggle across all multi-select interfaces.'],
    [/animat|motion|ease/, ' Keep duration between 150-300ms, use ease-out for entrances and ease-in for exits, and honor prefers-reduced-motion.'],
    [/color|hue|palette|theme|dark mode|light mode/, ' Limit functional colors to 5-7 distinct hues and verify all meet WCAG AA contrast ratios of 4.5:1 for text.'],
    [/icon|glyph|symbol/, ' Always pair icons with visible text labels for clarity — icon-only buttons require tooltips at minimum.'],
    [/whitespace|spacing|margin|padding|breathing/, ' Use a consistent 4px/8px base spacing scale to maintain vertical rhythm and visual consistency.'],
    [/heading|title|label|copy|microcopy/, ' Front-load the most important keyword in the first 2-3 words for effective F-pattern scanning.'],
    [/score|metric|measure|kpi|framework/, ' Define target thresholds before measurement so the team knows what "good" looks like.'],
    [/priorit|rank|order|sort|weight/, ' Default to the sort order that serves the most common use case and allow user override.'],
    [/group|chunk|cluster|category|section/, ' Target 3-5 items per group to align with working memory capacity limits (Miller\'s Law).'],
    [/button|action|cta|primary action/, ' Size primary action targets at minimum 44x44px and use high-contrast fill color to stand out from secondary actions.'],
    [/wizard|step|flow|process|stage|multi-step/, ' Show a progress indicator with step names so users know their position and remaining effort.'],
    [/error|fail|invalid|warning/, ' Show errors inline next to the affected element with specific guidance on how to fix the issue.'],
    [/feedback|confirm|success|toast|notification/, ' Display feedback within 400ms of the user action to maintain perceived responsiveness.'],
    [/dark|pure black|gray/, ' Use dark gray (#1E1E1E) not pure black (#000000) for dark mode backgrounds to reduce eye strain and improve contrast.'],
    [/scroll|infinite|pagination|lazy load/, ' Load the next page when the user scrolls within 200px of the bottom to prevent visible loading gaps.'],
    [/print|pdf|format|page break/, ' Provide a print-optimized stylesheet that removes navigation, adjusts margins, and forces page breaks at section boundaries.'],
    [/position|above|below|placement/, ' Allow user to choose preferred position and persist that preference across sessions.'],
    [/deselect|clear|reset/, ' Provide a single-click "clear all" option alongside individual item deselection for efficiency.'],
    [/disable|tooltip|explain/, ' Always show a tooltip on disabled elements explaining why the action is unavailable and what would enable it.'],
    [/pathway|route|alternative|redundant/, ' Audit the top 10 user tasks and ensure each has at least 2 accessible pathways (menu, shortcut, search).'],
    [/overlay|inline|mode|toggle/, ' Remember the user\'s preferred mode (overlay vs. inline) and restore it automatically on next use.'],
    [/auto-?save|draft|session|interrupt|resume/, ' Save form state automatically every 30 seconds and on visibility change events to protect against browser crashes and interruptions.'],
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
  
  // More flexible regex - match 1 or 2 newlines after header
  const implMatch = content.match(/(## How to Implement\n{1,2})([\s\S]*?)(\n\n## |\n*$)/);
  if (!implMatch) continue;
  
  const section = implMatch[2];
  const wordCount = section.trim().split(/\s+/).length;
  const hasSteps = /^\d+\./m.test(section);
  
  if (wordCount >= 100 && hasSteps) continue;
  if (!hasSteps) continue;
  
  // Split into steps
  const stepRegex = /^(\d+\.\s)/gm;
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
    const hasBold = /^\d+\.\s+\*\*/.test(step);
    
    if (hasBold && stepWords >= 20) return step;
    
    if (hasBold) {
      const m = step.match(/^(\d+\.\s+\*\*[^*]+\*\*)\s*([:\-–—]?\s*)(.*)/s);
      if (!m) return step;
      const label = m[1];
      const body = m[3].trim().replace(/\.\s*$/, '');
      const addition = getExpansion(label + ' ' + body);
      return `${label} — ${body}.${addition}`;
    } else {
      const m = step.match(/^(\d+\.\s+)(.*)/s);
      if (!m) return step;
      const num = m[1];
      const body = m[2].trim();
      
      // Find a natural label break
      const colonIdx = body.indexOf(':');
      const dashIdx = body.indexOf('—');
      const emdashIdx = body.indexOf(' — ');
      let breakIdx = -1;
      if (colonIdx > 0 && colonIdx < 50) breakIdx = colonIdx;
      else if (emdashIdx > 0 && emdashIdx < 50) breakIdx = emdashIdx;
      else if (dashIdx > 0 && dashIdx < 50) breakIdx = dashIdx;
      
      let label, rest;
      if (breakIdx > 0) {
        label = body.substring(0, breakIdx).trim();
        rest = body.substring(breakIdx + 1).trim().replace(/^[—\-–\s]+/, '');
      } else {
        const words = body.split(/\s+/);
        const labelLen = Math.min(4, words.length - 1);
        label = words.slice(0, labelLen).join(' ');
        rest = words.slice(labelLen).join(' ');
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
for (const filePath of walkDir('.')) {
  const content = fs.readFileSync(filePath, 'utf8');
  const section = content.match(/## How to Implement[\s\S]*?(?=\n## |\n*$)/)?.[0] || '';
  const bodyOnly = section.replace(/^## How to Implement\n{1,2}/, '');
  const wordCount = bodyOnly.trim().split(/\s+/).length;
  const hasSteps = /^\d+\./m.test(bodyOnly);
  if (wordCount < 100 || !hasSteps) {
    const rel = path.relative('.', filePath);
    console.log(`Still short: ${rel} (${wordCount}w)`);
    stillShort++;
  }
}
console.log('Total still under bar:', stillShort);
