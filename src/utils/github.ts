export interface GitHubRepo {
  id: number;
  name: string;
  fullName: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  url: string;
  updatedAt: string;
  isPinned: boolean;
}

export type GitHubFetchStatus =
  | 'loading'
  | 'success'
  | 'empty'
  | 'rate-limited'
  | 'error';

export interface GitHubReposResult {
  status: GitHubFetchStatus;
  repos: GitHubRepo[];
  message?: string;
}

interface RawGitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  updated_at: string;
  fork: boolean;
  archived: boolean;
}

export async function fetchPublicRepositories(
  username: string,
  pinnedRepositories: string[] = [],
  signal?: AbortSignal
): Promise<GitHubReposResult> {
  const cleanUser = username.trim();
  if (!cleanUser) {
    return {
      status: 'error',
      repos: [],
      message: 'GitHub username is not configured.',
    };
  }

  try {
    // Public GitHub REST endpoint only returns currently public repositories;
    // any repo toggled to private is omitted automatically and newly public repos appear.
    const endpoint = `https://api.github.com/users/${encodeURIComponent(
      cleanUser
    )}/repos?sort=updated&per_page=100&type=owner`;

    const response = await fetch(endpoint, {
      method: 'GET',
      cache: 'no-store',
      headers: {
        Accept: 'application/vnd.github+json',
      },
      signal,
    });

    if (response.status === 403 || response.status === 429) {
      return {
        status: 'rate-limited',
        repos: [],
        message:
          'Public GitHub API rate limit reached for this network. Open the GitHub profile link directly to view repositories.',
      };
    }

    if (response.status === 404) {
      return {
        status: 'error',
        repos: [],
        message: `GitHub account "${cleanUser}" could not be found.`,
      };
    }

    if (!response.ok) {
      return {
        status: 'error',
        repos: [],
        message: `Unable to load repositories right now (HTTP ${response.status}).`,
      };
    }

    const payload = (await response.json()) as RawGitHubRepo[];
    const pinnedSet = new Set(pinnedRepositories.map((name) => name.toLowerCase()));

    const normalized: GitHubRepo[] = payload
      .filter((repo) => !repo.archived && !repo.fork)
      .map((repo) => ({
        id: repo.id,
        name: repo.name,
        fullName: repo.full_name,
        description: repo.description,
        language: repo.language,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        url: repo.html_url,
        updatedAt: repo.updated_at,
        isPinned: pinnedSet.has(repo.name.toLowerCase()),
      }))
      .sort((a, b) => {
        if (a.isPinned !== b.isPinned) {
          return a.isPinned ? -1 : 1;
        }
        const dateOrder = b.updatedAt.localeCompare(a.updatedAt);
        if (dateOrder !== 0) {
          return dateOrder;
        }
        return b.stars - a.stars;
      });

    if (normalized.length === 0) {
      return { status: 'empty', repos: [] };
    }

    return { status: 'success', repos: normalized };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return { status: 'loading', repos: [] };
    }
    return {
      status: 'error',
      repos: [],
      message:
        'Network connection unavailable while contacting GitHub. Use the direct profile link instead.',
    };
  }
}
