import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { type Project, PROJECT_STATUS_LABEL } from '../data/projects';
import { toHashHref } from '../utils/router';
import { SafeImage, type SafeImageVariant } from './SafeImage';

interface ProjectCardProps {
  project: Project;
  compact?: boolean;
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

export function ProjectCard({ project, compact = false }: ProjectCardProps) {
  const statusLabel = PROJECT_STATUS_LABEL[project.status];

  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition-colors duration-150 hover:border-[var(--border-strong)]">
      <div className="space-y-4">
        {!compact && (
          <SafeImage
            src={project.imagePath}
            alt={project.imageAlt}
            variant={resolveVariant(project.slug)}
            caption={project.statusNote}
            className="aspect-[16/9] w-full"
          />
        )}

        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[var(--text-muted)]">
            <span
              className={
                project.status === 'completed'
                  ? 'text-[var(--status-success)]'
                  : project.status === 'in-progress'
                  ? 'text-[var(--accent-text)]'
                  : 'text-[var(--text-muted)]'
              }
            >
              {statusLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
          </div>

          <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
            <a
              href={toHashHref(`/projects/${project.slug}`)}
              className="hover:text-[var(--accent-text)] transition-colors duration-150"
            >
              {project.title}
            </a>
          </h3>

          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.shortDescription}
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-4 pt-4 border-t border-[var(--border-hairline)]">
        <p className="font-mono text-xs leading-relaxed text-[var(--text-muted)]">
          {project.technologies.join(' / ')}
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={toHashHref(`/projects/${project.slug}`)}
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] whitespace-nowrap hover:text-[var(--accent-text)] transition-colors duration-150"
          >
            <span>Project details</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1 text-sm font-medium text-[var(--text-muted)] whitespace-nowrap hover:text-[var(--text-primary)] transition-colors duration-150"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
