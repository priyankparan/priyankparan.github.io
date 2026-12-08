import { NAV_ITEMS } from '../data/navigation';
import { toHashHref } from '../utils/router';

interface NavigationProps {
  currentPath: string;
  mobile?: boolean;
  onNavigate?: () => void;
}

function isNavActive(currentPath: string, itemPath: string): boolean {
  if (itemPath === '/') {
    return currentPath === '/';
  }
  return currentPath === itemPath || currentPath.startsWith(`${itemPath}/`);
}

export function Navigation({
  currentPath,
  mobile = false,
  onNavigate,
}: NavigationProps) {
  if (mobile) {
    return (
      <div className="flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const active = isNavActive(currentPath, item.path);
          return (
            <a
              key={item.path}
              href={toHashHref(item.path)}
              onClick={onNavigate}
              aria-current={active ? 'page' : undefined}
              className={`min-h-11 flex items-center rounded-md px-2 text-base font-medium transition-colors duration-150 ${
                active
                  ? 'text-[var(--accent-text)] bg-[var(--bg-subtle)]'
                  : 'text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <nav
      aria-label="Primary navigation"
      className="hidden md:flex items-center gap-4 lg:gap-6 text-sm font-medium"
    >
      {NAV_ITEMS.map((item) => {
        const active = isNavActive(currentPath, item.path);
        return (
          <a
            key={item.path}
            href={toHashHref(item.path)}
            aria-current={active ? 'page' : undefined}
            className={`whitespace-nowrap shrink-0 py-1 underline-offset-4 transition-colors duration-150 ${
              active
                ? 'text-[var(--text-primary)] underline decoration-[var(--accent-primary)] decoration-2'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:underline'
            }`}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
