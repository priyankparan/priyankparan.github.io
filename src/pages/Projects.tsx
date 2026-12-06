import { useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { SEO } from '../components/SEO';
import {
  PROJECT_STATUS_LABEL,
  PROJECTS,
  type ProjectStatus,
} from '../data/projects';

type FilterOption = 'all' | ProjectStatus;

const FILTER_OPTIONS: { value: FilterOption; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'in-progress', label: PROJECT_STATUS_LABEL['in-progress'] },
  { value: 'completed', label: PROJECT_STATUS_LABEL.completed },
  { value: 'planned', label: PROJECT_STATUS_LABEL.planned },
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.status === activeFilter);

  return (
    <>
      <SEO
        title="Projects"
        description="Engineering simulations, digital design learning repositories, and software projects."
      />

      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20 space-y-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3 max-w-2xl">
            <p className="text-sm font-medium text-[var(--text-muted)]">
              Projects
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
              Engineering Work &amp; Repositories
            </h1>
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              Each entry indicates its current status honestly—separating active simulation work and learning repositories from completed builds. Source code for substantial projects lives in dedicated GitHub repositories.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by status"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1 self-start"
          >
            {FILTER_OPTIONS.map((option) => {
              const selected = activeFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setActiveFilter(option.value)}
                  aria-pressed={selected}
                  className={`min-h-9 rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    selected
                      ? 'bg-[var(--bg-tab-active)] text-[var(--text-primary)] shadow-xs'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 space-y-3">
            <p className="text-base font-medium text-[var(--text-primary)]">
              No projects currently marked as {activeFilter}.
            </p>
            <p className="text-sm text-[var(--text-muted)]">
              Switch back to All to inspect current simulation work and learning repositories.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className="inline-flex min-h-10 items-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
            >
              Show all projects
            </button>
          </div>
        )}
      </div>
    </>
  );
}
