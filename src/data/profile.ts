import profileRaw from '../content/profile.md?raw';
import { parseFrontmatterDocument, sanitizeHref } from '../utils/blog';

export interface PriorEducationEntry {
  level: string;
  year: string;
  school: string;
  board: string;
  result: string;
}

export interface ExperienceEntry {
  title: string;
  organization: string;
  period: string;
  type: 'Competition' | 'Internship' | string;
  status: 'Ongoing' | 'Completed';
  summary: string;
  highlights?: string[];
  tools?: string[];
  projectSlug?: string;
}

export interface EducationEntry {
  degree: string;
  field: string;
  institution: string;
  shortInstitution: string;
  location: string;
  timeline: string;
  status: string;
  cgpa: string;
  sgpaBreakdown: string;
  notes: string;
  coursework: string[];
  priorEducation: PriorEducationEntry[];
}

export interface ProfileConfig {
  name: string;
  shortName: string;
  headline: string;
  introduction: string;
  aboutSummary: string;
  location: string;
  email: string;
  isPlaceholderEmail: boolean;
  githubUsername: string;
  pinnedRepositories: string[];
  profileImagePath: string;
  resumePath: string;
  resumeFileName: string;
  education: EducationEntry;
  experiences: ExperienceEntry[];
  interests: string[];
  currentLearning: string[];
}

const rawExperienceFiles = import.meta.glob('../content/experience/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function parseExperienceEntries(): ExperienceEntry[] {
  return Object.entries(rawExperienceFiles)
    .map(([, raw]) => {
      const { scalars, lists } = parseFrontmatterDocument(raw);
      const draft = (scalars.draft ?? '').toLowerCase() === 'true';
      const order = Number.parseInt(scalars.order ?? '', 10);
      const status: 'Ongoing' | 'Completed' =
        scalars.status === 'Completed' ? 'Completed' : 'Ongoing';

      return {
        draft,
        order: Number.isNaN(order) ? 999 : order,
        entry: {
          title: scalars.title || 'Untitled Experience',
          organization: scalars.organization || '',
          period: scalars.period || '',
          type: scalars.type || 'Experience',
          status,
          summary: scalars.summary || '',
          highlights: lists.highlights ?? [],
          tools: lists.tools ?? [],
          projectSlug: scalars.projectSlug || undefined,
        } satisfies ExperienceEntry,
      };
    })
    .filter((item) => !item.draft)
    .sort((a, b) => a.order - b.order)
    .map((item) => item.entry);
}

function parseProfileSections(body: string): {
  introduction: string;
  aboutSummary: string;
  priorEducation: PriorEducationEntry[];
} {
  const sections = new Map<string, string[]>();
  let currentHeading = '';

  for (const line of body.split(/\r?\n/)) {
    const headingMatch = line.match(/^##\s+(.+)$/);
    if (headingMatch) {
      currentHeading = headingMatch[1].trim().toLowerCase();
      sections.set(currentHeading, []);
      continue;
    }
    if (currentHeading) {
      sections.get(currentHeading)?.push(line);
    }
  }

  const introduction = (sections.get('introduction') ?? [])
    .map((line) => line.trim())
    .filter(Boolean)
    .join(' ');

  const aboutSummary = (sections.get('about summary') ?? [])
    .map((line) => line.trim())
    .filter(Boolean)
    .join(' ');

  const priorEducation: PriorEducationEntry[] = [];
  for (const line of sections.get('prior schooling') ?? []) {
    const bulletMatch = line.trim().match(/^-\s+(.+)$/);
    if (!bulletMatch) {
      continue;
    }
    const parts = bulletMatch[1].split('|').map((part) => part.trim());
    if (parts.length >= 5) {
      priorEducation.push({
        level: parts[0],
        year: parts[1],
        school: parts[2],
        board: parts[3],
        result: parts[4],
      });
    }
  }

  return { introduction, aboutSummary, priorEducation };
}

function loadProfile(): ProfileConfig {
  const { scalars, lists, body } = parseFrontmatterDocument(profileRaw);
  const sections = parseProfileSections(body);
  const safeImagePath =
    (scalars.profileImagePath ? sanitizeHref(scalars.profileImagePath) : null) ??
    '/images/profile/profile.jpg';
  const safeResumePath =
    (scalars.resumePath ? sanitizeHref(scalars.resumePath) : null) ??
    '/documents/Priyank%20-%20Resume.pdf';

  return {
    name: scalars.name || 'Priyank Paran Kalita',
    shortName: scalars.shortName || scalars.name || 'Priyank Paran Kalita',
    headline: scalars.headline || '',
    introduction: sections.introduction,
    aboutSummary: sections.aboutSummary,
    location: scalars.location || '',
    email: scalars.email || '',
    isPlaceholderEmail: (scalars.isPlaceholderEmail ?? '').toLowerCase() === 'true',
    githubUsername: scalars.githubUsername || '',
    pinnedRepositories: lists.pinnedRepositories ?? [],
    profileImagePath: safeImagePath,
    resumePath: safeResumePath,
    resumeFileName: scalars.resumeFileName || 'Resume.pdf',
    education: {
      degree: scalars.degree || '',
      field: scalars.field || '',
      institution: scalars.institution || '',
      shortInstitution: scalars.shortInstitution || '',
      location: scalars.educationLocation || '',
      timeline: scalars.timeline || '',
      status: scalars.status || '',
      cgpa: scalars.cgpa || '',
      sgpaBreakdown: scalars.sgpaBreakdown || '',
      notes: scalars.educationNotes || '',
      coursework: lists.coursework ?? [],
      priorEducation: sections.priorEducation,
    },
    experiences: parseExperienceEntries(),
    interests: lists.interests ?? [],
    currentLearning: lists.currentLearning ?? [],
  };
}

export const PROFILE: ProfileConfig = loadProfile();
