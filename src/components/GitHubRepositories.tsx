import { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, RefreshCw, Star } from 'lucide-react';
import { PROFILE } from '../data/profile';
import {
  fetchPublicRepositories,
  type GitHubReposResult,
} from '../utils/github';

interface GitHubRepositoriesProps {
  limit?: number;
}

export function GitHubRepositories({ limit = 6 }: GitHubRepositoriesProps) {
  const [result, setResult] = useState<GitHubReposResult>({
    status: 'loading',
    repos: [],
  });
  const [reloadToken, setReloadToken] = useState(0);

  const profileUrl = `https://github.com/${PROFILE.githubUsername}`;

  const loadRepos = useCallback((signal?: AbortSignal) => {
    setResult({ status: 'loading', repos: [] });
    fetchPublicRepositories(
      PROFILE.githubUsername,
      PROFILE.pinnedRepositories,
      signal
    ).then((next) => {
      if (!signal?.aborted) {
        setResult(next);
      }
    });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadRepos(controller.signal);
    return () => controller.abort();
  }, [loadRepos, reloadToken]);

  const visibleRepos = result.repos.slice(0, limit);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
            Public GitHub Repositories
          </h2>
          <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
            Fetched directly from the unauthenticated public GitHub API for{' '}
            <span className="font-mono text-[var(--text-primary)]">
              @{PROFILE.githubUsername}
            </span>
            .
          </p>
        </div>

        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] whitespace-nowrap transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
        >
          <span>View GitHub Profile</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {result.status === 'loading' && (
        <div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          aria-busy="true"
          aria-label="Loading public GitHub repositories"
        >
          {Array.from({ length: Math.min(limit, 3) }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-3"
            >
              <div className="h-4 w-1/2 rounded bg-[var(--bg-subtle)]" />
              <div className="h-3 w-full rounded bg-[var(--bg-subtle)]" />
              <div className="h-3 w-3/4 rounded bg-[var(--bg-subtle)]" />
            </div>
          ))}
        </div>
      )}

      {result.status === 'empty' && (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-3">
          <p className="text-sm text-[var(--text-secondary)]">
            No public non-fork repositories are currently listed under @{PROFILE.githubUsername}.
          </p>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent-text)] hover:underline"
          >
            <span>Open github.com/{PROFILE.githubUsername}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      )}

      {(result.status === 'rate-limited' || result.status === 'error') && (
        <div
          role="status"
          className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="space-y-1">
            <p className="text-sm font-medium text-[var(--text-primary)]">
              {result.status === 'rate-limited'
                ? 'GitHub API rate limit reached'
                : 'Repositories temporarily unavailable'}
            </p>
            <p className="text-sm text-[var(--text-muted)]">{result.message}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setReloadToken((n) => n + 1)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] whitespace-nowrap hover:bg-[var(--bg-subtle)] cursor-pointer"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Retry</span>
            </button>
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1 rounded-lg bg-[var(--accent-primary)] px-3.5 py-2 text-sm font-medium text-white whitespace-nowrap hover:bg-[var(--accent-primary-hover)]"
            >
              <span>Open GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      {result.status === 'success' && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleRepos.map((repo) => (
            <article
              key={repo.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition-colors duration-150 hover:border-[var(--border-strong)]"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                  <span className="font-mono">
                    {repo.isPinned ? 'Featured repository' : 'Public repository'}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                    <Star className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{repo.stars}</span>
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[var(--accent-text)] transition-colors duration-150"
                  >
                    <span>{repo.name}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </h3>

                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {repo.description ?? 'Public source repository on GitHub.'}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2 text-xs text-[var(--text-muted)] font-mono tabular-nums">
                <span>{repo.language ?? 'Documentation / Mixed'}</span>
                <span>
                  Updated {new Date(repo.updatedAt).toLocaleDateString('en-US', {
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
