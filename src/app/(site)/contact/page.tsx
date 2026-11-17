import { ContactSection } from '@/components/sections/contact/contact-section';
import { PageHero } from '@/components/sections/shared/page-hero';
import { routes } from '@/config/navigation';
import { heroMedia } from '@/content/media';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Contact Us',
  description:
    'Call, email or visit Arkelon Nexus Limited at No. 6 Olorunisola Street, Allen, Ikeja, Lagos. Mon - Fri: 8AM - 5PM.',
  path: routes.contact,
});

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" image={heroMedia.contact} />
      <ContactSection />
    </>
  );
}
