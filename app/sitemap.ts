import type { MetadataRoute } from 'next';
import { NOINDEX, canonical, pages } from '@/lib/seo';
import { blogCards, postMeta } from '@/lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(pages).filter((p) => !NOINDEX.includes(p)).map((p) => ({
    url: canonical(p),
    ...(p.startsWith('/blog/') && { lastModified: postMeta(p.slice(6)).date }),
    ...(p === '/blog' && { lastModified: blogCards()[0].date }),
    changeFrequency: p === '/blog' ? 'weekly' as const : 'monthly' as const,
    priority: p === '/' ? 1 : p.startsWith('/websites/') ? 0.6 : p.startsWith('/blog/') ? 0.7 : ['/privacy-policy', '/terms'].includes(p) ? 0.3 : 0.9,
  }));
}
