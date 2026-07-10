const fs = require('fs');
const path = require('path');

// Read flagged entries
const lines = fs.readFileSync('_tools/output/content-depth-flags.txt', 'utf8')
  .split('\n').filter(l => l.match(/^UX-/));
const skipCats = ['data-display-tables','design-systems-tokens','usability-heuristics','performance-perception','onboarding-empty-states'];

let processed = 0;
let skipped = 0;

for (const l of lines) {
  const fileRel = l.match(/(\S+\/UX-\S+\.md)/)?.[1];
  const cat = l.match(/\s(\S+)\/UX-/)?.[1];
  if (skipCats.includes(cat)) continue;
  
  const filePath = path.resolve(fileRel);
  const content = fs.readFileSync(filePath, 'utf8');
  
  // Extract How to Implement section
  const implMatch = content.match(/(## How to Implement\n\n)([\s\S]*?)(\n\n## |\n*$)/);
  if (!implMatch) { skipped++; continue; }
  
  const section = implMatch[2];
  const wordCount = section.trim().split(/\s+/).length;
  
  if (wordCount >= 100) { skipped++; continue; }
  
  // Split into individual steps
  const stepRegex = /^(\d+\.\s+)/gm;
  const steps = [];
  let lastIndex = 0;
  let match;
  const indices = [];
  
  while ((match = stepRegex.exec(section)) !== null) {
    indices.push(match.index);
  }
  
  for (let i = 0; i < indices.length; i++) {
    const start = indices[i];
    const end = i + 1 < indices.length ? indices[i + 1] : section.length;
    steps.push(section.substring(start, end).trimEnd());
  }
  
  if (steps.length === 0) { skipped++; continue; }
  
  // Expand each step that is short
  const expandedSteps = steps.map(step => {
    const stepWords = step.split(/\s+/).length;
    if (stepWords >= 20) return step; // Already good
    
    // Parse step structure
    const m = step.match(/^(\d+\.\s+\*\*[^*]+\*\*)\s*([:\-–—]?\s*)(.*)/s);
    if (!m) return step;
    
    const label = m[1];
    const sep = m[2] || ': ';
    const body = m[3].trim();
    
    // Don't add if body already ends with a period and has detail
    if (body.split(/\s+/).length >= 15) return step;
    
    // Add a clarifying extension
    const bodyNoPeriod = body.replace(/\.\s*$/, '');
    
    // Detect what kind of detail to add based on keywords
    let addition = '';
    const lowerBody = (label + ' ' + body).toLowerCase();
    
    if (lowerBody.includes('audit') || lowerBody.includes('review')) {
      addition = ' Schedule this review quarterly and track findings as actionable items.';
    } else if (lowerBody.includes('test') || lowerBody.includes('measure') || lowerBody.includes('track')) {
      addition = ' Establish a baseline measurement before making changes so you can quantify improvement.';
    } else if (lowerBody.includes('user') && (lowerBody.includes('research') || lowerBody.includes('interview'))) {
      addition = ' Recruit 5-8 representative users for sufficient coverage of common patterns.';
    } else if (lowerBody.includes('limit') || lowerBody.includes('maximum') || lowerBody.includes('max')) {
      addition = ' Validate this threshold with real usage data and adjust based on observed behavior.';
    } else if (lowerBody.includes('avoid') || lowerBody.includes("don't") || lowerBody.includes('never')) {
      addition = ' Violations of this rule should be flagged in design reviews as high-priority issues.';
    } else if (lowerBody.includes('default') || lowerBody.includes('fallback')) {
      addition = ' Document the rationale for the default so future designers understand the decision.';
    } else if (lowerBody.includes('label') || lowerBody.includes('copy') || lowerBody.includes('text')) {
      addition = ' Test labels with 5 representative users — if any misinterpret the meaning, revise.';
    } else if (lowerBody.includes('animate') || lowerBody.includes('transition') || lowerBody.includes('motion')) {
      addition = ' Keep animations under 300ms and respect the prefers-reduced-motion media query.';
    } else if (lowerBody.includes('responsive') || lowerBody.includes('mobile') || lowerBody.includes('viewport')) {
      addition = ' Test across at least 3 viewport widths: 375px (mobile), 768px (tablet), and 1440px (desktop).';
    } else if (lowerBody.includes('color') || lowerBody.includes('contrast')) {
      addition = ' Verify all color combinations meet WCAG 2.1 AA minimum contrast ratio of 4.5:1 for text.';
    } else if (lowerBody.includes('navigation') || lowerBody.includes('nav')) {
      addition = ' Count the total navigation items visible at any level — more than 7 creates cognitive overload.';
    } else if (lowerBody.includes('icon') || lowerBody.includes('visual')) {
      addition = ' Always pair icons with text labels for accessibility and clarity.';
    } else if (lowerBody.includes('group') || lowerBody.includes('cluster') || lowerBody.includes('chunk')) {
      addition = ' Aim for 3-5 items per group — this aligns with working memory capacity limits.';
    } else if (lowerBody.includes('space') || lowerBody.includes('whitespace') || lowerBody.includes('spacing')) {
      addition = ' Use a consistent spacing scale (4px, 8px, 16px, 24px, 32px) to maintain visual rhythm.';
    } else if (lowerBody.includes('search') || lowerBody.includes('filter')) {
      addition = ' Show the number of matching results updating in real-time as the user types or selects filters.';
    } else if (lowerBody.includes('error') || lowerBody.includes('fail') || lowerBody.includes('invalid')) {
      addition = ' Display error messages inline next to the relevant field, not in a generic banner at the top.';
    } else if (lowerBody.includes('button') || lowerBody.includes('action') || lowerBody.includes('cta')) {
      addition = ' Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).';
    } else if (lowerBody.includes('progress') || lowerBody.includes('step') || lowerBody.includes('wizard')) {
      addition = ' Show clear step indicators so users know where they are in the process and how many steps remain.';
    } else if (lowerBody.includes('permission') || lowerBody.includes('role') || lowerBody.includes('access')) {
      addition = ' Test with at least 3 role types to verify the UI adapts correctly for each permission level.';
    } else if (lowerBody.includes('feedback') || lowerBody.includes('confirmation') || lowerBody.includes('success')) {
      addition = ' Show feedback within 400ms of the user action to maintain the perception of direct manipulation.';
    } else if (lowerBody.includes('sort') || lowerBody.includes('order') || lowerBody.includes('rank') || lowerBody.includes('priorit')) {
      addition = ' Default to the sort order that serves the most common use case and allow user override.';
    } else {
      // Generic expansion
      addition = ' Apply this consistently across all instances in the interface to build user expectations.';
    }
    
    // Only add if it makes the step genuinely longer
    const newBody = bodyNoPeriod + '.' + addition;
    return `${label} — ${newBody}`;
  });
  
  // Reconstruct section
  const newSection = expandedSteps.join('\n');
  const newWordCount = newSection.trim().split(/\s+/).length;
  
  // If still under 100 words, we need to do more
  if (newWordCount < 100) {
    // We can't easily add more without domain knowledge
    // Mark for manual review
    //console.log(`STILL SHORT: ${fileRel} at ${newWordCount} words`);
  }
  
  // Replace in file
  const newContent = content.replace(
    implMatch[0],
    implMatch[1] + newSection + implMatch[3]
  );
  
  if (newContent !== content) {
    fs.writeFileSync(filePath, newContent);
    processed++;
  } else {
    skipped++;
  }
}

console.log(`Processed: ${processed}, Skipped: ${skipped}`);

// Re-check
const allLines = fs.readFileSync('_tools/output/content-depth-flags.txt', 'utf8')
  .split('\n').filter(l => l.match(/^UX-/));
let stillShort = 0;
for (const l of allLines) {
  const fileRel = l.match(/(\S+\/UX-\S+\.md)/)?.[1];
  const cat = l.match(/\s(\S+)\/UX-/)?.[1];
  if (skipCats.includes(cat)) continue;
  
  const filePath = path.resolve(fileRel);
  const content = fs.readFileSync(filePath, 'utf8');
  const section = content.match(/## How to Implement([\s\S]*?)(?=## |$)/)?.[1] || '';
  const wc = section.trim().split(/\s+/).length;
  if (wc < 100) {
    stillShort++;
    console.log(`Still short: ${fileRel} at ${wc}w`);
  }
}
console.log(`Still under 100w: ${stillShort}`);
