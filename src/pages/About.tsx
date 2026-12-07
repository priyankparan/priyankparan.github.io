import { useState } from 'react';
import { ArrowRight, Download, Eye } from 'lucide-react';
import { ResumeModal } from '../components/ResumeModal';
import { SafeImage } from '../components/SafeImage';
import { SEO } from '../components/SEO';
import { PROFILE } from '../data/profile';
import { SKILL_CATEGORIES } from '../data/skills';
import { resolveAssetUrl } from '../utils/assets';
import { toHashHref } from '../utils/router';

export function About() {
  const [resumeOpen, setResumeOpen] = useState(false);
  return (
    <>
      <SEO
        title="About"
        description={`Education, coursework, skills, competitions, and internship experience of ${PROFILE.name}.`}
      />

      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20 space-y-16">
        <section className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-3">
              <p className="text-sm font-medium text-[var(--text-muted)]">
                About
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
                {PROFILE.name}
              </h1>
            </div>

            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
              {PROFILE.introduction}
            </p>

            <p className="max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">
              {PROFILE.aboutSummary}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[var(--accent-primary-hover)] cursor-pointer"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>Preview Resume</span>
              </button>

              <a
                href={resolveAssetUrl(PROFILE.resumePath)}
                download={PROFILE.resumeFileName}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] whitespace-nowrap transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4">
            <SafeImage
              src={PROFILE.profileImagePath}
              alt={`${PROFILE.name} portrait`}
              variant="profile"
              caption={PROFILE.name}
              className="aspect-square max-w-[280px] lg:max-w-none w-full"
            />
          </div>
        </section>

        <section className="border-t border-[var(--border-hairline)] pt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-2">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              Education
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              University degree, completed coursework, and prior schooling.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    {PROFILE.education.institution}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                    {PROFILE.education.timeline}
                  </span>
                </div>
                <p className="text-base font-medium text-[var(--text-secondary)]">
                  {PROFILE.education.degree} — {PROFILE.education.field}
                </p>
                <p className="text-sm text-[var(--text-muted)] font-mono tabular-nums">
                  {PROFILE.education.status} · CGPA {PROFILE.education.cgpa} ({PROFILE.education.sgpaBreakdown})
                </p>
              </div>

              <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                {PROFILE.education.notes}
              </p>

              <div className="pt-4 border-t border-[var(--border-hairline)] space-y-2.5">
                <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                  Completed Coursework (Semesters I &amp; II)
                </h4>
                <ul className="grid gap-2 sm:grid-cols-2 text-sm text-[var(--text-secondary)]">
                  {PROFILE.education.coursework.map((course) => (
                    <li key={course} className="leading-snug">
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-4">
              <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                Prior Schooling (CBSE)
              </h3>
              <div className="divide-y divide-[var(--border-hairline)]">
                {PROFILE.education.priorEducation.map((entry) => (
                  <div
                    key={entry.level}
                    className="py-3 first:pt-0 last:pb-0 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between"
                  >
                    <div className="space-y-0.5">
                      <p className="text-sm font-medium text-[var(--text-primary)]">
                        {entry.level} ({entry.board}) · {entry.school}
                      </p>
                      <p className="text-sm text-[var(--text-muted)] tabular-nums">
                        {entry.result}
                      </p>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[var(--text-subtle)] shrink-0">
                      {entry.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[var(--border-hairline)] pt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-3">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              Experience
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              Competitions and departmental internship training.
            </p>
            <a
              href={toHashHref('/experience')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-text)] whitespace-nowrap hover:text-[var(--accent-text-hover)]"
            >
              <span>View full Experience</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] divide-y divide-[var(--border-hairline)] px-6 sm:px-8">
              {PROFILE.experiences.map((exp) => (
                <div
                  key={exp.title}
                  className="py-5 flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs font-medium">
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
                    <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                      <a
                        href={toHashHref('/experience')}
                        className="hover:text-[var(--accent-text)] transition-colors duration-150"
                      >
                        {exp.title}
                      </a>
                    </h3>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[var(--text-subtle)] shrink-0">
                    {exp.period}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-[var(--border-hairline)] pt-12 space-y-8">
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              Skills &amp; Tools by Category
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)]">
              Languages, hardware description tools, EDA/CAD software, lab hardware, and Linux environment.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {SKILL_CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4"
              >
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    {category.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                    {category.summary}
                  </p>
                </div>

                <p className="pt-3 border-t border-[var(--border-hairline)] font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                  {category.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-[var(--border-hairline)] pt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-2">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              Interests &amp; Current Learning
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              Core engineering domains I am actively studying and practicing.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-2">
              <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                Technical Interests
              </h3>
              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                {PROFILE.interests.join(' · ')}
              </p>
            </div>

            <div className="space-y-3 pt-6 border-t border-[var(--border-hairline)]">
              <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                Current Learning Areas
              </h3>
              <ul className="space-y-2.5 text-sm sm:text-base text-[var(--text-secondary)] list-disc pl-5">
                {PROFILE.currentLearning.map((area) => (
                  <li key={area} className="leading-relaxed">
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
