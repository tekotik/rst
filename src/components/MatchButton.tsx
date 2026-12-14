'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeftRight, CheckCircle2 } from 'lucide-react';
import { createDeal, dealFor, partnerSnapshot, useDeals } from '@/lib/deals';
import type { Offer } from '@/lib/types';

export default function MatchButton({ offer }: { offer: Offer }) {
  const deals = useDeals();
  const existing = dealFor(deals, offer.slug);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function handleMatch() {
    if (existing) return;
    const deal = createDeal(partnerSnapshot(offer));
    setToast(deal.code);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 4500);
  }

  return (
    <>
      {existing ? (
        <a
          href="#sdelki"
          className="relative z-10 min-h-[40px] px-3.5 rounded-xl inline-flex items-center justify-center gap-1.5 bg-[#ecfdf5] border border-[#bbf7d0] text-success text-[13px] font-semibold whitespace-nowrap"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          Сделка {existing.code}
        </a>
      ) : (
        <button
          type="button"
          onClick={handleMatch}
          className="relative z-10 min-h-[40px] px-3.5 rounded-xl inline-flex items-center justify-center gap-1.5 bg-accent hover:bg-accent-dark active:scale-[0.98] text-white text-[13px] font-semibold whitespace-nowrap transition-colors"
        >
          <ArrowLeftRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          Отправить предложение
        </button>
      )}

      {toast && (
        <div role="status" aria-live="polite" className="fixed bottom-4 left-3 right-3 sm:left-auto sm:right-6 sm:w-[380px] z-50">
          <div className="rst-rise bg-ink text-white rounded-2xl p-3.5 shadow-xl flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold truncate">Сделка {toast} сформирована</p>
              <p className="text-[11px] text-white/75 truncate">
                {offer.name} · {offer.network}
              </p>
            </div>
            <a href="#sdelki" onClick={() => setToast(null)} className="min-h-[36px] px-3 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-medium inline-flex items-center shrink-0">
              Открыть
            </a>
          </div>
        </div>
      )}
    </>
  );
}
