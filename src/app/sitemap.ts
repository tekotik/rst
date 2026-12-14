import type { MetadataRoute } from 'next';
import { SITE, NETWORKS } from '@/lib/site';
import { allOffers } from '@/lib/offers';
import { ARTICLES } from '@/content/statei';

export const revalidate = 3600;

type Entry = { path: string; lastModified: string; changeFrequency: MetadataRoute.Sitemap[0]['changeFrequency']; priority: number };

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const offers = await allOffers();

  const staticPages: Entry[] = [
    { path: '/', lastModified: offers[0]?.updatedAt ?? '2026-12-15', changeFrequency: 'daily', priority: 1 },
    { path: '/katalog', lastModified: offers[0]?.updatedAt ?? '2026-12-15', changeFrequency: 'daily', priority: 0.9 },
    { path: '/dobavit-ofert', lastModified: '2026-12-15', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/kak-eto-rabotaet', lastModified: '2026-12-15', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/statei', lastModified: ARTICLES[0]?.updated ?? '2026-12-15', changeFrequency: 'weekly', priority: 0.7 },
    { path: '/voprosy-otvety', lastModified: '2026-12-15', changeFrequency: 'monthly', priority: 0.6 },
    { path: '/o-proekte', lastModified: '2026-12-15', changeFrequency: 'monthly', priority: 0.4 },
    { path: '/pravila', lastModified: '2026-12-15', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/obrabotka-dannyh', lastModified: '2026-12-15', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/kontakty', lastModified: '2026-12-15', changeFrequency: 'yearly', priority: 0.3 },
  ];

  const networkPages: Entry[] = NETWORKS.map((network) => ({
    path: `/set/${network.slug}`,
    lastModified: '2026-12-15',
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const offerPages: Entry[] = offers.map((offer) => ({
    path: `/katalog/${offer.slug}`,
    lastModified: offer.updatedAt,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  const articlePages: Entry[] = ARTICLES.map((article) => ({
    path: `/statei/${article.slug}`,
    lastModified: article.updated,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticPages, ...networkPages, ...offerPages, ...articlePages].map((entry) => ({
    url: `${SITE.url}${entry.path}`,
    lastModified: entry.lastModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
