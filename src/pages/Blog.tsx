import { useEffect, useState } from 'react';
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

  useEffect(() => {
    setSelectedTag(initialTag && tags.includes(initialTag) ? initialTag : 'all');
  }, [initialTag, tags.join('|')]);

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

  const visiblePosts = posts.filter((post) => {
    const matchesTag = selectedTag === 'all' || post.tags.includes(selectedTag);
    const matchesQuery =
      !normalizedQuery || post.searchableText.includes(normalizedQuery);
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
        <div className="space-y-4 max-w-2xl">
          <p className="text-sm font-medium text-[var(--text-muted)]">Blog</p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
            Technical Notes &amp; Articles
          </h1>
          <p className="text-base leading-relaxed text-[var(--text-secondary)]">
            Short write-ups stored as Markdown files in{' '}
            <code className="font-mono text-sm bg-[var(--bg-subtle)] px-1.5 py-0.5 rounded border border-[var(--border-hairline)]">
              src/content/blog/
            </code>
            . Draft articles remain unpublished until ready.
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {tags.length > 0 && (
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
          )}

          <div className="flex items-center gap-4 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-72">
              <label htmlFor="blog-search" className="sr-only">
                Search blog articles
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                aria-hidden="true"
              />
              <input
                id="blog-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search notes (e.g. Verilog, Git)..."
                className="min-h-10 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] pl-9 pr-9 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:border-[var(--accent-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <span className="font-mono text-xs tabular-nums text-[var(--text-muted)] whitespace-nowrap shrink-0">
              {visiblePosts.length} {visiblePosts.length === 1 ? 'article' : 'articles'}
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
