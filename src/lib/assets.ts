import { existsSync } from 'node:fs';
import path from 'node:path';

const SUPPORTED_EXTENSIONS = ['.avif', '.webp', '.png', '.jpg', '.jpeg', '.svg'] as const;
const PUBLIC_DIR = path.join(process.cwd(), 'public');
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Production builds resolve each slot once; dev skips the cache so newly added files appear on refresh.
const resolvedSources = new Map<string, string | null>();

// Uploaded media-library images (blog covers) are served from the database, not /public.
const MEDIA_LIBRARY_PATH = /^\/media\/[0-9a-f-]{36}$/i;

/**
 * Server-only. Finds the public file for an extension-less asset path, or `undefined`
 * if none exists yet. Pages are statically rendered, so this runs at build time.
 */
export function resolveAssetSrc(basePath: string): string | undefined {
  if (MEDIA_LIBRARY_PATH.test(basePath)) return basePath;

  const cached = resolvedSources.get(basePath);
  if (cached !== undefined) return cached ?? undefined;

  const match = SUPPORTED_EXTENSIONS.map((extension) => `${basePath}${extension}`).find(
    (candidate) => existsSync(path.join(PUBLIC_DIR, candidate)),
  );

  if (IS_PRODUCTION) resolvedSources.set(basePath, match ?? null);
  return match;
}
