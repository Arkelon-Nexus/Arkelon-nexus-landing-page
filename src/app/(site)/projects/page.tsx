import { CapabilityAssuranceSection } from '@/components/sections/projects/capability-assurance-section';
import { ProjectsTableSection } from '@/components/sections/projects/projects-table-section';
import { CtaSection } from '@/components/sections/shared/cta-section';
import { PageHero } from '@/components/sections/shared/page-hero';
import { routes } from '@/config/navigation';
import { heroMedia } from '@/content/media';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Projects',
  description:
    'Selected surveying, bathymetric, hydrographic, GIS and precision agriculture projects delivered across Nigeria and The Gambia.',
  path: routes.projects,
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero title="Projects" image={heroMedia.projects} />
      <ProjectsTableSection />
      <CapabilityAssuranceSection />
      <CtaSection />
    </>
  );
}
