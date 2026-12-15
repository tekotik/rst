'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Pencil, Plus } from 'lucide-react';
import NetworkIcon from '@/components/NetworkIcon';
import { startEditingOffer, useMyOffers } from '@/lib/deals';
import { formatReach } from '@/lib/format';

/**
 * Статус своей анкеты на мобильной: строка живёт внутри шапки и закрепляется вместе с ней,
 * поэтому действие доступно с любого экрана каталога.
 */
export default function MyOfferBar() {
  const mine = useMyOffers();
  const path = usePathname();

  if (path === '/dobavit-ofert') return null;

  const offer = mine[0];

  return (
    <div className="lg:hidden -mx-4 px-4 py-2 border-t border-line bg-white flex items-center gap-2">
      {offer ? (
        <>
          <Link href={`/katalog/${offer.slug}`} className="min-w-0 flex items-center gap-1.5 text-[13px]">
            <NetworkIcon network={offer.network} className="w-3.5 h-3.5 text-muted" />
            <span className="truncate font-medium text-ink">{offer.name}</span>
            <span className="shrink-0 text-muted tabular-nums">{formatReach(offer.reach)}</span>
          </Link>
          {mine.length > 1 && (
            <Link href="/katalog" className="shrink-0 text-[12px] text-muted tabular-nums">
              +{mine.length - 1}
            </Link>
          )}
          <Link
            href="/dobavit-ofert"
            onClick={() => startEditingOffer(offer.slug)}
            className="ml-auto shrink-0 min-h-[34px] px-3 rounded-xl bg-ink text-white text-[12px] font-semibold inline-flex items-center gap-1.5"
          >
            <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
            Обновить
          </Link>
        </>
      ) : (
        <>
          <p className="min-w-0 text-[13px] text-muted">Моей анкеты в каталоге нет</p>
          <Link
            href="/dobavit-ofert"
            className="ml-auto shrink-0 min-h-[34px] px-3 rounded-xl bg-ink text-white text-[12px] font-semibold inline-flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            Добавить анкету
          </Link>
        </>
      )}
    </div>
  );
}
