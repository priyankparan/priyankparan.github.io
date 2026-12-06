import { NAV_ITEMS } from '../data/navigation';
import { PROFILE } from '../data/profile';
import { toHashHref } from '../utils/router';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
            {PROFILE.name}
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            {PROFILE.education.field} · {PROFILE.education.institution}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--text-muted)]">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.path}
              href={toHashHref(item.path)}
              className="whitespace-nowrap transition-colors duration-150 hover:text-[var(--text-primary)]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={`https://github.com/${PROFILE.githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap transition-colors duration-150 hover:text-[var(--text-primary)]"
          >
            GitHub
          </a>
          <span className="font-mono text-xs tabular-nums text-[var(--text-subtle)]">
            © {year}
          </span>
        </div>
      </div>
    </footer>
  );
}
