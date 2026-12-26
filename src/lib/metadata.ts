import type { Metadata } from 'next';

import { siteConfig } from '@/config/site';

interface PageMetadataOptions {
  /** Page title; omitted for the home page so the site name is used on its own. */
  title?: string;
  description?: string;
  /** Route path, used for the canonical and Open Graph URLs. */
  path: string;
  /** Use `title` as the full document title (no " | site name" suffix). */
  absoluteTitle?: boolean;
}

/**
 * Per-page metadata with a page-specific canonical URL. Open Graph objects are
 * replaced (not merged) by Next.js, so the full object is built here every time.
 */
export function createPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const resolvedDescription = description ?? siteConfig.description;
  const socialTitle = title
    ? absoluteTitle
      ? title
      : `${title} | ${siteConfig.name}`
    : siteConfig.name;

  return {
    ...(title ? { title: absoluteTitle ? { absolute: title } : title } : {}),
    description: resolvedDescription,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path,
      siteName: siteConfig.name,
      title: socialTitle,
      description: resolvedDescription,
      locale: siteConfig.locale,
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description: resolvedDescription,
    },
  };
}
