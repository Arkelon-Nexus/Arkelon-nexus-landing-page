import { LegalPage } from '@/components/sections/legal/legal-page';
import { routes } from '@/config/navigation';
import { cookiePolicy } from '@/content/legal';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: cookiePolicy.title,
  description: cookiePolicy.metaDescription,
  path: routes.cookies,
});

export default function Page() {
  return <LegalPage document={cookiePolicy} />;
}
