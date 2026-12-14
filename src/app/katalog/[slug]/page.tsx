import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { NETWORK_BY_NAME } from '@/lib/site';
import { pageMeta, offerPageJsonLd, breadcrumbsJsonLd } from '@/lib/seo';
import { allOffers, formatReach, offerDescription, offerTitle, relatedOffers } from '@/lib/offers';
import OfferCard from '@/components/OfferCard';
import MyOfferPanel from '@/components/MyOfferPanel';
import MatchButton from '@/components/MatchButton';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { ArrowLeftRight } from 'lucide-react';

export const revalidate = 3600;

export async function generateStaticParams() {
  const offers = await allOffers();
  return offers.map((offer) => ({ slug: offer.slug }));
}

function prepozition(network: string) {
  return network === 'YouTube' ? 'на YouTube' : network === 'VK' ? 'в VK' : `в ${network}`;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<ReturnType<typeof pageMeta>> {
  const { slug } = await params;
  const offers = await allOffers();
  const offer = offers.find((o) => o.slug === slug);
  if (!offer) return {};

  return pageMeta({
    title: offerTitle(offer),
    description: offerDescription(offer),
    path: `/katalog/${offer.slug}`,
    keywords: [
      `бартер рекламой ${offer.network.toLowerCase()}`,
      `${offer.topic.toLowerCase()} обмен рекламой`,
      `${offer.name} бартер`,
      `${offer.format.toLowerCase()} охват ${formatReach(offer.reach)}`,
    ],
    ogImage: offer.image
      ? [{ url: offer.image.src, width: offer.image.width, height: offer.image.height, alt: offer.image.alt }]
      : undefined,
  });
}

export default async function OfferPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const offers = await allOffers();
  const offer = offers.find((o) => o.slug === slug);
  if (!offer) notFound();

  const related = await relatedOffers(offer, 6);
  const network = NETWORK_BY_NAME.get(offer.network);
  const path = `/katalog/${offer.slug}`;

  return (
    <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-6 lg:py-8 flex flex-col gap-6">
      <Breadcrumbs
        items={[
          { name: 'Каталог', url: '/katalog' },
          { name: offer.network, url: `/set/${network?.slug ?? 'telegram'}` },
        ]}
        current={offer.name}
      />
      <JsonLd
        data={[
          ...offerPageJsonLd(offer),
          breadcrumbsJsonLd([
            { name: 'Каталог', url: '/katalog' },
            { name: offer.name, url: path },
          ]),
        ]}
      />

      <div className="grid lg:grid-cols-[1fr_340px] gap-6 lg:gap-8 items-start">
        <article className="flex flex-col gap-6">
          <header className="flex flex-col gap-3">
            <p className="text-[13px] text-muted">
              Анкета участника каталога · {offer.network} · {offer.topic}
              {offer.demo ? ' · демонстрационный пример' : ''}
            </p>
            <h1 className="font-display text-[26px] sm:text-[32px] font-bold leading-[1.2] tracking-tight text-balance">
              {offer.title}
            </h1>
            <p className="text-[15px] text-ink-soft leading-relaxed max-w-[76ch]">{offer.summary}</p>
          </header>

          {offer.image && (
            <figure className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-line bg-[#eeeeea]">
              <Image
                src={offer.image.src}
                alt={offer.image.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 760px"
                className="object-cover"
              />
              <figcaption className="sr-only">Иллюстрация к предложению площадки {offer.name}</figcaption>
            </figure>
          )}

          <section aria-label="Условия предложения" className="bg-white border border-line rounded-2xl overflow-hidden">
            <dl className="divide-y divide-line-soft text-[14px]">
              {[
                ['Площадка', offer.network],
                ['Профиль', offer.handle],
                ['Тематика', offer.topic],
                ['Формат размещения', offer.format],
                ['Средний охват', `${formatReach(offer.reach)} читателей`],
                ['Вовлеченность', offer.engagement],
                ['Аудитория', offer.audience],
                ...(offer.city ? [['Город', offer.city]] : []),
                ['Анкета обновлена', offer.updatedAt],
              ].map(([term, value]) => (
                <div key={term} className="grid grid-cols-[150px_1fr] gap-3 px-4 py-2.5">
                  <dt className="text-muted">{term}</dt>
                  <dd className="text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-display text-xl font-bold text-ink">Что площадка готова отдать по бартеру</h2>
            <ul className="flex flex-col gap-2">
              {offer.giving.map((item) => (
                <li key={item} className="flex gap-2.5 text-[14px] text-ink-soft leading-relaxed">
                  <ArrowLeftRight className="w-4 h-4 mt-0.5 text-accent shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-[14px] text-ink-soft leading-relaxed">
              Взамен площадка рассматривает: <span className="text-ink font-medium">{offer.seeking.toLowerCase()}</span>.
              Равноценность обмена проверяют по стоимости такого же размещения за бюджет: если ваше размещение
              дешевле, разницу закрывают второй публикацией, более сильным форматом или доплатой.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-display text-xl font-bold text-ink">Как построить обмен с этой анкетой</h2>
            <p className="text-[14px] text-ink-soft leading-relaxed">
              Начните с того, что {offer.name} уже публикует: формат «{offer.format.toLowerCase()}» означает,
              что партнёр получает размещение в привычном для аудитории виде, а не отдельный рекламный материал.
              Аудитория площадки - {offer.audience.toLowerCase()}, поэтому переход ожидается там, где предложение
              совпадает с темой {offer.topic.toLowerCase()}.
            </p>
            {network && (
              <p className="text-[14px] text-ink-soft leading-relaxed">
                Особенности обмена {prepozition(offer.network)} разобраны на отдельной странице: там про то,
                какие форматы считаются равноценными и что фиксировать до публикации -{' '}
                <Link href={`/set/${network.slug}`} className="text-accent hover:underline">
                  {network.h1.toLowerCase()}
                </Link>
                .
              </p>
            )}
            <p className="text-[14px] text-ink-soft leading-relaxed">
              Порядок сделки одинаков для всех участников: сверка условий, договорённость о дате и сроке,
              публикация и обмен статистикой. Он описан в разделе{' '}
              <Link href="/kak-eto-rabotaet" className="text-accent hover:underline">
                как проходит обмен
              </Link>
              .
            </p>
          </section>

          <div className="rounded-2xl bg-white border border-line p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="font-display text-[15px] font-semibold text-ink">Отправить предложение этой площадке</p>
              <p className="text-[13px] text-muted mt-0.5">
                Сделка появится в списке «Мои сделки» и сохранится в этом браузере.
              </p>
            </div>
            <MatchButton offer={offer} />
          </div>
        </article>

        <aside className="flex flex-col gap-4 lg:sticky lg:top-24">
          <MyOfferPanel />
          {network && (
            <div className="bg-white border border-line rounded-2xl p-4">
              <h2 className="font-display text-[13px] font-semibold text-ink mb-2">Другие анкеты {prepozition(offer.network)}</h2>
              <p className="text-[13px] text-muted leading-relaxed mb-3">{network.lead.slice(0, 150)}…</p>
              <Link href={`/set/${network.slug}`} className="text-[13px] text-accent hover:underline font-medium">
                Открыть раздел {network.name}
              </Link>
            </div>
          )}
        </aside>
      </div>

      {related.length > 0 && (
        <section aria-label="Похожие предложения" className="border-t border-line pt-8">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-1">Похожие предложения обмена</h2>
          <p className="text-[13px] text-muted mb-4">
            Анкеты с близкой тематикой или на той же площадке: их удобно сравнивать, чтобы закрыть разницу в обмене.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
            {related.map((item) => (
              <OfferCard key={item.id} offer={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
