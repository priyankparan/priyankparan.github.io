import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, RefreshCw, Star } from 'lucide-react';
import { PROFILE } from '../data/profile';
import {
  fetchPublicRepositories,
  type GitHubReposResult,
} from '../utils/github';

interface GitHubRepositoriesProps {
  initialLimit?: number;
}

const AUTO_REFRESH_INTERVAL_MS = 90_000;
const FOCUS_REVALIDATE_THROTTLE_MS = 15_000;

export function GitHubRepositories({ initialLimit = 6 }: GitHubRepositoriesProps) {
  const [result, setResult] = useState<GitHubReposResult>({
    status: 'loading',
    repos: [],
  });
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const lastFetchedAtRef = useRef<number>(0);

  const profileUrl = `https://github.com/${PROFILE.githubUsername}`;

  const loadRepos = useCallback(
    async (options?: { background?: boolean; signal?: AbortSignal }) => {
      const isBackground = options?.background ?? false;
      if (isBackground) {
        setIsRefreshing(true);
      } else {
        setResult({ status: 'loading', repos: [] });
      }

      const next = await fetchPublicRepositories(
        PROFILE.githubUsername,
        PROFILE.pinnedRepositories,
        options?.signal
      );

      if (options?.signal?.aborted) {
        return;
      }

      setIsRefreshing(false);

      if (isBackground && (next.status === 'rate-limited' || next.status === 'error')) {
        return;
      }

      lastFetchedAtRef.current = Date.now();
      setResult(next);
    },
    []
  );

  useEffect(() => {
    const controller = new AbortController();
    void loadRepos({ background: false, signal: controller.signal });

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void loadRepos({ background: true });
      }
    }, AUTO_REFRESH_INTERVAL_MS);

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState !== 'visible') {
        return;
      }
      if (Date.now() - lastFetchedAtRef.current < FOCUS_REVALIDATE_THROTTLE_MS) {
        return;
      }
      void loadRepos({ background: true });
    };

    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    window.addEventListener('focus', handleVisibilityOrFocus);

    return () => {
      controller.abort();
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
      window.removeEventListener('focus', handleVisibilityOrFocus);
    };
  }, [loadRepos]);

  const hasMoreRepos = result.repos.length > initialLimit;
  const visibleRepos = showAll ? result.repos : result.repos.slice(0, initialLimit);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
            Public GitHub Repositories
          </h2>
          <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
            Live public repositories under{' '}
            <span className="font-mono text-[var(--text-primary)]">
              @{PROFILE.githubUsername}
            </span>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => void loadRepos({ background: result.status === 'success' })}
            disabled={isRefreshing || result.status === 'loading'}
            aria-label="Refresh public GitHub repositories"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-secondary)] whitespace-nowrap transition-colors duration-150 hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] disabled:opacity-60 cursor-pointer"
          >
            <RefreshCw
              className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>Refresh</span>
          </button>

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
      </div>

      {result.status === 'loading' && (
        <div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          aria-busy="true"
          aria-label="Loading public GitHub repositories"
        >
          {Array.from({ length: 3 }).map((_, idx) => (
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
              onClick={() => void loadRepos({ background: false })}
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
        <div className="space-y-6">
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
                    Updated{' '}
                    {new Date(repo.updatedAt).toLocaleDateString('en-US', {
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {hasMoreRepos && (
            <div>
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex min-h-10 items-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-subtle)] cursor-pointer"
              >
                {showAll
                  ? `Show fewer repositories`
                  : `Show all ${result.repos.length} public repositories`}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
