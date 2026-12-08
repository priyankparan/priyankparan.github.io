import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CertificatesShowcase } from '../components/CertificatesShowcase';
import { SEO } from '../components/SEO';
import { PROFILE } from '../data/profile';
import { toHashHref } from '../utils/router';

type ExperienceFilter = 'all' | 'Competition' | 'Internship' | 'Certificates';

const FILTER_OPTIONS: { value: ExperienceFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'Competition', label: 'Competitions' },
  { value: 'Internship', label: 'Internships' },
  { value: 'Certificates', label: 'Certificates' },
];

export function Experience() {
  const [activeFilter, setActiveFilter] = useState<ExperienceFilter>('all');

  const showExperiences = activeFilter !== 'Certificates';
  const showCertificates =
    activeFilter === 'all' || activeFilter === 'Certificates';

  const filteredExperiences =
    activeFilter === 'all'
      ? PROFILE.experiences
      : activeFilter === 'Certificates'
      ? []
      : PROFILE.experiences.filter(
          (item) => item.type.toLowerCase() === activeFilter.toLowerCase()
        );

  return (
    <>
      <SEO
        title="Experience"
        description={`Competitions, internships, certificates, and lab experience of ${PROFILE.name}.`}
      />

      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20 space-y-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3 max-w-2xl">
            <p className="text-sm font-medium text-[var(--text-muted)]">
              Experience
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
              Competitions &amp; Internships
            </h1>
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              Robotics competitions and hands-on departmental internship training.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter experience by category"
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

        {showExperiences &&
          (filteredExperiences.length > 0 ? (
            <div className="space-y-6">
              {filteredExperiences.map((exp) => (
                <article
                  key={exp.title}
                  className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[var(--text-muted)] font-mono tabular-nums">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-sans font-medium">
                        <span
                          className={
                            exp.status === 'Completed'
                              ? 'text-[var(--status-success)]'
                              : 'text-[var(--accent-text)]'
                          }
                        >
                          {exp.status}
                        </span>
                        <span aria-hidden="true" className="text-[var(--text-muted)]">
                          ·
                        </span>
                        <span className="text-[var(--text-secondary)]">
                          {exp.type} · {exp.organization}
                        </span>
                      </div>
                      <span>{exp.period}</span>
                    </div>

                    <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                      {exp.title}
                    </h2>
                  </div>

                  <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                    {exp.summary}
                  </p>

                  {exp.highlights && exp.highlights.length > 0 && (
                    <div className="pt-4 border-t border-[var(--border-hairline)] space-y-2.5">
                      <h3 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                        Key Focus &amp; Lab Scope
                      </h3>
                      <ul className="space-y-1.5 text-sm text-[var(--text-secondary)] list-disc pl-5">
                        {exp.highlights.map((item) => (
                          <li key={item} className="leading-relaxed">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {((exp.tools && exp.tools.length > 0) || exp.projectSlug) && (
                    <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-4">
                      {exp.tools && exp.tools.length > 0 ? (
                        <p className="font-mono text-xs text-[var(--text-muted)]">
                          {exp.tools.join(' · ')}
                        </p>
                      ) : (
                        <span />
                      )}

                      {exp.projectSlug && (
                        <a
                          href={toHashHref(`/projects/${exp.projectSlug}`)}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-text)] whitespace-nowrap hover:text-[var(--accent-text-hover)]"
                        >
                          <span>View project details</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 space-y-3">
              <p className="text-base font-medium text-[var(--text-primary)]">
                No entries found for this category.
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className="inline-flex min-h-10 items-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
              >
                Show all experience
              </button>
            </div>
          ))}

        {showCertificates && (
          <CertificatesShowcase standalone={activeFilter === 'Certificates'} />
        )}
      </div>
    </>
  );
}
