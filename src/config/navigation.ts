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
  projectEnquiry: '/project-enquiry',
  privacy: '/privacy-policy',
  cookies: '/cookie-policy',
  terms: '/terms-of-use',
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

/** Industry landing page under Our Services. */
export function industryHref(industrySlug: string): string {
  return `${routes.services}/industries/${industrySlug}`;
}

/** Project Enquiry form with the industry's sector preselected. */
export function projectEnquirySectorHref(industrySlug: string): string {
  return `${routes.projectEnquiry}?sector=${industrySlug}`;
}

export const mainNavigation: readonly NavLink[] = [
  { label: 'Home', href: routes.home },
  { label: 'About Us', href: routes.about },
  { label: 'Our Services', href: routes.services },
  { label: 'Products & Equipment', href: routes.products },
  { label: 'Projects', href: routes.projects },
  { label: 'News & Insights', href: routes.blog },
  { label: 'Contact Us', href: routes.contact, icon: 'phone' },
];

/** Downloadable corporate documents (PDFs in public/documents/); a link shows only once its file exists. */
export const corporateDocuments = {
  brochure: '/documents/arkelon-nexus-corporate-brochure.pdf',
  companyProfile: '/documents/arkelon-nexus-company-profile.pdf',
} as const;

/** Contact form with a subject preselected (e.g. "Request a demo"). */
export function contactTopicHref(topic: string): string {
  return `${routes.contact}?topic=${topic}#contact-form`;
}

/** Footer link columns: "Quick Links" and "Business Enquiries" (with Corporate Resources below it). */
export const footerNavigation: readonly NavLinkGroup[] = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', href: routes.home },
      { label: 'About Us', href: routes.about },
      { label: 'Our Services', href: routes.services },
      { label: 'Products & Equipment', href: routes.products },
      { label: 'Projects', href: routes.projects },
      { label: 'News & Insights', href: routes.blog },
      { label: 'Contact Us', href: routes.contact },
    ],
  },
  {
    title: 'Business Enquiries',
    links: [
      // Project quotations go to the project enquiry form (projects@); pricing stays with sales.
      { label: 'Request a Quotation', href: routes.projectEnquiry },
      { label: 'Request Equipment Pricing', href: routes.talkToSales },
      { label: 'Technical Support', href: contactTopicHref('support') },
      { label: 'Partnership Opportunities', href: contactTopicHref('partnership') },
      { label: 'Request a Demo', href: contactTopicHref('demo') },
    ],
    subgroups: [
      {
        title: 'Corporate Resources',
        links: [
          { label: 'Company Brochure', href: corporateDocuments.brochure, download: true },
          {
            label: 'Company Profile & Capability Statement',
            href: corporateDocuments.companyProfile,
            download: true,
          },
        ],
      },
    ],
  },
];

/** Links under the footer copyright line. */
export const legalNavigation: readonly NavLink[] = [
  { label: 'Privacy Policy', href: routes.privacy },
  { label: 'Terms of Use', href: routes.terms },
  { label: 'Cookies Policy', href: routes.cookies },
];
