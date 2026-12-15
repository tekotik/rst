'use client';

import Link from 'next/link';
import { Pencil } from 'lucide-react';
import { startEditingOffer, useMyOffers } from '@/lib/deals';

/** Пометка для автора анкеты: правка доступна тому, кто её опубликовал (ключ - в куке браузера). */
export default function MyOfferActions({ slug }: { slug: string }) {
  const mine = useMyOffers();
  if (!mine.some((offer) => offer.slug === slug)) return null;

  return (
    <div className="rounded-2xl border border-line bg-paper p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <p className="font-display text-[14px] font-semibold text-ink">Это ваша анкета</p>
        <p className="text-[13px] text-muted mt-0.5">
          Условия можно поменять в любой момент: страница останется по тому же адресу.
        </p>
      </div>
      <Link
        href="/dobavit-ofert"
        onClick={() => startEditingOffer(slug)}
        className="btn-outline self-start sm:self-auto whitespace-nowrap"
      >
        <Pencil className="w-4 h-4 shrink-0" aria-hidden="true" />
        Обновить условия
      </Link>
    </div>
  );
}
