import { LegalPage } from '@/components/sections/legal/legal-page';
import { routes } from '@/config/navigation';
import { privacyPolicy } from '@/content/legal';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: privacyPolicy.title,
  description: privacyPolicy.metaDescription,
  path: routes.privacy,
});

export default function Page() {
  return <LegalPage document={privacyPolicy} />;
}
