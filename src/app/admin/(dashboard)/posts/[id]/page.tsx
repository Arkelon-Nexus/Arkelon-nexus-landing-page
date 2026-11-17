import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { DeletePostButton } from '@/components/admin/delete-post-button';
import { PostEditor } from '@/components/admin/post-editor';
import { requireAdmin } from '@/lib/auth/session';
import { getPostForEditing } from '@/lib/blog/admin-queries';

export const metadata: Metadata = { title: 'Edit post' };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const savedNotices: Record<string, string> = {
  save: 'Draft saved.',
  publish: 'Post published. It is now live on the website.',
};

export default async function EditPostPage(props: PageProps<'/admin/posts/[id]'>) {
  await requireAdmin();
  const [{ id }, { saved }] = await Promise.all([props.params, props.searchParams]);
  if (!UUID.test(id)) notFound();

  const post = await getPostForEditing(id);
  if (!post) notFound();

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-headline-medium text-heading">Edit post</h1>
        <DeletePostButton postId={post.id} title={post.title} />
      </div>
      {/* Keyed by post id so switching posts resets the editor state. */}
      <PostEditor
        key={post.id}
        post={post}
        initialNotice={typeof saved === 'string' ? savedNotices[saved] : undefined}
      />
    </>
  );
}
