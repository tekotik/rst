import { ogPoster } from '@/lib/og';
import { ARTICLES } from '@/content/statei';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

type Params = { slug: string } | Promise<{ slug: string }>;

export default async function OpengraphImage({ params }: { params: Params }) {
  const { slug } = await Promise.resolve(params);
  const article = ARTICLES.find((item) => item.slug === slug);

  if (!article) {
    return ogPoster({ eyebrow: 'Статьи', title: 'Материал не найден' });
  }

  return ogPoster({
    eyebrow: 'Как работает бартер',
    title: article.title,
    meta: [`чтение ${article.readingMinutes} мин`, ...article.keywords.slice(0, 2)],
    note: 'Разбор без обещаний дохода',
  });
}
