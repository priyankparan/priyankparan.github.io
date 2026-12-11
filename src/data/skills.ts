import skillsRaw from '../content/skills.md?raw';

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  items: string[];
}

function slugifyCategory(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-') || 'skills';
}

function parseSkillsMarkdown(raw: string): SkillCategory[] {
  const categories: SkillCategory[] = [];
  let current: SkillCategory | null = null;

  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) {
      continue;
    }

    const headingMatch = trimmed.match(/^##\s+(.+)$/);
    if (headingMatch) {
      const title = headingMatch[1].trim();
      current = {
        id: slugifyCategory(title),
        title,
        summary: '',
        items: [],
      };
      categories.push(current);
      continue;
    }

    if (!current) {
      continue;
    }

    if (trimmed.startsWith('>')) {
      const text = trimmed.replace(/^>\s?/, '').trim();
      current.summary = current.summary ? `${current.summary} ${text}` : text;
      continue;
    }

    const bulletMatch = trimmed.match(/^[-*]\s+(.+)$/);
    if (bulletMatch) {
      const item = bulletMatch[1].trim();
      if (item) {
        current.items.push(item);
      }
    }
  }

  return categories;
}

export const SKILL_CATEGORIES: SkillCategory[] = parseSkillsMarkdown(skillsRaw);
