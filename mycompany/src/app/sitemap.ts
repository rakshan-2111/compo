import type { MetadataRoute } from 'next';
import { siteConfig } from '@/data/site';
import { getAllWorkEntries } from '@/lib/mdx';
import { productsData } from '@/data/products';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/$/, '');

  const staticRoutes = [
    '',
    '/work',
    '/services',
    '/products',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const workRoutes = getAllWorkEntries().map((entry) => ({
    url: `${baseUrl}/work/${entry.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: entry.slug === 'sunshine-info' ? 0.9 : 0.75,
  }));

  const productRoutes = productsData.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...workRoutes, ...productRoutes];
}
