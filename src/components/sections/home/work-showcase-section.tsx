import { ImageReveal } from '@/components/motion/image-reveal';
import { Container } from '@/components/ui/container';
import { MediaFrame } from '@/components/ui/media-frame';
import { Section } from '@/components/ui/section';
import { sectionMedia } from '@/content/media';

/** "Who we are at work" collage; the heading and captions are part of the artwork. */
export function WorkShowcaseSection() {
  return (
    <Section spacing="sm" aria-label="Who we are at work">
      <Container>
        <ImageReveal from="bottom">
          <MediaFrame
            image={sectionMedia.workShowcase}
            sizes="(min-width: 1192px) 1128px, 100vw"
            fit="contain"
            className="aspect-showcase"
          />
        </ImageReveal>
      </Container>
    </Section>
  );
}
