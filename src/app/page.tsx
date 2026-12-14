import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { NETWORKS } from '@/lib/site';
import { pageMeta, itemListJsonLd } from '@/lib/seo';
import { allOffers, offerTitle } from '@/lib/offers';
import { ARTICLES } from '@/content/statei';
import OfferCard from '@/components/OfferCard';
import MyOfferPanel from '@/components/MyOfferPanel';
import DealsTray from '@/components/DealsTray';
import JsonLd from '@/components/JsonLd';
import TelegramScanner from '@/components/TelegramScanner';
import { HOME_FAQ, HOME_STEPS } from '@/content/soderzhimoe';

export const revalidate = 3600;

export const metadata = pageMeta({
  title: 'РСТ - бартер рекламой между каналами и брендами',
  description:
    'Площадка обмена рекламными размещениями: канал в Telegram, TikTok, YouTube, Instagram, VK или Дзен меняет охват на размещение у партнёра без денег. Анкеты участников, подбор обмена, сделки.',
  path: '/',
});

export default async function HomePage() {
  const offers = await allOffers();
  const feed = offers.slice(0, 12);

  return (
    <>
      <JsonLd
        data={itemListJsonLd(
          feed.map((offer) => ({ name: offerTitle(offer), url: `/katalog/${offer.slug}` })),
          'Участники бартерной биржи РСТ',
        )}
      />

      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-10 lg:py-14 grid lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-12 items-start">
          <div className="flex flex-col gap-5">
            <h1 className="font-display text-[30px] sm:text-[38px] lg:text-[44px] leading-[1.1] font-bold tracking-tight text-balance">
              Бартер рекламой: обмен размещениями между каналами и брендами
            </h1>
            <p className="text-[15px] sm:text-base text-ink-soft leading-relaxed max-w-[62ch]">
              РСТ собирает анкеты площадок и брендов, которым нужно размещение, но не бюджет. Канал отдаёт пост,
              ролик или сторис, партнёр отдаёт размещение у себя - в собственном канале, в рассылке или на сайте.
              Условия сравнивают по охвату и формату, деньги в сделке не участвуют.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/katalog"
                className="min-h-[46px] px-5 rounded-xl bg-ink hover:bg-[#2a2a28] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                Открыть каталог
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/dobavit-ofert"
                className="min-h-[46px] px-5 rounded-xl border border-line bg-white hover:border-ink text-sm font-medium text-ink transition-colors"
              >
                Разместить свою анкету
              </Link>
            </div>

            <form action="/poisk" method="get" className="pt-1 flex gap-2 max-w-[460px]" role="search">
              <label htmlFor="q" className="sr-only">
                Поиск по каталогу: тематика, формат, название площадки
              </label>
              <input
                id="q"
                name="q"
                type="search"
                placeholder="Тематика, формат или название"
                autoComplete="off"
                className="min-h-[46px] flex-1 px-4 rounded-xl bg-white border border-line text-sm placeholder:text-muted focus:border-accent focus:outline-none"
              />
              <button type="submit" className="min-h-[46px] px-4 rounded-xl bg-accent hover:bg-accent-dark text-white text-sm font-medium">
                Найти
              </button>
            </form>

            <TelegramScanner />
          </div>

          <div className="grid sm:grid-cols-2 gap-2.5">
            {NETWORKS.map((network) => (
              <Link
                key={network.slug}
                href={`/set/${network.slug}`}
                className="group rounded-2xl border border-line bg-paper hover:bg-white p-4 flex flex-col gap-1.5 transition-colors"
              >
                <span className="font-display text-sm font-semibold text-ink group-hover:text-accent">{network.name}</span>
                <span className="text-[12px] text-muted leading-snug">{network.h1}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-8 lg:py-10 grid lg:grid-cols-[360px_1fr] gap-6 lg:gap-8 items-start">
        <aside className="flex flex-col gap-4 lg:sticky lg:top-24">
          <MyOfferPanel />
          <DealsTray />
        </aside>

        <section aria-label="Лента предложений">
          <div className="flex items-end justify-between gap-4 mb-4">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-ink">Свежие предложения обмена</h2>
              <p className="text-[13px] text-muted mt-1">
                Анкеты участников каталога. Полный список - на странице{' '}
                <Link href="/katalog" className="text-accent hover:underline">
                  каталога
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 sm:gap-4">
            {feed.map((offer, index) => (
              <OfferCard key={offer.id} offer={offer} eager={index < 2} />
            ))}
          </div>
        </section>
      </div>

      <section className="mx-auto max-w-[1180px] px-4 sm:px-6 py-8 lg:py-10 border-t border-line">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-2">Как проходит обмен</h2>
        <p className="text-[15px] text-ink-soft max-w-[70ch] leading-relaxed mb-6">
          Четыре шага от анкеты до размещения. Порядок одинаков для канала и для бренда: меняется только то, что
          сторона отдаёт и что получает.
        </p>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {HOME_STEPS.map((step, index) => (
            <li key={step.title} className="rounded-2xl bg-white border border-line p-4 flex flex-col gap-2">
              <span className="tabular-nums text-[12px] font-semibold text-accent">Шаг {index + 1}</span>
              <h3 className="font-display text-[15px] font-semibold text-ink">{step.title}</h3>
              <p className="text-[13px] text-ink-soft leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[13px]">
          <Link href="/kak-eto-rabotaet" className="text-accent hover:underline font-medium">
            Подробное описание обмена и правил каталога
          </Link>
        </p>
      </section>

      <section className="mx-auto max-w-[1180px] px-4 sm:px-6 py-8 lg:py-10 border-t border-line">
        <div className="grid lg:grid-cols-[1fr_360px] gap-8 items-start">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-4">Частые вопросы о бартере</h2>
            <dl className="flex flex-col gap-4">
              {HOME_FAQ.map((item) => (
                <div key={item.q}>
                  <dt className="font-display text-[15px] font-semibold text-ink mb-1">{item.q}</dt>
                  <dd className="text-[14px] text-ink-soft leading-relaxed">{item.a}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[13px]">
              <Link href="/voprosy-otvety" className="text-accent hover:underline font-medium">
                Все вопросы и ответы
              </Link>
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-ink mb-4">Материалы о бартере</h2>
            <ul className="flex flex-col gap-3">
              {ARTICLES.slice(0, 3).map((article) => (
                <li key={article.slug}>
                  <Link
                    href={`/statei/${article.slug}`}
                    className="block rounded-2xl border border-line bg-white p-4 hover:border-ink transition-colors"
                  >
                    <span className="font-display text-[14px] font-semibold text-ink">{article.h1}</span>
                    <span className="block text-[12px] text-muted mt-1 leading-snug">{article.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
