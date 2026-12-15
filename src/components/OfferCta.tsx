'use client';

import { contactHref, contactLabel, contactProps } from '@/lib/format';
import MatchButton from '@/components/MatchButton';
import { useMyOffers } from '@/lib/deals';
import type { Offer } from '@/lib/types';

/**
 * Блок действия на анкете: для чужой анкеты это отправка предложения, для своей -
 * пусто, потому что правка своей анкеты показана отдельной плашкой выше.
 */
export default function OfferCta({ offer }: { offer: Offer }) {
  const mine = useMyOffers();
  if (mine.some((item) => item.slug === offer.slug)) return null;

  return (
    <div className="rounded-2xl bg-white border border-line p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <p className="font-display text-[15px] font-semibold text-ink">Отправить предложение этой площадке</p>
        <p className="text-[13px] text-muted mt-0.5">Сделка появится в «Моих сделках» и сохранится в этом браузере.</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {contactHref(offer.contact) && (
          <a {...contactProps(offer.contact)} className="btn-outline relative z-10 whitespace-nowrap">
            Написать {contactLabel(offer.contact)}
          </a>
        )}
        <MatchButton offer={offer} />
      </div>
    </div>
  );
}
