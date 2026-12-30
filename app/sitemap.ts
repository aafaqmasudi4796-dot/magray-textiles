import type { MetadataRoute } from 'next';
import { allFabrics } from './lib/catalog';
import { absoluteUrl } from './lib/siteConfig';

export default function sitemap(): MetadataRoute.Sitemap {
    const staticPages: MetadataRoute.Sitemap = [
        { url: absoluteUrl('/'), changeFrequency: 'weekly', priority: 1.0 },
        { url: absoluteUrl('/products'), changeFrequency: 'weekly', priority: 0.9 },
        { url: absoluteUrl('/about'), changeFrequency: 'monthly', priority: 0.7 },
        { url: absoluteUrl('/contact'), changeFrequency: 'monthly', priority: 0.8 },
        { url: absoluteUrl('/practical-lab'), changeFrequency: 'monthly', priority: 0.8 },
    ];

    const productPages: MetadataRoute.Sitemap = allFabrics.map((fabric) => ({
        url: absoluteUrl(`/products/${fabric.id}`),
        changeFrequency: 'monthly',
        priority: 0.8,
    }));

    return [...staticPages, ...productPages];
}
