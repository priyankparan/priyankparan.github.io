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
    document.title = fullTitle;
    setMetaContent('meta[name="description"]', resolvedDescription);
    setMetaContent('meta[property="og:title"]', fullTitle);
    setMetaContent('meta[property="og:description"]', resolvedDescription);
    setMetaContent('meta[name="twitter:title"]', fullTitle);
    setMetaContent('meta[name="twitter:description"]', resolvedDescription);
  }, [fullTitle, resolvedDescription]);

  return null;
}
