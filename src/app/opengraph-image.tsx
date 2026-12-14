import { SITE } from '@/lib/site';
import { ogPoster } from '@/lib/og';

export const alt = `${SITE.name} - ${SITE.tagline}: обмен рекламными размещениями между каналами и брендами`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return ogPoster({
    eyebrow: SITE.tagline,
    title: 'Бартер рекламой: обмен размещениями без бюджета',
    meta: ['Telegram', 'TikTok', 'YouTube', 'Instagram', 'VK', 'Дзен'],
    note: 'Анкеты участников и подбор взаимных условий',
  });
}
