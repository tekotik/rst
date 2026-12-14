import { promises as fs } from 'fs';
import path from 'path';
import { translit, uniqueSlug } from '@/lib/translit';
import { SEED_OFFERS } from '@/content/offers';
import type { Offer, OfferInput, PartnerNetwork } from '@/lib/types';
import { NETWORK_OPTIONS } from '@/content/offers';

const DATA_DIR = process.env.RST_DATA_DIR ?? path.join(process.cwd(), 'data');
const USER_FILE = path.join(DATA_DIR, 'offers.user.json');

/** Анкеты, добавленные через форму: лежат отдельным файлом, чтобы пересборка их не стирала. */
export async function readUserOffers(): Promise<Offer[]> {
  try {
    const raw = await fs.readFile(USER_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Offer[];
    return Array.isArray(parsed) ? parsed.filter((o) => o && typeof o.slug === 'string') : [];
  } catch {
    return [];
  }
}

function themeFor(input: OfferInput): Offer['theme'] {
  const dark = /(Telegram|YouTube)/.test(input.network) && input.reach > 45000;
  return {
    bg: dark ? '#141413' : '#F5F5F0',
    ink: dark ? '#FFFFFF' : '#141413',
    accent: '#2563EB',
    tag: `${input.topic}, ${input.network}`,
    headline: input.title.slice(0, 60),
  };
}

export interface AddResult {
  ok: boolean;
  errors: string[];
  offer?: Offer;
}

/**
 * Проверка на стороне сервера: форма доступна из интернета, поэтому длина полей,
 * набор площадок и охват проверяются здесь, а не только в разметке формы.
 */
export function validate(input: Partial<OfferInput>): string[] {
  const errors: string[] = [];
  const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

  if (text(input.name).length < 2 || text(input.name).length > 60) {
    errors.push('Укажите название площадки: от 2 до 60 знаков.');
  }
  if (text(input.handle).length < 2 || text(input.handle).length > 60) {
    errors.push('Укажите адрес профиля: от 2 до 60 знаков.');
  }
  if (!NETWORK_OPTIONS.includes(input.network as PartnerNetwork)) {
    errors.push('Выберите площадку из списка.');
  }
  if (text(input.topic).length < 2 || text(input.topic).length > 40) {
    errors.push('Укажите тематику: от 2 до 40 знаков.');
  }
  if (text(input.title).length < 10 || text(input.title).length > 120) {
    errors.push('Заголовок предложения: от 10 до 120 знаков.');
  }
  if (text(input.summary).length < 30 || text(input.summary).length > 400) {
    errors.push('Описание предложения: от 30 до 400 знаков.');
  }
  if (text(input.format).length < 3 || text(input.format).length > 60) {
    errors.push('Укажите формат размещения: от 3 до 60 знаков.');
  }
  if (text(input.seeking).length < 3 || text(input.seeking).length > 120) {
    errors.push('Опишите, что хотите получить взамен: от 3 до 120 знаков.');
  }
  if (text(input.contact).length < 3 || text(input.contact).length > 80) {
    errors.push('Укажите контакт для связи: от 3 до 80 знаков.');
  }
  const reach = Number(input.reach);
  if (!Number.isFinite(reach) || reach < 500 || reach > 50_000_000) {
    errors.push('Средний охват: число от 500 до 50 000 000.');
  }
  return errors;
}

export async function addUserOffer(input: OfferInput): Promise<AddResult> {
  const errors = validate(input);
  if (errors.length) return { ok: false, errors };

  const existing = await readUserOffers();
  const taken = new Set([...SEED_OFFERS.map((o) => o.slug), ...existing.map((o) => o.slug)]);
  const base = translit(input.name.trim()) || 'ofert';
  const slug = uniqueSlug(base, taken);
  const today = new Date().toISOString().slice(0, 10);

  const offer: Offer = {
    id: `u-${slug}`,
    slug,
    name: input.name.trim(),
    handle: input.handle.trim(),
    network: input.network,
    topic: input.topic.trim(),
    title: input.title.trim(),
    summary: input.summary.trim(),
    giving: [input.format.trim()],
    seeking: input.seeking.trim(),
    format: input.format.trim(),
    reach: Math.round(Number(input.reach)),
    engagement: 'не указано',
    audience: input.topic.trim(),
    city: input.city?.trim() || undefined,
    image: null,
    theme: themeFor(input),
    updatedAt: today,
    demo: false,
  };

  const next = [offer, ...existing];
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${USER_FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(next, null, 2), 'utf8');
  await fs.rename(tmp, USER_FILE);

  return { ok: true, errors: [], offer };
}
