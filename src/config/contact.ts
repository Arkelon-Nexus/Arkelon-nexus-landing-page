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
  email: 'arkelon.nexus@gmail.com',
  phones: [
    { display: '+234 811 555 5132', e164: '+2348115555132' },
    { display: '+234 814 248 3478', e164: '+2348142483478' },
  ] satisfies readonly PhoneNumber[],
  address: {
    lines: ['No. 6 Olorunisola Street,', 'Alade Bus Stop, Allen,', 'Ikeja, Lagos State, Nigeria.'],
    /** Query passed to the embedded map. */
    mapQuery: '6 Olorunisola Street, Allen, Ikeja, Lagos, Nigeria',
  },
  workingHours: 'Mon - Fri: 8AM - 5PM',
} as const;

export const socialLinks: readonly SocialLink[] = [
  { platform: 'facebook', label: 'Facebook' },
  { platform: 'instagram', label: 'Instagram' },
  { platform: 'whatsapp', label: 'WhatsApp' },
  { platform: 'linkedin', label: 'LinkedIn' },
  { platform: 'x', label: 'X' },
];
