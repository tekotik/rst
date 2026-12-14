import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { RULES_SECTIONS } from '@/content/soderzhimoe';
import StaticPage from '@/components/StaticPage';

export const metadata = pageMeta({
  title: 'Правила площадки РСТ: требования к анкетам участников',
  description:
    'Что размещается в каталоге бартерных предложений, какие данные обязательны в анкете, за что анкета снимается с публикации и как участники решают спор по сделке.',
  path: '/pravila',
  keywords: ['правила каталога бартера', 'требования к анкете участника', 'удаление анкеты из каталога рекламы'],
});

export default function PravilaPage() {
  return (
    <StaticPage
      eyebrow="Документ"
      title="Правила площадки"
      lead="Правила касаются только каталога анкет: что можно публиковать, какие условия должны быть указаны и когда анкета снимается с публикации."
      path="/pravila"
      crumb="Правила"
      sections={RULES_SECTIONS}
    >
      <p className="text-[14px] text-ink-soft">
        С условиями обработки данных можно ознакомиться в разделе{' '}
        <Link href="/obrabotka-dannyh" className="text-accent hover:underline">
          обработка данных
        </Link>
        .
      </p>
    </StaticPage>
  );
}
