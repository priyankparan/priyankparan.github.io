import {
  type MarkdownBlock,
  formatIsoDate,
  parseFrontmatterDocument,
  parseMarkdownBlocks,
  sanitizeHref,
} from './blog';

export type CertificateCategory = 'Certificate' | 'Lab Report' | 'Coursework';

export interface CertificateEntry {
  slug: string;
  title: string;
  issuer: string;
  date: string;
  formattedDate: string;
  category: CertificateCategory;
  credentialId?: string;
  filePath?: string;
  verifyUrl?: string;
  skills: string[];
  summary: string;
  draft: boolean;
  blocks: MarkdownBlock[];
}

const rawCertificateFiles = import.meta.glob('../content/certificates/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function normalizeCategory(rawCategory: string | undefined): CertificateCategory {
  if (rawCategory === 'Lab Report' || rawCategory === 'Coursework' || rawCategory === 'Certificate') {
    return rawCategory;
  }
  return 'Certificate';
}

function parseCertificateMarkdown(filePath: string, raw: string): CertificateEntry {
  const fileName = filePath.split('/').pop() ?? 'certificate.md';
  const slug = fileName.replace(/\.md$/i, '');
  const { scalars, lists, body } = parseFrontmatterDocument(raw);
  const blocks = parseMarkdownBlocks(body);
  const safeFilePath = scalars.filePath ? sanitizeHref(scalars.filePath) : null;
  const safeVerifyUrl = scalars.verifyUrl ? sanitizeHref(scalars.verifyUrl) : null;

  return {
    slug,
    title: scalars.title || 'Untitled Document',
    issuer: scalars.issuer || '',
    date: scalars.date || '',
    formattedDate: scalars.date ? formatIsoDate(scalars.date) : '',
    category: normalizeCategory(scalars.category),
    credentialId: scalars.credentialId || undefined,
    filePath: safeFilePath ?? undefined,
    verifyUrl: safeVerifyUrl ?? undefined,
    skills: lists.skills ?? [],
    summary: scalars.summary || '',
    draft: (scalars.draft ?? '').toLowerCase() === 'true',
    blocks,
  };
}

const ALL_CERTIFICATES: CertificateEntry[] = Object.entries(rawCertificateFiles)
  .map(([filePath, raw]) => parseCertificateMarkdown(filePath, raw))
  .sort((a, b) => b.date.localeCompare(a.date));

export function getPublishedCertificates(): CertificateEntry[] {
  return ALL_CERTIFICATES.filter((entry) => !entry.draft);
}
