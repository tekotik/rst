export type PartnerNetwork = 'Telegram' | 'TikTok' | 'YouTube' | 'Instagram' | 'VK' | 'Дзен';

export interface CreativeTheme {
  bg: string;
  ink: string;
  accent: string;
  tag: string;
  headline: string;
}

export interface OfferImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface Offer {
  id: string;
  /** URL-адрес анкеты: транслит названия, латиницей и строчными. */
  slug: string;
  name: string;
  handle: string;
  network: PartnerNetwork;
  topic: string;
  title: string;
  summary: string;
  /** Что участник готов отдать по бартеру. */
  giving: string[];
  /** Что участник хочет получить взамен. */
  seeking: string;
  format: string;
  reach: number;
  engagement: string;
  audience: string;
  city?: string;
  image: OfferImage | null;
  theme: CreativeTheme;
  updatedAt: string;
  /** Демонстрационные анкеты из исходного макета: помечаются, чтобы не выдавать их за реальных участников. */
  demo: boolean;
}

export interface OfferInput {
  name: string;
  handle: string;
  network: PartnerNetwork;
  topic: string;
  title: string;
  summary: string;
  format: string;
  reach: number;
  seeking: string;
  contact: string;
  city?: string;
}

export interface ArticleFaq {
  q: string;
  a: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface Article {
  slug: string;
  title: string;
  h1: string;
  description: string;
  /** Ровно четыре ключевые фразы, каждая под отдельный интент. */
  keywords: string[];
  updated: string;
  readingMinutes: number;
  lead: string;
  sections: ArticleSection[];
  faq: ArticleFaq[];
  related?: string[];
}
