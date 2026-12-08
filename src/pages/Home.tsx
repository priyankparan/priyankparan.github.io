import { useState } from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import { BlogCard } from '../components/BlogCard';
import { GitHubRepositories } from '../components/GitHubRepositories';
import { ProjectCard } from '../components/ProjectCard';
import { ResumeModal } from '../components/ResumeModal';
import { SafeImage } from '../components/SafeImage';
import { SEO } from '../components/SEO';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SKILL_CATEGORIES } from '../data/skills';
import { getPublishedPosts } from '../utils/blog';
import { toHashHref } from '../utils/router';

export function Home() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const featuredProjects = PROJECTS.filter((project) => project.featured);
  const latestPosts = getPublishedPosts().slice(0, 2);

  return (
    <>
      <SEO />

      <section className="mx-auto max-w-6xl px-6 pt-14 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <p className="text-sm font-medium text-[var(--text-muted)]">
              {PROFILE.headline} · {PROFILE.education.shortInstitution}
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-semibold tracking-tight text-[var(--text-primary)] leading-[1.08]">
              {PROFILE.name}
            </h1>

            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
              {PROFILE.introduction}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={toHashHref('/projects')}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[var(--accent-primary-hover)]"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] whitespace-nowrap transition-colors duration-150 hover:bg-[var(--bg-subtle)] cursor-pointer"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Resume</span>
              </button>

              <a
                href={toHashHref('/about')}
                className="inline-flex min-h-11 items-center px-1 text-sm font-medium text-[var(--text-primary)] underline-offset-4 hover:underline whitespace-nowrap"
              >
                About
              </a>

              <a
                href={toHashHref('/contact')}
                className="inline-flex min-h-11 items-center px-1 text-sm font-medium text-[var(--text-muted)] underline-offset-4 hover:text-[var(--text-primary)] hover:underline whitespace-nowrap"
              >
                Contact
              </a>
            </div>
          </div>

          <aside className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:h-full">
            <div className="space-y-5">
              <div className="flex items-center gap-4 pb-5 border-b border-[var(--border-hairline)]">
                <SafeImage
                  src={PROFILE.profileImagePath}
                  alt={`${PROFILE.name} portrait`}
                  variant="profile"
                  caption={PROFILE.name}
                  className="h-16 w-16 shrink-0"
                />
                <div className="min-w-0 space-y-0.5">
                  <p className="font-display text-base font-semibold text-[var(--text-primary)] truncate">
                    {PROFILE.name}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {PROFILE.location}
                  </p>
                  <p className="text-xs font-mono tabular-nums text-[var(--text-subtle)]">
                    {PROFILE.education.status} · CGPA {PROFILE.education.cgpa}
                  </p>
                </div>
              </div>

              <div className="space-y-1.5">
                <h2 className="font-display text-sm font-semibold tracking-tight text-[var(--text-primary)]">
                  Education
                </h2>
                <p className="text-sm font-medium text-[var(--text-secondary)]">
                  {PROFILE.education.degree} in {PROFILE.education.field}
                </p>
                <p className="text-sm text-[var(--text-muted)]">
                  {PROFILE.education.shortInstitution} ·{' '}
                  <span className="font-mono tabular-nums">{PROFILE.education.timeline}</span>
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--border-hairline)] space-y-2">
                <h2 className="font-display text-sm font-semibold tracking-tight text-[var(--text-primary)]">
                  Technical Interests
                </h2>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {PROFILE.interests.join(' · ')}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--border-hairline)] space-y-2">
                <h2 className="font-display text-sm font-semibold tracking-tight text-[var(--text-primary)]">
                  Current Focus
                </h2>
                <ul className="space-y-1.5 text-sm text-[var(--text-muted)]">
                  {PROFILE.currentLearning.slice(0, 3).map((item) => (
                    <li key={item} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="pt-1">
                  <a
                    href={toHashHref('/now')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-text)] hover:text-[var(--accent-text-hover)]"
                  >
                    <span>Engineering log (/now)</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)]/55">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20 space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                Experience
              </h2>
              <p className="max-w-2xl text-sm sm:text-base text-[var(--text-muted)]">
                Competitions and hands-on departmental internship training.
              </p>
            </div>

            <a
              href={toHashHref('/experience')}
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[var(--accent-text)] whitespace-nowrap hover:text-[var(--accent-text-hover)]"
            >
              <span>All experience</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {PROFILE.experiences.map((exp) => (
              <article
                key={exp.title}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4 transition-colors duration-150 hover:border-[var(--border-strong)]"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[var(--text-muted)] font-mono tabular-nums">
                    <div className="flex flex-wrap items-center gap-x-2 font-sans font-medium">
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

                  <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                    <a
                      href={toHashHref('/experience')}
                      className="hover:text-[var(--accent-text)] transition-colors duration-150"
                    >
                      {exp.title}
                    </a>
                  </h3>

                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {exp.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
                  {exp.tools && exp.tools.length > 0 ? (
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {exp.tools.join(' · ')}
                    </span>
                  ) : (
                    <span />
                  )}

                  <a
                    href={toHashHref(
                      exp.projectSlug ? `/projects/${exp.projectSlug}` : '/experience'
                    )}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-text)] whitespace-nowrap hover:text-[var(--accent-text-hover)]"
                  >
                    <span>{exp.projectSlug ? 'View project' : 'Details'}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20 space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                Skills &amp; Tools
              </h2>
              <p className="max-w-2xl text-sm sm:text-base text-[var(--text-muted)]">
                Programming languages, HDLs, EDA/CAD software, lab hardware, and Linux tooling.
              </p>
            </div>

            <a
              href={toHashHref('/about')}
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[var(--accent-text)] whitespace-nowrap hover:text-[var(--accent-text-hover)]"
            >
              <span>Full background</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {SKILL_CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-2.5"
              >
                <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                  {category.title}
                </h3>
                <p className="font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                  {category.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)]/55">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20 space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                Featured Work &amp; Learning
              </h2>
              <p className="max-w-2xl text-sm sm:text-base text-[var(--text-muted)]">
                Active simulation work and structured hardware study repositories.
              </p>
            </div>

            <a
              href={toHashHref('/projects')}
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[var(--accent-text)] whitespace-nowrap hover:text-[var(--accent-text-hover)]"
            >
              <span>All projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20 space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                Latest Notes
              </h2>
              <p className="max-w-2xl text-sm sm:text-base text-[var(--text-muted)]">
                Technical notes on digital design, RTL thinking, and Linux tooling.
              </p>
            </div>

            <a
              href={toHashHref('/blog')}
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[var(--accent-text)] whitespace-nowrap hover:text-[var(--accent-text-hover)]"
            >
              <span>All articles</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {latestPosts.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {latestPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-[var(--text-muted)]">
              No published articles yet.
            </p>
          )}
        </div>
      </section>

      <section className="border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)]/55">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <GitHubRepositories />
        </div>
      </section>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
