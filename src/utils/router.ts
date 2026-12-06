import { useEffect, useState } from 'react';

export type AppRoute =
  | { page: 'home' }
  | { page: 'about' }
  | { page: 'projects' }
  | { page: 'project-detail'; slug: string }
  | { page: 'blog' }
  | { page: 'blog-post'; slug: string }
  | { page: 'contact' }
  | { page: 'not-found'; path: string };

export function normalizeRoutePath(rawHash: string): string {
  const withoutHash = rawHash.replace(/^#/, '');
  if (!withoutHash || withoutHash === '/') {
    return '/';
  }
  const withLeadingSlash = withoutHash.startsWith('/') ? withoutHash : `/${withoutHash}`;
  return withLeadingSlash.length > 1 && withLeadingSlash.endsWith('/')
    ? withLeadingSlash.slice(0, -1)
    : withLeadingSlash;
}

export function toHashHref(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `#${normalized}`;
}

export function navigateTo(path: string): void {
  const targetHash = toHashHref(path);
  if (window.location.hash !== targetHash) {
    window.location.hash = targetHash;
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

export function matchRoute(path: string): AppRoute {
  if (path === '/') {
    return { page: 'home' };
  }
  if (path === '/about') {
    return { page: 'about' };
  }
  if (path === '/projects') {
    return { page: 'projects' };
  }
  if (path.startsWith('/projects/')) {
    const slug = decodeURIComponent(path.slice('/projects/'.length));
    if (slug && !slug.includes('/')) {
      return { page: 'project-detail', slug };
    }
  }
  if (path === '/blog') {
    return { page: 'blog' };
  }
  if (path.startsWith('/blog/')) {
    const slug = decodeURIComponent(path.slice('/blog/'.length));
    if (slug && !slug.includes('/')) {
      return { page: 'blog-post', slug };
    }
  }
  if (path === '/contact') {
    return { page: 'contact' };
  }
  return { page: 'not-found', path };
}

export function useHashRoute(): { path: string; route: AppRoute } {
  const [path, setPath] = useState<string>(() =>
    normalizeRoutePath(window.location.hash)
  );

  useEffect(() => {
    const handleHashChange = () => {
      const nextPath = normalizeRoutePath(window.location.hash);
      setPath(nextPath);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return { path, route: matchRoute(path) };
}
