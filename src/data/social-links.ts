import socialRaw from '../content/social.md?raw';
import { sanitizeHref } from '../utils/blog';

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  description: string;
}

function parseSocialMarkdown(raw: string): SocialLink[] {
  const links: SocialLink[] = [];
  let current: SocialLink | null = null;

  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) {
      continue;
    }

    const headingMatch = trimmed.match(/^##\s+(.+)$/);
    if (headingMatch) {
      const label = headingMatch[1].trim();
      current = {
        id: label.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        label,
        handle: '',
        url: '',
        description: '',
      };
      links.push(current);
      continue;
    }

    if (!current) {
      continue;
    }

    const kvMatch = trimmed.match(/^[-*]\s*([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!kvMatch) {
      continue;
    }

    const key = kvMatch[1].trim().toLowerCase();
    const value = kvMatch[2].trim();

    if (key === 'id' && value) {
      current.id = value;
    } else if (key === 'handle') {
      current.handle = value;
    } else if (key === 'url') {
      current.url = (value ? sanitizeHref(value) : null) ?? '';
    } else if (key === 'description') {
      current.description = value;
    }
  }

  return links;
}

export const SOCIAL_LINKS: SocialLink[] = parseSocialMarkdown(socialRaw);
