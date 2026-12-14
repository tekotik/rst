import Link from 'next/link';

export interface Crumb {
  name: string;
  url: string;
}

export default function Breadcrumbs({ items, current }: { items: Crumb[]; current: string }) {
  return (
    <nav aria-label="Хлебные крошки" className="text-[13px] text-muted">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        <li>
          <Link href="/" className="hover:text-ink">
            Главная
          </Link>
          <span aria-hidden="true" className="ml-1.5">
            /
          </span>
        </li>
        {items.map((item) => (
          <li key={item.url}>
            <Link href={item.url} className="hover:text-ink">
              {item.name}
            </Link>
            <span aria-hidden="true" className="ml-1.5">
              /
            </span>
          </li>
        ))}
        <li aria-current="page" className="text-ink-soft">
          {current}
        </li>
      </ol>
    </nav>
  );
}
