import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, List } from 'lucide-react';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { SEO } from '../components/SEO';
import { getAdjacentPublishedPosts, getPublishedPostBySlug } from '../utils/blog';
import { toHashHref } from '../utils/router';

interface BlogPostProps {
  slug: string;
}

export function BlogPost({ slug }: BlogPostProps) {
  const post = getPublishedPostBySlug(slug);
  const { prev, next } = getAdjacentPublishedPosts(slug);
  const articleRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!post) {
      setProgress(0);
      return;
    }

    const updateProgress = () => {
      const element = articleRef.current;
      if (!element) {
        return;
      }

      const rect = element.getBoundingClientRect();
      const totalScrollable = element.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) {
        setProgress(100);
        return;
      }

      const scrolled = Math.max(0, -rect.top);
      const nextProgress = Math.min(
        100,
        Math.round((scrolled / totalScrollable) * 100)
      );
      setProgress(nextProgress);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [post]);

  const scrollToHeading = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!post) {
    return (
      <>
        <SEO title="Article Not Found" />
        <div className="mx-auto max-w-3xl px-6 py-20 space-y-6">
          <h1 className="font-display text-3xl font-semibold text-[var(--text-primary)]">
            Article not found
          </h1>
          <p className="text-base text-[var(--text-muted)]">
            This post does not exist or is currently marked as a draft.
          </p>
          <a
            href={toHashHref('/blog')}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Blog</span>
          </a>
        </div>
      </>
    );
  }

  return (
    <>
      <SEO title={post.title} description={post.description} />

      <div
        role="progressbar"
        aria-label="Article reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        className="fixed top-0 left-0 right-0 z-40 h-[3px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-[var(--accent-text)] transition-[width] duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>

      <article
        ref={articleRef}
        className="mx-auto max-w-3xl px-6 py-14 lg:py-20 space-y-10"
      >
        <div className="flex items-center justify-between gap-4">
          <a
            href={toHashHref('/blog')}
            className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-150"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Blog</span>
          </a>

          <span className="font-mono text-xs tabular-nums text-[var(--text-subtle)]">
            {progress}% read
          </span>
        </div>

        <header className="space-y-4 pb-8 border-b border-[var(--border-hairline)]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-muted)] font-mono tabular-nums">
            <time dateTime={post.date}>{post.formattedDate}</time>
            <span aria-hidden="true">·</span>
            <span>~{post.readingTimeMinutes} min read</span>
            {post.tags.length > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <div className="inline-flex flex-wrap items-center gap-x-1.5 font-sans">
                  {post.tags.map((tag, index) => (
                    <span key={tag} className="inline-flex items-center gap-x-1.5">
                      {index > 0 && (
                        <span aria-hidden="true" className="text-[var(--text-subtle)]">
                          /
                        </span>
                      )}
                      <a
                        href={toHashHref(`/blog?tag=${encodeURIComponent(tag)}`)}
                        className="text-[var(--text-muted)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent-text)] hover:underline"
                      >
                        {tag}
                      </a>
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
            {post.title}
          </h1>

          {post.description && (
            <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
              {post.description}
            </p>
          )}
        </header>

        {post.headings.length >= 2 && (
          <nav
            aria-label="Table of contents"
            className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-3"
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              <List className="h-3.5 w-3.5" aria-hidden="true" />
              <span>On this page</span>
            </div>
            <ul className="space-y-1.5 text-sm">
              {post.headings.map((heading) => (
                <li
                  key={heading.id}
                  className={heading.level === 3 ? 'pl-4' : undefined}
                >
                  <button
                    type="button"
                    onClick={() => scrollToHeading(heading.id)}
                    className="text-left text-[var(--text-secondary)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent-text)] hover:underline cursor-pointer"
                  >
                    {heading.text}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <MarkdownRenderer blocks={post.blocks} />

        <footer className="pt-8 border-t border-[var(--border-hairline)] space-y-8">
          <div className="flex items-center justify-between gap-4">
            <a
              href={toHashHref('/blog')}
              className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-150"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All articles</span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-subtle)] cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to top</span>
            </button>
          </div>

          {(prev || next) && (
            <nav
              aria-label="Adjacent articles"
              className="grid gap-4 sm:grid-cols-2"
            >
              {prev ? (
                <a
                  href={toHashHref(`/blog/${prev.slug}`)}
                  className="group rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-1.5 transition-colors duration-150 hover:border-[var(--border-strong)]"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Previous article</span>
                  </span>
                  <p className="font-display text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors duration-150">
                    {prev.title}
                  </p>
                  <p className="font-mono text-xs tabular-nums text-[var(--text-subtle)]">
                    {prev.formattedDate}
                  </p>
                </a>
              ) : (
                <div className="hidden sm:block" />
              )}

              {next ? (
                <a
                  href={toHashHref(`/blog/${next.slug}`)}
                  className="group rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-1.5 sm:text-right transition-colors duration-150 hover:border-[var(--border-strong)]"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] sm:justify-end sm:w-full">
                    <span>Next article</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <p className="font-display text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors duration-150">
                    {next.title}
                  </p>
                  <p className="font-mono text-xs tabular-nums text-[var(--text-subtle)]">
                    {next.formattedDate}
                  </p>
                </a>
              ) : (
                <div className="hidden sm:block" />
              )}
            </nav>
          )}
        </footer>
      </article>
    </>
  );
}
