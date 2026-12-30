import { PostCard } from '@/components/blog/post-card';
import { Reveal, type RevealFrom } from '@/components/motion/reveal';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { routes } from '@/config/navigation';
import { insights } from '@/content/media';
import { getLatestPosts } from '@/lib/blog/queries';
import { staggerDelay } from '@/utils/motion';

import { LinkedMediaItem } from '../shared/linked-media-item';

const HOME_POST_COUNT = 4;

// Fallback flyers: outer ones slide in from their own side; the middle one rises.
const entrances: readonly RevealFrom[] = ['left', 'bottom', 'right'];

/**
 * The latest News & Insights articles, each card linking to the full article. Until
 * the first article is published (or if the database is unreachable) the section
 * falls back to the static flyers, so the home page never shows an empty block.
 */
export async function InsightsSection() {
  const posts = await getLatestPosts(HOME_POST_COUNT);

  return (
    <Section spacing="sm" aria-labelledby="insights-title">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal from="left">
            <SectionHeading id="insights-title" title="News, Insights & Innovations" />
          </Reveal>
          {posts.length > 0 ? (
            <Reveal from="right">
              <ButtonLink href={routes.blog}>View all News &amp; Insights</ButtonLink>
            </Reveal>
          ) : null}
        </div>

        {posts.length > 0 ? (
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:mt-12 xl:grid-cols-4">
            {posts.map((post, index) => (
              <Reveal as="li" key={post.id} from="bottom" delay={staggerDelay(index)}>
                <PostCard post={post} />
              </Reveal>
            ))}
          </ul>
        ) : (
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {insights.map((insight, index) => (
              <Reveal
                as="li"
                key={insight.slug}
                from={entrances[index % entrances.length]}
                delay={index * 0.1}
              >
                <LinkedMediaItem
                  item={insight}
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  className="aspect-square"
                />
              </Reveal>
            ))}
          </ul>
        )}
      </Container>
    </Section>
  );
}
