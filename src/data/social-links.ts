export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  description: string;
}

// Add your real public profile URLs here. Leave url empty ('') for any link you are not ready to publish.
export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@priyankparan',
    url: 'https://github.com/priyankparan',
    description: 'Public repositories, simulation code, and learning notes.',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/priyankparan',
    url: 'https://www.linkedin.com/in/priyankparan/',
    description: 'Academic background and engineering connections.',
  },
];
