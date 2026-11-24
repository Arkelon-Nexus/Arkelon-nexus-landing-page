import type { Product, ProductCategory, Service, TeamMember } from '@/types/content';
import type { ImageAsset } from '@/types/media';

/**
 * Every image slot in the design, in one place. Paths are extension-less: drop a
 * file with that name (any of .avif/.webp/.png/.jpg/.jpeg/.svg) into /public and
 * it replaces the placeholder automatically. See README → "Asset manifest".
 */

export const brandMedia = {
  logo: { src: '/logos/arkelon-nexus-logo', alt: 'Arkelon Nexus Limited' },
} satisfies Record<string, ImageAsset>;

/** Page hero backgrounds. Decorative (the page title carries the meaning). */
export const heroMedia = {
  home: {
    src: '/images/hero/home',
    alt: 'Surveyor in a hard hat sighting through a total station',
  },
  about: { src: '/images/hero/about', alt: 'Surveyor operating a survey instrument' },
  services: { src: '/images/hero/services', alt: 'Total station overlooking a city waterfront' },
  products: { src: '/images/hero/products', alt: 'Surveyor taking a GNSS reading by a stream' },
  projects: { src: '/images/hero/projects', alt: 'Arkelon Nexus field team aboard a survey boat' },
  contact: { src: '/images/hero/contact', alt: 'Business handshake' },
  blog: {
    src: '/images/hero/blog',
    alt: 'Surveyor sighting through a total station on a construction site',
  },
} satisfies Record<string, ImageAsset>;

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
  {
    slug: 'nis',
    image: { src: '/logos/partners/nis', alt: 'Nigerian Institution of Surveyors' },
  },
  {
    slug: 'appsn',
    image: {
      src: '/logos/partners/appsn',
      alt: 'Association of Private Practicing Surveyors of Nigeria',
    },
  },
  {
    slug: 'surcon',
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

export function productCategoryImage(category: ProductCategory): ImageAsset {
  return { src: `/images/products/categories/${category.slug}`, alt: category.title };
}

export function teamMemberImage(member: TeamMember): ImageAsset {
  return { src: `/images/team/${member.slug}`, alt: `Portrait of ${member.name}` };
}

export function socialIcon(platform: string, label: string): ImageAsset {
  return { src: `/icons/social/${platform}`, alt: label };
}
