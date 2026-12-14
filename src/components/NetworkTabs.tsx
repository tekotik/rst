import Link from 'next/link';
import { NETWORKS } from '@/lib/site';

export default function NetworkTabs({ active }: { active?: string }) {
  return (
    <nav aria-label="Площадки" className="-mx-4 px-4 sm:mx-0 sm:px-0 flex gap-2 overflow-x-auto scrollbar-none">
      <Link
        href="/katalog"
        aria-current={active === 'Все' ? 'page' : undefined}
        className={
          active === 'Все'
            ? 'shrink-0 min-h-[40px] px-3.5 rounded-xl bg-ink text-white text-[13px] font-medium inline-flex items-center'
            : 'shrink-0 min-h-[40px] px-3.5 rounded-xl bg-white border border-line text-[13px] text-ink-soft inline-flex items-center hover:border-ink hover:text-ink'
        }
      >
        Все площадки
      </Link>
      {NETWORKS.map((network) => {
        const isActive = active === network.name;
        return (
          <Link
            key={network.slug}
            href={`/set/${network.slug}`}
            aria-current={isActive ? 'page' : undefined}
            className={
              isActive
                ? 'shrink-0 min-h-[40px] px-3.5 rounded-xl bg-ink text-white text-[13px] font-medium inline-flex items-center'
                : 'shrink-0 min-h-[40px] px-3.5 rounded-xl bg-white border border-line text-[13px] text-ink-soft inline-flex items-center hover:border-ink hover:text-ink'
            }
          >
            {network.name}
          </Link>
        );
      })}
    </nav>
  );
}
