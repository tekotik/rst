import Link from 'next/link';
import { NETWORKS } from '@/lib/site';
import { pageMeta, itemListJsonLd, breadcrumbsJsonLd } from '@/lib/seo';
import { allOffers, paginate, offerTitle } from '@/lib/offers';
import OfferCard from '@/components/OfferCard';
import Pagination from '@/components/Pagination';
import NetworkTabs from '@/components/NetworkTabs';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';

export const revalidate = 3600;

export const metadata = pageMeta({
  title: 'Каталог участников: предложения бартера рекламой',
  description:
    'Анкеты каналов и брендов для обмена рекламой: площадка, тематика, формат размещения, средний охват и то, что участник хочет получить взамен. Фильтр по Telegram, TikTok, YouTube, Instagram, VK и Дзену.',
  path: '/katalog',
  keywords: ['каталог бартерных предложений', 'каналы для рекламного бартера', 'обмен рекламой каталог', 'биржа бартера рекламы'],
});

export default async function KatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ str?: string }>;
}) {
  const params = await searchParams;
  const page = Number.parseInt(params.str ?? '1', 10) || 1;
  const offers = await allOffers();
  const { items, current, totalPages, total } = paginate(offers, page);

  return (
    <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-6 lg:py-10 flex flex-col gap-6">
      <Breadcrumbs items={[]} current="Каталог" />
      <JsonLd
        data={[
          breadcrumbsJsonLd([{ name: 'Каталог', url: '/katalog' }]),
          itemListJsonLd(
            items.map((offer) => ({ name: offerTitle(offer), url: `/katalog/${offer.slug}` })),
            'Каталог участников РСТ',
          ),
        ]}
      />

      <header className="flex flex-col gap-3">
        <h1 className="font-display text-[28px] sm:text-[34px] font-bold tracking-tight leading-[1.15] text-balance">
          Каталог предложений бартера рекламой
        </h1>
        <p className="text-[15px] text-ink-soft leading-relaxed max-w-[76ch]">
          В каталоге {total} анкет: каналы, авторы и бренды, которым нужно размещение и которые готовы отдавать
          своё взамен. У каждой анкеты указаны площадка, тематика, формат, средний охват и предмет обмена -
          этого достаточно, чтобы понять, сопоставимы ли размещения, ещё до переписки.
        </p>
      </header>

      <NetworkTabs active="Все" />

      <section aria-label="Список анкет" className="flex flex-col gap-5">
        <div className="flex items-baseline justify-between gap-4 text-[13px] text-muted">
          <span>
            Страница {current} из {totalPages}
          </span>
          <span className="tabular-nums">{items.length} анкет на странице</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
          {items.map((offer, index) => (
            <OfferCard key={offer.id} offer={offer} eager={current === 1 && index < 3} />
          ))}
        </div>

        <Pagination current={current} totalPages={totalPages} basePath="/katalog" />
      </section>

      <section className="border-t border-line pt-8 grid md:grid-cols-2 gap-6">
        <div>
          <h2 className="font-display text-xl font-bold text-ink mb-2">Подбор по площадке</h2>
          <p className="text-[14px] text-ink-soft leading-relaxed mb-3">
            У каждой площадки своя логика обмена: в Telegram ценят пост с переходом, в TikTok - досмотры ролика,
            на YouTube - срок жизни выпуска, в Дзене - дочитывание статьи. На странице площадки разобрано, что
            отдаёт участник и что он получает взамен.
          </p>
          <ul className="flex flex-col gap-1.5 text-[14px]">
            {NETWORKS.map((network) => (
              <li key={network.slug}>
                <Link href={`/set/${network.slug}`} className="text-accent hover:underline">
                  {network.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-ink mb-2">Как добавить анкету</h2>
            <p className="text-[14px] text-ink-soft leading-relaxed">
              Заполните форму: название площадки, профиль, тематика, формат, средний охват и предмет обмена.
              Анкета получает собственный адрес и попадает в каталог, в подборку похожих предложений и в карту сайта.
            </p>
            <p className="mt-2 text-[14px]">
              <Link href="/dobavit-ofert" className="text-accent hover:underline font-medium">
                Разместить свою анкету
              </Link>
            </p>
          </div>
          <p className="disclaimer">
            Часть анкет в каталоге - демонстрационные примеры из первоначального макета сервиса. Они показывают
            состав карточки участника и заполняются реальными предложениями через форму выше.
          </p>
        </div>
      </section>
    </div>
  );
}
