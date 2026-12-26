import { ChevronDown } from 'lucide-react';

import { Container } from '@/components/ui/container';
import { MediaFrame } from '@/components/ui/media-frame';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { team, teamIntro } from '@/content/company';
import { teamMemberImage } from '@/content/media';

/** "Our Leadership & Team": portrait, name, credentials, role and scope. */
export function TeamSection() {
  return (
    <Section tone="subtle" spacing="lg" aria-labelledby="team-title">
      <Container>
        <SectionHeading
          id="team-title"
          title="Our Leadership & Team"
          description={teamIntro}
          align="center"
          animated={false}
        />
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {team.map((member) => (
            <li
              key={member.slug}
              className="flex flex-col items-center rounded-card border border-border-strong bg-surface px-6 pb-8 pt-8 text-center"
            >
              <MediaFrame
                image={teamMemberImage(member)}
                sizes="208px"
                className="aspect-square w-44 rounded-full lg:w-52"
              />
              <h3 className="mt-6 text-balance text-headline-small font-medium text-heading">
                {member.name}
              </h3>
              <p className="mt-1 text-body-medium text-muted">{member.credentials}</p>
              <p className="mt-4 text-balance text-title-large font-medium text-accent">
                {member.role}
              </p>
              <p className="mt-2 text-body-medium text-body">{member.summary}</p>
              {member.bio ? (
                <details className="group mt-4 w-full text-left">
                  <summary className="mx-auto flex w-fit cursor-pointer list-none items-center gap-1.5 rounded-control text-title-small font-semibold text-primary [&::-webkit-details-marker]:hidden">
                    Read profile
                    <ChevronDown
                      aria-hidden="true"
                      className="size-4 transition-transform duration-fast group-open:rotate-180"
                    />
                  </summary>
                  <p className="mt-3 text-body-medium text-body">{member.bio}</p>
                </details>
              ) : null}
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
