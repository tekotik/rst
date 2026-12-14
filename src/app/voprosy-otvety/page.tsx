import Link from 'next/link';
import { pageMeta, faqJsonLd, breadcrumbsJsonLd } from '@/lib/seo';
import { FULL_FAQ } from '@/content/soderzhimoe';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';

export const metadata = pageMeta({
  title: 'Вопросы и ответы о рекламном бартере',
  description:
    'Ответы на частые вопросы об обмене размещениями: как считается равноценность, как проверить охват площадки, что даёт бренд вместо денег, как оформлять обмен между компаниями и нужна ли маркировка.',
  path: '/voprosy-otvety',
  keywords: [
    'вопросы о рекламном бартере',
    'как проверить канал перед бартером',
    'маркировка рекламы при бартере',
    'договор мены услуг реклама',
  ],
});

export default function VoprosyPage() {
  return (
    <div className="mx-auto max-w-[900px] px-4 sm:px-6 py-6 lg:py-10 flex flex-col gap-8">
      <Breadcrumbs items={[]} current="Вопросы и ответы" />
      <JsonLd
        data={[
          faqJsonLd(FULL_FAQ.map((item) => ({ q: item.q, a: item.a }))),
          breadcrumbsJsonLd([{ name: 'Вопросы и ответы', url: '/voprosy-otvety' }]),
        ]}
      />

      <header className="flex flex-col gap-3">
        <h1 className="font-display text-[28px] sm:text-[34px] font-bold tracking-tight leading-[1.15]">
          Вопросы и ответы о рекламном бартере
        </h1>
        <p className="text-[15px] text-ink-soft leading-relaxed max-w-[76ch]">
          {FULL_FAQ.length} вопроса о том, как устроен обмен размещениями: оценка равноценности, проверка площадки,
          отчётность и оформление сделки между компаниями.
        </p>
      </header>

      <dl className="flex flex-col gap-5">
        {FULL_FAQ.map((item) => (
          <div key={item.q} className="bg-white border border-line rounded-2xl p-4 sm:p-5">
            <dt className="font-display text-[15px] sm:text-base font-semibold text-ink mb-1.5">{item.q}</dt>
            <dd className="text-[14px] sm:text-[15px] text-ink-soft leading-relaxed">{item.a}</dd>
          </div>
        ))}
      </dl>

      <section className="flex flex-col gap-2 text-[14px]">
        <p className="text-ink-soft">
          Практические разборы - в{' '}
          <Link href="/statei" className="text-accent hover:underline">
            статьях о бартере
          </Link>
          , условия участников - в{' '}
          <Link href="/katalog" className="text-accent hover:underline">
            каталоге
          </Link>
          .
        </p>
      </section>

      <p className="disclaimer">
        Ответы описывают порядок работы каталога РСТ и общие практики обмена размещениями. Юридические и налоговые
        вопросы конкретной сделки следует сверять с юристом и бухгалтером.
      </p>
    </div>
  );
}
