import { useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { SEO } from '../components/SEO';
import { getPublishedPostBySlug } from '../utils/blog';
import { toHashHref } from '../utils/router';

interface BlogPostProps {
  slug: string;
}

export function BlogPost({ slug }: BlogPostProps) {
  const post = getPublishedPostBySlug(slug);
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
      const next = Math.min(100, Math.round((scrolled / totalScrollable) * 100));
      setProgress(next);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [post]);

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
            <span>{post.readingTimeMinutes} min read</span>
            {post.tags.length > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-sans">{post.tags.join(' / ')}</span>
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

        <MarkdownRenderer blocks={post.blocks} />
      </article>
    </>
  );
}
