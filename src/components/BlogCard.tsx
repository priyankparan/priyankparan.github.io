import { ArrowRight } from 'lucide-react';
import type { BlogPostMeta } from '../utils/blog';
import { toHashHref } from '../utils/router';

interface BlogCardProps {
  post: BlogPostMeta;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition-colors duration-150 hover:border-[var(--border-strong)]">
      <div className="space-y-3">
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

        <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
          <a
            href={toHashHref(`/blog/${post.slug}`)}
            className="hover:text-[var(--accent-text)] transition-colors duration-150"
          >
            {post.title}
          </a>
        </h3>

        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
          {post.description}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-[var(--border-hairline)]">
        <a
          href={toHashHref(`/blog/${post.slug}`)}
          className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[var(--accent-text)] whitespace-nowrap hover:text-[var(--accent-text-hover)] transition-colors duration-150"
        >
          <span>Read article</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
