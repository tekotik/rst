import Link from 'next/link';
import { pageMeta, itemListJsonLd } from '@/lib/seo';
import { ARTICLES } from '@/content/statei';
import JsonLd from '@/components/JsonLd';

export const metadata = pageMeta({
  title: 'Статьи о рекламном бартере: как обмениваться размещениями',
  description:
    'Материалы РСТ о бартере рекламой: как считается равноценный обмен, где искать площадки, чем бартер отличается от оплаты размещения и как оформлять сделку между компаниями.',
  path: '/statei',
  keywords: ['статьи о рекламном бартере', 'бартер рекламой как это работает', 'обмен размещениями без денег', 'как искать площадки для бартера'],
});

export default function StateiPage() {
  return (
    <div className="mx-auto max-w-[900px] px-4 sm:px-6 py-6 lg:py-10 flex flex-col gap-8">
      <h1 className="font-display text-[28px] sm:text-[34px] font-bold tracking-tight leading-[1.15]">
        Статьи о рекламном бартере
      </h1>

      <section aria-label="Список статей" className="flex flex-col gap-4">
        {ARTICLES.map((article) => (
          <article key={article.slug} className="relative bg-white border border-line rounded-2xl p-5 sm:p-6 flex flex-col gap-2 shadow-xs">
            <h2 className="font-display text-lg sm:text-xl font-bold text-ink leading-snug">
              <Link href={`/statei/${article.slug}`} className="after:absolute after:inset-0 after:content-['']">
                {article.h1}
              </Link>
            </h2>
            <p className="text-[14px] text-ink-soft leading-relaxed">{article.description}</p>
            <p className="text-[12px] text-muted tabular-nums">
              Обновлено {article.updated} · чтение около {article.readingMinutes} мин
            </p>
          </article>
        ))}
      </section>

      <p className="text-[14px] text-ink-soft">
        Практические вопросы обмена размещением разобраны и в разделе{' '}
        <Link href="/voprosy-otvety" className="text-accent hover:underline">
          вопросы и ответы
        </Link>
        .
      </p>

      <JsonLd
        data={itemListJsonLd(
          ARTICLES.map((article) => ({ name: article.h1, url: `/statei/${article.slug}` })),
          'Статьи о рекламном бартере',
        )}
      />
    </div>
  );
}
