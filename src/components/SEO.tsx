import { useEffect } from 'react';
import { PROFILE } from '../data/profile';

interface SEOProps {
  title?: string;
  description?: string;
}

function setMetaContent(selector: string, content: string): void {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) {
    el.content = content;
  }
}

export function SEO({ title, description }: SEOProps) {
  const fullTitle = title
    ? `${title} — ${PROFILE.name}`
    : `${PROFILE.name} — Engineering Portfolio`;
  const resolvedDescription =
    description ??
    `${PROFILE.name} — ${PROFILE.headline} at ${PROFILE.education.institution}.`;

  useEffect(() => {
    const currentOrigin = window.location.origin;
    const base = import.meta.env.BASE_URL || '/';
    const normalizedBase = base.endsWith('/') ? base : `${base}/`;
    const basePageUrl = `${currentOrigin}${window.location.pathname}`;
    const ogImageUrl = `${currentOrigin}${normalizedBase}images/og-preview.jpg`;

    document.title = fullTitle;
    setMetaContent('meta[name="description"]', resolvedDescription);
    setMetaContent('meta[property="og:title"]', fullTitle);
    setMetaContent('meta[property="og:description"]', resolvedDescription);
    setMetaContent('meta[property="og:url"]', basePageUrl);
    setMetaContent('meta[property="og:image"]', ogImageUrl);
    setMetaContent('meta[name="twitter:title"]', fullTitle);
    setMetaContent('meta[name="twitter:description"]', resolvedDescription);
    setMetaContent('meta[name="twitter:image"]', ogImageUrl);

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      canonical.href = basePageUrl;
    }
  }, [fullTitle, resolvedDescription]);

  return null;
}
