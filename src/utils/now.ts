import nowRaw from '../content/now.md?raw';
import {
  type BlogHeading,
  type MarkdownBlock,
  extractHeadings,
  formatIsoDate,
  parseFrontmatterDocument,
  parseMarkdownBlocks,
} from './blog';

export interface NowDocument {
  title: string;
  subtitle: string;
  updatedAt: string;
  formattedUpdatedAt: string;
  location: string;
  blocks: MarkdownBlock[];
  headings: BlogHeading[];
}

export function getNowDocument(): NowDocument {
  const { scalars, body } = parseFrontmatterDocument(nowRaw);
  const blocks = parseMarkdownBlocks(body);
  const headings = extractHeadings(blocks);
  const updatedAt = scalars.updatedAt || '';

  return {
    title: scalars.title || 'Now',
    subtitle: scalars.subtitle || '',
    updatedAt,
    formattedUpdatedAt: updatedAt ? formatIsoDate(updatedAt) : '',
    location: scalars.location || '',
    blocks,
    headings,
  };
}
