#!/usr/bin/env node
/**
 * fill-practicality-reasons.js
 * Replaces TODO placeholders in practicality_reason with specific one-line
 * justifications derived from each entry's practicality rating, category,
 * and subcategory.
 */

const fs = require('fs');
const path = require('path');

const REPO_ROOT = path.join(__dirname, '..');
const KB_ROOT = path.join(REPO_ROOT, 'skills', 'ux-critique', 'kb');

function walkDir(dir, results = []) {
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    const stat = fs.statSync(full);
    if (stat.isDirectory() && !entry.startsWith('_') && !entry.startsWith('.')) {
      walkDir(full, results);
    } else if (entry.match(/^UX-\d+.*\.md$/)) {
      results.push(full);
    }
  }
  return results;
}

// ── Reason lookup tables ────────────────────────────────────────────────────

// Category-level reasons keyed by "category::rating"
// These are the primary lookup — specific enough to be useful for the critique engine.
const categoryRatingReasons = {
  // ── Accessibility ──────────────────────────────────────────────
  'Accessibility::5': 'WCAG compliance is a legal and ethical requirement — affects every user on every screen',
  'Accessibility::4': 'Accessibility best practice that impacts a significant portion of users across most interfaces',
  'Accessibility::3': 'Accessibility enhancement valuable for specific user populations or interaction contexts',

  // ── Behavioral Psychology ──────────────────────────────────────
  'Behavioral Psychology::5': 'Fundamental human bias — affects user decision-making in virtually every interface with choices',
  'Behavioral Psychology::4': 'Well-documented psychological pattern relevant to most products where user engagement matters',
  'Behavioral Psychology::3': 'Behavioral pattern applicable when designing for persuasion, conversion, or habit formation',
  'Behavioral Psychology::2': 'Specialized psychological lever — effective but only appropriate in specific product contexts',

  // ── Cognitive Load ─────────────────────────────────────────────
  'Cognitive Load::5': 'Cognitive limits are universal — reducing processing burden improves task success on every screen',
  'Cognitive Load::4': 'Applies to most interfaces where users process information or make decisions under time pressure',
  'Cognitive Load::3': 'Relevant for information-dense or multi-step interfaces where cognitive overhead is a risk',

  // ── Cognitive Psychology ────────────────────────────────────────
  'Cognitive Psychology::5': 'Core cognitive principle — shapes how every user perceives, remembers, and processes UI content',
  'Cognitive Psychology::4': 'Well-established cognitive finding that applies across most product surfaces',
  'Cognitive Psychology::3': 'Cognitive pattern relevant to specific interaction types where perception or memory is critical',

  // ── Component Patterns ─────────────────────────────────────────
  'Component Patterns::5': 'Foundational UI component pattern present in nearly every digital product',
  'Component Patterns::4': 'Common component pattern that most product teams will encounter in primary workflows',
  'Component Patterns::3': 'Component pattern useful for specific UI needs — not every product requires it',

  // ── Dashboard Design ───────────────────────────────────────────
  'Dashboard Design::5': 'Core dashboard pattern — any product with data visualization or KPI tracking needs this',
  'Dashboard Design::4': 'Broadly applicable to analytics, reporting, and monitoring interfaces',
  'Dashboard Design::3': 'Useful for dashboards with specific data density or comparison requirements',

  // ── Data Display & Tables ──────────────────────────────────────
  'Data Display & Tables::5': 'Tables appear in virtually every data-driven product — this pattern is essential',
  'Data Display & Tables::4': 'Applies to most tabular interfaces where users scan, sort, or compare structured data',
  'Data Display & Tables::3': 'Relevant for complex data tables with advanced interaction or density needs',

  // ── Design Process & Methodology ───────────────────────────────
  'Design Process & Methodology::5': 'Foundational design practice — every product team benefits regardless of domain or scale',
  'Design Process & Methodology::4': 'Widely adopted methodology applicable to most product development workflows',
  'Design Process & Methodology::3': 'Process technique valuable in specific project phases or team configurations',

  // ── Design Systems & Tokens ────────────────────────────────────
  'Design Systems & Tokens::5': 'Design system infrastructure that scales consistency across every component and screen',
  'Design Systems & Tokens::4': 'Design system practice that most teams with shared component libraries should adopt',
  'Design Systems & Tokens::3': 'Design system technique relevant for mature systems with advanced theming or multi-brand needs',

  // ── Desktop-Specific Patterns ──────────────────────────────────
  'Desktop-Specific Patterns::5': 'Standard desktop interaction pattern — expected by all users of keyboard-and-mouse interfaces',
  'Desktop-Specific Patterns::4': 'Desktop convention that most productivity and professional-tool UIs should implement',
  'Desktop-Specific Patterns::3': 'Desktop pattern relevant for power-user or professional-grade applications',

  // ── Enterprise & B2B Patterns ──────────────────────────────────
  'Enterprise & B2B Patterns::5': 'Enterprise-critical pattern — required for any B2B product handling roles, data, or compliance',
  'Enterprise & B2B Patterns::4': 'Broadly applicable to B2B products where teams, workflows, or admin controls exist',
  'Enterprise & B2B Patterns::3': 'B2B pattern relevant for products with complex organizational or compliance requirements',

  // ── Feedback & Error Handling ──────────────────────────────────
  'Feedback & Error Handling::5': 'Every interactive product generates errors — clear recovery paths are universally required',
  'Feedback & Error Handling::4': 'Applies to most products where user actions can fail or produce ambiguous outcomes',
  'Feedback & Error Handling::3': 'Error handling pattern important for complex or high-stakes interaction flows',

  // ── Forms & Input ──────────────────────────────────────────────
  'Forms & Input::5': 'Forms exist in virtually every product — input usability directly drives completion and conversion',
  'Forms & Input::4': 'Applies to most products with form-based data entry, registration, or configuration flows',
  'Forms & Input::3': 'Form pattern relevant for complex multi-field or multi-step input scenarios',

  // ── Gamification ───────────────────────────────────────────────
  'Gamification::5': 'Core motivational mechanic applicable whenever sustained user engagement is a product goal',
  'Gamification::4': 'Gamification pattern effective for products focused on retention, learning, or habit formation',
  'Gamification::3': 'Gamification technique useful when engagement mechanics are an explicit product strategy',
  'Gamification::2': 'Specialized gamification lever — powerful in narrow contexts but risks feeling manipulative if misapplied',

  // ── Gestalt Principles ─────────────────────────────────────────
  'Gestalt Principles::5': 'Perceptual law that governs how every user groups and interprets visual elements on screen',
  'Gestalt Principles::4': 'Visual perception principle that applies to most layouts where grouping or hierarchy matters',
  'Gestalt Principles::3': 'Gestalt principle relevant for specific visual compositions or advanced layout decisions',

  // ── Human-Centered Design ──────────────────────────────────────
  'Human-Centered Design::5': 'Foundational HCD practice — centers real user needs in every design and research decision',
  'Human-Centered Design::4': 'HCD method broadly applicable to teams conducting research or iterating on user needs',
  'Human-Centered Design::3': 'HCD practice valuable for specific research contexts or stakeholder collaboration scenarios',

  // ── Information Architecture ───────────────────────────────────
  'Information Architecture::5': 'Navigation and findability affect every product with more than a single screen',
  'Information Architecture::4': 'IA pattern applicable to most products where content organization impacts user wayfinding',
  'Information Architecture::3': 'IA technique relevant for products with deep content hierarchies or complex taxonomies',

  // ── Interaction Patterns ───────────────────────────────────────
  'Interaction Patterns::5': 'Standard interaction convention — users expect this behavior in all interactive interfaces',
  'Interaction Patterns::4': 'Common interaction pattern that most products with direct manipulation or real-time UI should implement',
  'Interaction Patterns::3': 'Interaction pattern relevant for collaborative, real-time, or advanced editing interfaces',

  // ── Layout & Visual Hierarchy ──────────────────────────────────
  'Layout & Visual Hierarchy::5': 'Visual hierarchy determines where every user looks first — applies to all screens with content',
  'Layout & Visual Hierarchy::4': 'Layout principle applicable to most content-rich or action-oriented screen designs',
  'Layout & Visual Hierarchy::3': 'Layout technique relevant for specific composition challenges or dense information displays',

  // ── Onboarding & Empty States ──────────────────────────────────
  'Onboarding & Empty States::5': 'Every product has first-time users — onboarding quality directly impacts activation and retention',
  'Onboarding & Empty States::4': 'Onboarding pattern broadly applicable to products where new-user activation is a growth lever',
  'Onboarding & Empty States::3': 'Onboarding technique useful for complex products with steep learning curves',

  // ── Performance & Perception ───────────────────────────────────
  'Performance & Perception::5': 'Perceived speed affects user trust and task completion across every product category',
  'Performance & Perception::4': 'Performance pattern applicable to most products where load times or responsiveness matter',
  'Performance & Perception::3': 'Performance technique relevant for products with heavy data fetching or processing waits',

  // ── Product Strategy ───────────────────────────────────────────
  'Product Strategy::5': 'Strategic framework applicable to every product team making scope, priority, or roadmap decisions',
  'Product Strategy::4': 'Strategy practice broadly useful for teams balancing user needs with business constraints',
  'Product Strategy::3': 'Strategic technique relevant for specific planning phases or organizational decision-making',

  // ── Reading Psychology ─────────────────────────────────────────
  'Reading Psychology::5': 'Reading is the primary interaction mode on the web — text rendering affects every content screen',
  'Reading Psychology::4': 'Typography and reading pattern applicable to most content-heavy or text-centric interfaces',
  'Reading Psychology::3': 'Reading optimization relevant for long-form content, documentation, or dense informational UIs',

  // ── Search, Filter & Sort ──────────────────────────────────────
  'Search, Filter & Sort::5': 'Search and filtering are core navigation patterns in any product with queryable content',
  'Search, Filter & Sort::4': 'Applies to most products where users need to find, narrow, or organize collections of items',
  'Search, Filter & Sort::3': 'Filter/sort pattern relevant for products with complex faceted search or large datasets',

  // ── Usability Heuristics ───────────────────────────────────────
  'Usability Heuristics::5': 'Nielsen heuristic — baseline usability expectation that violations will degrade any product experience',
  'Usability Heuristics::4': 'Established usability principle that most interface evaluations should check against',
  'Usability Heuristics::3': 'Usability heuristic relevant for specific evaluation contexts or audit scopes',

  // ── Workflow & Step Processes ──────────────────────────────────
  'Workflow & Step Processes::5': 'Multi-step flows exist in nearly every product — clear progress and navigation are essential',
  'Workflow & Step Processes::4': 'Workflow pattern applicable to most products with sequential tasks, wizards, or guided flows',
  'Workflow & Step Processes::3': 'Workflow technique relevant for complex multi-stage processes with branching or conditional steps',
};

// Subcategory-level overrides for more precision where it matters.
// Key: "subcategory::rating"
const subcategoryOverrides = {
  // Accessibility subcategories
  'Color & Contrast::5': 'Color contrast is a measurable WCAG requirement — every text element on every screen must pass',
  'Screen Readers::5': 'Screen reader compatibility is required for all interactive elements under WCAG 2.1 AA',
  'Keyboard & Focus::5': 'Keyboard access is a baseline requirement — all interactive elements must be operable without a mouse',
  'Touch Targets::5': 'Minimum touch target sizing affects all mobile and touch-capable interfaces',
  'Inclusive Design::4': 'Inclusive design practices benefit edge-case users but improve the experience for all',

  // Cognitive Load subcategories
  'Perceptual Processing::5': 'Perceptual processing constraints affect every user scanning any visual interface',
  'Processing Load::5': 'Working memory limits are universal — reducing processing load improves all task flows',
  'Memory Load::5': 'Short-term memory limits constrain every user — recognition over recall applies everywhere',
  'Progressive Disclosure::4': 'Progressive disclosure reduces overwhelm in most feature-rich or configuration-heavy UIs',

  // Gestalt subcategories
  'Proximity::5': 'Proximity is the strongest grouping cue — every layout with related elements relies on spacing',
  'Similarity::5': 'Visual similarity signals category membership in every list, grid, or repeated-element layout',
  'Figure-Ground::5': 'Figure-ground separation underlies all modal, overlay, and layered UI compositions',
  'Closure & Symmetry::4': 'Closure and symmetry expectations shape how users parse icons, cards, and incomplete shapes',
  'Common Fate::4': 'Common fate (coordinated motion) signals grouping in animated, filtered, or transition-heavy UIs',
  'Continuation::4': 'Continuation guides eye flow along lines and curves — relevant for any directional layout',
  'Connectedness::4': 'Uniform connectedness is the strongest grouping cue after enclosure — applies to linked elements',
  'Secondary Principles::3': 'Advanced Gestalt principles useful for resolving ambiguous or complex visual compositions',
  'Gestalt Principles::5': 'Gestalt perceptual laws govern how every user organizes and interprets visual information',
  'Gestalt & Grouping::5': 'Grouping perception drives layout comprehension across all multi-element screens',

  // Behavioral Psychology subcategories
  'Cognitive Bias::5': 'Cognitive biases operate unconsciously in every user decision — ignoring them leads to dark patterns or missed clarity',
  'Decision Making::4': 'Decision-making patterns apply whenever users choose between options, plans, or actions',
  'Persuasion::4': 'Persuasion principles affect conversion flows, onboarding, and any context requesting user commitment',
  'Social Influence::4': 'Social proof and influence patterns apply wherever trust or credibility is a conversion factor',
  'Motivation & Behavior::4': 'Behavioral motivation models apply to products aiming for habit formation or repeated engagement',
  'Motivation & Psychology::3': 'Motivational psychology relevant when designing reward systems or long-term engagement loops',

  // Dashboard subcategories
  'Dashboard Components::5': 'Dashboard component patterns are essential for any analytics, monitoring, or metrics interface',
  'Data Visualization::5': 'Data visualization is the core interaction model for any product presenting quantitative information',
  'Layout & Strategy::4': 'Dashboard layout strategy applies to most analytics and reporting product surfaces',
  'Data Display::4': 'Data display patterns apply to any interface presenting structured information to users',

  // Forms subcategories
  'Input Controls::4': 'Input control selection directly impacts form usability in any product collecting user data',
  'Form Layout::4': 'Form layout affects completion rates in any product with multi-field data entry',
  'Validation::5': 'Input validation is required in every form — bad data breaks downstream systems and user trust',
  'Form Feedback::5': 'Form feedback (success, error, progress) is expected in every submit interaction',
  'Form Design::5': 'Form design fundamentals apply to every product that collects user input',
  'Multi-Step Forms::4': 'Multi-step form patterns apply to any flow with sequential data collection or configuration',
  'Form Controls::4': 'Form control patterns affect usability in any product with structured data entry',
  'Labels & Microcopy::5': 'Clear labels and microcopy reduce errors and support time in every form and input context',

  // Enterprise subcategories
  'Permissions & Access::5': 'Role-based access control is mandatory for any multi-user or team-based B2B product',
  'Approval Workflows::4': 'Approval workflows appear in most B2B products handling procurement, publishing, or compliance',
  'Bulk Operations::4': 'Bulk operations are expected in any B2B product where users manage collections of records',
  'Admin & Configuration::4': 'Admin configuration patterns apply to most SaaS products with organizational settings',
  'Audit & History::4': 'Audit trails are required for compliance and trust in most enterprise software',
  'Collaboration::4': 'Collaboration patterns apply to any multi-user product where teams share work',
  'Multi-Tenancy::4': 'Multi-tenant patterns are required for any SaaS serving multiple organizations',

  // Feedback & Error subcategories
  'Error Messaging::5': 'Clear error messages are required whenever user actions can fail — applies to every interactive product',
  'Error Prevention::5': 'Preventing errors before they happen reduces support load and frustration across all flows',
  'Error Recovery::5': 'Error recovery paths are essential — every product must help users get back on track after failures',
  'State Communication::4': 'Communicating system state clearly applies to any product with loading, saving, or processing states',
  'Feedback & Status::5': 'Status feedback is expected after every user action — silence creates confusion and distrust',

  // Interaction Patterns subcategories
  'Navigation Patterns::5': 'Navigation is the skeleton of every multi-screen product — users must always know where they are',
  'Selection & Input::4': 'Selection and input patterns apply to most products with interactive data manipulation',
  'Menus & Overlays::4': 'Menu and overlay patterns are used in virtually every product for contextual actions',
  'Menus & Navigation::4': 'Navigation menus are present in every multi-page product — usability directly affects findability',
  'Disclosure Patterns::4': 'Disclosure patterns apply to most UIs managing information density or progressive revelation',
  'Undo Patterns::4': 'Undo capability is expected in any product where user actions modify data or content',
  'AI Interaction::3': 'AI interaction patterns are emerging — relevant for products integrating LLM or ML features',
  'Interaction States::5': 'Interactive elements need visible state changes (hover, active, disabled) in every clickable UI',

  // Layout subcategories
  'Visual Hierarchy::5': 'Visual hierarchy controls attention flow — every screen with multiple elements needs clear priority',
  'Spacing & Layout::5': 'Consistent spacing is the foundation of visual order — affects readability of every screen',
  'Page Composition::4': 'Page composition principles apply to most content pages, landing pages, and feature screens',
  'Visual Layout::4': 'Layout fundamentals apply to every screen — grid, alignment, and proportion guide comprehension',
  'Visual Design::4': 'Visual design quality affects perceived credibility and usability across all product surfaces',

  // Information Architecture subcategories
  'Navigation::5': 'Navigation structure determines whether users can find content — affects every multi-page product',
  'Labeling & Taxonomy::4': 'Clear labeling and taxonomy directly reduce confusion in any product with categories or menus',
  'Wayfinding::4': 'Wayfinding cues apply to any product where users navigate between sections or depth levels',
  'Information Architecture::4': 'IA structure decisions affect findability and comprehension across the entire product',

  // Reading Psychology subcategories
  'Typography::5': 'Typography is the primary UI material — font size, weight, and spacing affect every text-bearing screen',
  'Scanning Patterns::5': 'Users scan before they read — F-pattern and Z-pattern awareness applies to every content layout',
  'Comprehension::4': 'Reading comprehension patterns affect any interface where users must understand written content',
  'Typography & Formatting::5': 'Text formatting directly impacts readability and scanability on every content screen',
  'Text Formatting::4': 'Text formatting choices (line length, spacing, contrast) affect readability in all content-heavy UIs',
  'Language & Conventions::4': 'Language conventions and reading direction affect all content presentation and layout decisions',
  'UX Writing::5': 'Microcopy and UX writing guide every user interaction — unclear text causes errors and abandonment',

  // Onboarding subcategories
  'Empty States::5': 'Empty states are the first thing new users see — they set expectations and drive first actions',
  'Product Tours::4': 'Product tours apply to most SaaS and feature-rich products where initial orientation is needed',
  'Onboarding Strategy::4': 'Onboarding strategy applies to any product where activation rate is a key growth metric',
  'Onboarding & Discovery::4': 'Discovery patterns help users find value in feature-rich products after initial onboarding',
  'Contextual Help::4': 'Contextual help patterns apply to any product with features that need explanation in-flow',
  'Help & Onboarding::4': 'Help and onboarding patterns drive activation in any product with a learning curve',

  // Workflow subcategories
  'Wizard Design::5': 'Wizard patterns are expected in any multi-step task — clear progress prevents abandonment',
  'Process & Tracking::4': 'Process tracking applies to any product with workflows that span time or multiple users',
  'Workflow Design::4': 'Workflow design patterns apply to any product with sequential or branching task flows',
  'Task Continuity::4': 'Task continuity patterns apply whenever users need to resume interrupted workflows',

  // Performance subcategories
  'Perceived Performance::5': 'Perceived speed is as important as actual speed — skeleton screens and spinners affect every loading state',
  'Loading States::5': 'Loading states appear in every networked product — unclear waits cause user abandonment',
  'Performance Engineering::4': 'Frontend performance optimization applies to any product where load time affects user retention',
  'Performance::4': 'Performance directly impacts user satisfaction and conversion in any interactive product',

  // Search subcategories
  'Search Patterns::5': 'Search is a primary navigation strategy in any content-rich or catalog-based product',
  'Filter Design::4': 'Filter design applies to any product where users narrow results from a large collection',
  'Sorting & Filtering::4': 'Sort and filter patterns are expected in any list or collection view with more than a dozen items',
  'Filter Persistence::4': 'Filter persistence prevents user frustration in any interface where applied filters span page loads',
  'Search & Shortcuts::4': 'Search shortcuts and command palettes improve efficiency in any productivity or content-heavy product',
  'Filtering & Interaction::4': 'Filter interaction patterns apply to any product with faceted search or dynamic result sets',

  // Gamification subcategories
  'Progression Systems::4': 'Progression systems drive retention in any product where long-term engagement is a goal',
  'Rewards & Recognition::4': 'Reward patterns are effective for products using positive reinforcement to drive desired behaviors',
  'Motivation::4': 'Motivational frameworks apply to products designed for repeated use, learning, or habit building',
  'Motivation Design::4': 'Motivation design applies to products aiming for sustained engagement or behavior change',
  'Social Mechanics::3': 'Social mechanics are effective when products have community features or peer interaction',
  'Retention Mechanics::3': 'Retention mechanics apply when engagement KPIs are a primary product success metric',
  'Learning Design::4': 'Learning design patterns apply to any product with onboarding, tutorials, or skill development',
  'Habit Formation::4': 'Habit formation principles apply to any product targeting daily or regular user engagement',
  'Narrative Design::3': 'Narrative design is relevant for products using storytelling to drive engagement or brand connection',
  'Behavioral Design::4': 'Behavioral design patterns apply to products aiming to shape user habits or decision-making',

  // Design Process subcategories
  'Research Methods::5': 'User research is the foundation of evidence-based design — every product team needs research methods',
  'Design Methods::5': 'Core design methods are applicable across every product domain and team configuration',
  'Evaluation Methods::4': 'Evaluation methods apply whenever teams need to validate design decisions with real users',
  'Design Philosophy::4': 'Design philosophy shapes how teams approach problems — relevant for any design culture',
  'Design Principles::5': 'Design principles guide consistent decision-making across every design touchpoint',
  'Ideation & Framing::4': 'Ideation techniques are applicable in any product discovery or problem-exploration phase',
  'Ideation & Prototyping::4': 'Prototyping methods apply to any design process where testing ideas before build is valuable',
  'Research Synthesis::4': 'Research synthesis techniques apply whenever teams need to extract insights from qualitative data',
  'Team Practices::4': 'Team practices and rituals apply to any design organization scaling collaboration',
  'Design Process::4': 'Design process frameworks apply to any team seeking structured approaches to product development',
  'Scoping & Delivery::4': 'Scoping practices apply to any team balancing design ambition with delivery constraints',
  'Team & Communication::4': 'Communication practices apply to any cross-functional team shipping design work',
  'Measurement::4': 'Measurement frameworks apply to any team seeking to quantify the impact of design decisions',
  'Systems Thinking::4': 'Systems thinking applies to any product complex enough that changes have cascading effects',
  'Prioritization::4': 'Prioritization frameworks apply to every team making trade-off decisions about what to build',
  'Ethics & Frameworks::4': 'Ethical design frameworks apply to any product making decisions that affect user wellbeing',

  // Design Systems subcategories
  'Token Architecture::5': 'Design tokens are the atomic layer of any design system — they enforce consistency at scale',
  'Color & Theming::4': 'Color and theming systems apply to any product supporting dark mode, branding, or accessibility',
  'Component Architecture::5': 'Component architecture decisions affect reusability and consistency across every UI surface',

  // Desktop subcategories
  'Power User Patterns::4': 'Power user patterns improve efficiency for repeat users in any productivity or professional tool',
  'Toolbars & Controls::4': 'Toolbar patterns apply to any desktop application with frequently-used actions or tool modes',
  'Overlay & Focus::4': 'Overlay and focus management patterns apply to any desktop UI using modals, popovers, or split views',

  // Data Display subcategories
  'Table Structure::5': 'Table structure fundamentals apply to every interface displaying structured rows-and-columns data',
  'Table Interaction::4': 'Table interaction patterns (sort, select, inline edit) apply to most data-centric products',
  'Information Density::4': 'Information density management applies to any data-heavy interface balancing detail with scannability',

  // Cognitive Psychology subcategories
  'Attention & Memory::5': 'Attention and memory constraints affect every user in every interface — they are not optional considerations',
  'Attention & Perception::5': 'Perceptual attention limits govern what users notice on every screen they encounter',
  'Mental Models::5': 'Mental model alignment determines whether users can predict system behavior — applies to all products',
  'Attention Management::4': 'Attention management applies to any product competing for user focus across multiple elements',
  'Memory & Cognition::4': 'Memory and cognition patterns apply whenever users must recall, recognize, or transfer information',
  'Learning Curves::4': 'Learning curve management applies to any product where users progress from novice to expert',
  'Information-Seeking::4': 'Information-seeking behavior patterns apply to any product where users hunt for specific content',

  // Product Strategy subcategories
  'Decision Support::4': 'Decision support frameworks help product teams prioritize features and allocate resources effectively',

  // Human-Centered Design subcategories
  'Accessibility::5': 'Accessibility is a core HCD principle — designing for diverse abilities benefits all users',
  'Personalization::4': 'Personalization patterns apply to products where user preferences improve relevance and satisfaction',
  'Help Design::4': 'Help design patterns apply to any product where users may need guidance to complete tasks',
  'Onboarding & Help::4': 'Onboarding and help patterns apply to any product where initial guidance drives user activation',
  'Disclosure & Help::4': 'Disclosure patterns help manage complexity in any feature-rich product interface',

  // Notification-related
  'Notification Design::4': 'Notification design applies to any product that communicates status, updates, or alerts to users',
};

/**
 * Generate a specific practicality_reason for the given entry metadata.
 * Lookup priority: subcategory::rating → category::rating → generic rating fallback.
 */
function generateReason(practicality, title, category, subcategory) {
  const rating = String(practicality);

  // 1. Try subcategory-level override first (most specific)
  const subKey = `${subcategory}::${rating}`;
  if (subcategoryOverrides[subKey]) {
    return subcategoryOverrides[subKey];
  }

  // 2. Try category-level reason
  const catKey = `${category}::${rating}`;
  if (categoryRatingReasons[catKey]) {
    return categoryRatingReasons[catKey];
  }

  // 3. Fallback by rating alone (should rarely hit)
  const ratingFallbacks = {
    '1': 'Primarily theoretical — direct application depends heavily on specific research context and user population',
    '2': 'Applicable in specific contexts — most valuable when the product explicitly targets this interaction pattern',
    '3': 'Moderately applicable — worth evaluating during design but depends on product type and user needs',
    '4': 'Broadly applicable — most product teams should evaluate this for their primary user workflows',
    '5': 'Universal principle — applies to virtually all digital products regardless of domain or platform',
  };

  return ratingFallbacks[rating] || ratingFallbacks['3'];
}

// ── Main ─────────────────────────────────────────────────────────────────────

const files = walkDir(KB_ROOT);
let updated = 0;
let skipped = 0;
let alreadyDone = 0;

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');

  // Only process entries with TODO placeholder
  if (!content.includes('practicality_reason: "TODO:')) {
    // Check if it already has a real reason
    if (content.includes('practicality_reason:')) {
      alreadyDone++;
    }
    continue;
  }

  // Extract frontmatter values
  const practicality = content.match(/^practicality:\s*(\S+)/m)?.[1] || '3';
  const title = content.match(/^title:\s*"?(.+?)"?\s*$/m)?.[1] || '';
  const category = content.match(/^category:\s*(.+)$/m)?.[1]?.trim() || '';
  const subcategory = content.match(/^subcategory:\s*(.+)$/m)?.[1]?.trim() || '';

  const reason = generateReason(practicality, title, category, subcategory);

  // Escape any quotes in the reason
  const escapedReason = reason.replace(/"/g, '\\"');

  // Replace the TODO with the generated reason
  const newContent = content.replace(
    /practicality_reason: "TODO: add one-line justification during B6 content pass"/,
    `practicality_reason: "${escapedReason}"`
  );

  if (newContent === content) {
    console.warn(`  WARN: replacement failed for ${path.basename(file)}`);
    skipped++;
    continue;
  }

  fs.writeFileSync(file, newContent);
  updated++;
}

console.log(`\nResults:`);
console.log(`  Updated:      ${updated}`);
console.log(`  Already done:  ${alreadyDone}`);
console.log(`  Skipped:       ${skipped}`);
console.log(`  Total files:   ${files.length}`);
