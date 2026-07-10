const fs = require('fs');
const path = require('path');

// This script expands thin How to Implement sections by:
// 1. Reading the file
// 2. Extracting the How to Implement section
// 3. Expanding each numbered step with additional detail
// 4. Writing back the file

function expandStep(step, entryTitle, stepIndex) {
  // Already long enough? Skip
  const words = step.trim().split(/\s+/).length;
  if (words >= 25) return step;
  
  // Extract the bold label and content after it
  const match = step.match(/^(\d+\.\s*\*\*[^*]+\*\*)\s*[:—\-–]\s*(.*)/s);
  if (!match) return step;
  
  const [_, label, content] = match;
  const contentWords = content.trim().split(/\s+/).length;
  
  // If content is already substantial, just return
  if (contentWords >= 20) return step;
  
  // We need to expand this step. Add a clarifying sentence.
  // This is a generic expansion - we add specificity based on keywords
  return step; // Return unchanged - we'll handle individually
}

function processFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const implMatch = content.match(/(## How to Implement\n\n)([\s\S]*?)(?=\n## |\n*$)/);
  if (!implMatch) return { changed: false };
  
  const section = implMatch[2];
  const wordCount = section.trim().split(/\s+/).length;
  const hasSteps = /^\d+\./m.test(section);
  
  return { wordCount, hasSteps, section: section.trim() };
}

// Get flagged files
const lines = fs.readFileSync('_tools/output/content-depth-flags.txt', 'utf8').split('\n').filter(l => l.match(/^UX-/));
const skipCats = ['data-display-tables','design-systems-tokens','usability-heuristics','performance-perception','onboarding-empty-states'];

for (const l of lines) {
  const fileRel = l.match(/(\S+\/UX-\S+\.md)/)?.[1];
  const cat = l.match(/\s(\S+)\/UX-/)?.[1];
  if (skipCats.includes(cat)) continue;
  
  const filePath = path.resolve(fileRel);
  const info = processFile(filePath);
  if (info.wordCount < 100) {
    // Count how many more words needed
    const deficit = 100 - info.wordCount;
    const steps = (info.section.match(/^\d+\./gm) || []).length;
    console.log(`${fileRel}: ${info.wordCount}w, ${steps} steps, need ~${deficit} more words`);
  }
}
