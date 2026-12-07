import { Reveal } from '@/components/motion/reveal';
import { TiltCard } from '@/components/motion/tilt-card';
import { Container } from '@/components/ui/container';
import { MediaFrame } from '@/components/ui/media-frame';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { team } from '@/content/company';
import { teamMemberImage } from '@/content/media';
import { staggerDelay } from '@/utils/motion';

export function TeamSection() {
  return (
    <Section spacing="lg" aria-labelledby="team-title">
      <Container>
        <SectionHeading id="team-title" title="Meet the Team" align="center" />
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {team.map((member, index) => (
            <Reveal as="li" key={member.slug} from="bottom" delay={staggerDelay(index)}>
              <TiltCard className="h-full" maxTilt={6}>
                <div className="group h-full rounded-card border border-border-strong px-6 pb-12 pt-8 text-center transition duration-base ease-standard hover:-translate-y-1 hover:border-accent hover:shadow-raised">
                  <MediaFrame
                    image={teamMemberImage(member)}
                    sizes="240px"
                    className="mx-auto aspect-square w-48 rounded-full lg:w-60"
                    imageClassName="transition-transform duration-slow ease-standard group-hover:scale-105"
                  />
                  <h3 className="mt-6 text-balance text-headline-small font-medium text-heading">
                    {member.name}
                  </h3>
                  <p className="mt-4 text-balance text-title-large font-medium text-accent">
                    {member.role}
                  </p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
