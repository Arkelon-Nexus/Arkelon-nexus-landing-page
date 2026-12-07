import { Clock, Mail, MapPin, PhoneCall, type LucideIcon } from 'lucide-react';
import { type ReactNode } from 'react';

import { hasPublishedSocialLinks, SocialLinks } from '@/components/layout/social-links';
import { contactDetails } from '@/config/contact';

interface ContactItem {
  title: string;
  icon: LucideIcon;
  content: ReactNode;
}

const detailLinkClassName = 'hover:text-primary hover:underline';

const contactItems: readonly ContactItem[] = [
  {
    title: 'Call Us',
    icon: PhoneCall,
    content: contactDetails.phones.map((phone) => (
      <a key={phone.e164} href={`tel:${phone.e164}`} className={`block ${detailLinkClassName}`}>
        {phone.display}
      </a>
    )),
  },
  {
    title: 'Visit Us',
    icon: MapPin,
    content: (
      <address className="not-italic">
        {contactDetails.address.cardLines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </address>
    ),
  },
  {
    title: 'Email Us',
    icon: Mail,
    content: contactDetails.emails.map((email) => {
      const [localPart, domain] = email.split('@');
      return (
        <a key={email} href={`mailto:${email}`} className={`block ${detailLinkClassName}`}>
          {/* Allow a line break only after the @ in narrow columns. */}
          {localPart}@<wbr />
          {domain}
        </a>
      );
    }),
  },
  { title: 'Working Hours', icon: Clock, content: contactDetails.workingHours },
];

export function ContactInfo() {
  return (
    <div>
      <h3 className="text-headline-large lg:text-display-medium">Contact Info</h3>
      <dl className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-contact-info">
        {contactItems.map(({ title, icon: Icon, content }) => (
          <div key={title} className="group">
            <dt className="flex items-center gap-3 text-headline-small text-heading">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface-highlight text-accent transition duration-base ease-standard group-hover:scale-110 group-hover:bg-accent group-hover:text-accent-foreground">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              {title}
            </dt>
            <dd className="mt-3 space-y-2 pl-14 text-body-large text-muted lg:pl-12 lg:text-body-medium">
              {content}
            </dd>
          </div>
        ))}
      </dl>

      {hasPublishedSocialLinks() ? (
        <div className="mt-12">
          <h3 className="text-headline-large lg:text-display-medium">Follow Us</h3>
          <SocialLinks className="mt-6" />
        </div>
      ) : null}
    </div>
  );
}
