import { useEffect, useState } from 'react';

export type AppRoute =
  | { page: 'home' }
  | { page: 'about' }
  | { page: 'experience' }
  | { page: 'projects' }
  | { page: 'project-detail'; slug: string }
  | { page: 'blog' }
  | { page: 'blog-post'; slug: string }
  | { page: 'now' }
  | { page: 'contact' }
  | { page: 'not-found'; path: string };

export function normalizeRoutePath(rawHash: string): string {
  const withoutHash = rawHash.replace(/^#/, '');
  const pathOnly = withoutHash.split('?')[0] ?? '';
  if (!pathOnly || pathOnly === '/') {
    return '/';
  }
  const withLeadingSlash = pathOnly.startsWith('/') ? pathOnly : `/${pathOnly}`;
  return withLeadingSlash.length > 1 && withLeadingSlash.endsWith('/')
    ? withLeadingSlash.slice(0, -1)
    : withLeadingSlash;
}

export function getHashSearchParams(rawHash: string): URLSearchParams {
  const withoutHash = rawHash.replace(/^#/, '');
  const queryIndex = withoutHash.indexOf('?');
  if (queryIndex === -1) {
    return new URLSearchParams();
  }
  return new URLSearchParams(withoutHash.slice(queryIndex + 1));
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

function safeDecodeURIComponent(value: string): string | null {
  try {
    return decodeURIComponent(value);
  } catch {
    return null;
  }
}

export function matchRoute(path: string): AppRoute {
  if (path === '/') {
    return { page: 'home' };
  }
  if (path === '/about') {
    return { page: 'about' };
  }
  if (path === '/experience') {
    return { page: 'experience' };
  }
  if (path === '/projects') {
    return { page: 'projects' };
  }
  if (path.startsWith('/projects/')) {
    const slug = safeDecodeURIComponent(path.slice('/projects/'.length));
    if (slug && !slug.includes('/')) {
      return { page: 'project-detail', slug };
    }
  }
  if (path === '/blog') {
    return { page: 'blog' };
  }
  if (path.startsWith('/blog/')) {
    const slug = safeDecodeURIComponent(path.slice('/blog/'.length));
    if (slug && !slug.includes('/')) {
      return { page: 'blog-post', slug };
    }
  }
  if (path === '/now') {
    return { page: 'now' };
  }
  if (path === '/contact') {
    return { page: 'contact' };
  }
  return { page: 'not-found', path };
}

export function useHashRoute(): {
  path: string;
  search: URLSearchParams;
  route: AppRoute;
} {
  const [rawHash, setRawHash] = useState<string>(() => window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      const nextRawHash = window.location.hash;
      const prevPath = normalizeRoutePath(rawHash);
      const nextPath = normalizeRoutePath(nextRawHash);
      setRawHash(nextRawHash);
      if (prevPath !== nextPath) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [rawHash]);

  const path = normalizeRoutePath(rawHash);
  const search = getHashSearchParams(rawHash);

  return { path, search, route: matchRoute(path) };
}
