import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { BlogCard } from '../components/BlogCard';
import { SEO } from '../components/SEO';
import { getAllBlogTags, getPublishedPosts } from '../utils/blog';
import { toHashHref } from '../utils/router';

interface BlogProps {
  initialTag?: string | null;
}

export function Blog({ initialTag }: BlogProps) {
  const posts = getPublishedPosts();
  const tags = getAllBlogTags(posts);
  const validInitialTag =
    initialTag && tags.includes(initialTag) ? initialTag : 'all';

  const [selectedTag, setSelectedTag] = useState<string>(validInitialTag);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setSelectedTag(initialTag && tags.includes(initialTag) ? initialTag : 'all');
  }, [initialTag, tags.join('|')]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      event.preventDefault();
      searchInputRef.current?.focus();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const selectTag = (nextTag: string) => {
    setSelectedTag(nextTag);
    const targetHash =
      nextTag === 'all'
        ? toHashHref('/blog')
        : toHashHref(`/blog?tag=${encodeURIComponent(nextTag)}`);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
  };

  const handleCardTagClick = (tag: string) => {
    selectTag(selectedTag === tag ? 'all' : tag);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const searchTerms = normalizedQuery ? normalizedQuery.split(/\s+/) : [];

  const visiblePosts = posts.filter((post) => {
    const matchesTag = selectedTag === 'all' || post.tags.includes(selectedTag);
    const matchesQuery =
      searchTerms.length === 0 ||
      searchTerms.every((term) => post.searchableText.includes(term));
    return matchesTag && matchesQuery;
  });

  const hasActiveFilters = selectedTag !== 'all' || normalizedQuery.length > 0;

  return (
    <>
      <SEO
        title="Blog"
        description="Markdown-based technical notes on digital design, RTL verification, and Linux workflows."
      />

      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20 space-y-10">
        <div className="space-y-3 max-w-2xl">
          <p className="text-sm font-medium text-[var(--text-muted)]">Blog</p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
            Technical Notes &amp; Articles
          </h1>
        </div>

        <div className="space-y-4">
          <div className="relative w-full">
            <label htmlFor="blog-search" className="sr-only">
              Search blog articles by title or keywords
            </label>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              id="blog-search"
              type="text"
              role="searchbox"
              autoComplete="off"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Escape' && searchQuery) {
                  event.preventDefault();
                  setSearchQuery('');
                }
              }}
              placeholder="Search by title or keywords..."
              className="min-h-12 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] pl-11 pr-12 py-3 text-base text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:border-[var(--accent-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  searchInputRef.current?.focus();
                }}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 hidden sm:inline-flex h-6 items-center rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 font-mono text-xs text-[var(--text-subtle)]"
              >
                /
              </kbd>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {tags.length > 0 ? (
              <div
                role="group"
                aria-label="Filter articles by topic"
                className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1 self-start"
              >
                <button
                  type="button"
                  onClick={() => selectTag('all')}
                  aria-pressed={selectedTag === 'all'}
                  className={`min-h-9 rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    selectedTag === 'all'
                      ? 'bg-[var(--bg-tab-active)] text-[var(--text-primary)] shadow-xs'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  All topics
                </button>
                {tags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => selectTag(tag)}
                    aria-pressed={selectedTag === tag}
                    className={`min-h-9 rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                      selectedTag === tag
                        ? 'bg-[var(--bg-tab-active)] text-[var(--text-primary)] shadow-xs'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            ) : (
              <div />
            )}

            <span
              aria-live="polite"
              className="font-mono text-xs tabular-nums text-[var(--text-muted)] whitespace-nowrap shrink-0"
            >
              {hasActiveFilters
                ? `${visiblePosts.length} of ${posts.length} ${posts.length === 1 ? 'article' : 'articles'}`
                : `${posts.length} ${posts.length === 1 ? 'article' : 'articles'}`}
            </span>
          </div>
        </div>

        {visiblePosts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {visiblePosts.map((post) => (
              <BlogCard
                key={post.slug}
                post={post}
                activeTag={selectedTag}
                onTagClick={handleCardTagClick}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 space-y-3">
            <p className="text-base font-medium text-[var(--text-primary)]">
              No published articles match your current filter.
            </p>
            <p className="text-sm text-[var(--text-muted)]">
              Try a different keyword or reset the topic filter to see all notes.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  selectTag('all');
                  setSearchQuery('');
                }}
                className="inline-flex min-h-10 items-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
}
