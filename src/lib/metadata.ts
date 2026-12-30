import type { Metadata } from 'next';

import { siteConfig } from '@/config/site';

interface PageMetadataOptions {
  /** Page title; when omitted the site name is used on its own. */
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
const { src, ...shareImageSize } = siteConfig.shareImage;
/** Default share image; pages with their own (e.g. blog posts) override it. */
const shareImage = { url: src, ...shareImageSize };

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
      images: [shareImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description: resolvedDescription,
      images: [shareImage],
    },
  };
}
