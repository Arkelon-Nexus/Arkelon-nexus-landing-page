import { Suspense } from 'react';

import { Reveal } from '@/components/motion/reveal';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';

import { ContactForm } from './contact-form';
import { ContactInfo } from './contact-info';
import { LocationMap } from './location-map';

/**
 * "Get In Touch": tinted intro band, a two-panel card (form | details) that overlaps
 * the band's lower edge as in the design, and the map directly beneath.
 */
export function ContactSection() {
  return (
    <section aria-labelledby="get-in-touch-title">
      <div className="bg-background-subtle pb-24 pt-section lg:pb-28 lg:pt-section-lg">
        <Container>
          <Reveal from="left">
            <SectionHeading
              id="get-in-touch-title"
              title="Get In Touch"
              description={
                <>
                  <strong className="block font-bold text-heading">Let&apos;s Connect.</strong>
                  <span className="mt-3 block">
                    Whether you are planning a project, exploring geospatial technologies,
                    requesting technical support or seeking a business partnership, we would be
                    delighted to hear from you.
                  </span>
                  <span className="mt-3 block">
                    Connect with our team and let&apos;s find the right solution for your needs.
                  </span>
                </>
              }
              className="max-w-none"
            />
          </Reveal>
        </Container>
      </div>

      <Container className="-mt-16 pb-section lg:-mt-16">
        <div className="grid shadow-card lg:grid-cols-2">
          <Reveal from="left" className="bg-surface-raised p-6 sm:p-8">
            <h3 className="text-headline-large lg:text-display-medium">Send Us A Message</h3>
            <div id="contact-form" className="mt-8 scroll-mt-28">
              {/* useSearchParams (topic preselection) needs a Suspense boundary so the page stays static. */}
              <Suspense>
                <ContactForm />
              </Suspense>
            </div>
          </Reveal>
          <Reveal from="right" delay={0.1} className="bg-surface p-6 sm:p-8">
            <ContactInfo />
          </Reveal>
        </div>
        <Reveal from="bottom" amount={0.1}>
          <LocationMap />
        </Reveal>
      </Container>
    </section>
  );
}
