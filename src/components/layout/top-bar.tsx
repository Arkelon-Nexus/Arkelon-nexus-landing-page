import { Mail, MapPin, Phone } from 'lucide-react';

import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { contactDetails } from '@/config/contact';
import { routes } from '@/config/navigation';

const itemClassName = 'flex items-center gap-2 whitespace-nowrap';
const linkClassName = `${itemClassName} hover:underline`;

/**
 * Blue strip above the header: location, email and phone, with "Request a Quote" at the
 * far right. Pinned with the header below it. On phones only the phone number and the
 * button are shown.
 */
export function TopBar() {
  // The second published number, as in the client's reference (falls back to the first).
  const phone = contactDetails.phones[1] ?? contactDetails.phones[0];

  return (
    <div data-surface="inverse" className="bg-background-inverse text-body-inverse">
      <Container className="flex h-top-bar items-center gap-4 text-body-small md:gap-8">
        <ul className="flex flex-1 items-center justify-between gap-4">
          <li className={`hidden md:flex ${itemClassName}`}>
            <MapPin aria-hidden="true" className="size-4 shrink-0" />
            {contactDetails.city}
          </li>
          <li className="hidden sm:block">
            <a href={`mailto:${contactDetails.email}`} className={linkClassName}>
              <Mail aria-hidden="true" className="size-4 shrink-0" />
              {contactDetails.email}
            </a>
          </li>
          {phone ? (
            <li>
              <a href={`tel:${phone.e164}`} className={linkClassName}>
                <Phone aria-hidden="true" className="size-4 shrink-0" />
                {phone.display}
              </a>
            </li>
          ) : null}
        </ul>
        <ButtonLink
          href={routes.projectEnquiry}
          variant="inverse"
          size="sm"
          className="h-8 shrink-0 px-3 font-medium md:px-4"
        >
          Request a Quote
        </ButtonLink>
      </Container>
    </div>
  );
}
