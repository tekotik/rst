import Link from 'next/link';
import { notFound } from 'next/navigation';
import { NETWORKS, NETWORK_BY_SLUG } from '@/lib/site';
import { pageMeta, networkPageJsonLd, breadcrumbsJsonLd, itemListJsonLd } from '@/lib/seo';
import { formatReach, offerTitle, offersByNetwork } from '@/lib/offers';
import { ARTICLES } from '@/content/statei';
import OfferCard from '@/components/OfferCard';
import NetworkTabs from '@/components/NetworkTabs';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';

export const revalidate = 3600;

export function generateStaticParams() {
  return NETWORKS.map((network) => ({ slug: network.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const network = NETWORK_BY_SLUG.get(slug as never);
  if (!network) return {};
  return pageMeta({
    title: network.title,
    description: network.description,
    path: `/set/${network.slug}`,
    keywords: network.keywords,
  });
}

export default async function NetworkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const network = NETWORK_BY_SLUG.get(slug as never);
  if (!network) notFound();

  const offers = await offersByNetwork(network.name as never);
  const path = `/set/${network.slug}`;
  const others = NETWORKS.filter((item) => item.slug !== network.slug);
  const articles = ARTICLES.filter((article) =>
    article.keywords.some((keyword) => keyword.toLowerCase().includes(network.name.toLowerCase())),
  );

  return (
    <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-6 lg:py-10 flex flex-col gap-8">
      <Breadcrumbs
        items={[{ name: 'Каталог', url: '/katalog' }]}
        current={network.name}
      />
      <JsonLd
        data={[
          breadcrumbsJsonLd([
            { name: 'Каталог', url: '/katalog' },
            { name: network.name, url: path },
          ]),
          networkPageJsonLd(
            network.slug,
            network.h1,
            offers.map((offer) => ({ name: offerTitle(offer), url: `/katalog/${offer.slug}` })),
          ),
          itemListJsonLd(
            offers.map((offer) => ({ name: offer.name, url: `/katalog/${offer.slug}` })),
            `Анкеты ${network.name}`,
          ),
        ]}
      />

      <header className="flex flex-col gap-4">
        <h1 className="font-display text-[28px] sm:text-[36px] font-bold tracking-tight leading-[1.15] text-balance">
          {network.h1}
        </h1>
        <p className="text-[15px] sm:text-base text-ink-soft leading-relaxed max-w-[76ch]">{network.lead}</p>
        <NetworkTabs active={network.name} />
      </header>

      <section className="flex flex-col gap-6">
        {network.sections.map((section) => (
          <div key={section.heading} className="flex flex-col gap-2.5">
            <h2 className="font-display text-xl sm:text-[22px] font-bold text-ink">{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="text-[15px] text-ink-soft leading-relaxed max-w-[80ch]">
                {paragraph}
              </p>
            ))}
          </div>
        ))}
      </section>

      <section className="grid md:grid-cols-2 gap-4">
        <div className="bg-white border border-line rounded-2xl p-4">
          <h2 className="font-display text-[15px] font-semibold text-ink mb-2.5">Форматы обмена на площадке</h2>
          <ul className="flex flex-wrap gap-2">
            {network.formats.map((format) => (
              <li key={format} className="text-[13px] px-3 py-1.5 rounded-full bg-paper border border-line text-ink-soft">
                {format}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white border border-line rounded-2xl p-4">
          <h2 className="font-display text-[15px] font-semibold text-ink mb-2.5">Что участники ищут взамен</h2>
          <ul className="flex flex-wrap gap-2">
            {network.seeking.map((item) => (
              <li key={item} className="text-[13px] px-3 py-1.5 rounded-full bg-paper border border-line text-ink-soft">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label={`Анкеты ${network.name}`} className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-ink">
            Анкеты {network.name} в каталоге
          </h2>
          <span className="text-[13px] text-muted tabular-nums">{offers.length}</span>
        </div>

        {offers.length === 0 ? (
          <div className="bg-white border border-line rounded-2xl p-6 flex flex-col gap-3">
            <p className="text-[15px] text-ink-soft">
              Раздел {network.name} пока заполняется. Первую анкету может разместить любой участник:
              описание формата и охвата появляется в каталоге сразу после проверки формы.
            </p>
            <Link href="/dobavit-ofert" className="text-[14px] font-medium text-accent hover:underline">
              Добавить анкету {network.name}
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
              {offers.map((offer, index) => (
                <OfferCard key={offer.id} offer={offer} eager={index === 0} />
              ))}
            </div>
            <p className="text-[14px] text-muted">
              Средний охват анкет раздела: {' '}
              <span className="text-ink tabular-nums">
                {formatReach(Math.round(offers.reduce((sum, offer) => sum + offer.reach, 0) / offers.length))}
              </span>{' '}
              читателей. Это сумма по размещённым анкетам, а не гарантия результата обмена.
            </p>
          </>
        )}
      </section>

      <section className="border-t border-line pt-8 flex flex-col gap-4">
        <h2 className="font-display text-xl font-bold text-ink">Обмен на других площадках</h2>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {others.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/set/${item.slug}`}
                className="block h-full rounded-2xl bg-white border border-line p-4 hover:border-ink transition-colors"
              >
                <span className="font-display text-[15px] font-semibold text-ink">{item.h1}</span>
                <span className="block text-[13px] text-muted mt-1 leading-snug">{item.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {articles.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="font-display text-xl font-bold text-ink">Материалы по теме</h2>
          <ul className="flex flex-col gap-2">
            {articles.map((article) => (
              <li key={article.slug}>
                <Link href={`/statei/${article.slug}`} className="text-[15px] text-accent hover:underline">
                  {article.h1}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="rounded-2xl bg-ink text-white p-6 sm:p-8 flex flex-col gap-3">
        <h2 className="font-display text-xl sm:text-2xl font-bold">Разместить анкету {network.name}</h2>
        <p className="text-[15px] text-white/80 max-w-[70ch] leading-relaxed">
          Опишите формат, который вы готовы отдать, и то, что хотите получить взамен. Анкета появится в каталоге,
          в этом разделе и в подборке похожих предложений.
        </p>
        <Link
          href="/dobavit-ofert"
          className="self-start min-h-[46px] px-5 rounded-xl bg-white text-ink text-sm font-semibold inline-flex items-center"
        >
          Добавить оффер
        </Link>
      </section>
    </div>
  );
}
