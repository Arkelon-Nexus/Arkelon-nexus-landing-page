'use client';

import { Trash2 } from 'lucide-react';

import { deletePostAction } from '@/lib/blog/actions';

/** Deletes a post after an explicit confirmation. */
export function DeletePostButton({ postId, title }: { postId: string; title: string }) {
  return (
    <form
      action={deletePostAction}
      onSubmit={(event) => {
        if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) event.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={postId} />
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-control px-3 py-2 text-label-large text-danger transition-colors duration-fast hover:bg-secondary"
      >
        <Trash2 aria-hidden="true" className="size-4" />
        Delete post
      </button>
    </form>
  );
}
