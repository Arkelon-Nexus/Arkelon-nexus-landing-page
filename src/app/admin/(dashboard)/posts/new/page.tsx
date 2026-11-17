import type { Metadata } from 'next';

import { PostEditor } from '@/components/admin/post-editor';
import { requireAdmin } from '@/lib/auth/session';

export const metadata: Metadata = { title: 'New post' };

export default async function NewPostPage() {
  await requireAdmin();
  return (
    <>
      <h1 className="mb-8 text-headline-medium text-heading">New post</h1>
      <PostEditor post={null} />
    </>
  );
}
