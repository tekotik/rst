import { NextResponse } from 'next/server';
import { addUserOffer, updateUserOffer, validate } from '@/lib/store';
import { hashEditKey, isOfferOwner } from '@/lib/owners';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import type { OfferInput } from '@/lib/types';

export async function POST(req: Request) {
  const body = await req.json();
  if (typeof body.company === 'string' && body.company.trim()) return NextResponse.json({ ok: false, errors: ['Не удалось отправить анкету. Попробуйте ещё раз.'] }, { status: 400 });

  const network = (typeof body.network === 'string' && body.network.trim()) || 'Telegram';
  const input: OfferInput = {
    name: typeof body.name === 'string' ? body.name : '',
    handle: typeof body.handle === 'string' ? body.handle : '',
    network,
    topic: typeof body.topic === 'string' ? body.topic : '',
    reach: Number(body.reach) || 0,
    title: typeof body.title === 'string' ? body.title : '',
    summary: typeof body.summary === 'string' ? body.summary : '',
    format: typeof body.format === 'string' ? body.format : '',
    seeking: typeof body.seeking === 'string' ? body.seeking : '',
    contact: typeof body.contact === 'string' ? body.contact : '',
  };

  const slug = typeof body.slug === 'string' ? body.slug.trim() : '';
  const city = typeof body.city === 'string' ? (body.city.trim() || undefined) : undefined;
  if (city) input.city = city;

  // Правка своей анкеты - ключ из куки
  if (slug) {
    const jar = await cookies();
    let map: Record<string, string> = {};
    try { map = JSON.parse(jar.get('rst_my_offers')?.value ?? ''); } catch { /* corrupt cookie */ }
    const editKey = map[slug];
    if (!editKey || !isOfferOwner(slug, hashEditKey(editKey))) {
      return NextResponse.json({ ok: false, errors: ['У вас нет прав на эту анкету'] }, { status: 403 });
    }
    const result = await updateUserOffer(slug, input);
    if (!result.ok) return NextResponse.json(result, { status: 400 });
    const o = result.offer!;
    revalidatePath('/'); revalidatePath('/katalog', 'layout');
    revalidatePath(`/set/${networkSlug(network)}`, 'page');
    revalidatePath('/poisk'); revalidatePath(`/katalog/${slug}`, 'page');
    return NextResponse.json({ ok: true, slug: o.slug, mine: [toMirror(o)] });
  }

  // Новая анкета
  const errors = validate(input);
  if (errors.length) return NextResponse.json({ ok: false, errors }, { status: 400 });

  const result = await addUserOffer(input);
  if (!result.ok || !result.offer) return NextResponse.json(result, { status: 400 });

  const jar = await cookies();
  const map = readOwnersMap(jar.get('rst_my_offers')?.value);
  map[result.offer.slug] = newEditKey();
  jar.set('rst_my_offers', JSON.stringify(map), { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' });

  revalidatePath('/'); revalidatePath('/katalog', 'layout');
  revalidatePath(`/set/${networkSlug(network)}`, 'page'); revalidatePath('/poisk');

  const o = result.offer!;
  return NextResponse.json({ ok: true, slug: o.slug, mine: [toMirror(o)] });
}

function networkSlug(n: string): string {
  if (n.startsWith('tele')) return 'telegram';
  if (n.startsWith('tiktok')) return 'tiktok';
  if (n.startsWith('inst')) return 'instagram';
  return 'threads';
}

function toMirror(o: { slug: string; name: string; handle: string; network: string; topic: string; title: string; summary: string; format: string; reach: number; seeking: string; contact?: string }) {
  return { slug: o.slug, name: o.name, handle: o.handle, network: o.network, topic: o.topic, title: o.title, summary: o.summary, format: o.format, reach: o.reach, seeking: o.seeking, contact: o.contact };
}

// Простые хелперы для владения - дублируют owners.ts без импорта
function newEditKey(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
}

function readOwnersMap(raw?: string): Record<string, string> {
  if (!raw) return {};
  try {
    const entries = JSON.parse(raw);
    if (typeof entries !== 'object' || Array.isArray(entries)) return {};
    return entries;
  } catch { return {}; }
}
