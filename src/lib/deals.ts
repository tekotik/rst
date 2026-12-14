'use client';

import { useSyncExternalStore } from 'react';
import type { Offer, PartnerNetwork } from '@/lib/types';

const DEALS_KEY = 'rst_barter_deals_v2';
const OFFER_KEY = 'rst_user_offer_v2';
const CHANGE_EVENT = 'rst-storage-change';

export interface UserOfferDraft {
  brandName: string;
  handle: string;
  network: PartnerNetwork;
  title: string;
  essence: string;
  format: string;
  reach: number;
}

export interface DealSnapshot {
  slug: string;
  name: string;
  handle: string;
  network: PartnerNetwork;
  title: string;
  format: string;
  reach: number;
}

export interface Deal {
  id: string;
  code: string;
  createdAt: string;
  userOffer: UserOfferDraft;
  partner: DealSnapshot;
}

export const DEFAULT_USER_OFFER: UserOfferDraft = {
  brandName: 'PayFlow Card',
  handle: '@payflow_ru',
  network: 'Telegram',
  title: 'Нативная интеграция финтех-карты с кешбэком до 10%',
  essence: 'Разместим ваш креатив в закрепленном посте на 24 часа с переходом по UTM.',
  format: 'Пост и закреп 24 часа',
  reach: 24500,
};

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function readDeals(): Deal[] {
  try {
    const raw = window.localStorage.getItem(DEALS_KEY);
    const parsed = raw ? (JSON.parse(raw) as Deal[]) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readUserOffer(): UserOfferDraft {
  try {
    const raw = window.localStorage.getItem(OFFER_KEY);
    return raw ? { ...DEFAULT_USER_OFFER, ...(JSON.parse(raw) as UserOfferDraft) } : DEFAULT_USER_OFFER;
  } catch {
    return DEFAULT_USER_OFFER;
  }
}

function emit() {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useDeals(): Deal[] {
  const raw = useSyncExternalStore(
    subscribe,
    () => window.localStorage.getItem(DEALS_KEY) ?? '[]',
    () => '[]',
  );
  try {
    const parsed = JSON.parse(raw) as Deal[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useUserOffer(): UserOfferDraft {
  const raw = useSyncExternalStore(
    subscribe,
    () => window.localStorage.getItem(OFFER_KEY) ?? '',
    () => '',
  );
  try {
    return raw ? { ...DEFAULT_USER_OFFER, ...(JSON.parse(raw) as UserOfferDraft) } : DEFAULT_USER_OFFER;
  } catch {
    return DEFAULT_USER_OFFER;
  }
}

export function saveUserOffer(draft: UserOfferDraft) {
  try {
    window.localStorage.setItem(OFFER_KEY, JSON.stringify(draft));
    emit();
  } catch {
    // Переполнение хранилища браузера не должно ломать работу с каталогом.
  }
}

export function createDeal(partner: DealSnapshot): Deal {
  const deals = readDeals();
  const userOffer = readUserOffer();
  const deal: Deal = {
    id: `deal-${Date.now()}-${partner.slug}`,
    code: `RST-${101 + deals.length}`,
    createdAt: new Date().toISOString(),
    userOffer,
    partner,
  };
  try {
    window.localStorage.setItem(DEALS_KEY, JSON.stringify([deal, ...deals]));
    emit();
  } catch {
    // Хранилище браузера может быть переполнено: на работу с каталогом это не влияет.
  }
  return deal;
}

export function cancelDeal(id: string) {
  const next = readDeals().filter((deal) => deal.id !== id);
  try {
    window.localStorage.setItem(DEALS_KEY, JSON.stringify(next));
    emit();
  } catch {
    // Хранилище браузера может быть переполнено: на работу с каталогом это не влияет.
  }
}

export function dealFor(deals: Deal[], slug: string): Deal | undefined {
  return deals.find((deal) => deal.partner.slug === slug);
}

export function partnerSnapshot(offer: Offer): DealSnapshot {
  return {
    slug: offer.slug,
    name: offer.name,
    handle: offer.handle,
    network: offer.network,
    title: offer.title,
    format: offer.format,
    reach: offer.reach,
  };
}

export function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
}
