import Link from 'next/link';
import { Search, Plus } from 'lucide-react';
import { NAV, SITE } from '@/lib/site';

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-line">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <div className="h-14 sm:h-16 flex items-center justify-between gap-6">
          <Link
            href="/"
            aria-label={`${SITE.name}: на главную`}
            className="font-display text-xl font-bold tracking-tight text-ink shrink-0"
          >
            РСТ
            <span className="sr-only"> - бартерная биржа рекламы</span>
          </Link>

          <nav aria-label="Основная навигация" className="hidden lg:flex items-center gap-6 text-sm font-medium text-ink-soft">
            {NAV.slice(0, 5).map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-ink transition-colors whitespace-nowrap">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/poisk"
              aria-label="Поиск по каталогу"
              className="min-h-[38px] w-10 inline-flex items-center justify-center rounded-xl border border-line text-ink-soft hover:border-ink hover:text-ink transition-colors"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/dobavit-ofert"
              className="min-h-[38px] px-3.5 inline-flex items-center gap-1.5 rounded-xl bg-ink hover:bg-[#2a2a28] text-white text-xs sm:text-[13px] font-medium transition-colors active:scale-[0.98]"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Добавить оффер
            </Link>
          </div>
        </div>

        <nav aria-label="Разделы каталога" className="lg:hidden -mx-4 px-4 pb-2.5 flex gap-2 overflow-x-auto scrollbar-none">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="shrink-0 min-h-[34px] inline-flex items-center px-3 rounded-full bg-paper border border-line text-[13px] text-ink-soft"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
