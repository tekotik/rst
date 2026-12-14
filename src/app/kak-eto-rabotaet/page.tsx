import Link from 'next/link';
import { pageMeta, howToJsonLd, breadcrumbsJsonLd } from '@/lib/seo';
import { HOW_SECTIONS, HOW_STEPS } from '@/content/soderzhimoe';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';

export const metadata = pageMeta({
  title: 'Как проходит обмен рекламой: пять шагов и правила равноценности',
  description:
    'Порядок бартерной сделки на РСТ: заполнение анкеты, подбор партнёра, сверка стоимости размещений, согласование условий, публикация и обмен статистикой. Что фиксировать до выхода материала.',
  path: '/kak-eto-rabotaet',
  keywords: [
    'как работает рекламный бартер',
    'порядок обмена размещениями',
    'равноценный бартер как считать',
    'условия бартерной сделки с каналом',
  ],
});

export default function KaketoRabotaetPage() {
  return (
    <div className="mx-auto max-w-[900px] px-4 sm:px-6 py-6 lg:py-10 flex flex-col gap-8">
      <Breadcrumbs items={[]} current="Как это работает" />
      <JsonLd
        data={[
          breadcrumbsJsonLd([{ name: 'Как это работает', url: '/kak-eto-rabotaet' }]),
          howToJsonLd(
            'Как обменяться рекламой с партнёром из каталога',
            'Пять шагов обмена рекламными размещениями между каналом и брендом: от анкеты до отчёта о статистике.',
            HOW_STEPS.map((step) => ({ name: step.name, text: step.text })),
          ),
        ]}
      />

      <header className="flex flex-col gap-3">
        <h1 className="font-display text-[28px] sm:text-[34px] font-bold tracking-tight leading-[1.15]">
          Как проходит обмен рекламой
        </h1>
        <p className="text-[15px] sm:text-base text-ink-soft leading-relaxed max-w-[76ch]">
          РСТ не принимает деньги и не выступает стороной сделки. Сервис показывает условия участников, чтобы
          обе стороны пришли в переписку уже с пониманием, что они отдают и что получают.
        </p>
      </header>

      <section aria-label="Шаги обмена">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-4">Пять шагов сделки</h2>
        <ol className="flex flex-col gap-3">
          {HOW_STEPS.map((step, index) => (
            <li key={step.name} className="bg-white border border-line rounded-2xl p-4 flex gap-4">
              <span className="font-display tabular-nums text-[15px] font-bold text-accent shrink-0 w-7">{index + 1}</span>
              <div>
                <h3 className="font-display text-[15px] font-semibold text-ink mb-1">{step.name}</h3>
                <p className="text-[14px] text-ink-soft leading-relaxed">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <article className="prose-rst">
        {HOW_SECTIONS.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </section>
        ))}
      </article>

      <section className="rounded-2xl bg-white border border-line p-5 flex flex-col gap-2">
        <h2 className="font-display text-lg font-bold text-ink">Разделы, которые пригодятся на каждом шаге</h2>
        <ul className="flex flex-col gap-1.5 text-[14px]">
          <li>
            <Link href="/katalog" className="text-accent hover:underline">
              Каталог анкет участников
            </Link>{' '}
            - условия обмена по всем площадкам.
          </li>
          <li>
            <Link href="/set/telegram" className="text-accent hover:underline">
              Разбор обмена в Telegram
            </Link>{' '}
            и других площадок: форматы и сроки размещения.
          </li>
          <li>
            <Link href="/voprosy-otvety" className="text-accent hover:underline">
              Вопросы и ответы
            </Link>{' '}
            - проверка охвата, отчётность, оформление сделки.
          </li>
          <li>
            <Link href="/dobavit-ofert" className="text-accent hover:underline">
              Добавить оффер
            </Link>{' '}
            - анкета появляется в каталоге сразу после проверки формы.
          </li>
        </ul>
      </section>

      <p className="disclaimer">
        Материалы сервиса носят ознакомительный характер и не заменяют консультацию юриста или бухгалтера по
        конкретной сделке. Обязанности по маркировке рекламы и отчётности стороны определяют самостоятельно.
      </p>
    </div>
  );
}
