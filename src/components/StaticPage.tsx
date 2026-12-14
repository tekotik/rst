import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { breadcrumbsJsonLd } from '@/lib/seo';

interface StaticPageProps {
  eyebrow: string;
  title: string;
  lead: string;
  path: string;
  crumb: string;
  sections: readonly { heading: string; paragraphs: readonly string[]; list?: readonly string[] }[];
  children?: React.ReactNode;
}

export default function StaticPage({ eyebrow, title, lead, path, crumb, sections, children }: StaticPageProps) {
  return (
    <div className="mx-auto max-w-[900px] px-4 sm:px-6 py-6 lg:py-10 flex flex-col gap-8">
      <Breadcrumbs items={[]} current={crumb} />
      <JsonLd data={breadcrumbsJsonLd([{ name: crumb, url: path }])} />

      <header className="flex flex-col gap-3">
        <p className="text-[13px] text-muted">{eyebrow}</p>
        <h1 className="font-display text-[28px] sm:text-[34px] font-bold tracking-tight leading-[1.15]">{title}</h1>
        <p className="text-[15px] text-ink-soft leading-relaxed max-w-[76ch]">{lead}</p>
      </header>

      <article className="prose-rst">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            {section.list && section.list.length > 0 && (
              <ul>
                {section.list.map((item) => (
                  <li key={item.slice(0, 24)}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>

      {children}
    </div>
  );
}
