import { blogFilterHref, BlogFilterTabs } from '@/components/blog/blog-filter-tabs';
import { FeaturedPostCard } from '@/components/blog/featured-post-card';
import { Pagination } from '@/components/blog/pagination';
import { PostCard } from '@/components/blog/post-card';
import { Reveal } from '@/components/motion/reveal';
import { TiltCard } from '@/components/motion/tilt-card';
import { CtaSection } from '@/components/sections/shared/cta-section';
import { PageHero } from '@/components/sections/shared/page-hero';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { routes } from '@/config/navigation';
import { isFilter } from '@/content/blog-topics';
import { heroMedia } from '@/content/media';
import { getFeaturedPost, getPublishedPostsPage } from '@/lib/blog/queries';
import { createPageMetadata } from '@/lib/metadata';
import { staggerDelay } from '@/utils/motion';

export const metadata = createPageMetadata({
  title: 'News & Insights',
  description:
    'Field guides, project stories and practical insights on surveying, GIS, hydrography, GNSS, precision agriculture and training from Arkelon Nexus Limited.',
  path: routes.blog,
});

function firstParam(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function BlogPage(props: PageProps<'/blog'>) {
  const searchParams = await props.searchParams;
  const topicParam = firstParam(searchParams.topic);
  const filter = topicParam && isFilter(topicParam) ? topicParam : undefined;
  const requestedPage = Number(firstParam(searchParams.page)) || 1;

  // The featured post sits above the grid on the unfiltered first page only.
  const featured = !filter && requestedPage === 1 ? await getFeaturedPost() : null;
  const { posts, page, totalPages } = await getPublishedPostsPage({
    page: requestedPage,
    filter,
    excludeId: featured?.id,
  });

  return (
    <>
      <PageHero
        title="News & Insights"
        image={heroMedia.blog}
        // The artwork already has its navy overlay; a second scrim would darken it.
        scrim={false}
        size="short"
        breadcrumbs={[{ label: 'Home', href: routes.home }, { label: 'News & Insights' }]}
      />

      {featured ? (
        <Section tone="subtle" aria-labelledby="featured-title">
          <Container>
            <Reveal from="left">
              <SectionHeading id="featured-title" title="Featured insight" />
            </Reveal>
            <Reveal from="bottom" className="mt-10">
              <FeaturedPostCard post={featured} />
            </Reveal>
          </Container>
        </Section>
      ) : null}

      <Section spacing="lg" aria-labelledby="insights-title" id="insights" className="scroll-mt-24">
        <Container>
          <Reveal from="left">
            <SectionHeading
              id="insights-title"
              title="Explore our insights"
              description="Practical perspectives for your next project, from field to final deliverable."
            />
          </Reveal>
          <Reveal from="top" className="mt-8">
            <BlogFilterTabs active={filter} />
          </Reveal>

          {posts.length === 0 ? (
            <p className="py-section-sm text-center text-body-large text-muted">
              {filter ? 'No articles on this topic yet.' : 'No articles yet. Check back soon.'}
            </p>
          ) : (
            <ul className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, index) => (
                <Reveal as="li" key={post.id} from="bottom" delay={staggerDelay(index)}>
                  <TiltCard className="h-full" maxTilt={4}>
                    <PostCard post={post} />
                  </TiltCard>
                </Reveal>
              ))}
            </ul>
          )}
          <Pagination
            page={page}
            totalPages={totalPages}
            hrefFor={(target) => blogFilterHref(filter, target)}
          />
        </Container>
      </Section>

      <CtaSection />
    </>
  );
}
