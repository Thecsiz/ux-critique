const fs = require('fs');
const path = require('path');

const ENTRY_FILE_RE = /^UX-\d{3,4}-.*\.md$/;

function unquote(value) {
  const text = String(value || '').trim();
  if ((text.startsWith('"') && text.endsWith('"')) ||
      (text.startsWith("'") && text.endsWith("'"))) {
    return text.slice(1, -1);
  }
  return text;
}

function parseInlineList(value) {
  const text = String(value || '').trim();
  if (!text.startsWith('[') || !text.endsWith(']')) return [];
  return text.slice(1, -1)
    .split(',')
    .map(item => unquote(item))
    .map(item => item.trim())
    .filter(Boolean);
}

function parseFrontmatter(content) {
  const normalized = content.replace(/\r\n?/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  if (!match) return null;

  const frontmatter = {};
  for (const line of match[1].split('\n')) {
    if (/^\s/.test(line) || !line.includes(':')) continue;
    const colon = line.indexOf(':');
    const key = line.slice(0, colon).trim();
    const raw = line.slice(colon + 1).trim();
    frontmatter[key] = key === 'tags' ? parseInlineList(raw) : unquote(raw);
  }
  return frontmatter;
}

function extractSection(content, heading) {
  const normalized = content.replace(/\r\n?/g, '\n');
  const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = normalized.match(new RegExp(`^## ${escaped}\\s*\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, 'm'));
  return match ? match[1].trim() : '';
}

function stripMarkdown(value) {
  return String(value || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/^\s*#{1,6}\s+/gm, '')
    .replace(/^\s*>\s?/gm, '')
    .replace(/^\s*(?:[-*+] |\d+[.)]\s+)/gm, '')
    .replace(/^\s*\|.*\|\s*$/gm, ' ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/[*_~]/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function firstSubstantiveBlock(section) {
  const withoutCode = section.replace(/```[\s\S]*?```/g, ' ');
  const blocks = withoutCode.split(/\n\s*\n/).map(block => block.trim()).filter(Boolean);

  for (const block of blocks) {
    const lines = block.split('\n')
      .filter(line => !/^\s*\|.*\|\s*$/.test(line))
      .filter(line => !/^\s*\|?\s*:?-{3,}/.test(line));
    const cleaned = stripMarkdown(lines.join(' '));
    if (cleaned.length >= 40) return cleaned;
  }

  const bullets = withoutCode.split('\n')
    .filter(line => /^\s*(?:[-*+] |\d+[.)]\s+)/.test(line))
    .map(stripMarkdown)
    .filter(Boolean);
  return bullets[0] || '';
}

function truncateAtBoundary(value, maxLength) {
  if (value.length <= maxLength) return value;
  const slice = value.slice(0, maxLength + 1);
  const sentence = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf('! '), slice.lastIndexOf('? '));
  if (sentence >= 60) return slice.slice(0, sentence + 1).trim();
  const word = value.slice(0, maxLength).lastIndexOf(' ');
  return `${value.slice(0, word > 60 ? word : maxLength - 1).trim()}…`;
}

function deriveMechanism(content, frontmatter, maxLength = 280) {
  const override = stripMarkdown(frontmatter.retrieval_summary || '');
  if (override) return truncateAtBoundary(override, maxLength);

  const whatWhy = extractSection(content, 'What & Why');
  const context = extractSection(content, 'Context');
  const candidate = firstSubstantiveBlock(whatWhy) ||
    firstSubstantiveBlock(context) ||
    stripMarkdown(frontmatter.practicality_reason || '') ||
    stripMarkdown(frontmatter.title || '');
  return truncateAtBoundary(candidate, maxLength);
}

function listEntryFiles(kbRoot) {
  const categories = fs.readdirSync(kbRoot, { withFileTypes: true })
    .filter(item => item.isDirectory() && !item.name.startsWith('_'))
    .map(item => item.name)
    .sort();

  const entries = [];
  for (const categorySlug of categories) {
    const categoryDir = path.join(kbRoot, categorySlug);
    for (const filename of fs.readdirSync(categoryDir).filter(name => ENTRY_FILE_RE.test(name)).sort()) {
      const absolutePath = path.join(categoryDir, filename);
      entries.push({
        categorySlug,
        filename,
        file: `${categorySlug}/${filename}`,
        absolutePath,
        content: fs.readFileSync(absolutePath, 'utf8'),
      });
    }
  }
  return entries;
}

module.exports = {
  ENTRY_FILE_RE,
  deriveMechanism,
  extractSection,
  listEntryFiles,
  parseFrontmatter,
  parseInlineList,
  stripMarkdown,
};
