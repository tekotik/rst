'use client';

import Link from 'next/link';
import { cancelDeal, formatDate, useDeals } from '@/lib/deals';
import { formatReach } from '@/lib/format';

export default function DealsTray() {
  const deals = useDeals();

  return (
    <section id="sdelki" aria-label="Мои сделки" className="bg-white border border-line rounded-2xl p-4 shadow-xs scroll-mt-24">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h2 className="font-display text-[13px] font-semibold text-ink">Мои сделки</h2>
        <span className="tabular-nums text-[13px] text-ink-soft">{deals.length}</span>
      </div>

      {deals.length === 0 ? (
        <p className="text-[13px] text-muted leading-relaxed">
          Отправьте предложение участнику каталога - сделка появится в этом списке.
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {deals.map((deal) => (
            <li key={deal.id} className="rounded-xl bg-paper border border-line-soft p-3 flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="tabular-nums font-semibold text-success">#{deal.code}</span>
                <span className="text-muted">{formatDate(deal.createdAt)}</span>
              </div>
              <Link href={`/katalog/${deal.partner.slug}`} className="text-[13px] font-medium text-ink hover:text-accent">
                {deal.partner.name}
              </Link>
              <p className="text-[11px] text-muted tabular-nums">
                {deal.partner.network} · охват {formatReach(deal.partner.reach)} · {deal.partner.format}
              </p>
              <div className="pt-1.5 mt-0.5 border-t border-line-soft flex justify-end">
                <button
                  type="button"
                  onClick={() => cancelDeal(deal.id)}
                  className="text-[12px] text-muted hover:text-ink underline underline-offset-2"
                >
                  Отозвать
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
