'use client';

import { useActionState, useRef, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { submitOfferAction, EMPTY_STATE } from '@/app/dobavit-ofert/action';

const FIELD = 'w-full min-h-[44px] px-3 py-2.5 bg-white border border-[#E5E5E0] rounded-xl text-[14px] text-ink placeholder:text-[#9B9B94] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15';
const LABEL = 'text-[13px] font-semibold text-ink';

export default function OfferForm() {
  const [state, formAction, pending] = useActionState(submitOfferAction, EMPTY_STATE);
  const router = useRouter();
  const filled = useRef(false);
  const [network, setNetwork] = useState('Telegram');

  // Префилл из ?handle=@Y
  useEffect(() => {
    if (filled.current) return;
    filled.current = true;
    const sp = new URLSearchParams(window.location.search);
    const handle = sp.get('handle');
    const name = sp.get('name');
    if (handle) {
      const el = document.getElementById('handle') as HTMLInputElement;
      if (el) el.value = handle.startsWith('@') ? handle : `@${handle}`;
    }
    if (name) {
      const el = document.getElementById('handle') as HTMLInputElement;
      // Подставим название канала если handle не заполнен
      if (el && !el.value) el.value = `@${name.toLowerCase().replace(/\s+/g, '')}`;
    }
  }, []);

  if (state.status === 'ok' && state.slug) {
    return (
      <div className="bg-[#ECFDF5] border border-[#BBF7D0] rounded-2xl p-5 flex flex-col gap-2">
        <h2 className="font-display text-base font-bold text-[#15803D]">Оффер опубликован</h2>
        <p className="text-[14px] text-[#166534]">Виден в каталоге. Обновится в течение минуты.</p>
        <button
          onClick={() => router.push(`/katalog/${state.slug}`)}
          className="self-start min-h-[44px] px-4 inline-flex items-center rounded-xl bg-[#15803D] text-white text-[13px] font-semibold"
        >
          Открыть
        </button>
      </div>
    );
  }

  return (
    <form action={formAction} className="bg-white border border-[#E5E5E0] rounded-2xl p-4 sm:p-6 flex flex-col gap-4">
      {state.status === 'error' && (
        <div role="alert" className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-3.5">
          <p className="text-[13px] font-semibold text-[#B91C1C] mb-1">Проверьте форму</p>
          <ul className="text-[13px] text-[#B91C1C] flex flex-col gap-0.5 list-disc pl-4">
            {state.errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Площадка */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="network" className={LABEL}>Площадка размещения</label>
        <select
          id="network"
          name="network"
          className={FIELD}
          value={network}
          onChange={(e) => setNetwork(e.target.value)}
          required
        >
          <option value="Telegram">Telegram</option>
          <option value="TikTok">TikTok</option>
          <option value="Instagram">Instagram</option>
          <option value="Threads">Threads</option>
        </select>
      </div>

      {/* Юзернейм */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="handle" className={LABEL}>Юзернейм или канал</label>
        <input
          id="handle"
          name="handle"
          className={FIELD}
          required
          maxLength={60}
          placeholder="@username"
        />
      </div>

      {/* Название (скрытое, генерируется из handle) */}
      <input type="hidden" name="name" value="" />

      {/* Суть оффера */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="title" className={LABEL}>Суть оффера (заголовок)</label>
        <input id="title" name="title" className={FIELD} required maxLength={120} />
      </div>

      {/* Условия бартера */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="summary" className={LABEL}>Условия бартера</label>
        <textarea id="summary" name="summary" rows={4} className={FIELD} required maxLength={400} />
      </div>

      {/* Формат */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="format" className={LABEL}>Формат</label>
        <select id="format" name="format" className={FIELD} required defaultValue="Пост">
          <option value="Пост">Пост</option>
          <option value="Пост + закреп 24ч">Пост + закреп 24ч</option>
        </select>
      </div>

      {/* Охват */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="reach" className={LABEL}>Охват (просмотры)</label>
        <input id="reach" name="reach" type="number" inputMode="numeric" className={FIELD} required min={500} max={50000000} step={100} />
      </div>

      <div aria-hidden="true" className="absolute left-[-9999px] h-0 overflow-hidden">
        <label htmlFor="company">Оставьте пустым</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="submit"
          disabled={pending}
          className="min-h-[48px] px-6 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-[14px] font-semibold"
        >
          {pending ? 'Отправляем...' : 'Опубликовать'}
        </button>
        <button
          type="button"
          onClick={() => router.push('/')}
          className="min-h-[48px] px-6 rounded-xl border border-line bg-white hover:border-ink text-[14px] font-medium text-ink"
        >
          Отмена
        </button>
      </div>
    </form>
  );
}
