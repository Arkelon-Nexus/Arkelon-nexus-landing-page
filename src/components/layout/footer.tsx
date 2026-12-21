import { existsSync } from 'node:fs';
import path from 'node:path';

import { Mail, MapPin, Phone } from 'lucide-react';

import { LinkedMediaItem } from '@/components/sections/shared/linked-media-item';
import { AppLink } from '@/components/ui/app-link';
import { Container } from '@/components/ui/container';
import { MediaFrame } from '@/components/ui/media-frame';
import { contactDetails } from '@/config/contact';
import { footerNavigation, legalNavigation, routes } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { brandMedia, memberships } from '@/content/media';
import type { NavLink } from '@/types/navigation';

import { SocialLinks } from './social-links';

const linkClassName = 'text-body-medium text-body-inverse hover:underline';

// Download links (e.g. the company profile) appear only once the file is in /public.
function isAvailable(link: NavLink): boolean {
  return !link.download || existsSync(path.join(process.cwd(), 'public', link.href));
}

export function Footer() {
  // Evaluated at build time for the statically rendered pages.
  const currentYear = new Date().getFullYear();

  return (
    <footer data-surface="inverse" className="bg-background-inverse text-body-inverse">
      <Container className="pb-8 pt-section-sm">
        <div className="grid gap-10 lg:grid-cols-footer lg:gap-16">
          {/* Logo with the professional bodies underneath, as one column. */}
          <div className="flex flex-col items-start gap-6 lg:items-center lg:self-start">
            <AppLink
              href={routes.home}
              aria-label={`${siteConfig.name} home`}
              className="w-fit rounded-control transition-transform duration-base hover:-translate-y-1"
            >
              {/* The footer version of the logo, drawn on the footer blue (#1638a7). */}
              <MediaFrame
                image={brandMedia.footerLogo}
                decorative
                fit="contain"
                sizes="(min-width: 1024px) 320px, 260px"
                className="aspect-footer-logo w-64 lg:w-80"
              />
            </AppLink>
            <ul
              aria-label="Professional and regulatory bodies"
              className="flex flex-wrap items-start gap-4 lg:justify-center"
            >
              {memberships.map((body) => (
                <li key={body.slug} className="flex w-20 flex-col items-center text-center lg:w-24">
                  <span className="bg-surface p-1 shadow-card">
                    <LinkedMediaItem item={body} sizes="72px" className="size-14 lg:size-16" />
                  </span>
                  <span className="mt-2 text-label-medium leading-tight text-body-inverse">
                    {body.role}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:gap-12 xl:grid-cols-footer-links">
            {footerNavigation.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className="text-title-large font-medium text-heading-inverse">{group.title}</h2>
                <ul className="mt-3 space-y-1">
                  {group.links.filter(isAvailable).map((link) => (
                    <li key={link.label}>
                      {link.download ? (
                        <a href={link.href} download className={linkClassName}>
                          {link.label}
                          <span className="sr-only"> (PDF download)</span>
                        </a>
                      ) : (
                        <AppLink href={link.href} className={linkClassName}>
                          {link.label}
                        </AppLink>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div className="col-span-2 xl:col-span-1">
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

        <div className="mt-8 border-t border-border-inverse/40 pt-6 text-center">
          <p className="text-body-large">
            © {currentYear} {siteConfig.name} All rights reserved
          </p>
          <nav aria-label="Legal" className="mt-2">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1">
              {legalNavigation.map((link) => (
                <li key={link.href}>
                  <AppLink href={link.href} className={linkClassName}>
                    {link.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
