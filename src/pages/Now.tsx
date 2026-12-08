import { ArrowRight } from 'lucide-react';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { SEO } from '../components/SEO';
import { PROFILE } from '../data/profile';
import { getNowDocument } from '../utils/now';
import { toHashHref } from '../utils/router';

export function Now() {
  const doc = getNowDocument();

  const scrollToHeading = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <SEO
        title="Now"
        description={
          doc.subtitle ||
          `Current engineering focus and changelog for ${PROFILE.name}.`
        }
      />

      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20 space-y-12">
        <header className="space-y-4 max-w-2xl">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono tabular-nums text-[var(--text-muted)]">
            <span className="font-sans font-medium text-[var(--accent-text)]">
              Engineering Log
            </span>
            {doc.formattedUpdatedAt && (
              <>
                <span aria-hidden="true">·</span>
                <span>Updated {doc.formattedUpdatedAt}</span>
              </>
            )}
            {doc.location && (
              <>
                <span aria-hidden="true">·</span>
                <span>{doc.location}</span>
              </>
            )}
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
            {doc.title}
          </h1>

          {doc.subtitle && (
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              {doc.subtitle}
            </p>
          )}
        </header>

        <div className="grid gap-10 lg:grid-cols-12 border-t border-[var(--border-hairline)] pt-10">
          <div className="lg:col-span-8">
            <MarkdownRenderer blocks={doc.blocks} />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            {doc.headings.length > 0 && (
              <nav
                aria-label="Changelog entries"
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-3"
              >
                <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                  Timeline
                </p>
                <ul className="space-y-2 text-sm">
                  {doc.headings.map((heading) => (
                    <li
                      key={heading.id}
                      className={heading.level === 3 ? 'pl-3' : undefined}
                    >
                      <button
                        type="button"
                        onClick={() => scrollToHeading(heading.id)}
                        className="text-left text-[var(--text-muted)] hover:text-[var(--accent-text)] transition-colors duration-150 cursor-pointer"
                      >
                        {heading.text}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/65 p-6 space-y-3">
              <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                Explore Active Work
              </p>
              <div className="flex flex-col gap-2 text-sm">
                <a
                  href={toHashHref('/projects')}
                  className="inline-flex items-center justify-between text-[var(--text-secondary)] hover:text-[var(--accent-text)] transition-colors duration-150"
                >
                  <span>Projects &amp; Simulations</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={toHashHref('/blog')}
                  className="inline-flex items-center justify-between text-[var(--text-secondary)] hover:text-[var(--accent-text)] transition-colors duration-150"
                >
                  <span>Technical Blog Notes</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={toHashHref('/experience')}
                  className="inline-flex items-center justify-between text-[var(--text-secondary)] hover:text-[var(--accent-text)] transition-colors duration-150"
                >
                  <span>Experience &amp; Certificates</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
