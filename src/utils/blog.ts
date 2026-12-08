export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  formattedDate: string;
  description: string;
  tags: string[];
  draft: boolean;
  readingTimeMinutes: number;
}

export interface BlogHeading {
  id: string;
  level: 1 | 2 | 3;
  text: string;
}

export type MarkdownBlock =
  | { type: 'heading'; level: 1 | 2 | 3; text: string; id: string }
  | { type: 'paragraph'; text: string }
  | { type: 'code'; language: string; code: string }
  | { type: 'list'; ordered: boolean; items: string[] }
  | { type: 'blockquote'; lines: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'image'; alt: string; src: string }
  | { type: 'hr' };

export interface BlogPost extends BlogPostMeta {
  blocks: MarkdownBlock[];
  headings: BlogHeading[];
  searchableText: string;
}

const rawBlogFiles = import.meta.glob('../content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export function stripQuotes(value: string): string {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

export function formatIsoDate(dateStr: string): string {
  const parsed = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return dateStr;
  }
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}

export interface ParsedFrontmatterDocument {
  scalars: Record<string, string>;
  lists: Record<string, string[]>;
  body: string;
}

export function parseFrontmatterDocument(raw: string): ParsedFrontmatterDocument {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return {
      scalars: {},
      lists: {},
      body: raw,
    };
  }

  const frontmatterRaw = match[1];
  const body = match[2];
  const lines = frontmatterRaw.split(/\r?\n/);

  const scalars: Record<string, string> = {};
  const lists: Record<string, string[]> = {};
  let activeListKey: string | null = null;

  for (const line of lines) {
    const listItemMatch = line.match(/^\s*-\s+(.+)$/);
    if (activeListKey && listItemMatch) {
      const itemValue = stripQuotes(listItemMatch[1]);
      if (itemValue) {
        lists[activeListKey] = lists[activeListKey] ?? [];
        lists[activeListKey].push(itemValue);
      }
      continue;
    }

    activeListKey = null;
    const kvMatch = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!kvMatch) {
      continue;
    }

    const key = kvMatch[1].trim();
    const value = kvMatch[2].trim();

    if (!value) {
      activeListKey = key;
      lists[key] = lists[key] ?? [];
    } else if (value.startsWith('[') && value.endsWith(']')) {
      const inner = value.slice(1, -1);
      lists[key] = inner
        .split(',')
        .map((item) => stripQuotes(item))
        .filter(Boolean);
    } else {
      const cleaned = stripQuotes(value);
      scalars[key] = cleaned;
      if (cleaned) {
        lists[key] = [cleaned];
      }
    }
  }

  return { scalars, lists, body };
}

export function extractHeadings(blocks: MarkdownBlock[]): BlogHeading[] {
  return blocks
    .filter(
      (block): block is Extract<MarkdownBlock, { type: 'heading' }> =>
        block.type === 'heading' && (block.level === 2 || block.level === 3)
    )
    .map(({ id, level, text }) => ({ id, level, text }));
}

function parseFrontmatter(raw: string): {
  data: {
    title: string;
    date: string;
    description: string;
    tags: string[];
    draft: boolean;
  };
  body: string;
} {
  const { scalars, lists, body } = parseFrontmatterDocument(raw);

  return {
    data: {
      title: scalars.title || 'Untitled Note',
      date: scalars.date || '',
      description: scalars.description || '',
      tags: lists.tags ?? [],
      draft: (scalars.draft ?? '').toLowerCase() === 'true',
    },
    body,
  };
}

function estimateReadingMinutes(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
}

function isTableDivider(line: string): boolean {
  return /^\|?(\s*:?-+:?\s*\|)+\s*:?-+:?\s*\|?$/.test(line.trim());
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function slugifyHeading(text: string): string {
  const base = text
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
  return base || 'section';
}

export function parseMarkdownBlocks(markdown: string): MarkdownBlock[] {
  const lines = markdown.split(/\r?\n/);
  const blocks: MarkdownBlock[] = [];
  const headingCounts = new Map<string, number>();
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    const trimmed = line.trim();

    if (!trimmed) {
      index += 1;
      continue;
    }

    // Fenced code block
    const fenceMatch = trimmed.match(/^```([A-Za-z0-9_+-]*)$/);
    if (fenceMatch) {
      const language = fenceMatch[1] || 'text';
      const codeLines: string[] = [];
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith('```')) {
        codeLines.push(lines[index]);
        index += 1;
      }
      index += 1;
      blocks.push({ type: 'code', language, code: codeLines.join('\n') });
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,})$/.test(trimmed)) {
      blocks.push({ type: 'hr' });
      index += 1;
      continue;
    }

    // Headings
    const headingMatch = trimmed.match(/^(#{1,3})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length as 1 | 2 | 3;
      const text = headingMatch[2].trim();
      const baseSlug = slugifyHeading(text);
      const count = headingCounts.get(baseSlug) ?? 0;
      headingCounts.set(baseSlug, count + 1);
      const id = count === 0 ? baseSlug : `${baseSlug}-${count + 1}`;
      blocks.push({ type: 'heading', level, text, id });
      index += 1;
      continue;
    }

    // Standalone image
    const imageMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imageMatch) {
      blocks.push({
        type: 'image',
        alt: imageMatch[1].trim(),
        src: imageMatch[2].trim(),
      });
      index += 1;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (index < lines.length && lines[index].trim().startsWith('>')) {
        quoteLines.push(lines[index].trim().replace(/^>\s?/, ''));
        index += 1;
      }
      blocks.push({ type: 'blockquote', lines: quoteLines });
      continue;
    }

    // Markdown table
    if (
      trimmed.includes('|') &&
      index + 1 < lines.length &&
      isTableDivider(lines[index + 1])
    ) {
      const headers = splitTableRow(trimmed);
      index += 2;
      const rows: string[][] = [];
      while (index < lines.length && lines[index].trim().includes('|')) {
        rows.push(splitTableRow(lines[index]));
        index += 1;
      }
      blocks.push({ type: 'table', headers, rows });
      continue;
    }

    // Unordered or ordered list
    const isUnordered = /^[-*]\s+/.test(trimmed);
    const isOrdered = /^\d+\.\s+/.test(trimmed);
    if (isUnordered || isOrdered) {
      const items: string[] = [];
      const pattern = isUnordered ? /^[-*]\s+(.+)$/ : /^\d+\.\s+(.+)$/;
      while (index < lines.length) {
        const match = lines[index].trim().match(pattern);
        if (!match) {
          break;
        }
        items.push(match[1].trim());
        index += 1;
      }
      blocks.push({ type: 'list', ordered: isOrdered, items });
      continue;
    }

    // Paragraph (collect consecutive plain lines)
    const paragraphLines: string[] = [];
    while (index < lines.length) {
      const current = lines[index].trim();
      if (
        !current ||
        current.startsWith('```') ||
        /^#{1,3}\s+/.test(current) ||
        current.startsWith('>') ||
        /^[-*]\s+/.test(current) ||
        /^\d+\.\s+/.test(current) ||
        /^(-{3,}|\*{3,})$/.test(current) ||
        /^!\[([^\]]*)\]\(([^)]+)\)$/.test(current)
      ) {
        break;
      }
      paragraphLines.push(current);
      index += 1;
    }
    if (paragraphLines.length > 0) {
      blocks.push({ type: 'paragraph', text: paragraphLines.join(' ') });
    }
  }

  return blocks;
}

export function sanitizeHref(href: string): string | null {
  const trimmed = href.trim();
  if (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('#')
  ) {
    return trimmed;
  }
  return null;
}

const ALL_POSTS: BlogPost[] = Object.entries(rawBlogFiles).map(([filePath, raw]) => {
  const fileName = filePath.split('/').pop() ?? 'post.md';
  const slug = fileName.replace(/\.md$/i, '');
  const { data, body } = parseFrontmatter(raw);
  const blocks = parseMarkdownBlocks(body);
  const headings: BlogHeading[] = blocks
    .filter(
      (block): block is Extract<MarkdownBlock, { type: 'heading' }> =>
        block.type === 'heading' && (block.level === 2 || block.level === 3)
    )
    .map(({ id, level, text }) => ({ id, level, text }));

  return {
    slug,
    title: data.title,
    date: data.date,
    formattedDate: formatIsoDate(data.date),
    description: data.description,
    tags: data.tags,
    draft: data.draft,
    readingTimeMinutes: estimateReadingMinutes(body),
    blocks,
    headings,
    searchableText: `${data.title} ${data.description} ${data.tags.join(' ')} ${body}`.toLowerCase(),
  };
});

export function getPublishedPosts(): BlogPost[] {
  return ALL_POSTS.filter((post) => !post.draft).sort((a, b) =>
    b.date.localeCompare(a.date)
  );
}

export function getPublishedPostBySlug(slug: string): BlogPost | undefined {
  return getPublishedPosts().find((post) => post.slug === slug);
}

export function getAdjacentPublishedPosts(slug: string): {
  prev: BlogPost | null;
  next: BlogPost | null;
} {
  const posts = getPublishedPosts();
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: posts[index + 1] ?? null,
    next: posts[index - 1] ?? null,
  };
}

export function getAllBlogTags(posts: BlogPost[]): string[] {
  const seen = new Set<string>();
  for (const post of posts) {
    for (const tag of post.tags) {
      seen.add(tag);
    }
  }
  return Array.from(seen).sort((a, b) => a.localeCompare(b));
}
