export interface PhoneNumber {
  display: string;
  /** E.164 form for `tel:` links. */
  e164: string;
}

export type SocialPlatform = 'facebook' | 'instagram' | 'whatsapp' | 'linkedin' | 'x';

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  /** Left undefined until the client supplies the URL; links without one are not rendered. */
  href?: string;
}

export const contactDetails = {
  /** General enquiries; the contact form sends here. */
  email: 'info@arkelonnexus.com',
  /** Product inquiries (Talk To Sales form). */
  salesEmail: 'sales@arkelonnexus.com',
  /** Project and survey requests (contact form "Project or survey request"). */
  projectsEmail: 'projects@arkelonnexus.com',
  /** Every published address, in design order. */
  emails: [
    'info@arkelonnexus.com',
    'sales@arkelonnexus.com',
    'projects@arkelonnexus.com',
    'arkelon.nexusltd@gmail.com',
  ],
  phones: [
    { display: '+234 811 555 5132', e164: '+2348115555132' },
    { display: '+234 814 248 3478', e164: '+2348142483478' },
  ] satisfies readonly PhoneNumber[],
  /** Short location for the header top bar. */
  city: 'Lagos, Nigeria',
  address: {
    lines: ['No. 3 Olorunisola Street,', 'Alade Bus Stop, Allen,', 'Ikeja, Lagos State, Nigeria.'],
    /** Compact wording for the narrow Contact Info card (3 short lines, as designed). */
    cardLines: ['No. 3 Olorunisola Street,', 'Alade B/Stop, Allen,', 'Ikeja, Lagos State.'],
    /**
     * Query for the embedded map and "Open in Google Maps". Google does not list
     * Olorunisola Street, so the street address shows no pin; the bus stop the address
     * names does. Replace with "lat,lng" once the office's exact coordinates are known.
     */
    mapQuery: 'Alade Bus Stop, Allen Avenue, Ikeja, Lagos, Nigeria',
  },
  workingHours: 'Mon - Fri: 8AM - 5PM (WAT)',
} as const;

export const socialLinks: readonly SocialLink[] = [
  {
    platform: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61551208957514',
  },
  { platform: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/arkelon_nexus/' },
  { platform: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/2348142483478' },
  {
    platform: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/arkelon-nexus-limited/',
  },
  { platform: 'x', label: 'X', href: 'https://x.com/arkelon_nexus' },
];
