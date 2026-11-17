import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { PostCard } from '@/components/blog/post-card';
import { PostCover } from '@/components/blog/post-cover';
import { Reveal } from '@/components/motion/reveal';
import { PageHero } from '@/components/sections/shared/page-hero';
import { AppLink } from '@/components/ui/app-link';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { siteConfig } from '@/config/site';
import { getLatestPosts, getPublishedPostBySlug } from '@/lib/blog/queries';
import { createPageMetadata } from '@/lib/metadata';
import { mediaUrl } from '@/utils/media-url';
import { formatDate } from '@/utils/text';

// Posts are rendered on first request and cached; publishing refreshes them.
export const revalidate = 3600;

export function generateStaticParams() {
  return [];
}

export async function generateMetadata(props: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const { slug } = await props.params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) return { title: 'Article not found', robots: { index: false } };

  const base = createPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
  const image = post.coverMediaId ? mediaUrl(post.coverMediaId) : undefined;
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: { ...base.twitter, ...(image ? { images: [image] } : {}) },
  };
}

export default async function BlogPostPage(props: PageProps<'/blog/[slug]'>) {
  const { slug } = await props.params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) notFound();

  const morePosts = await getLatestPosts(3, post.slug);

  // Structured data so search engines can show the article as a rich result.
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    ...(post.coverMediaId ? { image: `${siteConfig.url}${mediaUrl(post.coverMediaId)}` } : {}),
    author: { '@type': 'Organization', name: siteConfig.name },
    publisher: { '@type': 'Organization', name: siteConfig.name },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        // JSON.stringify output with "<" escaped cannot break out of the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, '\\u003c') }}
      />

      <PageHero title={post.title} size="band">
        <p className="mt-6 text-label-large uppercase text-body-inverse">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          <span aria-hidden="true"> · </span>
          {post.readingMinutes} min read
          {post.authorName ? (
            <>
              <span aria-hidden="true"> · </span>
              {post.authorName}
            </>
          ) : null}
        </p>
      </PageHero>

      <article>
        <Container size="narrow" className="py-section-sm lg:py-section">
          <AppLink
            href="/blog"
            className="inline-flex items-center gap-2 text-label-large text-primary hover:underline"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            All articles
          </AppLink>

          {post.coverMediaId ? (
            <Reveal from="zoom" className="mt-8">
              <PostCover
                mediaId={post.coverMediaId}
                sizes="(min-width: 768px) 768px, 100vw"
                eager
                className="aspect-video rounded-card shadow-raised"
              />
            </Reveal>
          ) : null}

          <div
            className="prose mt-10 lg:prose-lg"
            // Sanitised on save (src/lib/blog/sanitize.ts) against a strict allow-list.
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />
        </Container>
      </article>

      {morePosts.length > 0 ? (
        <Section tone="subtle" aria-labelledby="more-articles-title">
          <Container>
            <SectionHeading id="more-articles-title" title="More from our blog" />
            <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {morePosts.map((morePost) => (
                <li key={morePost.id}>
                  <PostCard post={morePost} />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
