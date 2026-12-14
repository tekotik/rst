import Link from 'next/link';
import { FOOTER_NAV, SITE } from '@/lib/site';

export default function SiteFooter() {
  const year = 2026;
  return (
    <footer className="mt-16 border-t border-line bg-white">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-10 lg:py-12">
        <div className="grid gap-8 md:grid-cols-[1.3fr_repeat(3,1fr)]">
          <div className="flex flex-col gap-3">
            <span className="font-display text-lg font-bold text-ink">РСТ</span>
            <p className="text-sm text-ink-soft leading-relaxed max-w-[46ch]">
              Бартерная биржа рекламы: канал или бренд размещает анкету с форматом и охватом и подбирает
              партнёра для обмена размещениями без денег.
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-muted">
              <Link href="/feed.xml" className="hover:text-ink">
                Рассылка обновлений
              </Link>
              <Link href="/sitemap.xml" className="hover:text-ink">
                Карта сайта
              </Link>
            </div>
          </div>

          {FOOTER_NAV.map((column) => (
            <nav key={column.heading} aria-label={column.heading}>
              <h2 className="font-display text-[13px] font-semibold text-ink mb-3">{column.heading}</h2>
              <ul className="flex flex-col gap-2 text-[13px] text-ink-soft">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-accent">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-line-soft flex flex-col gap-2 text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.name}. Каталог формируется из анкет участников.
          </p>
          {(SITE.contacts.email || SITE.contacts.telegram) && (
            <p className="flex gap-4">
              {SITE.contacts.email && (
                <a href={`mailto:${SITE.contacts.email}`} className="hover:text-ink">
                  {SITE.contacts.email}
                </a>
              )}
              {SITE.contacts.telegram && (
                <a href={SITE.contacts.telegram} className="hover:text-ink" rel="nofollow">
                  Канал поддержки
                </a>
              )}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
