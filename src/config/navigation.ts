import { services } from '@/content/services';
import type { NavLink, NavLinkGroup } from '@/types/navigation';

export const routes = {
  home: '/',
  about: '/about',
  services: '/services',
  products: '/products',
  projects: '/projects',
  contact: '/contact',
  blog: '/blog',
  talkToSales: '/talk-to-sales',
} as const;

/** Talk To Sales, pre-filled for a product (from product cards). */
/** Product detail page (only for products with a spec sheet). */
export function productHref(categorySlug: string, productSlug: string): string {
  return `${routes.products}/${categorySlug}/${productSlug}`;
}

export function productInquiryHref(categorySlug: string, productName: string): string {
  const query = new URLSearchParams({ category: categorySlug, product: productName });
  return `${routes.talkToSales}?${query.toString()}`;
}

export function productCategoryHref(categorySlug: string): string {
  return `${routes.products}/${categorySlug}`;
}

export function serviceHref(serviceSlug: string): string {
  return `${routes.services}#${serviceSlug}`;
}

export const mainNavigation: readonly NavLink[] = [
  { label: 'Home', href: routes.home },
  { label: 'About Us', href: routes.about },
  { label: 'Our Services', href: routes.services },
  { label: 'Products/Equipment', href: routes.products },
  { label: 'Projects', href: routes.projects },
  { label: 'Blog', href: routes.blog },
  { label: 'Contact Us', href: routes.contact },
];

/** Footer link columns, as in the design ("Features" and "Services"). */
export const footerNavigation: readonly NavLinkGroup[] = [
  {
    title: 'Features',
    links: [
      { label: 'Home', href: routes.home },
      { label: 'About Us', href: routes.about },
      { label: 'Our Services', href: routes.services },
      { label: 'Products/ Equipment', href: routes.products },
      { label: 'Blogs & News', href: routes.blog },
    ],
  },
  {
    title: 'Services',
    links: services.map((service) => ({ label: service.title, href: serviceHref(service.slug) })),
  },
];
