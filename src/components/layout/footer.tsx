import { existsSync } from 'node:fs';
import path from 'node:path';

import { Mail, MapPin, Phone } from 'lucide-react';

import { CookieSettings } from '@/components/consent/cookie-settings';
import { LinkedMediaItem } from '@/components/sections/shared/linked-media-item';
import { AppLink } from '@/components/ui/app-link';
import { Container } from '@/components/ui/container';
import { MediaFrame } from '@/components/ui/media-frame';
import { contactDetails } from '@/config/contact';
import { footerNavigation, legalNavigation, routes } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { brandMedia, memberships } from '@/content/media';
import type { NavLink, NavLinkGroup } from '@/types/navigation';

import { SocialLinks } from './social-links';

const linkClassName = 'text-body-medium text-body-inverse hover:underline';

// Only the company-domain addresses are published in the footer (no personal Gmail).
const footerEmails = contactDetails.emails.filter((email) => email.endsWith('@arkelonnexus.com'));

// Download links (e.g. the company profile) appear only once the file is in /public.
function isAvailable(link: NavLink): boolean {
  return !link.download || existsSync(path.join(process.cwd(), 'public', link.href));
}

/** One titled list of footer links; downloads open as PDF files. */
function FooterLinkGroup({ group }: { group: NavLinkGroup }) {
  const links = group.links.filter(isAvailable);
  if (links.length === 0) return null;

  return (
    <>
      <h2 className="text-title-large font-medium text-heading-inverse">{group.title}</h2>
      <ul className="mt-3 space-y-1">
        {links.map((link) => (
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
    </>
  );
}

export function Footer() {
  // Evaluated at build time for the statically rendered pages.
  const currentYear = new Date().getFullYear();

  return (
    <footer data-surface="inverse" className="bg-background-inverse text-body-inverse">
      <Container size="wide" className="pb-8 pt-section-sm">
        <div className="grid gap-10 lg:grid-cols-footer lg:gap-10 xl:gap-6 2xl:gap-12">
          {/* Logo with the professional bodies underneath, as one column. */}
          <div className="flex flex-col items-start gap-6 lg:justify-between lg:gap-10">
            <AppLink
              href={routes.home}
              aria-label={`${siteConfig.name} home`}
              // On mobile, pull the logo left so its ring and tagline (not the faint compass tip) line up with the badges.
              className="-ml-4 w-fit rounded-control transition-transform duration-base hover:-translate-y-1 lg:ml-0"
            >
              {/* The footer version of the logo, drawn on the footer blue (#1638a7). */}
              <MediaFrame
                image={brandMedia.footerLogo}
                decorative
                fit="contain"
                sizes="256px"
                className="aspect-footer-logo w-64 lg:w-56 xl:w-48 2xl:w-64"
              />
            </AppLink>
            {/* Professional & Regulatory Framework: heading and ethics note centred on the three
                bodies. 17rem is the badges' natural width, so the note wraps to match them. */}
            <div className="flex w-[17rem] flex-col items-center lg:w-auto lg:self-stretch">
              <h2
                id="footer-framework"
                className="text-center text-body-medium font-normal text-body-inverse xl:text-body-small 2xl:text-body-medium"
              >
                Professional &amp; Regulatory Framework
              </h2>
              <ul
                aria-labelledby="footer-framework"
                className="mt-2 flex flex-wrap items-start justify-center gap-4 lg:gap-3 2xl:gap-4"
              >
                {memberships.map((body) => (
                  <li
                    key={body.slug}
                    className="flex w-20 flex-col items-center text-center xl:w-16 2xl:w-20"
                  >
                    <span className="bg-surface p-1 shadow-card">
                      <LinkedMediaItem
                        item={body}
                        sizes="72px"
                        className="size-14 xl:size-12 2xl:size-14"
                      />
                    </span>
                    <span className="mt-1.5 text-body-small leading-tight text-body-inverse xl:text-label-small xl:font-normal 2xl:text-body-small">
                      {body.role}
                    </span>
                  </li>
                ))}
              </ul>
              {/* Zero width on laptops so the note never widens the logo column. */}
              <p className="mt-4 text-center text-body-small text-body-inverse lg:w-0 lg:min-w-full xl:text-label-small xl:font-normal 2xl:text-body-small">
                Committed to professional ethics, applicable regulatory requirements and recognised
                industry standards.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-footer-links lg:justify-between lg:gap-x-8 xl:gap-x-5 2xl:gap-x-10">
            {footerNavigation.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <FooterLinkGroup group={group} />
                {/* Laptop and up: sub-groups sit under their parent column. */}
                {group.subgroups?.map((subgroup) => (
                  <div key={subgroup.title} className="mt-8 hidden lg:block">
                    <FooterLinkGroup group={subgroup} />
                  </div>
                ))}
              </nav>
            ))}

            {/* Phones and tablets: sub-groups get their own full-width row, so a short
                left column never leaves a gap beside them. */}
            {footerNavigation.flatMap((group) =>
              (group.subgroups ?? []).map((subgroup) => (
                <nav
                  key={subgroup.title}
                  aria-label={subgroup.title}
                  className="col-span-2 lg:hidden"
                >
                  <FooterLinkGroup group={subgroup} />
                </nav>
              )),
            )}

            <div className="col-span-2 lg:col-span-1">
              <h2 className="text-title-large font-medium text-heading-inverse">Contact</h2>
              <address className="mt-4 space-y-3 not-italic">
                <div>
                  <Mail aria-hidden="true" className="size-5" />
                  <ul className="mt-1 space-y-0.5">
                    {footerEmails.map((email) => (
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
                  <span className="flex flex-wrap gap-x-2 text-body-medium xl:flex-nowrap xl:whitespace-nowrap">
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
                  {/* One line on laptops and up. */}
                  <span className="xl:whitespace-nowrap">
                    {contactDetails.address.lines.join(' ')}
                  </span>
                </p>
              </address>
              <SocialLinks tone="inverse" className="mt-4 lg:gap-1 xl:flex-nowrap xl:gap-3" />
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border-inverse/40 pt-4 text-center">
          <p className="text-body-large">
            © {currentYear} {siteConfig.name} (RC: {siteConfig.rcNumber}). All rights reserved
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
              <li>
                <CookieSettings className={linkClassName} />
              </li>
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
