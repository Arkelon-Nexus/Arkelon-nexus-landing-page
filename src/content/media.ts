import type { Product, ProductCategory, Service, TeamMember } from '@/types/content';
import type { ImageAsset } from '@/types/media';

/**
 * Every image slot in the design, in one place. Paths are extension-less: drop a
 * file with that name (any of .avif/.webp/.png/.jpg/.jpeg/.svg) into /public and
 * it replaces the placeholder automatically. See README → "Asset manifest".
 */

export const brandMedia = {
  logo: { src: '/logos/arkelon-nexus-logo', alt: 'Arkelon Nexus Limited' },
  /** Compass mark alone (cropped from the logo), shown beside the text name in the header. */
  mark: { src: '/logos/arkelon-nexus-mark', alt: '' },
  /** White-on-blue footer logo; its background is the footer blue (#1638a7). */
  footerLogo: { src: '/logos/arkelon-nexus-footer', alt: 'Arkelon Nexus Limited' },
} satisfies Record<string, ImageAsset>;

/** Page hero backgrounds. Decorative (the page title carries the meaning). */
export const heroMedia = {
  about: { src: '/images/hero/about', alt: 'Arkelon Nexus team meeting around a table' },
  services: {
    src: '/images/hero/services',
    alt: 'Collage of surveying, GIS, precision agriculture and hydrographic survey work',
  },
  products: {
    src: '/images/hero/products',
    alt: 'GNSS receivers, a total station, a field tablet and a laser scanner set up by a river',
  },
  projects: {
    src: '/images/hero/projects',
    alt: 'Survey team on a riverbank with a total station while a boat runs a bathymetric survey',
  },
  contact: {
    src: '/images/hero/contact',
    alt: 'Arkelon Nexus consultant advising a client in an office lined with survey equipment',
  },
  blog: {
    src: '/images/hero/blog',
    alt: 'Two colleagues reading geospatial articles on a laptop and in a printed review',
  },
} satisfies Record<string, ImageAsset>;

/**
 * Home hero slideshow. The headline and strapline are part of each artwork, so the
 * alt text carries them word for word.
 */
export const homeHeroSlides = [
  {
    src: '/images/hero/slides/precision-without-limits',
    alt: 'Precision Without Limits. Reliable surveying, mapping and spatial intelligence for confident decisions.',
  },
  {
    src: '/images/hero/slides/built-on-surveying-heritage',
    alt: 'Built on Surveying Heritage. Honouring proven field craft as we advance into a smarter geospatial future.',
  },
  {
    src: '/images/hero/slides/from-tradition-to-transformation',
    alt: 'From Tradition to Transformation. Where surveying heritage meets today’s geospatial technology and tomorrow’s possibilities.',
  },
  {
    src: '/images/hero/slides/innovation-that-works-in-the-field',
    alt: 'Innovation That Works in the Field. Advanced technologies that improve productivity, accuracy and project outcomes.',
  },
  {
    src: '/images/hero/slides/your-trusted-geospatial-partner',
    alt: 'Your Trusted Geospatial Partner. Professional services, technology solutions and support for projects across Nigeria.',
  },
] as const satisfies readonly ImageAsset[];

/** Home "Industries We Serve" cards; the headline and tagline are part of each artwork. */
export const industries = [
  {
    src: '/images/industries/land-development-and-real-estate-cadastral',
    alt: 'Land Development & Real Estate (Cadastral): building spaces, creating value',
  },
  {
    src: '/images/industries/infrastructure-and-construction',
    alt: 'Infrastructure & Construction: precision geospatial solutions for sustainable development',
  },
  {
    src: '/images/industries/water-marine-coasts-and-ports',
    alt: 'Water, Marine, Coasts & Ports: mapping our waters and coastlines',
  },
  {
    src: '/images/industries/oil-gas-and-energy',
    alt: 'Oil, Gas & Energy: powering a sustainable future',
  },
  {
    src: '/images/industries/agriculture-and-agribusiness',
    alt: 'Agriculture & Agribusiness: cultivating growth, feeding the future',
  },
  {
    src: '/images/industries/government-institutions-and-utilities',
    alt: 'Government, Institutions & Utilities: serving public needs with precision',
  },
] as const satisfies readonly ImageAsset[];

export const sectionMedia = {
  homeLogoCard: {
    src: '/images/sections/home-logo-card',
    alt: 'Arkelon Nexus Limited: surveyors, engineers, consultants',
  },
  workShowcase: {
    src: '/images/sections/who-we-are-at-work',
    alt: 'Who we are at work: Arkelon Nexus teams on hydrographic surveys, bathymetric operations, GNSS control, engineering surveys and field data acquisition',
  },
  aboutPoster: {
    src: '/images/sections/about-leadership-poster',
    alt: 'Arkelon Nexus Limited poster: Professionalism you can trust. Leadership that delivers.',
  },
} satisfies Record<string, ImageAsset>;

export interface LinkedMedia {
  slug: string;
  image: ImageAsset;
  /** Destination supplied by the client; rendered as a plain image until set. */
  href?: string;
}

export const insights: readonly LinkedMedia[] = [
  {
    slug: 'auto-steering-fix-fast',
    image: {
      src: '/images/insights/auto-steering-fix-fast',
      alt: 'SingularXYZ auto-steering flyer: Fix Fast. Measure Precise. Build Better.',
    },
  },
  {
    slug: 'gnss-end-your-week-right',
    image: {
      src: '/images/insights/gnss-end-your-week-right',
      alt: 'SingularXYZ GNSS receiver flyer: End Your Week Right',
    },
  },
  {
    slug: 'sl100-land-leveling',
    image: {
      src: '/images/insights/sl100-land-leveling',
      alt: 'SingularXYZ SL100 GNSS land leveling system flyer',
    },
  },
];

export const partners: readonly LinkedMedia[] = [
  { slug: 'singularxyz', image: { src: '/logos/partners/singularxyz', alt: 'SingularXYZ' } },
];

/** Professional bodies the company belongs to (shown as badges in the footer). */
export const memberships: readonly (LinkedMedia & { role: string })[] = [
  {
    slug: 'nis',
    role: 'Professional Institution',
    image: { src: '/logos/partners/nis', alt: 'Nigerian Institution of Surveyors' },
  },
  {
    slug: 'appsn',
    role: 'Professional Association',
    image: {
      src: '/logos/partners/appsn',
      alt: 'Association of Private Practicing Surveyors of Nigeria',
    },
  },
  {
    slug: 'surcon',
    role: 'Statutory Regulator',
    image: { src: '/logos/partners/surcon', alt: 'Surveyors Council of Nigeria' },
  },
];

// Convention-based slots for collections: the file name is the item's slug.

export function serviceImage(service: Service): ImageAsset {
  return { src: `/images/services/${service.slug}`, alt: service.imageAlt };
}

export function productImage(product: Product): ImageAsset {
  return { src: `/images/products/${product.slug}`, alt: product.name };
}

export function productHeroImage(product: Product): ImageAsset {
  return { src: `/images/products/heroes/${product.slug}`, alt: product.name };
}

/**
 * Optional hero photo for one category page. Drop a file at this path to use it;
 * until then the page reuses the Products hub hero.
 */
export function productCategoryHeroImage(category: ProductCategory): ImageAsset {
  return {
    src: `/images/hero/categories/${category.slug}`,
    alt: `${category.heading} equipment in the field`,
  };
}

export function productCategoryImage(category: ProductCategory): ImageAsset {
  return { src: `/images/products/categories/${category.slug}`, alt: category.title };
}

export function teamMemberImage(member: TeamMember): ImageAsset {
  return { src: `/images/team/${member.slug}`, alt: `Portrait of ${member.name}` };
}

export function socialIcon(platform: string, label: string): ImageAsset {
  return { src: `/icons/social/${platform}`, alt: label };
}
