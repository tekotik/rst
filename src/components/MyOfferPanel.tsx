'use client';

import { useState } from 'react';
import { Pencil } from 'lucide-react';
import { DEFAULT_USER_OFFER, saveUserOffer, useUserOffer } from '@/lib/deals';
import { formatReach } from '@/lib/format';
import type { PartnerNetwork } from '@/lib/types';

const NETWORKS: PartnerNetwork[] = ['Telegram', 'TikTok', 'YouTube', 'Instagram', 'VK', 'Дзен'];

const field =
  'w-full min-h-[42px] px-3 rounded-xl bg-white border border-line text-[13px] text-ink focus:border-accent focus:outline-none';
const label = 'text-[11px] font-medium text-muted block mb-1';

export default function MyOfferPanel() {
  const offer = useUserOffer();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(offer);

  function startEditing() {
    setDraft(offer);
    setEditing(true);
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    saveUserOffer({
      ...draft,
      brandName: draft.brandName.trim() || DEFAULT_USER_OFFER.brandName,
      reach: Number.isFinite(Number(draft.reach)) ? Math.round(Number(draft.reach)) : DEFAULT_USER_OFFER.reach,
    });
    setEditing(false);
  }

  return (
    <section aria-label="Моя анкета" className="bg-white border border-line rounded-2xl overflow-hidden shadow-xs">
      <div className="px-4 py-3 bg-ink text-white flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] text-white/70">Ваша анкета участника</p>
          <p className="font-display text-sm font-semibold truncate">{offer.brandName}</p>
        </div>
        {!editing && (
          <button
            type="button"
            onClick={startEditing}
            aria-label="Изменить анкету"
            className="min-h-[32px] w-8 inline-flex items-center justify-center rounded-lg bg-white/15 hover:bg-white/25 shrink-0"
          >
            <Pencil className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {editing ? (
        <form onSubmit={handleSubmit} className="p-4 flex flex-col gap-3">
          <div>
            <label className={label} htmlFor="brandName">
              Название бренда или канала
            </label>
            <input id="brandName" className={field} value={draft.brandName} onChange={(e) => setDraft({ ...draft, brandName: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={label} htmlFor="handle">
                Профиль
              </label>
              <input id="handle" className={field} value={draft.handle} onChange={(e) => setDraft({ ...draft, handle: e.target.value })} />
            </div>
            <div>
              <label className={label} htmlFor="network">
                Площадка
              </label>
              <select
                id="network"
                className={field}
                value={draft.network}
                onChange={(e) => setDraft({ ...draft, network: e.target.value as PartnerNetwork })}
              >
                {NETWORKS.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className={label} htmlFor="title">
              Предложение
            </label>
            <input id="title" className={field} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
          </div>
          <div>
            <label className={label} htmlFor="essence">
              Условия размещения
            </label>
            <textarea id="essence" rows={3} className={`${field} py-2.5`} value={draft.essence} onChange={(e) => setDraft({ ...draft, essence: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={label} htmlFor="format">
                Формат
              </label>
              <input id="format" className={field} value={draft.format} onChange={(e) => setDraft({ ...draft, format: e.target.value })} />
            </div>
            <div>
              <label className={label} htmlFor="reach">
                Охват
              </label>
              <input id="reach" type="number" inputMode="numeric" min={500} step={100} className={field} value={draft.reach} onChange={(e) => setDraft({ ...draft, reach: Number(e.target.value) })} />
            </div>
          </div>
          <div className="flex gap-2">
            <button type="submit" className="flex-1 min-h-[42px] rounded-xl bg-accent hover:bg-accent-dark text-white text-[13px] font-semibold">
              Сохранить
            </button>
            <button type="button" onClick={() => setEditing(false)} className="min-h-[42px] px-4 rounded-xl border border-line text-[13px] text-ink-soft">
              Отмена
            </button>
          </div>
        </form>
      ) : (
        <div className="p-4 flex flex-col gap-2.5">
          <p className="text-[13px] text-ink leading-snug font-medium">{offer.title}</p>
          <p className="text-[13px] text-ink-soft leading-relaxed">{offer.essence}</p>
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-muted pt-1 border-t border-line-soft">
            <span className="text-ink font-medium">{offer.network}</span>
            <span aria-hidden="true">·</span>
            <span>{offer.handle}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">охват {formatReach(offer.reach)}</span>
            <span aria-hidden="true">·</span>
            <span>{offer.format}</span>
          </div>
        </div>
      )}
    </section>
  );
}
