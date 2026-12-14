import { ARTICLES } from '@/content/statei';
import { SITE } from '@/lib/site';
import { allOffers, formatReach } from '@/lib/offers';

export const revalidate = 3600;

function xml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function rfc822(date: string): string {
  const parsed = new Date(`${date}T09:00:00+03:00`);
  return Number.isNaN(parsed.getTime()) ? new Date().toUTCString() : parsed.toUTCString();
}

export async function GET() {
  const offers = await allOffers();
  const now = new Date().toUTCString();

  const items = [
    ...ARTICLES.map((article) => ({
      title: article.title,
      link: `${SITE.url}/statei/${article.slug}`,
      guid: `${SITE.url}/statei/${article.slug}`,
      pubDate: rfc822(article.updated),
      description: article.description,
      category: 'Статьи об обмене рекламой',
    })),
    ...offers.slice(0, 20).map((offer) => ({
      title: `${offer.name}: ${offer.title}`,
      link: `${SITE.url}/katalog/${offer.slug}`,
      guid: `${SITE.url}/katalog/${offer.slug}`,
      pubDate: rfc822(offer.updatedAt),
      description: `${offer.summary} Площадка - ${offer.network}, формат - ${offer.format}, средний охват - ${formatReach(offer.reach)}. Ищет взамен: ${offer.seeking}.`,
      category: `Анкеты: ${offer.network}`,
    })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(`${SITE.name} - ${SITE.tagline}`)}</title>
    <link>${SITE.url}/</link>
    <description>${xml(SITE.description)}</description>
    <language>ru-RU</language>
    <lastBuildDate>${now}</lastBuildDate>
    <ttl>60</ttl>
    <atom:link href="${SITE.url}/feed.xml" rel="self" type="application/rss+xml" />
${items
  .map(
    (item) => `    <item>
      <title>${xml(item.title)}</title>
      <link>${item.link}</link>
      <guid isPermaLink="true">${item.guid}</guid>
      <pubDate>${item.pubDate}</pubDate>
      <category>${xml(item.category)}</category>
      <description>${xml(item.description)}</description>
    </item>`,
  )
  .join('\n')}
  </channel>
</rss>`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
