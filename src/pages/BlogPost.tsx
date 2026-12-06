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

      <article className="mx-auto max-w-3xl px-6 py-14 lg:py-20 space-y-10">
        <a
          href={toHashHref('/blog')}
          className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-150"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Blog</span>
        </a>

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
