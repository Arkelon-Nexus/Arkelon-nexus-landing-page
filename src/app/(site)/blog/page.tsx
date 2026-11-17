import { Pagination } from '@/components/blog/pagination';
import { PostCard } from '@/components/blog/post-card';
import { Reveal } from '@/components/motion/reveal';
import { TiltCard } from '@/components/motion/tilt-card';
import { PageHero } from '@/components/sections/shared/page-hero';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { getPublishedPostsPage } from '@/lib/blog/queries';
import { createPageMetadata } from '@/lib/metadata';
import { staggerDelay } from '@/utils/motion';

export const metadata = createPageMetadata({
  title: 'Blog',
  description:
    'News, project stories and practical guides on surveying, GIS, hydrography, GNSS and precision agriculture from Arkelon Nexus Limited.',
  path: '/blog',
});

function pageHref(page: number): string {
  return page === 1 ? '/blog' : `/blog?page=${page}`;
}

export default async function BlogPage(props: PageProps<'/blog'>) {
  const { page: pageParam } = await props.searchParams;
  const requestedPage = Number(Array.isArray(pageParam) ? pageParam[0] : pageParam) || 1;
  const { posts, page, totalPages } = await getPublishedPostsPage(requestedPage);

  return (
    <>
      <PageHero title="Our Blog" size="band">
        <p className="mt-4 max-w-xl text-body-large text-body-inverse">
          News, project stories and practical guides from the field.
        </p>
      </PageHero>

      <Section spacing="md" aria-label="Articles">
        <Container>
          {posts.length === 0 ? (
            <Reveal from="fade">
              <p className="py-section-sm text-center text-body-large text-muted">
                No articles yet. Check back soon.
              </p>
            </Reveal>
          ) : (
            <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, index) => (
                <Reveal as="li" key={post.id} from="bottom" delay={staggerDelay(index)}>
                  <TiltCard className="h-full" maxTilt={5}>
                    <PostCard post={post} headingLevel="h2" />
                  </TiltCard>
                </Reveal>
              ))}
            </ul>
          )}
          <Pagination page={page} totalPages={totalPages} hrefFor={pageHref} />
        </Container>
      </Section>
    </>
  );
}
