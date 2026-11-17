import { ArrowRight } from 'lucide-react';

import { AppLink } from '@/components/ui/app-link';
import type { PostSummary } from '@/types/blog';
import { formatDate } from '@/utils/text';

import { PostCover } from './post-cover';

interface PostCardProps {
  post: PostSummary;
  /** Heading level inside the surrounding section. */
  headingLevel?: 'h2' | 'h3';
}

/** Blog listing card. The whole card is one link, named by the post title. */
export function PostCard({ post, headingLevel: Heading = 'h3' }: PostCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card bg-surface shadow-card transition duration-base ease-standard focus-within:shadow-raised hover:-translate-y-1 hover:shadow-raised">
      <PostCover
        mediaId={post.coverMediaId}
        sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
        className="aspect-video"
        imageClassName="transition-transform duration-slow ease-standard group-hover:scale-105"
      />
      <div className="flex flex-1 flex-col p-6">
        <p className="text-label-medium uppercase text-muted">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          <span aria-hidden="true"> · </span>
          {post.readingMinutes} min read
        </p>
        <Heading className="mt-3 text-title-large font-medium text-heading">
          <AppLink href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </AppLink>
        </Heading>
        <p className="mt-3 line-clamp-3 text-body-medium text-muted">{post.excerpt}</p>
        <span
          aria-hidden="true"
          className="mt-auto flex items-center gap-2 pt-6 text-label-large text-primary"
        >
          Read article
          <ArrowRight className="size-4 transition-transform duration-base group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
