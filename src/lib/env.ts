const LOCAL_FALLBACK_URL = 'http://localhost:3000';

function normaliseOrigin(value: string, source: string): string {
  try {
    return new URL(value).origin;
  } catch {
    throw new Error(`Invalid site URL in ${source}: "${value}". Expected an absolute URL.`);
  }
}

/**
 * Resolves the public origin of the site.
 *
 * Priority: NEXT_PUBLIC_SITE_URL → Vercel production URL → localhost.
 * An explicitly configured but malformed URL fails fast instead of silently
 * producing broken canonical / Open Graph URLs.
 */
export function getSiteUrl(): string {
  const explicitUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicitUrl) {
    return normaliseOrigin(explicitUrl, 'NEXT_PUBLIC_SITE_URL');
  }

  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelHost) {
    return normaliseOrigin(`https://${vercelHost}`, 'VERCEL_PROJECT_PRODUCTION_URL');
  }

  if (process.env.NODE_ENV === 'production') {
    console.warn(
      `NEXT_PUBLIC_SITE_URL is not set; falling back to ${LOCAL_FALLBACK_URL}. ` +
        'Canonical and Open Graph URLs will be incorrect until it is configured.',
    );
  }

  return LOCAL_FALLBACK_URL;
}
