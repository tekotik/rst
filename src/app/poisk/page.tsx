import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import OfferCard from '@/components/OfferCard';
import { NOINDEX_FOLLOW } from '@/lib/seo';
import type { Metadata } from 'next';
import { searchOffers, formatReach } from '@/lib/offers';
import { NETWORKS } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Поиск по каталогу бартерных предложений',
  description: 'Поиск анкет участников: площадка, тематика, формат размещения и условие обмена.',
  robots: NOINDEX_FOLLOW,
};

export default async function PoiskPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = '' } = await searchParams;
  const query = q.trim().slice(0, 80);
  const results = query ? await searchOffers(query) : [];

  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-6 flex flex-col gap-6">
      <Breadcrumbs items={[]} current="Поиск" />

      <header className="flex flex-col gap-3">
        <h1 className="font-display text-[26px] sm:text-[32px] font-bold tracking-tight leading-[1.15]">
          {query ? `Поиск: «${query}»` : 'Поиск по каталогу'}
        </h1>
        <form action="/poisk" method="get" className="flex gap-2 max-w-[560px]">
          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="площадка, тематика, формат"
            className="flex-1 min-h-[44px] px-3.5 bg-white border border-[#E5E5E0] rounded-xl text-[14px]"
          />
          <button
            type="submit"
            className="min-h-[44px] px-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13px] font-semibold"
          >
            Найти
          </button>
        </form>
      </header>

      {query && (
        <p className="text-[14px] text-ink-soft">
          {results.length > 0
            ? `Найдено анкет: ${results.length}. Средний охват по выдаче - ${formatReach(
                Math.round(results.reduce((sum, offer) => sum + offer.reach, 0) / results.length),
              ) }.`
            : 'Совпадений нет. Попробуйте более короткое слово: тематику или название площадки.'}
        </p>
      )}

      {results.length > 0 && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.map((offer, index) => (
            <OfferCard key={offer.slug} offer={offer} eager={index < 3} />
          ))}
        </div>
      )}

      <section className="bg-white border border-line rounded-2xl p-5 flex flex-col gap-3">
        <h2 className="font-display text-lg font-bold text-ink">Подбор по площадке</h2>
        <ul className="flex flex-wrap gap-2">
          {NETWORKS.map((network) => (
            <li key={network.slug}>
              <Link
                href={`/set/${network.slug}`}
                className="inline-flex min-h-[38px] items-center px-3.5 rounded-full bg-[#F5F5F0] border border-[#E5E5E0] text-[13px] text-ink hover:border-[#2563EB]"
              >
                {network.name}
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-[13px] text-muted">
          Ссылки ведут на страницы площадок: там анкета участника видна в общем списке и в подборе похожих
          предложений.
        </p>
      </section>
    </div>
  );
}
