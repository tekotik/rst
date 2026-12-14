import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { ABOUT_SECTIONS } from '@/content/soderzhimoe';
import { allOffers } from '@/lib/offers';
import StaticPage from '@/components/StaticPage';

export const revalidate = 3600;

export const metadata = pageMeta({
  title: 'О проекте РСТ: бартерная биржа рекламы',
  description:
    'РСТ - каталог анкет каналов и брендов для обмена рекламными размещениями. Как сервис помогает подобрать партнёра, какие данные содержит анкета и что сервис не делает.',
  path: '/o-proekte',
  keywords: ['о проекте рст бартер', 'бартерная биржа рекламы что это', 'каталог анкет для обмена рекламой'],
});

export default async function OProektePage() {
  const offers = await allOffers();
  const real = offers.filter((offer) => !offer.demo).length;
  const demo = offers.length - real;

  return (
    <StaticPage
      eyebrow="О сервисе"
      title="РСТ - бартерная биржа рекламы"
      lead="Сервис собирает условия обмена размещениями в одном месте, чтобы канал и бренд сравнивали анкеты до переписки, а не договаривались на глаз."
      path="/o-proekte"
      crumb="О проекте"
      sections={ABOUT_SECTIONS}
    >
      <section className="bg-white border border-line rounded-2xl p-5 flex flex-col gap-3">
        <h2 className="font-display text-lg font-bold text-ink">Состояние каталога</h2>
        <ul className="flex flex-col gap-1.5 text-[14px] text-ink-soft">
          <li>
            Анкет в каталоге: <span className="text-ink tabular-nums font-medium">{offers.length}</span>
          </li>
          <li>
            Реальных предложений участников: <span className="text-ink tabular-nums font-medium">{real}</span>
          </li>
          <li>
            Демонстрационных примеров из макета: <span className="text-ink tabular-nums font-medium">{demo}</span>
          </li>
          <li>Площадки: Telegram, TikTok, YouTube, Instagram, VK, Дзен</li>
        </ul>
        <p className="text-[13px] text-muted">
          Добавить анкету своей площадки можно через{' '}
          <Link href="/dobavit-ofert" className="text-accent hover:underline">
            форму каталога
          </Link>
          . По вопросам удаления или правки анкеты смотрите{' '}
          <Link href="/kontakty" className="text-accent hover:underline">
            контакты
          </Link>
          .
        </p>
      </section>
    </StaticPage>
  );
}
