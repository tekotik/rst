import Link from 'next/link';

interface PaginationProps {
  current: number;
  totalPages: number;
  basePath: string;
  params?: Record<string, string>;
}

function href(basePath: string, page: number, params?: Record<string, string>) {
  const search = new URLSearchParams(params);
  if (page > 1) search.set('str', String(page));
  const q = search.toString();
  return q ? `${basePath}?${q}` : basePath;
}

/**
 * Ссылки, а не кнопка с обработчиком: поисковик должен видеть следующие страницы
 * и переходить по ним без выполнения JavaScript.
 */
export default function Pagination({ current, totalPages, basePath, params }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages: number[] = [];
  for (let p = Math.max(1, current - 2); p <= Math.min(totalPages, current + 2); p += 1) pages.push(p);
  if (!pages.includes(1)) pages.unshift(1);
  if (!pages.includes(totalPages)) pages.push(totalPages);
  const ordered = [...new Set(pages)].sort((a, b) => a - b);

  return (
    <nav aria-label="Страницы каталога" className="flex flex-wrap items-center gap-1.5">
      {current > 1 && (
        <Link
          href={href(basePath, current - 1, params)}
          rel="prev"
          className="min-h-[38px] px-3 rounded-xl border border-line text-[13px] text-ink-soft hover:border-ink hover:text-ink"
        >
          Назад
        </Link>
      )}
      {ordered.map((page, index) => {
        const prev = ordered[index - 1];
        const gap = prev !== undefined && page - prev > 1;
        return (
          <span key={page} className="inline-flex items-center gap-1.5">
            {gap && <span className="px-1 text-muted" aria-hidden="true">…</span>}
            {page === current ? (
              <span
                aria-current="page"
                className="min-h-[38px] px-3 inline-flex items-center rounded-xl bg-ink text-white text-[13px] font-medium tabular-nums"
              >
                {page}
              </span>
            ) : (
              <Link
                href={href(basePath, page, params)}
                className="min-h-[38px] px-3 inline-flex items-center rounded-xl border border-line text-[13px] tabular-nums text-ink-soft hover:border-ink hover:text-ink"
              >
                {page}
              </Link>
            )}
          </span>
        );
      })}
      {current < totalPages && (
        <Link
          href={href(basePath, current + 1, params)}
          rel="next"
          className="min-h-[38px] px-3 rounded-xl border border-line text-[13px] text-ink-soft hover:border-ink hover:text-ink"
        >
          Вперёд
        </Link>
      )}
    </nav>
  );
}
