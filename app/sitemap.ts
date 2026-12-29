import type { MetadataRoute } from 'next';

import { insights } from '@/lib/insights';
import { canonicalUrl } from '@/lib/metadata';
import { products } from '@/lib/products';
import { navigation } from '@/lib/site';
import { projects } from '@/lib/portfolio';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...navigation.map((item) => item.href),
    '/privacy',
    '/data-protection',
    '/insights',
    '/site/terms-of-service',
    '/blog',
    '/blog/view',
    ...products.map((product) => `/products/${product.slug}`),
    ...projects.map((project) => `/projects/${project.slug}`),
    ...insights.map((insight) => `/insights/${insight.slug}`),
  ];

  return paths.map((path) => ({ url: canonicalUrl(path) }));
}
