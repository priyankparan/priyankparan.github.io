import {
  type BlogHeading,
  type MarkdownBlock,
  extractHeadings,
  formatIsoDate,
  parseFrontmatterDocument,
  parseMarkdownBlocks,
  sanitizeHref,
} from '../utils/blog';

export type ProjectStatus = 'completed' | 'in-progress' | 'planned';

export interface Project {
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  detailedDescription: string;
  status: ProjectStatus;
  statusNote: string;
  date: string;
  formattedDate: string;
  order: number;
  technologies: string[];
  imagePath: string;
  imageAlt: string;
  githubUrl: string;
  demoUrl?: string;
  featured: boolean;
  draft: boolean;
  highlights: string[];
  blocks: MarkdownBlock[];
  headings: BlogHeading[];
}

export const PROJECT_STATUS_LABEL: Record<ProjectStatus, string> = {
  completed: 'Completed',
  'in-progress': 'In progress',
  planned: 'Planned',
};

const rawProjectFiles = import.meta.glob('../content/projects/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function normalizeProjectStatus(rawStatus: string | undefined): ProjectStatus {
  if (rawStatus === 'completed' || rawStatus === 'in-progress' || rawStatus === 'planned') {
    return rawStatus;
  }
  return 'in-progress';
}

function parseProjectMarkdown(filePath: string, raw: string): Project {
  const fileName = filePath.split('/').pop() ?? 'project.md';
  const slug = fileName.replace(/\.md$/i, '');
  const { scalars, lists, body } = parseFrontmatterDocument(raw);
  const blocks = parseMarkdownBlocks(body);
  const headings = extractHeadings(blocks);
  const parsedOrder = Number.parseInt(scalars.order ?? '', 10);
  const demoHref = scalars.demoUrl ? sanitizeHref(scalars.demoUrl) : null;
  const githubHref = sanitizeHref(scalars.githubUrl ?? '') ?? 'https://github.com/priyankparan';

  return {
    title: scalars.title || 'Untitled Project',
    slug,
    category: scalars.category || 'Engineering',
    shortDescription: scalars.shortDescription || '',
    detailedDescription: scalars.detailedDescription || scalars.shortDescription || '',
    status: normalizeProjectStatus(scalars.status),
    statusNote: scalars.statusNote || '',
    date: scalars.date || '',
    formattedDate: scalars.date ? formatIsoDate(scalars.date) : '',
    order: Number.isNaN(parsedOrder) ? 999 : parsedOrder,
    technologies: lists.technologies ?? [],
    imagePath: scalars.imagePath || '',
    imageAlt: scalars.imageAlt || scalars.title || 'Project visual',
    githubUrl: githubHref,
    demoUrl: demoHref ?? undefined,
    featured: (scalars.featured ?? '').toLowerCase() === 'true',
    draft: (scalars.draft ?? '').toLowerCase() === 'true',
    highlights: lists.highlights ?? [],
    blocks,
    headings,
  };
}

const ALL_PROJECTS: Project[] = Object.entries(rawProjectFiles)
  .map(([filePath, raw]) => parseProjectMarkdown(filePath, raw))
  .sort((a, b) => {
    if (a.order !== b.order) {
      return a.order - b.order;
    }
    return b.date.localeCompare(a.date);
  });

export const PROJECTS: Project[] = ALL_PROJECTS.filter((project) => !project.draft);

export function getPublishedProjects(): Project[] {
  return PROJECTS;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
