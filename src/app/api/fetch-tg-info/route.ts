import { NextResponse } from 'next/server';

// Прокси-роут для получения данных Telegram-канала (обход CORS).
// Парсит og:title, og:description и og:image со страницы t.me/username
export async function GET(req: Request) {
  const url = new URL(req.url);
  const username = url.searchParams.get('username')?.trim();

  if (!username) {
    return NextResponse.json({ ok: false, error: 'Укажите имя канала' }, { status: 400 });
  }

  const cleanName = username.startsWith('@') ? username.slice(1) : username;
  const tgUrl = `https://t.me/${cleanName}`;

  try {
    const resp = await fetch(tgUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'ru,en;q=0.9',
      },
      cache: 'no-store',
    });

    if (!resp.ok) {
      return NextResponse.json({ ok: false, error: 'Канал не найден или недоступен' }, { status: 404 });
    }

    const html = await resp.text();

    // og:title содержит название канала
    const titleMatch = html.match(/<meta\s+property="og:title"\s+content="(.*?)"\s*\/?>/is);
    const title = titleMatch ? decodeEntities(titleMatch[1]) : '';

    // og:description — описание канала
    const descMatch = html.match(/<meta\s+(?:property|name)="og:description"\s+content="(.*?)"\s*\/?>/is);
    const description = descMatch ? decodeEntities(descMatch[1]) : '';

    // og:image — аватарка канала
    const imgMatch = html.match(/<meta\s+property="og:image"\s+content="(.*?)"\s*\/?>/is);
    const image = imgMatch ? imgMatch[1] : '';

    if (!title || title === 'Telegram: View @' + cleanName) {
      return NextResponse.json({ ok: false, error: 'Не удалось получить название канала. Проверьте, что канал публичный.' }, { status: 404 });
    }

    return NextResponse.json({
      ok: true,
      name: title,
      description: description || undefined,
      image: image || undefined,
      profileLink: tgUrl,
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ ok: false, error: `Ошибка получения данных: ${msg}` }, { status: 502 });
  }
}

function decodeEntities(s: string): string {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#33;/g, '!')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .trim();
}
