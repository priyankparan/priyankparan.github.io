import { Download } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { SEO } from '../components/SEO';
import { PROFILE } from '../data/profile';
import { SKILL_CATEGORIES } from '../data/skills';

export function About() {
  return (
    <>
      <SEO
        title="About"
        description={`Education, technical interests, skills, and current learning areas of ${PROFILE.name}.`}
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

            <div className="pt-2">
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[var(--accent-primary-hover)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4">
            <SafeImage
              src={PROFILE.profileImagePath}
              alt={`${PROFILE.name} portrait`}
              variant="profile"
              caption="Place portrait at public/images/profile/profile.webp"
              className="aspect-square max-w-[280px] lg:max-w-none w-full"
            />
          </div>
        </section>

        <section className="border-t border-[var(--border-hairline)] pt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              Education
            </h2>
          </div>

          <div className="lg:col-span-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                {PROFILE.education.institution}
              </h3>
              <span className="text-xs font-medium text-[var(--text-muted)]">
                {PROFILE.education.status} · {PROFILE.education.location}
              </span>
            </div>
            <p className="text-base font-medium text-[var(--text-secondary)]">
              {PROFILE.education.degree} — {PROFILE.education.field}
            </p>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              {PROFILE.education.notes}
            </p>
          </div>
        </section>

        <section className="border-t border-[var(--border-hairline)] pt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-2">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              Interests &amp; Current Learning
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              Core engineering topics I am actively studying and practicing.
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

        <section className="border-t border-[var(--border-hairline)] pt-12 space-y-8">
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              Skills by Category
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)]">
              Tools, languages, and engineering topics organized by domain.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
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

                <ul className="space-y-2 pt-3 border-t border-[var(--border-hairline)] text-sm text-[var(--text-secondary)]">
                  {category.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
