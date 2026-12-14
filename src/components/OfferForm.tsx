'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { submitOfferAction, EMPTY_STATE } from '@/app/dobavit-ofert/action';
import { NETWORK_OPTIONS } from '@/content/offers';

const FIELD = 'w-full min-h-[44px] px-3 py-2.5 bg-white border border-[#E5E5E0] rounded-xl text-[14px] text-ink placeholder:text-[#9B9B94] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15';
const LABEL = 'text-[13px] font-semibold text-ink';
const HINT = 'text-[12px] text-muted leading-snug';

function Field({
  name,
  label,
  hint,
  children,
}: {
  name: string;
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className={LABEL}>
        {label}
      </label>
      {children}
      {hint && <p className={HINT}>{hint}</p>}
    </div>
  );
}

export default function OfferForm() {
  const [state, formAction, pending] = useActionState(submitOfferAction, EMPTY_STATE);

  if (state.status === 'ok' && state.slug) {
    return (
      <div className="bg-[#ECFDF5] border border-[#BBF7D0] rounded-2xl p-5 flex flex-col gap-2">
        <h2 className="font-display text-base font-bold text-[#15803D]">Анкета опубликована</h2>
        <p className="text-[14px] text-[#166534]">
          Предложение видно в каталоге. Страница обновится в течение минуты.
        </p>
        <Link
          href={`/katalog/${state.slug}`}
          className="self-start min-h-[44px] px-4 inline-flex items-center rounded-xl bg-[#15803D] text-white text-[13px] font-semibold"
        >
          Открыть анкету
        </Link>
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

      <Field name="name" label="Название площадки" hint="Как вас искать в каталоге: название канала, бренда или сообщества.">
        <input id="name" name="name" className={FIELD} required minLength={2} maxLength={60} autoComplete="organization" />
      </Field>

      <Field name="handle" label="Адрес профиля" hint="Ссылка или ник: по нему партнёр проверяет площадку до сделки.">
        <input id="handle" name="handle" className={FIELD} required minLength={2} maxLength={60} />
      </Field>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field name="network" label="Площадка">
          <select id="network" name="network" className={FIELD} required defaultValue="">
            <option value="" disabled>
              Выберите площадку
            </option>
            {NETWORK_OPTIONS.map((network) => (
              <option key={network} value={network}>
                {network}
              </option>
            ))}
          </select>
        </Field>

        <Field name="topic" label="Тематика" hint="Одна тема: по ней подбор похожих анкет.">
          <input id="topic" name="topic" className={FIELD} required minLength={2} maxLength={40} placeholder="кофе, разработка, финансы" />
        </Field>
      </div>

      <Field name="reach" label="Средний охват публикации" hint="Число просмотров или прочтений за последние недели, без прогнозов.">
        <input id="reach" name="reach" type="number" inputMode="numeric" className={FIELD} required min={500} max={50000000} step={100} />
      </Field>

      <Field
        name="title"
        label="Заголовок предложения"
        hint="Что именно вы готовы разместить: коротко и по делу."
      >
        <input id="title" name="title" className={FIELD} required minLength={10} maxLength={120} />
      </Field>

      <Field
        name="summary"
        label="Условия обмена"
        hint="От 30 знаков: формат, объём, сроки, что нужно от партнёра."
      >
        <textarea id="summary" name="summary" rows={4} className={FIELD} required minLength={30} maxLength={400} />
      </Field>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field name="format" label="Формат размещения" hint="Например: пост в канале, короткий ролик, статья.">
          <input id="format" name="format" className={FIELD} required minLength={3} maxLength={60} />
        </Field>

        <Field name="seeking" label="Что хотите получить взамен" hint="Площадка и формат ответного размещения.">
          <input id="seeking" name="seeking" className={FIELD} required minLength={3} maxLength={120} />
        </Field>
      </div>

      <Field name="contact" label="Контакт для связи" hint="Ник в мессенджере или почта: виден только в вашей анкете.">
        <input id="contact" name="contact" className={FIELD} required minLength={3} maxLength={80} />
      </Field>

      <Field name="city" label="Город" hint="Необязательно: помогает подобрать партнёра с офлайном.">
        <input id="city" name="city" className={FIELD} maxLength={40} />
      </Field>

      <div aria-hidden="true" className="absolute left-[-9999px] h-0 overflow-hidden">
        <label htmlFor="company">Оставьте пустым</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full sm:w-auto self-start min-h-[48px] px-6 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-[14px] font-semibold"
      >
        {pending ? 'Отправляем...' : 'Опубликовать анкету'}
      </button>

      <p className={HINT}>
        Публикуя анкету, вы соглашаетесь с тем, что условия обмена стороны согласовывают сами. Требования к анкетам -
        в разделе{' '}
        <Link href="/pravila" className="text-accent hover:underline">
          правила площадки
        </Link>
        .
      </p>
    </form>
  );
}
