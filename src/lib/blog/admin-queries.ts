import 'server-only';

import { desc, eq } from 'drizzle-orm';

import { getDb } from '@/db/client';
import { posts } from '@/db/schema';
import type { AdminPostRow, EditablePost } from '@/types/blog';

/** Uncached reads for the admin dashboard (always fresh). */
export async function listPostsForAdmin(): Promise<AdminPostRow[]> {
  const db = await getDb();
  const rows = await db
    .select({
      id: posts.id,
      slug: posts.slug,
      title: posts.title,
      status: posts.status,
      publishedAt: posts.publishedAt,
      updatedAt: posts.updatedAt,
    })
    .from(posts)
    .orderBy(desc(posts.updatedAt));

  return rows.map((row) => ({
    ...row,
    publishedAt: row.publishedAt?.toISOString() ?? null,
    updatedAt: row.updatedAt.toISOString(),
  }));
}

export async function getPostForEditing(id: string): Promise<EditablePost | null> {
  const db = await getDb();
  const [row] = await db.select().from(posts).where(eq(posts.id, id)).limit(1);
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    contentHtml: row.contentHtml,
    coverMediaId: row.coverMediaId,
    category: row.category,
    featured: row.featured,
    status: row.status,
    publishedAt: row.publishedAt?.toISOString() ?? null,
    updatedAt: row.updatedAt.toISOString(),
  };
}
