import Image from 'next/image';
import Link from 'next/link';
import { formatReach } from '@/lib/offers';
import MatchButton from '@/components/MatchButton';
import type { Offer } from '@/lib/types';

interface OfferCardProps {
  offer: Offer;
  /** Первые карточки грузятся сразу: это LCP-элемент главной страницы. */
  eager?: boolean;
}

export default function OfferCard({ offer, eager = false }: OfferCardProps) {
  return (
    <article className="relative group bg-white border border-line rounded-2xl overflow-hidden flex flex-col shadow-xs transition-colors duration-150 hover:border-[#d4d4ce]">
      {offer.image ? (
        <div className="relative w-full aspect-[16/9] bg-[#eeeeea] border-b border-line-soft overflow-hidden">
          <Image
            src={offer.image.src}
            alt={offer.image.alt}
            width={offer.image.width}
            height={offer.image.height}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 380px"
            loading={eager ? 'eager' : 'lazy'}
            priority={eager}
            className="object-cover"
          />
        </div>
      ) : (
        <div
          className="w-full px-4 py-3.5 border-b border-line-soft flex items-center justify-between gap-3"
          style={{ backgroundColor: offer.theme.bg, color: offer.theme.ink }}
        >
          <div className="min-w-0 flex flex-col gap-0.5">
            <span className="text-[11px] font-medium opacity-75 truncate">{offer.theme.tag}</span>
            <p className="font-display text-sm font-semibold truncate">{offer.theme.headline}</p>
          </div>
          <span className="w-2.5 h-8 rounded-full shrink-0" style={{ backgroundColor: offer.theme.accent }} aria-hidden="true" />
        </div>
      )}

      <div className="p-3.5 sm:p-4 flex flex-col gap-2.5 flex-1">
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-muted">
          <span className="font-medium text-ink">{offer.network}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate max-w-[170px]">{offer.name}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">охват {formatReach(offer.reach)}</span>
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="font-display text-[15px] sm:text-base font-semibold text-ink leading-snug text-balance">
            <Link href={`/katalog/${offer.slug}`} className="after:absolute after:inset-0 after:content-['']">
              {offer.title}
            </Link>
          </h3>
          <p className="text-[13px] text-ink-soft leading-relaxed line-clamp-3">{offer.summary}</p>
        </div>

        <p className="text-xs text-muted">
          <span className="text-ink-soft font-medium">Ищет взамен:</span> {offer.seeking}
        </p>

        <div className="pt-3 mt-auto border-t border-line-soft flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
          <div className="flex items-center gap-1.5 text-xs text-muted tabular-nums">
            <span className="text-ink-soft">{offer.format}</span>
            <span aria-hidden="true">·</span>
            <span>вовлеченность {offer.engagement}</span>
          </div>
          <MatchButton offer={offer} />
        </div>
      </div>
    </article>
  );
}
