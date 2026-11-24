'use server';

import { and, eq, ne } from 'drizzle-orm';
import { revalidatePath, updateTag } from 'next/cache';
import { redirect } from 'next/navigation';

import { DEFAULT_TOPIC, isTopic } from '@/content/blog-topics';
import { getDb } from '@/db/client';
import { posts } from '@/db/schema';
import { requireAdmin } from '@/lib/auth/session';
import type { FormState } from '@/types/forms';
import { slugify, truncateText } from '@/utils/text';

import { POSTS_TAG } from './queries';
import { htmlToPlainText, sanitizePostHtml } from './sanitize';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const TITLE_MAX = 160;
const EXCERPT_MAX = 300;

type Intent = 'save' | 'publish' | 'unpublish';

function readIntent(value: FormDataEntryValue | null): Intent {
  return value === 'publish' || value === 'unpublish' ? value : 'save';
}

/** Refreshes every public page that can show blog content. */
function refreshPublicBlog(slugs: readonly string[]): void {
  updateTag(POSTS_TAG);
  revalidatePath('/');
  revalidatePath('/blog');
  revalidatePath('/sitemap.xml');
  for (const slug of new Set(slugs)) revalidatePath(`/blog/${slug}`);
}

/** Returns `base`, or `base-2`, `base-3`… if another post already uses it. */
async function uniqueSlug(base: string, excludeId: string | null): Promise<string> {
  const db = await getDb();
  for (let suffix = 1; suffix < 100; suffix += 1) {
    const candidate = suffix === 1 ? base : `${base}-${suffix}`;
    const [clash] = await db
      .select({ id: posts.id })
      .from(posts)
      .where(
        excludeId
          ? and(eq(posts.slug, candidate), ne(posts.id, excludeId))
          : eq(posts.slug, candidate),
      )
      .limit(1);
    if (!clash) return candidate;
  }
  throw new Error('Could not find a free URL for this post.');
}

/** Create or update a post. `intent` decides whether it is saved, published or unpublished. */
export async function savePostAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const admin = await requireAdmin();

  const id = String(formData.get('id') ?? '');
  const postId = UUID.test(id) ? id : null;
  const intent = readIntent(formData.get('intent'));
  const title = String(formData.get('title') ?? '').trim();
  const contentHtml = sanitizePostHtml(String(formData.get('contentHtml') ?? ''));
  const plainText = htmlToPlainText(contentHtml);
  const coverValue = String(formData.get('coverMediaId') ?? '');
  const coverMediaId = UUID.test(coverValue) ? coverValue : null;
  const excerptInput = String(formData.get('excerpt') ?? '').trim();
  const categoryInput = String(formData.get('category') ?? '');
  const category = isTopic(categoryInput) ? categoryInput : DEFAULT_TOPIC;
  const featured = formData.get('featured') === 'on';
  const slugInput = slugify(String(formData.get('slug') ?? '') || title);

  const fieldErrors: Record<string, string> = {};
  if (!title) fieldErrors.title = 'Give the post a title.';
  else if (title.length > TITLE_MAX)
    fieldErrors.title = `Keep the title under ${TITLE_MAX} characters.`;
  if (excerptInput.length > EXCERPT_MAX)
    fieldErrors.excerpt = `Keep the summary under ${EXCERPT_MAX} characters.`;
  if (!slugInput) fieldErrors.slug = 'The web address needs at least one letter or number.';
  if (intent === 'publish' && plainText.length < 20)
    fieldErrors.content = 'Write the article before publishing it.';
  if (Object.keys(fieldErrors).length > 0) {
    return { status: 'error', message: 'Please fix the highlighted fields.', fieldErrors };
  }

  const db = await getDb();
  const existing = postId
    ? (
        await db
          .select({ slug: posts.slug, status: posts.status, publishedAt: posts.publishedAt })
          .from(posts)
          .where(eq(posts.id, postId))
          .limit(1)
      )[0]
    : undefined;
  if (postId && !existing) return { status: 'error', message: 'This post no longer exists.' };

  const slug = await uniqueSlug(slugInput, postId);
  const status =
    intent === 'publish'
      ? 'published'
      : intent === 'unpublish'
        ? 'draft'
        : (existing?.status ?? 'draft');
  const values = {
    title,
    slug,
    excerpt: excerptInput || truncateText(plainText),
    contentHtml,
    coverMediaId,
    category,
    featured,
    status,
    publishedAt:
      status === 'published'
        ? (existing?.publishedAt ?? new Date())
        : (existing?.publishedAt ?? null),
    updatedAt: new Date(),
  } as const;

  if (featured) {
    await db.update(posts).set({ featured: false }).where(eq(posts.featured, true));
  }

  let savedId = postId;
  if (postId) {
    await db.update(posts).set(values).where(eq(posts.id, postId));
  } else {
    const [created] = await db
      .insert(posts)
      .values({ ...values, authorId: admin.id })
      .returning({ id: posts.id });
    savedId = created?.id ?? null;
  }

  refreshPublicBlog(existing ? [existing.slug, slug] : [slug]);

  if (!postId && savedId) redirect(`/admin/posts/${savedId}?saved=${intent}`);

  const messages: Record<Intent, string> = {
    save: status === 'published' ? 'Changes published.' : 'Draft saved.',
    publish: 'Post published. It is now live on the website.',
    unpublish: 'Post unpublished. It is no longer visible on the website.',
  };
  return { status: 'success', message: messages[intent] };
}

export async function deletePostAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = String(formData.get('id') ?? '');
  if (!UUID.test(id)) return;

  const db = await getDb();
  const [deleted] = await db.delete(posts).where(eq(posts.id, id)).returning({ slug: posts.slug });
  if (deleted) refreshPublicBlog([deleted.slug]);
  redirect('/admin?deleted=1');
}
