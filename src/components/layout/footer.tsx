import { Mail, MapPin, Phone } from 'lucide-react';

import { AppLink } from '@/components/ui/app-link';
import { Container } from '@/components/ui/container';
import { contactDetails } from '@/config/contact';
import { footerNavigation, routes } from '@/config/navigation';
import { siteConfig } from '@/config/site';

import { SiteLogo } from './site-logo';
import { SocialLinks } from './social-links';

const linkClassName = 'text-body-medium text-body-inverse hover:underline';

export function Footer() {
  // Evaluated at build time for the statically rendered pages.
  const currentYear = new Date().getFullYear();

  return (
    <footer data-surface="inverse" className="bg-background-inverse text-body-inverse">
      <Container className="pb-8 pt-section-sm">
        <div className="grid gap-10 lg:grid-cols-footer lg:items-center lg:gap-16">
          <AppLink
            href={routes.home}
            className="w-fit rounded-card bg-surface p-3 shadow-card transition-transform duration-base hover:-translate-y-1"
          >
            <SiteLogo className="h-24 w-24 lg:h-28 lg:w-28" />
          </AppLink>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-footer-links lg:gap-12">
            {footerNavigation.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className="text-title-large font-medium text-heading-inverse">{group.title}</h2>
                <ul className="mt-3 space-y-1">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <AppLink href={link.href} className={linkClassName}>
                        {link.label}
                      </AppLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div className="sm:col-span-2 lg:col-span-1">
              <h2 className="text-title-large font-medium text-heading-inverse">Contact</h2>
              <address className="mt-4 space-y-3 not-italic">
                <div>
                  <Mail aria-hidden="true" className="size-5" />
                  <ul className="mt-1 space-y-0.5">
                    {contactDetails.emails.map((email) => (
                      <li key={email}>
                        <a href={`mailto:${email}`} className={linkClassName}>
                          {email}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="flex items-start gap-3">
                  <Phone aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
                  <span className="flex flex-wrap gap-x-2 text-body-medium">
                    {contactDetails.phones.map((phone, index) => (
                      <span key={phone.e164}>
                        {index > 0 ? <span aria-hidden="true">| </span> : null}
                        <a href={`tel:${phone.e164}`} className={linkClassName}>
                          {phone.display}
                        </a>
                      </span>
                    ))}
                  </span>
                </p>
                <p className="flex items-start gap-3 text-body-medium">
                  <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
                  <span>{contactDetails.address.lines.join(' ')}</span>
                </p>
              </address>
              <SocialLinks tone="inverse" className="mt-4" />
            </div>
          </div>
        </div>

        <p className="mt-10 border-t border-border-inverse/40 pt-6 text-center text-body-large">
          © {currentYear}. {siteConfig.name} All rights reserved
        </p>
      </Container>
    </footer>
  );
}
