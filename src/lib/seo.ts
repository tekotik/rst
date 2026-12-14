import type { Metadata } from 'next';
import { SITE, absolute } from '@/lib/site';
import type { Article, Offer } from '@/lib/types';

export const DEFAULT_ROBOTS: Metadata['robots'] = {
  index: true,
  follow: true,
  googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
};

export const NOINDEX_FOLLOW: Metadata['robots'] = {
  index: false,
  follow: true,
  googleBot: { index: false, follow: true, 'max-image-preview': 'large' },
};

export interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  keywords?: readonly string[];
  /** Готовая фотография анкеты; если её нет, обложку генерирует opengraph-image.tsx этого раздела. */
  ogImage?: { url: string; width?: number; height?: number; alt?: string }[];
  ogType?: 'website' | 'article';
  noindex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
}

export function pageMeta(input: PageMetaInput): Metadata {
  const {
    title,
    description,
    path,
    keywords,
    ogImage,
    ogType = 'website',
    noindex = false,
    publishedTime,
    modifiedTime,
  } = input;
  const url = absolute(path);
  const images = ogImage && ogImage.length > 0 ? ogImage : undefined;

  return {
    title,
    description,
    keywords: keywords ? [...keywords] : undefined,
    alternates: { canonical: path },
    robots: noindex ? NOINDEX_FOLLOW : DEFAULT_ROBOTS,
    openGraph: {
      type: ogType,
      url,
      title,
      description,
      siteName: `${SITE.name} - ${SITE.tagline}`,
      locale: 'ru_RU',
      images,
      ...(ogType === 'article'
        ? {
            publishedTime,
            modifiedTime,
            section: 'Бартер рекламой',
          }
        : null),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images,
    },
  };
}

type Json = Record<string, unknown>;

export function organizationJsonLd(): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    legalName: SITE.legalName,
    description: SITE.description,
    url: `${SITE.url}/`,
    logo: absolute('/icon.svg'),
    slogan: SITE.tagline,
    ...(SITE.contacts.email
      ? { contactPoint: [{ '@type': 'ContactPoint', email: SITE.contacts.email, contactType: 'customer service', availableLanguage: ['ru'] }] }
      : null),
  };
}

export function websiteJsonLd(): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: `${SITE.url}/`,
    name: SITE.name,
    description: SITE.description,
    inLanguage: 'ru',
    publisher: { '@id': `${SITE.url}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: absolute('/poisk?q={search_term_string}'),
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function breadcrumbsJsonLd(items: { name: string; url: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absolute(item.url),
    })),
  };
}

export function itemListJsonLd(items: { name: string; url: string }[], listName: string): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: listName,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: absolute(item.url),
    })),
  };
}

export function offerPageJsonLd(offer: Offer): Json[] {
  const url = `/katalog/${offer.slug}`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'ItemPage',
      name: offer.title,
      description: offer.summary,
      url: absolute(url),
      inLanguage: 'ru',
      isPartOf: { '@id': `${SITE.url}/#website` },
      about: {
        '@type': 'Service',
        serviceType: `Бартерное рекламное размещение ${offer.format}`,
        name: `${offer.name}: ${offer.format}`,
        description: `${offer.summary} Тематика площадки: ${offer.topic}. Аудитория: ${offer.audience}.`,
        provider: {
          '@type': 'Organization',
          name: offer.name,
          alternateName: offer.handle,
        },
        areaServed: { '@type': 'Country', name: 'Россия' },
        audience: { '@type': 'Audience', name: offer.audience },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `Обмен рекламой с площадкой ${offer.name}`,
      serviceType: 'Рекламный бартер',
      description: `${offer.title}. Формат: ${offer.format}. Средний охват: ${offer.reach}. Площадка: ${offer.network}.`,
      provider: { '@id': `${SITE.url}/#organization` },
      audience: { '@type': 'BusinessAudience', name: offer.seeking },
    },
  ];
}

export function networkPageJsonLd(slug: string, collection: string, items: { name: string; url: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: collection,
    url: absolute(`/set/${slug}`),
    isPartOf: { '@id': `${SITE.url}/#website` },
    mainEntity: {
      '@type': 'ItemList',
      name: collection,
      numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: absolute(item.url),
      })),
    },
  };
}

export function articleJsonLd(article: Article, path: string): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.h1,
    description: article.description,
    inLanguage: 'ru',
    url: absolute(path),
    datePublished: article.updated,
    dateModified: article.updated,
    author: { '@id': `${SITE.url}/#organization` },
    publisher: { '@id': `${SITE.url}/#organization` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': absolute(path) },
    keywords: article.keywords.join(', '),
    wordCount: undefined,
  };
}

export function faqJsonLd(items: readonly { readonly q: string; readonly a: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

export function howToJsonLd(name: string, description: string, steps: { name: string; text: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    inLanguage: 'ru',
    totalTime: 'P2D',
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text,
      url: absolute('/kak-eto-rabotaet'),
    })),
  };
}
