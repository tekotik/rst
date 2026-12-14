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

  const input: OfferInput = {
    name: field('name'),
    handle: field('handle'),
    network: field('network') as PartnerNetwork,
    topic: field('topic'),
    title: field('title'),
    summary: field('summary'),
    format: field('format'),
    reach: Number(field('reach')),
    seeking: field('seeking'),
    contact: field('contact'),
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
