'use server';

import { revalidatePath } from 'next/cache';
import { addUserOffer } from '@/lib/store';
import type { OfferInput, PartnerNetwork } from '@/lib/types';

export interface FormState {
  status: 'idle' | 'ok' | 'error';
  errors: string[];
  slug?: string;
}

export const EMPTY_STATE: FormState = { status: 'idle', errors: [] };

export async function submitOfferAction(prev: FormState, formData: FormData): Promise<FormState> {
  const field = (name: string) => String(formData.get(name) ?? '').trim();

  // Поле-ловушка: видимость только для ботов, люди его не заполняют.
  if (field('company')) {
    return { status: 'error', errors: ['Не удалось отправить анкету. Попробуйте ещё раз.'] };
  }

  const handle = field('handle');
  const network = field('network') as PartnerNetwork;

  const input: OfferInput = {
    name: field('name') || handle.replace(/^@/, ''),
    handle,
    network,
    topic: field('topic') || network,
    title: field('title'),
    summary: field('summary'),
    format: field('format'),
    reach: Number(field('reach')) || 0,
    seeking: field('seeking') || 'Ответное размещение',
    contact: field('contact') || handle,
    city: field('city'),
  };

  const result = await addUserOffer(input);

  if (!result.ok || !result.offer) {
    return { status: 'error', errors: result.errors };
  }

  revalidatePath('/katalog');
  revalidatePath('/');

  return { status: 'ok', errors: [], slug: result.offer.slug };
}
