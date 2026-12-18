import { LegalPage } from '@/components/sections/legal/legal-page';
import { routes } from '@/config/navigation';
import { termsOfUse } from '@/content/legal';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: termsOfUse.title,
  description: termsOfUse.metaDescription,
  path: routes.terms,
});

export default function Page() {
  return <LegalPage document={termsOfUse} />;
}
