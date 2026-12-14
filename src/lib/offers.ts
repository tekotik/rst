import { SEED_OFFERS } from '@/content/offers';
import { readUserOffers } from '@/lib/store';
import { NETWORKS } from '@/lib/site';
import type { Offer, PartnerNetwork } from '@/lib/types';
import { formatReach } from '@/lib/format';

export { formatReach };

export const PER_PAGE = 12;

export async function allOffers(): Promise<Offer[]> {
  const user = await readUserOffers();
  return [...user, ...SEED_OFFERS];
}

export async function offerBySlug(slug: string): Promise<Offer | undefined> {
  const list = await allOffers();
  return list.find((o) => o.slug === slug);
}

export async function offersByNetwork(network: PartnerNetwork): Promise<Offer[]> {
  const list = await allOffers();
  return list.filter((o) => o.network === network);
}

export async function networkSlugByNetwork(network: PartnerNetwork): Promise<string | undefined> {
  const page = NETWORKS.find((n) => n.name.toLowerCase() === network.toLowerCase());
  return page?.slug;
}

/** Соседние анкеты: сначала та же площадка и близкая тематика, затем просто та же площадка. */
export async function relatedOffers(offer: Offer, limit = 6): Promise<Offer[]> {
  const list = await allOffers();
  const pool = list.filter((o) => o.slug !== offer.slug);
  const scored = pool
    .map((o) => {
      let score = 0;
      if (o.network === offer.network) score += 3;
      if (o.topic === offer.topic) score += 2;
      if (o.seeking.toLowerCase().includes(offer.topic.toLowerCase())) score += 2;
      if (offer.seeking.toLowerCase().includes(o.topic.toLowerCase())) score += 2;
      return { o, score };
    })
    .sort((a, b) => b.score - a.score || b.o.reach - a.o.reach);
  return scored.slice(0, limit).map((s) => s.o);
}

export function matchesQuery(offer: Offer, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const haystack = [
    offer.name,
    offer.title,
    offer.summary,
    offer.topic,
    offer.seeking,
    offer.format,
    offer.network,
    offer.audience,
    offer.city ?? '',
  ]
    .join(' ')
    .toLowerCase();
  return q.split(/\s+/).every((word) => haystack.includes(word));
}

export async function searchOffers(query: string): Promise<Offer[]> {
  const list = await allOffers();
  return list.filter((o) => matchesQuery(o, query));
}

export function paginate<T>(list: T[], page: number, perPage = PER_PAGE) {
  const totalPages = Math.max(1, Math.ceil(list.length / perPage));
  const current = Math.min(Math.max(1, page), totalPages);
  return {
    items: list.slice((current - 1) * perPage, current * perPage),
    current,
    totalPages,
    total: list.length,
  };
}

const PREPOSITION: Record<PartnerNetwork, string> = {
  Telegram: 'в Telegram',
  TikTok: 'в TikTok',
  YouTube: 'на YouTube',
  Instagram: 'в Instagram',
  VK: 'в VK',
  Дзен: 'в Дзене',
};

/** Заголовок страницы анкеты: площадка + формат + охват, без дублей между страницами. */
export function offerTitle(offer: Offer): string {
  return `${offer.name} - бартер рекламой ${PREPOSITION[offer.network]}: ${offer.format.toLowerCase()}, охват ${formatReach(offer.reach)}`;
}

export function offerDescription(offer: Offer): string {
  return `${offer.title}. Площадка ${offer.name} (${offer.handle}), тематика: ${offer.topic.toLowerCase()}. Средний охват - ${formatReach(offer.reach)}, формат - ${offer.format.toLowerCase()}. Ищет взамен: ${offer.seeking.toLowerCase()}. Условия обмена на странице анкеты.`;
}
