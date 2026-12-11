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

export interface ProjectMilestone {
  status: ProjectStatus;
  title: string;
  detail?: string;
  date?: string;
  formattedDate?: string;
}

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
  docsUrl?: string;
  featured: boolean;
  draft: boolean;
  tags: string[];
  highlights: string[];
  milestones: ProjectMilestone[];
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
  const cleaned = rawStatus?.trim().toLowerCase();
  if (cleaned === 'completed' || cleaned === 'done') {
    return 'completed';
  }
  if (cleaned === 'planned' || cleaned === 'upcoming' || cleaned === 'todo') {
    return 'planned';
  }
  return 'in-progress';
}

function parseMilestones(rawEntries: string[]): ProjectMilestone[] {
  return rawEntries
    .map((entry): ProjectMilestone | null => {
      const trimmed = entry.trim();
      if (!trimmed) {
        return null;
      }

      if (trimmed.includes('|')) {
        const parts = trimmed.split('|').map((part) => part.trim());
        const status = normalizeProjectStatus(parts[0]);
        const title = parts[1] || 'Milestone';
        const detail = parts[2] || undefined;
        const date = parts[3] || undefined;
        return {
          status,
          title,
          detail,
          date,
          formattedDate: date ? formatIsoDate(date) : undefined,
        };
      }

      return {
        status: 'in-progress',
        title: trimmed,
      };
    })
    .filter((item): item is ProjectMilestone => item !== null);
}

function parseProjectMarkdown(filePath: string, raw: string): Project {
  const fileName = filePath.split('/').pop() ?? 'project.md';
  const slug = fileName.replace(/\.md$/i, '');
  const { scalars, lists, body } = parseFrontmatterDocument(raw);
  const blocks = parseMarkdownBlocks(body);
  const headings = extractHeadings(blocks);
  const parsedOrder = Number.parseInt(scalars.order ?? '', 10);
  const demoHref = scalars.demoUrl ? sanitizeHref(scalars.demoUrl) : null;
  const docsHref = scalars.docsUrl ? sanitizeHref(scalars.docsUrl) : null;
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
    docsUrl: docsHref ?? undefined,
    featured: (scalars.featured ?? '').toLowerCase() === 'true',
    draft: (scalars.draft ?? '').toLowerCase() === 'true',
    tags: lists.tags ?? [],
    highlights: lists.highlights ?? [],
    milestones: parseMilestones(lists.milestones ?? []),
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

export type ProjectCategoryFilter =
  | 'all'
  | 'vlsi'
  | 'embedded-systems'
  | 'linux'
  | 'robotics';

export const PROJECT_CATEGORY_OPTIONS: {
  value: ProjectCategoryFilter;
  label: string;
}[] = [
  { value: 'all', label: 'All categories' },
  { value: 'vlsi', label: 'VLSI' },
  { value: 'embedded-systems', label: 'Embedded Systems' },
  { value: 'linux', label: 'Linux' },
  { value: 'robotics', label: 'Robotics' },
];

const CATEGORY_KEYWORDS: Record<Exclude<ProjectCategoryFilter, 'all'>, string[]> = {
  vlsi: [
    'vlsi',
    'digital design',
    'rtl',
    'verilog',
    'systemverilog',
    'vhdl',
    'yosys',
    'gtkwave',
    'klayout',
    'fpga',
    'asic',
  ],
  'embedded-systems': [
    'embedded',
    'esp32',
    'arduino',
    'stm32',
    'microcontroller',
    'firmware',
    'iot',
    'uart',
    'spi',
    'i2c',
  ],
  linux: [
    'linux',
    'bash',
    'shell',
    'kernel',
    'posix',
    'dotfiles',
  ],
  robotics: [
    'robotics',
    'coppeliasim',
    'ackermann',
    'stanley',
    'opencv',
    'ros',
  ],
};

export function matchesProjectCategory(
  project: Project,
  category: ProjectCategoryFilter
): boolean {
  if (category === 'all') {
    return true;
  }

  const haystack = [
    project.category,
    project.title,
    project.shortDescription,
    ...project.tags,
    ...project.technologies,
  ]
    .join(' ')
    .toLowerCase();

  return CATEGORY_KEYWORDS[category].some((keyword) =>
    haystack.includes(keyword)
  );
}
