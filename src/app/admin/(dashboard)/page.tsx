import { Pencil, Plus } from 'lucide-react';
import type { Metadata } from 'next';

import { StatusBadge } from '@/components/admin/status-badge';
import { AppLink } from '@/components/ui/app-link';
import { ButtonLink } from '@/components/ui/button';
import { requireAdmin } from '@/lib/auth/session';
import { listPostsForAdmin } from '@/lib/blog/admin-queries';
import { formatDate } from '@/utils/text';

export const metadata: Metadata = { title: 'Posts' };

export default async function AdminPostsPage(props: PageProps<'/admin'>) {
  const admin = await requireAdmin();
  const [{ deleted }, posts] = await Promise.all([props.searchParams, listPostsForAdmin()]);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-medium text-heading">Posts</h1>
          <p className="mt-1 text-body-medium text-muted">Welcome back, {admin.name}.</p>
        </div>
        <ButtonLink href="/admin/posts/new">
          <Plus aria-hidden="true" className="size-5" />
          New post
        </ButtonLink>
      </div>

      {deleted ? (
        <p
          role="status"
          className="mt-6 rounded-control bg-surface p-4 text-body-medium text-body shadow-card"
        >
          The post was deleted.
        </p>
      ) : null}

      {posts.length === 0 ? (
        <div className="mt-8 rounded-card bg-surface p-10 text-center shadow-card">
          <h2 className="text-title-large text-heading">No posts yet</h2>
          <p className="mt-2 text-body-medium text-muted">
            Write your first article. It stays private as a draft until you publish it.
          </p>
          <ButtonLink href="/admin/posts/new" className="mt-6">
            Write a post
          </ButtonLink>
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-card bg-surface shadow-card">
          <table className="w-full text-left">
            <caption className="sr-only">All blog posts</caption>
            <thead className="border-b border-border text-label-large text-muted">
              <tr>
                <th scope="col" className="px-5 py-3">
                  Title
                </th>
                <th scope="col" className="px-5 py-3">
                  Status
                </th>
                <th scope="col" className="hidden px-5 py-3 md:table-cell">
                  Published
                </th>
                <th scope="col" className="hidden px-5 py-3 md:table-cell">
                  Last edited
                </th>
                <th scope="col" className="px-5 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr
                  key={post.id}
                  className="border-b border-border last:border-0 hover:bg-background-subtle"
                >
                  <th scope="row" className="px-5 py-4 text-body-large font-medium text-heading">
                    {post.title}
                    {post.status === 'published' ? (
                      <AppLink
                        href={`/blog/${post.slug}`}
                        className="mt-1 block text-body-small font-normal text-primary hover:underline"
                      >
                        /blog/{post.slug}
                      </AppLink>
                    ) : null}
                  </th>
                  <td className="px-5 py-4">
                    <StatusBadge status={post.status} />
                  </td>
                  <td className="hidden px-5 py-4 text-body-medium text-muted md:table-cell">
                    {post.publishedAt ? formatDate(post.publishedAt) : '—'}
                  </td>
                  <td className="hidden px-5 py-4 text-body-medium text-muted md:table-cell">
                    {formatDate(post.updatedAt)}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <AppLink
                      href={`/admin/posts/${post.id}`}
                      className="inline-flex items-center gap-2 rounded-control px-3 py-2 text-label-large text-primary hover:bg-secondary"
                    >
                      <Pencil aria-hidden="true" className="size-4" />
                      Edit<span className="sr-only"> {post.title}</span>
                    </AppLink>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
