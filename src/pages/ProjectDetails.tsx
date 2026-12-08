import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { SafeImage, type SafeImageVariant } from '../components/SafeImage';
import { SEO } from '../components/SEO';
import { getProjectBySlug, PROJECT_STATUS_LABEL } from '../data/projects';
import { toHashHref } from '../utils/router';

interface ProjectDetailsProps {
  slug: string;
}

function resolveVariant(slug: string): SafeImageVariant {
  if (slug === 'niti-vahan-eyantra') {
    return 'niti-vahan-eyantra';
  }
  if (slug === 'vlsi-learning') {
    return 'vlsi-learning';
  }
  return 'generic';
}

export function ProjectDetails({ slug }: ProjectDetailsProps) {
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <>
        <SEO title="Project Not Found" />
        <div className="mx-auto max-w-4xl px-6 py-20 space-y-6">
          <h1 className="font-display text-3xl font-semibold text-[var(--text-primary)]">
            Project not found
          </h1>
          <p className="text-base text-[var(--text-muted)]">
            No project entry matches the requested route.
          </p>
          <a
            href={toHashHref('/projects')}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </a>
        </div>
      </>
    );
  }

  const scrollToHeading = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <SEO title={project.title} description={project.shortDescription} />

      <article className="mx-auto max-w-4xl px-6 py-14 lg:py-20 space-y-10">
        <a
          href={toHashHref('/projects')}
          className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-150"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </a>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-[var(--text-muted)]">
            <span
              className={
                project.status === 'completed'
                  ? 'text-[var(--status-success)]'
                  : 'text-[var(--accent-text)]'
              }
            >
              {PROJECT_STATUS_LABEL[project.status]}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            {project.formattedDate && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-xs tabular-nums">
                  Updated {project.formattedDate}
                </span>
              </>
            )}
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
            {project.shortDescription}
          </p>

          {project.statusNote && (
            <p className="text-sm text-[var(--text-muted)]">
              Status note: {project.statusNote}
            </p>
          )}
        </header>

        <SafeImage
          src={project.imagePath}
          alt={project.imageAlt}
          variant={resolveVariant(project.slug)}
          caption={project.statusNote}
          className="aspect-[16/9] w-full"
        />

        <div className="grid gap-10 lg:grid-cols-12 pt-4 border-t border-[var(--border-hairline)]">
          <div className="lg:col-span-8 space-y-8">
            {project.blocks.length > 0 ? (
              <MarkdownRenderer blocks={project.blocks} />
            ) : (
              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  Overview
                </h2>
                <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                  {project.detailedDescription}
                </p>
              </section>
            )}

            {project.highlights.length > 0 && (
              <section className="pt-6 border-t border-[var(--border-hairline)] space-y-3">
                <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  Key Highlights
                </h2>
                <ul className="space-y-2.5 text-base text-[var(--text-secondary)] list-disc pl-5">
                  {project.highlights.map((item) => (
                    <li key={item} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            {project.headings.length > 1 && (
              <nav
                aria-label="Project sections"
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/65 p-5 space-y-2.5"
              >
                <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                  Sections
                </p>
                <ul className="space-y-1.5 text-sm">
                  {project.headings.map((heading) => (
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

            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-5">
              {project.technologies.length > 0 && (
                <div className="space-y-2">
                  <h2 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    Technologies &amp; Topics
                  </h2>
                  <ul className="space-y-1.5 font-mono text-xs text-[var(--text-secondary)]">
                    {project.technologies.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-col gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[var(--accent-primary-hover)]"
                >
                  <span>View on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] whitespace-nowrap transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
                  >
                    <span>Live Reference</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
