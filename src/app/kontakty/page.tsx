import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';
import StaticPage from '@/components/StaticPage';

export const metadata = pageMeta({
  title: 'Контакты РСТ: связь по анкетам и сделкам',
  description:
    'Контакты сервиса РСТ для участников каталога: правка или удаление анкеты, вопросы к условиям обмена, сообщения о невыполненной сделке.',
  path: '/kontakty',
  keywords: ['контакты рст бартер', 'удалить анкету каталога', 'жалоба на участника бартера'],
});

const CONTACT_SECTIONS = [
  {
    heading: 'По каким вопросам обращаться',
    paragraphs: [
      'Напишите, если нужно исправить анкету, снять её с публикации или сообщить, что партнёр не выполнил согласованные условия обмена. Для сообщения о сделке приложите переписку и скриншоты публикаций: по ним решение принимается быстрее.',
    ],
  },
  {
    heading: 'Сроки ответа',
    paragraphs: [
      'Правки и удаление анкеты выполняются по запросу владельца площадки, как правило в течение рабочего дня. Вопросы по содержанию чужих анкет рассматриваются после проверки условий обмена.',
    ],
  },
] as const;

export default function KontaktyPage() {
  const hasContacts = Boolean(SITE.contacts.email || SITE.contacts.telegram);

  return (
    <StaticPage
      eyebrow="Связь с сервисом"
      title="Контакты"
      lead="Через этот раздел участник управляет своей анкетой в каталоге и сообщает о нарушенных условиях обмена."
      path="/kontakty"
      crumb="Контакты"
      sections={CONTACT_SECTIONS}
    >
      <section className="bg-white border border-line rounded-2xl p-5 flex flex-col gap-3">
        <h2 className="font-display text-lg font-bold text-ink">Способы связи</h2>
        {hasContacts ? (
          <ul className="flex flex-col gap-2 text-[14px]">
            {SITE.contacts.email && (
              <li>
                Электронная почта:{' '}
                <a href={`mailto:${SITE.contacts.email}`} className="text-accent hover:underline">
                  {SITE.contacts.email}
                </a>
              </li>
            )}
            {SITE.contacts.telegram && (
              <li>
                Мессенджер:{' '}
                <a href={SITE.contacts.telegram} rel="nofollow" className="text-accent hover:underline">
                  {SITE.contacts.telegram.replace(/^https?:\/\//, '')}
                </a>
              </li>
            )}
          </ul>
        ) : (
          <p className="text-[14px] text-ink-soft">
            Контакт владельца сервиса ещё не опубликован. До его появления анкету можно добавить или обновить через{' '}
            <Link href="/dobavit-ofert" className="text-accent hover:underline">
              форму каталога
            </Link>
            .
          </p>
        )}
        <p className="text-[13px] text-muted">
          Правила каталога и порядок удаления анкет описаны в разделе{' '}
          <Link href="/pravila" className="text-accent hover:underline">
            правила площадки
          </Link>
          .
        </p>
      </section>
    </StaticPage>
  );
}
