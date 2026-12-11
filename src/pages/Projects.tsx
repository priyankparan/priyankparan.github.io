import { useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { SEO } from '../components/SEO';
import {
  matchesProjectCategory,
  PROJECT_CATEGORY_OPTIONS,
  PROJECT_STATUS_LABEL,
  type ProjectCategoryFilter,
  PROJECTS,
  type ProjectStatus,
} from '../data/projects';

type StatusFilterOption = 'all' | ProjectStatus;

const STATUS_FILTER_OPTIONS: { value: StatusFilterOption; label: string }[] = [
  { value: 'all', label: 'All statuses' },
  { value: 'in-progress', label: PROJECT_STATUS_LABEL['in-progress'] },
  { value: 'completed', label: PROJECT_STATUS_LABEL.completed },
  { value: 'planned', label: PROJECT_STATUS_LABEL.planned },
];

export function Projects() {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategoryFilter>('all');
  const [activeStatus, setActiveStatus] =
    useState<StatusFilterOption>('all');

  const categoryOptions = PROJECT_CATEGORY_OPTIONS.filter((option) => {
    if (option.value === 'robotics') {
      return PROJECTS.some((project) =>
        matchesProjectCategory(project, 'robotics')
      );
    }
    return true;
  });

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesStatus =
      activeStatus === 'all' || project.status === activeStatus;
    const matchesCategory = matchesProjectCategory(project, activeCategory);
    return matchesStatus && matchesCategory;
  });

  const hasActiveFilters =
    activeCategory !== 'all' || activeStatus !== 'all';

  const activeCategoryLabel =
    categoryOptions.find((option) => option.value === activeCategory)?.label ??
    'selected category';

  return (
    <>
      <SEO
        title="Projects"
        description="Engineering simulations, VLSI digital design, embedded systems, and Linux projects."
      />

      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20 space-y-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3 max-w-2xl">
            <p className="text-sm font-medium text-[var(--text-muted)]">
              Projects
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
              Engineering Work &amp; Repositories
            </h1>
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              Simulation work, hardware learning repositories, and systems projects.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by status"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1 self-start"
          >
            {STATUS_FILTER_OPTIONS.map((option) => {
              const selected = activeStatus === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setActiveStatus(option.value)}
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

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1 self-start"
          >
            {categoryOptions.map((option) => {
              const selected = activeCategory === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setActiveCategory(option.value)}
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

          <span
            aria-live="polite"
            className="font-mono text-xs tabular-nums text-[var(--text-muted)] whitespace-nowrap shrink-0"
          >
            {hasActiveFilters
              ? `${filteredProjects.length} of ${PROJECTS.length} ${
                  PROJECTS.length === 1 ? 'project' : 'projects'
                }`
              : `${PROJECTS.length} ${
                  PROJECTS.length === 1 ? 'project' : 'projects'
                }`}
          </span>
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
              {activeCategory !== 'all'
                ? `No projects currently listed under ${activeCategoryLabel}${
                    activeStatus !== 'all'
                      ? ` with status "${PROJECT_STATUS_LABEL[activeStatus]}"`
                      : ''
                  }.`
                : `No projects currently marked as ${activeStatus}.`}
            </p>
            <p className="text-sm text-[var(--text-muted)]">
              Reset the category or status filter to view all current projects and learning repositories.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setActiveStatus('all');
              }}
              className="inline-flex min-h-10 items-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </>
  );
}
