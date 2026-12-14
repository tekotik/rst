import { pageMeta } from '@/lib/seo';
import { PRIVACY_SECTIONS } from '@/content/soderzhimoe';
import StaticPage from '@/components/StaticPage';

export const metadata = pageMeta({
  title: 'Обработка данных участников каталога',
  description:
    'Какие данные принимает форма анкеты, где они хранятся, как используются и как удалить свою анкету из каталога бартерных предложений РСТ.',
  path: '/obrabotka-dannyh',
  keywords: ['обработка данных каталог анкет', 'удалить анкету бартер', 'персональные данные рст'],
});

export default function ObrabotkaPage() {
  return (
    <StaticPage
      eyebrow="Документ"
      title="Обработка данных"
      lead="Сервис принимает минимум сведений, необходимых для публикации анкеты участника, и не передаёт их третьим лицам."
      path="/obrabotka-dannyh"
      crumb="Обработка данных"
      sections={PRIVACY_SECTIONS}
    />
  );
}
