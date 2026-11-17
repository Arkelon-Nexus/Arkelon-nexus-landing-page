import type { Product, ProductCategory } from '@/types/content';

/**
 * Product catalogue. Each product is defined exactly once; categories reference
 * products by slug, because several items (e.g. SV100, N1) appear in more than one
 * category. Lookups go through a Map built once at module load (O(1) per slug).
 */
const productList: readonly Product[] = [
  // Geospatial
  {
    slug: 'horus-gnss-receiver',
    name: 'Horus Visual & Laser GNSS Receiver',
    tagline: 'Redefining Measurement With Vision',
  },
  {
    slug: 'orion-one-gnss-receiver',
    name: 'Orion ONE GNSS Receiver',
    tagline: 'Visual, Laser, IMU Never Just Surveying',
  },
  {
    slug: 'orion-one-laser-gnss-receiver',
    name: 'Orion ONE Laser GNSS Receiver',
    tagline: 'Visual, Laser, IMU - Never Just Surveying',
  },
  {
    slug: 'orion-one-ar-gnss-receiver',
    name: 'Orion ONE AR GNSS Receiver',
    tagline: 'Starlight-Grade Camera, Immersive AR Stakeout',
  },
  { slug: 'x1-gnss-receiver', name: 'X1 GNSS Receiver', tagline: 'Smaller, But More Versatile' },
  {
    slug: 'x1-pro-gnss-receiver',
    name: 'X1 Pro GNSS Receiver',
    tagline: 'Larger HD Color Screen, One RTK For All Your Needs',
  },
  {
    slug: 'x1-lite-gnss-receiver',
    name: 'X1 Lite GNSS Receiver',
    tagline: 'A Cost-effective Choice For Professional Surveying',
  },
  {
    slug: 'xbase-gnss-receiver',
    name: 'Xbase GNSS Receiver',
    tagline: 'Built for Distance, Built for Base',
  },
  { slug: 'z1-gnss-receiver', name: 'Z1 GNSS Receiver', tagline: 'Accurate in Your Palm' },
  {
    slug: 'z1-lite-gnss-receiver',
    name: 'Z1 Lite GNSS Receiver',
    tagline: 'Palm-Sized & Entry-Level RTK',
  },
  {
    slug: 'y1-gnss-receiver',
    name: 'Y1 GNSS Receiver',
    tagline: 'Powerful, Versatile, Compact, Cost-effective',
  },
  {
    slug: 'p2-plus-gnss-receiver',
    name: 'P2 Plus GNSS Receiver',
    tagline: 'Light & Wearable For GIS & Surveying',
  },
  {
    slug: 'p2-gnss-receiver',
    name: 'P2 GNSS Receiver',
    tagline: 'Accurate, Alert, Wearable: Elevating Construction Safety',
  },
  {
    slug: 'sfaira-one-plus-gnss-receiver',
    name: 'Sfaira ONE Plus GNSS Receiver',
    tagline: 'Easy Surveying, Precise Positioning Upgraded 60° Tilt IMU',
  },
  {
    slug: 'sfaira-one-gnss-receiver',
    name: 'Sfaira ONE GNSS Receiver',
    tagline: 'An Entry-Level Network RTK Rover With Professional Performance',
  },
  {
    slug: 'n1-gnss-receiver',
    name: 'N1 GNSS Receiver',
    tagline: 'Reliable & Expert Reference Station',
  },
  {
    slug: 'sv100-gnss-receiver',
    name: 'SV100 GNSS Receiver',
    tagline: 'For Your Reference Stations/Portable Base',
  },
  {
    slug: 'sv100-dual-gnss-receiver',
    name: 'SV100 Dual GNSS Receiver',
    tagline: 'Designed For Vehicle Navigation & Machine Guidance',
  },
  {
    slug: 'fog100-gnss-ins-receiver',
    name: 'FOG100 GNSS+INS Receiver',
    tagline: 'GNSS Inertial Navigation, No Fear of Signal Outages',
  },
  {
    slug: 'sv100-ins-d-gnss-receiver',
    name: 'SV100 INS-D GNSS Receiver',
    tagline: 'Dual GNSS+INS, Stay Precise When Signals Loss',
  },

  // Monitoring & Infrastructure
  {
    slug: 'singularcaster-ntrip-caster-platform',
    name: 'SingularCaster Ntrip Caster Platform',
    tagline: 'Smart Management of Your CORS Network',
  },
  {
    slug: 'mr5000-monitoring-radar',
    name: 'MR5000 Monitoring Radar',
    tagline: '360° Slope Stability Monitoring, Down to the Millimeter',
  },

  // Optical Instruments
  {
    slug: 'stsa9-android-total-station',
    name: 'STSA9 Android Total Station',
    tagline: 'Smart Precision, Boundless Efficiency',
  },
  {
    slug: 'sts1-total-station',
    name: 'STS1 Total Station',
    tagline: 'Accuracy Without Compromise',
  },
  {
    slug: 'ts1000-total-station',
    name: 'TS1000 Total Station',
    tagline: 'Brand New Experience With Surveying Software',
  },
  {
    slug: 'sts2-total-station',
    name: 'STS2 Total Station',
    tagline: 'Built for Accuracy, Ready for the Field',
  },
  {
    slug: 'set1-electronic-theodolite',
    name: 'SET1 Electronic Theodolite',
    tagline: 'Accurate Angles, Rugged Reliability',
  },
  {
    slug: 'dl07-digital-level',
    name: 'DL07 Digital Level',
    tagline: 'Precision & Productivity Combined',
  },
  {
    slug: 'dl15-digital-level',
    name: 'DL15 Digital Level',
    tagline: 'Essential Accuracy for Everyday Work',
  },
  {
    slug: 'al15-automatic-level',
    name: 'AL15 Automatic Level',
    tagline: 'Essential Accuracy, Built for the Field',
  },

  // Agriculture
  {
    slug: 'sagro200-auto-steering-system',
    name: 'SAgro200 Auto-Steering System',
    tagline: 'Smart Antenna Design, Simplify Your Farming',
  },
  {
    slug: 'sagro180-auto-steering-system',
    name: 'SAgro180 Auto-Steering System',
    tagline: 'Smart Auto-Steering, Minimal Setup, Maximum Efficiency',
  },
  {
    slug: 'sagro150-auto-steering-system',
    name: 'SAgro150 Auto-Steering System',
    tagline: 'Get Started Easily, Free Your Hands',
  },
  {
    slug: 'sagro100-auto-steering-system',
    name: 'SAgro100 Auto-Steering System',
    tagline: 'Higher Efficiency, Higher Productivity',
  },
  {
    slug: 'sl100-gnss-land-leveling-system',
    name: 'SL100 GNSS Land Leveling System',
    tagline: '24/7 All-Weather Operation, Higher Efficiency',
  },
  {
    slug: 'sagro10-gnss-guidance-system',
    name: 'SAgro10 GNSS Guidance System',
    tagline: 'More Precise, More Productive',
  },
  {
    slug: 'smart-base-station',
    name: 'Smart Base Station',
    tagline: 'Auto-Start, Auto-Match — Accuracy Without Effort',
  },
  {
    slug: 's300-gnss-receiver',
    name: 'S300 GNSS Receiver',
    tagline: 'Precise in Positioning, Powerful in Performance',
  },
  {
    slug: 's200-gnss-receiver',
    name: 'S200 GNSS Receiver',
    tagline: 'For Your Centimeter Vehicle Navigation',
  },
  {
    slug: 'sem2-electric-motor',
    name: 'SEM2 Electric Motor',
    tagline: 'Smaller, Lighter For Your Autosteer Vehicles',
  },
  {
    slug: 'd1-d-external-datalink',
    name: 'D1-D External Datalink',
    tagline: 'High Compatibility, Cost Saving',
  },
  {
    slug: 'd1-l-external-datalink',
    name: 'D1-L External Datalink',
    tagline: 'For Your Long Range Data Receiving',
  },
  {
    slug: 's20-gnss-receiver',
    name: 'S20 GNSS Receiver',
    tagline: 'Accurate Navigation, Precise Farming',
  },

  // Tablet & Controller
  {
    slug: 't8-pro-gnss-tablet',
    name: 'T8 Pro GNSS Tablet',
    tagline: 'Portable & Accurate for GIS and Surveying',
  },
  {
    slug: 'ht6-handheld-terminal',
    name: 'HT6 Handheld Terminal',
    tagline: 'Smart Precision in the Palm of your Hand',
  },
  {
    slug: 'th10-tablet',
    name: 'TH10 Tablet',
    tagline: 'Smarter Tablet for Efficient Fieldwork',
  },
  {
    slug: 'sc260-data-collector',
    name: 'SC260 Data Collector',
    tagline: 'Power, Precision, Persistence- Redefines Field Efficiency',
  },
  {
    slug: 'sc200-data-collector',
    name: 'SC200 Data Collector',
    tagline: 'Empower Field work with Efficiency and Durability',
  },
  {
    slug: 'sc300-data-collector',
    name: 'SC300 Data Collector',
    tagline: 'Your trusty Companion for Every Task',
  },
  { slug: 't8-tablet', name: 'T8 Tablet', tagline: 'Clear and smooth Field Experience' },

  // Laser Scanners
  {
    slug: 'h1-handheld-3d-laser-scanner',
    name: 'H1 Handheld 3D Laser Scanner',
    tagline: 'Capture Reality, Define Precision',
  },
  {
    slug: 'h2-handheld-3d-laser-scanner',
    name: 'H2 Hand held 3D Laser Scanner',
    tagline: 'From Vivid color to precise Coordinates',
  },
];

/** Categories in products-hub order. */
export const productCategories: readonly ProductCategory[] = [
  {
    slug: 'geospatial',
    title: 'Geospatial',
    heading: 'Geospatial',
    featuredProductSlug: 'horus-gnss-receiver',
    productSlugs: [
      'orion-one-gnss-receiver',
      'orion-one-laser-gnss-receiver',
      'orion-one-ar-gnss-receiver',
      'x1-gnss-receiver',
      'x1-pro-gnss-receiver',
      'x1-lite-gnss-receiver',
      'xbase-gnss-receiver',
      'z1-gnss-receiver',
      'z1-lite-gnss-receiver',
      'y1-gnss-receiver',
      'p2-plus-gnss-receiver',
      'p2-gnss-receiver',
      'sfaira-one-plus-gnss-receiver',
      'sfaira-one-gnss-receiver',
      'n1-gnss-receiver',
      'sv100-gnss-receiver',
      'sv100-dual-gnss-receiver',
      'fog100-gnss-ins-receiver',
      'sv100-ins-d-gnss-receiver',
    ],
  },
  {
    slug: 'monitoring-and-infrastructure',
    title: 'Monitoring & Infrastructure',
    heading: 'Monitoring & Infrastructure',
    featuredProductSlug: 'n1-gnss-receiver',
    productSlugs: [
      'sv100-gnss-receiver',
      'singularcaster-ntrip-caster-platform',
      'mr5000-monitoring-radar',
    ],
  },
  {
    slug: 'optical-instruments',
    title: 'Optical Instrument',
    heading: 'Optical Instruments',
    productSlugs: [
      'stsa9-android-total-station',
      'sts1-total-station',
      'ts1000-total-station',
      'sts2-total-station',
      'set1-electronic-theodolite',
      'dl07-digital-level',
      'dl15-digital-level',
      'al15-automatic-level',
    ],
  },
  {
    slug: 'agriculture',
    title: 'Agriculture',
    heading: 'Precision Agriculture',
    featuredProductSlug: 'sagro200-auto-steering-system',
    productSlugs: [
      'sv100-gnss-receiver',
      'sagro180-auto-steering-system',
      'sagro150-auto-steering-system',
      'sagro100-auto-steering-system',
      'sl100-gnss-land-leveling-system',
      'sagro10-gnss-guidance-system',
      'smart-base-station',
      's300-gnss-receiver',
      's200-gnss-receiver',
      'sem2-electric-motor',
      'd1-d-external-datalink',
      'd1-l-external-datalink',
      's20-gnss-receiver',
    ],
  },
  {
    slug: 'tablets-and-controllers',
    title: 'Tablet & Controller',
    heading: 'Tablet & Controller',
    productSlugs: [
      't8-pro-gnss-tablet',
      'ht6-handheld-terminal',
      'th10-tablet',
      'sc260-data-collector',
      'sc200-data-collector',
      'sc300-data-collector',
      't8-tablet',
    ],
  },
  {
    slug: 'laser-scanners',
    title: 'Laser Scanners',
    heading: 'Laser Scanners',
    productSlugs: ['h1-handheld-3d-laser-scanner', 'h2-handheld-3d-laser-scanner'],
  },
];

function indexBySlug<T extends { slug: string }>(
  items: readonly T[],
  label: string,
): Map<string, T> {
  const index = new Map<string, T>();
  for (const item of items) {
    if (index.has(item.slug)) throw new Error(`Duplicate ${label} slug: "${item.slug}"`);
    index.set(item.slug, item);
  }
  return index;
}

const productsBySlug = indexBySlug(productList, 'product');
const categoriesBySlug = indexBySlug(productCategories, 'product category');

function requireProduct(slug: string): Product {
  const product = productsBySlug.get(slug);
  if (!product) throw new Error(`Unknown product slug: "${slug}"`);
  return product;
}

export function getProductCategory(slug: string): ProductCategory | undefined {
  return categoriesBySlug.get(slug);
}

export function getCategoryProducts(category: ProductCategory): Product[] {
  return category.productSlugs.map(requireProduct);
}

export function getFeaturedProduct(category: ProductCategory): Product | undefined {
  return category.featuredProductSlug ? requireProduct(category.featuredProductSlug) : undefined;
}

// Fail the build, not the visitor: every category reference must resolve.
for (const category of productCategories) {
  getCategoryProducts(category);
  getFeaturedProduct(category);
}
