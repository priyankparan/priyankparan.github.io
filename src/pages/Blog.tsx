import { useState } from 'react';
import { BlogCard } from '../components/BlogCard';
import { SEO } from '../components/SEO';
import { getAllBlogTags, getPublishedPosts } from '../utils/blog';

export function Blog() {
  const posts = getPublishedPosts();
  const tags = getAllBlogTags(posts);
  const [selectedTag, setSelectedTag] = useState<string>('all');

  const visiblePosts =
    selectedTag === 'all'
      ? posts
      : posts.filter((post) => post.tags.includes(selectedTag));

  return (
    <>
      <SEO
        title="Blog"
        description="Markdown-based technical notes on digital design, RTL verification, and Linux workflows."
      />

      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20 space-y-12">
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

        {tags.length > 0 && (
          <div
            role="group"
            aria-label="Filter articles by topic"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1"
          >
            <button
              type="button"
              onClick={() => setSelectedTag('all')}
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
                onClick={() => setSelectedTag(tag)}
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

        {visiblePosts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {visiblePosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 space-y-3">
            <p className="text-base font-medium text-[var(--text-primary)]">
              No published articles match this topic yet.
            </p>
            <button
              type="button"
              onClick={() => setSelectedTag('all')}
              className="inline-flex min-h-10 items-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
            >
              Show all articles
            </button>
          </div>
        )}
      </div>
    </>
  );
}
