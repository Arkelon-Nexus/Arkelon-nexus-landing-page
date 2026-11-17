import { PostCard } from '@/components/blog/post-card';
import { Reveal } from '@/components/motion/reveal';
import { TiltCard } from '@/components/motion/tilt-card';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { getLatestPosts } from '@/lib/blog/queries';
import { staggerDelay } from '@/utils/motion';

const HOME_POST_COUNT = 3;

/** Latest articles on the home page. Hidden entirely until the first post is published. */
export async function BlogSection() {
  const posts = await getLatestPosts(HOME_POST_COUNT);
  if (posts.length === 0) return null;

  return (
    <Section tone="subtle" aria-labelledby="blog-title">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal from="left">
            <SectionHeading
              id="blog-title"
              title="Our Blog"
              description="News, project stories and practical guides from our team."
            />
          </Reveal>
          <Reveal from="right">
            <ButtonLink href="/blog">View all articles</ButtonLink>
          </Reveal>
        </div>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {posts.map((post, index) => (
            <Reveal as="li" key={post.id} from="bottom" delay={staggerDelay(index)}>
              <TiltCard className="h-full" maxTilt={5}>
                <PostCard post={post} />
              </TiltCard>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
