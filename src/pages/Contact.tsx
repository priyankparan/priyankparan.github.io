import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { SEO } from '../components/SEO';
import { SocialLinks } from '../components/SocialLinks';
import { PROFILE } from '../data/profile';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <SEO
        title="Contact"
        description={`Contact information and public profiles for ${PROFILE.name}.`}
      />

      <div className="mx-auto max-w-4xl px-6 py-14 lg:py-20 space-y-14">
        <header className="space-y-3 max-w-2xl">
          <p className="text-sm font-medium text-[var(--text-muted)]">
            Contact
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
            Get in Touch
          </h1>
          <p className="text-base leading-relaxed text-[var(--text-secondary)]">
            This portfolio is hosted purely as static files without a backend form handler. Reach out directly by email or via the public profiles listed below.
          </p>
        </header>

        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              Email
            </h2>
            <p className="font-mono text-base text-[var(--text-secondary)] break-all">
              {PROFILE.email}
            </p>
            {PROFILE.isPlaceholderEmail && (
              <p className="text-xs text-[var(--text-muted)]">
                Placeholder email configured — update{' '}
                <code className="font-mono bg-[var(--bg-subtle)] px-1 py-0.5 rounded border border-[var(--border-hairline)]">
                  src/data/profile.ts
                </code>{' '}
                before publishing your personal address.
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[var(--accent-primary-hover)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Open Email Client</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] whitespace-nowrap transition-colors duration-150 hover:bg-[var(--bg-subtle)] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[var(--status-success)]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </div>
        </section>

        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              Public Profiles
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              Manage additional profile links in{' '}
              <code className="font-mono text-xs bg-[var(--bg-subtle)] px-1.5 py-0.5 rounded border border-[var(--border-hairline)]">
                src/data/social-links.ts
              </code>
              .
            </p>
          </div>

          <SocialLinks />
        </section>
      </div>
    </>
  );
}
