import { ArrowUpRight } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/social-links';

export function SocialLinks() {
  const configuredLinks = SOCIAL_LINKS.filter((item) => Boolean(item.url.trim()));

  if (configuredLinks.length === 0) {
    return null;
  }

  return (
    <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
      {configuredLinks.map((link) => (
        <a
          key={link.id}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-4 py-4 transition-colors duration-150 hover:bg-[var(--bg-subtle)]/60 px-2 -mx-2 rounded-lg"
        >
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-base font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors duration-150">
                {link.label}
              </span>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {link.handle}
              </span>
            </div>
            <p className="text-sm text-[var(--text-muted)]">{link.description}</p>
          </div>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-text)] transition-colors duration-150"
            aria-hidden="true"
          />
        </a>
      ))}
    </div>
  );
}
