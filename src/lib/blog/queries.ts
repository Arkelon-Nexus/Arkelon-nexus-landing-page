import 'server-only';

import { and, count, desc, eq, ne } from 'drizzle-orm';
import { unstable_cache } from 'next/cache';

import { getDb, isDatabaseConfigured } from '@/db/client';
import { adminUsers, posts } from '@/db/schema';
import type { PostPage, PostSummary, PublishedPost } from '@/types/blog';
import { readingMinutes } from '@/utils/text';

import { htmlToPlainText } from './sanitize';

/** Cache tag for every public blog read; admin mutations call `updateTag(POSTS_TAG)`. */
export const POSTS_TAG = 'posts';
export const POSTS_PER_PAGE = 9;
const CACHE_SECONDS = 3600;

const summaryColumns = {
  id: posts.id,
  slug: posts.slug,
  title: posts.title,
  excerpt: posts.excerpt,
  coverMediaId: posts.coverMediaId,
  publishedAt: posts.publishedAt,
  contentHtml: posts.contentHtml,
};

type SummaryRow = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  coverMediaId: string | null;
  publishedAt: Date | null;
  contentHtml: string;
};

function toSummary(row: SummaryRow): PostSummary {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    coverMediaId: row.coverMediaId,
    publishedAt: (row.publishedAt ?? new Date()).toISOString(),
    readingMinutes: readingMinutes(htmlToPlainText(row.contentHtml)),
  };
}

const isPublished = eq(posts.status, 'published');

/**
 * Without a database (e.g. building before Neon is configured) the blog simply
 * renders as empty instead of failing the build.
 */
async function withDatabase<T>(fallback: T, query: () => Promise<T>): Promise<T> {
  if (!isDatabaseConfigured()) return fallback;
  return query();
}

export const getPublishedPostsPage = unstable_cache(
  (page: number): Promise<PostPage> =>
    withDatabase({ posts: [], page: 1, totalPages: 1 }, async () => {
      const db = await getDb();
      const [totals] = await db.select({ total: count() }).from(posts).where(isPublished);
      const totalPages = Math.max(1, Math.ceil((totals?.total ?? 0) / POSTS_PER_PAGE));
      const currentPage = Math.min(Math.max(1, page), totalPages);

      const rows = await db
        .select(summaryColumns)
        .from(posts)
        .where(isPublished)
        .orderBy(desc(posts.publishedAt))
        .limit(POSTS_PER_PAGE)
        .offset((currentPage - 1) * POSTS_PER_PAGE);

      return { posts: rows.map(toSummary), page: currentPage, totalPages };
    }),
  ['blog-posts-page'],
  { tags: [POSTS_TAG], revalidate: CACHE_SECONDS },
);

export const getLatestPosts = unstable_cache(
  (limit: number, excludeSlug?: string): Promise<PostSummary[]> =>
    withDatabase([], async () => {
      const db = await getDb();
      const rows = await db
        .select(summaryColumns)
        .from(posts)
        .where(excludeSlug ? and(isPublished, ne(posts.slug, excludeSlug)) : isPublished)
        .orderBy(desc(posts.publishedAt))
        .limit(limit);
      return rows.map(toSummary);
    }),
  ['blog-latest-posts'],
  { tags: [POSTS_TAG], revalidate: CACHE_SECONDS },
);

export const getPublishedPostBySlug = unstable_cache(
  (slug: string): Promise<PublishedPost | null> =>
    withDatabase(null, async () => {
      const db = await getDb();
      const [row] = await db
        .select({ ...summaryColumns, updatedAt: posts.updatedAt, authorName: adminUsers.name })
        .from(posts)
        .leftJoin(adminUsers, eq(adminUsers.id, posts.authorId))
        .where(and(isPublished, eq(posts.slug, slug)))
        .limit(1);
      if (!row) return null;
      return {
        ...toSummary(row),
        contentHtml: row.contentHtml,
        updatedAt: row.updatedAt.toISOString(),
        authorName: row.authorName,
      };
    }),
  ['blog-post-by-slug'],
  { tags: [POSTS_TAG], revalidate: CACHE_SECONDS },
);

export const getPublishedSlugs = unstable_cache(
  (): Promise<{ slug: string; updatedAt: string }[]> =>
    withDatabase([], async () => {
      const db = await getDb();
      const rows = await db
        .select({ slug: posts.slug, updatedAt: posts.updatedAt })
        .from(posts)
        .where(isPublished);
      return rows.map((row) => ({ slug: row.slug, updatedAt: row.updatedAt.toISOString() }));
    }),
  ['blog-published-slugs'],
  { tags: [POSTS_TAG], revalidate: CACHE_SECONDS },
);
