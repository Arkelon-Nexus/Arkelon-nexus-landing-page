import { Container } from '@/components/ui/container';
import { MediaFrame } from '@/components/ui/media-frame';
import { Section } from '@/components/ui/section';
import { siteConfig } from '@/config/site';
import { mdMessage } from '@/content/company';
import { sectionMedia } from '@/content/media';

/**
 * Managing Director's message, styled as an editorial leadership note: the supplied
 * portrait beside a navy quote panel (live text), with the full message below.
 */
export function MdMessageSection() {
  return (
    <Section tone="subtle" spacing="lg" aria-labelledby="md-message-title">
      <Container>
        <figure className="grid overflow-hidden rounded-card shadow-raised md:grid-cols-[2fr_3fr]">
          <MediaFrame
            image={sectionMedia.mdPortrait}
            sizes="(min-width: 768px) 40vw, 100vw"
            className="aspect-md-portrait w-full md:aspect-auto md:h-full md:min-h-96"
            imageClassName="object-top"
          />
          <div className="flex flex-col justify-center bg-surface-table px-6 py-10 text-body-inverse md:px-10 lg:px-14 lg:py-14">
            <p
              id="md-message-title"
              className="text-label-large uppercase tracking-widest text-body-inverse"
            >
              A message from the Managing Director
            </p>
            <blockquote className="mt-6">
              <p className="text-headline-small text-heading-inverse md:text-headline-medium lg:text-display-small">
                &ldquo;{mdMessage.quote}&rdquo;
              </p>
            </blockquote>
            <figcaption className="mt-8">
              <span className="block text-title-large font-semibold text-heading-inverse">
                {mdMessage.name}
              </span>
              <span className="mt-1 block text-body-medium text-body-inverse">
                {mdMessage.role}
              </span>
              <span className="mt-6 block text-label-large uppercase tracking-widest text-body-inverse">
                {siteConfig.name}
              </span>
              <span className="mt-1 block text-body-medium italic text-body-inverse">
                {siteConfig.tagline}.
              </span>
            </figcaption>
          </div>
        </figure>

        <div className="mt-10 max-w-container-narrow space-y-5 text-body-large text-body">
          {mdMessage.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="font-semibold text-heading">
            {mdMessage.name} — {mdMessage.role}
          </p>
        </div>
      </Container>
    </Section>
  );
}
