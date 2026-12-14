import Link from 'next/link';
import { notFound } from 'next/navigation';
import { pageMeta, articleJsonLd, faqJsonLd, breadcrumbsJsonLd } from '@/lib/seo';
import { ARTICLES } from '@/content/statei';
import { translit } from '@/lib/translit';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';

export const revalidate = 3600;

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = ARTICLES.find((item) => item.slug === slug);
  if (!article) return {};
  return pageMeta({
    title: article.title,
    description: article.description,
    path: `/statei/${article.slug}`,
    keywords: article.keywords,
    ogType: 'article',
    publishedTime: article.updated,
    modifiedTime: article.updated,
  });
}

export default async function StateiaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = ARTICLES.find((item) => item.slug === slug);
  if (!article) notFound();

  const path = `/statei/${article.slug}`;
  const related = ARTICLES.filter((item) => item.slug !== article.slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-[900px] px-4 sm:px-6 py-6 lg:py-10 flex flex-col gap-8">
      <Breadcrumbs
        items={[{ name: 'Статьи', url: '/statei' }]}
        current={article.h1}
      />
      <JsonLd
        data={[
          articleJsonLd(article, path),
          faqJsonLd(article.faq),
          breadcrumbsJsonLd([
            { name: 'Статьи', url: '/statei' },
            { name: article.h1, url: path },
          ]),
        ]}
      />

      <header className="flex flex-col gap-3">
        <h1 className="font-display text-[28px] sm:text-[36px] font-bold tracking-tight leading-[1.15] text-balance">
          {article.h1}
        </h1>
        <p className="text-[17px] text-ink leading-relaxed max-w-[76ch]">{article.lead}</p>
        <p className="text-[12px] text-muted tabular-nums">
          Обновлено {article.updated} · чтение около {article.readingMinutes} мин
        </p>
      </header>

      <nav aria-label="Содержание статьи" className="bg-white border border-line rounded-2xl p-4">
        <p className="font-display text-[13px] font-semibold text-ink mb-2">Содержание</p>
        <ol className="flex flex-col gap-1.5 text-[14px]">
          {article.sections.map((section, index) => (
            <li key={section.heading}>
              <Link href={`#${translit(section.heading)}`} className="text-accent hover:underline">
                {index + 1}. {section.heading}
              </Link>
            </li>
          ))}
        </ol>
      </nav>

      <article className="prose-rst">
        {article.sections.map((section) => {
          const id = translit(section.heading);
          return (
            <section key={id} id={id} className="scroll-mt-24">
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 30)}>{paragraph}</p>
              ))}
              {section.list && section.list.length > 0 && (
                <ul>
                  {section.list.map((item) => (
                    <li key={item.slice(0, 30)}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}

        <section id="voprosy" className="scroll-mt-24">
          <h2>Вопросы и ответы</h2>
          <dl className="flex flex-col gap-4">
            {article.faq.map((item) => (
              <div key={item.q}>
                <dt className="font-semibold text-ink mb-1">{item.q}</dt>
                <dd>{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </article>

      <section className="rounded-2xl bg-white border border-line p-5 flex flex-col gap-2">
        <h2 className="font-display text-lg font-bold text-ink">Где подобрать партнёра для обмена</h2>
        <p className="text-[14px] text-ink-soft leading-relaxed">
          Условия обмена собраны в каталоге: площадка, тематика, формат, средний охват и предмет обмена у каждой
          анкеты. Добавить свою анкету можно за пару минут.
        </p>
        <div className="flex flex-wrap gap-4 pt-1 text-[14px]">
          <Link href="/katalog" className="text-accent hover:underline font-medium">
            Открыть каталог
          </Link>
          <Link href="/dobavit-ofert" className="text-accent hover:underline font-medium">
            Добавить оффер
          </Link>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-line pt-6">
          <h2 className="font-display text-xl font-bold text-ink mb-3">Похожие материалы</h2>
          <ul className="flex flex-col gap-2.5">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/statei/${item.slug}`} className="text-[15px] text-accent hover:underline">
                  {item.h1}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
