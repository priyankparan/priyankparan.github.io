import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock3,
} from 'lucide-react';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { SafeImage, type SafeImageVariant } from '../components/SafeImage';
import { SEO } from '../components/SEO';
import {
  type ProjectMilestone,
  PROJECT_STATUS_LABEL,
  getProjectBySlug,
} from '../data/projects';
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

function MilestoneIcon({ status }: { status: ProjectMilestone['status'] }) {
  if (status === 'completed') {
    return (
      <CheckCircle2
        className="h-4 w-4 shrink-0 text-[var(--status-success)] mt-0.5"
        aria-hidden="true"
      />
    );
  }
  if (status === 'in-progress') {
    return (
      <Clock3
        className="h-4 w-4 shrink-0 text-[var(--accent-text)] mt-0.5"
        aria-hidden="true"
      />
    );
  }
  return (
    <Circle
      className="h-4 w-4 shrink-0 text-[var(--text-subtle)] mt-0.5"
      aria-hidden="true"
    />
  );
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

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const completedMilestones = project.milestones.filter(
    (item) => item.status === 'completed'
  ).length;
  const totalMilestones = project.milestones.length;
  const completionRatio =
    totalMilestones > 0
      ? Math.round((completedMilestones / totalMilestones) * 100)
      : 0;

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
          <div className="lg:col-span-8 space-y-10">
            <section
              id="project-progress"
              aria-labelledby="project-progress-heading"
              className="scroll-mt-24 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="space-y-1">
                  <h2
                    id="project-progress-heading"
                    className="font-display text-xl font-semibold text-[var(--text-primary)]"
                  >
                    Progress &amp; Milestones
                  </h2>
                  {project.statusNote && (
                    <p className="text-sm text-[var(--text-muted)]">
                      {project.statusNote}
                    </p>
                  )}
                </div>

                {totalMilestones > 0 && (
                  <span className="font-mono text-xs tabular-nums text-[var(--text-muted)] whitespace-nowrap">
                    {completedMilestones} of {totalMilestones} completed
                  </span>
                )}
              </div>

              {totalMilestones > 0 ? (
                <>
                  <div
                    role="progressbar"
                    aria-valuenow={completionRatio}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Milestone completion progress"
                    className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]"
                  >
                    <div
                      className="h-full rounded-full bg-[var(--accent-primary)] transition-[width] duration-300"
                      style={{ width: `${completionRatio}%` }}
                    />
                  </div>

                  <ol className="divide-y divide-[var(--border-hairline)]">
                    {project.milestones.map((milestone, index) => (
                      <li
                        key={`${milestone.title}-${index}`}
                        className="py-3.5 first:pt-1 last:pb-0 flex items-start gap-3"
                      >
                        <MilestoneIcon status={milestone.status} />
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <p className="text-sm font-medium text-[var(--text-primary)]">
                              {milestone.title}
                            </p>
                            <div className="flex items-center gap-2 font-mono text-xs tabular-nums text-[var(--text-subtle)] shrink-0">
                              <span
                                className={
                                  milestone.status === 'completed'
                                    ? 'text-[var(--status-success)]'
                                    : milestone.status === 'in-progress'
                                    ? 'text-[var(--accent-text)]'
                                    : 'text-[var(--text-muted)]'
                                }
                              >
                                {PROJECT_STATUS_LABEL[milestone.status]}
                              </span>
                              {milestone.formattedDate && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span>{milestone.formattedDate}</span>
                                </>
                              )}
                            </div>
                          </div>
                          {milestone.detail && (
                            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                              {milestone.detail}
                            </p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ol>
                </>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-hairline)] text-sm">
                  <span className="text-[var(--text-secondary)]">
                    Current stage:{' '}
                    <strong className="font-medium text-[var(--text-primary)]">
                      {PROJECT_STATUS_LABEL[project.status]}
                    </strong>
                  </span>
                  {project.formattedDate && (
                    <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                      Last updated {project.formattedDate}
                    </span>
                  )}
                </div>
              )}
            </section>

            <section
              id="project-documentation"
              aria-labelledby="project-documentation-heading"
              className="scroll-mt-24 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--border-hairline)]">
                <div className="flex items-center gap-2">
                  <BookOpen
                    className="h-4 w-4 text-[var(--accent-text)]"
                    aria-hidden="true"
                  />
                  <h2
                    id="project-documentation-heading"
                    className="font-display text-xl font-semibold text-[var(--text-primary)]"
                  >
                    Documentation
                  </h2>
                </div>

                {project.formattedDate && (
                  <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                    Updated {project.formattedDate}
                  </span>
                )}
              </div>

              {project.blocks.length > 0 ? (
                <MarkdownRenderer blocks={project.blocks} />
              ) : (
                <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                  {project.detailedDescription}
                </p>
              )}
            </section>

            {project.highlights.length > 0 && (
              <section
                id="project-highlights"
                className="scroll-mt-24 pt-6 border-t border-[var(--border-hairline)] space-y-3"
              >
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
            <nav
              aria-label="Project sections"
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/65 p-5 space-y-2.5"
            >
              <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                On this page
              </p>
              <ul className="space-y-1.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('project-progress')}
                    className="text-left text-[var(--text-muted)] hover:text-[var(--accent-text)] transition-colors duration-150 cursor-pointer"
                  >
                    Progress &amp; Milestones
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('project-documentation')}
                    className="text-left text-[var(--text-muted)] hover:text-[var(--accent-text)] transition-colors duration-150 cursor-pointer"
                  >
                    Documentation
                  </button>
                </li>
                {project.headings.map((heading) => (
                  <li
                    key={heading.id}
                    className={heading.level === 3 ? 'pl-5' : 'pl-2.5'}
                  >
                    <button
                      type="button"
                      onClick={() => scrollToSection(heading.id)}
                      className="text-left text-[var(--text-muted)] hover:text-[var(--accent-text)] transition-colors duration-150 cursor-pointer"
                    >
                      {heading.text}
                    </button>
                  </li>
                ))}
                {project.highlights.length > 0 && (
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('project-highlights')}
                      className="text-left text-[var(--text-muted)] hover:text-[var(--accent-text)] transition-colors duration-150 cursor-pointer"
                    >
                      Key Highlights
                    </button>
                  </li>
                )}
              </ul>
            </nav>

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

                {project.docsUrl && (
                  <a
                    href={project.docsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] whitespace-nowrap transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
                  >
                    <span>External Docs</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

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
