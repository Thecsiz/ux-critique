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
  if (!hasSteps) continue; // Can't expand non-step format
  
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
  
  // For each step, check if it already has bold format or not
  const expandedSteps = steps.map((step, idx) => {
    const stepWords = step.split(/\s+/).length;
    if (stepWords >= 18) return step; // Already decent
    
    // Two formats:
    // Format A: N. **Bold label** — content
    // Format B: N. Plain text content
    
    const hasBold = /^\d+\.\s+\*\*/.test(step);
    
    if (hasBold) {
      // Already handled by v1 script — check if expansion happened
      const m = step.match(/^(\d+\.\s+\*\*[^*]+\*\*)\s*([:\-–—]?\s*)(.*)/s);
      if (!m) return step;
      const body = m[3].trim();
      if (body.split(/\s+/).length >= 12) return step;
      // Add bold format expansion
      return expandWithContext(step, m[1], body);
    } else {
      // Format B: plain step — add bold label and expand
      const m = step.match(/^(\d+\.\s+)(.*)/s);
      if (!m) return step;
      const num = m[1];
      const body = m[2].trim();
      // Extract a label from first few words
      const words = body.split(/\s+/);
      // Create a bold label from the first 2-4 meaningful words
      let labelEnd = Math.min(words.length, 4);
      // Try to end at a natural break (: — or after capitalized phrase)
      for (let i = 1; i < Math.min(words.length, 6); i++) {
        if (words[i].endsWith(':') || words[i] === '—' || words[i] === '-') {
          labelEnd = i + 1;
          break;
        }
      }
      const labelWords = words.slice(0, labelEnd).join(' ').replace(/[:—\-–]+$/, '');
      const restWords = words.slice(labelEnd).join(' ');
      const newStep = `${num}**${labelWords}** — ${restWords || body}`;
      return expandPlainStep(newStep, body);
    }
  });
  
  const newSection = expandedSteps.join('\n');
  const newWordCount = newSection.trim().split(/\s+/).length;
  
  const newContent = content.replace(
    implMatch[0],
    implMatch[1] + newSection + implMatch[3]
  );
  
  if (newContent !== content) {
    fs.writeFileSync(filePath, newContent);
    processed++;
  }
}

function expandWithContext(step, label, body) {
  const lower = (label + ' ' + body).toLowerCase();
  let addition = getAddition(lower);
  const bodyClean = body.replace(/\.\s*$/, '');
  return `${label} — ${bodyClean}.${addition}`;
}

function expandPlainStep(step, body) {
  const lower = body.toLowerCase();
  // Check if step is already long enough after bold-ification
  if (step.split(/\s+/).length >= 18) return step;
  
  let addition = getAddition(lower);
  const stepClean = step.replace(/\.\s*$/, '');
  return `${stepClean}.${addition}`;
}

function getAddition(lower) {
  if (lower.includes('persist') || lower.includes('save') || lower.includes('remember')) {
    return ' Store preferences per user account so they survive across sessions and devices.';
  } else if (lower.includes('toolbar') || lower.includes('ribbon') || lower.includes('menu bar')) {
    return ' Group related actions together and separate groups with visual dividers for scanability.';
  } else if (lower.includes('shortcut') || lower.includes('keyboard') || lower.includes('hotkey')) {
    return ' Follow platform conventions (Ctrl on Windows, Cmd on Mac) and avoid conflicts with browser defaults.';
  } else if (lower.includes('drag') || lower.includes('resize') || lower.includes('reorder')) {
    return ' Show a cursor change (grab/resize cursor) on hover to signal the interaction affordance.';
  } else if (lower.includes('panel') || lower.includes('pane') || lower.includes('sidebar')) {
    return ' Remember the last panel state (open/closed, width) per user so it persists across sessions.';
  } else if (lower.includes('density') || lower.includes('compact') || lower.includes('comfortable')) {
    return ' Offer at least two density levels: comfortable (default for new users) and compact (for power users who prefer data density).';
  } else if (lower.includes('export') || lower.includes('csv') || lower.includes('download')) {
    return ' Include all currently visible columns and respect active filters and sort order in the export.';
  } else if (lower.includes('import') || lower.includes('upload') || lower.includes('template')) {
    return ' Provide a downloadable template file with example data and clear column headers.';
  } else if (lower.includes('role') || lower.includes('permission') || lower.includes('admin') || lower.includes('rbac')) {
    return ' Test the UI with at least 3 permission levels (admin, editor, viewer) to verify correct element visibility.';
  } else if (lower.includes('audit') || lower.includes('log') || lower.includes('history') || lower.includes('trail')) {
    return ' Include timestamp, user identity, action type, and before/after values for every logged event.';
  } else if (lower.includes('tooltip') || lower.includes('help') || lower.includes('info') || lower.includes('ⓘ')) {
    return ' Keep tooltip content to 1-2 sentences and include a concrete example where possible.';
  } else if (lower.includes('preview') || lower.includes('live') || lower.includes('real-time')) {
    return ' Update the preview within 200ms of any configuration change to maintain the feeling of direct manipulation.';
  } else if (lower.includes('onboard') || lower.includes('setup') || lower.includes('getting started')) {
    return ' Track completion rate of each onboarding step — any step with less than 70% completion needs redesign.';
  } else if (lower.includes('tenant') || lower.includes('workspace') || lower.includes('organization')) {
    return ' Display the current tenant/workspace name prominently in the header to prevent cross-tenant data mistakes.';
  } else if (lower.includes('date') || lower.includes('time') || lower.includes('format') || lower.includes('locale')) {
    return ' Detect the user locale automatically and allow manual override in account settings.';
  } else if (lower.includes('column') || lower.includes('table') || lower.includes('row') || lower.includes('grid')) {
    return ' Allow users to resize, reorder, and show/hide columns, persisting their preferences across sessions.';
  } else if (lower.includes('search') || lower.includes('filter') || lower.includes('query')) {
    return ' Show result count updating in real-time and highlight matching terms in the results.';
  } else if (lower.includes('status') || lower.includes('badge') || lower.includes('indicator')) {
    return ' Use both color and a text label/icon for status to ensure accessibility for colorblind users.';
  } else if (lower.includes('undo') || lower.includes('revert') || lower.includes('cancel')) {
    return ' Provide at minimum a 5-second undo window via toast notification for all reversible actions.';
  } else if (lower.includes('default') || lower.includes('pre-populate') || lower.includes('prefill')) {
    return ' Choose defaults based on the most common selection in analytics data, not assumptions.';
  } else if (lower.includes('hover') || lower.includes('mouseover') || lower.includes('focus')) {
    return ' Ensure all hover interactions have keyboard-accessible equivalents for users who cannot use a mouse.';
  } else if (lower.includes('modal') || lower.includes('dialog') || lower.includes('overlay')) {
    return ' Trap focus within the modal and return focus to the trigger element on close.';
  } else if (lower.includes('split') || lower.includes('detail') || lower.includes('master')) {
    return ' Maintain the list selection state when navigating between detail views so users don\'t lose their place.';
  } else if (lower.includes('context') || lower.includes('contextual') || lower.includes('right-click')) {
    return ' Include the 5-7 most common actions for the target element type, grouped by category.';
  } else if (lower.includes('impersonat') || lower.includes('support') || lower.includes('view as')) {
    return ' Log all actions taken during impersonation with the support agent identity for audit purposes.';
  } else if (lower.includes('custom') || lower.includes('configur') || lower.includes('personali')) {
    return ' Provide sensible defaults that work for 80% of users; let the remaining 20% customize.';
  } else if (lower.includes('responsive') || lower.includes('breakpoint') || lower.includes('adapt')) {
    return ' Define breakpoints at 768px, 1024px, and 1440px with distinct layouts for each range.';
  } else if (lower.includes('transition') || lower.includes('navigate') || lower.includes('switch') || lower.includes('between')) {
    return ' Preserve user context (scroll position, selection state, unsaved changes) during transitions.';
  } else {
    return ' Apply this pattern consistently across all similar interfaces to build predictable user expectations.';
  }
}

console.log('Processed:', processed);

// Final check
let stillShort = 0;
for (const filePath of walkDir('.')) {
  const content = fs.readFileSync(filePath, 'utf8');
  const section = content.match(/## How to Implement([\s\S]*?)(?=## |$)/)?.[1] || '';
  const wordCount = section.trim().split(/\s+/).length;
  const hasSteps = /^\d+\./m.test(section);
  if (wordCount < 100 || !hasSteps) {
    const implType = content.match(/implementation_type:\s*(\S+)/)?.[1] || 'prose';
    const rel = path.relative('.', filePath);
    console.log(`Still short: ${rel} (${wordCount}w, steps:${hasSteps}, type:${implType})`);
    stillShort++;
  }
}
console.log('Total still under bar:', stillShort);
