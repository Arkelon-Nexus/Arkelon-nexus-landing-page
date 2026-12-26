import { Suspense } from 'react';

import { Reveal } from '@/components/motion/reveal';
import { ProjectEnquiryForm } from '@/components/sections/projects/project-enquiry-form';
import { ProjectEnquiryFormFromQuery } from '@/components/sections/projects/project-enquiry-form-from-query';
import { PageHero } from '@/components/sections/shared/page-hero';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { routes } from '@/config/navigation';
import { heroMedia } from '@/content/media';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Project Enquiry',
  description:
    'Tell us about your surveying, mapping, hydrographic, GIS or engineering project and our projects team will get back to you.',
  path: routes.projectEnquiry,
});

export default function ProjectEnquiryPage() {
  return (
    <>
      <PageHero title="Project Enquiry" image={heroMedia.projects} />

      <section aria-labelledby="project-enquiry-title">
        <div className="bg-background-subtle pt-section lg:pt-section-lg">
          <Container>
            <Reveal from="left">
              <SectionHeading id="project-enquiry-title" title="Project Enquiry" />
            </Reveal>
          </Container>
        </div>
        {/* Tinted band runs behind the first row of fields, as in the design. */}
        <div className="bg-form-band pb-section pt-10">
          <Container>
            <Reveal from="bottom" amount={0.05}>
              {/* The query-aware form needs Suspense to keep the page static; the plain form is the fallback. */}
              <Suspense fallback={<ProjectEnquiryForm />}>
                <ProjectEnquiryFormFromQuery />
              </Suspense>
            </Reveal>
          </Container>
        </div>
      </section>
    </>
  );
}
