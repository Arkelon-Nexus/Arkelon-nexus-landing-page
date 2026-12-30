import { ArrowRight } from 'lucide-react';

import { AppLink } from '@/components/ui/app-link';
import { getTopicLabel } from '@/content/blog-topics';
import type { PostSummary } from '@/types/blog';

import { PostCover } from './post-cover';

interface PostCardProps {
  post: PostSummary;
  /** Heading level inside the surrounding section. */
  headingLevel?: 'h2' | 'h3';
}

/** Blog listing card. The whole card is one link, named by the post title. */
export function PostCard({ post, headingLevel: Heading = 'h3' }: PostCardProps) {
  return (
    <article className="group relative flex h-full flex-col">
      <PostCover
        mediaId={post.coverMediaId}
        sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
        className="aspect-blog-card rounded-control shadow-card transition-shadow duration-base group-hover:shadow-raised"
        imageClassName="transition-transform duration-slow ease-standard group-hover:scale-105"
      />
      <p className="mt-5 text-label-small font-bold uppercase text-primary">
        {getTopicLabel(post.category)}
      </p>
      <Heading className="mt-3 text-title-large font-medium text-heading">
        <AppLink href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
          {post.title}
        </AppLink>
      </Heading>
      <p className="mt-3 line-clamp-3 text-body-medium text-muted">{post.excerpt}</p>
      <span
        aria-hidden="true"
        className="mt-auto flex items-center gap-2 pt-5 text-label-large font-bold text-primary"
      >
        Read article
        <ArrowRight className="size-4 transition-transform duration-base group-hover:translate-x-1" />
      </span>
    </article>
  );
}
