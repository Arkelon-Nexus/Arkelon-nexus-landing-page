import type { MetadataRoute } from 'next';

import { industryHref, productCategoryHref, routes } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { industries } from '@/content/industries';
import { productCategories } from '@/content/products';
import { getPublishedSlugs } from '@/lib/blog/queries';

function absolute(path: string): string {
  return path === '/' ? siteConfig.url : `${siteConfig.url}${path}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = [
    ...Object.values(routes),
    ...productCategories.map((category) => productCategoryHref(category.slug)),
    ...industries.map((industry) => industryHref(industry.slug)),
  ];
  const posts = await getPublishedSlugs();

  return [
    ...staticPaths.map((path) => ({
      url: absolute(path),
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1 : 0.8,
    })),
    ...posts.map((post) => ({
      url: absolute(`/blog/${post.slug}`),
      lastModified: post.updatedAt,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ];
}
