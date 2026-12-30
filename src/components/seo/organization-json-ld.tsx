import { contactDetails, socialLinks } from '@/config/contact';
import { siteConfig } from '@/config/site';

/**
 * Schema.org structured data for the company (Organization + WebSite), rendered once
 * in the public-site layout so search engines can show the name, logo, contact
 * details and social profiles. `<` is escaped so the JSON can never close the tag.
 */
export function OrganizationJsonLd() {
  const organizationId = `${siteConfig.url}/#organization`;
  const telephone = contactDetails.phones[0]?.e164;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: siteConfig.name,
        legalName: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}/logos/arkelon-nexus-logo.png`,
        image: `${siteConfig.url}${siteConfig.shareImage.src}`,
        description: siteConfig.description,
        slogan: siteConfig.tagline,
        foundingDate: '2023-07-20',
        identifier: {
          '@type': 'PropertyValue',
          propertyID: 'RC Number (Corporate Affairs Commission, Nigeria)',
          value: siteConfig.rcNumber,
        },
        email: contactDetails.email,
        telephone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: '3 Olorunisola Street, Alade Bus Stop, Allen',
          addressLocality: 'Ikeja',
          addressRegion: 'Lagos State',
          addressCountry: 'NG',
        },
        areaServed: { '@type': 'Country', name: 'Nigeria' },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'customer service',
            email: contactDetails.email,
            telephone,
            areaServed: 'NG',
            availableLanguage: 'English',
          },
          {
            '@type': 'ContactPoint',
            contactType: 'sales',
            email: contactDetails.salesEmail,
            areaServed: 'NG',
            availableLanguage: 'English',
          },
        ],
        sameAs: socialLinks
          .filter((link) => link.platform !== 'whatsapp' && link.href)
          .map((link) => link.href),
      },
      {
        '@type': 'WebSite',
        '@id': `${siteConfig.url}/#website`,
        name: siteConfig.name,
        url: siteConfig.url,
        publisher: { '@id': organizationId },
        inLanguage: 'en-NG',
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
    />
  );
}
