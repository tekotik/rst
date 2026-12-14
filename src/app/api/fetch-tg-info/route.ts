import { NextResponse } from 'next/server';

// Прокси-роут для получения данных Telegram-канала (обход CORS).
export async function GET(req: Request) {
  const url = new URL(req.url);
  const username = url.searchParams.get('username')?.trim();

  if (!username) {
    return NextResponse.json({ ok: false, error: 'Укажите имя канала' }, { status: 400 });
  }

  // t.me/username отдаёт превью страницы с названием в теге <title>.
  const tgUrl = `https://t.me/${username.startsWith('@') ? username.slice(1) : username}`;

  try {
    const resp = await fetch(tgUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; RST-Bot/1.0)' },
      next: { revalidate: 60 * 60 * 24 }, // кешируем на 24 часа
    });

    if (!resp.ok) {
      return NextResponse.json({ ok: false, error: 'Канал не найден или недоступен' }, { status: 404 });
    }

    const html = await resp.text();

    // Парсим название из тега <title> без cheerio — просто по регулярке.
    const titleMatch = html.match(/<title[^>]*>(.*?)<\/title>/is);
    const title = titleMatch ? titleMatch[1].replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').split('|')[0].trim() : '';

    // meta description
    const descMatch = html.match(/<meta\s+name="description"\s+content="(.*?)"/is);
    const description = descMatch ? descMatch[1] : '';

    return NextResponse.json({
      ok: true,
      name: title || undefined,
      description: description || undefined,
      profileLink: tgUrl,
    });
  } catch {
    return NextResponse.json({ ok: false, error: 'Не удалось получить данные Telegram' }, { status: 502 });
  }
}
