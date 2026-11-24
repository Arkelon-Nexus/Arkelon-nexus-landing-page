import { ArrowRight } from 'lucide-react';

import { AppLink } from '@/components/ui/app-link';
import { getTopicLabel } from '@/content/blog-topics';
import type { PostSummary } from '@/types/blog';

import { PostCover } from './post-cover';

/** Large image-and-text card for the featured post. The whole card is one link. */
export function FeaturedPostCard({ post }: { post: PostSummary }) {
  return (
    <article className="group relative grid overflow-hidden rounded-card bg-surface shadow-card transition-shadow duration-base hover:shadow-raised md:grid-cols-2">
      <PostCover
        mediaId={post.coverMediaId}
        sizes="(min-width: 768px) 560px, 100vw"
        eager
        className="aspect-blog-card md:aspect-auto md:min-h-80"
        imageClassName="transition-transform duration-slow ease-standard group-hover:scale-105"
      />
      <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
        <p className="text-label-small font-bold uppercase text-primary">
          {getTopicLabel(post.category)}
        </p>
        <h2 className="mt-4 text-headline-small font-medium text-heading lg:text-headline-medium lg:font-medium">
          <AppLink href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </AppLink>
        </h2>
        <p className="mt-6 text-body-large text-muted">{post.excerpt}</p>
        <span
          aria-hidden="true"
          className="mt-8 flex items-center gap-2 text-label-large font-bold text-primary"
        >
          Read the guide
          <ArrowRight className="size-4 transition-transform duration-base group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
